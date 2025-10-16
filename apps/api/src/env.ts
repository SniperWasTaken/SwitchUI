import { z } from "zod";
import * as dotenv from "dotenv";

dotenv.config();

const EnvSchema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.string().default("4000"),
  BASE_URL: z.string().url().default("http://localhost:4000"),
  STORAGE_DIR: z.string().default(".storage"),
  JWT_SECRET: z.string().min(6),
  DEFAULT_API_KEY: z.string().default("DEMO_KEY"),
  DATABASE_URL: z.string().default("file:./dev.db"),
  PROVIDER_TTS: z.string().default("mock"),
  PROVIDER_STT: z.string().default("mock"),
  PROVIDER_VOICE_CLONE: z.string().default("mock"),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  RATE_LIMIT_PER_MINUTE: z.string().optional()
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = EnvSchema.parse(process.env);
