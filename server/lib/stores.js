'use strict';
// Picks the storage backend from the environment.
//   LCD_STORE=local (default): server/data (or LCD_DATA_DIR) JSON + image files.        Rate limits in memory.
//   LCD_STORE=postgres: DATABASE_URL (Neon) for data + rate limits, private Vercel Blob for photos (BLOB_STORE_ID / OIDC on Vercel).
const path = require('path');
const { LocalStore } = require('./store-local');
const { MemoryLimits } = require('./limits');

function openStore(env = process.env) {
  if ((env.LCD_STORE || 'local') === 'local') {
    const store = new LocalStore(path.resolve(env.LCD_DATA_DIR || path.join(__dirname, '..', 'data')));
    return { store, limits: new MemoryLimits(), kind: 'local' };
  }
  if (env.LCD_STORE === 'postgres') {
    const { PostgresStore, neonPool } = require('./store-postgres');
    const { VercelBlobs } = require('./blob-vercel');
    const store = new PostgresStore(neonPool(env), new VercelBlobs(undefined, env.LCD_RUNTIME_BLOB_TOKEN));
    return { store, limits: store.limits(), kind: 'postgres' };
  }
  throw new Error('Unknown LCD_STORE: ' + env.LCD_STORE);
}
module.exports = { openStore };
