'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { localRuntimeEnv, resolveVercelRuntimeEnv, blobStoreIdFromToken } = require('../lib/runtime-config');
const { VercelBlobs } = require('../lib/blob-vercel');
const { isolatedLocalEnv } = require('./test-env');

const mockOidc = {
  GOOGLE_CLIENT_ID: 'test-client.apps.example', GOOGLE_CLIENT_SECRET: 'test-client-secret',
  LCD_PUBLIC_URL: 'http://127.0.0.1:4197', LCD_OIDC_TEST: '1',
  LCD_OIDC_TEST_AUTH: 'http://127.0.0.1:4196/auth', LCD_OIDC_TEST_TOKEN: 'http://127.0.0.1:4196/token',
  LCD_OIDC_TEST_JWKS: 'http://127.0.0.1:4196/jwks', LCD_OIDC_TEST_ISSUER: 'http://127.0.0.1:4196'
};

let passed = 0;
const failures = [], pending = [];
function check(name, fn) {
  try {
    const result = fn();
    if (result && typeof result.then === 'function') {
      pending.push(result.then(() => { passed += 1; console.log('PASS ' + name); }, (error) => failures.push([name, error.message])));
    } else { passed += 1; console.log('PASS ' + name); }
  } catch (error) { failures.push([name, error.message]); }
}

check('local runtime drops inherited production credentials and forces HTTP-safe cookies', () => {
  const env = localRuntimeEnv({
    LCD_STORE: 'local', DATABASE_URL: 'postgresql://private.invalid/prod',
    BLOB_READ_WRITE_TOKEN: 'production-token', GOOGLE_CLIENT_ID: 'production-client', GOOGLE_CLIENT_SECRET: 'production-secret',
    LCD_COOKIE_SECURE: '1', LCD_TRUST_PROXY: '1', LCD_PORT: '4181'
  });
  assert.equal(env.LCD_STORE, 'local');
  assert.equal(env.LCD_COOKIE_SECURE, '0');
  assert.equal(env.LCD_TRUST_PROXY, '0');
  assert.equal(env.LCD_PORT, '4181');
  for (const key of ['DATABASE_URL', 'BLOB_READ_WRITE_TOKEN', 'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET']) assert.equal(key in env, false);
});

check('local runtime refuses explicit remote storage', () => {
  assert.throws(() => localRuntimeEnv({ LCD_STORE: 'postgres', DATABASE_URL: 'postgresql://unused.invalid/db' }), /only supports LCD_STORE=local/);
});

check('local runtime permits only fixed loopback Google OIDC test settings', () => {
  const env = localRuntimeEnv({ LCD_STORE: 'local', ...mockOidc });
  assert.equal(env.GOOGLE_CLIENT_ID, 'test-client.apps.example');
  assert.equal(env.GOOGLE_CLIENT_SECRET, 'test-client-secret');
  assert.equal(env.LCD_OIDC_TEST, '1');
  assert.equal(env.LCD_OIDC_TEST_AUTH, mockOidc.LCD_OIDC_TEST_AUTH);
});

check('local runtime rejects real credentials, remote OIDC endpoints, and Vercel test mode', () => {
  assert.throws(() => localRuntimeEnv({ LCD_STORE: 'local', ...mockOidc, GOOGLE_CLIENT_SECRET: 'real-secret' }), /fixed synthetic test credentials/);
  assert.throws(() => localRuntimeEnv({ LCD_STORE: 'local', ...mockOidc, LCD_OIDC_TEST_JWKS: 'https://accounts.google.com/certs' }), /only allows loopback URLs/);
  assert.throws(() => localRuntimeEnv({ LCD_STORE: 'local', ...mockOidc, VERCEL_ENV: 'preview' }), /unavailable in production or on Vercel/);
});

check('local test helper rejects remote credential overrides and external mock URLs', () => {
  assert.throws(() => isolatedLocalEnv('/tmp/lcd-isolation-test', { DATABASE_URL: 'postgresql://unused.invalid/db' }), /Unsafe local test environment override/);
  assert.throws(() => isolatedLocalEnv('/tmp/lcd-isolation-test', { GOOGLE_CLIENT_SECRET: 'production-secret' }), /fixed mock client secret/);
  assert.throws(() => isolatedLocalEnv('/tmp/lcd-isolation-test', { LCD_OIDC_TEST_TOKEN: 'https://accounts.google.com/token' }), /loopback provider/);
  assert.equal(isolatedLocalEnv('/tmp/lcd-isolation-test', { LCD_STATIC_DIR: '/tmp/lcd-isolation-test/static' }).LCD_STATIC_DIR, '/tmp/lcd-isolation-test/static');
  assert.throws(() => isolatedLocalEnv('/tmp/lcd-isolation-test', { LCD_STATIC_DIR: '/tmp/lcd-isolation-test-escape/static' }), /inside its isolated data directory/);
});

