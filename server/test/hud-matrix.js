'use strict';
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { isolatedLocalEnv } = require('./test-env');
const { chromium } = require('playwright-core');
const ROOT = process.env.LCD_ROOT || path.resolve(__dirname, '..', '..'), PORT = 4199, BASE = `http://127.0.0.1:${PORT}`;
const SHOTS = process.argv[2]; fs.mkdirSync(SHOTS, { recursive: true });
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-hudm-'));
const env = isolatedLocalEnv(data, { LCD_PORT: String(PORT), LCD_LIVE: 'poll' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const VP = [
  ['phone-667x325', 667, 325, 1], ['phone-844x340', 844, 340, 1], ['phone-844x390', 844, 390, 1], ['phone-932x430', 932, 430, 1], ['phone-1024x472', 1024, 472, 1],
  ['phone-portrait-390x844', 390, 844, 1], ['ipad-1024x768', 1024, 768, 1], ['ipad-1180x820', 1180, 820, 1], ['ipad-portrait-768x1024', 768, 1024, 1],
  ['desk-1024x600', 1024, 600, 0], ['desk-1024x665', 1024, 665, 0], ['desk-1280x720', 1280, 720, 0], ['desk-1366x768', 1366, 768, 0], ['desk-1440x900', 1440, 900, 0], ['desk-1920x1080', 1920, 1080, 0], ['desk-2560x1440', 2560, 1440, 0]];
const MODAL = ['lcdPanel', 'lcdEditor', 'lcdScrim', 'mobileRotateGate', 'lcdPreview'];
async function measure(page) {/*pr0 defined in page*/
  return page.evaluate((MODAL) => {
    const W = innerWidth, H = innerHeight, out = [];
    const pr0 = (root) => { const o = []; for (const b of root.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.width < 2) continue; let sc = false; for (let a = b.parentElement; a && a !== document.body; a = a.parentElement) { const s2 = getComputedStyle(a); if (/auto|scroll/.test(s2.overflowY) && a.scrollHeight > a.clientHeight + 1) { sc = true; break; } } if (!sc && (r.top < -1 || r.left < -1 || r.bottom > H + 1 || r.right > W + 1)) o.push('editor clipped "' + b.textContent.trim().slice(0, 20) + '"'); } return o; }; const vis = (e) => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? r : null; };
    const items = [];
    for (const e of document.body.children) { if (/^(CANVAS|SCRIPT|STYLE)$/.test(e.tagName) || e.id === 'c' || e.id === 'xh' || e.id === 'plan' || e.id === 'start') continue; const r = vis(e); if (!r) continue; const s = getComputedStyle(e); if (s.position !== 'fixed' && s.position !== 'absolute') continue; items.push({ id: e.id || e.className || e.tagName, r: { x: r.left, y: r.top, w: r.width, h: r.height }, el: e }); }
    const gate = items.find((i) => i.id === 'mobileRotateGate'); if (gate) return { items: items.map((i) => i.id), pr: [] }; const edm = document.getElementById('lcdEditor'); if (edm) { const r = edm.getBoundingClientRect(); return { items: ['lcdEditor@' + [r.left, r.top, r.width, r.height].map(Math.round)], pr: pr0(edm) }; } const modal = items.find((i) => MODAL.includes(i.id) && i.id !== 'lcdScrim');
    const pr = [];
    // off-screen / clipping: every visible control inside the viewport
    for (const i of items) { if (i.id === 'lcdScrim' || i.id === 'mobileRotateGate') continue; const r = i.r; if (r.x < -1 || r.y < -1 || r.x + r.w > W + 1 || r.y + r.h > H + 1) pr.push('offscreen ' + i.id); }
    // interactive descendants of the modal/dock clipped by viewport
    for (const sel of ['#lcdPanel button', '#lcdEditor button', '#lcdCard button', '#lcdDock button', '#opts button', '#lcdPreview button']) for (const b of document.querySelectorAll(sel)) { const r = vis(b); if (!r) continue; let sc = false; for (let a = b.parentElement; a && a !== document.body; a = a.parentElement) { const s2 = getComputedStyle(a); if (/auto|scroll/.test(s2.overflowY) && a.scrollHeight > a.clientHeight + 1) { const q = a.getBoundingClientRect(); sc = q.top >= -1 && q.bottom <= H + 1; break; } } if (!sc && (r.top < -1 || r.left < -1 || r.bottom > H + 1 || r.right > W + 1)) pr.push('clipped ' + sel + ' "' + b.textContent.trim().slice(0, 20) + '"'); let p = b.parentElement; while (p && p !== document.body) { const s = getComputedStyle(p); if (/auto|scroll|hidden/.test(s.overflowY)) { const q = p.getBoundingClientRect(); if (s.overflowY === 'hidden' && (r.bottom > q.bottom + 1 || r.top < q.top - 1)) pr.push('hidden-clip "' + b.textContent.trim().slice(0, 20) + '"'); break; } p = p.parentElement; } }
    if (!modal) { for (const i of items) { if (i.id === 'lookpad' || i.id === 'lcdToast' || i.id === 'look' || getComputedStyle(i.el).pointerEvents === 'none') continue; const r = i.el.getBoundingClientRect(); const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (h && !i.el.contains(h) && !h.contains(i.el)) pr.push('covered ' + i.id + ' by ' + (h.id || h.className || h.tagName)); } const L = items.filter((i) => i.id !== 'lcdScrim' && i.id !== 'lcdToast' && i.id !== 'lookpad'); for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) { const p = L[a].r, q = L[b].r; const ix = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), iy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y); if (ix > 1 && iy > 1) pr.push('overlap ' + L[a].id + '×' + L[b].id); } }
    else { // while a modal is open nothing behind may take input
      const hit = document.elementFromPoint(W * 0.1, H * 0.5); if (document.body.classList.contains('lcdMouse') && modal.id === 'lcdPanel') { for (const o of items) { if (o === modal || o.id === 'lcdScrim' || o.id === 'lcdToast') continue; const p = modal.r, q = o.r; const ix = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), iy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y); if (ix > 1 && iy > 1) pr.push('overlap ' + modal.id + '×' + o.id); } } else if (modal.id === 'lcdPanel' && !(hit && (hit.id === 'lcdScrim' || hit.closest('#lcdPanel')))) pr.push('touch leaks to ' + (hit && (hit.id || hit.tagName)));
    }
    return { items: items.map((i) => i.id + '@' + [i.r.x, i.r.y, i.r.w, i.r.h].map(Math.round).join(',')), pr };
  }, MODAL);
}
(async () => {
  let srv, browser; const rows = [];
  try {
    srv = spawn('node', [path.join(ROOT, 'server', 'server.js')], { env, stdio: ['ignore', 'ignore', 'inherit'] });
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/me'); break; } catch { await sleep(500); } }
    spawnSync('node', [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'boss', '--password-stdin'], { env, input: 'owner pass phrase 123\n' });
    browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const only = process.env.ONLY ? new RegExp(process.env.ONLY) : null;
    for (const [name, w, h, touch] of VP) {
      if (only && !only.test(name)) continue;
      for (const standalone of touch && h < 520 && w > h ? [0, 1] : [0]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch && w < 1100, deviceScaleFactor: 1, userAgent: touch ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
      const page = await ctx.newPage();
      if (standalone) { await page.addInitScript(() => { const mm = matchMedia.bind(window); window.matchMedia = (q) => /display-mode:\s*standalone/.test(q) ? { matches: true, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : mm(q); Object.defineProperty(navigator, 'standalone', { get: () => true }); document.documentElement.style.setProperty('--sat', '0'); }); }
      await page.goto(BASE + '/', { waitUntil: 'networkidle' }); await page.waitForSelector('#lcdGate input[name=username]');
      await page.fill('#lcdGate input[name=username]', 'boss'); await page.fill('#lcdGate input[name=password]', 'owner pass phrase 123'); await page.click('#lcdGate button[type=submit]');
      await page.waitForFunction(() => window.STORE3D && window.BAY_IMAGERY && window.LCD_SHARED_UI, null, { timeout: 120000 });
      await page.waitForFunction(() => { const g = document.getElementById('go'); return !g || !g.disabled; }, null, { timeout: 120000 }); await page.evaluate(() => { const g = document.getElementById('go'); if (g) g.click(); }); await sleep(1500); await page.evaluate(() => { const st = document.getElementById('start'); if (st && getComputedStyle(st).display !== 'none') { const g = document.getElementById('go'); g && g.click(); } }); await sleep(800); if (await page.evaluate(() => { const st = document.getElementById('start'); return !!st && getComputedStyle(st).display !== 'none' && getComputedStyle(st).visibility !== 'hidden'; })) rows.push({ vp: name, st: 'enter-store', ok: false, pr: ['start screen still showing'] });
      await page.evaluate(() => { const i = BAY_IMAGERY.info('G1-W-B07-ALL') || BAY_IMAGERY.info('G1-W-B01-ALL'); STORE3D.teleport(i.approachX, i.approachY, i.viewYaw, 0); }).catch(() => {});
      if (standalone) await page.addStyleTag({ content: ':root{}' });
      await sleep(1200);
      const tag = name + (standalone ? '-standalone' : '');
      const states = [
        ['default', async () => {}],
        ['details-off', async () => { await page.evaluate(() => { const d = document.getElementById('oDetails'); if (d) d.click(); }); }],
        ['bay-selected', async () => { await page.evaluate(() => { const d = document.getElementById('oDetails'); if (d && /Off/.test(d.textContent)) d.click(); LCD_SHARED_UI.openCard('G1-W-B07-ALL'); }); }],
        ['menu-open', async () => { await page.evaluate(() => { document.querySelectorAll('#lcdCard .lcdX').forEach((b) => b.click()); }); await page.evaluate(() => document.querySelector('#lcdDock .lcdDockMenu').click()); }],
        ['menu-advanced', async () => { await page.evaluate(() => { const b = [...document.querySelectorAll('#lcdPanel button')].find((x) => /Advanced/.test(x.textContent)); if (!b) return 'na'; b.click(); }); }],
        ['menu-accounts', async () => { await page.evaluate(() => { const b = [...document.querySelectorAll('#lcdPanel button')].find((x) => /Back/.test(x.textContent)); if (b) b.click(); }); await sleep(300); await page.evaluate(() => { const b = [...document.querySelectorAll('#lcdPanel button')].find((x) => /Accounts/.test(x.textContent)); if (b) b.click(); }); }],
        ['more-controls', async () => { await page.evaluate(() => { const p = document.getElementById('lcdPanel'); const x = p && p.querySelector('.lcdX'); if (x) x.click(); document.getElementById('lcdScrim') && document.getElementById('lcdScrim').click(); }); await sleep(300); await page.evaluate(() => document.querySelector('#lcdDock .lcdDockMenu').click()); await sleep(300); await page.evaluate(() => { const a = [...document.querySelectorAll('#lcdPanel button')].find((x) => /Advanced/.test(x.textContent)); if (a) a.click(); }); await sleep(300); await page.evaluate(() => { const b = [...document.querySelectorAll('#lcdPanel button')].find((x) => /Views, quality/.test(x.textContent)); if (b) b.click(); }); }],
        ['editor-open', async () => { for (let k = 0; k < 4; k++) { await page.keyboard.press('Escape'); await sleep(150); } await page.evaluate(() => { const s = document.getElementById('lcdScrim'); if (s) s.click(); }); await sleep(300); await page.evaluate(() => { const p = document.getElementById('lcdPanel'); if (p) { const x = p.querySelector('.lcdX'); if (x) x.click(); } const s = document.getElementById('lcdScrim'); if (s) s.click(); const t = document.getElementById('oToggle'); const o = document.getElementById('opts'); if (o && o.classList.contains('expanded') && t) t.click(); document.body.classList.remove('lcdMore'); LCD_SHARED_UI.openCard('G1-W-B07-ALL'); }); await sleep(400); const [fc] = await Promise.all([page.waitForEvent('filechooser', { timeout: 10000 }), page.evaluate(() => (document.querySelector('#lcdCard .lcdActPhoto, #lcdCard .lcdDockCam') || document.querySelector('#lcdDock .lcdDockCam')).click())]); await fc.setFiles(process.env.PHOTO); await page.waitForSelector('#lcdEditor', { timeout: 15000 }); }],
      ];
      for (const [st, fn] of states) {
        if (/portrait/.test(name) && touch && w < 700 && st !== 'default') continue;
        try { await fn(); } catch (e) { rows.push({ vp: tag, st, ok: false, pr: ['state error ' + e.message.slice(0, 80)] }); continue; }
        await sleep(700);
        const m = await measure(page); const f = path.join(SHOTS, `${tag}__${st}.png`); await page.screenshot({ path: f, timeout: 120000 });
        rows.push({ vp: tag, st, ok: m.pr.length === 0, pr: m.pr, items: m.items }); console.log((m.pr.length ? 'FAIL ' : 'PASS ') + tag + ' ' + st + ' ' + m.pr.join('; '));
      }
      await ctx.close(); }
    }
  } catch (e) { console.log('CRASH', e.stack); }
  finally { if (browser) await browser.close(); if (srv) srv.kill(); fs.rmSync(data, { recursive: true, force: true }); fs.writeFileSync(path.join(SHOTS, 'results.json'), JSON.stringify(rows, null, 1)); const f = rows.filter((r) => !r.ok).length; console.log(`\n${rows.length - f}/${rows.length} pass`); }
})();
