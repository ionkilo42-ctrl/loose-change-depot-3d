#!/usr/bin/env node
'use strict';
// Google sign-in checks against a LOCAL MOCK OpenID provider. Uses the normal local server startup with fixed
// synthetic credentials and loopback endpoints; it never reads production credentials or builds the full 3D bundle.
// Run: node server/test/oidc-test.js
const { spawn, spawnSync } = require('child_process');
const http = require('http'), crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path');
const { isolatedLocalEnv } = require('./test-env');
const ROOT = path.resolve(__dirname, '..', '..');
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-oidc-'));
const STATIC = path.join(data, 'static');
const SECRET = 'test-client-secret', CID = 'test-client.apps.example';
let BASE = '', ISS = 'http://127.0.0.1', env;
fs.mkdirSync(path.join(STATIC, 'assets'), { recursive: true });
fs.writeFileSync(path.join(STATIC, 'store.html'), '<!doctype html><title>Local OIDC auth fixture</title>');
fs.writeFileSync(path.join(STATIC, 'index.html'), '<!doctype html><title>Local OIDC sign-in fixture</title>');
fs.writeFileSync(path.join(STATIC, 'assets', 'store3d.js'), '/* protected-asset auth fixture */');
const results = []; const check = (n, ok, x) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x === undefined ? '' : '  -> ' + x)); };

// ---- mock provider ----
const key = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }), rogue = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...key.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'RS256', use: 'sig' };
const codes = new Map(); let tamper = {}; let person = { sub: '1000001', email: 'alex@example.com', name: 'Alex Tester' };
const ACCESS_TOKEN = 'ya29.MOCK-ACCESS-TOKEN-must-not-be-stored', REFRESH_TOKEN = '1//MOCK-REFRESH-must-not-be-stored';
function sign(claims, k = key.privateKey) {
  const h = Buffer.from(JSON.stringify({ alg: 'RS256', kid: 'k1', typ: 'JWT' })).toString('base64url'), b = Buffer.from(JSON.stringify(claims)).toString('base64url');
  return h + '.' + b + '.' + crypto.sign('RSA-SHA256', Buffer.from(h + '.' + b), k).toString('base64url');
}
const mock = http.createServer(async (req, res) => {
  const u = new URL(req.url, ISS);
  if (u.pathname === '/jwks') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ keys: [jwk] })); }
  if (u.pathname === '/auth') { const code = crypto.randomBytes(12).toString('hex'); codes.set(code, Object.fromEntries(u.searchParams)); res.writeHead(302, { location: u.searchParams.get('redirect_uri') + '?' + new URLSearchParams({ code, state: u.searchParams.get('state') }) }); return res.end(); }
  if (u.pathname === '/token') {
    let body = ''; for await (const c of req) body += c; const f = new URLSearchParams(body), a = codes.get(f.get('code')); codes.delete(f.get('code'));
    const pkceOk = a && crypto.createHash('sha256').update(f.get('code_verifier') || '').digest('base64url') === a.code_challenge;
    if (!a || f.get('client_secret') !== SECRET || f.get('client_id') !== CID || !pkceOk || f.get('redirect_uri') !== a.redirect_uri) { res.writeHead(400, { 'content-type': 'application/json' }); return res.end('{"error":"invalid_grant"}'); }
    const now = Math.floor(Date.now() / 1000);
    const claims = { iss: ISS, aud: CID, azp: CID, sub: person.sub, email: person.email, email_verified: true, name: person.name, iat: now, exp: now + 3600, nonce: a.nonce, ...tamper.claims };
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ access_token: ACCESS_TOKEN, refresh_token: REFRESH_TOKEN, token_type: 'Bearer', expires_in: 3599, id_token: sign(claims, tamper.rogue ? rogue.privateKey : key.privateKey) }));
  }
  res.writeHead(404); res.end();
});

