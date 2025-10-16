'use client';
import { useEffect, useState } from 'react';
import { AudioAIStudioClient } from '@audio-ai-studio/sdk';

const client = new AudioAIStudioClient({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000', apiKey: process.env.NEXT_PUBLIC_API_KEY || 'DEMO_KEY' });

export default function StudioPage() {
  const [voices, setVoices] = useState<any[]>([]);
  const [voiceId, setVoiceId] = useState<string>('sys-en-1');
  const [text, setText] = useState<string>('Hello from Audio AI Studio');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    client.listVoices().then((res: any) => setVoices(res.voices || [])).catch(console.error);
  }, []);

  async function synthesize() {
    setLoading(true);
    setAudioUrl(null);
    try {
      const res = await client.tts({ text, voiceId, format: 'wav' });
      if (res.url) setAudioUrl(res.url);
      else if (res.base64) setAudioUrl(`data:audio/wav;base64,${res.base64}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Studio</h1>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <select value={voiceId} onChange={e => setVoiceId(e.target.value)}>
          {voices.map(v => (
            <option key={v.id} value={v.id}>{v.name} ({v.language})</option>
          ))}
        </select>
        <input style={{ flex: 1 }} value={text} onChange={e => setText(e.target.value)} />
        <button onClick={synthesize} disabled={loading}>{loading ? 'Synthesizing…' : 'Synthesize'}</button>
      </div>
      {audioUrl && (
        <div style={{ marginTop: 16 }}>
          <audio controls src={audioUrl} />
        </div>
      )}
    </main>
  );
}
