#!/usr/bin/env node
'use strict';
// Practical phone smoke test (headless Chrome via playwright-core). Temp data dir; polling mode (as on Vercel).
// Run: NODE_PATH=~/lcd-pw/node_modules node server/test/mobile-smoke.js [screenshot-dir]
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { isolatedLocalEnv } = require('./test-env');
const { chromium } = require('playwright-core');
const sharp = require('../node_modules/sharp');
const DESK = !!process.env.LCD_DESKTOP; const VW = DESK ? 1440 : 844, VH = DESK ? 900 : 390;
const ROOT = path.resolve(__dirname, '..', '..'), PORT = 4198, BASE = `http://127.0.0.1:${PORT}`;
const SHOTS = path.resolve(process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-shots-')));
fs.mkdirSync(SHOTS, { recursive: true });
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-smoke-'));
const env = isolatedLocalEnv(data, { LCD_PORT: String(PORT), LCD_LIVE: 'poll', LCD_POLL_MS: '2000' });
const results = []; const check = (n, ok, x) => { results.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x == null ? '' : '  -> ' + x)); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function api(p, { method = 'GET', json, cookie, csrf } = {}) {
  const h = { 'x-lcd-csrf': csrf || 'anon' }; if (cookie) h.cookie = cookie; if (json) h['content-type'] = 'application/json';
  const r = await fetch(BASE + p, { method, headers: h, body: json ? JSON.stringify(json) : undefined });
  return { status: r.status, data: await r.json().catch(() => null), cookie: (r.headers.get('set-cookie') || '').split(';')[0] };
}
async function signIn(page, u, pw, light) {
  await page.goto(BASE + '/', { waitUntil: 'networkidle' }); await page.waitForSelector('#lcdGate input[name=username]');
  await page.fill('#lcdGate input[name=username]', u); await page.fill('#lcdGate input[name=password]', pw);
  await page.click('#lcdGate button[type=submit]');
  page.on('console', (m) => { if (m.type() === 'error') console.log('  [console]', m.text().slice(0, 200)); });
  page.on('response', (r) => { if (r.status() >= 400) console.log('  [http]', r.status(), r.url()); });
  if (light) {
    for (let i = 0; i < 120; i++) {
      const st = await page.evaluate(() => JSON.stringify({ u: location.pathname, ui: !!window.LCD_SHARED_UI, me: !!(window.LCD_SHARED_UI && LCD_SHARED_UI.state.me), poll: !!(window.LCD_SHARED_UI && LCD_SHARED_UI.state.poll), rs: document.readyState, gate: !!document.getElementById('lcdGate'), msg: (document.querySelector('.lcdMsg') || {}).textContent })).catch((e) => 'eval-error ' + e.message);
      if (/"me":true,"poll":true/.test(st)) return; if (i % 10 === 9) console.log('  [owner]', st); await sleep(1000);
    }
    throw new Error('owner page did not load');
  }
  await page.waitForFunction(() => window.BAY_IMAGERY && window.BAY_IMAGERY.info && window.LCD_SHARED_UI && window.LCD_SHARED_UI.state.me, null, { timeout: 60000, polling: 500 });
  await page.waitForSelector('#go:not([disabled])', { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { const g = document.getElementById('go'); if (g && !g.disabled) g.click(); });
  await sleep(2500);
}
let srv, browser;
(async () => {
  try {
    srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'pipe', 'inherit'] });
    let out = ''; srv.stdout.on('data', (d) => { out += d; });
    for (let i = 0; i < 300 && !out.includes('shared server'); i++) await sleep(100);
    check('owner setup', spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'boss', '--password-stdin'], { env, input: 'owner pass phrase 123\n' }).status === 0);
    await api('/api/auth/signup', { method: 'POST', json: { username: 'coworker', password: 'stocking shelves 42', displayName: 'Coworker' } });
    const o = await api('/api/auth/login', { method: 'POST', json: { username: 'boss', password: 'owner pass phrase 123' } });
    const u = (await api('/api/admin/users', { cookie: o.cookie })).data.users.find((x) => x.username === 'coworker');
    check('owner approves coworker', (await api('/api/admin/users/' + u.id + '/approve', { method: 'POST', cookie: o.cookie, csrf: o.data.csrf })).status === 200);
    const photo = path.join(data, 'bay-photo.jpg');
    await sharp({ create: { width: 1200, height: 1600, channels: 3, background: '#2a6' } }).composite([{ input: Buffer.from('<svg width="1200" height="1600"><rect x="100" y="100" width="1000" height="1400" fill="#fd0"/><text x="200" y="800" font-size="160">TEST BAY</text></svg>') }])
      .jpeg().withExif({ IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '40/1 26/1 46/1' } }).toFile(photo);

    browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

    const ctx = await browser.newContext(DESK ? { viewport: { width: 1440, height: 900 } } : { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
    const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + '/'); await page.waitForSelector('#lcdGate input[name=username]');
    check('signed-out phone sees sign-in only', await page.evaluate(() => !window.THREE && !window.BAY_IMAGERY));
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '1-signin-portrait.png') });
    await signIn(page, 'coworker', 'stocking shelves 42');
    if (DESK) { await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 180000 }); await page.evaluate(() => { const g = document.getElementById('go'); if (g) g.click(); }); await sleep(1000); await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await sleep(500); }
    check('member store loaded', await page.evaluate(() => !!window.STORE3D));
    check('B/I local editor hidden in shared mode', await page.evaluate(() => !document.getElementById('oBays') && !document.getElementById('mBays')));
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '2-store-portrait-rotate-gate.png') });
    await page.setViewportSize({ width: VW, height: VH }); await sleep(2000);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '3-store-landscape.png') });
    // Go to the bay and pick a SHELF there: it must resolve to the whole bay.
    const shelf = await page.evaluate(() => { const i = BAY_IMAGERY.info('G1-W-B01-ALL'); STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); return i.shelves[2]; });
    await sleep(2000);
    await page.click('#lcdDock .lcdDockSel'); await sleep(500);
    const sel = await page.textContent('#lcdCard .lcdChip').catch(() => 'no sheet');
    check('Select bay (centre of screen) opens a whole-bay sheet', /^G1-W-B0\d-ALL$/.test(sel), sel);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '4-at-bay-sheet-landscape.png') });
    await page.click('#lcdCard .lcdIconBtn');
    await page.evaluate((id) => window.LCD_SHARED_UI.openSheet(id), shelf);
    const sheetId = await page.textContent('#lcdCard .lcdChip');
    check('shelf selection resolves to whole bay, no shelf ID shown', sheetId === 'G1-W-B01-ALL' && !/-S\d/.test(await page.textContent('#lcdCard')), sheetId);
    await page.setViewportSize({ width: DESK ? VW : 390, height: DESK ? VH : 844 }); await sleep(1000);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '5-sheet-portrait.png') });
    if (!DESK) { const [c1] = await Promise.all([page.waitForEvent('filechooser'), page.click('#lcdCard .lcdCardActions button >> nth=0')]); check('Take photo opens camera capture input', await page.evaluate(() => !!document.querySelector('input.lcdHiddenInput[capture=environment]'))); }
    const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.click(DESK ? '#lcdCard .lcdActPhoto' : '#lcdCard .lcdCardActions button >> nth=1')]); await fc.setFiles(photo);
    await page.waitForSelector('#lcdEditor'); await sleep(600);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '6-editor-portrait.png') });
    await page.click('#lcdEditor .lcdPrimary'); await page.waitForSelector('#lcdPreview');
    await page.setViewportSize({ width: VW, height: VH }); await sleep(2500);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '7-preview-landscape.png') });
    // Owner opens the store on a "desktop" (second device) before the member publishes. Two software-WebGL pages are
    // slow headless, so the owner page is only open for this step.
    const ownerCtx = await browser.newContext({ viewport: { width: 1024, height: 700 } });
    const ownerPage = await ownerCtx.newPage(); await signIn(ownerPage, 'boss', 'owner pass phrase 123', true);
    check('owner client is in polling mode (no SSE)', await ownerPage.evaluate(() => window.LCD_SHARED_UI.state.live === 'poll' && !window.LCD_SHARED_UI.state.es));
    await page.bringToFront();
    await page.click('#lcdPreview .lcdPrimary');
    await page.waitForFunction(() => !document.getElementById('lcdPreview'), null, { timeout: 20000, polling: 300 });
    const ver = await page.evaluate(() => window.LCD_SHARED_UI.state.current['G1-W-B01-ALL']);
    check('member published a version', !!(ver && ver.id), JSON.stringify(ver));
    const t0 = Date.now();
    await ownerPage.waitForFunction((id) => { const c = window.LCD_SHARED_UI.state.current['G1-W-B01-ALL']; return c && c.id === id; }, ver.id, { timeout: 15000, polling: 500 }).catch(() => {});
    const seen = await ownerPage.evaluate((id) => { const c = window.LCD_SHARED_UI.state.current['G1-W-B01-ALL']; return !!c && c.id === id && c.uploadedBy; }, ver.id);
    check('owner sees the update via polling (' + (Date.now() - t0) + ' ms)', !!seen, seen);
    await ownerCtx.close();
    const meta = await sharp(Buffer.from(await (await fetch(BASE + ver.url, { headers: { cookie: o.cookie } })).arrayBuffer())).metadata();
    check('published photo has no EXIF/GPS', !meta.exif && meta.format === 'webp');
    await page.click('#lcdDock .lcdDockMenu'); await sleep(400);
    await page.screenshot({ timeout: 120000, path: path.join(SHOTS, '8-menu-landscape.png') });
    await page.keyboard.press('Escape');
    // Owner revokes: the member's next poll must lock them out and drop the store.
    check('owner revokes coworker', (await api('/api/admin/users/' + u.id + '/revoke', { method: 'POST', cookie: o.cookie, csrf: o.data.csrf })).status === 200);
    await page.waitForSelector('#lcdGate', { timeout: 15000, polling: 500 }).catch(() => {});
    check('revoked phone is sent back to sign-in, store unloaded', await page.evaluate(() => !!document.getElementById('lcdGate') && !window.BAY_IMAGERY));
    check('no private files in Cache Storage', await page.evaluate(async () => { for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (!/signin|lcd-shared\.css|manifest|icons|offline-signin/.test(r.url)) return false; return true; }));
    check('no page errors on phone', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { check('smoke crashed: ' + e.stack, false); }
  finally {
    if (browser) await browser.close(); if (srv) srv.kill();
    fs.rmSync(data, { recursive: true, force: true });
    const f = results.filter((x) => !x).length; console.log(`\n${results.length - f}/${results.length} passed. Screenshots: ${SHOTS}`); process.exit(f ? 1 : 0);
  }
})();
