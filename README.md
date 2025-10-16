# Audio AI Studio (Monorepo)

Workspaces:
- apps/api: Fastify REST API for TTS/STT/Cloning (mock providers for now)
- apps/web: Next.js Studio UI (minimal)
- packages/shared: Shared types
- packages/providers: Provider interfaces and mock implementation
- packages/job-manager: In-memory job queue
- packages/sdk: JS/TS SDK
- sdks/python: Python SDK (manual install)

Development:
1. Copy `.env.example` to `.env` and adjust values
2. Install dependencies: `npm install`
3. Build packages: `npm run build -w @audio-ai-studio/shared -w @audio-ai-studio/providers -w @audio-ai-studio/job-manager -w @audio-ai-studio/sdk`
4. Start API: `npm run dev -w @audio-ai-studio/api`
5. Start Web: `npm run dev -w @audio-ai-studio/web`

API Key: Use `DEMO_KEY` via `x-api-key` header for local testing.
