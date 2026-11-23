#!/usr/bin/env node
/* Bay photo pipeline end to end (desktop Chrome, local-dev publish path = IndexedDB, same renderer as the shared/published path):
   a portrait 3024x4032 photo -> Replace photo -> editor -> Preview on bay -> Save/Publish -> reload, on several faces (E, W, N/S, cooler door).
   Asserts the rendered photo plane IS the bay face rectangle (same corners, same outward normal, slight offset only from the face gap), the texture
   has the bay's aspect with the whole photo contained (letterbox, no crop, no stretch), the 3D view really re-renders during the preview,
   the preview thumbnail shows the real photo, and Edit / Cancel behave. Also the phone (native camera) path: an uncut 3024x4032 photo.
     node tests/bay_publish_e2e.test.js <out>/static [shotsDir]      (export_vercel.py <out>; needs playwright-core + Google Chrome)
   With LCD_LIVE_URL=https://... it instead runs read-only against that site: every published photo near the checked bays must sit on its face. */
const path = require('path'), cp = require('child_process'), http = require('http'), fs = require('fs'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.LCD_E2E_PORT || 4199), LIVE = process.env.LCD_LIVE_URL || '', URL = LIVE || `http://127.0.0.1:${PORT}`;
let fails = 0; const log = (ok, n, d) => { if (!ok) fails++; console.log((ok ? 'PASS  ' : 'FAIL  ') + n + (!ok && d !== undefined ? '  ' + JSON.stringify(d).slice(0, 900) : '')); };
function waitServer() { return new Promise((res, rej) => { const t0 = Date.now(); (function poll() { http.get(URL + '/', r => { r.resume(); res(); }).on('error', () => { if (Date.now() - t0 > 20000) rej(new Error('server')); else setTimeout(poll, 200); }); })(); }); }
const near = (a, b, e) => a.every((v, i) => Math.abs(v - b[i]) <= (e || 1e-3));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
function planeMatchesFace(pl, tol) { // same rectangle: corners equal, size = bay width x height, normal = the face's outward normal
  if (!pl || !pl.rendered) return { ok: false, why: 'not rendered' };
  const r = pl.rendered, f = pl.faceCorners, n = pl.normal.map(v => v / (len(pl.normal) || 1));
  const w = len(sub(r.corners[1], r.corners[0])), h = len(sub(r.corners[0], r.corners[3]));
  const ok = r.corners.every((c, i) => near(c, f[i], 2e-3)) && Math.abs(w - pl.width) < 1e-2 && Math.abs(h - pl.height) < 1e-2 && dot(r.normal, n) > .999 && Math.abs(r.corners[0][1] - r.corners[1][1]) < 1e-3 && Math.abs(r.corners[0][0] - r.corners[3][0]) < 1e-3 && Math.abs(r.corners[0][2] - r.corners[3][2]) < 1e-3;
  return { ok, w, h, n: r.normal, face: n };
}

