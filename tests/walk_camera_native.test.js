#!/usr/bin/env node
/* Native bay camera: the shutter opens the phone camera (<input type=file accept=image/* capture=environment>), the returned photo is made upright
   (EXIF applied once), kept at its natural size (never cropped or rotated beyond EXIF) and staged on the current bay, then the next bay is up.
   Test photos are RED on the top half and BLUE on the bottom half when upright.
     node tests/walk_camera_native.test.js <out>/static      (export_vercel.py <out>; needs playwright-core + Google Chrome) */
const path = require('path'), cp = require('child_process'), http = require('http'), fs = require('fs'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), PORT = +(process.env.LCD_E2E_PORT || 4198), URL = `http://127.0.0.1:${PORT}`;
let fails = 0; const log = (ok, n, d) => { if (!ok) fails++; console.log((ok ? 'PASS  ' : 'FAIL  ') + n + (!ok && d !== undefined ? '  ' + JSON.stringify(d) : '')); };
function waitServer() { return new Promise((res, rej) => { const t0 = Date.now(); (function poll() { http.get(URL + '/', r => { r.resume(); res(); }).on('error', () => { if (Date.now() - t0 > 20000) rej(new Error('server')); else setTimeout(poll, 200); }); })(); }); }

// in-page helpers: make JPEGs (optionally with an EXIF orientation tag) and read back a photo's size + top/bottom colour
const HELPERS = `(() => {
  window.__mkJpeg = async (w, h, rotateStored, orientation) => { // upright content is red top / blue bottom; rotateStored stores it turned 90deg CCW (as a phone sensor does)
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    if (rotateStored) { g.fillStyle = '#f00'; g.fillRect(0, 0, w / 2, h); g.fillStyle = '#00f'; g.fillRect(w / 2, 0, w / 2, h); } // CCW-stored: upright top is on the LEFT
    else { g.fillStyle = '#f00'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#00f'; g.fillRect(0, h / 2, w, h / 2); }
    let bytes = new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', .9))).arrayBuffer());
    if (orientation) {
      const app1 = [0xFF, 0xE1, 0, 34, 0x45, 0x78, 0x69, 0x66, 0, 0, 0x4D, 0x4D, 0, 0x2A, 0, 0, 0, 8, 0, 1, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, orientation, 0, 0, 0, 0, 0, 0];
      let i = 2; if (bytes[2] === 0xFF && bytes[3] === 0xE0) i = 4 + (bytes[4] << 8 | bytes[5]); // after JFIF
      const out = new Uint8Array(bytes.length + app1.length); out.set(bytes.subarray(0, i)); out.set(app1, i); out.set(bytes.subarray(i), i + app1.length); bytes = out;
    }
    return Array.from(bytes);
  };
  window.__probe = async (blob) => { // decode ignoring nothing special: the normalised photo has no EXIF, so this is its real pixel layout
    const bm = await createImageBitmap(blob); const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const g = c.getContext('2d'); g.drawImage(bm, 0, 0);
    const px = (fx, fy) => { const d = g.getImageData(Math.floor(bm.width * fx), Math.floor(bm.height * fy), 1, 1).data; return [d[0], d[2]]; };
    return { w: bm.width, h: bm.height, top: px(.5, .05), bot: px(.5, .95), corners: [px(.01, .01), px(.99, .99)] };
  };
})();`;
const upright = p => p && p.top[0] > 200 && p.top[1] < 70 && p.bot[1] > 200 && p.bot[0] < 70 && p.corners[0][0] > 200 && p.corners[1][1] > 200;

