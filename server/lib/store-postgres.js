'use strict';
// Production storage adapter: Neon Postgres (data, sessions, audit, rate limits, world-texture metadata) + private Vercel Blob (images and textures).
// It implements the SAME interface as LocalStore, so app.js runs unchanged:
//   refresh(scope)  load a snapshot for this request ('auth' = users + sessions only, for static files)
//   refreshPoll(since) read auth + cursor; reload bays/versions only when the cursor changes
//   refreshImage(id) read auth + one bay version for an image request
//   refreshPhotoInboxImage(id) read auth + one inbox row for a thumbnail request
//   read(fn)        run fn on the snapshot (synchronous)
//   mutate(fn)      BEGIN; advisory lock; load fresh; fn(draft); write only the rows that changed; COMMIT
//   putBlob/getBlob/delBlob, limits() -> database-backed rate limits shared by every serverless instance.
// Fine for a small private team (few users, a few thousand photo versions). Tested against PGlite (embedded Postgres);
// NOT yet run against a real Neon database.
const LOCK_ID = 7342001;
const AUDIT_WINDOW = 2000;
const clone = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function neonPool(env) {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set (LCD_STORE=postgres)');
  const { Pool } = require('@neondatabase/serverless');
  return new Pool({ connectionString: env.DATABASE_URL, max: 3 });
}

