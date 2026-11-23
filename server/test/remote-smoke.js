#!/usr/bin/env node
'use strict';
// Remote HTTPS smoke test against a deployed preview. Secrets come from files, never printed.
//   LCD_REMOTE=https://... LCD_BYPASS_FILE=path LCD_OWNER_USER=x LCD_OWNER_PASS_FILE=path node server/test/remote-smoke.js
const fs = require('fs'), crypto = require('crypto');
const BASE = (process.env.LCD_REMOTE || '').replace(/\/$/, '');
if (!BASE) { console.error('REFUSED: set LCD_REMOTE to an isolated Preview URL.'); process.exit(2); }
const BYPASS = process.env.LCD_BYPASS_FILE ? fs.readFileSync(process.env.LCD_BYPASS_FILE, 'utf8').trim() : '';
const OWNER = process.env.LCD_OWNER_USER;
let OPASS = '';
const sharp = require('sharp');
const res = []; const check = (n, ok, x) => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x === undefined ? '' : '  -> ' + x)); };
const bh = () => (BYPASS ? { 'x-vercel-protection-bypass': BYPASS } : {});
const raw = (p, o = {}) => fetch(BASE + p, { redirect: 'manual', ...o, headers: { ...bh(), ...(o.headers || {}) } });
class C { constructor() { this.cookie = ''; this.csrf = null; }
  async req(p, { method = 'GET', json, body, headers = {}, csrf = true } = {}) {
    const h = { ...headers }; if (this.cookie) h.cookie = this.cookie;
    if (method !== 'GET' && csrf) h['x-lcd-csrf'] = this.csrf || 'anon';
    if (json !== undefined) { h['content-type'] = 'application/json'; body = JSON.stringify(json); }
    const r = await raw(p, { method, headers: h, body }); const sc = r.headers.get('set-cookie');
    if (sc) { const v = sc.split(';')[0]; if (/lcd_sid/.test(v)) { this.cookie = v.endsWith('=') ? '' : v; this.setCookie = sc; } }
    let d = null; const t = await r.text(); try { d = JSON.parse(t); } catch {} return { status: r.status, data: d, headers: r.headers, text: t }; }
  async login(u, p) { const r = await this.req('/api/auth/login', { method: 'POST', json: { username: u, password: p } }); if (r.data && r.data.csrf) this.csrf = r.data.csrf; return r; } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const isolation = await raw('/api/me');
  if (isolation.headers.get('x-lcd-preview-isolation') !== 'verified') {
    console.error('REFUSED: the remote server did not verify isolated Preview storage; no changes were made.');
    process.exit(2);
  }
  if (!process.env.LCD_OWNER_PASS_FILE) throw new Error('LCD_OWNER_PASS_FILE is required after Preview isolation is verified.');
  OPASS = fs.readFileSync(process.env.LCD_OWNER_PASS_FILE, 'utf8').trim();
  const anon = new C();
  let r = await anon.req('/'); check('sign-in page 200 for anon', r.status === 200 && !/three\.min\.js/.test(r.text), r.status);
  for (const p of ['/store.html', '/assets/store3d.js', '/assets/three.min.js', '/assets/layout-23073.js', '/assets/bay-imagery/manifest.json', '/api/manifest.json', '/api/bays', '/api/admin/users', '/api/builtin/x.webp', '/docs/store-directory/ID-INDEX.md', '/server/app.js', '/.env', '/assets/models/store/', '/register/'])
    { const s = (await raw(p)).status; check('anon blocked ' + p, [401, 403, 404].includes(s), s); }
  for (const p of ['/manifest.webmanifest', '/sw.js', '/app/signin.js']) { const s = (await raw(p)).status; check('public ' + p, s === 200, s); }
  r = await anon.req('/api/me'); check('/api/me anon ok (ownerExists=' + (r.data && r.data.ownerExists) + ')', r.status === 200 && r.data.signedIn === false);
  const tag = crypto.randomBytes(3).toString('hex'), mpass = crypto.randomBytes(15).toString('base64url');
  const mname = 'tmember' + tag;
  r = await anon.req('/api/auth/signup', { method: 'POST', json: { username: mname, password: mpass } }); check('signup -> 202 pending', r.status === 202, r.status);
  r = await new C().login(mname, mpass); check('pending user blocked 403', r.status === 403 && r.data.status === 'pending', r.status);
  const owner = new C(); r = await owner.login(OWNER, OPASS); check('test owner signs in', r.status === 200 && r.data.user.role === 'owner', r.status);
  const sc = owner.setCookie || ''; check('cookie __Host-, HttpOnly, Secure, SameSite=Strict', /^__Host-lcd_sid=/.test(sc) && /HttpOnly/i.test(sc) && /Secure/i.test(sc) && /SameSite=Strict/i.test(sc), sc.replace(/=[^;]+/, '=…'));
  check('remember-me Max-Age ~30d', /Max-Age=(25\d{5})/.test(sc), (sc.match(/Max-Age=\d+/) || [])[0]);
  r = await owner.req('/'); check('owner gets store page', r.status === 200 && /three\.min\.js/.test(r.text));
  for (const p of ['/assets/store3d.js', '/api/manifest.json']) { const s = (await owner.req(p)).status; check('owner loads ' + p, s === 200, s); }
  const users = (await owner.req('/api/admin/users')).data.users; const m = users.find((u) => u.username === mname);
  check('signup is member/pending (no web owner)', m && m.role === 'member' && m.status === 'pending');
  check('approve needs CSRF', (await owner.req('/api/admin/users/' + m.id + '/approve', { method: 'POST', csrf: false })).status === 403);
  check('owner approves', (await owner.req('/api/admin/users/' + m.id + '/approve', { method: 'POST' })).status === 200);
  const mem = new C(); r = await mem.login(mname, mpass); check('approved member signs in', r.status === 200);
  check('member blocked from admin', (await mem.req('/api/admin/users')).status === 403);
  const mem2 = new C(); await mem2.login(mname, mpass);
  const bay = 'G1-W-B01-ALL';
  const cur = await mem.req('/api/bays/' + bay + '/versions'); const rev0 = cur.data ? cur.data.rev : -1; check('history GET', cur.status === 200, cur.status);
  const c2 = (await mem2.req('/api/bays')).data.cursor;
  const jpg = await sharp({ create: { width: 600, height: 400, channels: 3, background: '#3a6' } }).jpeg()
    .withExif({ IFD0: { Make: 'TestPhone' }, IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '40/1 26/1 46/1', GPSLongitudeRef: 'W', GPSLongitude: '79/1 58/1 56/1' } }).toBuffer();
  const up = (c, rev, buf = jpg) => c.req(`/api/bays/${bay}/versions`, { method: 'POST', body: buf, headers: { 'content-type': 'image/jpeg', 'x-lcd-base-rev': String(rev) } });
  r = await up(mem, rev0); check('upload JPEG -> 201', r.status === 201, r.status + ' ' + r.text.slice(0, 200));
  const v1 = r.data && r.data.version;
  if (v1) {
    const ir = await raw(v1.url, { headers: { cookie: mem.cookie } }); const buf = Buffer.from(await ir.arrayBuffer());
    const md = await sharp(buf).metadata();
    check('image served with session, private no-cache', ir.status === 200 && /private/.test(ir.headers.get('cache-control')));
    check('stored image WebP, EXIF/GPS stripped', md.format === 'webp' && !md.exif && !buf.includes(Buffer.from('TestPhone')));
    check('image 401 without session', (await raw(v1.url)).status === 401);
    check('stale rev -> 409', (await up(owner, rev0)).status === 409);
    r = await up(owner, rev0 + 1); check('second upload', r.status === 201, r.status);
    r = await mem.req(`/api/bays/${bay}/restore`, { method: 'POST', json: { versionId: v1.id, baseRev: rev0 + 2 } }); check('restore older version', r.status === 200, r.status);
    r = await mem2.req('/api/bays?since=' + c2); check('second session sees change via poll', r.status === 200 && r.data.cursor > c2 && r.data.shared && r.data.shared[bay], JSON.stringify(r.data).slice(0, 150));
    const et = r.headers.get('etag'); r = await mem2.req('/api/bays?since=' + c2, { headers: { 'if-none-match': et } }); check('poll ETag 304', r.status === 304, r.status);
    r = await owner.req('/api/admin/audit?bay=' + bay); check('audit records uploader', r.status === 200 && r.data.audit.some((a) => a.actor === m.id), r.status);
  }
  r = await owner.req('/api/admin/settings', { method: 'POST', json: { retainVersions: 15 } }); check('retention setting saved', r.status === 200 && r.data.settings.retainVersions === 15, r.status);
  r = await mem.req('/api/me'); check('session persists (/api/me signedIn)', r.data && r.data.signedIn === true);
  check('owner revokes', (await owner.req('/api/admin/users/' + m.id + '/revoke', { method: 'POST' })).status === 200);
  check('revoked -> 401 immediately', (await mem.req('/api/bays')).status === 401 && (await mem2.req('/api/manifest.json')).status === 401);
  check('revoked store page not served', !/three\.min\.js/.test((await mem.req('/')).text));
  check('revoked cannot sign in', (await new C().login(mname, mpass)).status === 403);
  let lim = 0; for (let i = 0; i < 8; i++) { const s = (await new C().login('nouser' + tag, 'wrongwrongwrong')).status; if (s === 429) { lim = i; break; } }
  check('DB-backed login rate limit -> 429', lim > 0, lim);
  check('owner logout', (await owner.req('/api/auth/logout', { method: 'POST' })).status === 200);
  const f = res.filter((x) => !x).length; console.log(`\n${res.length - f}/${res.length} passed`); process.exit(f ? 1 : 0);
})().catch((e) => { console.error('ERROR', e.message); process.exit(2); });