// ---- browser-ish client (follows the redirect chain by hand, keeps cookies per name) ----
class Browser {
  constructor() { this.jar = {}; }
  cookieHeader() { return Object.entries(this.jar).map(([k, v]) => k + '=' + v).join('; '); }
  store(r) { for (const sc of r.headers.getSetCookie ? r.headers.getSetCookie() : []) { const [kv] = sc.split(';'); const i = kv.indexOf('='); const k = kv.slice(0, i), v = kv.slice(i + 1); if (!v || /Max-Age=0/.test(sc)) delete this.jar[k]; else this.jar[k] = v; this.last = (this.last || []).concat(sc); } }
  async get(url, headers = {}) { const r = await fetch(url, { redirect: 'manual', headers: { cookie: this.cookieHeader(), ...headers } }); this.store(r); return r; }
  async google(opts = {}) {
    const s = await this.get(BASE + '/api/auth/google/start' + (opts.qs || '')); if (s.status !== 302) return { start: s };
    const loc = s.headers.get('location'); if (opts.dropBind) delete this.jar.lcd_oauth;
    const a = await fetch(loc, { redirect: 'manual' }); let cb = a.headers.get('location'); if (opts.cbExtra) cb += opts.cbExtra;
    this.lastCallback = cb;
    const c = await this.get(cb); const html = await c.text();
    return { start: s, loc, callback: c, html, to: (html.match(/url=([^"]+)"/) || [])[1] };
  }
  async me() { return (await this.get(BASE + '/api/me')).json(); }
}
async function owner() {
  spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'boss', '--password-stdin'], { env, input: 'owner pass phrase 123\n' });
  const r = await fetch(BASE + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' }, body: JSON.stringify({ username: 'boss', password: 'owner pass phrase 123' }) });
  const d = await r.json(); const cookie = r.headers.get('set-cookie').split(';')[0];
  return { csrf: d.csrf, cookie, post: (p) => fetch(BASE + p, { method: 'POST', headers: { cookie, 'x-lcd-csrf': d.csrf } }), get: (p) => fetch(BASE + p, { headers: { cookie } }).then((x) => x.json()) };
}
let srv;
function unusedPort() {
  return new Promise((resolve, reject) => {
    const probe = http.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const port = probe.address().port;
      probe.close((error) => error ? reject(error) : resolve(port));
    });
  });
}
async function start() {
  const port = await unusedPort();
  BASE = `http://127.0.0.1:${port}`;
  env = isolatedLocalEnv(data, { LCD_PORT: String(port), LCD_STATIC_DIR: STATIC, GOOGLE_CLIENT_ID: CID, GOOGLE_CLIENT_SECRET: SECRET, LCD_PUBLIC_URL: BASE,
    LCD_OIDC_TEST: '1', LCD_OIDC_TEST_AUTH: ISS + '/auth', LCD_OIDC_TEST_TOKEN: ISS + '/token', LCD_OIDC_TEST_JWKS: ISS + '/jwks', LCD_OIDC_TEST_ISSUER: ISS });
  srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'pipe', 'inherit'] });
  return new Promise((resolve, reject) => {
    let ready = false, out = '';
    const timer = setTimeout(() => fail(new Error('Local mock auth server startup timed out.')), 10000);
    function cleanup() { clearTimeout(timer); srv.stdout.removeListener('data', onData); srv.removeListener('error', onError); srv.removeListener('exit', onExit); }
    function fail(error) { if (ready) return; ready = true; cleanup(); reject(error); }
    function onData(chunk) { out = (out + chunk.toString()).slice(-1000); if (out.includes('shared server')) { ready = true; cleanup(); resolve(); } }
    function onError() { fail(new Error('Local mock auth server could not start.')); }
    function onExit() { fail(new Error('Local mock auth server exited before becoming ready.')); }
    srv.stdout.on('data', onData); srv.once('error', onError); srv.once('exit', onExit);
  });
}
function stop() {
  const child = srv; srv = null;
  if (!child || !child.pid || child.exitCode !== null || child.signalCode !== null) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(() => { if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL'); }, 3000);
    child.once('exit', () => { clearTimeout(timer); resolve(); });
    child.kill();
  });
}

