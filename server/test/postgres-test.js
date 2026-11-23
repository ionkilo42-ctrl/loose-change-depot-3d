#!/usr/bin/env node
'use strict';
// Runs the real request handler (app.js) on the PRODUCTION storage adapter (store-postgres.js) backed by PGlite, an
// embedded Postgres, with an in-memory stand-in for private Vercel Blob. Run: node server/test/postgres-test.js
// This proves the SQL and the adapter logic; it is not a test against a real Neon database or Blob store.
const http = require('http'), path = require('path'), crypto = require('crypto'), fs = require('fs'), os = require('os');
const { PGlite } = require('@electric-sql/pglite');
const { PostgresStore } = require('../lib/store-postgres');
const { createApp } = require('../app');
const { migrate } = require('../migrate');
const S = require('../lib/security');
const ROOT = path.resolve(__dirname, '..', '..');
const results = []; const check = (n, ok, x) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x === undefined ? '' : '  -> ' + x)); };

function pgPool(db) { // node-postgres-shaped wrapper around PGlite (single connection; queries are serialized by PGlite)
  let chain = Promise.resolve(), inTx = null;
  const run = (sql, params) => params && params.length ? db.query(sql, params) : db.exec(sql).then((r) => r[r.length - 1] || { rows: [] });
  const lockable = (fn) => { const p = chain.then(fn); chain = p.catch(() => {}); return p; };
  return {
    query: (sql, params) => inTx ? inTx.then(() => run(sql, params)) : lockable(() => run(sql, params)),
    connect: async () => { let release; const gate = new Promise((r) => { release = r; }); await new Promise((ok) => { chain = chain.then(() => { ok(); return gate; }); });
      inTx = Promise.resolve(); return { query: (sql, params) => run(sql, params), release: () => { inTx = null; release(); } }; },
  };
}
class MemBlobs { constructor() { this.m = new Map(); } async put(k, b, t) { this.m.set(k, { buffer: Buffer.from(b), type: t }); } async get(k) { return this.m.get(k) || null; } async del(k) { this.m.delete(k); } }

