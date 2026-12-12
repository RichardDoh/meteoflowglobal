/**
 * Fixed-window rate limiter keyed by client and form.
 *
 * In-memory: effective per server instance. On serverless platforms each
 * instance keeps its own window, so this is a first line of defence; pair it
 * with the platform firewall or a shared store for stronger guarantees
 * (see docs/SECURITY.md).
 */
export interface RateLimitResult { ok: boolean; remaining: number; retryAfterSec: number }

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return {
    check(key: string, now = Date.now()): RateLimitResult {
      if (hits.size > 10_000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return { ok: true, remaining: limit - 1, retryAfterSec: 0 };
      }
      if (entry.count >= limit) return { ok: false, remaining: 0, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
      entry.count += 1;
      return { ok: true, remaining: limit - entry.count, retryAfterSec: 0 };
    },
  };
}

const limit = Number(process.env.RATE_LIMIT_MAX || 5);
const windowSec = Number(process.env.RATE_LIMIT_WINDOW_SECONDS || 600);
export const formRateLimiter = createRateLimiter({ limit: Number.isFinite(limit) && limit > 0 ? limit : 5, windowMs: (Number.isFinite(windowSec) && windowSec > 0 ? windowSec : 600) * 1000 });
