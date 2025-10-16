import Fastify from "fastify";
import cors from "@fastify/cors";
import multipart from "@fastify/multipart";
import fastifyStatic from "@fastify/static";
import path from "path";
import { env } from "./env";
import { createProvidersFromEnv } from "@audio-ai-studio/providers";
import { SYSTEM_VOICES, TTSRequest } from "@audio-ai-studio/shared";
import { nanoid } from "nanoid";
import { saveBufferToStorage, ensureStorageDir } from "./utils/storage";
import { createRateLimiter } from "./utils/rateLimit";
import { prisma } from "./prisma";

async function main() {
  const app = Fastify({ logger: { transport: { target: "pino-pretty" } } });

  await app.register(cors, { origin: true, credentials: true });
  await app.register(multipart);
  await app.register(fastifyStatic, {
    root: path.resolve(process.cwd(), env.STORAGE_DIR),
    prefix: "/storage/"
  });

  const providers = createProvidersFromEnv(process.env);
  const allow = createRateLimiter(Number(env.RATE_LIMIT_PER_MINUTE || 60));

  async function ensureDemoApiKeyAndTeam() {
    const existing = await prisma.apiKey.findUnique({ where: { key: env.DEFAULT_API_KEY } });
    if (existing) return existing.teamId;
    const team = await prisma.team.create({ data: { name: "Demo Team", plan: "FREE", credits: 10000 } });
    await prisma.apiKey.create({ data: { key: env.DEFAULT_API_KEY, teamId: team.id, label: "Default" } });
    return team.id;
  }

  let demoTeamId: string | null = null;
  try {
    demoTeamId = await ensureDemoApiKeyAndTeam();
  } catch (e) {
    app.log.warn({ err: e }, "Failed to ensure demo team; continuing");
  }

  app.addHook("preHandler", async (req, reply) => {
    const apiKey = req.headers["x-api-key"] || req.headers["authorization"];
    const key = Array.isArray(apiKey) ? apiKey[0] : apiKey;
    if (!key || key !== env.DEFAULT_API_KEY) {
      reply.code(401).send({ error: "Unauthorized" });
      return;
    }
    const rlKey = `ip:${req.ip}`;
    if (!allow(rlKey)) {
      reply.code(429).send({ error: "Rate limit exceeded" });
      return;
    }
    // attach teamId
    (req as any).teamId = demoTeamId;
  });

  app.get("/health", async () => ({ ok: true }));

  app.get("/v1/voices", async (req) => {
    const teamId = (req as any).teamId as string | undefined;
    let teamVoices: any[] = [];
    if (teamId) {
      try {
        teamVoices = await prisma.voice.findMany({ where: { teamId }, select: { id: true, name: true, language: true, gender: true, kind: true, provider: true, providerVoiceId: true } });
      } catch {}
    }
    return { voices: [...providers.listSystemVoices(), ...teamVoices] };
  });

  app.post("/v1/tts", async (req, reply) => {
    const body = (req.body || {}) as TTSRequest;
    if (!body.voiceId) return reply.code(400).send({ error: "voiceId required" });
    const voice = [...SYSTEM_VOICES].find(v => v.id === body.voiceId) || SYSTEM_VOICES[0];
    const result = await providers.tts.synthesize(body, voice);
    const id = result.id || nanoid();
    let url: string | undefined;
    if ((result as any).buffer) {
      const buffer = (result as any).buffer as Buffer;
      const filename = `${id}.${result.format}`;
      await ensureStorageDir();
      await saveBufferToStorage(buffer, filename);
      url = `${env.BASE_URL}/storage/${filename}`;
    } else if (result.base64) {
      // keep base64 in response
    }
    // usage log (best-effort)
    const teamId = (req as any).teamId as string | undefined;
    const credits = (body.text?.length || body.ssml?.length || 0);
    if (teamId && credits > 0) {
      try {
        await prisma.usageLog.create({ data: { teamId, type: "TTS", credits, unit: "CHARACTERS", metadata: JSON.stringify({ voiceId: body.voiceId }) } });
      } catch {}
    }
    return { id, durationSec: result.durationSec, sampleRate: result.sampleRate, format: result.format, url, base64: result.base64 };
  });

  app.post("/v1/stt", async (req, reply) => {
    const data = await (req as any).file();
    if (!data) return reply.code(400).send({ error: "audio file required" });
    const chunks: Buffer[] = [];
    for await (const part of data.file) {
      chunks.push(typeof part === 'string' ? Buffer.from(part) : Buffer.from(part));
    }
    const buffer = Buffer.concat(chunks);
    const res = await providers.stt.transcribe(buffer);
    const teamId = (req as any).teamId as string | undefined;
    if (teamId) {
      try {
        await prisma.usageLog.create({ data: { teamId, type: "STT", credits: 60, unit: "SECONDS", metadata: "{}" } });
      } catch {}
    }
    return res;
  });

  app.post("/v1/voices/clone", async (req, reply) => {
    const body = (req.body || {}) as { mode?: "instant" | "pro"; name?: string; language?: string; samples?: string[] };
    const mode = body.mode || "instant";
    const sampleBuffers = (body.samples || []).map(b64 => Buffer.from(b64, "base64"));
    if (mode === "instant") {
      const voice = await providers.clone.instantClone(sampleBuffers, { name: body.name, language: body.language });
      // persist
      const teamId = (req as any).teamId as string | undefined;
      let saved: any = voice;
      if (teamId) {
        try {
          saved = await prisma.voice.create({ data: { name: voice.name, language: voice.language, gender: voice.gender, kind: "cloned", provider: "mock", providerVoiceId: voice.id, teamId } });
          await prisma.usageLog.create({ data: { teamId, type: "CLONE", credits: 1, unit: "ACTIONS", metadata: JSON.stringify({ mode: "instant" }) } });
        } catch {}
      }
      return { job: { id: `instant-${saved.id}`, status: "completed" }, voice: saved };
    }
    const jobId = `job-${nanoid()}`;
    // In a real impl, enqueue processing; here mock immediate queued
    return { job: { id: jobId, status: "queued" } };
  });

  app.get("/v1/usage", async (req) => {
    const teamId = (req as any).teamId as string | undefined;
    if (!teamId) return { logs: [] };
    try {
      const logs = await prisma.usageLog.findMany({ where: { teamId }, orderBy: { createdAt: "desc" }, take: 100 });
      return { logs };
    } catch {
      return { logs: [] };
    }
  });

  try {
    await ensureStorageDir();
    await app.listen({ port: Number(env.PORT), host: "0.0.0.0" });
    app.log.info(`API listening on ${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

void main();
