'use strict';

const LOCAL_KEYS = [
  'LCD_HOST', 'LCD_PORT', 'LCD_DATA_DIR', 'LCD_STATIC_DIR', 'LCD_LIVE',
  'LCD_POLL_MS', 'LCD_MAX_UPLOAD_MB'
];
const OIDC_TEST_KEYS = [
  'LCD_OIDC_TEST', 'LCD_OIDC_TEST_AUTH', 'LCD_OIDC_TEST_TOKEN', 'LCD_OIDC_TEST_JWKS', 'LCD_OIDC_TEST_ISSUER'
];

function addLocalOidcTestEnv(source, env) {
  if (source.LCD_OIDC_TEST !== '1') return;
  if (source.NODE_ENV === 'production' || source.VERCEL || source.VERCEL_ENV) {
    throw new Error('Local mock Google sign-in is unavailable in production or on Vercel.');
  }
  if (source.GOOGLE_CLIENT_ID !== 'test-client.apps.example' || source.GOOGLE_CLIENT_SECRET !== 'test-client-secret') {
    throw new Error('Local mock Google sign-in requires the fixed synthetic test credentials.');
  }
  const urls = ['LCD_PUBLIC_URL', 'LCD_OIDC_TEST_AUTH', 'LCD_OIDC_TEST_TOKEN', 'LCD_OIDC_TEST_JWKS', 'LCD_OIDC_TEST_ISSUER'];
  for (const key of urls) {
    let url;
    try { url = new URL(source[key]); } catch { throw new Error(`Local mock Google sign-in requires a valid loopback URL (${key}).`); }
    if (url.protocol !== 'http:' || !['127.0.0.1', 'localhost'].includes(url.hostname)
        || url.username || url.password || url.search || url.hash
        || (key === 'LCD_PUBLIC_URL' && url.pathname !== '/')) {
      throw new Error(`Local mock Google sign-in only allows loopback URLs (${key}).`);
    }
    env[key] = source[key];
  }
  env.GOOGLE_CLIENT_ID = source.GOOGLE_CLIENT_ID;
  env.GOOGLE_CLIENT_SECRET = source.GOOGLE_CLIENT_SECRET;
  env.LCD_OIDC_TEST = '1';
}

function stripOidcTestEnv(env) {
  const isTestConfig = env.LCD_OIDC_TEST === '1'
    || env.GOOGLE_CLIENT_ID === 'test-client.apps.example'
    || env.GOOGLE_CLIENT_SECRET === 'test-client-secret';
  for (const key of OIDC_TEST_KEYS) delete env[key];
  if (env.GOOGLE_CLIENT_ID === 'test-client.apps.example' || env.GOOGLE_CLIENT_SECRET === 'test-client-secret') {
    delete env.GOOGLE_CLIENT_ID;
    delete env.GOOGLE_CLIENT_SECRET;
  }
  if (isTestConfig && env.LCD_PUBLIC_URL) {
    try {
      const url = new URL(env.LCD_PUBLIC_URL);
      if (url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname)) delete env.LCD_PUBLIC_URL;
    } catch {}
  }
}

function localRuntimeEnv(source = process.env) {
  const requestedStore = source.LCD_STORE || 'local';
  if (requestedStore !== 'local') {
    throw new Error('Local startup only supports LCD_STORE=local; remote storage is disabled here.');
  }
  const env = { LCD_STORE: 'local', LCD_COOKIE_SECURE: '0', LCD_TRUST_PROXY: '0' };
  for (const key of LOCAL_KEYS) if (source[key] !== undefined) env[key] = source[key];
  addLocalOidcTestEnv(source, env);
  return env;
}

