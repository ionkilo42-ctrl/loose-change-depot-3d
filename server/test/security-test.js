#!/usr/bin/env node
'use strict';
// Basic security + behaviour checks against a throwaway server (temp data dir). Run: node server/test/security-test.js
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path'), zlib = require('zlib');
const { isolatedLocalEnv } = require('./test-env');
const ROOT = path.resolve(__dirname, '..', '..');
const PORT = 4199, BASE = `http://127.0.0.1:${PORT}`;
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-test-'));
const env = isolatedLocalEnv(data, { LCD_PORT: String(PORT) });
let results = [], srv;
const check = (name, ok, extra) => { results.push([ok, name]); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || !extra ? '' : '  -> ' + extra)); };

function png(w, h) { // minimal valid PNG
  const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let x = 0xffffffff; for (const v of b) x = t[(x ^ v) & 255] ^ (x >>> 8); return (x ^ 0xffffffff) >>> 0; };
  const chunk = (type, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(type), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc((w * 3 + 1) * h, 0x80); for (let y = 0; y < h; y++) raw[y * (w * 3 + 1)] = 0;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
class Client {
  constructor() { this.cookie = ''; this.csrf = null; }
  async req(p, { method = 'GET', json, body, headers = {}, csrf = true } = {}) {
    const h = { ...headers };
    if (this.cookie) h.cookie = this.cookie;
    if (method !== 'GET' && csrf) h['x-lcd-csrf'] = this.csrf || 'anon';
    if (json !== undefined) { h['content-type'] = 'application/json'; body = JSON.stringify(json); }
    const r = await fetch(BASE + p, { method, headers: h, body, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) { const v = sc.split(';')[0]; this.cookie = v.endsWith('=') ? '' : v; this.setCookie = sc; }
    let d = null; try { d = await r.json(); } catch {}
    return { status: r.status, data: d, headers: r.headers };
  }
  async login(username, password) { const r = await this.req('/api/auth/login', { method: 'POST', json: { username, password } }); if (r.data && r.data.csrf) this.csrf = r.data.csrf; return r; }
}
let sharp; try { sharp = require(path.join(ROOT, 'server', 'node_modules', 'sharp')); } catch { sharp = null; }
const ACCESS = [];  // [path, anon, revoked, owner]
async function statusAs(p, c) { const r = await fetch(BASE + p, { headers: c && c.cookie ? { cookie: c.cookie } : {}, redirect: 'manual' }); const t = await r.text(); return { status: r.status, text: t }; }
const PUBLIC_SIM = ['/store.html', '/app/lcd-shared.js', '/assets/three.min.js', '/assets/store3d.js', '/assets/layout-23073.js', '/assets/merch.js', '/assets/plan-underlay.jpg', '/assets/plan-underlay.js', '/assets/store.css',
  '/assets/materials/', '/assets/models/store/', '/register/', '/assets/bay-imagery/cc0-milk-texture.jpg'];
const NEVER = ['/assets/bay-imagery/manifest.json', '/assets/store3d.js.map', '/docs/store-directory/ID-INDEX.md', '/server/server.js', '/server/data/db.json', '/.git/config', '/.env', '/work/', '/tools/export_web.py', '/README.md', '/..%2f..%2fserver%2fdata%2fdb.json', '/%2e%2e/%2e%2e/etc/passwd'];
const BRAND_PUBLIC = [
  ['/assets/brand/loose_change_depot_static_lockup.png', 'loose_change_depot_static_lockup.png'],
  ['/assets/brand/lockup_original_crop.png', 'lockup_original_crop.png'],
  ['/assets/brand/monogram_from_original_gif.png', 'monogram_from_original_gif.png'],
  ['/assets/brand/loose_change_depot_brand_intro.gif', 'loose_change_depot_brand_intro.gif'],
  ...['16', '32', '48', '180', '192', '512'].map((size) => [`/assets/brand/icon_${size}.png`, `icon_${size}.png`]),
];
const PUBLIC = ['/signin', '/app/signin.js', '/app/lcd-shared.css', '/manifest.webmanifest', '/sw.js', '/app/icons/icon-lc-v3-16.png', '/app/icons/icon-lc-v3-32.png', '/app/icons/icon-lc-v3-48.png', '/app/icons/icon-lc-v3-192.png', '/app/icons/icon-lc-v3-512.png', '/app/icons/apple-touch-icon-lc-v3.png', '/apple-touch-icon.png', '/apple-touch-icon-lc-v3.png', ...BRAND_PUBLIC.map(([url]) => url)];
const OBSOLETE_BRANDS = ['/assets/favicon.svg', '/assets/favicon-lc-v3.svg', '/assets/favicon-lc-v3.png', '/assets/brand/mark.svg', '/assets/brand/lockup.svg', '/assets/brand/lockup-framed.svg', '/assets/brand/lockup-wide.svg'];
const ICON_PUBLIC = [
  ['/app/icons/icon-lc-v3-16.png', 'icon_16.png'], ['/app/icons/icon-lc-v3-32.png', 'icon_32.png'],
  ['/app/icons/icon-lc-v3-48.png', 'icon_48.png'], ['/app/icons/apple-touch-icon-lc-v3.png', 'icon_180.png'],
  ['/app/icons/icon-lc-v3-192.png', 'icon_192.png'], ['/app/icons/icon-lc-v3-512.png', 'icon_512.png'],
  ['/apple-touch-icon.png', 'icon_180.png'], ['/apple-touch-icon-lc-v3.png', 'icon_180.png'],
];
const STALE_ICONS = ['/app/icons/icon-v2-192.png', '/app/icons/icon-v2-512.png', '/app/icons/maskable-v2-512.png', '/app/icons/apple-touch-icon-v2.png', '/apple-touch-icon-v2.png'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  try {
    srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'pipe', 'inherit'] });
    let out = ''; srv.stdout.on('data', (d) => { out += d; });
    for (let i = 0; i < 300 && !out.includes('shared server'); i++) await sleep(100);
    const anon = new Client();
    let r = await anon.req('/api/me'); check('no owner yet reported', r.data && r.data.ownerExists === false);
    check('static shell is public', (await fetch(BASE + '/')).status === 200);
    check('private manifest not reachable', [401, 404].includes((await fetch(BASE + '/assets/bay-imagery/manifest.json')).status));
    check('builtin images need sign-in', (await anon.req('/api/builtin/imported/G1-W-B01-ALL-aa1af6cc36ea-shelves.webp')).status === 401);
    r = await anon.req('/api/manifest.json'); check('guest gets a redacted read-only image manifest', r.status === 200 && Object.keys(r.data.presets || {}).length === 0 && Object.keys(r.data.assignments || {}).length === 0);
    check('guest can poll read-only bay state', (await anon.req('/api/bays?since=-1')).status === 200);
    { const r0 = await statusAs('/'); check('anonymous "/" gets the simulator shell', r0.status === 200 && r0.text.includes('three.min.js') && r0.text.includes('lcd-shared.js')); }
    { const r0 = await statusAs('/signin'); check('optional sign-in page remains available', r0.status === 200 && r0.text.includes('signin.js')); }
    for (const p of PUBLIC) check('public shell file ' + p, (await statusAs(p)).status === 200);
    for (const [url, file] of BRAND_PUBLIC) {
      const r = await fetch(BASE + url), data = Buffer.from(await r.arrayBuffer());
      check('public brand asset is byte-faithful ' + url, r.status === 200 && data.equals(fs.readFileSync(path.join(ROOT, 'src', 'assets', 'brand', file))));
    }
    for (const [url, file] of ICON_PUBLIC) {
      const r = await fetch(BASE + url), data = Buffer.from(await r.arrayBuffer());
      check('public PWA icon uses supplied pixels ' + url, r.status === 200 && data.equals(fs.readFileSync(path.join(ROOT, 'src', 'assets', 'brand', file))));
    }
    for (const p of OBSOLETE_BRANDS) check('recreated logo is no longer served ' + p, [401, 404].includes((await statusAs(p)).status));
    for (const p of STALE_ICONS) check('obsolete icon not public ' + p, (await statusAs(p)).status !== 200);
    for (const p of PUBLIC_SIM) { const st = (await statusAs(p)).status; check('guest can load simulator resource ' + p, st === 200 || (p.endsWith('/') && st === 404), st); }
    for (const p of NEVER) { const st = (await statusAs(p)).status; check('anonymous blocked: ' + p, st === 401 || st === 404 || st === 400, st); }
    check('anonymous blocked: /api/events', (await statusAs('/api/events')).status === 401);
    check('path traversal blocked', [400, 401, 404].includes((await fetch(BASE + '/..%2f..%2fserver%2fdata%2fdb.json')).status));

    // First signup must NOT become owner.
    r = await anon.req('/api/auth/signup', { method: 'POST', json: { username: 'firstuser', password: 'correct horse battery', displayName: 'First' } });
    check('signup accepted as pending (202)', r.status === 202);
    r = await new Client().login('firstuser', 'correct horse battery');
    check('pending user cannot sign in (403)', r.status === 403 && r.data.status === 'pending');
    check('signup without CSRF header rejected', (await anon.req('/api/auth/signup', { method: 'POST', json: { username: 'x1user', password: 'abcdefghijkl' }, csrf: false })).status === 403);
    check('cross-site Origin rejected', (await anon.req('/api/auth/login', { method: 'POST', json: { username: 'a', password: 'b' }, headers: { origin: 'https://evil.example' } })).status === 403);

    // Owner via one-time setup.
    const setup = (u) => spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', u, '--password-stdin'], { env, input: 'owner pass phrase 123\n' });
    check('owner setup works once', setup('boss').status === 0);
    check('owner setup refuses second owner', setup('boss2').status !== 0);
    const owner = new Client(); r = await owner.login('boss', 'owner pass phrase 123');
    check('owner signs in', r.status === 200 && r.data.user.role === 'owner');
    check('session cookie HttpOnly+SameSite=Strict', /HttpOnly/.test(owner.setCookie) && /SameSite=Strict/.test(owner.setCookie));
    { const r0 = await statusAs('/', owner); check('approved "/" gets the store page', r0.status === 200 && r0.text.includes('three.min.js') && r0.text.includes('lcd-shared.js')); }
    for (const p of OBSOLETE_BRANDS) check('approved client cannot load recreated logo ' + p, (await statusAs(p, owner)).status === 404);
    for (const p of PUBLIC_SIM) { const st = (await statusAs(p, owner)).status; check('approved can load ' + p, st === 200 || (p.endsWith('/') && st === 404), st); }
    for (const p of NEVER) { const st = (await statusAs(p, owner)).status; check('approved still blocked: ' + p, st === 404 || st === 400, st); }
    const users = (await owner.req('/api/admin/users')).data.users; const first = users.find((u) => u.username === 'firstuser');
    check('first signup is member/pending', first.role === 'member' && first.status === 'pending');
    check('owner POST without CSRF token rejected', (await owner.req('/api/admin/users/' + first.id + '/approve', { method: 'POST', csrf: false })).status === 403);
    check('owner approves', (await owner.req('/api/admin/users/' + first.id + '/approve', { method: 'POST' })).status === 200);

    const form = new Client(), formBody = new URLSearchParams({ username: 'firstuser', password: 'correct horse battery', remember: '1', csrf: 'anon' }).toString();
    r = await form.req('/api/auth/login', { method: 'POST', body: formBody, csrf: false, headers: { origin: BASE, accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' } });
    check('same-origin browser form sign-in redirects with a persistent session cookie', r.status === 303 && r.headers.get('location') === '/' && /HttpOnly/.test(form.setCookie || '') && /Max-Age=/.test(form.setCookie || ''));
    r = await form.req('/api/me'); check('browser form session verifies as approved', r.status === 200 && r.data.signedIn && r.data.user.status === 'approved');
    const crossSiteForm = new Client();
    r = await crossSiteForm.req('/api/auth/login', { method: 'POST', body: formBody, csrf: false, headers: { origin: 'https://evil.example', accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' } });
    check('cross-site browser form sign-in rejected', r.status === 403);
    const noOriginForm = new Client();
    r = await noOriginForm.req('/api/auth/login', { method: 'POST', body: formBody, csrf: false, headers: { accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' } });
    check('browser form sign-in without Origin rejected', r.status === 403);
    const badForm = new Client(), badFormBody = new URLSearchParams({ username: 'firstuser', password: 'wrong password 123', remember: '1', csrf: 'anon' }).toString();
    r = await badForm.req('/api/auth/login', { method: 'POST', body: badFormBody, csrf: false, headers: { origin: BASE, accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' } });
    check('browser form wrong password redirects to optional sign-in', r.status === 303 && r.headers.get('location') === '/signin?m=login-failed' && !badForm.setCookie);

    const u1 = new Client(); r = await u1.login('firstuser', 'correct horse battery'); check('approved user signs in', r.status === 200);
    check('member blocked from owner endpoints', (await u1.req('/api/admin/users')).status === 403);
    check('member blocked from approving', (await u1.req('/api/admin/users/' + first.id + '/approve', { method: 'POST' })).status === 403);
    const assignmentInput = { assigneeId: first.id, fixtureId: 'G1', aisle: 'G1', face: 'W', layer: 'selling', targetIds: ['G1-W-B01-ALL', 'G1-W-B02-ALL'], revision: 0 };
    check('member cannot create face assignment', (await u1.req('/api/admin/work/assignments', { method: 'POST', json: assignmentInput })).status === 403);
    r = await owner.req('/api/admin/work/assignments', { method: 'POST', json: assignmentInput });
    check('owner assigns a face to approved member', r.status === 201 && r.data.assignment.progress.total === 2, JSON.stringify(r.data));
    const assignmentId = r.data.assignment.id;
    r = await u1.req('/api/work/assignments');
    check('member sees assigned face and no staff roster', r.status === 200 && r.data.assignments.length === 1 && r.data.assignments[0].id === assignmentId && r.data.members.length === 0);
    r = await u1.req('/api/work/assignments/' + assignmentId, { method: 'PATCH', json: { revision: 1, skipIds: ['G1-W-B02-ALL'] } });
    check('member can mark assigned bay for follow-up', r.status === 200 && r.data.assignment.progress.needsFollowUp === 1);
    check('stale assignment update is rejected', (await u1.req('/api/work/assignments/' + assignmentId, { method: 'PATCH', json: { revision: 1, unskipIds: ['G1-W-B02-ALL'] } })).status === 409);
    const img = png(300, 450);
    const up = (c, rev, buf = img, type = 'image/png', bay = 'G1-W-B01-ALL') => c.req(`/api/bays/${bay}/versions`, { method: 'POST', body: buf, headers: { 'content-type': type, 'x-lcd-base-rev': String(rev) } });
    r = await up(u1, 0); check('approved user upload OK (201)', r.status === 201, JSON.stringify(r.data));
    const v1 = r.data && r.data.version;
    r = await u1.req('/api/work/assignments');
    check('published bay advances assigned face progress', r.status === 200 && r.data.assignments[0].progress.done === 1 && r.data.assignments[0].progress.needsFollowUp === 1);
    r = await u1.req('/api/bays?since=-1');
    const trackedMemberUpload = r.data && r.data.shared['G1-W-B01-ALL'] && r.data.shared['G1-W-B01-ALL'].current;
    check('approved members can see the current uploader and exact upload time', r.status === 200 && trackedMemberUpload && trackedMemberUpload.uploadedBy === v1.uploadedBy && trackedMemberUpload.uploadedAt === v1.uploadedAt);
    const ir = await fetch(BASE + v1.url, { headers: { cookie: u1.cookie } });
    check('signed-in image response remains sandboxed', ir.status === 200 && /sandbox/.test(ir.headers.get('content-security-policy')));
    check('currently assigned image is viewable by guests', (await fetch(BASE + v1.url)).status === 200);
    r = await anon.req('/api/manifest.json'); const publicCurrent = r.data.assignments['G1-W-B01-ALL'];
    check('public manifest redacts uploader and original upload metadata', !!publicCurrent && !publicCurrent.uploadedBy && !publicCurrent.uploadedById && !publicCurrent.originalUrl && !publicCurrent.note && !publicCurrent.sha256);
    check('shared revision history still requires sign-in', (await anon.req('/api/bays/G1-W-B01-ALL/versions')).status === 401);
    const blobsBeforeStaleUpload = fs.readdirSync(path.join(data, 'blobs')).length;
    const staleUpload = await up(owner, 0, png(301, 450));
    check('stale base revision -> 409 before creating an image blob', staleUpload.status === 409 && fs.readdirSync(path.join(data, 'blobs')).length === blobsBeforeStaleUpload);
    check('non-image rejected', (await up(u1, 1, Buffer.from('<html><script>alert(1)</script>'.repeat(4)), 'image/png')).status === 415);
    check('type mismatch rejected', (await up(u1, 1, img, 'image/jpeg')).status === 415);
    check('oversized upload rejected (413)', (await up(u1, 1, Buffer.alloc(13 * 1024 * 1024, 1))).status === 413);
    check('too-small image rejected', (await up(u1, 1, png(10, 10))).status === 400);
    check('unknown bay rejected', (await up(u1, 1, img, 'image/png', 'NOPE-B01-ALL')).status === 404);
    check('shelf-level ID not accepted (whole bays only)', (await up(u1, 1, img, 'image/png', 'G1-W-B01-S2')).status === 404);
    r = await up(owner, 1); check('owner second upload OK', r.status === 201); const v2 = r.data.version;
    r = await u1.req('/api/bays?since=-1');
    const trackedOwnerUpload = r.data && r.data.shared['G1-W-B01-ALL'] && r.data.shared['G1-W-B01-ALL'].current;
    check('photo age follows a newer upload from a different account', r.status === 200 && trackedOwnerUpload && trackedOwnerUpload.uploadedBy === v2.uploadedBy && trackedOwnerUpload.uploadedAt === v2.uploadedAt);
    r = await u1.req('/api/bays/G1-W-B01-ALL/versions');
    const trackedVersions = r.data && r.data.versions || [];
    check('bay history retains each uploader and upload time', r.status === 200 && [v1, v2].every((v) => trackedVersions.some((x) => x.id === v.id && x.uploadedBy === v.uploadedBy && x.uploadedAt === v.uploadedAt)));
    check('superseded image is not publicly exposed outside history', (await fetch(BASE + v1.url)).status === 401);
    r = await u1.req('/api/bays/G1-W-B01-ALL/restore', { method: 'POST', json: { versionId: v1.id, baseRev: 2 } }); check('restore previous version', r.status === 200);
    r = await owner.req('/api/admin/audit?bay=G1-W-B01-ALL'); check('audit records uploads + restore with versions', r.status === 200 && r.data.audit.filter((a) => a.bayId).length === 3 && r.data.audit[0].previousVersion && r.data.audit[0].newVersion === v1.id);
    r = await u1.req('/api/manifest.json'); check('manifest keeps shared selections separate from optional built-in presets', r.data.assignments['G1-W-B01-ALL'].shared === true && !r.data.assignments['G1-W-B03-ALL'] && r.data.presets['G1-W-B03-ALL'].builtin === true);

    // --- photo re-encoding: EXIF/GPS/ICC stripped, orientation applied, size capped ---
    if (!sharp) check('sharp available for metadata test', false);
    else {
      const gpsJpeg = await sharp({ create: { width: 400, height: 200, channels: 3, background: '#c33' } }).jpeg()
        .withExif({ IFD0: { Make: 'TestPhone', Copyright: 'secret-owner-name' }, IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '40/1 26/1 46/1', GPSLongitudeRef: 'W', GPSLongitude: '79/1 58/1 56/1' } })
        .withMetadata({ orientation: 6 }).toBuffer();
      const inMeta = await sharp(gpsJpeg).metadata();
      const hasGpsTag = (b) => b.includes(Buffer.from([0x88, 0x25])) || b.includes(Buffer.from([0x25, 0x88]));
      check('test JPEG really has GPS EXIF + orientation 6', !!inMeta.exif && hasGpsTag(inMeta.exif) && inMeta.orientation === 6);
      const g2 = await up(u1, 0, gpsJpeg, 'image/jpeg', 'G1-W-B02-ALL');
      check('JPEG with GPS accepted', g2.status === 201, JSON.stringify(g2.data));
      const outBuf = Buffer.from(await (await fetch(BASE + g2.data.version.url, { headers: { cookie: u1.cookie } })).arrayBuffer());
      const om = await sharp(outBuf).metadata();
      check('stored photo is re-encoded WebP', om.format === 'webp' && g2.data.version.sha256 !== require('crypto').createHash('sha256').update(gpsJpeg).digest('hex').slice(0, 16));
      check('stored photo has NO EXIF/GPS/ICC/XMP', !om.exif && !om.icc && !om.xmp && !om.iptc && !hasGpsTag(outBuf.slice(0, 64)) && !/Exif/.test(outBuf.toString('latin1')) && !outBuf.includes(Buffer.from('secret-owner-name')) && !outBuf.includes(Buffer.from('TestPhone')));
      check('EXIF orientation applied (400x200 rotated -> 200x400)', om.width === 200 && om.height === 400, om.width + 'x' + om.height);
      const big = await sharp({ create: { width: 5000, height: 2500, channels: 3, background: '#888' } }).jpeg({ quality: 40 }).toBuffer();
      const b = await up(u1, 1, big, 'image/jpeg', 'G1-W-B02-ALL'); const bm = b.status === 201 && await sharp(Buffer.from(await (await fetch(BASE + b.data.version.url, { headers: { cookie: u1.cookie } })).arrayBuffer())).metadata();
      check('large photo shrunk to 2048 px long side', b.status === 201 && bm.width === 2048 && bm.height === 1024, b.status);
    }
    const bomb = png(300, 450); bomb.writeUInt32BE(7000, 16); bomb.writeUInt32BE(7000, 20);
    check('decompression-bomb header (7000x7000) rejected before decoding', (await up(u1, 0, bomb, 'image/png', 'G1-W-B05-ALL')).status === 400);
    const corrupt = Buffer.concat([png(300, 450).slice(0, 60), Buffer.alloc(200, 7)]);
    check('corrupt image body rejected', [400, 415].includes((await up(u1, 0, corrupt, 'image/png', 'G1-W-B05-ALL')).status));
    // --- sync: cursor + ETag polling ---
    r = await u1.req('/api/bays?since=0'); const et = r.headers.get('etag');
    check('poll endpoint returns cursor + ETag', r.status === 200 && r.data.cursor > 0 && !!et);
    const r304 = await fetch(BASE + '/api/bays?since=0', { headers: { cookie: u1.cookie, 'if-none-match': et } });
    check('unchanged poll -> 304', r304.status === 304);
    // --- live connection closed on revoke ---
    const evRes = await fetch(BASE + '/api/events', { headers: { cookie: u1.cookie } }); const reader = evRes.body.getReader(); await reader.read();
    const imgUrl = v1.url;
    check('owner revokes user', (await owner.req('/api/admin/users/' + first.id + '/revoke', { method: 'POST' })).status === 200);
    check('revoked session retains public read-only simulator data', (await u1.req('/api/manifest.json')).status === 200);
    { const t = Date.now(); let done = false; while (Date.now() - t < 3000) { const x = await Promise.race([reader.read(), sleep(3000).then(() => ({ timeout: true }))]); if (x.done) { done = true; break; } if (x.timeout) break; } check('live event stream closed on revoke', done); }
    check('active assigned photo remains public after uploader revocation', (await fetch(BASE + imgUrl, { headers: { cookie: u1.cookie } })).status === 200);
    check('revoked user cannot fetch non-current history images', (await fetch(BASE + v2.url, { headers: { cookie: u1.cookie } })).status === 401);
    check('revoked user cannot fetch built-in photos', (await u1.req('/api/builtin/imported/G1-W-B01-ALL-aa1af6cc36ea-shelves.webp')).status === 401);
    { const r0 = await statusAs('/', u1); check('revoked "/" continues serving the simulator', r0.status === 200 && r0.text.includes('three.min.js')); }
    for (const p of PUBLIC_SIM.slice(0, 6)) check('revoked can still load simulator resource: ' + p, (await statusAs(p, u1)).status === 200);
    check('revoked user cannot sign in', (await new Client().login('firstuser', 'correct horse battery')).status === 403);

    const lo = new Client(); await lo.login('boss', 'owner pass phrase 123');
    await lo.req('/api/auth/logout', { method: 'POST' });
    check('sign-out ends session but simulator data stays public', (await lo.req('/api/manifest.json')).status === 200);

    let last; for (let i = 0; i < 8; i++) last = await new Client().login('boss', 'wrong password ' + i);
    check('login rate limit / lockout (429)', last.status === 429);
    const db = fs.readFileSync(path.join(data, 'db.json'), 'utf8');
    check('no plaintext passwords stored', !db.includes('owner pass phrase 123') && !db.includes('correct horse battery'));
    check('data dir is private (0700)', (fs.statSync(data).mode & 0o077) === 0);
  } catch (e) { check('test run crashed: ' + e.stack, false); }
  finally {
    if (srv) srv.kill();
    fs.rmSync(data, { recursive: true, force: true });
    const failed = results.filter((x) => !x[0]).length;
    console.log(`\n${results.length - failed}/${results.length} passed`);
    process.exit(failed ? 1 : 0);
  }
})();
