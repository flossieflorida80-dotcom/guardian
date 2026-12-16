/**
 * Best-effort, per-instance sliding-window limiter. Serverless instances do not share memory,
 * so this slows abuse without a database. For a strict global limit, put Vercel Firewall rate
 * limiting (or an Upstash Redis limiter) in front of /api/bookings.
 */
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 6
const MAX_TRACKED = 5000

const hits = new Map<string, number[]>()

export function rateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent)
    return { allowed: false, retryAfterSeconds: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) }
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > MAX_TRACKED) {
    const oldest = hits.keys().next().value
    if (oldest) hits.delete(oldest)
  }
  return { allowed: true, retryAfterSeconds: 0 }
}

export function clientKey(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || headers.get('x-real-ip') || 'unknown'
}
