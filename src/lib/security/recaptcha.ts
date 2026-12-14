import 'server-only';
import { SITE_URL } from '@/config/site';

/**
 * Server-side verification of Google reCAPTCHA v2 Checkbox tokens.
 * The secret key is read from RECAPTCHA_SECRET_KEY and never leaves the server.
 */
export type CaptchaResult =
  | { ok: true; hostname: string; challengeTs?: string }
  | { ok: false; reason: 'missing' | 'expired' | 'invalid' | 'hostname' | 'unavailable' | 'not-configured'; codes?: string[] };

const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

function allowedHostnames(): string[] {
  const configured = (process.env.RECAPTCHA_ALLOWED_HOSTNAMES || '')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (configured.length) return configured;
  const host = new URL(SITE_URL).hostname.toLowerCase();
  return [host, host.startsWith('www.') ? host.slice(4) : `www.${host}`];
}

export async function verifyRecaptcha(token: string | undefined, remoteIp?: string): Promise<CaptchaResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return { ok: false, reason: 'not-configured' };
  if (!token) return { ok: false, reason: 'missing' };

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set('remoteip', remoteIp);

  let data: { success?: boolean; hostname?: string; challenge_ts?: string; 'error-codes'?: string[] };
  try {
    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(5_000),
      cache: 'no-store',
    });
    if (!res.ok) return { ok: false, reason: 'unavailable', codes: [`http-${res.status}`] };
    data = await res.json();
  } catch (err) {
    console.error('[recaptcha] verification request failed', err);
    return { ok: false, reason: 'unavailable' };
  }

  const codes = data['error-codes'] ?? [];
  if (!data.success) {
    if (codes.includes('timeout-or-duplicate')) return { ok: false, reason: 'expired', codes };
    if (codes.some((c) => c.includes('secret'))) {
      console.error('[recaptcha] secret key rejected by Google', codes);
      return { ok: false, reason: 'not-configured', codes };
    }
    return { ok: false, reason: 'invalid', codes };
  }

  const hostname = (data.hostname || '').toLowerCase();
  if (!allowedHostnames().includes(hostname)) {
    console.warn('[recaptcha] token issued for unexpected hostname', hostname);
    return { ok: false, reason: 'hostname', codes };
  }
  return { ok: true, hostname, challengeTs: data.challenge_ts };
}

export const captchaMessages: Record<Exclude<CaptchaResult, { ok: true }>['reason'], string> = {
  missing: 'Please tick “I’m not a robot” before submitting.',
  expired: 'The “I’m not a robot” check expired. Please tick it again and resubmit.',
  invalid: 'The “I’m not a robot” check could not be verified. Please tick it again.',
  hostname: 'The “I’m not a robot” check could not be verified for this website. Please reload the page and try again.',
  unavailable: 'We could not reach the spam-protection service. Please try again in a moment.',
  'not-configured': 'The form is temporarily unavailable. Please contact the organisers by email or phone.',
};
