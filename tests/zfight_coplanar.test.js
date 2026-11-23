#!/usr/bin/env node
/* Z-fighting guard (store-wide): loads the built store in headless Chrome, takes every visible triangle in world space and looks for
   pairs of different-looking, same-facing, overlapping faces closer than 0.0035 ft (the depth buffer cannot order them -> jagged flicker).
     node tests/zfight_coplanar.test.js <out>/static
   Fails if the overlapping area left after the resolver (perf3d.js resolveCoplanar) exceeds 1 sq ft in total or 0.5 sq ft in one group.
   Also checks that ?nozfix=1 (resolver off) really has more, so the scan itself is live. */
const cp = require('child_process'), http = require('http'), path = require('path');
const DIR = path.resolve(process.argv[2] || 'static'), PORT = +(process.env.LCD_ZF_PORT || 4231), URL = `http://127.0.0.1:${PORT}`;
let fails = 0; const log = (ok, n, d) => { if (!ok) fails++; console.log((ok ? 'PASS  ' : 'FAIL  ') + n + (!ok && d !== undefined ? '  ' + JSON.stringify(d).slice(0, 1500) : '')); };
(async () => {
  const { chromium } = require('playwright-core');
  const sv = cp.spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', DIR], { stdio: 'ignore' });
  await new Promise((res, rej) => { const t0 = Date.now(); (function poll() { http.get(URL + '/', r => { r.resume(); res(); }).on('error', () => Date.now() - t0 > 20000 ? rej(new Error('server')) : setTimeout(poll, 200)); })(); });
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
  try {
    const scan = async q => { const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); await ctx.addInitScript('localStorage.setItem("store23073_ftue_done","1");');
      const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
      await pg.goto(URL + '/store.html?tutorial=0' + q); await pg.waitForFunction('window.STORE3D&&window.THREE&&STORE3D._scene&&STORE3D.zfix', null, { timeout: 180000 });
      await pg.waitForSelector('#go:not([disabled])', { timeout: 120000 }); await pg.click('#go'); await pg.waitForTimeout(2500);
      const z = await pg.evaluate(() => STORE3D.zfix()), r = await pg.evaluate(require('./lib/zfight_scan.js')({ tol: 0.0035, minArea: 0.002 })); await ctx.close(); return { z, r, errs }; };
    const off = await scan('&nozfix=1'), on = await scan('');
    log(off.r.total > 20, `scan is live: resolver off leaves ${off.r.total} sq ft of coplanar overlap in ${off.r.groups.length} groups`);
    log(on.z.pairs > 0 && on.z.ms < 400, `resolver fixed ${on.z.pairs} coplanar face pairs, ${on.z.decals} decal materials offset, in ${on.z.ms} ms (${on.z.passes} passes)`, on.z);
    const big = on.r.groups.filter(g => g.area > 0.5);
    log(on.r.total <= 1 && !big.length, `after the fix: ${on.r.total} sq ft left (limit 1), largest group ${on.r.groups[0] ? on.r.groups[0].area : 0} sq ft`, on.r.groups.slice(0, 8));
    log(!on.errs.length && !off.errs.length, 'no page errors', on.errs.concat(off.errs));
  } finally { await b.close(); sv.kill(); }
  console.log(fails ? `\n${fails} CHECK(S) FAILED` : '\nALL CHECKS PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
