import { SYSTEM_VOICES, TTSRequest, TTSResponse, STTResponse, Voice } from "@audio-ai-studio/shared";
import { createMockProviders } from "./mock";

export interface TTSProvider {
  synthesize(input: TTSRequest, voice: Voice): Promise<TTSResponse & { buffer?: Buffer }>;
}

export interface STTProvider {
  transcribe(buffer: Buffer, opts?: { language?: string }): Promise<STTResponse>;
}

export interface VoiceCloneProvider {
  instantClone(samples: Buffer[], opts?: { name?: string; language?: string }): Promise<Voice>;
  proClone(jobId: string, samples: Buffer[], opts?: { name?: string; language?: string }): Promise<void>;
}

export interface Providers {
  tts: TTSProvider;
  stt: STTProvider;
  clone: VoiceCloneProvider;
  listSystemVoices(): Voice[];
}

export function createProvidersFromEnv(env: NodeJS.ProcessEnv): Providers {
  const mode = {
    tts: env.PROVIDER_TTS || "mock",
    stt: env.PROVIDER_STT || "mock",
    clone: env.PROVIDER_VOICE_CLONE || "mock"
  };
  // For now, all map to mock unless future implementations added
  return createMockProviders();
}

export { SYSTEM_VOICES };
