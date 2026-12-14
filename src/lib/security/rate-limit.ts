import 'server-only';

/**
 * Small in-memory sliding-window limiter. It protects a single server process;
 * on multi-instance hosting, pair it with the platform's WAF / rate limiting.
 * The unique submission id in MongoDB already makes retries idempotent.
 */
const buckets = new Map<string, number[]>();
let lastSweep = Date.now();

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  if (now - lastSweep > 60_000) {
    for (const [k, hits] of buckets) if (!hits.length || now - hits[hits.length - 1] > windowMs) buckets.delete(k);
    lastSweep = now;
  }
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);
  buckets.set(key, hits);
  return { ok: true, retryAfter: 0 };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return headers.get('x-real-ip')?.trim() || 'unknown';
}

/**
 * Rejects cross-site POSTs: the Origin header must match the host that served
 * the request (or the configured site URL).
 */
export function isSameOrigin(headers: Headers, siteUrl: string): boolean {
  const origin = headers.get('origin');
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const host = (headers.get('x-forwarded-host') || headers.get('host') || '').toLowerCase();
  const site = new URL(siteUrl).host.toLowerCase();
  const allowed = new Set([host, site, site.startsWith('www.') ? site.slice(4) : `www.${site}`]);
  return allowed.has(originHost);
}
