'use strict';
// Loose Change Depot request handler, shared by the local Node server (server/server.js) and the Vercel function (api/index.js).
// Loose Change Depot runs in open-access mode: no account is required for the simulator or shared editing.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('./lib/security');
const { GoogleOidc } = require('./lib/oidc');
const { prune, RETENTION } = require('./lib/retention');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.md': 'text/plain; charset=utf-8' };
const PUBLIC_FILES = new Set([
  '/app/lcd-shared.css', '/manifest.webmanifest', '/apple-touch-icon.png', '/apple-touch-icon-lc-v3.png', '/sw.js',
  '/assets/brand/loose_change_depot_static_lockup.png', '/assets/brand/lockup_original_crop.png',
  '/assets/brand/monogram_from_original_gif.png', '/assets/brand/loose_change_depot_brand_intro.gif',
  '/assets/brand/icon_16.png', '/assets/brand/icon_32.png', '/assets/brand/icon_48.png',
  '/assets/brand/icon_180.png', '/assets/brand/icon_192.png', '/assets/brand/icon_512.png',
  '/app/icons/icon-lc-v3-16.png', '/app/icons/icon-lc-v3-32.png', '/app/icons/icon-lc-v3-48.png',
  '/app/icons/icon-lc-v3-192.png', '/app/icons/icon-lc-v3-512.png', '/app/icons/apple-touch-icon-lc-v3.png'
]);
const USER_RE = /^[a-z0-9][a-z0-9._-]{2,31}$/;
const DAY = 864e5;