function required(source, name) {
  const value = source[name];
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Preview storage isolation is not configured (${name} is missing).`);
  }
  return value.trim();
}

function postgresIdentity(connectionString, name) {
  let url;
  let database;
  try {
    url = new URL(connectionString);
    database = decodeURIComponent(url.pathname.replace(/^\/+/, '')).toLowerCase();
  } catch {
    throw new Error(`Preview storage isolation is invalid (${name} is not a valid database URL).`);
  }
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) {
    throw new Error(`Preview storage isolation is invalid (${name} is not a PostgreSQL URL).`);
  }
  const host = url.hostname.toLowerCase().replace(/^([a-z0-9-]+)-pooler(?=\.)/, '$1');
  if (!host || !database) throw new Error(`Preview storage isolation is invalid (${name} is missing a host or database name).`);
  return `${host}/${database}`;
}

function normalizedIdentity(value) { return value.trim().toLowerCase(); }

function blobStoreIdFromToken(token) {
  const parts = token.split('_');
  const tokenStoreId = parts[3] || '';
  if (parts[0] !== 'vercel' || parts[1] !== 'blob' || parts[2] !== 'rw' || !/^[A-Za-z0-9-]+$/.test(tokenStoreId)) return '';
  // Vercel's token encodes the bare store ID, while the project setting and
  // storage API use the canonical `store_`-prefixed ID.
  return `store_${tokenStoreId}`;
}

function resolveVercelRuntimeEnv(source = process.env) {
  if (source.VERCEL_ENV === 'production') {
    if (source.LCD_STORE !== 'postgres') {
      throw new Error('Production startup requires the authorized LCD_STORE=postgres configuration.');
    }
    const env = { ...source };
    for (const key of Object.keys(env)) {
      if (key.startsWith('LCD_PREVIEW_') || key.startsWith('LCD_PRODUCTION_')) delete env[key];
    }
    stripOidcTestEnv(env);
    delete env.LCD_RUNTIME_BLOB_TOKEN;
    delete env.LCD_DEPLOYMENT_STAGE;
    return env;
  }

  if (source.VERCEL_ENV === 'preview') {
    const productionDatabaseId = required(source, 'LCD_PRODUCTION_DATABASE_ID');
    const previewDatabaseId = required(source, 'LCD_PREVIEW_DATABASE_ID');
    const previewDatabaseUrl = required(source, 'LCD_PREVIEW_DATABASE_URL');
    const productionBlobStoreId = required(source, 'LCD_PRODUCTION_BLOB_STORE_ID');
    const previewBlobStoreId = required(source, 'LCD_PREVIEW_BLOB_STORE_ID');
    const previewBlobToken = required(source, 'LCD_PREVIEW_BLOB_READ_WRITE_TOKEN');

    const previewIdentity = postgresIdentity(previewDatabaseUrl, 'LCD_PREVIEW_DATABASE_URL');
    if (normalizedIdentity(productionDatabaseId) === normalizedIdentity(previewDatabaseId) || normalizedIdentity(previewDatabaseId) !== previewIdentity) {
      throw new Error('Preview startup refused: Preview and Production database identifiers must differ.');
    }
    if (source.DATABASE_URL && normalizedIdentity(productionDatabaseId) !== postgresIdentity(source.DATABASE_URL, 'DATABASE_URL')) {
      throw new Error('Preview startup refused: the declared Production database identity does not match its configured URL.');
    }
    if (source.BLOB_STORE_ID && source.BLOB_STORE_ID !== productionBlobStoreId) {
      throw new Error('Preview startup refused: the declared Production Blob store does not match its configured store.');
    }
    const sharedBlobTokenStoreId = source.BLOB_READ_WRITE_TOKEN && blobStoreIdFromToken(source.BLOB_READ_WRITE_TOKEN);
    if (sharedBlobTokenStoreId && sharedBlobTokenStoreId !== productionBlobStoreId) {
      throw new Error('Preview startup refused: the declared Production Blob store does not match its configured token.');
    }
    if (productionBlobStoreId === previewBlobStoreId || source.BLOB_STORE_ID === previewBlobStoreId) {
      throw new Error('Preview startup refused: Preview and Production Blob store identifiers must differ.');
    }
    if (blobStoreIdFromToken(previewBlobToken) !== previewBlobStoreId) {
      throw new Error('Preview startup refused: the Preview Blob token does not match its declared store.');
    }
    if (source.BLOB_READ_WRITE_TOKEN && source.BLOB_READ_WRITE_TOKEN === previewBlobToken) {
      throw new Error('Preview startup refused: the Preview Blob token matches the shared token.');
    }

    if (previewIdentity === normalizedIdentity(productionDatabaseId)) {
      throw new Error('Preview startup refused: Preview and Production database URLs identify the same database.');
    }

    const env = { ...source };
    delete env.BLOB_READ_WRITE_TOKEN;
    delete env.LCD_RUNTIME_BLOB_TOKEN;
    for (const key of Object.keys(env)) {
      if (key.startsWith('LCD_PREVIEW_') || key.startsWith('LCD_PRODUCTION_')) delete env[key];
    }
    stripOidcTestEnv(env);
    return {
      ...env,
      LCD_STORE: 'postgres',
      DATABASE_URL: previewDatabaseUrl,
      BLOB_STORE_ID: previewBlobStoreId,
      LCD_RUNTIME_BLOB_TOKEN: previewBlobToken,
      LCD_DEPLOYMENT_STAGE: 'isolated-preview'
    };
  }

  if (source.VERCEL_ENV && source.VERCEL_ENV !== 'development') {
    throw new Error('Unsupported Vercel deployment environment.');
  }
  return localRuntimeEnv(source);
}

module.exports = { localRuntimeEnv, resolveVercelRuntimeEnv, postgresIdentity, blobStoreIdFromToken };
