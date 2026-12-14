import 'server-only';
import { MongoServerError, type ObjectId } from 'mongodb';
import { event } from '@/config/site';
import { mailConfigured } from '@/lib/email/mailer';
import { sheetsConfigured } from '@/lib/integrations/sheets';
import type { FormKind } from '@/lib/validation/schemas';
import { ENQUIRIES, getDb } from './mongo';

export type DeliveryKey = 'sheet' | 'adminMail' | 'userMail';
export type DeliveryStatus = 'pending' | 'retry' | 'done' | 'failed' | 'skipped';

export interface DeliveryState {
  state: DeliveryStatus;
  attempts: number;
  lastError?: string;
  doneAt?: Date;
}

export interface EnquiryDoc {
  _id?: ObjectId;
  submissionId: string;
  form: FormKind;
  edition: number;
  email: string;
  spam: boolean;
  status: 'new';
  data: Record<string, unknown>;
  meta: { ip: string; userAgent: string; referer: string; fillMs?: number; captchaHost?: string };
  createdAt: Date;
  deliveries: Record<DeliveryKey, DeliveryState>;
  /** True while any delivery is pending or waiting for a retry (outbox flag). */
  pendingDeliveries: boolean;
  nextAttemptAt: Date | null;
  leaseUntil: Date | null;
  repeats?: { at: Date; submissionId: string; data: Record<string, unknown> }[];
}

export type SaveResult = { status: 'created' | 'duplicate' | 'already-registered'; submissionId: string };

function initialDeliveries(spam: boolean): Record<DeliveryKey, DeliveryState> {
  const state = (enabled: boolean): DeliveryState => ({ state: !spam && enabled ? 'pending' : 'skipped', attempts: 0 });
  return {
    sheet: state(sheetsConfigured()),
    adminMail: state(mailConfigured() && Boolean(process.env.LEADS_NOTIFY_TO)),
    userMail: state(mailConfigured()),
  };
}

/**
 * Persists the enquiry. This is the only step the API waits for before it
 * reports success; email and Sheets are delivered afterwards from the outbox.
 */
export async function saveEnquiry(input: {
  submissionId: string;
  form: FormKind;
  data: Record<string, unknown>;
  spam: boolean;
  meta: EnquiryDoc['meta'];
}): Promise<SaveResult> {
  const db = await getDb();
  const col = db.collection<EnquiryDoc>(ENQUIRIES);
  const deliveries = initialDeliveries(input.spam);
  const pending = Object.values(deliveries).some((d) => d.state === 'pending');
  const now = new Date();
  const doc: EnquiryDoc = {
    submissionId: input.submissionId,
    form: input.form,
    edition: event.year,
    email: String(input.data.email ?? '').toLowerCase(),
    spam: input.spam,
    status: 'new',
    data: input.data,
    meta: input.meta,
    createdAt: now,
    deliveries,
    pendingDeliveries: pending,
    nextAttemptAt: pending ? now : null,
    leaseUntil: null,
  };

  try {
    await col.insertOne(doc);
    return { status: 'created', submissionId: input.submissionId };
  } catch (err) {
    if (!(err instanceof MongoServerError) || err.code !== 11000) throw err;
    const key = Object.keys(err.keyPattern ?? {});
    if (key.includes('submissionId')) {
      // The same submission arrived twice (double click, network retry): already safe.
      return { status: 'duplicate', submissionId: input.submissionId };
    }
    // A visitor who is already registered for this edition: keep the new details too.
    const existing = await col.findOneAndUpdate(
      { form: 'visitor', email: doc.email, edition: doc.edition, spam: false },
      { $push: { repeats: { $each: [{ at: now, submissionId: input.submissionId, data: input.data }], $slice: -10 } } },
      { projection: { submissionId: 1 } },
    );
    return { status: 'already-registered', submissionId: existing?.submissionId ?? input.submissionId };
  }
}