check('Blob read-write tokens normalize bare Vercel store IDs to canonical store IDs', () => {
  assert.equal(blobStoreIdFromToken('vercel_blob_rw_EViMy3Z61AFqZx3Y_synthetic-suffix'), 'store_EViMy3Z61AFqZx3Y');
  assert.equal(blobStoreIdFromToken('vercel_blob_rw_preview-store_synthetic-suffix'), 'store_preview-store');
  assert.equal(blobStoreIdFromToken('not-a-blob-token'), '');
});

check('Production keeps its authorized Postgres configuration and ignores an injected runtime token', () => {
  const env = resolveVercelRuntimeEnv({
    VERCEL_ENV: 'production', LCD_STORE: 'postgres', DATABASE_URL: 'postgresql://prod.invalid/lcd',
    LCD_RUNTIME_BLOB_TOKEN: 'untrusted-override', LCD_PREVIEW_BLOB_READ_WRITE_TOKEN: 'preview-secret',
    LCD_PRODUCTION_DATABASE_ID: 'ep-prod.neon.tech/lcd', ...mockOidc
  });
  assert.equal(env.LCD_STORE, 'postgres');
  assert.equal(env.DATABASE_URL, 'postgresql://prod.invalid/lcd');
  assert.equal('LCD_RUNTIME_BLOB_TOKEN' in env, false);
  assert.equal('LCD_PREVIEW_BLOB_READ_WRITE_TOKEN' in env, false);
  assert.equal('LCD_PRODUCTION_DATABASE_ID' in env, false);
  assert.equal('LCD_OIDC_TEST' in env, false);
  assert.equal('LCD_OIDC_TEST_AUTH' in env, false);
  assert.equal('LCD_PUBLIC_URL' in env, false);
  assert.equal('GOOGLE_CLIENT_ID' in env, false);
  assert.equal('GOOGLE_CLIENT_SECRET' in env, false);
});

check('Production retains explicitly configured Google sign-in credentials', () => {
  const clientId = 'production-oauth-client.apps.googleusercontent.com', clientSecret = 'synthetic-production-oauth-secret';
  const env = resolveVercelRuntimeEnv({
    VERCEL_ENV: 'production', LCD_STORE: 'postgres', DATABASE_URL: 'postgresql://prod.invalid/lcd',
    GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret, LCD_PUBLIC_URL: 'https://play.example.com'
  });
  assert.equal(env.GOOGLE_CLIENT_ID, clientId);
  assert.equal(env.GOOGLE_CLIENT_SECRET, clientSecret);
  assert.equal(env.LCD_PUBLIC_URL, 'https://play.example.com');
});

const production = {
  VERCEL_ENV: 'preview', LCD_STORE: 'postgres',
  DATABASE_URL: 'postgresql://user:pass@ep-production.neon.tech/lcd',
  BLOB_STORE_ID: 'store_production-store',
  LCD_PRODUCTION_DATABASE_ID: 'ep-production.neon.tech/lcd', LCD_PREVIEW_DATABASE_ID: 'ep-preview.neon.tech/lcd',
  LCD_PREVIEW_DATABASE_URL: 'postgresql://user:pass@ep-preview.neon.tech/lcd',
  LCD_PRODUCTION_BLOB_STORE_ID: 'store_production-store', LCD_PREVIEW_BLOB_STORE_ID: 'store_preview-store',
  LCD_PREVIEW_BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_preview-store_isolated-token'
};