(async () => {
  const { chromium } = require('playwright-core');
  const SHOTS = process.argv[3] || path.join(os.tmpdir(), 'lcd-publish-shots'); fs.mkdirSync(SHOTS, { recursive: true });
  const DIR = LIVE ? null : path.resolve(process.argv[2] || path.join(ROOT, 'static'));
  const server = DIR ? cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', DIR], { stdio: 'ignore' }) : null;
  let browser;
  try {
    if (server) await waitServer();
    browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    if (!LIVE) await ctx.addInitScript('window.LCD_LOCAL = true;');
    await ctx.addInitScript('localStorage.setItem("store23073_ftue_done","1");');
    const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    const boot = async () => { await page.goto(URL + '/store.html?tutorial=0'); await page.waitForFunction('window.LCD_SHARED_UI && window.BAY_IMAGERY && window.BAY_IMAGERY.renderedPlane && window.STORE3D', null, { timeout: 120000 }); await page.waitForSelector('#go:not([disabled])', { timeout: 120000 }); await page.click('#go'); await page.waitForTimeout(1200); };
    const plane = id => page.evaluate(id => BAY_IMAGERY.renderedPlane(id), id);
    const waitPlane = (id, pred, ms) => page.waitForFunction(([id, pred]) => { const p = BAY_IMAGERY.renderedPlane(id); return p && !p.loading && p.rendered && (pred === 'preview' ? p.previewing : pred === 'published' ? !p.previewing : true); }, [id, pred], { timeout: ms || 20000 }).then(() => true, () => false);
    const frameHash = async () => require('crypto').createHash('md5').update(await page.screenshot()).digest('hex');
    await boot();

    if (LIVE) { // read-only: published photos already on production must lie on their faces
      const ids = ['G12-E-B01-ALL', 'G12-E-B04-ALL', 'G1-W-B01-ALL', 'G1-W-B08-ALL', 'G10-W-B07-ALL', 'Cooler-R-D10-B01-ALL']; await page.waitForTimeout(1500);
      for (const id of ids) {
        await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw, p.pitch); }, id);
        const okR = await waitPlane(id, null, 25000); await page.waitForTimeout(1200); const pl = await plane(id), m = planeMatchesFace(pl);
        log(okR && m.ok && !pl.rendered.fit.letterbox, `live: published ${id} (${pl && pl.face}) sits exactly on its face, bay-shaped texture, no letterbox needed`, { m, fit: pl && pl.rendered && pl.rendered.fit });
        await page.screenshot({ path: path.join(SHOTS, 'live-' + id + '.png') });
      }
      log(!errors.length, 'no page errors', errors);
      return;
    }

    const photo = path.join(os.tmpdir(), 'lcd-portrait-3024x4032.jpg');
    fs.writeFileSync(photo, Buffer.from(await page.evaluate(async () => { const c = document.createElement('canvas'); c.width = 3024; c.height = 4032; const g = c.getContext('2d');
      g.fillStyle = '#dd2222'; g.fillRect(0, 0, 3024, 2016); g.fillStyle = '#2222dd'; g.fillRect(0, 2016, 3024, 2016); g.fillStyle = '#22aa22'; g.fillRect(0, 0, 3024, 120); g.fillRect(0, 3912, 3024, 120);
      g.fillStyle = '#ffee00'; g.font = 'bold 420px sans-serif'; g.fillText('TOP', 960, 700); return Array.from(new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', .92))).arrayBuffer())); })));
    const bays = await page.evaluate(() => { const all = BAY_IMAGERY.slots(), pick = f => all.find(s => s.whole && !s.overstock && f(s)); return [pick(s => s.id === 'G5-E-B01-ALL'), pick(s => s.id === 'G5-W-B03-ALL'), pick(s => s.face === 'N' || s.face === 'S'), pick(s => /^Cooler/.test(s.id))].filter(Boolean).map(s => s.id); });
    log(bays.length === 4 && bays[0] === 'G5-E-B01-ALL', 'bays under test: E, W, N/S and a cooler door face', bays);

    const thumbCheck = () => page.evaluate(async () => { const im = document.querySelector('#lcdPreview img'); if (!im) return null; await im.decode().catch(() => {}); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const px = (fx, fy) => Array.from(g.getImageData(Math.floor(c.width * fx), Math.floor(c.height * fy), 1, 1).data.slice(0, 3)); return { w: c.width, h: c.height, fit: getComputedStyle(im).objectFit, mid: [px(.12, .3), px(.12, .7)], edgeTop: px(.5, .01), edgeBot: px(.5, .99) }; });
    const isRed = p => p[0] > 170 && p[1] < 90 && p[2] < 90, isBlue = p => p[2] > 170 && p[0] < 90 && p[1] < 90, isGrey = p => Math.abs(p[0] - 217) < 20 && Math.abs(p[1] - 216) < 20 && Math.abs(p[2] - 210) < 20;

    for (const [n, id] of bays.entries()) {
      const tag = id.replace(/-ALL$/, '');
      await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw, p.pitch); LCD_SHARED_UI.openCard(id); }, id); await page.waitForTimeout(700);
      await page.evaluate(() => document.querySelector('.lcdActPhoto').click()); // desktop: "Replace photo" -> file picker
      await page.setInputFiles('input.lcdHiddenInput[aria-hidden="true"]:not([capture])', photo);
      await page.waitForSelector('#lcdEditor', { timeout: 15000 }); await page.waitForTimeout(800);
      if (n === 0) await page.screenshot({ path: path.join(SHOTS, 'after-1-editor-' + tag + '.png') });
      await page.evaluate(() => document.querySelector('#lcdEditor .lcdEdTop .lcdPrimary').click()); // Preview on bay
      const okPv = await waitPlane(id, 'preview'); await page.waitForTimeout(900);
      const h1 = await frameHash(); await page.waitForTimeout(400);
      let pl = await plane(id), m = planeMatchesFace(pl), sz = pl.rendered && pl.rendered.texture;
      log(okPv && m.ok, `${tag}: preview plane = the bay face (${pl.width.toFixed(2)} x ${pl.height.toFixed(2)}, normal ${pl.normal.map(v => +v.toFixed(2))})`, { m, pl });
      log(sz && Math.abs(sz[0] / sz[1] - pl.width / pl.height) < .01, `${tag}: preview texture has the bay's aspect (${sz && sz.join('x')})`, { sz, bay: pl.width / pl.height });
      const th = await thumbCheck(), bayA = pl.width / pl.height, expectBars = 3024 / 4032 > bayA * 1.02;
      log(th && Math.abs(th.w / th.h - bayA) < .01 && th.fit === 'contain' && isRed(th.mid[0]) && isBlue(th.mid[1]) && (expectBars ? isGrey(th.edgeTop) && isGrey(th.edgeBot) : true), `${tag}: thumbnail is the real photo, whole (contain${expectBars ? ', letterboxed top/bottom' : ''}), upright`, th);
      const pose = await page.evaluate(id => BAY_IMAGERY.framePose(id), id);
      log(pose && pose.distance >= 1.8 && pose.distance <= Math.max(1.8, pose.free - 1.2) + 1e-6, `${tag}: preview camera stands ${pose && pose.distance.toFixed(1)} ft out, inside the free aisle (${pose && pose.free.toFixed(1)} ft)`, pose);
      await page.screenshot({ path: path.join(SHOTS, 'after-2-preview-' + tag + '.png') });
      if (n === 0) { // the 3D view keeps rendering while the preview bar is up (it used to freeze on a stale frame)
        await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw + .35, p.pitch); }, id); await page.waitForTimeout(700); const h2 = await frameHash();
        await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw, p.pitch); }, id); await page.waitForTimeout(900);
        log(h1 !== h2, 'the 3D view re-renders during the preview (no frozen frame)');
        // Edit goes back to the editor, Cancel restores the bay
        await page.evaluate(() => [...document.querySelectorAll('#lcdPreview button')].find(b => /Edit/.test(b.textContent)).click()); await page.waitForTimeout(600);
        const ed = await page.evaluate(() => !!document.querySelector('#lcdEditor') && !document.querySelector('#lcdPreview'));
        await page.evaluate(() => document.querySelector('#lcdEditor .lcdEdTop .lcdPrimary').click()); await waitPlane(id, 'preview'); await page.waitForTimeout(500);
        await page.evaluate(() => [...document.querySelectorAll('#lcdPreview button')].find(b => /Cancel/.test(b.textContent)).click()); await page.waitForTimeout(800);
        const after = await plane(id);
        log(ed && !after.previewing && !after.rendered, 'Edit reopens the editor; Cancel ends the preview and restores the bay', { ed, after: after && { previewing: after.previewing, rendered: !!after.rendered } });
        // and once more for real
        await page.evaluate(id => LCD_SHARED_UI.openCard(id), id); await page.waitForTimeout(500); await page.evaluate(() => document.querySelector('.lcdActPhoto').click());
        await page.setInputFiles('input.lcdHiddenInput[aria-hidden="true"]:not([capture])', photo); await page.waitForSelector('#lcdEditor', { timeout: 15000 }); await page.waitForTimeout(600);
        await page.evaluate(() => document.querySelector('#lcdEditor .lcdEdTop .lcdPrimary').click()); await waitPlane(id, 'preview'); await page.waitForTimeout(500);
      }
      await page.evaluate(() => [...document.querySelectorAll('#lcdPreview button')].find(b => /Save|Publish/.test(b.textContent)).click());
      const okPub = await waitPlane(id, 'published'); await page.waitForTimeout(500);
      pl = await plane(id); m = planeMatchesFace(pl);
      log(okPub && m.ok && !pl.previewing, `${tag}: published plane = the bay face`, { m });
    }
    await page.screenshot({ path: path.join(SHOTS, 'after-3-published-' + bays[0].replace(/-ALL$/, '') + '.png') });

    // phone path: the native camera hands over the uncut 3024x4032 photo; the renderer contains it in the bay (letterbox), never stretches it
    const phone = bays[1];
    const ph = await page.evaluate(async ([id, bytes]) => { const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'image/jpeg' })); BAY_IMAGERY.previewStart(id, { url, fit: 'cover', preview: true }); return true; }, [phone, Array.from(fs.readFileSync(photo))]);
    await waitPlane(phone, 'preview'); const pp = await plane(phone), f = pp.rendered && pp.rendered.fit, want = (pp.width / pp.height) / (3024 / 4032);
    log(ph && planeMatchesFace(pp).ok && f && f.letterbox && Math.abs(f.texture[0] / f.texture[1] - pp.width / pp.height) < .01 && Math.abs(f.content[2] - Math.min(1, 1 / want)) < .01 && Math.abs(f.content[3] - Math.min(1, want)) < .01 && Math.abs(f.content[1] - (1 - f.content[3]) / 2) < .01,
      `phone photo 3024x4032 on ${phone}: whole photo contained in the bay (content ${f && f.content.map(v => +v.toFixed(3))}), no stretch`, f);
    await page.evaluate(id => BAY_IMAGERY.previewEnd(id), phone);

    // reload: the published photos come back on the same faces
    await boot();
    for (const id of bays) {
      await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw, p.pitch); }, id);
      const ok = await waitPlane(id, 'published', 25000), pl = await plane(id), m = planeMatchesFace(pl);
      log(ok && m.ok && pl.rendered.texture && Math.abs(pl.rendered.texture[0] / pl.rendered.texture[1] - pl.width / pl.height) < .01, `after reload: ${id} photo is back on its face, bay-shaped`, { ok, m });
    }
    await page.evaluate(id => { const p = BAY_IMAGERY.framePose(id); STORE3D.teleport(p.x, p.y, p.yaw, p.pitch); }, bays[0]); await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(SHOTS, 'after-4-reloaded-' + bays[0].replace(/-ALL$/, '') + '.png') });
    for (const id of bays) await page.evaluate(id => BAY_IMAGERY.removeLocal(id), id);
    log(!errors.length, 'no page errors', errors);
  } catch (e) { console.error(e); fails++; }
  finally { if (browser) await browser.close(); if (server) server.kill(); }
  console.log(fails ? `\nFAILED: ${fails}` : '\nALL CHECKS PASSED'); process.exit(fails ? 1 : 0);
})();
