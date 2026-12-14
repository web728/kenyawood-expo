// Starts a throwaway local MongoDB for development and testing (no install needed).
// Usage: npm run db:local   then set MONGODB_URI=mongodb://127.0.0.1:27027/ in .env.local
// Data is kept in .local-db/ between runs; delete that folder to start fresh.
import { MongoMemoryServer } from 'mongodb-memory-server';
import { mkdirSync } from 'node:fs';

const dbPath = '.local-db';
mkdirSync(dbPath, { recursive: true });

const server = await MongoMemoryServer.create({
  instance: { port: 27027, ip: '127.0.0.1', dbPath, storageEngine: 'wiredTiger' },
});
console.log(`Local MongoDB running at ${server.getUri()}  (Ctrl+C to stop)`);

const stop = async () => {
  await server.stop({ doCleanup: false });
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
setInterval(() => {}, 1 << 30);
