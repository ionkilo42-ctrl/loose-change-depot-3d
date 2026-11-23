#!/usr/bin/env node
'use strict';

// Focused local-only check of the signed-in photo-age screen with two synthetic uploaders.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');
const { chromium } = require('playwright-core');
const sharp = require('../node_modules/sharp');
const { isolatedLocalEnv } = require('./test-env');

const ROOT = path.resolve(__dirname, '..', '..');
const PORT = 4197;
const BASE = `http://127.0.0.1:${PORT}`;
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lcd-photo-age-'));
const DATA = path.join(TEMP, 'data');
const env = isolatedLocalEnv(DATA, { LCD_PORT: String(PORT), LCD_LIVE: 'poll' });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class Client {
  constructor() { this.cookie = ''; this.csrf = 'anon'; }
  async req(url, { method = 'GET', json, body, headers = {} } = {}) {
    const h = { ...headers };
    if (this.cookie) h.cookie = this.cookie;
    if (method !== 'GET' && method !== 'HEAD') h['x-lcd-csrf'] = this.csrf;
    if (json !== undefined) { h['content-type'] = 'application/json'; body = JSON.stringify(json); }
    const response = await fetch(BASE + url, { method, headers: h, body, redirect: 'manual' });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) this.cookie = setCookie.split(';')[0];
    let data = {};
    try { data = await response.json(); } catch {}
    if (data.csrf) this.csrf = data.csrf;
    return { status: response.status, data };
  }
  login(username, password) { return this.req('/api/auth/login', { method: 'POST', json: { username, password } }); }
}

