'use strict';

const path = require('path');
const TEST_KEYS = new Set([
  'LCD_PORT', 'LCD_STATIC_DIR', 'LCD_LIVE', 'LCD_POLL_MS', 'LCD_MAX_UPLOAD_MB',
  'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'LCD_PUBLIC_URL', 'LCD_OIDC_TEST',
  'LCD_OIDC_TEST_AUTH', 'LCD_OIDC_TEST_TOKEN', 'LCD_OIDC_TEST_JWKS', 'LCD_OIDC_TEST_ISSUER'
]);

// Child servers in local tests receive only OS essentials plus explicit test settings.
// Production credentials, Vercel stage flags, and cookie/proxy settings never pass through.
function isolatedLocalEnv(dataDir, overrides = {}) {
  for (const key of Object.keys(overrides)) {
    if (!TEST_KEYS.has(key)) throw new Error(`Unsafe local test environment override: ${key}`);
  }
  if (overrides.GOOGLE_CLIENT_ID && overrides.GOOGLE_CLIENT_ID !== 'test-client.apps.example') {
    throw new Error('Local OIDC tests must use the fixed mock client ID.');
  }
  if (overrides.GOOGLE_CLIENT_SECRET && overrides.GOOGLE_CLIENT_SECRET !== 'test-client-secret') {
    throw new Error('Local OIDC tests must use the fixed mock client secret.');
  }
  if (overrides.LCD_STATIC_DIR) {
    const root = path.resolve(dataDir) + path.sep;
    const staticDir = path.resolve(overrides.LCD_STATIC_DIR);
    if (!staticDir.startsWith(root)) throw new Error('Local test static directory must stay inside its isolated data directory.');
  }
  for (const key of ['LCD_PUBLIC_URL', 'LCD_OIDC_TEST_AUTH', 'LCD_OIDC_TEST_TOKEN', 'LCD_OIDC_TEST_JWKS', 'LCD_OIDC_TEST_ISSUER']) {
    if (!overrides[key]) continue;
    let url;
    try { url = new URL(overrides[key]); } catch { throw new Error(`Local OIDC test URL is invalid: ${key}`); }
    if (url.protocol !== 'http:' || !['127.0.0.1', 'localhost'].includes(url.hostname)) {
      throw new Error(`Local OIDC tests must use a loopback provider: ${key}`);
    }
  }
  const env = {};
  for (const key of ['HOME', 'TMPDIR', 'TMP', 'TEMP', 'LANG', 'LC_ALL', 'TZ']) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  env.PATH = [path.dirname(process.execPath), process.env.PATH || ''].filter(Boolean).join(path.delimiter);
  return {
    ...env,
    ...overrides,
    LCD_STORE: 'local',
    LCD_HOST: '127.0.0.1',
    LCD_DATA_DIR: path.resolve(dataDir),
    LCD_COOKIE_SECURE: '0',
    LCD_TRUST_PROXY: '0'
  };
}

module.exports = { isolatedLocalEnv };
