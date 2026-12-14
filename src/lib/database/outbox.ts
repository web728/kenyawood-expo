import 'server-only';
import { mailConfigured, sendMail } from '@/lib/email/mailer';
import { adminMail, userMail } from '@/lib/email/templates';
import { appendToSheet, sheetsConfigured } from '@/lib/integrations/sheets';
import { withTimeout } from '@/lib/utils/with-timeout';
import type { DeliveryKey, DeliveryState, EnquiryDoc } from './leads';
import { ENQUIRIES, getDb } from './mongo';

/**
 * Durable outbox for secondary integrations. Each enquiry document carries the
 * state of its Sheets row and emails. Deliveries run right after the response
 * (via `after()`), and anything that fails is retried with backoff by
 * /api/cron/deliveries, so a slow or failing integration never loses a lead.
 */
const MAX_ATTEMPTS = 8;
const BACKOFF_MINUTES = [1, 5, 15, 60, 180, 360, 720, 1440];
const LEASE_MS = 2 * 60_000;
const TASK_TIMEOUT_MS = 20_000;

const tasks: Record<DeliveryKey, (doc: EnquiryDoc) => Promise<unknown>> = {
  sheet: (doc) => {
    if (!sheetsConfigured()) throw new Error('Google Sheets is not configured');
    return appendToSheet(doc.form, doc.data, doc.submissionId, doc.createdAt);
  },
  adminMail: (doc) => {
    const to = process.env.LEADS_NOTIFY_TO;
    if (!mailConfigured() || !to) throw new Error('SMTP or LEADS_NOTIFY_TO is not configured');
    return sendMail(adminMail(doc.form, doc.data, doc.submissionId, to));
  },
  userMail: (doc) => {
    if (!mailConfigured()) throw new Error('SMTP is not configured');
    return sendMail(userMail(doc.form, doc.data, doc.submissionId));
  },
};

async function collection() {
  return (await getDb()).collection<EnquiryDoc>(ENQUIRIES);
}

/** Runs every pending delivery for one enquiry. Safe to call concurrently (leased). */
export async function processEnquiry(submissionId: string): Promise<void> {
  const col = await collection();
  const now = new Date();
  const doc = await col.findOneAndUpdate(
    {
      submissionId,
      pendingDeliveries: true,
      $or: [{ leaseUntil: null }, { leaseUntil: { $lt: now } }],
    },
    { $set: { leaseUntil: new Date(now.getTime() + LEASE_MS) } },
    { returnDocument: 'after' },
  );
  if (!doc) return;

  const due = (Object.keys(doc.deliveries) as DeliveryKey[]).filter((k) =>
    ['pending', 'retry'].includes(doc.deliveries[k].state),
  );
  const results = await Promise.allSettled(due.map((k) => withTimeout(tasks[k](doc), TASK_TIMEOUT_MS, k)));

  const next: Record<DeliveryKey, DeliveryState> = { ...doc.deliveries };
  due.forEach((k, i) => {
    const r = results[i];
    const attempts = doc.deliveries[k].attempts + 1;
    if (r.status === 'fulfilled') {
      next[k] = { state: 'done', attempts, doneAt: new Date() };
    } else {
      const message = r.reason instanceof Error ? r.reason.message : String(r.reason);
      next[k] = { state: attempts >= MAX_ATTEMPTS ? 'failed' : 'retry', attempts, lastError: message.slice(0, 500) };
      console.error(`[outbox] ${k} failed for ${submissionId} (attempt ${attempts})`, message);
    }
  });

  const retrying = Object.values(next).filter((d) => d.state === 'pending' || d.state === 'retry');
  const minAttempts = retrying.length ? Math.min(...retrying.map((d) => d.attempts)) : 0;
  const delay = BACKOFF_MINUTES[Math.min(Math.max(minAttempts - 1, 0), BACKOFF_MINUTES.length - 1)];

  await col.updateOne(
    { submissionId },
    {
      $set: {
        deliveries: next,
        pendingDeliveries: retrying.length > 0,
        nextAttemptAt: retrying.length ? new Date(Date.now() + delay * 60_000) : null,
        leaseUntil: null,
      },
    },
  );
}

/** Processes enquiries whose retry time has come. Called by the cron endpoint. */
export async function processDue(limit = 25): Promise<{ processed: number; failedToProcess: number }> {
  const col = await collection();
  const due = await col
    .find(
      { pendingDeliveries: true, nextAttemptAt: { $lte: new Date() } },
      { projection: { submissionId: 1 }, limit, sort: { nextAttemptAt: 1 } },
    )
    .toArray();
  let failedToProcess = 0;
  for (const d of due) {
    try {
      await processEnquiry(d.submissionId);
    } catch (err) {
      failedToProcess++;
      console.error('[outbox] processing error', d.submissionId, err);
    }
  }
  return { processed: due.length, failedToProcess };
}