class PostgresStore {
  constructor(pool, blobs) { this.pool = pool; this.blobs = blobs; this.state = null; this.queue = Promise.resolve(); }
  async q(sql, params) { return this.pool.query(sql, params); }
  async loadAuth(c, st, now = Date.now()) {
    for (const r of (await c.query('SELECT id, username, google_sub, role, status, created_at, data FROM users ORDER BY created_at')).rows)
      st.users.push({ ...r.data, id: r.id, username: r.username, googleSub: r.google_sub || undefined, role: r.role, status: r.status, createdAt: +r.created_at });
    for (const r of (await c.query('SELECT id, user_id, expires_at, data FROM sessions WHERE expires_at > $1', [now])).rows)
      st.sessions[r.id] = { ...r.data, userId: r.user_id, expiresAt: +r.expires_at };
  }
  async load(c, scope) {
    const now = Date.now();
    const st = { schema: 1, users: [], sessions: {}, bays: {}, versions: {}, photoInbox: {}, worldTextures: [], audit: [], oauth: {}, cursor: 0, settings: undefined, _scope: scope };
    await this.loadAuth(c, st, now);
    if (scope === 'auth') return st;
    for (const r of (await c.query('SELECT id, rev, seq, current FROM bays')).rows) st.bays[r.id] = { rev: r.rev, seq: +r.seq, current: r.current, currentKind: r.current ? 'image' : 'placeholder' };
    for (const r of (await c.query('SELECT id, bay_id, blob_key, uploaded_at, deleted_at, data FROM versions')).rows)
      st.versions[r.id] = { ...r.data, id: r.id, bayId: r.bay_id, blobKey: r.blob_key, uploadedAt: +r.uploaded_at, ...(r.deleted_at != null ? { deletedAt: +r.deleted_at } : {}) };
    for (const r of (await c.query('SELECT id, blob_key, uploaded_at, deleted_at, data FROM photo_inbox')).rows)
      st.photoInbox[r.id] = { ...r.data, id: r.id, blobKey: r.blob_key, uploadedAt: +r.uploaded_at, ...(r.deleted_at != null ? { deletedAt: +r.deleted_at } : {}) };
    for (const r of (await c.query('SELECT id, at, action, actor, bay_id, data FROM audit ORDER BY at DESC LIMIT $1', [AUDIT_WINDOW])).rows.reverse())
      st.audit.push({ ...r.data, id: r.id, at: +r.at, action: r.action, actor: r.actor || undefined, bayId: r.bay_id || undefined });
    for (const r of (await c.query('SELECT id, expires_at, data FROM oauth_states WHERE expires_at > $1', [now])).rows) st.oauth[r.id] = { ...r.data, exp: +r.expires_at };
    for (const r of (await c.query("SELECT key, value FROM meta WHERE key IN ('cursor', 'settings', 'world_edits', 'world_textures')")).rows) {
      if (r.key === 'cursor') st.cursor = +r.value;
      else if (r.key === 'world_edits') st.world = r.value;
      else if (r.key === 'world_textures') st.worldTextures = Array.isArray(r.value) ? r.value : [];
      else st.settings = r.value;
    }
    return st;
  }
  async refresh(scope = 'full') { this.state = await this.load(this.pool, scope); }
  async refreshWorldTextures() {
    const r = await this.pool.query("SELECT value FROM meta WHERE key = 'world_textures'");
    const value = r.rows[0] && Array.isArray(r.rows[0].value) ? r.rows[0].value : [];
    const st = { schema: 1, users: [], sessions: {}, worldTextures: value };
    await this.loadAuth(this.pool, st);
    this.state = st;
  }
  async readWorld() { const r = await this.pool.query("SELECT value FROM meta WHERE key = 'world_edits'"); return r.rows[0] ? r.rows[0].value : null; }
  async refreshPoll(since) {
    if (!Number.isSafeInteger(since) || since < 0) return this.refresh('full');
    const st = { schema: 1, users: [], sessions: {}, bays: {}, versions: {}, photoInbox: {}, audit: [], oauth: {}, cursor: 0, settings: undefined, _scope: 'poll' };
    await this.loadAuth(this.pool, st);
    const meta = await this.pool.query("SELECT value FROM meta WHERE key = 'cursor'");
    const cursor = meta.rows.length ? Number(meta.rows[0].value) : 0;
    if (!Number.isSafeInteger(cursor) || cursor < 0) throw new Error('Invalid change cursor.');
    if (cursor !== since) return this.refresh('full');
    st.cursor = cursor;
    this.state = st;
  }
  async refreshImage(id) {
    const now = Date.now();
    const st = { schema: 1, users: [], sessions: {}, bays: {}, versions: {}, audit: [], oauth: {}, cursor: 0, settings: undefined, _scope: 'image' };
    await this.loadAuth(this.pool, st, now);
    const rows = (await this.pool.query(`SELECT v.id, v.bay_id, v.blob_key, v.uploaded_at, v.deleted_at, v.data,
        b.id AS assigned_bay_id, b.rev AS assigned_rev, b.seq AS assigned_seq
      FROM versions v LEFT JOIN bays b ON b.current = v.id WHERE v.id = $1`, [id])).rows;
    for (const r of rows) {
      st.versions[r.id] = { ...r.data, id: r.id, bayId: r.bay_id, blobKey: r.blob_key, uploadedAt: +r.uploaded_at, ...(r.deleted_at != null ? { deletedAt: +r.deleted_at } : {}) };
      if (r.assigned_bay_id) st.bays[r.assigned_bay_id] = { rev: r.assigned_rev, seq: +r.assigned_seq, current: r.id, currentKind: 'image' };
    }
    const meta = await this.pool.query("SELECT value FROM meta WHERE key = 'cursor'");
    st.cursor = meta.rows.length ? Number(meta.rows[0].value) : 0;
    this.state = st;
  }
  async refreshPhotoInboxImage(id) {
    const st = { schema: 1, users: [], sessions: {}, bays: {}, versions: {}, photoInbox: {}, audit: [], oauth: {}, cursor: 0, settings: undefined, _scope: 'photo-inbox-image' };
    await this.loadAuth(this.pool, st);
    const rows = (await this.pool.query('SELECT id, blob_key, uploaded_at, deleted_at, data FROM photo_inbox WHERE id = $1', [id])).rows;
    for (const r of rows)
      st.photoInbox[r.id] = { ...r.data, id: r.id, blobKey: r.blob_key, uploadedAt: +r.uploaded_at, ...(r.deleted_at != null ? { deletedAt: +r.deleted_at } : {}) };
    this.state = st;
  }
  read(fn) { if (!this.state) throw new Error('store.refresh() was not called'); return fn(this.state); }
  mutate(fn) {
    const run = this.queue.then(async () => {
      const c = await this.pool.connect();
      try {
        await c.query('BEGIN');
        await c.query('SELECT pg_advisory_xact_lock($1)', [LOCK_ID]);
        const base = await this.load(c, 'full');
        const draft = clone(base);
        const result = fn(draft);
        await this.write(c, base, draft);
        await c.query('COMMIT');
        this.state = draft;
        return result;
      } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; } finally { c.release(); }
    });
    this.queue = run.catch(() => {});
    return run;
  }
  async write(c, a, b) {
    const pick = (o, drop) => { const x = { ...o }; for (const k of drop) delete x[k]; return x; };
    const ua = new Map(a.users.map((u) => [u.id, u])), ub = new Map(b.users.map((u) => [u.id, u]));
    for (const u of b.users) if (!same(ua.get(u.id), u))
      await c.query(`INSERT INTO users (id, username, google_sub, role, status, created_at, data) VALUES ($1,$2,$3,$4,$5,$6,$7)
        ON CONFLICT (id) DO UPDATE SET username=EXCLUDED.username, google_sub=EXCLUDED.google_sub, role=EXCLUDED.role, status=EXCLUDED.status, data=EXCLUDED.data`,
        [u.id, u.username, u.googleSub || null, u.role, u.status, u.createdAt, pick(u, ['id', 'username', 'googleSub', 'role', 'status', 'createdAt'])]);
    for (const [id, s] of Object.entries(b.sessions)) if (!same(a.sessions[id], s))
      await c.query('INSERT INTO sessions (id, user_id, expires_at, data) VALUES ($1,$2,$3,$4) ON CONFLICT (id) DO UPDATE SET expires_at=EXCLUDED.expires_at, data=EXCLUDED.data',
        [id, s.userId, s.expiresAt, pick(s, ['userId', 'expiresAt'])]);
    for (const id of Object.keys(a.sessions)) if (!b.sessions[id]) await c.query('DELETE FROM sessions WHERE id=$1', [id]);
    for (const u of a.users) if (!ub.has(u.id)) await c.query('DELETE FROM users WHERE id=$1', [u.id]);
    // `current` is the canonical pointer: NULL selects the original system
    // placeholder, and a version id selects an uploaded image. Keep this
    // write compatible with existing production schemas; current_kind, when
    // present, is derived metadata and is not required to restore placeholders.
    for (const [id, x] of Object.entries(b.bays)) if (!same(a.bays[id], x))
      await c.query('INSERT INTO bays (id, rev, seq, current) VALUES ($1,$2,$3,$4) ON CONFLICT (id) DO UPDATE SET rev=EXCLUDED.rev, seq=EXCLUDED.seq, current=EXCLUDED.current', [id, x.rev, x.seq, x.current || null]);
    for (const [id, v] of Object.entries(b.versions)) if (!same(a.versions[id], v))
      await c.query('INSERT INTO versions (id, bay_id, blob_key, uploaded_at, deleted_at, data) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO UPDATE SET deleted_at=EXCLUDED.deleted_at, data=EXCLUDED.data',
        [id, v.bayId, v.blobKey, v.uploadedAt, v.deletedAt || null, pick(v, ['id', 'bayId', 'blobKey', 'uploadedAt', 'deletedAt'])]);
    for (const id of Object.keys(a.versions)) if (!b.versions[id]) await c.query('DELETE FROM versions WHERE id=$1', [id]);
    const ia = new Map(Object.entries(a.photoInbox || {})), ib = new Map(Object.entries(b.photoInbox || {}));
    for (const [id, item] of ib) if (!same(ia.get(id), item))
      await c.query('INSERT INTO photo_inbox (id, blob_key, uploaded_at, deleted_at, data) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (id) DO UPDATE SET deleted_at=EXCLUDED.deleted_at, data=EXCLUDED.data',
        [id, item.blobKey, item.uploadedAt, item.deletedAt || null, pick(item, ['id', 'blobKey', 'uploadedAt', 'deletedAt'])]);
    for (const id of ia.keys()) if (!ib.has(id)) await c.query('DELETE FROM photo_inbox WHERE id=$1', [id]);
    const seen = new Set(a.audit.map((x) => x.id));
    for (const e of b.audit) if (!seen.has(e.id))
      await c.query('INSERT INTO audit (id, at, action, actor, bay_id, data) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO NOTHING', [e.id, e.at, e.action, e.actor || null, e.bayId || null, pick(e, ['id', 'at', 'action', 'actor', 'bayId'])]);
    for (const [id, o] of Object.entries(b.oauth || {})) if (!same((a.oauth || {})[id], o))
      await c.query('INSERT INTO oauth_states (id, expires_at, data) VALUES ($1,$2,$3) ON CONFLICT (id) DO UPDATE SET expires_at=EXCLUDED.expires_at, data=EXCLUDED.data', [id, o.exp, pick(o, ['exp'])]);
    for (const id of Object.keys(a.oauth || {})) if (!(b.oauth || {})[id]) await c.query('DELETE FROM oauth_states WHERE id=$1', [id]);
    await c.query('DELETE FROM oauth_states WHERE expires_at < $1', [Date.now()]);
    if (a.cursor !== b.cursor) await c.query("INSERT INTO meta (key, value) VALUES ('cursor', $1) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value", [JSON.stringify(b.cursor)]);
    if (!same(a.world, b.world) && b.world) await c.query("INSERT INTO meta (key, value) VALUES ('world_edits', $1) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value", [JSON.stringify(b.world)]);
    if (!same(a.worldTextures || [], b.worldTextures || [])) await c.query("INSERT INTO meta (key, value) VALUES ('world_textures', $1) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value", [JSON.stringify(b.worldTextures || [])]);
    if (!same(a.settings, b.settings) && b.settings) await c.query("INSERT INTO meta (key, value) VALUES ('settings', $1) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value", [JSON.stringify(b.settings)]);
  }
  blobKey(key) { if (!/^[a-f0-9]{64}\.(webp|jpg|png)$/.test(key) && !/^textures\/[a-f0-9]{64}\.webp$/.test(key)) throw new Error('bad blob key'); return key; }
  async putBlob(key, buffer, type) { await this.blobs.put(this.blobKey(key), buffer, type); }
  async getBlob(key) { return this.blobs.get(this.blobKey(key)); }
  async delBlob(key) { await this.blobs.del(this.blobKey(key)); }
  async close() { if (this.pool.end) await this.pool.end(); }
  limits() {
    const pool = this.pool;
    const bump = async (k, win) => (await pool.query(`INSERT INTO rate_limits (key, window_start, count) VALUES ($1, $2, 1)
      ON CONFLICT (key) DO UPDATE SET window_start = CASE WHEN rate_limits.window_start < $3 THEN $2 ELSE rate_limits.window_start END,
                                      count = CASE WHEN rate_limits.window_start < $3 THEN 1 ELSE rate_limits.count + 1 END
      RETURNING count, window_start`, [k, Date.now(), Date.now() - win])).rows[0];
    return {
      async take(name, key, max, win) { const r = await bump(name + ':' + key, win); return r.count <= max; },
      async hit(name, key, win) { await bump(name + ':' + key, win); },
      async reset(name, key) { await pool.query('DELETE FROM rate_limits WHERE key=$1', [name + ':' + key]); },
      async check(name, key, max, win) {
        const r = (await pool.query('SELECT count, window_start FROM rate_limits WHERE key=$1', [name + ':' + key])).rows[0];
        if (!r || +r.window_start < Date.now() - win || r.count < max) return { ok: true };
        return { ok: false, retryAfter: Math.ceil((+r.window_start + win - Date.now()) / 1000) };
      },
    };
  }
}
module.exports = { PostgresStore, neonPool };
