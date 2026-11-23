#!/usr/bin/env node
'use strict';
// Loose Change Depot shared server (local / LAN). The request handling lives in app.js and is the same code the Vercel
// function runs. This file adds: a static build of the store, the local storage backend, and live updates over SSE.
// Node >= 20, one dependency for local use: sharp (cd server && npm ci). See server/README.md and server/VERCEL.md.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { createApp } = require('./app');
const { openStore } = require('./lib/stores');
const { localRuntimeEnv } = require('./lib/runtime-config');

const ROOT = path.resolve(__dirname, '..');
const env = localRuntimeEnv(process.env);
const PORT = +(env.LCD_PORT || 4180);
const HOST = env.LCD_HOST || '127.0.0.1';
const DATA_DIR = path.resolve(env.LCD_DATA_DIR || path.join(__dirname, 'data'));
let sharp = null; try { sharp = require('sharp'); sharp.cache(false); sharp.concurrency(1); } catch { console.warn('sharp is not installed (cd server && npm ci): photo uploads are disabled until it is.'); }

function buildToolEnv() {
  const safe = {};
  for (const key of ['PATH', 'HOME', 'TMPDIR', 'TMP', 'TEMP', 'LANG', 'LC_ALL', 'TZ']) {
    if (process.env[key] !== undefined) safe[key] = process.env[key];
  }
  return safe;
}

// Static app: a fresh `export_web.py --shared` build (or LCD_STATIC_DIR).
function buildStatic() {
  if (env.LCD_STATIC_DIR) return path.resolve(env.LCD_STATIC_DIR);
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const out = path.join(DATA_DIR, 'build-' + Date.now());
  execFileSync('python3', [path.join(ROOT, 'tools', 'export_web.py'), '--shared', out], { stdio: 'inherit', env: buildToolEnv() });
  for (const d of fs.readdirSync(DATA_DIR)) if (d.startsWith('build-') && path.join(DATA_DIR, d) !== out) fs.rmSync(path.join(DATA_DIR, d), { recursive: true, force: true });
  return out;
}
const { store, limits } = openStore({ ...env, LCD_DATA_DIR: DATA_DIR });
const app = createApp({ store, limits, staticDir: buildStatic(), root: ROOT, sharp, env, sse: { clients: new Set() } });

const server = http.createServer((req, res) => { app.handle(req, res); });
server.listen(PORT, HOST, () => {
  console.log(`Loose Change Depot shared server: http://${HOST}:${PORT}/  (open access; data: ${DATA_DIR}; live: ${app.live})`);
});
module.exports = server;
