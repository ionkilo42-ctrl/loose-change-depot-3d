'use strict';
// Vercel entry point: EVERY request (pages, scripts, models, textures, API) is rewritten here by vercel.json, so nothing
// private is ever served as a public static file. The handler is the same app.js the local server runs.
const path = require('path');
const { createApp } = require('../server/app');
const { openStore } = require('../server/lib/stores');
const { resolveVercelRuntimeEnv } = require('../server/lib/runtime-config');
const sharp = require('sharp'); sharp.cache(false); sharp.concurrency(1);
const ROOT = path.join(__dirname, '..');
let app = null, isolatedPreview = false;
try {
  const env = resolveVercelRuntimeEnv(process.env);
  const { store, limits } = openStore(env);
  app = createApp({ store, limits, staticDir: path.join(ROOT, 'static'), root: ROOT, sharp, env });
  isolatedPreview = env.LCD_DEPLOYMENT_STAGE === 'isolated-preview';
} catch {
  // Keep configuration failures useful without logging environment values or database URLs.
  console.error('[LCD startup] refused an unsafe or incomplete storage configuration.');
}
module.exports = (req, res) => {
  if (!app) {
    res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    return res.end(JSON.stringify({ error: 'This deployment is unavailable until its storage configuration is isolated.' }));
  }
  if (isolatedPreview) res.setHeader('X-LCD-Preview-Isolation', 'verified');
  return app.handle(req, res);
};
