/**
 * Fixed-window, in-memory rate limiter. Fluid Compute reuses instances, so this blocks
 * bursts from one client; it is a first line of defence, not a distributed guarantee.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function isAllowed(key: string, now: number = Date.now()): boolean {
    const entry = hits.get(key)
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      if (hits.size > 10_000) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
      }
      return true
    }
    entry.count += 1
    return entry.count <= limit
  }
}
