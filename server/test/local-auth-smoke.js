'use strict';

// Fast local-only login smoke: real request handler + temporary LocalStore, with no Three.js or browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { spawnSync } = require('node:child_process');
const { isolatedLocalEnv } = require('./test-env');
const { openStore } = require('../lib/stores');
const { createApp } = require('../app');

const ROOT = path.resolve(__dirname, '..', '..');
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-local-auth-'));
const DATA = path.join(TEMP, 'data');
const STATIC = path.join(TEMP, 'static');
const OWNER_PASSWORD = 'isolated-local-owner-passphrase';
const env = isolatedLocalEnv(DATA);
let server;

function say(name, ok) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  if (!ok) throw new Error('Local auth smoke failed: ' + name);
}

async function main() {
  fs.mkdirSync(STATIC, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src', 'app', 'signin.html'), path.join(STATIC, 'index.html'));
  fs.mkdirSync(path.join(STATIC, 'app'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src', 'app', 'signin.js'), path.join(STATIC, 'app', 'signin.js'));
  const setup = spawnSync(process.execPath, [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'localreview', '--password-stdin'], {
    cwd: ROOT, env, input: OWNER_PASSWORD + '\n', encoding: 'utf8', timeout: 10000
  });
  assert.equal(setup.status, 0, 'isolated local owner setup should succeed');

  const { store, limits } = openStore(env);
  const app = createApp({ store, limits, staticDir: STATIC, root: ROOT, env });
  server = http.createServer((req, res) => app.handle(req, res));
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const shell = await fetch(base + '/signin');
  say('local sign-in shell loads', shell.status === 200 && (await shell.text()).includes('Loose Change Depot — sign in'));
  say('sign-in shell is never kept in a fresh browser cache', /no-store/i.test(shell.headers.get('cache-control') || ''));
  const script = await fetch(base + '/app/signin.js', { method: 'HEAD' });
  say('public application JavaScript revalidates after each browser cache use', script.status === 200 && /no-cache/i.test(script.headers.get('cache-control') || '') && /must-revalidate/i.test(script.headers.get('cache-control') || ''));

  const anon = await fetch(base + '/api/me');
  const anonData = await anon.json();
  say('fresh isolated store starts signed out', anon.status === 200 && !anonData.signedIn && anonData.ownerExists);
  say('password sign-in is enabled without requiring Google OAuth', anonData.providers?.password === true && anonData.providers?.google === false);

  const login = await fetch(base + '/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' },
    body: JSON.stringify({ username: 'localreview', password: OWNER_PASSWORD })
  });
  const loginData = await login.json();
  const cookie = (login.headers.get('set-cookie') || '').split(';')[0];
  if (!(login.status === 200 && loginData.ok && cookie)) {
    console.log('Local login response:', { status: login.status, code: loginData.code, error: loginData.error, hasCookie: !!cookie });
  }
  say('local password login creates a session', login.status === 200 && loginData.ok && !!cookie);

  const me = await fetch(base + '/api/me', { headers: { cookie } });
  const meData = await me.json();
  say('local session is recognized as owner', me.status === 200 && meData.signedIn && meData.user.role === 'owner');

  const signup = await fetch(base + '/api/auth/signup', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' },
    body: JSON.stringify({ username: 'reviewmember', password: 'isolated-local-member-passphrase' })
  });
  const signupData = await signup.json();
  say('local account request is created as pending', signup.status === 202 && signupData.ok);

  const pendingLogin = await fetch(base + '/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' },
    body: JSON.stringify({ username: 'reviewmember', password: 'isolated-local-member-passphrase' })
  });
  const pendingData = await pendingLogin.json();
  say('pending local member cannot sign in', pendingLogin.status === 403 && pendingData.status === 'pending');

  const users = await fetch(base + '/api/admin/users', { headers: { cookie } });
  const userData = await users.json();
  const memberId = userData.users.find((user) => user.username === 'reviewmember')?.id;
  const approve = memberId && await fetch(base + '/api/admin/users/' + memberId + '/approve', {
    method: 'POST', headers: { cookie, 'x-lcd-csrf': loginData.csrf }
  });
  say('local owner can approve the account request', !!approve && approve.status === 200);

  const memberLogin = await fetch(base + '/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-lcd-csrf': 'anon' },
    body: JSON.stringify({ username: 'reviewmember', password: 'isolated-local-member-passphrase' })
  });
  const memberData = await memberLogin.json();
  const memberCookie = (memberLogin.headers.get('set-cookie') || '').split(';')[0];
  say('approved local member can sign in', memberLogin.status === 200 && memberData.ok && !!memberCookie && memberData.user.role === 'member');
  const memberMe = await fetch(base + '/api/me', { headers: { cookie: memberCookie } });
  const memberMeData = await memberMe.json();
  say('local member session is recognized', memberMe.status === 200 && memberMeData.signedIn && memberMeData.user.role === 'member');

  const form = new URLSearchParams({ username: 'localreview', password: OWNER_PASSWORD, remember: '0', csrf: 'anon' });
  const formLogin = await fetch(base + '/api/auth/login', {
    method: 'POST', redirect: 'manual',
    headers: { origin: base, accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' }, body: form
  });
  say('same-origin sign-in form redirects with a session', formLogin.status === 303 && formLogin.headers.get('location') === '/');

  const rejected = await fetch(base + '/api/auth/login', {
    method: 'POST', redirect: 'manual',
    headers: { origin: 'https://untrusted.invalid', accept: 'text/html', 'content-type': 'application/x-www-form-urlencoded' }, body: form
  });
  say('cross-origin sign-in form is rejected', rejected.status === 403);

  const revoke = await fetch(base + '/api/admin/users/' + memberId + '/revoke', {
    method: 'POST', headers: { cookie, 'x-lcd-csrf': loginData.csrf }
  });
  const memberAfterRevoke = await fetch(base + '/api/me', { headers: { cookie: memberCookie } });
  const revokedData = await memberAfterRevoke.json();
  say('owner revocation ends the local member session', revoke.status === 200 && memberAfterRevoke.status === 200 && !revokedData.signedIn);
}

main().then(() => console.log('\n15 local auth and cache checks passed.')).catch((error) => {
  console.error('FAIL local auth smoke', error.message);
  process.exitCode = 1;
}).finally(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  fs.rmSync(TEMP, { recursive: true, force: true });
});