check('Preview selects only isolated data resources and strips local OIDC fixtures', () => {
  const env = resolveVercelRuntimeEnv({ ...production, ...mockOidc });
  assert.equal(env.DATABASE_URL, production.LCD_PREVIEW_DATABASE_URL);
  assert.equal(env.BLOB_STORE_ID, 'store_preview-store');
  assert.equal(env.LCD_RUNTIME_BLOB_TOKEN, production.LCD_PREVIEW_BLOB_READ_WRITE_TOKEN);
  assert.equal(env.LCD_DEPLOYMENT_STAGE, 'isolated-preview');
  assert.equal('BLOB_READ_WRITE_TOKEN' in env, false);
  assert.equal('LCD_PREVIEW_BLOB_READ_WRITE_TOKEN' in env, false);
  assert.equal('LCD_PREVIEW_DATABASE_URL' in env, false);
  assert.equal('LCD_OIDC_TEST' in env, false);
  assert.equal('LCD_OIDC_TEST_AUTH' in env, false);
  assert.equal('LCD_PUBLIC_URL' in env, false);
  assert.equal('GOOGLE_CLIENT_ID' in env, false);
  assert.equal('GOOGLE_CLIENT_SECRET' in env, false);
});

check('Preview fails closed when isolation variables are absent', () => {
  const env = { ...production }; delete env.LCD_PREVIEW_BLOB_READ_WRITE_TOKEN;
  assert.throws(() => resolveVercelRuntimeEnv(env), /isolation is not configured/);
  assert.throws(() => resolveVercelRuntimeEnv({ ...production, LCD_PREVIEW_DATABASE_URL: 'postgresql:///' }), /missing a host or database/);
});

check('Preview refuses a production database URL', () => {
  const env = { ...production, LCD_PREVIEW_DATABASE_ID: production.LCD_PRODUCTION_DATABASE_ID, LCD_PREVIEW_DATABASE_URL: production.DATABASE_URL };
  assert.throws(() => resolveVercelRuntimeEnv(env), /database identifiers must differ/);
  const pooled = {
    ...production,
    DATABASE_URL: 'postgresql://user:pass@ep-shared-pooler.neon.tech/lcd',
    LCD_PRODUCTION_DATABASE_ID: 'ep-shared.neon.tech/lcd',
    LCD_PREVIEW_DATABASE_ID: 'ep-shared.neon.tech/lcd',
    LCD_PREVIEW_DATABASE_URL: 'postgresql://user:pass@ep-shared.neon.tech/lcd'
  };
  assert.throws(() => resolveVercelRuntimeEnv(pooled), /database identifiers must differ/);
});

check('Preview refuses a production Blob store or token', () => {
  assert.throws(() => resolveVercelRuntimeEnv({ ...production, LCD_PREVIEW_BLOB_STORE_ID: 'store_production-store' }), /store identifiers must differ/);
  assert.throws(() => resolveVercelRuntimeEnv({ ...production, LCD_PREVIEW_BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_other-store_wrong-token' }), /does not match its declared store/);
});

check('Preview Blob operations use the explicitly selected token', async () => {
  const calls = [];
  const sdk = {
    put: async (...args) => calls.push(['put', ...args]),
    get: async (...args) => { calls.push(['get', ...args]); return null; },
    del: async (...args) => calls.push(['del', ...args])
  };
  const blobs = new VercelBlobs(sdk, 'vercel_blob_rw_preview-store_isolated-token');
  const key = 'a'.repeat(64) + '.webp';
  await blobs.put(key, Buffer.from('image'), 'image/webp');
  await blobs.get(key);
  await blobs.del(key);
  assert.equal(calls.length, 3);
  for (const call of calls) {
    const options = call[0] === 'put' ? call[3] : call[2];
    assert.equal(options.token, 'vercel_blob_rw_preview-store_isolated-token');
  }
});

check('local server exits before opening storage when Postgres is inherited', () => {
  const root = path.resolve(__dirname, '..', '..');
  const env = { PATH: process.env.PATH || '', HOME: process.env.HOME || '', LCD_STORE: 'postgres', DATABASE_URL: 'postgresql://synthetic.invalid/db' };
  const result = spawnSync(process.execPath, [path.join(root, 'server', 'server.js')], { cwd: root, env, encoding: 'utf8', timeout: 5000 });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Local startup only supports LCD_STORE=local/);
  assert.doesNotMatch(result.stderr, /synthetic\.invalid/);
});

Promise.all(pending).then(() => {
  if (failures.length) {
    for (const [name, error] of failures) console.error('FAIL ' + name + (error ? ' -> ' + error : ''));
    console.error(`\n${failures.length} isolation check(s) failed; ${passed} passed.`);
    process.exitCode = 1;
  } else console.log(`\n${passed} isolation checks passed.`);
});
