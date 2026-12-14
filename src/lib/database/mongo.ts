import 'server-only';
import { type Db, MongoClient } from 'mongodb';

/**
 * One pooled MongoClient per server process (cached on globalThis so dev hot
 * reloads do not open new pools). Timeouts are short so a database problem
 * surfaces as a clear error instead of a hanging form.
 */
const globalForMongo = globalThis as unknown as {
  __kweMongo?: Promise<MongoClient>;
  __kweIndexes?: Promise<void>;
};

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('MONGODB_URI is not set');
  }
}

function client(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return Promise.reject(new DatabaseNotConfiguredError());
  if (!globalForMongo.__kweMongo) {
    const c = new MongoClient(uri, {
      appName: 'kenya-wood-expo',
      maxPoolSize: 10,
      minPoolSize: 0,
      maxIdleTimeMS: 60_000,
      serverSelectionTimeoutMS: 5_000,
      connectTimeoutMS: 5_000,
      socketTimeoutMS: 20_000,
      retryWrites: true,
      retryReads: true,
    });
    globalForMongo.__kweMongo = c.connect().catch((err) => {
      // Allow the next request to retry instead of caching a failed connection.
      globalForMongo.__kweMongo = undefined;
      throw err;
    });
  }
  return globalForMongo.__kweMongo;
}

export async function getDb(): Promise<Db> {
  const db = (await client()).db(process.env.MONGODB_DB || 'kenya_wood_expo');
  if (!globalForMongo.__kweIndexes) {
    globalForMongo.__kweIndexes = ensureIndexes(db).catch((err) => {
      globalForMongo.__kweIndexes = undefined;
      console.error('[mongo] index creation failed', err);
    });
  }
  await globalForMongo.__kweIndexes;
  return db;
}

export const ENQUIRIES = 'enquiries';

/** Idempotent: safe to run on every cold start and from `npm run db:indexes`. */
export async function ensureIndexes(db: Db) {
  await db.collection(ENQUIRIES).createIndexes([
    { key: { submissionId: 1 }, name: 'submissionId_unique', unique: true },
    {
      key: { form: 1, email: 1, edition: 1 },
      name: 'visitor_email_edition_unique',
      unique: true,
      partialFilterExpression: { form: { $eq: 'visitor' }, spam: { $eq: false } },
    },
    { key: { form: 1, createdAt: -1 }, name: 'form_createdAt' },
    { key: { pendingDeliveries: 1, nextAttemptAt: 1 }, name: 'outbox_due' },
  ]);
}
