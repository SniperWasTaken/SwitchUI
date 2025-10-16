export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: 24 }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <a href="/">Audio AI Studio</a>
            <nav style={{ display: 'flex', gap: 16 }}>
              <a href="/studio">Studio</a>
              <a href="/pricing">Pricing</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
