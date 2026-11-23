#!/usr/bin/env node
'use strict';
// Bay card fit + lazy bay-guide UI test. Temp data dir, local server only (never production).
// Run: NODE_PATH=~/lcd-pw/node_modules node server/test/bay-card-test.js [screenshot-dir]
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { isolatedLocalEnv } = require('./test-env');
const { chromium } = require('playwright-core');
const sharp = require('../node_modules/sharp');
const ROOT = path.resolve(__dirname, '..', '..'), PORT = 4196, BASE = `http://127.0.0.1:${PORT}`;
const SHOTS = path.resolve(process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-card-'))); fs.mkdirSync(SHOTS, { recursive: true });
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-card-data-'));
const env = isolatedLocalEnv(data, { LCD_PORT: String(PORT), LCD_LIVE: 'poll' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const res = []; const check = (n, ok, x) => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x == null ? '' : '  -> ' + x)); };
const CONTEXT = require(path.join(ROOT, 'src/assets/bay-imagery/bay-context.json')).bays;
const SIZES0 = [[667, 325, 0], [844, 340, 0], [844, 390, 0], [932, 430, 0], [1024, 472, 0], [844, 390, 1], [932, 430, 1]];
// geometry: card inside viewport, header + action row fully visible, no overlap with other visible controls, close >= 44px
function fit() {
  const W = innerWidth, H = innerHeight, o = [], c = document.getElementById('lcdCard'); if (!c) return ['no card'];
  const R = (e) => e.getBoundingClientRect(), r = R(c), inV = (q) => q.left >= -0.5 && q.top >= -0.5 && q.right <= W + 0.5 && q.bottom <= H + 0.5;
  if (!inV(r)) o.push('card outside viewport ' + [r.left, r.top, r.right, r.bottom].map(Math.round));
  for (const b of c.querySelectorAll('.lcdCardHead button, .lcdCardActions button')) { const q = R(b); if (!inV(q) || q.top < r.top - 0.5 || q.bottom > r.bottom + 0.5) o.push('clipped ' + b.textContent.trim()); const hit = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!hit || !b.contains(hit)) o.push('covered ' + (b.textContent.trim() || b.getAttribute('aria-label'))); if (b.offsetHeight < (document.body.classList.contains('lcdMouse') ? 36 : 44)) o.push('short ' + (b.textContent.trim() || 'close') + ' ' + b.offsetHeight); }
  const x = c.querySelector('.lcdClose'); if (x.offsetWidth < 44 || x.offsetHeight < 44) o.push('close < 44');
  for (const e of document.querySelectorAll('#lcdDock, #mbtns, #joy, #mini, #lcdSnd, #hud, #hudRestore')) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') continue; const q = R(e); if (!q.width) continue; if (q.left < r.right - 1 && q.right > r.left + 1 && q.top < r.bottom - 1 && q.bottom > r.top + 1) o.push('overlaps #' + e.id); }
  const body = c.querySelector('.lcdCardBody'); if (getComputedStyle(body).overflowY !== 'auto') o.push('body not scroll container');
  if ((document.scrollingElement.scrollTop || 0) !== 0) o.push('page scrolled');
  return o;
}
const FILTER = process.env.LCD_TEST_SIZES ? process.env.LCD_TEST_SIZES.split(',').map((s) => s.trim()).filter(Boolean) : null;
const SIZES = process.env.ONLY_DESK ? [] : FILTER ? SIZES0.filter(([w, h, standalone]) => FILTER.includes(`${w}x${h}${standalone ? '-standalone' : ''}`)) : SIZES0;
const CASES = SIZES.concat(process.env.LCD_SKIP_DESK === '1' ? [] : [[1440, 900, 'desk']]);
(async () => {
  let srv, browser;
  try {
    srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'ignore', 'inherit'] });
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/me'); break; } catch { await sleep(300); } }
    spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'boss', '--password-stdin'], { env, input: 'owner pass phrase 123\n' });
    const so = await fetch(BASE + '/api/bay-context/G1-W-B07-ALL'); check('bay guide API is 401 signed out', so.status === 401, so.status);
    const pub = await fetch(BASE + '/assets/bay-imagery/bay-prompts.json'); check('internal prompt source is not served (401/404)', pub.status === 401 || pub.status === 404, pub.status);
    const photo = path.join(data, 'p.jpg'); await sharp({ create: { width: 900, height: 1300, channels: 3, background: '#a33' } }).jpeg().toFile(photo);
    browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    for (const [w, h, standalone] of CASES) {
      const desk = standalone === 'desk', tag = desk ? 'desk-1440x900' : `${w}x${h}${standalone ? '-standalone' : ''}`;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !desk, isMobile: !desk, deviceScaleFactor: desk ? 1 : 2,
        userAgent: desk ? undefined : 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
      await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
      const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
      let optionalModelReqs = 0;
      page.on('request', (r) => { if (/\/assets\/models\/.*\.glb(?:\?|$)/i.test(r.url())) optionalModelReqs++; });
      await page.route('**/assets/models/**/*.glb', (r) => r.abort('failed'));
      if (standalone === 1) await page.addInitScript(() => { const mm = matchMedia.bind(window); window.matchMedia = (q) => /display-mode:\s*standalone/.test(q) ? { matches: true, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : mm(q); Object.defineProperty(navigator, 'standalone', { get: () => true }); });
      let guideReqs = 0; page.on('request', (r) => { if (/\/api\/bay-context\//.test(r.url())) guideReqs++; });
      await page.goto(BASE + '/'); await page.waitForSelector('#lcdGate input[name=username]');
      await page.fill('#lcdGate input[name=username]', 'boss'); await page.fill('#lcdGate input[name=password]', 'owner pass phrase 123'); await page.click('#lcdGate button[type=submit]');
      await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY && window.LCD_SHARED_UI, null, { timeout: 180000 });
      await page.waitForFunction(() => window.BAY_IMAGERY && BAY_IMAGERY.presets && BAY_IMAGERY.presets().length === 8, null, { timeout: 30000 });
      check(`${tag}: packaged images are presets, while G1 West uses the generic system placeholder`, await page.evaluate(() => BAY_IMAGERY.customKind('G1-W-B01-ALL') === 'placeholder' && BAY_IMAGERY.customKind('G1-W-B07-ALL') === 'placeholder'));
      check(`${tag}: all eight packaged bay image mappings remain selectable`, await page.evaluate(() => BAY_IMAGERY.presets().length === 8));
      await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 180000 });
      check(`${tag}: store is ready before entry without requesting optional GLBs`, await page.evaluate(() => STORE3D.ready() && !document.getElementById('go').disabled) && optionalModelReqs === 0, optionalModelReqs);
      check(`${tag}: desktop defaults to Advanced and mobile defaults to High`, await page.evaluate(() => STORE3D.quality().quality === (document.body.classList.contains('mobile') ? 'high' : 'advanced')));
      await page.evaluate(() => { const g = document.getElementById('go'); if (g) g.click(); }); await sleep(1500);
      await page.evaluate(() => { const i = BAY_IMAGERY.info('G1-W-B07-ALL'); STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); }); await sleep(1200);
      const isMobile = await page.evaluate(() => document.body.classList.contains('mobile'));
      check(`${tag}: optional GLBs load only after entering a nearby desktop area`, isMobile ? optionalModelReqs === 0 : optionalModelReqs > 0, optionalModelReqs);
      check(`${tag}: guide is not fetched at startup`, guideReqs === 0, guideReqs);
      const BAY = 'G1-W-B07-ALL';
      await page.evaluate((id) => { if (document.exitPointerLock) document.exitPointerLock(); LCD_SHARED_UI.openCard(id); }, BAY);
      await page.waitForSelector('#lcdCard .lcdCtxSummary', { timeout: 15000 });
      check(`${tag}: guide starts collapsed and prompt controls are absent`, await page.evaluate(() => {
        const c = document.getElementById('lcdCard');
        return !c.querySelector('.lcdCtx').open && !/image prompt/i.test(c.textContent) && !c.querySelector('textarea');
      }));
      let f = await page.evaluate(fit); check(`${tag}: card fits, actions visible, no overlaps`, f.length === 0, f.join('; '));
      await page.screenshot({ path: path.join(SHOTS, `${tag}-1-card.png`) });
      await page.click('#lcdCard .lcdCtxSummary');
      await page.waitForFunction(() => document.querySelector('#lcdCard .lcdCtx .lcdShort'));
      check(`${tag}: opening guide loads only selected bay details`, await page.evaluate((P) => {
        const c = document.getElementById('lcdCard');
        return c.querySelector('.lcdCtx').open && c.querySelector('.lcdShort').textContent === P.shortDescription && c.querySelector('.lcdLoc').textContent === P.location && !!c.querySelector('.lcdLongGuide') && !c.querySelector('.lcdLongGuide').open;
      }, CONTEXT[BAY]) && guideReqs === 1, guideReqs);
      f = await page.evaluate(fit); check(`${tag}: expanded guide fits and stays scrollable`, f.length === 0, f.join('; '));
      const sc = await page.evaluate(() => { const b = document.querySelector('#lcdCard .lcdCardBody'); const before = b.scrollTop; b.scrollTop = 99999; return { s: b.scrollHeight > b.clientHeight ? b.scrollTop > before : true, page: document.scrollingElement.scrollTop }; });
      check(`${tag}: only card body scrolls`, sc.s && sc.page === 0, JSON.stringify(sc));
      await page.screenshot({ path: path.join(SHOTS, `${tag}-2-guide.png`) });
      await page.evaluate(() => { document.querySelector('#lcdCard .lcdCardBody').scrollTop = 0; });
      if (!desk) {
        await page.click('#lcdCard .lcdActMore'); await sleep(250);
        check(`${tag}: More opens grouped bay actions`, await page.evaluate(() => !!document.querySelector('#lcdPanel .lcdMenuSection') && /Photos/.test(document.querySelector('#lcdPanel').textContent) && /Bay/.test(document.querySelector('#lcdPanel').textContent)));
        await page.click('#lcdPanel button[aria-label=Close]'); await sleep(200);
      }
      // menu over card, then back
      await page.click('#lcdDock .lcdDockMenu'); await sleep(300);
      check(`${tag}: menu opens (card steps aside)`, await page.evaluate(() => { const c = document.getElementById('lcdCard'); return !!document.getElementById('lcdPanel') && (!c || getComputedStyle(c).visibility === 'hidden'); }));
      await page.screenshot({ path: path.join(SHOTS, `${tag}-4-menu.png`) });
      await page.click('#lcdPanel button[aria-label=Close]'); await sleep(300);
      if (!(await page.$('#lcdCard'))) { await page.evaluate((id) => LCD_SHARED_UI.openCard(id), BAY); await sleep(500); }
      f = await page.evaluate(fit); check(`${tag}: card intact after menu closes`, f.length === 0, f.join('; '));
      // editor from Library, then back to the card
      const chooser = page.waitForEvent('filechooser');
      if (!desk) { await page.click('#lcdCard .lcdActMore'); await page.click('#lcdPanel .lcdItem:has-text("Choose from library")'); }
      else await page.click('#lcdCard .lcdActLib');
      const [fc] = await Promise.all([chooser]); await fc.setFiles(photo);
      await page.waitForSelector('#lcdEditor', { timeout: 10000 }); await sleep(700);
      const ed = await page.evaluate(() => { const W = innerWidth, H = innerHeight, o = []; for (const b of document.querySelectorAll('#lcdEditor button')) { const r = b.getBoundingClientRect(); if (!r.width) continue; let sc = false; for (let a = b.parentElement; a; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY)) { sc = true; break; } if (!sc && (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)) o.push(b.textContent.trim()); } return o; });
      check(`${tag}: photo editor buttons on screen`, ed.length === 0, ed.join(','));
      await page.screenshot({ path: path.join(SHOTS, `${tag}-5-editor.png`) });
      await page.keyboard.press('Escape'); await sleep(500);
      if (!(await page.$('#lcdCard'))) await page.evaluate((id) => LCD_SHARED_UI.openCard(id), BAY); await sleep(600);
      f = await page.evaluate(fit); check(`${tag}: card fits after editor closes`, f.length === 0, f.join('; '));
      // A fallback (Draft) bay keeps the useful merchandise note without exposing prompt-generation controls.
      const FALLBACK = 'Back_wall--B01-ALL';
      await page.evaluate((id) => LCD_SHARED_UI.openCard(id), FALLBACK); await page.waitForSelector('#lcdCard .lcdCtxSummary');
      await page.click('#lcdCard .lcdCtxSummary'); await page.waitForFunction(() => document.querySelector('#lcdCard .lcdBadge'));
      check(`${tag}: Draft badge on fallback bay`, await page.evaluate(() => /Draft/.test(document.querySelector('#lcdCard .lcdBadge').textContent)));
      f = await page.evaluate(fit); check(`${tag}: fallback bay card fits`, f.length === 0, f.join('; '));
      await page.screenshot({ path: path.join(SHOTS, `${tag}-6-draft.png`) });
      const neighbor = 'G1-W-B06-ALL';

      await page.evaluate(async ({ id, neighbor, jpg }) => {
        const raw = atob(jpg), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        const file = new Blob([bytes], { type: 'image/jpeg' }), me = await fetch('/api/me').then((r) => r.json());
        for (const bayId of [id, neighbor]) {
          const versions = await fetch('/api/bays/' + encodeURIComponent(bayId) + '/versions').then((r) => r.json());
          const response = await fetch('/api/bays/' + encodeURIComponent(bayId) + '/versions', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'image/jpeg', 'X-LCD-CSRF': me.csrf, 'X-LCD-Base-Rev': String(versions.rev || 0), 'X-LCD-Meta': btoa(JSON.stringify({ note: 'bay-card-test' })) }, body: file });
          if (!response.ok) throw new Error('Shared bay test upload failed (' + bayId + ', HTTP ' + response.status + ').');
        }
        await LCD_SHARED_UI.refresh(); LCD_SHARED_UI.openCard(id);
      }, { id: BAY, neighbor, jpg: fs.readFileSync(photo).toString('base64') });
      await page.waitForFunction((ids) => { const s = LCD_SHARED_UI.state; return !!s.current[ids[0]] && !!s.current[ids[1]]; }, [BAY, neighbor]);
      await page.evaluate(() => document.querySelector('#lcdDock .lcdDockMenu').click());
      await page.waitForSelector('#lcdPanel[aria-label="Menu"]');
      await page.locator('#lcdPanel .lcdItem').filter({ hasText: 'Photo age' }).click();
      await page.waitForFunction(() => document.querySelectorAll('#lcdPanel .lcdPhotoAgeRow').length === 2, null, { timeout: 30000 });
      const photoAgeRows = await page.evaluate(() => Array.from(document.querySelectorAll('#lcdPanel .lcdPhotoAgeRow')).map((row) => ({ id: row.dataset.bayId, at: Number(row.dataset.uploadedAt), text: row.textContent })));
      const photoAgeSummary = await page.locator('#lcdPanel .lcdPhotoAgeSummary').textContent();
      check(`${tag}: Photo age lists each active upload with uploader and date, oldest first`, photoAgeRows.length === 2 && photoAgeRows.every((row) => [BAY, neighbor].includes(row.id) && Number.isFinite(row.at) && /uploaded/i.test(row.text) && /by boss/i.test(row.text)) && photoAgeRows[0].at <= photoAgeRows[1].at, JSON.stringify(photoAgeRows));
      check(`${tag}: Photo age accounts for unphotographed bays without assigning them an age`, /2 current photos/.test(photoAgeSummary) && /bays without a shared photo/.test(photoAgeSummary));
      await page.locator('#lcdPanel .lcdIconBtn[aria-label="Close"]').click();
      await page.evaluate((id) => LCD_SHARED_UI.openCard(id), BAY);
      await page.waitForSelector('#lcdCard');
      await page.evaluate(() => { document.querySelector('#lcdCard .lcdCardBody').scrollTop = 0; });
      const restoreSelector = desk ? '#lcdCard .lcdPlaceholderBtn' : '#lcdPanel .lcdItem:has-text("Restore original placeholder")';
      if (!desk) await page.click('#lcdCard .lcdActMore');
      await page.waitForSelector(restoreSelector);
      check(`${tag}: restore action is available for a customized bay`, await page.locator(restoreSelector).isVisible());
      check(`${tag}: restore action has a comfortable touch target`, await page.locator(restoreSelector).evaluate((b) => b.getBoundingClientRect().height >= 44));
      const restoreDialog = page.waitForEvent('dialog', { timeout: 10000 }); const restoreClick = page.click(restoreSelector); const confirmRestore = await restoreDialog;
      const restoreMessage = typeof confirmRestore.message === 'function' ? confirmRestore.message() : confirmRestore.message;
      check(`${tag}: restore asks before replacing the custom image`, /original placeholder.*G1-W-B07-ALL/i.test(restoreMessage), restoreMessage); await confirmRestore.accept(); await restoreClick;
      await page.waitForFunction((ids) => { const s = LCD_SHARED_UI.state; return !s.current[ids[0]] && !!s.current[ids[1]]; }, [BAY, neighbor]);
      check(`${tag}: restore clears only the selected bay`, await page.evaluate((ids) => !LCD_SHARED_UI.state.current[ids[0]] && !!LCD_SHARED_UI.state.current[ids[1]], [BAY, neighbor]));
      await page.reload(); await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY && window.LCD_SHARED_UI, null, { timeout: 180000 });
      await page.waitForFunction((ids) => !LCD_SHARED_UI.state.current[ids[0]] && !!LCD_SHARED_UI.state.current[ids[1]], [BAY, neighbor], { timeout: 30000 });
      await page.evaluate((id) => LCD_SHARED_UI.openCard(id), BAY); await page.waitForSelector('#lcdCard');
      check(`${tag}: restored placeholder persists after refresh`, await page.evaluate((id) => BAY_IMAGERY.customKind(id) === 'placeholder' && (document.body.classList.contains('lcdMouse') ? document.querySelector('#lcdCard .lcdPlaceholderBtn').disabled : !document.querySelector('#lcdCard .lcdPlaceholderBtn')), BAY));
      check(`${tag}: neighboring shared image persists after refresh`, await page.evaluate((id) => !!LCD_SHARED_UI.state.current[id] && BAY_IMAGERY.customKind(id) === 'shared', neighbor));
      if (!desk) { await page.click('#lcdCard .lcdActMore'); await page.click('#lcdPanel .lcdItem:has-text("Photo history")'); }
      else await page.evaluate(() => { const h = [...document.querySelectorAll('#lcdCard .lcdCardActions button')].find((b) => /History/.test(b.textContent)); h.click(); });
      await page.waitForFunction(() => document.querySelectorAll('#lcdCard .lcdPreset [data-preset-id]').length === 8, null, { timeout: 30000 });
      check(`${tag}: every shared bay History offers Restore Original Placeholder and all eight presets`, await page.evaluate(() => /Restore Original Placeholder/.test(document.querySelector('#lcdCard .lcdHist').textContent) && document.querySelectorAll('#lcdCard .lcdPreset [data-preset-id]').length === 8));
      const presetDialog = page.waitForEvent('dialog', { timeout: 10000 });
      const presetClick = page.click('#lcdCard [data-preset-id="G1-W-B05-ALL"]');
      const confirmPreset = await presetDialog; await confirmPreset.accept(); await presetClick;
      await page.waitForFunction((id) => LCD_SHARED_UI.state.current[id] && /Packaged preset/.test(LCD_SHARED_UI.state.current[id].note || ''), BAY, { timeout: 30000 });
      const presetVersionCount = await page.evaluate(async (id) => (await fetch('/api/bays/' + encodeURIComponent(id) + '/versions').then((r) => r.json())).versions.length, BAY);
      check(`${tag}: selecting a packaged preset creates an explicit shared image revision`, presetVersionCount >= 2 && await page.evaluate((id) => BAY_IMAGERY.customKind(id) === 'shared', BAY));
      if (!desk) { await page.click('#lcdCard .lcdActMore'); }
      const restorePresetDialog = page.waitForEvent('dialog', { timeout: 10000 });
      const restorePresetClick = page.click(desk ? '#lcdCard .lcdPlaceholderBtn' : '#lcdPanel .lcdItem:has-text("Restore original placeholder")');
      const confirmPresetRestore = await restorePresetDialog; await confirmPresetRestore.accept(); await restorePresetClick;
      await page.waitForFunction((id) => !LCD_SHARED_UI.state.current[id] && BAY_IMAGERY.customKind(id) === 'placeholder', BAY, { timeout: 30000 });
      check(`${tag}: restoring after preset selection preserves every revision`, await page.evaluate(async ({ id, count }) => (await fetch('/api/bays/' + encodeURIComponent(id) + '/versions').then((r) => r.json())).versions.length === count, { id: BAY, count: presetVersionCount }));
      await page.reload(); await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY && window.LCD_SHARED_UI, null, { timeout: 180000 });
      await page.waitForFunction((id) => !LCD_SHARED_UI.state.current[id] && BAY_IMAGERY.customKind(id) === 'placeholder', BAY, { timeout: 30000 });
      await page.evaluate(() => document.querySelector('#lcdDock .lcdDockMenu').click());
      await page.waitForSelector('#lcdPanel[aria-label="Menu"]');
      await page.evaluate(() => [...document.querySelectorAll('#lcdPanel button')].find((b) => /Change history/.test(b.textContent)).click());
      await page.waitForFunction(() => document.querySelectorAll('#lcdPanel .lcdAuditActions .lcdDanger').length > 0, null, { timeout: 30000 });
      check(`${tag}: global Change history also offers Restore Original Placeholder`, await page.evaluate(() => [...document.querySelectorAll('#lcdPanel .lcdAuditActions .lcdDanger')].every((b) => /Restore Original Placeholder/.test(b.textContent))));
      check(`${tag}: guide requests are limited to bays the user opened`, guideReqs === 2, guideReqs);
      check(`${tag}: no page errors`, errs.length === 0, errs.join(' | ').slice(0, 200));
      await ctx.close();
    }
  } catch (e) { check('crash', false, e.stack); }
  finally { if (browser) await browser.close(); if (srv) srv.kill(); fs.rmSync(data, { recursive: true, force: true }); }
  console.log(`${res.filter(Boolean).length}/${res.length} passed  shots: ${SHOTS}`); process.exit(res.every(Boolean) ? 0 : 1);
})();
