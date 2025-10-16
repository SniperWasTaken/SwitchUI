import { SYSTEM_VOICES, TTSRequest, TTSResponse, STTResponse, Voice } from "@audio-ai-studio/shared";

function generateSineWaveWav(durationSec: number, frequencyHz: number, sampleRate = 44100, amplitude = 0.2): Buffer {
  const numSamples = Math.floor(durationSec * sampleRate);
  const headerSize = 44;
  const dataSize = numSamples * 2; // 16-bit PCM
  const buffer = Buffer.alloc(headerSize + dataSize);

  // RIFF header
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);

  // fmt chunk
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20); // audio format PCM
  buffer.writeUInt16LE(1, 22); // channels
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); // byte rate
  buffer.writeUInt16LE(2, 32); // block align
  buffer.writeUInt16LE(16, 34); // bits per sample

  // data chunk
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const sample = Math.sin(2 * Math.PI * frequencyHz * t) * amplitude;
    const intSample = Math.max(-1, Math.min(1, sample));
    const int16 = Math.floor(intSample * 32767);
    buffer.writeInt16LE(int16, headerSize + i * 2);
  }

  return buffer;
}

export function createMockProviders() {
  return {
    listSystemVoices(): Voice[] {
      return SYSTEM_VOICES;
    },
    tts: {
      async synthesize(input: TTSRequest, voice: Voice): Promise<TTSResponse & { buffer?: Buffer }> {
        const text = input.ssml ?? input.text ?? "";
        const seconds = Math.max(1, Math.ceil(text.length / 20));
        const pitch = input.pitch ?? 0;
        const frequency = 220 + pitch * 10;
        const buffer = generateSineWaveWav(seconds, frequency);
        const base64 = buffer.toString("base64");
        return {
          id: `mock-tts-${Date.now()}`,
          durationSec: seconds,
          sampleRate: 44100,
          format: input.format ?? "wav",
          base64,
          buffer
        };
      }
    },
    stt: {
      async transcribe(_buffer: Buffer): Promise<STTResponse> {
        return { text: "Mock transcript", confidence: 0.5 };
      }
    },
    clone: {
      async instantClone(_samples: Buffer[], opts?: { name?: string; language?: string }): Promise<Voice> {
        return {
          id: `clone-${Date.now()}`,
          name: opts?.name || "Cloned Voice",
          language: opts?.language || "en",
          kind: "cloned"
        };
      },
      async proClone(_jobId: string, _samples: Buffer[]): Promise<void> {
        // No-op in mock
      }
    }
  };
}
