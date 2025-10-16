const WINDOW_MS = 60_000;

export function createRateLimiter(limitPerMinute = 60) {
  const hits = new Map<string, { count: number; windowStart: number }>();
  return function allow(key: string): boolean {
    const now = Date.now();
    const record = hits.get(key);
    if (!record || now - record.windowStart > WINDOW_MS) {
      hits.set(key, { count: 1, windowStart: now });
      return true;
    }
    if (record.count < limitPerMinute) {
      record.count++;
      return true;
    }
    return false;
  };
}
