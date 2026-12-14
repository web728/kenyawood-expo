import { after, type NextRequest } from 'next/server';
import { brochure, SITE_URL } from '@/config/site';
import { saveEnquiry } from '@/lib/database/leads';
import { DatabaseNotConfiguredError, getDb } from '@/lib/database/mongo';
import { processEnquiry } from '@/lib/database/outbox';
import { captchaMessages, verifyRecaptcha } from '@/lib/security/recaptcha';
import { clientIp, isSameOrigin, rateLimit } from '@/lib/security/rate-limit';
import { envelopeSchema, type FormKind, formKinds, formSchemas } from '@/lib/validation/schemas';

/**
 * POST /api/enquiries/{exhibitor|visitor|brochure|contact}
 *
 * Order of work, designed to answer in about a second:
 *   1. cheap checks (origin, size, rate limit, schema)
 *   2. reCAPTCHA verification and database connection in parallel
 *   3. insert the enquiry (the only write we wait for)
 *   4. respond, then deliver email + Sheets in the background (outbox)
 */
export const runtime = 'nodejs';
export const maxDuration = 30;

const MAX_BODY_BYTES = 16_000;

const successMessages: Record<FormKind, string> = {
  exhibitor: 'Thank you. Your stand enquiry has been received and the organising team will contact you shortly.',
  visitor: 'Thank you. Your visitor registration is confirmed.',
  brochure: 'Thank you. Your brochure is ready to download.',
  contact: 'Thank you. Your message has been sent to the organising team.',
};

function json(body: unknown, status: number, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export async function POST(request: NextRequest, ctx: { params: Promise<{ form: string }> }) {
  const t0 = performance.now();
  const { form: formParam } = await ctx.params;
  if (!formKinds.includes(formParam as FormKind)) return json({ ok: false, message: 'Unknown form.' }, 404);
  const form = formParam as FormKind;

  if (!isSameOrigin(request.headers, SITE_URL)) {
    return json({ ok: false, message: 'This request was blocked. Please submit the form from the website.' }, 403);
  }

  const ip = clientIp(request.headers);
  const limit = rateLimit(`${form}:${ip}`, 6, 10 * 60_000);
  if (!limit.ok) {
    return json(
      { ok: false, code: 'rate-limited', message: 'Too many submissions from your connection. Please wait a few minutes and try again.' },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    );
  }

  // Reject oversized bodies from the header first, then check the bytes actually read.
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > MAX_BODY_BYTES) return json({ ok: false, message: 'The submission is too large.' }, 413);
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, message: 'The submission is too large.' }, 413);
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: 'The submission could not be read. Please try again.' }, 400);
  }

  const envelope = envelopeSchema.safeParse(body);
  const values = formSchemas[form].safeParse(body.values);
  if (!values.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of values.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      fieldErrors[key] ??= issue.message;
    }
    return json({ ok: false, code: 'validation', message: 'Please check the highlighted fields.', fieldErrors }, 422);
  }
  if (!envelope.success) {
    const captchaIssue = envelope.error.issues.find((i) => i.path[0] === 'recaptchaToken');
    return json(
      captchaIssue
        ? { ok: false, code: 'captcha', reason: 'missing', message: captchaMessages.missing }
        : { ok: false, message: 'The submission could not be read. Please reload the page and try again.' },
      400,
    );
  }

  // Verify the CAPTCHA and warm the database connection at the same time.
  const tCaptcha = performance.now();
  const [captcha, dbReady] = await Promise.all([
    verifyRecaptcha(envelope.data.recaptchaToken, ip === 'unknown' ? undefined : ip).then((r) => ({
      r,
      ms: performance.now() - tCaptcha,
    })),
    getDb().then(
      () => null,
      (err: unknown) => err,
    ),
  ]);

  if (!captcha.r.ok) {
    const status = captcha.r.reason === 'not-configured' || captcha.r.reason === 'unavailable' ? 503 : 400;
    return json({ ok: false, code: 'captcha', reason: captcha.r.reason, message: captchaMessages[captcha.r.reason] }, status);
  }
  if (dbReady) {
    console.error('[enquiries] database unavailable', dbReady);
    return json(
      {
        ok: false,
        code: 'unavailable',
        message:
          dbReady instanceof DatabaseNotConfiguredError
            ? 'The form is temporarily unavailable. Please contact the organisers by email or phone.'
            : 'We could not save your details just now. Please try again in a minute, or contact the organisers directly.',
      },
      503,
    );
  }

  const tDb = performance.now();
  let saved;
  try {
    saved = await saveEnquiry({
      submissionId: envelope.data.submissionId,
      form,
      data: values.data as Record<string, unknown>,
      spam: Boolean(envelope.data.hp),
      meta: {
        ip,
        userAgent: (request.headers.get('user-agent') || '').slice(0, 300),
        referer: (request.headers.get('referer') || '').slice(0, 300),
        fillMs: envelope.data.fillMs,
        captchaHost: captcha.r.hostname,
      },
    });
  } catch (err) {
    console.error('[enquiries] insert failed', err);
    return json(
      { ok: false, code: 'unavailable', message: 'We could not save your details just now. Please try again in a minute.' },
      503,
    );
  }
  const dbMs = performance.now() - tDb;

  if (saved.status === 'created') {
    after(() => processEnquiry(saved.submissionId).catch((err) => console.error('[outbox] after() failed', err)));
  }

  const totalMs = performance.now() - t0;
  console.info(
    JSON.stringify({ evt: 'enquiry', form, status: saved.status, totalMs: Math.round(totalMs), captchaMs: Math.round(captcha.ms), dbMs: Math.round(dbMs) }),
  );

  return json(
    {
      ok: true,
      status: saved.status,
      reference: saved.submissionId,
      message:
        saved.status === 'already-registered'
          ? 'You are already registered for this edition with this email address. We have updated our records with your latest details.'
          : successMessages[form],
      ...(form === 'brochure' || form === 'exhibitor' ? { download: brochure.file } : {}),
    },
    saved.status === 'created' ? 201 : 200,
    {
      'Server-Timing': `captcha;dur=${captcha.ms.toFixed(0)}, db;dur=${dbMs.toFixed(0)}, total;dur=${totalMs.toFixed(0)}`,
    },
  );
}

export function GET() {
  return json({ ok: false, message: 'Method not allowed.' }, 405, { Allow: 'POST' });
}