async function main() {
  let server, browser;
  try {
    server = spawn(process.execPath, [path.join(ROOT, 'server', 'server.js')], { cwd: ROOT, env, stdio: 'ignore' });
    let ready = false;
    for (let i = 0; i < 120; i++) {
      try { if ((await fetch(BASE + '/api/me')).ok) { ready = true; break; } } catch {}
      await pause(250);
    }
    assert(ready, 'isolated local shared server should start');

    const setup = spawnSync(process.execPath, [path.join(ROOT, 'server', 'setup-owner.js'), '--username', 'photoowner', '--password-stdin'], {
      cwd: ROOT, env, input: 'photo owner phrase 123\n', encoding: 'utf8', timeout: 10000
    });
    assert.equal(setup.status, 0, 'isolated synthetic owner setup should succeed');
    const owner = new Client();
    assert.equal((await owner.login('photoowner', 'photo owner phrase 123')).status, 200);

    const signup = new Client();
    assert.equal((await signup.req('/api/auth/signup', { method: 'POST', json: {
      username: 'teammate', password: 'friendly bay pass 123', displayName: 'Store teammate'
    } })).status, 202);
    const users = await owner.req('/api/admin/users');
    const teammate = users.data.users.find((user) => user.username === 'teammate');
    assert(teammate, 'synthetic teammate should be present');
    assert.equal((await owner.req('/api/admin/users/' + teammate.id + '/approve', { method: 'POST' })).status, 200);
    const member = new Client();
    assert.equal((await member.login('teammate', 'friendly bay pass 123')).status, 200);

    const image = await sharp({ create: { width: 420, height: 630, channels: 3, background: { r: 45, g: 148, b: 190 } } }).png().toBuffer();
    async function upload(client, bayId) {
      const response = await client.req('/api/bays/' + bayId + '/versions', {
        method: 'POST', body: image,
        headers: { 'content-type': 'image/png', 'x-lcd-base-rev': '0' }
      });
      assert.equal(response.status, 201, 'synthetic upload should publish for ' + bayId);
      return response.data.version;
    }
    const memberVersion = await upload(member, 'G1-W-B01-ALL');
    await pause(25);
    const ownerVersion = await upload(owner, 'G1-W-B02-ALL');
    const state = await owner.req('/api/bays?since=-1');
    const current = state.data.shared;
    assert.equal(current['G1-W-B01-ALL'].current.uploadedBy, memberVersion.uploadedBy);
    assert.equal(current['G1-W-B01-ALL'].current.uploadedAt, memberVersion.uploadedAt);
    assert.equal(current['G1-W-B02-ALL'].current.uploadedBy, ownerVersion.uploadedBy);
    assert.equal(current['G1-W-B02-ALL'].current.uploadedAt, ownerVersion.uploadedAt);
    console.log('PASS two synthetic accounts publish separately tracked bay versions');

    browser = await chromium.launch({ channel: 'chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const context = await browser.newContext({
      viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route('**/assets/models/**/*.glb', (route) => route.abort('failed'));
    await page.goto(BASE + '/signin', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#lcdGate input[name=username]', { timeout: 15000 });
    await page.fill('#lcdGate input[name=username]', 'photoowner');
    await page.fill('#lcdGate input[name=password]', 'photo owner phrase 123');
    await page.click('#lcdGate button[type=submit]');
    await page.waitForFunction(() => location.pathname === '/' || /wrong username|sign-in request|sign-in service/i.test((document.querySelector('#lcdGate .lcdMsg') || {}).textContent || ''), null, { timeout: 15000 });
    assert.equal(new URL(page.url()).pathname, '/', 'normal password sign-in should return to the simulator');
    await page.waitForFunction(() => window.LCD_SHARED_UI && window.BAY_IMAGERY && document.querySelector('#lcdDock .lcdDockMenu'), null, { timeout: 60000 });
    await page.locator('#lcdDock .lcdDockMenu').click();
    await page.waitForSelector('#lcdPanel[aria-label="Menu"]');
    await page.locator('#lcdPanel .lcdItem').filter({ hasText: 'Photo age' }).click();
    await page.waitForFunction(() => document.querySelectorAll('#lcdPanel .lcdPhotoAgeRow').length === 2, null, { timeout: 30000 });

    const view = await page.evaluate(() => ({
      rows: Array.from(document.querySelectorAll('#lcdPanel .lcdPhotoAgeRow')).map((row) => ({
        id: row.dataset.bayId, at: Number(row.dataset.uploadedAt), text: row.textContent,
        buttonHeight: row.querySelector('button').getBoundingClientRect().height
      })),
      summary: document.querySelector('#lcdPanel .lcdPhotoAgeSummary').textContent,
      bodyOverflow: getComputedStyle(document.querySelector('#lcdPanel .lcdPanelBody')).overflowY
    }));
    assert.deepEqual(view.rows.map((row) => row.id).sort(), ['G1-W-B01-ALL', 'G1-W-B02-ALL']);
    assert(view.rows.every((row) => Number.isFinite(row.at) && /uploaded/i.test(row.text) && row.buttonHeight >= 44));
    assert(view.rows.every((row) => /Store teammate|photoowner/i.test(row.text)), 'each current row should identify its uploader');
    assert(view.rows[0].at <= view.rows[1].at, 'current photos should be sorted oldest first');
    assert(/2 current photos/.test(view.summary) && /tracked bays without a shared photo/.test(view.summary));
    assert.equal(view.bodyOverflow, 'auto', 'the mobile photo-age panel should remain scrollable');
    assert.equal(pageErrors.length, 0, pageErrors.join(' | '));
    console.log('PASS mobile Photo age lists uploader, exact upload dates, and oldest-first order');
    console.log('PASS mobile Photo age remains scrollable with 44px bay actions and no page errors');
    await context.close();
  } finally {
    if (browser) await browser.close();
    if (server) { server.kill('SIGTERM'); await Promise.race([new Promise((resolve) => server.once('exit', resolve)), pause(3000)]); }
    fs.rmSync(TEMP, { recursive: true, force: true });
  }
}

main().catch((error) => { console.error('FAIL photo-age-test', error.message); process.exitCode = 1; });