(async () => {
  const db = new PGlite(); const pool = pgPool(db); const blobs = new MemBlobs();
  await pool.query(fs.readFileSync(path.join(ROOT, 'server/migrations/001_init.sql'), 'utf8'));
  const selected = 'migration-selected-v1', older = 'migration-history-v1';
  const selectedMeta = { width: 400, height: 900, bytes: 42, sha256: 'a'.repeat(64), fit: 'cover', note: 'migration-safety', uploadedBy: 'migration-test', type: 'image/webp' };
  await pool.query('INSERT INTO versions (id, bay_id, blob_key, uploaded_at, data) VALUES ($1,$2,$3,$4,$5)', [selected, 'MIGRATION-KEEP-USER-SELECTION', 'a'.repeat(64) + '.webp', 100, selectedMeta]);
  await pool.query('INSERT INTO versions (id, bay_id, blob_key, uploaded_at, data) VALUES ($1,$2,$3,$4,$5)', [older, 'MIGRATION-ALREADY-PLACEHOLDER', 'b'.repeat(64) + '.webp', 99, { ...selectedMeta, sha256: 'b'.repeat(64) }]);
  await pool.query('INSERT INTO bays (id, rev, seq, current) VALUES ($1,7,31,$2), ($3,4,32,NULL)', ['MIGRATION-KEEP-USER-SELECTION', selected, 'MIGRATION-ALREADY-PLACEHOLDER']);
  const firstMigrations = await migrate(pool);
  check('migrations apply, including reversible placeholder state', firstMigrations.includes('002_bay_placeholder_state.sql'), firstMigrations.join(', '));
  check('migrations are idempotent', (await migrate(pool)).length === 0);
  let migrationRows = (await pool.query('SELECT id, rev, seq, current, current_kind FROM bays WHERE id LIKE $1 ORDER BY id', ['MIGRATION-%'])).rows;
  check('migration preserves selected image pointer and labels it as an image', migrationRows.some((x) => x.id === 'MIGRATION-KEEP-USER-SELECTION' && x.rev === 7 && +x.seq === 31 && x.current === selected && x.current_kind === 'image'));
  check('migration leaves restored placeholder as a system fallback', migrationRows.some((x) => x.id === 'MIGRATION-ALREADY-PLACEHOLDER' && x.current === null && x.current_kind === 'placeholder'));
  check('migration snapshots existing bay assignments', (await pool.query('SELECT count(*)::int AS n FROM lcd_bay_assignment_backup_002 WHERE bay_id LIKE $1', ['MIGRATION-%'])).rows[0].n === 2);
  check('migration retains every existing version row', (await pool.query('SELECT count(*)::int AS n FROM versions WHERE id IN ($1,$2)', [selected, older])).rows[0].n === 2);
  await pool.query('INSERT INTO bays (id, rev, seq, current) VALUES ($1,1,33,$2)', ['MIGRATION-LEGACY-WRITER', selected]);
  check('pre-migration writer can still save while additive migration is present', (await pool.query('SELECT current FROM bays WHERE id=$1', ['MIGRATION-LEGACY-WRITER'])).rows[0].current === selected);
  await pool.query(fs.readFileSync(path.join(ROOT, 'server/migrations/rollback/002_bay_placeholder_state.sql'), 'utf8'));
  migrationRows = (await pool.query('SELECT id, rev, seq, current FROM bays WHERE id LIKE $1 ORDER BY id', ['MIGRATION-%'])).rows;
  check('rollback removes the added schema field without changing assignments', migrationRows.some((x) => x.id === 'MIGRATION-KEEP-USER-SELECTION' && x.rev === 7 && +x.seq === 31 && x.current === selected) && migrationRows.some((x) => x.id === 'MIGRATION-ALREADY-PLACEHOLDER' && x.current === null));
  await pool.query('DELETE FROM lcd_migrations WHERE id=$1', ['002_bay_placeholder_state.sql']);
  check('reapplying the migration after rollback succeeds', (await migrate(pool)).includes('002_bay_placeholder_state.sql'));
  check('rollback snapshot and version history remain available', (await pool.query('SELECT count(*)::int AS n FROM lcd_bay_assignment_backup_002 WHERE bay_id LIKE $1', ['MIGRATION-%'])).rows[0].n === 3 && (await pool.query('SELECT count(*)::int AS n FROM versions WHERE id IN ($1,$2)', [selected, older])).rows[0].n === 2);
  // Keep migration-only fixture records out of the subsequent empty-store auth checks.
  await pool.query('DELETE FROM bays WHERE id LIKE $1', ['MIGRATION-%']);
  await pool.query('DELETE FROM lcd_bay_assignment_backup_002 WHERE bay_id LIKE $1', ['MIGRATION-%']);
  await pool.query('DELETE FROM versions WHERE id IN ($1,$2)', [selected, older]);
  const store = new PostgresStore(pool, blobs);
  let sharp = null; try { sharp = require('sharp'); } catch {}
  const staticDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-pg-static-'));
  fs.writeFileSync(path.join(staticDir, 'index.html'), '<!doctype html><p>sign-in shell</p><script src="/app/signin.js"></script>');
  fs.writeFileSync(path.join(staticDir, 'store.html'), '<!doctype html><p>public simulator</p>');
  fs.mkdirSync(path.join(staticDir, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(staticDir, 'assets', 'store3d.js'), 'window.STORE3D = true;');
  const app = createApp({ store, limits: store.limits(), staticDir, root: ROOT, sharp, env: { LCD_LIVE: 'poll' } });
  const srv = http.createServer((q, r) => app.handle(q, r)); await new Promise((r) => srv.listen(4195, '127.0.0.1', r));
  const B = 'http://127.0.0.1:4195';
  const call = async (p, { method = 'GET', cookie, csrf, json, body, headers = {} } = {}) => {
    const h = { ...headers }; if (cookie) h.cookie = cookie; if (method !== 'GET' && csrf !== false) h['x-lcd-csrf'] = csrf || 'anon';
    if (json) { h['content-type'] = 'application/json'; body = JSON.stringify(json); }
    const r = await fetch(B + p, { method, headers: h, body, redirect: 'manual' }); let d = null; try { d = await r.clone().json(); } catch {}
    return { status: r.status, data: d, cookie: (r.headers.get('set-cookie') || '').split(';')[0], setCookie: r.headers.get('set-cookie'), location: r.headers.get('location'), text: d ? null : await r.text() };
  };
  try {
    await store.refresh();
    const passHash = await S.hashPassword('owner pass phrase 123');
    await store.mutate((st) => { st.users.push({ id: crypto.randomUUID(), username: 'boss', displayName: 'Boss', provider: 'password', role: 'owner', status: 'approved', passHash, createdAt: Date.now() }); });
    let r = await call('/'); check('anonymous "/" is the simulator', r.status === 200 && /public simulator/.test(r.text));
    r = await call('/signin'); check('optional sign-in page remains available', r.status === 200 && /sign-in shell/.test(r.text));
    r = await call('/api/manifest.json'); check('guest gets read-only empty manifest', r.status === 200 && Object.keys(r.data.assignments || {}).length === 0 && Object.keys(r.data.presets || {}).length === 0);
    r = await call('/api/auth/login', { method: 'POST', json: { username: 'boss', password: 'owner pass phrase 123' } });
    const owner = { cookie: r.cookie, csrf: r.data && r.data.csrf }; check('owner login (sessions table)', r.status === 200 && !!owner.csrf);
    r = await call('/api/manifest.json', { cookie: owner.cookie });
    check('all eight packaged image mappings are exposed as presets', r.status === 200 && Object.keys(r.data.presets || {}).length === 8, r.status + ' ' + Object.keys((r.data || {}).presets || {}).length);
    check('packaged defaults are not exposed as active bay assignments', !r.data.assignments['G1-W-B01-ALL'] && !r.data.assignments['G1-W-B07-ALL']);
    r = await call('/', { cookie: owner.cookie }); check('approved "/" is still the simulator', /public simulator/.test(r.text || ''));
    r = await call('/api/auth/signup', { method: 'POST', json: { username: 'casey', password: 'purple shelf ladder 9', displayName: 'Casey' } }); check('signup -> pending', r.status === 202, r.status + ' ' + JSON.stringify(r.data));
    r = await call('/api/auth/login', { method: 'POST', json: { username: 'casey', password: 'purple shelf ladder 9' } }); check('pending cannot sign in', r.status === 403);
    const casey = (await call('/api/admin/users', { cookie: owner.cookie })).data.users.find((u) => u.username === 'casey');
    check('owner approves', (await call('/api/admin/users/' + casey.id + '/approve', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf })).status === 200);
    r = await call('/api/auth/login', { method: 'POST', json: { username: 'casey', password: 'purple shelf ladder 9' } }); const cs = { cookie: r.cookie, csrf: r.data && r.data.csrf }; check('approved member signs in', r.status === 200);
    const formBody = new URLSearchParams({ username: 'casey', password: 'purple shelf ladder 9', remember: '1', csrf: 'anon' }).toString();
    r = await call('/api/auth/login', { method: 'POST', body: formBody, csrf: false, headers: { origin: B, accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' } });
    const formSession = { cookie: r.cookie }; check('browser form sign-in creates a persistent PostgreSQL session', r.status === 303 && r.location === '/' && /HttpOnly/.test(r.setCookie || '') && /Max-Age=/.test(r.setCookie || ''), JSON.stringify({ status: r.status, location: r.location, setCookie: r.setCookie, data: r.data, text: r.text }));
    r = await call('/api/me', { cookie: formSession.cookie }); check('browser form session verifies through PostgreSQL', r.status === 200 && r.data.signedIn && r.data.user.status === 'approved', JSON.stringify({ status: r.status, data: r.data }));
    if (sharp) {
      const img = await sharp({ create: { width: 400, height: 900, channels: 3, background: '#88aa44' } }).withMetadata({ exif: { IFD0: { Artist: 'gps-test' } } }).jpeg().toBuffer();
      const up = (who, rev) => call('/api/bays/G1-W-B01-ALL/versions', { method: 'POST', cookie: who.cookie, csrf: who.csrf, body: img, headers: { 'content-type': 'image/jpeg', 'x-lcd-base-rev': String(rev), 'x-lcd-meta': Buffer.from('{"note":"pg"}').toString('base64') } });
      r = await up(cs, 0); check('upload stored (versions + private blob)', r.status === 201 && blobs.m.size === 1, r.status);
      const vid = r.data && r.data.version.id;
      r = await call('/api/images/' + vid, { cookie: owner.cookie }); check('image served to approved user', r.status === 200);
      r = await call('/api/images/' + vid); check('currently assigned image served to guest', r.status === 200);
      r = await call('/api/manifest.json'); const publicCurrent = r.data.assignments['G1-W-B01-ALL'];
      check('guest manifest exposes assigned image but redacts private metadata', !!publicCurrent && publicCurrent.id === vid && !publicCurrent.uploadedBy && !publicCurrent.originalUrl && !publicCurrent.note && !publicCurrent.sha256);
      r = await call('/api/bays/G1-W-B01-ALL/versions'); check('guest cannot read revision history', r.status === 401);
      const stored = [...blobs.m.values()][0].buffer; check('stored image is re-encoded WebP without the EXIF tag', stored.toString('ascii', 8, 12) === 'WEBP' && !stored.includes(Buffer.from('gps-test')));
      r = await up(owner, 0); check('stale base revision -> 409', r.status === 409);
      r = await call('/api/bays?since=0', { cookie: owner.cookie }); check('poll sees the change with author', r.data.shared['G1-W-B01-ALL'] && r.data.shared['G1-W-B01-ALL'].current.uploadedBy === 'Casey');
      for (let i = 1; i <= 6; i++) await up(owner, i);
      r = await call('/api/admin/settings', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { retainVersions: 2 } }); check('retention below minimum refused', r.status === 400);
      r = await call('/api/admin/settings', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { retainVersions: 5 } }); check('owner sets retention to 5', r.status === 200);
      r = await call('/api/admin/settings', { method: 'POST', cookie: cs.cookie, csrf: cs.csrf, json: { retainVersions: 5 } }); check('member cannot change retention', r.status === 403);
      r = await call('/api/admin/retention', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { dryRun: true } }); check('dry run counts 2 old versions', r.data && r.data.wouldRemove === 2, JSON.stringify(r.data));
      r = await call('/api/admin/retention', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { dryRun: false, expect: 99 } }); check('clean-up refuses a count that was not previewed', r.status === 409);
      r = await call('/api/admin/retention', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { dryRun: false, expect: 2 } }); check('clean-up soft-removes 2', r.data && r.data.removed === 2);
      r = await call('/api/bays/G1-W-B01-ALL/versions', { cookie: owner.cookie }); check('5 versions remain visible, current kept', r.data.versions.length === 5 && r.data.versions.some((v) => v.id === r.data.current));
      const removed = (await pool.query('SELECT id FROM versions WHERE deleted_at IS NOT NULL')).rows.map((x) => x.id);
      r = await call('/api/bays/G1-W-B01-ALL/restore', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { versionId: removed[0], baseRev: r.data.rev } }); check('a removed version can still be restored (grace period)', r.status === 200);
      const beforePlaceholder = await call('/api/bays/G1-W-B01-ALL/versions', { cookie: owner.cookie });
      r = await call('/api/bays/G1-W-B01-ALL/restore', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf, json: { versionId: null, baseRev: beforePlaceholder.data.rev } });
      const afterPlaceholder = await call('/api/bays/G1-W-B01-ALL/versions', { cookie: owner.cookie });
      check('restoring the original placeholder persists a null current pointer', r.status === 200 && afterPlaceholder.data.current === null);
      check('placeholder restoration preserves all prior photo revisions', afterPlaceholder.data.versions.length === beforePlaceholder.data.versions.length);
      check('database current_kind tracks the placeholder restoration', (await pool.query('SELECT current_kind FROM bays WHERE id=$1', ['G1-W-B01-ALL'])).rows[0].current_kind === 'placeholder');
    } else check('sharp installed for upload tests', false);
    // rate limits live in the database (shared by all serverless instances)
    let blocked = false; for (let i = 0; i < 8; i++) { r = await call('/api/auth/login', { method: 'POST', json: { username: 'nobody', password: 'wrong password!!' } }); if (r.status === 429) blocked = true; }
    check('login rate limit enforced from the database', blocked && (await pool.query("SELECT count FROM rate_limits WHERE key='loginUser:nobody'")).rows[0].count >= 6);
    // revoke is immediate
    check('owner revokes', (await call('/api/admin/users/' + casey.id + '/revoke', { method: 'POST', cookie: owner.cookie, csrf: owner.csrf })).status === 200);
    r = await call('/api/manifest.json', { cookie: cs.cookie }); check('revoked member retains public read-only simulator data', r.status === 200);
    check('revoked member sessions deleted', (await pool.query('SELECT count(*)::int AS n FROM sessions WHERE user_id=$1', [casey.id])).rows[0].n === 0);
    r = await call('/assets/store3d.js', { cookie: cs.cookie }); check('revoked member can still load public simulator files', r.status === 200);
    check('audit rows written', (await pool.query('SELECT count(*)::int AS n FROM audit')).rows[0].n >= 8);
    check('only one owner allowed by the schema', await pool.query("INSERT INTO users (id, username, role, status, created_at, data) VALUES ('x','second','owner','approved',0,'{}')").then(() => false, () => true));
  } catch (e) { console.error(e); results.push(false); }
  finally { srv.close(); await db.close(); fs.rmSync(staticDir, { recursive: true, force: true }); }
  const passed = results.filter(Boolean).length; console.log(`\n${passed}/${results.length} passed`); process.exit(passed === results.length ? 0 : 1);
})();