function createApp(opts) {
  const { store, limits, staticDir, root } = opts;
  const env = opts.env || process.env;
  const AUTH_ENABLED = false;
  const COOKIE_SECURE = env.LCD_COOKIE_SECURE === '1';
  const TRUST_PROXY = env.LCD_TRUST_PROXY === '1';
  const SESSION_LONG = 30 * DAY, SESSION_SHORT = 12 * 36e5, SESSION_ABS_MAX = 90 * DAY, IDLE_MAX = 30 * DAY, RENEW_AFTER = DAY;
  const MAX_UPLOAD = Math.min(12, +env.LCD_MAX_UPLOAD_MB || 12) * 1024 * 1024, MAX_DIM = 8192, MIN_DIM = 64, MAX_PIXELS = 40e6, OUT_LONG = 2048;
  const MAX_WORLD_TEXTURE_UPLOAD = 4 * 1024 * 1024, MAX_WORLD_TEXTURE_OUTPUT = 2 * 1024 * 1024, MAX_WORLD_TEXTURES = 250;
  const LIVE = env.LCD_LIVE === 'poll' ? 'poll' : 'sse';
  const POLL_MS = Math.max(1000, Math.min(120000, +env.LCD_POLL_MS || 20000));
  const COOKIE = COOKIE_SECURE ? '__Host-lcd_sid' : 'lcd_sid';
  const OAUTH_COOKIE = COOKIE_SECURE ? '__Host-lcd_oauth' : 'lcd_oauth';
  const BUILTIN_DIR = path.join(root, 'src', 'assets', 'bay-imagery');
  const sharp = opts.sharp || null;
  const sse = opts.sse || null; // local server only: { clients:Set, ... }
  const google = GoogleOidc.fromEnv(env);
  const hooks = opts.hooks || {};
  const PUBLIC_USER = Object.freeze({ id: '00000000-0000-4000-8000-000000000000', username: 'visitor', displayName: 'Depot visitor', provider: 'public', role: 'public', status: 'open', createdAt: 0 });

  const BAY_IDS = new Set((fs.readFileSync(path.join(root, 'docs', 'store-directory', 'ID-INDEX.md'), 'utf8').match(/[A-Za-z0-9_-]+-ALL\b/g) || []));
  if (BAY_IDS.size < 100) throw new Error('Could not load whole-bay IDs from docs/store-directory/ID-INDEX.md');
  // Top-stock targets are independent bay histories namespaced to a mapped whole-bay ID.
  function isBayImageId(id) { if (BAY_IDS.has(id)) return true; const m = /^(.*-B\d{2})-OVERSTOCK-ALL$/.exec(id); return !!(m && BAY_IDS.has(m[1] + '-ALL')); }

  // ---------- helpers ----------
  function setFramePolicy(res, allowSameOrigin) {
    const ancestors = allowSameOrigin ? "'self'" : "'none'";
    res.setHeader('X-Frame-Options', allowSameOrigin ? 'SAMEORIGIN' : 'DENY');
    res.setHeader('Content-Security-Policy', `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' blob: data:; media-src 'self' blob:; worker-src 'self'; frame-src 'self'; frame-ancestors ${ancestors}; base-uri 'none'; form-action 'self'; object-src 'none'`);
  }
  function baseHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    setFramePolicy(res, false);
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    if (COOKIE_SECURE) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }
  function json(res, code, body, extra = {}) {
    const data = Buffer.from(JSON.stringify(body));
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': data.length, ...extra });
    res.end(data);
  }
  const CODES = { 400: 'bad_request', 401: 'auth_required', 403: 'forbidden', 404: 'not_found', 405: 'method_not_allowed', 409: 'conflict', 413: 'too_large', 429: 'rate_limited', 500: 'server_error', 503: 'unavailable' };
  function safeErrorTag(error) {
    const code = error && typeof error.code === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(error.code) ? error.code : '';
    if (code) return code;
    const name = error && typeof error.name === 'string' && /^[A-Za-z][A-Za-z0-9]{0,39}$/.test(error.name) ? error.name : '';
    return name || 'UnhandledError';
  }
  const fail = (res, code, error, extra) => json(res, code, { error, code: CODES[code] || 'error', ...(extra || {}) }, code === 429 && extra && extra.retryAfter ? { 'Retry-After': String(Math.ceil(extra.retryAfter / 1000) || 60) } : {});
  function clientIp(req) { return (TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || (req.socket && req.socket.remoteAddress) || '?'; }
  function parseCookies(req) {
    const out = {}; for (const part of String(req.headers.cookie || '').split(';')) { const i = part.indexOf('='); if (i > 0) { try { out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim()); } catch {} } } return out;
  }
  function readBody(req, limit) {
    return new Promise((resolve, reject) => {
      const len = +req.headers['content-length'];
      if (len > limit) { reject(Object.assign(new Error('too large'), { code: 413 })); req.resume(); return; }
      const chunks = []; let size = 0;
      req.on('data', (c) => { size += c.length; if (size > limit) { reject(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } else chunks.push(c); });
      req.on('end', () => resolve(Buffer.concat(chunks)));
      req.on('error', reject);
    });
  }
  async function readJson(req) {
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw Object.assign(new Error('JSON required'), { code: 415 });
    const b = await readBody(req, 16 * 1024);
    try { const v = JSON.parse(b.toString('utf8') || '{}'); if (!v || typeof v !== 'object' || Array.isArray(v)) throw 0; return v; } catch { throw Object.assign(new Error('Bad JSON'), { code: 400 }); }
  }
  function isLoginForm(req) { return /^application\/x-www-form-urlencoded\b/i.test(req.headers['content-type'] || ''); }
  async function readLoginForm(req) {
    const b = await readBody(req, 16 * 1024), form = new URLSearchParams(b.toString('utf8'));
    if (form.get('csrf') !== 'anon') throw Object.assign(new Error('Missing or invalid CSRF field'), { code: 403 });
    return { username: form.get('username') || '', password: form.get('password') || '', remember: form.get('remember') === '1' };
  }
  function sameOrigin(req) {
    const origin = req.headers.origin; if (!origin) return true; // non-browser clients; CSRF header still required
    const proto = (TRUST_PROXY && req.headers['x-forwarded-proto']) || (req.socket && req.socket.encrypted ? 'https' : 'http');
    return origin === `${proto}://${req.headers.host}`;
  }
  const publicUser = (u) => ({ id: u.id, username: u.provider === 'google' ? null : u.username, displayName: u.displayName, email: u.email || null, provider: u.provider || 'password', googleLinked: !!u.googleSub,
    role: u.role, status: u.status, createdAt: u.createdAt, decidedAt: u.decidedAt || null, decidedBy: u.decidedBy || null, lastLoginAt: u.lastLoginAt || null });
  let WORLD_BASE, WORLD_DOC;
  const worldDoc = () => WORLD_DOC || (WORLD_DOC = require('../src/world-doc.js'));
  const worldBase = () => {
    if (WORLD_BASE !== undefined) return WORLD_BASE;
    WORLD_BASE = null;
    for (const f of [path.join(staticDir, 'assets', 'world-base-23073.json'), path.join(__dirname, '..', 'world', 'store-23073', 'world.base.json')]) {
      try { WORLD_BASE = JSON.parse(fs.readFileSync(f, 'utf8')).base || null; if (WORLD_BASE) break; } catch {}
      try { const j = JSON.parse(fs.readFileSync(f, 'utf8')); if (j && j.schema) { WORLD_BASE = j; break; } } catch {}
    }
    return WORLD_BASE;
  };
  const audit = (st, entry) => { st.audit.push({ id: crypto.randomUUID(), at: Date.now(), ...entry }); if (st.audit.length > 20000) st.audit.splice(0, st.audit.length - 20000); };
  const settingsOf = (st) => ({ retainVersions: RETENTION.default, ...(st.settings || {}) });
  const WORK_SCHEMA = 'lcd.work-assignments/1';
  function workAssignmentsOf(st) {
    const saved = settingsOf(st).workAssignments;
    return saved && saved.schema === WORK_SCHEMA && Array.isArray(saved.assignments)
      ? saved : { schema: WORK_SCHEMA, revision: 0, assignments: [] };
  }
  function workAssignmentView(st, task) {
    const skipped = task.skipped || {}, needsFollowUp = [], done = [], remaining = [];
    (task.targetIds || []).forEach((id) => {
      const bay = st.bays[id], version = bay && bay.current && st.versions[bay.current];
      if (version && version.uploadedAt >= task.assignedAt) done.push(id);
      else if (skipped[id]) needsFollowUp.push(id);
      else remaining.push(id);
    });
    const status = task.resolvedAt ? 'resolved' : (done.length === (task.targetIds || []).length ? 'complete' : needsFollowUp.length ? 'needs_follow_up' : 'assigned');
    return {
      id: task.id, title: task.title, assigneeId: task.assigneeId, fixtureId: task.fixtureId, fixtureType: task.fixtureType,
      aisle: task.aisle, face: task.face, layer: task.layer, targetIds: (task.targetIds || []).slice(), assignedAt: task.assignedAt,
      updatedAt: task.updatedAt, revision: task.revision, resolvedAt: task.resolvedAt || null,
      resolvedBy: task.resolvedBy || null, resolutionNote: task.resolutionNote || '', status,
      progress: { total: (task.targetIds || []).length, done: done.length, remaining: remaining.length, needsFollowUp: needsFollowUp.length },
      doneIds: done, remainingIds: remaining, needsFollowUpIds: needsFollowUp
    };
  }

  // ---------- open access identity ----------
  function getSession(req) {
    if (!AUTH_ENABLED) return { id: PUBLIC_USER.id, raw: '', session: { csrf: 'anon', remember: false, createdAt: 0, lastSeen: 0, renewedAt: 0, expiresAt: Number.MAX_SAFE_INTEGER }, user: PUBLIC_USER };
    const raw = parseCookies(req)[COOKIE]; if (!raw || raw.length > 100) return null;
    const id = S.sha256(raw);
    return store.read((st) => {
      const s = st.sessions[id]; if (!s) return null;
      const now = Date.now();
      if (s.expiresAt < now || now - s.lastSeen > IDLE_MAX || now - s.createdAt > SESSION_ABS_MAX) return null;
      const user = st.users.find((u) => u.id === s.userId);
      if (!user) return null;
      return { id, raw, session: s, user };
    });
  }
  function cookieStr(name, value, maxAgeSec, sameSite) {
    const parts = [`${name}=${value}`, 'Path=/', 'HttpOnly', 'SameSite=' + (sameSite || 'Strict')];
    if (COOKIE_SECURE) parts.push('Secure');
    if (maxAgeSec != null) parts.push('Max-Age=' + maxAgeSec);
    return parts.join('; ');
  }
  function addCookie(res, c) { const prev = res.getHeader('Set-Cookie'); res.setHeader('Set-Cookie', prev ? [].concat(prev, c) : c); }
  async function createSession(res, user, remember, req) {
    const raw = S.token(32), csrf = S.token(24), now = Date.now();
    const ttl = remember ? SESSION_LONG : SESSION_SHORT;
    await store.mutate((st) => {
      for (const [k, v] of Object.entries(st.sessions)) if (v.expiresAt < now) delete st.sessions[k];
      st.sessions[S.sha256(raw)] = { userId: user.id, csrf, remember: !!remember, createdAt: now, lastSeen: now, renewedAt: now, expiresAt: now + ttl, ua: String(req.headers['user-agent'] || '').slice(0, 160) };
      const u = st.users.find((x) => x.id === user.id); if (u) u.lastLoginAt = now;
    });
    addCookie(res, cookieStr(COOKIE, raw, remember ? Math.floor(ttl / 1000) : null));
    return csrf;
  }
  const hasOwnerAccess = (user) => !!(user && ((!AUTH_ENABLED && user.id === PUBLIC_USER.id) || (user.status === 'approved' && user.role === 'owner')));
  const approved = (ses) => ses && (!AUTH_ENABLED || ses.user.status === 'approved') ? ses : null;

  // ---------- bay data ----------
  let builtinCache = null, contextCache = null;
  function builtinPresets() {
    if (builtinCache) return builtinCache;
    const m = JSON.parse(fs.readFileSync(path.join(BUILTIN_DIR, 'manifest.json'), 'utf8'));
    const out = {};
    for (const [id, rec] of Object.entries(m.presets || m.assignments || {})) out[id] = { ...rec, url: String(rec.url || '').replace(/^\/assets\/bay-imagery\//, '/api/builtin/'), builtin: true };
    return (builtinCache = out);
  }
  function versionView(v, users) {
    if (!v) return null;
    const u = users.find((x) => x.id === v.uploadedBy);
    return { id: v.id, bayId: v.bayId, url: '/api/images/' + v.id, width: v.width, height: v.height, sha256: v.sha256.slice(0, 16), fit: v.fit, rails: v.rails, note: v.note,
      uploadedAt: v.uploadedAt, uploadedBy: u ? (u.displayName || u.username) : v.uploadedBy === PUBLIC_USER.id ? PUBLIC_USER.displayName : '(deleted account)', uploadedById: v.uploadedBy, bytes: v.bytes, removedAt: v.deletedAt || null,
      originalUrl: v.originalKey ? '/api/images/' + v.id + '/original' : null, edit: v.edit || null };
  }
  function photoInboxView(item, users) {
    const u = users.find((x) => x.id === item.uploadedBy);
    return { id: item.id, filename: item.filename, url: '/api/photo-inbox/' + item.id + '/image', width: item.width, height: item.height,
      bytes: item.bytes, capturedAt: item.capturedAt || item.uploadedAt, captureSource: item.captureSource || 'upload', note: item.note || '',
      uploadedAt: item.uploadedAt, uploadedBy: u ? (u.displayName || u.username) : item.uploadedBy === PUBLIC_USER.id ? PUBLIC_USER.displayName : '(deleted account)', uploadedById: item.uploadedBy,
      status: item.status || 'pending', assignedBayId: item.assignedBayId || null, assignedAt: item.assignedAt || null, assignedVersionId: item.assignedVersionId || null };
  }
  function assignmentsView(st, since) {
    const out = {};
    for (const [id, b] of Object.entries(st.bays)) {
      if (since != null && b.seq <= since) continue;
      const v = b.current ? st.versions[b.current] : null;
      out[id] = { rev: b.rev, seq: b.seq, current: v ? { ...versionView(v, st.users), shared: true } : null };
    }
    return out;
  }
  function publicVersionView(v) {
    if (!v) return null;
    // Gameplay only needs the assigned render. Do not expose uploader identity, notes, hashes,
    // original uploads, byte counts, or non-current history through public read APIs.
    return { id: v.id, bayId: v.bayId, url: '/api/images/' + v.id, width: v.width, height: v.height,
      fit: v.fit, rails: v.rails, uploadedAt: v.uploadedAt, edit: v.edit || null, shared: true };
  }
  function publicAssignmentsView(st, since) {
    const out = {};
    for (const [id, b] of Object.entries(st.bays)) {
      if (since != null && b.seq <= since) continue;
      const v = b.current ? st.versions[b.current] : null;
      out[id] = { rev: b.rev, seq: b.seq, current: publicVersionView(v) };
    }
    return out;
  }
  function broadcast(cursor, bayIds) {
    if (!sse) return;
    const msg = `event: bays\ndata: ${JSON.stringify({ cursor, bays: bayIds })}\n\n`;
    for (const c of sse.clients) { if (!userStillApproved(c.user)) { c.res.end(); sse.clients.delete(c); continue; } c.res.write(msg); }
  }
  function dropLive(uid) { if (sse) for (const c of sse.clients) if (c.user === uid) { c.res.end(); sse.clients.delete(c); } }
  function userStillApproved(uid) { if (!AUTH_ENABLED && uid === PUBLIC_USER.id) return true; return store.read((st) => { const u = st.users.find((x) => x.id === uid); return !!u && u.status === 'approved'; }); }
  async function purgeBlobs(keys) { for (const k of keys || []) { try { await store.delBlob(k); } catch (e) { console.warn('blob cleanup failed', safeErrorTag(e)); } } }

  // ---------- Google sign-in (OpenID Connect, authorization code + PKCE + state + nonce) ----------
  function htmlRedirect(res, to) {
    // A same-origin hop so the SameSite=Strict session cookie is sent on the next load (the callback itself is a cross-site navigation).
    const safe = /^\/(?:signin)?(?:\?m=[a-z-]+)?$/.test(to) ? to : '/';
    const body = Buffer.from(`<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${safe}"><title>Loose Change Depot</title><p style="font:16px system-ui;padding:24px">Continuing… <a href="${safe}">Continue</a></p>`);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': body.length });
    res.end(body);
  }
  async function googleStart(req, res, url) {
    if (!google) return fail(res, 404, 'Google sign-in is not configured on this server.');
    const ip = clientIp(req);
    if (!(await limits.take('oauthIp', ip, 30, 15 * 6e4))) return fail(res, 429, 'Too many sign-in attempts. Try again later.');
    let linkUser = null;
    if (url.searchParams.get('link') === '1') { const ses = approved(getSession(req)); if (!ses) return htmlRedirect(res, '/signin?m=ended'); linkUser = ses.user.id; }
    const state = S.token(32), nonce = S.token(24), verifier = S.token(48), bind = S.token(32), now = Date.now();
    await store.mutate((st) => {
      st.oauth = st.oauth || {};
      for (const [k, v] of Object.entries(st.oauth)) if (v.exp < now) delete st.oauth[k];
      st.oauth[S.sha256(state)] = { nonce, verifier, bind: S.sha256(bind), exp: now + 10 * 6e4, link: linkUser };
    });
    addCookie(res, cookieStr(OAUTH_COOKIE, bind, 600, 'Lax'));
    res.writeHead(302, { Location: google.authUrl({ state, nonce, challenge: S.b64url(crypto.createHash('sha256').update(verifier).digest()) }), 'Cache-Control': 'no-store' });
    res.end();
  }
  function formRedirect(res, to) {
    const safe = /^\/(?:signin)?(?:\?m=[a-z-]+)?$/.test(to) ? to : '/';
    res.writeHead(303, { Location: safe, 'Cache-Control': 'no-store', 'Content-Length': '0' });
    res.end();
  }
  async function googleCallback(req, res, url) {
    if (!google) return fail(res, 404, 'Google sign-in is not configured on this server.');
    addCookie(res, cookieStr(OAUTH_COOKIE, '', 0, 'Lax'));
    const state = String(url.searchParams.get('state') || ''), code = String(url.searchParams.get('code') || '');
    if (url.searchParams.get('error')) return htmlRedirect(res, '/signin?m=google-cancelled');
    if (!state || state.length > 200 || !code || code.length > 2048) return htmlRedirect(res, '/signin?m=google-failed');
    const bind = parseCookies(req)[OAUTH_COOKIE] || '';
    // Single use: the pending record is deleted whether or not the rest succeeds (no replay).
    const rec = await store.mutate((st) => { const k = S.sha256(state), r = st.oauth && st.oauth[k]; if (r) delete st.oauth[k]; return r || null; });
    if (!rec || rec.exp < Date.now() || !S.safeEqual(S.sha256(bind), rec.bind)) return htmlRedirect(res, '/signin?m=google-failed');
    let id;
    try { id = await google.exchangeAndVerify({ code, verifier: rec.verifier, nonce: rec.nonce }); } // access/refresh tokens are discarded inside
    catch (e) { console.warn('Google sign-in rejected:', safeErrorTag(e)); return htmlRedirect(res, '/signin?m=google-failed'); }
    const now = Date.now();
    if (rec.link) {
      const r = await store.mutate((st) => {
        const u = st.users.find((x) => x.id === rec.link); if (!u || u.status !== 'approved') return 'ended';
        if (st.users.some((x) => x.googleSub === id.sub && x.id !== u.id)) return 'google-in-use';
        u.googleSub = id.sub; u.email = u.email || id.email; audit(st, { action: 'account.link-google', actor: u.id, target: u.id }); return 'linked';
      });
      return htmlRedirect(res, '/signin?m=' + r);
    }
    const r = await store.mutate((st) => {
      let u = st.users.find((x) => x.googleSub === id.sub); // link by Google's stable subject id, never by email alone
      if (!u) {
        u = { id: crypto.randomUUID(), username: 'g_' + S.sha256(id.sub).slice(0, 20), provider: 'google', googleSub: id.sub, email: id.email, displayName: String(id.name || id.email).slice(0, 60), role: 'member', status: 'pending', createdAt: now };
        st.users.push(u); audit(st, { action: 'account.request', actor: u.id, target: u.id, via: 'google' });
        return { user: u, created: true };
      }
      if (id.email && u.email !== id.email) u.email = id.email;
      return { user: u };
    });
    const u = r.user;
    if (u.status === 'approved') {
      await createSession(res, u, true, req);
      await store.mutate((st) => audit(st, { action: 'auth.google', actor: u.id }));
      return htmlRedirect(res, '/');
    }
    return htmlRedirect(res, u.status === 'pending' ? '/signin?m=pending' : '/signin?m=access');
  }

  // ---------- API ----------
  async function handleApi(req, res, url) {
    const p = url.pathname, m = req.method;
    const loginForm = p === '/api/auth/login' && m === 'POST' && isLoginForm(req);
    if (!AUTH_ENABLED && p.startsWith('/api/auth/')) {
      if (m === 'GET') return htmlRedirect(res, '/');
      return fail(res, 410, 'Sign-in and account creation are disabled. Depot access is open.');
    }
    if (!AUTH_ENABLED && p === '/api/me' && m === 'GET') {
      return json(res, 200, { signedIn: false, openAccess: true, user: publicUser(PUBLIC_USER), csrf: 'anon', live: LIVE, pollMs: POLL_MS, providers: { google: false, password: false } });
    }
    if (p === '/api/auth/google/start' && m === 'GET') return googleStart(req, res, url);
    if (p === '/api/auth/google/callback' && m === 'GET') return googleCallback(req, res, url);
    const ses = getSession(req);
    const unsafe = m !== 'GET' && m !== 'HEAD';
    if (unsafe) {
      if (!sameOrigin(req)) return fail(res, 403, 'Cross-site request blocked');
      const hdr = req.headers['x-lcd-csrf'];
      if (ses) { if (!S.safeEqual(hdr, ses.session.csrf)) return fail(res, 403, 'Missing or invalid CSRF token'); }
      else if (hdr !== 'anon' && !loginForm) return fail(res, 403, 'Missing CSRF header');
      if (loginForm && !req.headers.origin) return fail(res, 403, 'Could not verify same-origin sign-in. Reload and try again.');
    }

    // ---------- Creative Mode world layout (store 23073) ----------
    // Public read: the published edits overlay every visitor's simulator applies at load (as a script, so it runs before the builder).
    // Write: open to everyone, CSRF-checked above and validated against the deployed base.
    if (p === '/api/world/edits.js' && (m === 'GET' || m === 'HEAD')) {
      const w = typeof store.readWorld === 'function' ? await store.readWorld() : store.read((st) => st.world || null);
      const js = 'window.LCD_WORLD_EDITS=' + JSON.stringify(w ? w.edits : null).replace(/</g, '\\u003c') + ';window.LCD_WORLD_LIVE=' + JSON.stringify(w ? { rev: w.rev, updatedAt: w.updatedAt } : { rev: 0 }) + ';\n';
      const data = Buffer.from(js);
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': data.length });
      return res.end(m === 'HEAD' ? undefined : data);
    }
    if (p === '/api/world/edits' && m === 'GET') {
      const w = store.read((st) => st.world || null), owner = hasOwnerAccess(ses && ses.user);
      return json(res, 200, { edits: w ? w.edits : null, rev: w ? w.rev : 0, updatedAt: w ? w.updatedAt : null, canPublish: owner, signedIn: AUTH_ENABLED && !!ses, openAccess: !AUTH_ENABLED });
    }
    if (p === '/api/world/edits' && m === 'PUT') {
      if (!ses) return fail(res, 401, 'Open access identity unavailable.');
      if (!hasOwnerAccess(ses.user)) return fail(res, 403, 'Only the store owner can publish layout changes.');
      let b;
      try { const raw = await readBody(req, 512 * 1024); b = JSON.parse(raw.toString('utf8') || '{}'); } catch (e) { return fail(res, e && e.code === 413 ? 413 : 400, e && e.code === 413 ? 'Layout too large' : 'Bad JSON'); }
      const edits = b && b.edits;
      if (!edits || typeof edits !== 'object' || !Array.isArray(edits.ops) || edits.ops.length > 5000) return fail(res, 400, 'edits.ops must be a list (max 5000).');
      try { const base = worldBase(); if (base) worldDoc().resolve(base, edits); else return fail(res, 500, 'World base is not deployed.'); }
      catch (e) { return fail(res, 400, 'Layout rejected: ' + String(e && e.message || e).slice(0, 300)); }
      const r = await store.mutate((st) => {
        const cur = st.world || { rev: 0 };
        if (b.expectedRev != null && +b.expectedRev !== (cur.rev || 0)) return { conflict: true, rev: cur.rev || 0 };
        st.world = { rev: (cur.rev || 0) + 1, updatedAt: Date.now(), by: ses.user.id, edits: { schema: edits.schema, baseRevision: edits.baseRevision, ops: edits.ops } };
        audit(st, { action: 'world.publish', actor: ses.user.id, rev: st.world.rev, ops: edits.ops.length });
        return { rev: st.world.rev };
      });
      if (r.conflict) return fail(res, 409, 'The layout was changed in another tab. Reload and try again.', { rev: r.rev });
      return json(res, 200, { ok: true, rev: r.rev });
    }
    if (p === '/api/world/textures' && (m === 'GET' || m === 'HEAD')) {
      const textures = store.read((st) => (st.worldTextures || []).map((texture) => worldTextureView(texture)));
      if (m === 'HEAD') {
        const body = Buffer.from(JSON.stringify({ textures }));
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': body.length });
        return res.end();
      }
      return json(res, 200, { textures });
    }
    let worldTextureMatch;
    if ((worldTextureMatch = p.match(/^\/api\/world\/textures\/([a-f0-9]{64})$/)) && (m === 'GET' || m === 'HEAD')) {
      const texture = store.read((st) => (st.worldTextures || []).find((item) => item.id === worldTextureMatch[1]) || null);
      if (!texture) return fail(res, 404, 'Not found');
      const etag = '"' + texture.id + '"', headers = { 'Content-Type': texture.type || 'image/webp', 'Content-Length': texture.bytes, ETag: etag,
        'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline' };
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); return res.end(); }
      if (m === 'HEAD') { res.writeHead(200, headers); return res.end(); }
      const blob = await store.getBlob(texture.blobKey); if (!blob) return fail(res, 404, 'Not found');
      headers['Content-Type'] = blob.type || headers['Content-Type']; headers['Content-Length'] = blob.buffer.length;
      res.writeHead(200, headers); return res.end(blob.buffer);
    }
    if (p === '/api/world/textures' && m === 'POST') return uploadWorldTexture(req, res, url, ses && ses.user);
    if (p === '/api/me' && m === 'GET') {
      const providers = { google: AUTH_ENABLED && !!google, password: AUTH_ENABLED };
      if (!ses) return json(res, 200, { signedIn: false, sessionEnded: !!parseCookies(req)[COOKIE], ownerExists: store.read((st) => st.users.some((u) => u.role === 'owner')), providers });
      const now = Date.now(), s = ses.session;
      const renew = s.remember && now - (s.renewedAt || s.createdAt) > RENEW_AFTER;
      const newExp = Math.min(s.createdAt + SESSION_ABS_MAX, now + SESSION_LONG);
      await store.mutate((st) => { const x = st.sessions[ses.id]; if (x) { x.lastSeen = now; if (renew) { x.expiresAt = newExp; x.renewedAt = now; } } });
      if (renew) addCookie(res, cookieStr(COOKIE, ses.raw, Math.floor((newExp - now) / 1000)));
      const out = { signedIn: true, user: publicUser(ses.user), csrf: s.csrf, live: LIVE, pollMs: POLL_MS, providers };
      if (ses.user.role === 'owner' && ses.user.status === 'approved') out.pendingCount = store.read((st) => st.users.filter((u) => u.status === 'pending').length);
      return json(res, 200, out);
    }
    if (p === '/api/auth/signup' && m === 'POST') {
      const ip = clientIp(req);
      if (!(await limits.take('signupIp', ip, 5, 60 * 6e4))) return fail(res, 429, 'Too many requests. Try again later.');
      const b = await readJson(req);
      const username = String(b.username || '').trim().toLowerCase(), password = String(b.password || ''), displayName = String(b.displayName || '').trim().slice(0, 60);
      if (!USER_RE.test(username)) return fail(res, 400, 'Username: 3–32 letters, numbers, dot, dash or underscore.');
      if (password.length < 10 || password.length > 200) return fail(res, 400, 'Password must be 10–200 characters.');
      if (password.toLowerCase().includes(username)) return fail(res, 400, 'Password must not contain the username.');
      const passHash = await S.hashPassword(password);
      await store.mutate((st) => {
        if (st.users.some((u) => u.username === username)) return false;
        const u = { id: crypto.randomUUID(), username, displayName: displayName || username, provider: 'password', role: 'member', status: 'pending', passHash, createdAt: Date.now() };
        st.users.push(u); audit(st, { action: 'account.request', actor: u.id, target: u.id }); return true;
      });
      return json(res, 202, { ok: true, message: 'Request sent. The store owner must approve it before you can sign in.' }); // same reply either way (no enumeration)
    }
    if (p === '/api/auth/login' && m === 'POST') {
      const ip = clientIp(req);
      const b = loginForm ? await readLoginForm(req) : await readJson(req);
      const username = String(b.username || '').trim().toLowerCase().slice(0, 64), password = String(b.password || '').slice(0, 200);
      const li = await limits.check('loginIp', ip, 20, 15 * 6e4), lu = await limits.check('loginUser', username, 6, 15 * 6e4);
      if (!li.ok || !lu.ok) return loginForm ? formRedirect(res, '/signin?m=login-rate') : fail(res, 429, 'Too many sign-in attempts. Wait a few minutes and try again.', { retryAfter: Math.max(li.retryAfter || 0, lu.retryAfter || 0) });
      const user = store.read((st) => st.users.find((u) => u.username === username && u.passHash));
      const ok = await S.verifyPassword(password, user && user.passHash);
      if (!ok || !user) { await limits.hit('loginIp', ip, 15 * 6e4); await limits.hit('loginUser', username, 15 * 6e4); return loginForm ? formRedirect(res, '/signin?m=login-failed') : fail(res, 401, 'Wrong username or password.'); }
      await limits.reset('loginUser', username);
      if (user.status !== 'approved') return loginForm ? formRedirect(res, user.status === 'pending' ? '/signin?m=login-pending' : '/signin?m=login-access') : fail(res, 403, user.status === 'pending' ? 'Your account is waiting for the owner\'s approval.' : 'This account does not have access.', { status: user.status });
      const csrf = await createSession(res, user, b.remember !== false, req);
      await store.mutate((st) => audit(st, { action: 'auth.login', actor: user.id }));
      if (loginForm) return formRedirect(res, '/');
      return json(res, 200, { ok: true, user: publicUser(user), csrf });
    }
    if (p === '/api/auth/logout' && m === 'POST') {
      if (ses) await store.mutate((st) => { delete st.sessions[ses.id]; });
      addCookie(res, cookieStr(COOKIE, '', 0));
      return json(res, 200, { ok: true });
    }

    // Public read-only simulator data. Only each bay's current assigned render is exposed;
    // history, originals, presets, uploads, restores, and admin APIs remain behind the gate below.
    if (p === '/api/bays' && m === 'GET' && !approved(ses)) {
      const since = url.searchParams.has('since') ? +url.searchParams.get('since') : null;
      const cursor = store.read((st) => st.cursor), etag = 'W/"public-c' + cursor + '-' + since + '"';
      if (since != null && req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'no-store' }); return res.end(); }
      const view = store.read((st) => ({ cursor: st.cursor, shared: publicAssignmentsView(st, Number.isFinite(since) ? since : null) }));
      return json(res, 200, view, { ETag: etag, 'Cache-Control': 'no-store' });
    }
    if (p === '/api/manifest.json' && m === 'GET' && !approved(ses)) {
      const view = store.read((st) => {
        const assignments = {};
        for (const [id, b] of Object.entries(st.bays)) {
          const v = b.current && st.versions[b.current];
          if (v) assignments[id] = { ...publicVersionView(v), rev: b.rev };
        }
        return { version: 2, presets: {}, assignments, cursor: st.cursor };
      });
      return json(res, 200, view, { 'Cache-Control': 'no-store' });
    }
    let publicImageMatch;
    if ((publicImageMatch = p.match(/^\/api\/images\/([0-9a-f-]{36})$/)) && m === 'GET' && !approved(ses)) {
      const v = store.read((st) => Object.values(st.bays).some((b) => b.current === publicImageMatch[1]) ? st.versions[publicImageMatch[1]] : null);
      if (v) {
        const etag = '\"' + v.id + '\"';
        if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'public, max-age=31536000, immutable' }); return res.end(); }
        const blob = await store.getBlob(v.blobKey); if (!blob) return fail(res, 404, 'Not found');
        res.writeHead(200, { 'Content-Type': blob.type, 'Content-Length': blob.buffer.length, ETag: etag, 'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline' });
        return res.end(blob.buffer);
      }
    }

    // --- shared history, writes, presets, and settings ---
    if (!ses) return fail(res, 401, 'Open access identity unavailable.');
    if (AUTH_ENABLED && ses.user.status !== 'approved') return fail(res, 403, 'Account not approved', { status: ses.user.status });
    const me = ses.user, isOwner = hasOwnerAccess(me);

    if (p === '/api/work/assignments' && m === 'GET') {
      return json(res, 200, store.read((st) => {
        const saved = workAssignmentsOf(st);
        const assignments = saved.assignments.filter((t) => isOwner || t.assigneeId === me.id).map((t) => workAssignmentView(st, t));
        const members = isOwner ? [{ id: PUBLIC_USER.id, name: 'Anyone using the Depot' }, ...st.users.filter((u) => u.status === 'approved' && u.role !== 'owner').map((u) => ({ id: u.id, name: u.displayName || u.username }))] : [];
        return { schema: WORK_SCHEMA, revision: saved.revision || 0, assignments, members };
      }));
    }
    if (p === '/api/admin/work/assignments' && m === 'POST') {
      if (!isOwner) return fail(res, 403, 'Owner only');
      const b = await readJson(req), targetIds = Array.isArray(b.targetIds) ? b.targetIds.map((x) => String(x)) : [];
      const unique = Array.from(new Set(targetIds)), title = String(b.title || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 100);
      const fixtureId = String(b.fixtureId || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 100);
      const aisle = String(b.aisle || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 80);
      const face = String(b.face || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 32);
      const layer = ['selling', 'overstock', 'both'].includes(b.layer) ? b.layer : '';
      if (!/^[0-9a-f-]{36}$/i.test(String(b.assigneeId || ''))) return fail(res, 400, 'Choose an approved staff member.');
      if (targetIds.length < 2 || targetIds.length > 240 || unique.length !== targetIds.length || unique.some((id) => !isBayImageId(id))) return fail(res, 400, 'Choose two or more distinct mapped bay targets.');
      if (!layer || !fixtureId || !face || targetIds.some((id) => (layer === 'selling' && /-OVERSTOCK-ALL$/.test(id)) || (layer === 'overstock' && !/-OVERSTOCK-ALL$/.test(id)))) return fail(res, 400, 'The fixture face, image layer, or target list is invalid.');
      const now = Date.now(), id = crypto.randomUUID();
      const r = await store.mutate((st) => {
        const saved = workAssignmentsOf(st), assignee = !AUTH_ENABLED && b.assigneeId === PUBLIC_USER.id ? PUBLIC_USER : st.users.find((u) => u.id === b.assigneeId && u.status === 'approved' && u.role !== 'owner');
        if (!assignee) return { error: 400, message: 'The selected staff member is no longer approved.' };
        if (Number.isInteger(+b.revision) && +b.revision !== (saved.revision || 0)) return { conflict: true, revision: saved.revision || 0 };
        if (saved.assignments.length >= 500) return { error: 400, message: 'The assignment list is full. Resolve older tasks first.' };
        const doc = JSON.parse(JSON.stringify(saved));
        const task = { id, title: title || ('Update ' + (aisle || fixtureId) + ' · ' + face), assigneeId: assignee.id, fixtureId, fixtureType: String(b.fixtureType || 'fixture').slice(0, 60), aisle, face, layer,
          targetIds: unique, assignedAt: now, updatedAt: now, revision: 1, skipped: {}, history: [{ revision: 1, at: now, actor: me.id, action: 'created' }] };
        doc.assignments.push(task); doc.revision = (doc.revision || 0) + 1;
        st.settings = { ...settingsOf(st), workAssignments: doc };
        audit(st, { action: 'work.assignment.create', actor: me.id, target: assignee.id, workId: id, fixtureId, face, layer, targetCount: unique.length });
        return { id: task.id, assignee: assignee.displayName || assignee.username };
      });
      if (r.conflict) return fail(res, 409, 'The assignment list changed. Refresh and try again.', { revision: r.revision });
      if (r.error) return fail(res, r.error, r.message);
      const task = store.read((st) => workAssignmentView(st, workAssignmentsOf(st).assignments.find((t) => t.id === r.id)));
      return json(res, 201, { ok: true, assignment: task });
    }
    const workMatch = p.match(/^\/api\/work\/assignments\/([0-9a-f-]{36})$/i);
    if (workMatch && m === 'PATCH') {
      const b = await readJson(req), workId = workMatch[1], now = Date.now();
      const r = await store.mutate((st) => {
        const saved = workAssignmentsOf(st), doc = JSON.parse(JSON.stringify(saved)), task = doc.assignments.find((t) => t.id === workId);
        if (!task) return { error: 404, message: 'Assignment not found.' };
        if (!isOwner && task.assigneeId !== me.id) return { error: 403, message: 'This assignment belongs to another staff member.' };
        if (Number.isInteger(+b.revision) && +b.revision !== task.revision) return { conflict: true, task: workAssignmentView(st, task) };
        const changes = [];
        if (Array.isArray(b.skipIds) || Array.isArray(b.unskipIds)) {
          const skipIds = Array.isArray(b.skipIds) ? b.skipIds.map(String) : [], unskipIds = Array.isArray(b.unskipIds) ? b.unskipIds.map(String) : [];
          if (skipIds.concat(unskipIds).some((id) => !task.targetIds.includes(id))) return { error: 400, message: 'A skipped bay is outside this assignment.' };
          task.skipped = task.skipped || {};
          skipIds.forEach((targetId) => { task.skipped[targetId] = { at: now, by: me.id }; });
          unskipIds.forEach((targetId) => { delete task.skipped[targetId]; });
          if (skipIds.length || unskipIds.length) changes.push({ action: 'progress', skipIds, unskipIds });
        }
        if (isOwner && b.assigneeId != null && b.assigneeId !== task.assigneeId) {
          const next = !AUTH_ENABLED && b.assigneeId === PUBLIC_USER.id ? PUBLIC_USER : st.users.find((u) => u.id === b.assigneeId && u.status === 'approved' && u.role !== 'owner');
          if (!next) return { error: 400, message: 'The selected staff member is no longer approved.' };
          task.assigneeId = next.id; changes.push({ action: 'reassigned', to: next.id });
        }
        if (isOwner && b.resolve === true && !task.resolvedAt) {
          task.resolvedAt = now; task.resolvedBy = me.id; task.resolutionNote = String(b.resolutionNote || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 200); changes.push({ action: 'resolved' });
        }
        if (isOwner && b.reopen === true && task.resolvedAt) {
          delete task.resolvedAt; delete task.resolvedBy; delete task.resolutionNote; changes.push({ action: 'reopened' });
        }
        if (!changes.length) return { error: 400, message: 'No assignment change was provided.' };
        task.updatedAt = now; task.revision = (task.revision || 0) + 1;
        task.history = Array.isArray(task.history) ? task.history : [];
        task.history.push({ revision: task.revision, at: now, actor: me.id, changes });
        if (task.history.length > 60) task.history.splice(0, task.history.length - 60);
        doc.revision = (doc.revision || 0) + 1; st.settings = { ...settingsOf(st), workAssignments: doc };
        changes.forEach((change) => audit(st, { action: 'work.assignment.' + change.action, actor: me.id, target: task.assigneeId, workId, fixtureId: task.fixtureId, face: task.face, ...(change.action === 'reassigned' ? { previousAssignee: saved.assignments.find((t) => t.id === workId).assigneeId } : {}), ...(change.skipIds && change.skipIds.length ? { skippedIds: change.skipIds } : {}), ...(change.unskipIds && change.unskipIds.length ? { unskippedIds: change.unskipIds } : {}) }));
        return { id: workId };
      });
      if (r.conflict) return fail(res, 409, 'This assignment changed. Refresh its latest progress.', { assignment: r.task });
      if (r.error) return fail(res, r.error, r.message);
      const task = store.read((st) => workAssignmentView(st, workAssignmentsOf(st).assignments.find((t) => t.id === r.id)));
      return json(res, 200, { ok: true, assignment: task });
    }

    if (p === '/api/bays' && m === 'GET') {
      const since = url.searchParams.has('since') ? +url.searchParams.get('since') : null;
      const cursor = store.read((st) => st.cursor), etag = `"c${cursor}-${since}"`;
      if (since != null && req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'private, no-cache' }); return res.end(); }
      const view = store.read((st) => ({ cursor: st.cursor, shared: assignmentsView(st, Number.isFinite(since) ? since : null) }));
      if (since == null) view.presets = builtinPresets();
      return json(res, 200, view, { ETag: etag, 'Cache-Control': 'private, no-cache' });
    }
    if (p === '/api/manifest.json' && m === 'GET') {
      const assignments = {};
      store.read((st) => { for (const [id, b] of Object.entries(st.bays)) { const v = b.current && st.versions[b.current]; if (v) assignments[id] = { ...versionView(v, st.users), shared: true, rev: b.rev }; } });
      return json(res, 200, { version: 2, presets: builtinPresets(), assignments, cursor: store.read((st) => st.cursor) });
    }
    if (p === '/api/events' && m === 'GET') {
      if (LIVE === 'poll' || !sse) return fail(res, 404, 'Live events are off; poll /api/bays?since=<cursor>');
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
      res.write(`event: hello\ndata: ${JSON.stringify({ cursor: store.read((st) => st.cursor) })}\n\n`);
      const c = { res, user: me.id, sid: ses.id }; sse.clients.add(c);
      const ping = setInterval(() => { if (!sessionAlive(c.sid) || !userStillApproved(c.user)) { res.end(); } else res.write(': ping\n\n'); }, 25000);
      req.on('close', () => { clearInterval(ping); sse.clients.delete(c); });
      return;
    }
    let mm;
    if (p === '/api/photo-inbox' && m === 'GET') {
      const items = store.read((st) => Object.values(st.photoInbox || {}).filter((item) => !item.deletedAt)
        .sort((a, b) => (b.capturedAt || b.uploadedAt) - (a.capturedAt || a.uploadedAt))
        .map((item) => photoInboxView(item, st.users)));
      return json(res, 200, { cursor: store.read((st) => st.cursor), items });
    }
    if (p === '/api/photo-inbox' && m === 'POST') return uploadPhotoInbox(req, res, me);
    if ((mm = p.match(/^\/api\/photo-inbox\/([0-9a-f-]{36})\/image$/)) && m === 'GET') {
      const item = store.read((st) => (st.photoInbox || {})[mm[1]]);
      if (!item || item.deletedAt) return fail(res, 404, 'Not found');
      const etag = '"pi' + item.id + '"';
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'private, no-cache' }); return res.end(); }
      const blob = await store.getBlob(item.blobKey); if (!blob) return fail(res, 404, 'Not found');
      res.writeHead(200, { 'Content-Type': blob.type, 'Content-Length': blob.buffer.length, ETag: etag, 'Cache-Control': 'private, no-cache', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline' });
      return res.end(blob.buffer);
    }
    if ((mm = p.match(/^\/api\/photo-inbox\/([0-9a-f-]{36})$/)) && m === 'PATCH') {
      const b = await readJson(req), note = String(b.note || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 200);
      const r = await store.mutate((st) => {
        const item = (st.photoInbox || {})[mm[1]]; if (!item || item.deletedAt) return { missing: true };
        item.note = note;
        if (item.assignedVersionId && st.versions[item.assignedVersionId]) st.versions[item.assignedVersionId].note = note;
        st.cursor++;
        audit(st, { action: 'photo-inbox.note', actor: me.id, photoId: item.id, bayId: item.assignedBayId || undefined });
        return { ok: true, cursor: st.cursor, item: photoInboxView(item, st.users) };
      });
      if (r.missing) return fail(res, 404, 'Photo not found');
      broadcast(r.cursor, r.item.assignedBayId ? [r.item.assignedBayId] : []);
      return json(res, 200, r);
    }
    if ((mm = p.match(/^\/api\/photo-inbox\/([0-9a-f-]{36})$/)) && m === 'DELETE') {
      const r = await store.mutate((st) => {
        const item = (st.photoInbox || {})[mm[1]]; if (!item || item.deletedAt) return { missing: true };
        if (item.status === 'assigned') return { assigned: true };
        item.deletedAt = Date.now(); st.cursor++;
        audit(st, { action: 'photo-inbox.delete', actor: me.id, photoId: item.id });
        const referenced = Object.values(st.versions).some((v) => v.blobKey === item.blobKey || v.originalKey === item.blobKey) ||
          Object.values(st.photoInbox).some((other) => other.id !== item.id && !other.deletedAt && other.blobKey === item.blobKey);
        return { ok: true, cursor: st.cursor, blobs: referenced ? [] : [item.blobKey] };
      });
      if (r.missing) return fail(res, 404, 'Photo not found');
      if (r.assigned) return fail(res, 409, 'A sorted photo stays in bay history.');
      await purgeBlobs(r.blobs); broadcast(r.cursor, []);
      return json(res, 200, { ok: true });
    }
    if ((mm = p.match(/^\/api\/photo-inbox\/([0-9a-f-]{36})\/assign$/)) && m === 'POST') {
      const b = await readJson(req), bayId = String(b.bayId || ''), baseRev = Number(b.baseRev);
      if (!isBayImageId(bayId)) return fail(res, 404, 'Unknown whole-bay ID');
      if (!Number.isInteger(baseRev) || baseRev < 0) return fail(res, 400, 'Missing base revision');
      const r = await store.mutate((st) => {
        const item = (st.photoInbox || {})[mm[1]]; if (!item || item.deletedAt) return { missing: true };
        if (item.status === 'assigned') return { assigned: true, assignedBayId: item.assignedBayId };
        const bay = st.bays[bayId] || { rev: 0, current: null, seq: 0 };
        if (baseRev !== bay.rev) return { conflict: true, latest: assignmentsView({ ...st, bays: { [bayId]: bay } }, null)[bayId] || { rev: 0, current: null } };
        const v = { id: crypto.randomUUID(), bayId, blobKey: item.blobKey, type: 'image/webp', width: item.width, height: item.height, bytes: item.bytes,
          sha256: item.sha256, fit: 'cover', note: item.note || '', uploadedBy: me.id, uploadedAt: Date.now(), sourcePhotoId: item.id, capturedAt: item.capturedAt, captureSource: item.captureSource };
        st.versions[v.id] = v;
        const previousVersion = bay.current; bay.current = v.id; bay.rev++; bay.seq = ++st.cursor; st.bays[bayId] = bay;
        item.status = 'assigned'; item.assignedBayId = bayId; item.assignedVersionId = v.id; item.assignedAt = v.uploadedAt;
        audit(st, { action: 'photo-inbox.assign', actor: me.id, photoId: item.id, bayId, previousVersion, newVersion: v.id });
        const pr = prune(st, { keep: settingsOf(st).retainVersions, bayId, dryRun: false });
        return { ok: true, rev: bay.rev, cursor: st.cursor, version: versionView(v, st.users), item: photoInboxView(item, st.users), blobs: pr.blobs };
      });
      if (r.missing) return fail(res, 404, 'Photo not found');
      if (r.assigned) return fail(res, 409, 'This photo was already sorted into ' + r.assignedBayId + '.', { assignedBayId: r.assignedBayId });
      if (r.conflict) return fail(res, 409, 'This bay changed while you were sorting. Choose it again to review the latest photo.', { latest: r.latest });
      await purgeBlobs(r.blobs); broadcast(r.cursor, [bayId]);
      return json(res, 201, { ok: true, rev: r.rev, cursor: r.cursor, version: r.version, item: r.item });
    }
    if ((mm = p.match(/^\/api\/images\/([0-9a-f-]{36})$/)) && m === 'GET') {
      const v = store.read((st) => st.versions[mm[1]]); if (!v) return fail(res, 404, 'Not found');
      const etag = '"' + v.id + '"';
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'private, no-cache' }); return res.end(); }
      const blob = await store.getBlob(v.blobKey); if (!blob) return fail(res, 404, 'Not found');
      res.writeHead(200, { 'Content-Type': blob.type, 'Content-Length': blob.buffer.length, ETag: etag, 'Cache-Control': 'private, no-cache', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline' });
      return res.end(blob.buffer);
    }
    if ((mm = p.match(/^\/api\/images\/([0-9a-f-]{36})\/original$/)) && m === 'GET') { // untouched upload behind a version (same auth as the image itself)
      const v = store.read((st) => st.versions[mm[1]]); if (!v || !v.originalKey) return fail(res, 404, 'Not found');
      const etag = '"o' + v.originalKey.slice(0, 32) + '"';
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, 'Cache-Control': 'private, no-cache' }); return res.end(); }
      const blob = await store.getBlob(v.originalKey); if (!blob) return fail(res, 404, 'Not found');
      res.writeHead(200, { 'Content-Type': blob.type, 'Content-Length': blob.buffer.length, ETag: etag, 'Cache-Control': 'private, no-cache', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline' });
      return res.end(blob.buffer);
    }
    const contextMatch = p.match(/^\/api\/bay-context\/([A-Za-z0-9_-]{1,64})$/);
    if (contextMatch && m === 'GET') {  // one prompt-free bay record
      if (!contextCache) {
        const data = JSON.parse(fs.readFileSync(path.join(BUILTIN_DIR, 'bay-context.json'), 'utf8')).bays || {};
        contextCache = {};
        for (const [id, record] of Object.entries(data)) {
          const raw = Buffer.from(JSON.stringify(record));
          contextCache[id] = { raw, gz: require('zlib').gzipSync(raw, { level: 9 }), etag: '"bc' + crypto.createHash('sha1').update(raw).digest('hex').slice(0, 16) + '"' };
        }
      }
      const entry = contextCache[contextMatch[1]]; if (!entry) return fail(res, 404, 'Bay context not found');
      const h = { 'Content-Type': 'application/json', 'Cache-Control': 'private, max-age=3600', ETag: entry.etag, Vary: 'Cookie, Accept-Encoding' };
      if (req.headers['if-none-match'] === entry.etag) { res.writeHead(304, h); return res.end(); }
      const gz = /\bgzip\b/.test(req.headers['accept-encoding'] || ''), body = gz ? entry.gz : entry.raw;
      if (gz) h['Content-Encoding'] = 'gzip'; h['Content-Length'] = body.length; res.writeHead(200, h); return res.end(body);
    }
    if ((mm = p.match(/^\/api\/builtin\/([A-Za-z0-9._\/-]+)$/)) && m === 'GET') {
      const rel = path.normalize(mm[1]); const f = path.join(BUILTIN_DIR, rel);
      if (rel.startsWith('..') || !f.startsWith(BUILTIN_DIR + path.sep) || !/\.(webp|jpg|png)$/i.test(f) || !fs.existsSync(f)) return fail(res, 404, 'Not found');
      res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()], 'Cache-Control': 'private, no-cache', 'Content-Security-Policy': "default-src 'none'; sandbox" });
      return fs.createReadStream(f).pipe(res);
    }
    if ((mm = p.match(/^\/api\/bays\/([A-Za-z0-9_-]{1,64})\/versions$/))) {
      const bayId = mm[1]; if (!isBayImageId(bayId)) return fail(res, 404, 'Unknown whole-bay ID');
      if (m === 'GET') return json(res, 200, store.read((st) => ({ bayId, rev: (st.bays[bayId] || {}).rev || 0, current: (st.bays[bayId] || {}).current || null,
        versions: Object.values(st.versions).filter((v) => v.bayId === bayId && !v.deletedAt).sort((a, b) => b.uploadedAt - a.uploadedAt).map((v) => versionView(v, st.users)) })));
      if (m === 'POST') return upload(req, res, me, bayId);
    }
    if ((mm = p.match(/^\/api\/bays\/([A-Za-z0-9_-]{1,64})\/restore$/)) && m === 'POST') {
      const bayId = mm[1]; if (!isBayImageId(bayId)) return fail(res, 404, 'Unknown whole-bay ID');
      const b = await readJson(req); const versionId = b.versionId == null ? null : String(b.versionId), baseRev = +b.baseRev;
      const r = await store.mutate((st) => {
        const bay = st.bays[bayId] || { rev: 0, current: null, seq: 0 };
        if (baseRev !== bay.rev) return { conflict: true, latest: assignmentsView({ ...st, bays: { [bayId]: bay } }, null)[bayId] || { rev: 0 } };
        if (versionId && (!st.versions[versionId] || st.versions[versionId].bayId !== bayId)) return { missing: true };
        if (versionId && st.versions[versionId].deletedAt) delete st.versions[versionId].deletedAt; // recovering a recently removed version
        const prev = bay.current; bay.current = versionId; bay.rev++; bay.seq = ++st.cursor; st.bays[bayId] = bay;
        audit(st, { action: versionId ? 'bay.restore' : 'bay.revert-to-builtin', actor: me.id, bayId, previousVersion: prev, newVersion: versionId });
        return { ok: true, rev: bay.rev, cursor: st.cursor };
      });
      if (r.conflict) return fail(res, 409, 'This bay was changed by someone else.', { latest: r.latest });
      if (r.missing) return fail(res, 404, 'Version not found for this bay');
      broadcast(r.cursor, [bayId]);
      return json(res, 200, r);
    }

    // --- owner only (enforced here, not just hidden in the UI) ---
    if (p.startsWith('/api/admin/')) {
      if (!isOwner) return fail(res, 403, 'Owner only');
      if (p === '/api/admin/users' || p.startsWith('/api/admin/users/')) return fail(res, 404, 'Account management is disabled.');
      if (p === '/api/admin/users' && m === 'GET') return json(res, 200, { users: store.read((st) => st.users.map(publicUser)) });
      if ((mm = p.match(/^\/api\/admin\/users\/([0-9a-f-]{36})\/(approve|reject|revoke|delete)$/)) && m === 'POST') {
        const [, uid, act] = mm;
        const r = await store.mutate((st) => {
          const u = st.users.find((x) => x.id === uid); if (!u) return { code: 404 };
          if (u.role === 'owner') return { code: 400, error: 'The owner account cannot be changed here.' };
          if (act === 'delete') st.users = st.users.filter((x) => x.id !== uid);
          else { u.status = { approve: 'approved', reject: 'rejected', revoke: 'revoked' }[act]; u.decidedAt = Date.now(); u.decidedBy = me.id; }
          if (act !== 'approve') for (const [k, s] of Object.entries(st.sessions)) if (s.userId === uid) delete st.sessions[k];
          audit(st, { action: 'account.' + act, actor: me.id, target: uid, targetName: u.displayName || u.username });
          return { code: 200 };
        });
        if (r.code !== 200) return fail(res, r.code, r.error || 'Not found');
        if (act !== 'approve') dropLive(uid);
        return json(res, 200, { ok: true });
      }
      if (p === '/api/admin/audit' && m === 'GET') {
        const bay = url.searchParams.get('bay'), user = url.searchParams.get('user'), limit = Math.min(500, +url.searchParams.get('limit') || 200);
        return json(res, 200, store.read((st) => {
          const name = (id) => { const u = st.users.find((x) => x.id === id); return u ? (u.displayName || u.username) : id === PUBLIC_USER.id ? PUBLIC_USER.displayName : null; };
          const rows = st.audit.filter((a) => (!bay || a.bayId === bay) && (!user || a.actor === user)).slice(-limit).reverse()
            .map((a) => ({ ...a, actorName: name(a.actor), previousUrl: a.previousVersion ? '/api/images/' + a.previousVersion : null, newUrl: a.newVersion ? '/api/images/' + a.newVersion : null }));
          return { audit: rows, users: st.users.map((u) => ({ id: u.id, name: u.displayName || u.username })) };
        }));
      }
      if (p === '/api/admin/settings') {
        if (m === 'GET') return json(res, 200, { settings: store.read(settingsOf), limits: { minRetain: RETENTION.min, maxRetain: RETENTION.max, graceDays: RETENTION.graceDays } });
        if (m === 'POST') {
          const b = await readJson(req), n = Math.round(+b.retainVersions);
          if (!Number.isFinite(n) || n < RETENTION.min || n > RETENTION.max) return fail(res, 400, `Keep between ${RETENTION.min} and ${RETENTION.max} versions per bay.`);
          await store.mutate((st) => { st.settings = { ...settingsOf(st), retainVersions: n }; audit(st, { action: 'settings.update', actor: me.id, retainVersions: n }); });
          return json(res, 200, { ok: true, settings: store.read(settingsOf) });
        }
      }
      if (p === '/api/admin/retention' && m === 'POST') {
        const b = await readJson(req), dry = b.dryRun !== false;
        const r = await store.mutate((st) => {
          const keep = settingsOf(st).retainVersions;
          const plan = prune(st, { keep, dryRun: true });
          if (dry) return { dry: true, wouldRemove: plan.removed, retainVersions: keep };
          if (+b.expect !== plan.removed) return { mismatch: true, wouldRemove: plan.removed }; // accidental-deletion guard: confirm the exact count you previewed
          const done = prune(st, { keep, dryRun: false });
          if (done.removed || done.purged) audit(st, { action: 'retention.prune', actor: me.id, removed: done.removed, purged: done.purged });
          return { removed: done.removed, purged: done.purged, blobs: done.blobs };
        });
        if (r.mismatch) return fail(res, 409, 'The photo history changed. Preview the clean-up again.', { wouldRemove: r.wouldRemove });
        if (!r.dry) await purgeBlobs(r.blobs);
        return json(res, 200, r.dry ? r : { removed: r.removed, purged: r.purged });
      }
    }
    return fail(res, 404, 'Not found');
  }
  function sessionAlive(id) { if (!AUTH_ENABLED && id === PUBLIC_USER.id) return { userId: PUBLIC_USER.id, expiresAt: Number.MAX_SAFE_INTEGER }; return store.read((st) => { const s = st.sessions[id]; return s && s.expiresAt > Date.now() ? s : null; }); }

  async function upload(req, res, me, bayId) {
    if (!sharp) return fail(res, 503, 'Photo uploads are disabled on this server (image processing is not installed).');
    // Public uploads are bounded by request size, image dimensions, image decoding,
    // per-bay revisions and history retention.
    // Do not cap a legitimate aisle pass by an arbitrary number of photos per hour.
    const ctype = String(req.headers['content-type'] || '').split(';')[0].trim();
    if (!['image/webp', 'image/jpeg', 'image/png'].includes(ctype)) return fail(res, 415, 'Upload a JPEG, PNG or WebP image.');
    const baseRev = +req.headers['x-lcd-base-rev'];
    if (!Number.isInteger(baseRev) || baseRev < 0) return fail(res, 400, 'Missing base revision');
    let meta = {};
    try { meta = JSON.parse(Buffer.from(String(req.headers['x-lcd-meta'] || 'e30'), 'base64').toString('utf8')); } catch { return fail(res, 400, 'Bad metadata'); }
    const fit = meta.fit === 'shelves' ? 'shelves' : 'cover';
    const rails = Array.isArray(meta.rails) ? meta.rails.filter((x) => typeof x === 'number' && x >= 0 && x <= 1).slice(0, 16).map((x) => +x.toFixed(4)) : undefined;
    const note = typeof meta.note === 'string' ? meta.note.replace(/[\u0000-\u001f]/g, ' ').slice(0, 200) : '';
    const edit = cleanEdit(meta.edit);
    let buf = await readBody(req, MAX_UPLOAD), origBuf = null;
    // Optional untouched original, sent in the same body: first X-LCD-Orig-Bytes bytes (so a publish never leaves an orphan original).
    const ob = req.headers['x-lcd-orig-bytes'];
    if (ob != null) {
      const n = +ob; if (!Number.isInteger(n) || n < 1 || n >= buf.length) return fail(res, 400, 'Bad original length');
      origBuf = buf.subarray(0, n); buf = buf.subarray(n);
      const oi = S.sniffImage(origBuf);
      if (!oi || !['image/webp', 'image/jpeg', 'image/png'].includes(oi.type)) return fail(res, 415, 'The original is not a valid image.');
      if (oi.width < MIN_DIM || oi.height < MIN_DIM || oi.width > MAX_DIM || oi.height > MAX_DIM || oi.width * oi.height > MAX_PIXELS) return fail(res, 400, 'Original image size is out of range.');
    }
    const origFrom = typeof meta.originalFrom === 'string' && /^[0-9a-f-]{36}$/.test(meta.originalFrom) ? meta.originalFrom : null;
    const info = S.sniffImage(buf);
    if (!info || info.type !== ctype) return fail(res, 415, 'That file is not a valid image.');
    if (info.width < MIN_DIM || info.height < MIN_DIM || info.width > MAX_DIM || info.height > MAX_DIM || info.width * info.height > MAX_PIXELS) return fail(res, 400, `Image must be ${MIN_DIM}–${MAX_DIM} pixels per side and at most ${MAX_PIXELS / 1e6} megapixels.`);
    // The request handler has already refreshed this store snapshot. Reject edits
    // that were stale before this request started before spending time re-encoding
    // either image or writing content-addressed blobs. Keep the transactional check
    // below because another editor can still publish after this preflight.
    const earlyConflict = store.read((st) => {
      const bay = st.bays[bayId] || { rev: 0, current: null, seq: 0 };
      return baseRev === bay.rev ? null : assignmentsView({ ...st, bays: { [bayId]: bay } }, null)[bayId];
    });
    if (earlyConflict) return fail(res, 409, 'This bay was changed by someone else while you were editing.', { latest: earlyConflict });
    let out;
    try { out = await reencode(buf); } catch { return fail(res, 415, 'That image could not be read. Try another photo.'); }
    const hash = S.sha256(out.buffer), blobKey = `${hash}.webp`;
    let originalKey = null;
    if (origBuf) { let o; try { o = await reencode(origBuf); } catch { return fail(res, 415, 'The original could not be read.'); } originalKey = `${S.sha256(o.buffer)}.webp`; await store.putBlob(originalKey, o.buffer, 'image/webp'); }
    await store.putBlob(blobKey, out.buffer, 'image/webp');
    const r = await store.mutate((st) => {
      const bay = st.bays[bayId] || { rev: 0, current: null, seq: 0 };
      if (baseRev !== bay.rev) return { conflict: true, latest: assignmentsView({ ...st, bays: { [bayId]: bay } }, null)[bayId] };
      const v = { id: crypto.randomUUID(), bayId, blobKey, type: 'image/webp', width: out.width, height: out.height, bytes: out.buffer.length, sha256: hash, fit, rails: fit === 'shelves' ? rails : undefined, note, uploadedBy: me.id, uploadedAt: Date.now() };
      // Re-edit of an earlier version of THIS bay reuses its stored original (no re-upload).
      if (!originalKey && origFrom) { const src = st.versions[origFrom]; if (src && src.bayId === bayId && src.originalKey) originalKey = src.originalKey; }
      if (originalKey) v.originalKey = originalKey;
      if (edit && originalKey) v.edit = edit;
      st.versions[v.id] = v;
      const prev = bay.current; bay.current = v.id; bay.rev++; bay.seq = ++st.cursor; st.bays[bayId] = bay;
      audit(st, { action: 'bay.upload', actor: me.id, bayId, previousVersion: prev, newVersion: v.id });
      const pr = prune(st, { keep: settingsOf(st).retainVersions, bayId, dryRun: false }); // on-publish retention for this bay only (no cron)
      return { ok: true, rev: bay.rev, cursor: st.cursor, version: versionView(v, st.users), blobs: pr.blobs };
    });
    if (r.conflict) return fail(res, 409, 'This bay was changed by someone else while you were editing.', { latest: r.latest });
    await purgeBlobs(r.blobs);
    broadcast(r.cursor, [bayId]);
    return json(res, 201, { ok: true, rev: r.rev, cursor: r.cursor, version: r.version });
  }
  async function uploadPhotoInbox(req, res, me) {
    if (!sharp) return fail(res, 503, 'Photo uploads are disabled on this server (image processing is not installed).');
    const ctype = String(req.headers['content-type'] || '').split(';')[0].trim();
    if (!['image/webp', 'image/jpeg', 'image/png'].includes(ctype)) return fail(res, 415, 'Use a JPEG, PNG or WebP photo.');
    let meta = {};
    try { meta = JSON.parse(Buffer.from(String(req.headers['x-lcd-meta'] || 'e30'), 'base64').toString('utf8')); } catch { return fail(res, 400, 'Bad photo details'); }
    const note = typeof meta.note === 'string' ? meta.note.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 200) : '';
    const filename = String(meta.filename || 'Photo').replace(/[\u0000-\u001f\u007f/\\]/g, ' ').trim().slice(0, 180) || 'Photo';
    const suppliedAt = Number(meta.capturedAt), fallbackAt = Number.isFinite(suppliedAt) && suppliedAt > 0 && suppliedAt <= Date.now() + DAY ? suppliedAt : null;
    const zoneOffset = Number(meta.tzOffsetMinutes), fallbackOffset = Number.isInteger(zoneOffset) && Math.abs(zoneOffset) <= 840 ? zoneOffset : 0;
    const buf = await readBody(req, MAX_UPLOAD), info = S.sniffImage(buf);
    if (!info || info.type !== ctype) return fail(res, 415, 'That file is not a valid JPEG, PNG or WebP photo.');
    if (info.width < MIN_DIM || info.height < MIN_DIM || info.width > MAX_DIM || info.height > MAX_DIM || info.width * info.height > MAX_PIXELS)
      return fail(res, 400, `Image must be ${MIN_DIM}–${MAX_DIM} pixels per side and at most ${MAX_PIXELS / 1e6} megapixels.`);
    let metadata, out;
    try { metadata = await sharp(buf, { limitInputPixels: MAX_PIXELS, failOn: 'error', sequentialRead: true, animated: false }).metadata(); out = await reencode(buf); }
    catch { return fail(res, 415, 'That image could not be read. Try another photo.'); }
    const exifAt = parseExifCaptureTime(metadata.exif, fallbackOffset), capturedAt = exifAt == null ? (fallbackAt || Date.now()) : exifAt;
    const captureSource = exifAt == null ? (fallbackAt == null ? 'upload' : 'file') : 'exif';
    const hash = S.sha256(out.buffer), blobKey = `${hash}.webp`;
    await store.putBlob(blobKey, out.buffer, 'image/webp');
    const r = await store.mutate((st) => {
      st.photoInbox = st.photoInbox || {};
      const item = { id: crypto.randomUUID(), blobKey, type: 'image/webp', width: out.width, height: out.height, bytes: out.buffer.length, sha256: hash,
        filename, capturedAt, captureSource, note, status: 'pending', uploadedBy: me.id, uploadedAt: Date.now() };
      st.photoInbox[item.id] = item; st.cursor++;
      audit(st, { action: 'photo-inbox.upload', actor: me.id, photoId: item.id, filename });
      return { cursor: st.cursor, item: photoInboxView(item, st.users) };
    });
    broadcast(r.cursor, []);
    return json(res, 201, { ok: true, cursor: r.cursor, item: r.item });
  }
  function worldTextureView(texture) {
    return { name: texture.name, map: '/api/world/textures/' + texture.id, builtin: false };
  }
  async function uploadWorldTexture(req, res, url, actor) {
    if (!actor || !hasOwnerAccess(actor)) return fail(res, 403, 'Only the store owner can upload textures.');
    if (!sharp) return fail(res, 503, 'Texture uploads are disabled on this server (image processing is not installed).');
    if (!(await limits.take('worldTextureIp', clientIp(req), 20, 60 * 60 * 1000))) return fail(res, 429, 'Too many texture uploads. Try again later.');
    const ctype = String(req.headers['content-type'] || '').split(';')[0].trim();
    if (!['image/webp', 'image/jpeg', 'image/png'].includes(ctype)) return fail(res, 415, 'Upload a JPEG, PNG or WebP image.');
    let buf;
    try { buf = await readBody(req, Math.min(MAX_WORLD_TEXTURE_UPLOAD, MAX_UPLOAD)); }
    catch (e) { return fail(res, e && e.code === 413 ? 413 : 400, e && e.code === 413 ? 'Texture too large (max 4 MB).' : 'Could not read the image.'); }
    const info = S.sniffImage(buf);
    if (!info || info.type !== ctype) return fail(res, 415, 'That file is not a valid JPEG, PNG or WebP image.');
    if (info.width < 32 || info.height < 32 || info.width > MAX_DIM || info.height > MAX_DIM || info.width * info.height > MAX_PIXELS)
      return fail(res, 400, 'Image dimensions must be at least 32 pixels per side and no more than 40 megapixels.');
    let out;
    try {
      const converted = await sharp(buf, { limitInputPixels: MAX_PIXELS, failOn: 'error', sequentialRead: true, animated: false })
        .rotate().toColourspace('srgb').resize({ width: OUT_LONG, height: OUT_LONG, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 88, effort: 4 }).toBuffer({ resolveWithObject: true });
      out = { buffer: converted.data, width: converted.info.width, height: converted.info.height };
    } catch { return fail(res, 415, 'That image could not be read. Try another file.'); }
    if (out.buffer.length > MAX_WORLD_TEXTURE_OUTPUT) return fail(res, 413, 'Optimized texture is too large (max 2 MB).');
    const id = S.sha256(out.buffer), blobKey = 'textures/' + id + '.webp';
    const existing = store.read((st) => (st.worldTextures || []).find((texture) => texture.id === id) || null);
    if (existing) return json(res, 200, { ok: true, url: worldTextureView(existing).map, name: existing.name });
    const texturesBeforeUpload = store.read((st) => (st.worldTextures || []).length);
    if (texturesBeforeUpload >= MAX_WORLD_TEXTURES) return fail(res, 409, 'The shared texture library is full.');
    const name = String(url.searchParams.get('name') || 'Uploaded texture').normalize('NFKC')
      .replace(/[\u0000-\u001f\u007f/\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'Uploaded texture';
    await store.putBlob(blobKey, out.buffer, 'image/webp');
    const result = await store.mutate((st) => {
      st.worldTextures = st.worldTextures || [];
      const duplicate = st.worldTextures.find((texture) => texture.id === id);
      if (duplicate) return { texture: duplicate, created: false };
      if (st.worldTextures.length >= MAX_WORLD_TEXTURES) return { full: true };
      const texture = { id, name, blobKey, type: 'image/webp', bytes: out.buffer.length, width: out.width, height: out.height, uploadedAt: Date.now(), uploadedBy: actor.id };
      st.worldTextures.push(texture);
      audit(st, { action: 'world.texture-upload', actor: actor.id, textureId: id, name, bytes: out.buffer.length });
      return { texture, created: true };
    });
    if (result.full) return fail(res, 409, 'The shared texture library is full.');
    const texture = result.texture;
    return json(res, result.created ? 201 : 200, { ok: true, url: worldTextureView(texture).map, name: texture.name });
  }
  // Editor parameters saved with a version (numbers/bools + optional 4-corner quad in original-pixel coords); anything else is dropped.
  function cleanEdit(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    const out = {}, NUM = ['rot', 'fine', 'zoom', 'ox', 'oy', 'sx', 'sy', 'kv', 'kh', 'skx', 'sky', 'bright', 'contrast'];
    for (const k of NUM) if (typeof e[k] === 'number' && Number.isFinite(e[k]) && Math.abs(e[k]) <= 1e5) out[k] = +e[k].toFixed(4);
    if (typeof e.flip === 'boolean') out.flip = e.flip;
    if (typeof e.shelves === 'boolean') out.shelves = e.shelves;
    if (e.fit === 'fill' || e.fit === 'fit' || e.fit === 'stretch') out.fit = e.fit;
    if (Array.isArray(e.quad) && e.quad.length === 4 && e.quad.every((p) => Array.isArray(p) && p.length === 2 && p.every((x) => typeof x === 'number' && Number.isFinite(x) && Math.abs(x) <= 1e5))) out.quad = e.quad.map((p) => [+p[0].toFixed(2), +p[1].toFixed(2)]);
    if (typeof e.ow === 'number' && typeof e.oh === 'number' && e.ow > 0 && e.oh > 0 && e.ow <= 1e5 && e.oh <= 1e5) { out.ow = Math.round(e.ow); out.oh = Math.round(e.oh); }
    return Object.keys(out).length ? out : null;
  }
  // Decode -> apply EXIF orientation -> drop ALL metadata (EXIF/GPS/XMP/IPTC/ICC) -> sRGB -> max 2048 px -> WebP.
  async function reencode(buf) {
    const { data, info } = await sharp(buf, { limitInputPixels: MAX_PIXELS, failOn: 'error', sequentialRead: true, animated: false })
      .rotate().toColourspace('srgb').resize({ width: OUT_LONG, height: OUT_LONG, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, effort: 4 }).toBuffer({ resolveWithObject: true });
    return { buffer: data, width: info.width, height: info.height };
  }
  function parseExifCaptureTime(exif, fallbackOffset) {
    if (!Buffer.isBuffer(exif) || exif.length < 14) return null;
    let tiff = -1, little = false;
    for (let i = 0; i + 8 <= exif.length && i < 16; i++) {
      if (exif[i] === 0x49 && exif[i + 1] === 0x49 && exif[i + 2] === 0x2a && exif[i + 3] === 0x00) { tiff = i; little = true; break; }
      if (exif[i] === 0x4d && exif[i + 1] === 0x4d && exif[i + 2] === 0x00 && exif[i + 3] === 0x2a) { tiff = i; little = false; break; }
    }
    if (tiff < 0) return null;
    const u16 = (p) => p >= 0 && p + 2 <= exif.length ? (little ? exif.readUInt16LE(p) : exif.readUInt16BE(p)) : null;
    const u32 = (p) => p >= 0 && p + 4 <= exif.length ? (little ? exif.readUInt32LE(p) : exif.readUInt32BE(p)) : null;
    function entryValue(entry) {
      const type = u16(entry + 2), count = u32(entry + 4);
      if (type !== 2 || !count || count > 64) return '';
      const loc = count <= 4 ? entry + 8 : tiff + (u32(entry + 8) || 0);
      if (loc < 0 || loc + count > exif.length) return '';
      return exif.toString('ascii', loc, loc + count).replace(/\0.*$/, '').trim();
    }
    function ifd(offset) {
      const start = tiff + offset, count = u16(start);
      if (count == null || count > 512 || start + 2 + count * 12 > exif.length) return [];
      const out = [];
      for (let i = 0; i < count; i++) { const entry = start + 2 + i * 12; out.push({ tag: u16(entry), type: u16(entry + 2), value: u32(entry + 8), text: entryValue(entry) }); }
      return out;
    }
    const ifd0Offset = u32(tiff + 4); if (ifd0Offset == null) return null;
    const first = ifd(ifd0Offset), exifPointer = first.find((x) => x.tag === 0x8769 && x.type === 4);
    const exifEntries = exifPointer ? ifd(exifPointer.value) : [];
    const date = (exifEntries.find((x) => x.tag === 0x9003 && x.text) || exifEntries.find((x) => x.tag === 0x9004 && x.text) || first.find((x) => x.tag === 0x0132 && x.text) || {}).text;
    const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(date || '');
    if (!m) return null;
    const parts = m.slice(1).map(Number), [year, month, day, hour, minute, second] = parts;
    const utc = Date.UTC(year, month - 1, day, hour, minute, second), check = new Date(utc);
    if (year < 1900 || year > 2200 || check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day || hour > 23 || minute > 59 || second > 60) return null;
    const offsetText = (exifEntries.find((x) => x.tag === 0x9011 && x.text) || {}).text || '';
    const om = /^([+-])(\d{2}):?(\d{2})$/.exec(offsetText);
    if (om) {
      const offset = (om[1] === '+' ? 1 : -1) * (Number(om[2]) * 60 + Number(om[3]));
      if (Math.abs(offset) > 840) return null;
      return utc - offset * 60000; // EXIF offsets describe local time relative to UTC.
    }
    if (!Number.isInteger(fallbackOffset) || Math.abs(fallbackOffset) > 840) return null;
    return utc + fallbackOffset * 60000; // Browser getTimezoneOffset() is positive west of UTC.
  }

  // ---------- public simulator shell and static assets ----------
  function publicStaticCache(pathname) {
    if (pathname === '/sw.js' || pathname === '/manifest.webmanifest' || /\.(?:html?|js|mjs|css|json|webmanifest)$/i.test(pathname)) return 'no-cache, must-revalidate';
    return 'public, max-age=300';
  }
  function serveStatic(req, res, url) {
    let p;
    try { p = decodeURIComponent(url.pathname); } catch { return fail(res, 400, 'Bad path'); }
    if (p.includes('\0') || p.includes('\\')) return fail(res, 400, 'Bad path');
    res.setHeader('Vary', 'Cookie');
    if (p === '/' || p === '/index.html') return sendFile(req, res, 'store.html', { 'Cache-Control': 'no-store' });
    if (p === '/signin' || p === '/signin/' || p === '/signin.html') { res.writeHead(302, { Location: '/', 'Cache-Control': 'no-store' }); return res.end(); }
    if (PUBLIC_FILES.has(p)) return sendFile(req, res, p.slice(1), { 'Cache-Control': publicStaticCache(p) });
    if (p.endsWith('/')) p += 'index.html';
    if ((p.startsWith('/assets/bay-imagery/') && p !== '/assets/bay-imagery/cc0-milk-texture.jpg') || p.endsWith('.map') || p.endsWith('.md')) return fail(res, 404, 'Not found');
    // The cashier is the one private document intentionally embedded by the store shell.
    // Keep every other response non-frameable, and only permit a same-origin parent here.
    if (p === '/register/index.html') setFramePolicy(res, true);
    return sendFile(req, res, p.slice(1), { 'Cache-Control': publicStaticCache(p) });
  }
  function sendFile(req, res, rel, extra) {
    const f = path.normalize(path.join(staticDir, rel));
    if (!f.startsWith(staticDir + path.sep) || path.basename(f).startsWith('.')) return fail(res, 404, 'Not found');
    let st; try { st = fs.statSync(f); } catch { return fail(res, 404, 'Not found'); }
    if (!st.isFile()) return fail(res, 404, 'Not found');
    const ext = path.extname(f).toLowerCase(), etag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', ETag: etag, ...extra };
    if (rel === 'sw.js') headers['Service-Worker-Allowed'] = '/';
    if (req.headers['if-none-match'] === etag && !/no-store/.test(headers['Cache-Control'])) { res.writeHead(304, headers); return res.end(); }
    headers['Content-Length'] = st.size;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(f).pipe(res);
  }

  async function handle(req, res) {
    baseHeaders(res);
    const url = new URL(req.url, 'http://local');
    const loginForm = url.pathname === '/api/auth/login' && req.method === 'POST' && isLoginForm(req);
    try {
      // Serverless static requests need only auth state. Idle polling asks Neon
      // for the cursor first, and image requests load only their target version.
      // LocalStore has no specialized methods and continues to refresh normally.
      const photoInboxImageRequest = req.method === 'GET' && url.pathname.match(/^\/api\/photo-inbox\/([0-9a-f-]{36})\/image$/);
      const imageRequest = req.method === 'GET' && url.pathname.match(/^\/api\/images\/([0-9a-f-]{36})(?:\/original)?$/);
      const worldTextureRequest = (req.method === 'GET' || req.method === 'HEAD') && /^\/api\/world\/textures(?:\/[a-f0-9]{64})?$/.test(url.pathname);
      const staticApiRequest = (req.method === 'GET' || req.method === 'HEAD') && url.pathname === '/api/world/edits.js' || req.method === 'GET' && (/^\/api\/bay-context\/[A-Za-z0-9_-]{1,64}$/.test(url.pathname) || url.pathname.startsWith('/api/builtin/'));
      const since = url.pathname === '/api/bays' && req.method === 'GET' && url.searchParams.has('since') ? Number(url.searchParams.get('since')) : NaN;
      if (staticApiRequest) await store.refresh('auth');
      else if (worldTextureRequest && typeof store.refreshWorldTextures === 'function') await store.refreshWorldTextures();
      else if (photoInboxImageRequest && typeof store.refreshPhotoInboxImage === 'function') await store.refreshPhotoInboxImage(photoInboxImageRequest[1]);
      else if (imageRequest && typeof store.refreshImage === 'function') await store.refreshImage(imageRequest[1]);
      else if (Number.isSafeInteger(since) && since >= 0 && typeof store.refreshPoll === 'function') await store.refreshPoll(since);
      else await store.refresh(url.pathname.startsWith('/api/') ? 'full' : 'auth');
      if (url.pathname.startsWith('/api/')) await handleApi(req, res, url);
      else if (req.method === 'GET' || req.method === 'HEAD') serveStatic(req, res, url);
      else fail(res, 405, 'Method not allowed');
    } catch (e) {
      const known = e.code >= 400 && e.code < 600, ref = crypto.randomBytes(4).toString('hex');
      if (loginForm && !res.headersSent) return formRedirect(res, e.code === 403 ? '/signin?m=login-security' : '/signin?m=login-server');
      if (!res.headersSent) fail(res, known ? e.code : 500, known ? e.message : 'Server problem. Please try again.', known ? null : { ref });
      if (!known) console.error('[ref ' + ref + '] request failed:', safeErrorTag(e));
    }
  }
  return { handle, google: !!google, live: LIVE };
}
module.exports = { createApp };
