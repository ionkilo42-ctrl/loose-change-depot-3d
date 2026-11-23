#!/usr/bin/env node
'use strict';
// Touch-tap regression test. Temp data dir, local server only.
// Run: NODE_PATH=~/lcd-pw/node_modules node server/test/tap-test.js [chromium|webkit]
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { isolatedLocalEnv } = require('./test-env');
const pw = require('playwright-core');
const ENGINE = process.argv[2] || 'chromium', ROOT = path.resolve(__dirname, '..', '..'), PORT = 4197, BASE = `http://127.0.0.1:${PORT}`;
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-tap-'));
const env = isolatedLocalEnv(data, { LCD_PORT: String(PORT), LCD_LIVE: 'poll' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const res = []; const check = (n, ok, x) => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + `[${ENGINE}] ` + n + (ok || x == null ? '' : '  -> ' + x)); };
(async () => {
  let srv, browser;
  try {
    srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'ignore', 'inherit'] });
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/me'); break; } catch { await sleep(300); } }
    spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'boss', '--password-stdin'], { env, input: 'owner pass phrase 123\n' });
    const sizes = [[844, 390], [667, 325], [932, 430]];
    browser = ENGINE === 'webkit' ? await pw.webkit.launch() : await pw.chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: ENGINE !== 'webkit' ? true : undefined, deviceScaleFactor: 2,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(BASE + '/'); await page.waitForSelector('#lcdGate input[name=username]');
    await page.fill('#lcdGate input[name=username]', 'boss'); await page.fill('#lcdGate input[name=password]', 'owner pass phrase 123');
    await page.click('#lcdGate button[type=submit]');
    await page.waitForFunction(() => window.STORE3D && window.LCD_SHARED_UI, null, { timeout: 180000 });
    await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 180000 });
    await page.evaluate(() => document.getElementById('go').click()); await sleep(1500);
    await page.evaluate(() => { const i = BAY_IMAGERY.info('G1-W-B07-ALL'); STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0);
      window.__n = {}; const bump = (k) => { window.__n[k] = (window.__n[k] || 0) + 1; };
      document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) bump('click:' + (b.id || b.className.split(' ').find((c) => /^lcdDock|lcdIconBtn|lcdItem/.test(c)) || b.textContent.trim())); });
      for (const id of ['mRun', 'mJump', 'mCrouch', 'mZoom', 'mFly', 'lcdSnd']) { const b = document.getElementById(id); if (b) b.addEventListener('pointerdown', () => bump('down:' + id)); } });
    await sleep(800);
    check('mobile Fly control is hidden by default', await page.evaluate(() => { const b = document.getElementById('mFly'); return !!b && getComputedStyle(b).display === 'none'; }));
    check('generic mobile Use control is removed', await page.evaluate(() => !document.getElementById('mUse')));
    const cdp = ENGINE === 'chromium' ? await ctx.newCDPSession(page) : null;
    const center = (sel) => page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, sel);
    const touch = async (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id, radiusX: 6, radiusY: 6, force: 1 })) });
    async function tap(sel, ms = 50, held = []) {
      const c = await center(sel); if (!c) throw new Error('no ' + sel);
      if (!cdp) { await page.touchscreen.tap(c[0], c[1]); return; }
      await touch('touchStart', [...held, [c[0], c[1], 7]]); await sleep(ms); await touch('touchEnd', held.length ? [[c[0], c[1], 7]] : []); }
    const n = () => page.evaluate(() => ({ ...window.__n }));
    // 1) hit tests at landscape sizes
    for (const [w, h] of sizes) {
      await page.setViewportSize({ width: w, height: h }); await sleep(700);
      const bad = await page.evaluate(() => { const o = []; for (const b of document.querySelectorAll('#lcdDock button,#mbtns button,#lcdSnd')) { const r = b.getBoundingClientRect(); if (!r.width || getComputedStyle(b).visibility === 'hidden' || getComputedStyle(b).display === 'none') continue; const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!t || !(b === t || b.contains(t))) o.push((b.id || b.className) + '->' + (t && (t.id || t.className))); } return o; });
      check(`hit-test every control ${w}x${h}`, bad.length === 0, bad.join(', '));
    }
    await page.setViewportSize({ width: 844, height: 390 }); await sleep(700);
    // 2) quick 50 ms taps on dock + store buttons
    let a = await n(); await tap('#lcdDock .lcdDockMenu'); await sleep(400);
    check('50ms tap opens Menu', await page.$('#lcdPanel') !== null); let b = await n();
    check('Menu activated exactly once', (b['click:lcdDockMenu'] || 0) - (a['click:lcdDockMenu'] || 0) === 1, JSON.stringify(b));
    await tap('#lcdScrim', 50); await sleep(400); check('tap on scrim closes menu', await page.$('#lcdPanel') === null);
    let opened = 0; for (let i = 0; i < 20; i++) { await tap('#lcdDock .lcdDockMenu', 40 + (i % 4) * 20); await sleep(250); if (await page.$('#lcdPanel')) opened++; await tap('#lcdPanel button[aria-label=Close]', 50); await sleep(250); }
    check('menu open/close x20', opened === 20 && (await page.$('#lcdPanel')) === null, opened);
    await page.evaluate(() => document.body.classList.add('lcdMore')); await sleep(300);
    a = await n(); for (let i = 0; i < 20; i++) { await tap('#mJump', 50); await sleep(60); } b = await n();
    check('20 rapid Jump taps = 20 activations', (b['down:mJump'] || 0) - (a['down:mJump'] || 0) === 20, (b['down:mJump'] || 0) - (a['down:mJump'] || 0));
    await tap('#c', 50); await sleep(500);
    check('50ms touch tap selects the centered bay and opens its card', !!(await page.$('#lcdCard')));
    await tap('#lcdCard button[aria-label=Close]', 50); await sleep(300); check('card close quick tap', !(await page.$('#lcdCard')));
    a = await n(); await tap('#lcdSnd', 50); await sleep(200); b = await n(); check('sound icon quick tap', (b['down:lcdSnd'] || 0) - (a['down:lcdSnd'] || 0) === 1);
    if (cdp) {
      // 3) taps while the joystick is held (second finger)
      const j = await center('#joy'); await touch('touchStart', [[j[0], j[1] - 30, 1]]); await sleep(150);
      check('joystick held moves', await page.evaluate(() => !!mobileInputState().joy));
      await page.evaluate(() => { window.__log = []; for (const t of ['touchstart', 'touchend', 'touchcancel', 'pointerdown', 'pointerup', 'pointercancel', 'click']) window.addEventListener(t, (e) => __log.push(t + ':' + (e.target.id || e.target.className || e.target.tagName) + (e.changedTouches ? ':' + [...e.changedTouches].map((x) => x.identifier).join('/') : '') + (e.pointerId != null ? ':p' + e.pointerId : '')), true); });
      a = await n(); await tap('#lcdDock .lcdDockMenu', 60, [[j[0], j[1] - 30, 1]]); await sleep(400); if (process.env.DBG) console.log(await page.evaluate(() => __log.join(' ')));
      check('Menu tap while joystick held opens menu', !!(await page.$('#lcdPanel')));
      check('opening menu releases the stick', await page.evaluate(() => !mobileInputState().joy && mobileInputState().joyId === null));
      await touch('touchEnd', [[j[0], j[1] - 30, 1]]); await sleep(200); if (await page.$('#lcdPanel')) { await tap('#lcdPanel button[aria-label=Close]', 50); await sleep(300); }
      await touch('touchStart', [[j[0], j[1] - 30, 1]]); await sleep(100); a = await n();
      for (let i = 0; i < 5; i++) { await tap('#mJump', 50, [[j[0], j[1] - 30, 1]]); await sleep(80); }
      await tap('#c', 50, [[j[0], j[1] - 30, 1]]); await sleep(300); b = await n();
      check('Jump x5 + select bay during joystick hold', (b['down:mJump'] || 0) - (a['down:mJump'] || 0) === 5 && !!(await page.$('#lcdCard')), JSON.stringify(b));
      check('joystick still active after other finger taps', await page.evaluate(() => !!mobileInputState().joy));
      await touch('touchEnd', [[j[0], j[1] - 30, 1]]); await sleep(100); check('joystick releases on lift', await page.evaluate(() => !mobileInputState().joy));
      await touch('touchStart', [[j[0], j[1] - 30, 1]]); await sleep(60); await touch('touchCancel', []); await sleep(60);
      check('joystick releases on touchcancel', await page.evaluate(() => !mobileInputState().joy));
      if (await page.$('#lcdCard')) { await tap('#lcdCard button[aria-label=Close]'); await sleep(300); }
      // look pad must not steal a tap that starts on a button; look drag still works
      const lp = await page.evaluate(() => { const r = document.getElementById('lookpad').getBoundingClientRect(); for (let fy = 0.5; fy < 0.95; fy += 0.05) for (let fx = 0.2; fx < 0.8; fx += 0.1) { const x = r.left + r.width * fx, y = r.top + r.height * fy; if (document.elementFromPoint(x, y) && document.elementFromPoint(x, y).id === 'lookpad') return [x, y]; } return [r.left + 10, r.bottom - 10]; });
      await touch('touchStart', [[lp[0], lp[1], 3]]); await touch('touchMove', [[lp[0] + 60, lp[1], 3]]); await sleep(50);
      check('look drag tracks pointer', await page.evaluate(() => mobileInputState().lookId !== null)); await touch('touchEnd', [[lp[0] + 60, lp[1], 3]]); await sleep(50);
      check('look releases', await page.evaluate(() => mobileInputState().lookId === null));
      if (await page.$('#lcdCard')) { await tap('#lcdCard button[aria-label=Close]'); await sleep(200); }
      // Run: toggle on quick tap, still toggles back
      a = await n(); await tap('#mRun', 50); await sleep(100); await tap('#mRun', 50); b = await n();
      check('Run taps x2 (toggle on/off)', (b['down:mRun'] || 0) - (a['down:mRun'] || 0) === 2 && !(await page.evaluate(() => document.getElementById('mRun').classList.contains('on'))));
      // a tap that slides off the button does not fire
      a = await n(); const m = await center('#lcdDock .lcdDockMenu'); await touch('touchStart', [[m[0], m[1], 9]]); await touch('touchMove', [[m[0] - 200, m[1] + 100, 9]]); await touch('touchEnd', [[m[0] - 200, m[1] + 100, 9]]); await sleep(300); b = await n();
      check('slide-off does not activate', !(await page.$('#lcdPanel')) && (b['click:lcdDockMenu'] || 0) === (a['click:lcdDockMenu'] || 0));
    }
    check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
    // 4) desktop mouse clicks still work
    const dctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }); const dp = await dctx.newPage();
    await dp.goto(BASE + '/'); await dp.waitForSelector('#lcdGate input[name=username]'); await dp.fill('#lcdGate input[name=username]', 'boss'); await dp.fill('#lcdGate input[name=password]', 'owner pass phrase 123'); await dp.click('#lcdGate button[type=submit]');
    await dp.waitForFunction(() => window.STORE3D && window.LCD_SHARED_UI && document.querySelector('#lcdDock .lcdDockMenu'), null, { timeout: 180000 });
    await dp.click('#lcdDock .lcdDockMenu'); await sleep(300); check('desktop mouse: Menu opens', !!(await dp.$('#lcdPanel')));
    await dp.click('#lcdPanel button[aria-label=Close]'); await sleep(300); check('desktop mouse: Close works', !(await dp.$('#lcdPanel')));
    await dctx.close();
  } catch (e) { check('crashed: ' + e.stack.split('\n').slice(0, 3).join(' '), false); }
  finally { if (browser) await browser.close(); if (srv) srv.kill(); fs.rmSync(data, { recursive: true, force: true }); const f = res.filter((x) => !x).length; console.log(`\n[${ENGINE}] ${res.length - f}/${res.length} passed`); process.exit(f ? 1 : 0); }
})();
