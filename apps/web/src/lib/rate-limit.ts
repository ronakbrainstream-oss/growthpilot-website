import { headers } from 'next/headers'

// Simple per-IP limit for the public forms (Fast-fill rule 06: honeypot + rate limit, no CAPTCHA). In-memory, so it
// resets on deploy and is per instance — enough for launch; move to Redis/Upstash if spam appears.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const buckets = new Map<string, Map<string, number[]>>()

/** Counts this request against the caller's IP for one form; true when the caller is over the limit. */
export async function rateLimited(bucket: string): Promise<boolean> {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  const hits = buckets.get(bucket) ?? new Map<string, number[]>()
  buckets.set(bucket, hits)
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 10_000) hits.clear() // keep memory bounded
  return recent.length > MAX_PER_WINDOW
}
