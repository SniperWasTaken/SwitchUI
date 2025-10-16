export default function Page() {
  return (
    <main>
      <h1>Audio AI Studio</h1>
      <p>Create ultra-realistic voices, clone voices, dub videos, and transcribe speech.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
        <a href="/studio" style={{ padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>Open Studio</a>
        <a href="/pricing" style={{ padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>See Pricing</a>
      </div>
    </main>
  );
}
