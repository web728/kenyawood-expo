import { timingSafeEqual } from 'node:crypto';
import { processDue } from '@/lib/database/outbox';

/**
 * Retries email and Google Sheets deliveries that failed or were interrupted.
 * Call every 5–10 minutes from a scheduler (e.g. Vercel Cron, GitHub Actions,
 * cron + curl) with:  Authorization: Bearer <CRON_SECRET>
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function authorised(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(request.headers.get('authorization') || '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

async function handle(request: Request) {
  if (!authorised(request)) return Response.json({ ok: false }, { status: 401 });
  try {
    const result = await processDue();
    return Response.json({ ok: true, ...result }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[cron] deliveries failed', err);
    return Response.json({ ok: false, message: 'Processing failed' }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
