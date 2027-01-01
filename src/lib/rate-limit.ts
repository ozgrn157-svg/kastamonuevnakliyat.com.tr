type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();

/** Basit bellek içi pencere tabanlı sınırlayıcı. */
export function rateLimit(key: string, max: number, windowMs: number): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
    }
    return { ok: true, retryAfterSec: 0 };
  }
  existing.count += 1;
  if (existing.count > max) {
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((existing.reset - now) / 1000)) };
  }
  return { ok: true, retryAfterSec: 0 };
}

export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return headers.get("x-real-ip") || "local";
}