(async () => {
  try {
    await new Promise((resolve, reject) => { mock.once('error', reject); mock.listen(0, '127.0.0.1', resolve); });
    ISS = `http://127.0.0.1:${mock.address().port}`;
    await start();
    const b = new Browser();
    let me = await (await fetch(BASE + '/api/me')).json(); check('server reports Google sign-in enabled', me.providers && me.providers.google === true);
    if (!me.providers || !me.providers.google) throw new Error('Google sign-in was not enabled by the isolated local mock configuration.');
    let r = await b.google({ qs: '?redirect=https://evil.example/&next=//evil.example' });
    const q = new URL(r.loc).searchParams;
    check('start redirects to the provider with PKCE S256, state and nonce', q.get('code_challenge_method') === 'S256' && q.get('code_challenge').length >= 43 && q.get('state').length >= 40 && q.get('nonce').length >= 30 && q.get('scope') === 'openid email profile');
    check('redirect_uri is fixed from LCD_PUBLIC_URL (no open redirect)', q.get('redirect_uri') === BASE + '/api/auth/google/callback');
    const bindC = (b.last || []).find((c) => c.startsWith('lcd_oauth='));
    check('state-binding cookie is HttpOnly, SameSite=Lax, short-lived', bindC && /HttpOnly/.test(bindC) && /SameSite=Lax/.test(bindC) && /Max-Age=600/.test(bindC));
    check('new Google user ends on "pending" (no access)', r.to === '/signin?m=pending', r.to);
    check('pending Google user gets NO session cookie', !b.jar.lcd_sid);
    me = await b.me(); check('pending Google user is not signed in', me.signedIn === false);
    check('pending Google user can load the guest simulator', (await b.get(BASE + '/assets/store3d.js')).status === 200);
    check('pending Google user cannot read protected account data', (await b.get(BASE + '/api/admin/users')).status === 401);
    const db = fs.readFileSync(path.join(data, 'db.json'), 'utf8');
    check('access/refresh tokens are never stored', !db.includes('MOCK-ACCESS') && !db.includes('MOCK-REFRESH') && !db.includes('id_token'));
    check('account is linked by Google sub', JSON.parse(db).users.some((u) => u.googleSub === '1000001' && u.status === 'pending' && u.role === 'member'));
    // replay the exact callback URL (same state + code)
    r = await b.get(b.lastCallback); let html = await r.text(); check('callback replay rejected (state is single-use)', /m=google-failed/.test(html));
    r = await new Browser().google({ dropBind: true }); check('callback without the binding cookie rejected (login CSRF)', r.to === '/signin?m=google-failed', r.to);
    r = await b.get(BASE + '/api/auth/google/callback?state=forged&code=abc'); html = await r.text(); check('forged state rejected', /m=google-failed/.test(html));
    for (const [name, t] of [['wrong nonce', { claims: { nonce: 'not-the-nonce' } }], ['wrong audience', { claims: { aud: 'someone-else' } }], ['expired token', { claims: { exp: Math.floor(Date.now() / 1000) - 3600 } }],
      ['wrong issuer', { claims: { iss: 'https://evil.example' } }], ['unverified email', { claims: { email_verified: false } }], ['bad signature', { rogue: true }]]) {
      tamper = t; person = { sub: 'x-' + name, email: name.replace(/ /g, '') + '@example.com', name };
      r = await new Browser().google(); check('ID token rejected: ' + name, r.to === '/signin?m=google-failed', r.to);
    }
    tamper = {}; person = { sub: '1000001', email: 'alex@example.com', name: 'Alex Tester' };
    check('rejected tokens created no accounts', !JSON.parse(fs.readFileSync(path.join(data, 'db.json'), 'utf8')).users.some((u) => String(u.googleSub || '').startsWith('x-')));
    r = await b.google({ cbExtra: '&next=https://evil.example/' }); check('callback ignores injected redirect targets', r.to === '/signin?m=pending', r.to);
    // owner approves
    const o = await owner();
    const users = (await o.get('/api/admin/users')).users, alex = users.find((u) => u.email === 'alex@example.com');
    check('owner sees the Google request as pending', alex && alex.status === 'pending' && alex.provider === 'google');
    check('first Google signup did not become owner/admin', alex.role === 'member');
    check('approve works', (await o.post('/api/admin/users/' + alex.id + '/approve')).status === 200);
    r = await b.google(); check('approved Google user is signed in', r.to === '/' && !!b.jar.lcd_sid, r.to);
    const sc = (b.last || []).filter((c) => c.startsWith('lcd_sid=')).pop() || '';
    check('session cookie: HttpOnly, SameSite=Strict, ~30-day Max-Age (remember me)', /HttpOnly/.test(sc) && /SameSite=Strict/.test(sc) && +(sc.match(/Max-Age=(\d+)/) || [])[1] > 29 * 86400);
    me = await b.me(); check('approved Google user: /api/me approved', me.signedIn && me.user.status === 'approved' && me.user.email === 'alex@example.com');
    check('approved Google user loads the store', (await b.get(BASE + '/assets/store3d.js')).status === 200);
    check('Google user is not an owner (owner API refused)', (await b.get(BASE + '/api/admin/users')).status === 403);
    const pw = await fetch(BASE + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' }, body: JSON.stringify({ username: JSON.parse(fs.readFileSync(path.join(data, 'db.json'), 'utf8')).users.find((u) => u.googleSub === '1000001').username, password: '' }) });
    check('Google-only account has no password login', pw.status === 401);
    // session survives a server restart
    await stop(); await start();
    me = await b.me(); check('remembered session survives a server restart', me.signedIn === true);
    // revoke: immediate, even with remember-me
    const o2 = null; // the owner's remembered session also survived the restart
    const rv = await (o2 || o).post('/api/admin/users/' + alex.id + '/revoke'); check('revoke accepted', rv.status === 200, rv.status);
    me = await b.me(); check('revoked user is signed out immediately', me.signedIn === false);
    check('revoked user cannot read protected account data', (await b.get(BASE + '/api/admin/users')).status === 401);
    r = await b.google(); check('revoked user signing in with Google again gets no access', r.to === '/signin?m=access' && (await b.me()).signedIn === false, r.to);
    // logout
    await (o2 || o).post('/api/admin/users/' + alex.id + '/approve'); r = await b.google();
    const csrf = (await b.me()).csrf; await fetch(BASE + '/api/auth/logout', { method: 'POST', headers: { cookie: b.cookieHeader(), 'x-lcd-csrf': csrf } });
    check('sign out ends the server-side session', (await b.get(BASE + '/api/me', {})).status === 200 && (await b.me()).signedIn === false);
  } catch (e) { console.error(e); results.push(false); }
  finally {
    await stop();
    if (mock.listening) await new Promise((resolve) => mock.close(resolve));
    fs.rmSync(data, { recursive: true, force: true });
  }
  const passed = results.filter(Boolean).length; console.log(`\n${passed}/${results.length} passed`);
  if (passed !== results.length) process.exitCode = 1;
})();
