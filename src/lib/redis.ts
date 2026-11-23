/**
 * redis.ts — Server-only Upstash Redis client.
 *
 * Reads UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN, or KV_REST_API_URL / KV_REST_API_TOKEN
 * (the names the Upstash integration on Vercel sets). When they are not
 * set (local dev), `getRedis()` returns null and callers fall back to Postgres
 * or in-memory behaviour. Every helper here swallows Redis errors so a Redis
 * outage degrades to "slower", never to "broken".
 *
 * Fail fast: the Upstash client retries a failed command 5 times by default with growing
 * pauses (about 4.3 seconds in all), and every request paid that while production's Redis
 * credentials were broken. Now a command gets one quick retry, and after a failure Redis is
 * skipped for a minute (callers use their fallback), so an outage costs one slow request a
 * minute instead of every request.
 */

import { Redis } from '@upstash/redis'

let _redis: Redis | null | undefined
let _warned = false

const COOL_OFF_MS = 60_000
let downUntil = 0

/** Call when a Redis command failed: Redis is skipped for a minute, callers fall back. */
export function markRedisDown(err?: unknown): void {
  const now = Date.now()
  if (now >= downUntil) {
    console.error('[redis] unavailable, using fallbacks for 60s:', err instanceof Error ? err.message : err)
  }
  downUntil = now + COOL_OFF_MS
}

export function getRedis(): Redis | null {
  if (Date.now() < downUntil) return null
  if (_redis !== undefined) return _redis
  // The Upstash integration on Vercel names them KV_REST_API_URL / KV_REST_API_TOKEN
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  if (!url || !token) {
    if (!_warned && process.env.NODE_ENV === 'production') {
      console.warn('[redis] UPSTASH_REDIS_REST_URL/TOKEN not set, falling back to Postgres for settings')
      _warned = true
    }
    _redis = null
    return null
  }
  _redis = new Redis({ url, token, retry: { retries: 1, backoff: () => 100 } })
  return _redis
}

export async function redisGet<T>(key: string): Promise<T | null> {
  const redis = getRedis()
  if (!redis) return null
  try {
    return await redis.get<T>(key)
  } catch (err) {
    markRedisDown(err)
    console.error('[redis] get failed', key, err)
    return null
  }
}

export async function redisSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  const redis = getRedis()
  if (!redis) return
  try {
    await redis.set(key, value, { ex: ttlSeconds })
  } catch (err) {
    markRedisDown(err)
    console.error('[redis] set failed', key, err)
  }
}

export async function redisDel(key: string): Promise<void> {
  const redis = getRedis()
  if (!redis) return
  try {
    await redis.del(key)
  } catch (err) {
    markRedisDown(err)
    console.error('[redis] del failed', key, err)
  }
}