(async () => {
  const { chromium } = require('playwright-core');
  const DIR = path.resolve(process.argv[2] || path.join(ROOT, 'static')); const server = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', DIR], { stdio: 'ignore' });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-native-')); let browser;
  try {
    await waitServer();
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
    await ctx.addInitScript('window.LCD_LOCAL = true;'); await ctx.addInitScript(HELPERS);
    await ctx.addInitScript(() => { navigator.mediaDevices && (navigator.mediaDevices.getUserMedia = async () => { window.__gum = (window.__gum || 0) + 1; throw new Error('getUserMedia must not be used'); }); });
    const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(URL + '/store.html?lite=1'); await page.waitForFunction('window.LCD_WALK_CAMERA_TEST && window.LCD_SHARED_UI', null, { timeout: 120000 });
    const mk = async (name, w, h, rot, o) => { const f = path.join(tmp, name); fs.writeFileSync(f, Buffer.from(await page.evaluate(([w, h, r, o]) => window.__mkJpeg(w, h, r, o), [w, h, rot, o]))); return f; };
    const portrait = await mk('portrait.jpg', 3024, 4032, false, 0);           // what iOS hands back for an upright 0.5x shot (already upright)
    const exif6 = await mk('exif6.jpg', 4032, 3024, true, 6);                  // stored landscape + EXIF "rotate 90 CW" = upright portrait
    const sideways = await mk('sideways.jpg', 4032, 3024, false, 0);           // a genuinely landscape photo

    // 1) normalisation on its own
    const norm = async f => page.evaluate(async (bytes) => { const file = new File([new Uint8Array(bytes)], 'x.jpg', { type: 'image/jpeg' }); const r = await LCD_WALK_CAMERA_TEST.normalize(file); return Object.assign({ width: r.width, height: r.height, landscape: r.landscape, exif: r.exif, manual: r.manual }, await window.__probe(r.file)); }, Array.from(fs.readFileSync(f)));
    let n = await norm(portrait);
    log(n.w === 3024 && n.h === 4032 && upright(n) && !n.landscape, 'portrait 3024x4032 photo in -> same 3024x4032 portrait out, uncropped, upright', n);
    n = await norm(exif6);
    log(n.w === 3024 && n.h === 4032 && upright(n) && n.exif === 6 && !n.landscape, 'landscape-stored 4032x3024 + EXIF orientation 6 -> upright 3024x4032 portrait', n);
    // a decoder that ignores EXIF (older WebKit): createImageBitmap returns the stored landscape pixels; the EXIF fallback must turn it upright
    n = await page.evaluate(async (bytes) => {
      const orig = window.createImageBitmap; window.createImageBitmap = (b, o) => orig(b, { imageOrientation: 'none' }).then(async bm => { if (bm.width > bm.height) return bm; bm.close(); // Chrome may still honour EXIF: hand back raw pixels instead
        const raw = new Uint8Array(await b.arrayBuffer()); let i = 2; while (i < raw.length && !(raw[i] === 0xFF && raw[i + 1] === 0xE1)) i++; raw[i + 29] = 1; return orig(new Blob([raw], { type: 'image/jpeg' })); });
      try { const r = await LCD_WALK_CAMERA_TEST.normalize(new File([new Uint8Array(bytes)], 'x.jpg', { type: 'image/jpeg' })); return Object.assign({ width: r.width, height: r.height, manual: r.manual }, await window.__probe(r.file)); } finally { window.createImageBitmap = orig; }
    }, Array.from(fs.readFileSync(exif6)));
    log(n.w === 3024 && n.h === 4032 && upright(n) && n.manual === 6, '... same photo with a decoder that ignores EXIF: rotated once from the EXIF tag, upright portrait', n);
    n = await norm(sideways);
    log(n.w === 4032 && n.h === 3024 && n.landscape && upright(n), 'a truly landscape photo stays 4032x3024, uncropped, flagged landscape', n);

    // 2) the real flow: Bay workspace -> aisle walk -> "Take bay photos" -> shutter opens the phone camera -> photos staged in bay order
    await page.evaluate(() => LCD_SHARED_UI.openBulkBoard()); await page.waitForTimeout(800);
    const walkBtn = await page.$('.lcdBulkWalk, button:has-text("Walk")'); if (walkBtn) await walkBtn.click(); await page.waitForTimeout(500);
    const start = await page.$('.lcdWalkSetupPrimary');
    log(!!start && (await start.textContent()).includes('Take bay photos'), 'aisle walk setup offers "Take bay photos"', start && await start.textContent());
    if (start) await start.click(); await page.waitForTimeout(400);
    const ui = await page.evaluate(() => { const b = document.querySelector('.lcdWalkNativeShot'), i = document.querySelector('.lcdWalkCamInput'), s = LCD_WALK_CAMERA_TEST.session(); return { label: b && b.textContent.trim(), accept: i && i.accept, capture: i && i.getAttribute('capture'), multiple: i && i.multiple, video: !!document.querySelector('.lcdWalkCamera video'), lens: !!document.querySelector('.lcdWalkWide'), ids: s && s.targets.map(t => t.id) }; });
    log(ui.label === 'Take bay photo (hold phone upright, tap 0.5x)' && ui.accept === 'image/*' && ui.capture === 'environment' && !ui.multiple && !ui.video && !ui.lens && ui.ids && ui.ids.length >= 3, 'camera screen: one plain shutter wired to the phone camera input, no live preview, no lens button', ui);
    const shoot = async f => { const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 5000 }), page.click('.lcdWalkNativeShot')]); await chooser.setFiles(f); await page.waitForTimeout(200); await page.waitForFunction(() => { const s = LCD_WALK_CAMERA_TEST.session(); return !s || !s.busy; }, null, { timeout: 15000 }); await page.waitForTimeout(300); };
    const staged = () => page.evaluate(async () => { const s = LCD_WALK_CAMERA_TEST.session(); const out = []; for (const e of s.entries) out.push(Object.assign({ target: e.targetId }, await window.__probe(e.file))); return { index: s.index, entries: out, hint: document.querySelector('.lcdWalkHint').textContent, progress: document.querySelector('.lcdWalkProgressText').textContent, preview: (() => { const im = document.querySelector('.lcdWalkLastShot'), r = im.getBoundingClientRect(); return { shown: im.style.display !== 'none', fit: getComputedStyle(im).objectFit, w: Math.round(r.width), h: Math.round(r.height) }; })() }; });
    await shoot(portrait); let st = await staged();
    log(st.index === 1 && st.entries.length === 1 && st.entries[0].target === ui.ids[0] && st.entries[0].w === 3024 && st.entries[0].h === 4032 && upright(st.entries[0]), 'shot 1 (portrait) -> staged on bay 1 at 3024x4032, upright, auto-advanced to bay 2', st);
    log(st.preview.shown && st.preview.fit === 'contain' && st.preview.h > st.preview.w && st.preview.h > 400, '... the whole photo is shown tall (object-fit: contain, no crop)', st.preview);
    await shoot(exif6); st = await staged();
    log(st.index === 2 && st.entries[1].target === ui.ids[1] && st.entries[1].w === 3024 && st.entries[1].h === 4032 && upright(st.entries[1]), 'shot 2 (EXIF-rotated) -> staged on bay 2 as an upright 3024x4032 portrait', st.entries[1]);
    await shoot(sideways); st = await staged();
    log(st.index === 3 && st.entries[2].target === ui.ids[2] && st.entries[2].w === 4032 && st.entries[2].h === 3024 && /sideways|upright/i.test(st.hint), 'shot 3 (landscape) -> kept uncropped on bay 3 with a gentle "hold phone upright" note', { e: st.entries[2], hint: st.hint });
    await page.click('.lcdWalkUndo'); st = await staged();
    log(st.index === 2 && st.entries.length === 2, 'Undo removes the last photo and returns to that bay', st.index);
    const gum = await page.evaluate(() => window.__gum || 0);
    log(gum === 0, 'getUserMedia is never called', gum);

    // 3) the single-bay camera (photo mode on a phone) uses the same shutter
    const single = await page.evaluate(() => { document.querySelector('.lcdWalkExit') && LCD_WALK_CAMERA_TEST.session() && (LCD_WALK_CAMERA_TEST.session().entries = [], LCD_WALK_CAMERA_TEST.session().actions = []); document.querySelectorAll('.lcdWalkOverlay').forEach(e => e.remove()); LCD_WALK_CAMERA_TEST.open({ id: 'G8-W-B01-ALL', bay: 'G8-W-B01', category: 'party' }); const b = document.querySelector('.lcdWalkNativeShot'); return b && b.textContent.trim(); });
    log(single === 'Take bay photo (hold phone upright, tap 0.5x)', 'single-bay camera shows the same shutter', single);
    log(!errors.length, 'no page errors', errors);
  } catch (e) { console.error(e); fails++; }
  finally { if (browser) await browser.close(); server.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log(fails ? `\nFAILED: ${fails}` : '\nALL CHECKS PASSED'); process.exit(fails ? 1 : 0);
})();
