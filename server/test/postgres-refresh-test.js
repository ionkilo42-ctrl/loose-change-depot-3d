'use strict';

const assert = require('node:assert/strict');
const { PostgresStore } = require('../lib/store-postgres');

const imageId = '11111111-1111-4111-8111-111111111111';
const calls = [];
const version = {
  id: imageId, bay_id: 'B16', blob_key: `${'a'.repeat(64)}.webp`, uploaded_at: 1234,
  deleted_at: null, data: { width: 800, height: 600, fit: 'cover', rails: [0.2, 0.8], edit: { x: 0, y: 0, scale: 1 } },
  assigned_bay_id: 'B16', assigned_rev: 2, assigned_seq: 51
};
const pool = {
  async query(sql, params = []) {
    calls.push({ sql, params });
    if (sql.includes('FROM users ORDER BY created_at')) return { rows: [{
      id: 'user-1', username: 'owner', google_sub: null, role: 'owner', status: 'approved', created_at: 100,
      data: { displayName: 'Synthetic owner' }
    }] };
    if (sql.includes('FROM sessions WHERE expires_at >')) return { rows: [{
      id: 'session-1', user_id: 'user-1', expires_at: 9999999999999, data: { csrf: 'csrf' }
    }] };
    if (sql.includes('FROM versions v LEFT JOIN bays')) return { rows: [version] };
    if (sql.includes("SELECT value FROM meta WHERE key = 'cursor'")) return { rows: [{ value: 50 }] };
    if (sql.includes('SELECT id, rev, seq, current FROM bays')) return { rows: [{ id: 'B16', rev: 2, seq: 51, current: imageId }] };
    if (sql.includes('SELECT id, bay_id, blob_key, uploaded_at, deleted_at, data FROM versions')) return { rows: [{
      id: imageId, bay_id: 'B16', blob_key: version.blob_key, uploaded_at: 1234, deleted_at: null, data: version.data
    }] };
    if (sql.includes('FROM audit ORDER BY')) return { rows: [] };
    if (sql.includes('FROM oauth_states WHERE')) return { rows: [] };
    if (sql.includes("key IN ('cursor', 'settings')")) return { rows: [{ key: 'cursor', value: 50 }] };
    throw new Error('Unexpected SQL in isolated Postgres refresh test.');
  }
};

(async () => {
  const store = new PostgresStore(pool, {});

  await store.refreshPoll(50);
  let state = store.read((value) => value);
  assert.equal(state.cursor, 50);
  assert.equal(Object.keys(state.bays).length, 0);
  assert.equal(Object.keys(state.versions).length, 0);
  assert.equal(calls.some((call) => /FROM (bays|versions)\b/.test(call.sql)), false, 'idle poll must avoid bay and version scans');

  calls.length = 0;
  await store.refreshPoll(49);
  state = store.read((value) => value);
  assert.equal(state.cursor, 50);
  assert.equal(state.bays.B16.current, imageId);
  assert.equal(state.versions[imageId].fit, 'cover');
  assert.equal(calls.some((call) => call.sql.includes('FROM versions')), true, 'changed cursor must load full state');

  calls.length = 0;
  await store.refreshImage(imageId);
  state = store.read((value) => value);
  assert.equal(state.bays.B16.current, imageId);
  assert.equal(state.versions[imageId].width, 800);
  assert.deepEqual(state.versions[imageId].rails, [0.2, 0.8]);
  assert.equal(calls.some((call) => call.sql.includes('SELECT id, rev, seq, current FROM bays')), false, 'image request must avoid a full bay scan');
  assert.equal(calls.some((call) => call.sql.includes('SELECT id, bay_id, blob_key, uploaded_at, deleted_at, data FROM versions')), false, 'image request must avoid a full version scan');

  console.log('PASS isolated Postgres refresh: idle poll, changed-cursor fallback, targeted image metadata');
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
