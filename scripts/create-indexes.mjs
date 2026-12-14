// Creates the MongoDB indexes the enquiry API relies on. Safe to run repeatedly.
// Usage: MONGODB_URI=... node scripts/create-indexes.mjs   (reads .env.local if present)
import { MongoClient } from 'mongodb';
import { readFileSync, existsSync } from 'node:fs';

if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI is not set.');
  process.exit(1);
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
await client.connect();
const db = client.db(process.env.MONGODB_DB || 'kenya_wood_expo');
const names = await db.collection('enquiries').createIndexes([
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
console.log('Indexes ready:', names.join(', '));
await client.close();
