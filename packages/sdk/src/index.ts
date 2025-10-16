export interface ClientOptions {
  baseUrl?: string;
  apiKey?: string;
}

export class AudioAIStudioClient {
  private baseUrl: string;
  private apiKey: string | undefined;

  constructor(opts: ClientOptions = {}) {
    this.baseUrl = opts.baseUrl || process.env.API_BASE_URL || 'http://localhost:4000';
    this.apiKey = opts.apiKey || process.env.DEFAULT_API_KEY;
  }

  private headers() {
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (this.apiKey) headers['x-api-key'] = this.apiKey;
    return headers;
  }

  async listVoices() {
    const res = await fetch(`${this.baseUrl}/v1/voices`, { headers: this.headers() });
    if (!res.ok) throw new Error(`listVoices failed: ${res.status}`);
    return res.json();
  }

  async tts(input: { text?: string; ssml?: string; voiceId: string; language?: string; speed?: number; pitch?: number; format?: 'wav' | 'mp3' | 'pcm'; sampleRate?: number; }) {
    const res = await fetch(`${this.baseUrl}/v1/tts`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(input)
    });
    if (!res.ok) throw new Error(`tts failed: ${res.status}`);
    return res.json();
  }

  async sttFromBase64(base64: string, filename = 'audio.wav') {
    const form = new FormData();
    form.append('file', new Blob([Uint8Array.from(atob(base64), c => c.charCodeAt(0))]), filename);
    const headers: Record<string, string> = {};
    if (this.apiKey) headers['x-api-key'] = this.apiKey;
    const res = await fetch(`${this.baseUrl}/v1/stt`, { method: 'POST', headers, body: form });
    if (!res.ok) throw new Error(`stt failed: ${res.status}`);
    return res.json();
  }

  async cloneVoiceInstant(samplesBase64: string[], opts?: { name?: string; language?: string }) {
    const res = await fetch(`${this.baseUrl}/v1/voices/clone`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify({ mode: 'instant', samples: samplesBase64, ...opts })
    });
    if (!res.ok) throw new Error(`cloneVoice failed: ${res.status}`);
    return res.json();
  }
}
