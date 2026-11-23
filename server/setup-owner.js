#!/usr/bin/env node
'use strict';
// One-time owner setup. Run on the server machine itself; refuses to run once an owner exists.
//   node server/setup-owner.js                 (prompts on the terminal; password is not echoed)
//   node server/setup-owner.js --username jon --password-stdin < file   (automation/tests)
const path = require('path');
const crypto = require('crypto');
const readline = require('readline');
const { openStore } = require('./lib/stores');
const { hashPassword } = require('./lib/security');

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
// Uses the same backend as the server: LCD_STORE=local (default, LCD_DATA_DIR) or LCD_STORE=postgres (DATABASE_URL).
const { store } = openStore(process.env);

function ask(q, hidden) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) rl._writeToOutput = (s) => { if (s.startsWith(q)) process.stdout.write(q); };
    rl.question(q, (a) => { rl.close(); if (hidden) process.stdout.write('\n'); resolve(a); });
  });
}
async function readStdin() { let d = ''; for await (const c of process.stdin) d += c; return d.replace(/\r?\n$/, ''); }

(async () => {
  await store.refresh();
  if (store.read((st) => st.users.some((u) => u.role === 'owner'))) { console.error('An owner account already exists. Setup is disabled.'); process.exit(1); }
  let username = opt('--username'), password;
  if (args.includes('--password-stdin')) password = await readStdin();
  else {
    if (!process.stdin.isTTY) { console.error('Run this in a terminal, or use --username NAME --password-stdin.'); process.exit(1); }
    username = username || await ask('Owner username: ');
    password = await ask('Owner password (min 12 chars): ', true);
    if (password !== await ask('Repeat password: ', true)) { console.error('Passwords do not match.'); process.exit(1); }
  }
  username = String(username || '').trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)) { console.error('Username: 3–32 letters, numbers, dot, dash or underscore.'); process.exit(1); }
  if (!password || password.length < 12 || password.length > 200) { console.error('Owner password must be 12–200 characters.'); process.exit(1); }
  const passHash = await hashPassword(password);
  const ok = await store.mutate((st) => {
    if (st.users.some((u) => u.role === 'owner')) return 'owner-exists';
    const existing = st.users.find((u) => u.username === username);
    if (existing) return 'name-taken';
    const u = { id: crypto.randomUUID(), username, displayName: username, provider: 'password', role: 'owner', status: 'approved', passHash, createdAt: Date.now() };
    st.users.push(u); st.audit.push({ id: crypto.randomUUID(), at: Date.now(), action: 'account.owner-setup', actor: u.id, target: u.id });
    return 'ok';
  });
  if (ok !== 'ok') { console.error(ok === 'name-taken' ? 'That username is already used by a requested account.' : 'An owner account already exists.'); process.exit(1); }
  console.log(`Owner account "${username}" created. Sign in at the app.`);
  if (store.close) await store.close();
})();
