#!/usr/bin/env node
'use strict';
// Apply SQL migrations to the production database:  DATABASE_URL=... node server/migrate.js
// Idempotent; each file in server/migrations runs once (tracked in lcd_migrations).
const fs = require('fs');
const path = require('path');
async function migrate(pool) {
  await pool.query('CREATE TABLE IF NOT EXISTS lcd_migrations (id text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  const done = new Set((await pool.query('SELECT id FROM lcd_migrations')).rows.map((r) => r.id));
  const files = fs.readdirSync(path.join(__dirname, 'migrations')).filter((f) => /^\d+_.*\.sql$/.test(f)).sort();
  const applied = [];
  for (const f of files) {
    if (done.has(f)) continue;
    const c = await pool.connect();
    try { await c.query('BEGIN'); await c.query(fs.readFileSync(path.join(__dirname, 'migrations', f), 'utf8')); await c.query('INSERT INTO lcd_migrations (id) VALUES ($1)', [f]); await c.query('COMMIT'); applied.push(f); }
    catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; } finally { c.release(); }
  }
  return applied;
}
if (require.main === module) {
  const { neonPool } = require('./lib/store-postgres');
  const pool = neonPool(process.env);
  migrate(pool).then((a) => { console.log(a.length ? 'Applied: ' + a.join(', ') : 'Database is up to date.'); return pool.end(); }, (e) => { console.error(e.message); process.exit(1); });
}
module.exports = { migrate };
