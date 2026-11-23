#!/usr/bin/env node
'use strict';
// Local/offline bay placeholder and image-history flow against dev_server.py.
// Run from the repository root with playwright-core on NODE_PATH.
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright-core');

const ROOT = path.resolve(__dirname, '..', '..');
const PORT = 4173, BASE = `http://127.0.0.1:${PORT}`;
const SHOT = process.argv[2] ? path.resolve(process.argv[2]) : null;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = [];
const check = (name, ok, detail) => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok || detail == null ? '' : '  -> ' + detail)); };

(async () => {
  let server, browser;
  try {
    server = spawn('python3', [path.join(ROOT, 'dev_server.py')], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
    let ready = false;
    for (let i = 0; i < 80; i++) {
      try { const r = await fetch(BASE + '/'); if (r.ok) { ready = true; break; } } catch {}
      await sleep(250);
    }
    if (!ready) throw new Error('Local dev server did not start on port ' + PORT + '.');
    browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const blocked = [];
    await context.route('**/*', (route) => {
      const u = new URL(route.request().url());
      if ((u.protocol === 'http:' || u.protocol === 'https:') && u.origin !== BASE) { blocked.push(u.href); return route.abort(); }
      return route.continue();
    });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY && window.LCD_SHARED_UI && BAY_IMAGERY.presets().length === 8, null, { timeout: 180000 });
    const bayId = 'G1-W-B07-ALL';
    check('local G1 West B01–B07 start on generic system placeholders', await page.evaluate(() => ['01','02','03','04','05','06','07'].every((n) => BAY_IMAGERY.customKind('G1-W-B' + n + '-ALL') === 'placeholder')));
    await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 180000 });
    await page.evaluate(() => { const g = document.getElementById('go'); if (g) g.click(); });
    await page.waitForTimeout(500);
    await page.evaluate((id) => { if (document.exitPointerLock) document.exitPointerLock(); LCD_SHARED_UI.openCard(id); }, bayId);
    await page.waitForSelector('#lcdCard');
    await page.evaluate(() => [...document.querySelectorAll('#lcdCard .lcdCardActions button')].find((b) => /History/.test(b.textContent)).click());
    await page.waitForFunction(() => document.querySelectorAll('#lcdCard .lcdPreset [data-preset-id]').length === 8, null, { timeout: 30000 });
    check('local History provides the original placeholder action and all eight image presets', await page.evaluate(() => /Restore Original Placeholder/.test(document.querySelector('#lcdCard .lcdHist').textContent) && document.querySelectorAll('#lcdCard .lcdPreset [data-preset-id]').length === 8));

    page.once('dialog', (dialog) => dialog.accept());
    await page.click('#lcdCard [data-preset-id="G1-W-B05-ALL"]');
    await page.waitForFunction((id) => BAY_IMAGERY.customKind(id) === 'local', bayId, { timeout: 30000 });
    check('selecting a preset saves and displays an explicit local image', await page.evaluate((id) => BAY_IMAGERY.customKind(id) === 'local' && !!BAY_IMAGERY.info(id).custom.url, bayId));

    page.once('dialog', (dialog) => dialog.accept());
    await page.click('#lcdCard .lcdPlaceholderBtn');
    await page.waitForFunction((id) => BAY_IMAGERY.customKind(id) === 'placeholder', bayId, { timeout: 30000 });
    let count = await page.evaluate((id) => BAY_IMAGERY.localHistory(id).then((versions) => versions.length), bayId);
    check('restoring the local placeholder archives rather than deletes the selected image', count === 1);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction((id) => window.BAY_IMAGERY && window.LCD_SHARED_UI && BAY_IMAGERY.customKind(id) === 'placeholder', bayId, { timeout: 180000 });
    count = await page.evaluate((id) => BAY_IMAGERY.localHistory(id).then((versions) => versions.length), bayId);
    check('placeholder selection and archived image persist after reload', count === 1);
    if (SHOT) {
      fs.mkdirSync(path.dirname(SHOT), { recursive: true });
      await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY, null, { timeout: 180000 });
      await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 180000 });
      await page.evaluate(() => { const g = document.getElementById('go'); if (g) g.click(); });
      await page.waitForFunction(() => STORE3D.ready(), null, { timeout: 30000 });
      await page.evaluate((id) => {
        const i = BAY_IMAGERY.info(id); STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); BAY_IMAGERY.highlight(null);
      }, bayId);
      await page.waitForTimeout(1200);
      await page.screenshot({ path: SHOT, fullPage: false });
    }

    await page.evaluate((id) => { if (document.exitPointerLock) document.exitPointerLock(); LCD_SHARED_UI.openCard(id); }, bayId);
    await page.evaluate(() => [...document.querySelectorAll('#lcdCard .lcdCardActions button')].find((b) => /History/.test(b.textContent)).click());
    await page.waitForSelector('#lcdCard .lcdLocalVer button');
    page.once('dialog', (dialog) => dialog.accept());
    await page.click('#lcdCard .lcdLocalVer button');
    await page.waitForFunction((id) => BAY_IMAGERY.customKind(id) === 'local', bayId, { timeout: 30000 });
    count = await page.evaluate((id) => BAY_IMAGERY.localHistory(id).then((versions) => versions.length), bayId);
    check('archived local image remains restorable without removing its history record', count === 1);
    check('local browser flow makes no external requests and has no page errors', blocked.length === 0 && errors.length === 0, JSON.stringify({ blocked, errors }));
    await context.close();
  } catch (e) { check('crash', false, e.stack); }
  finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
  const passed = results.filter(Boolean).length;
  console.log(`\n${passed}/${results.length} passed`);
  process.exit(results.every(Boolean) ? 0 : 1);
})();
