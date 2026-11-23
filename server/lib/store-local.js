'use strict';
// Local storage adapter: one JSON document (users, sessions, bays, versions, world textures, audit) + content-addressed image files.
// Interface (keep it when adding a production adapter, e.g. Postgres/Redis + Vercel Blob):
//   read(fn) -> fn(state) result      mutate(fn) -> serialized write, fn(state) result, persisted atomically
//   putBlob(key, buffer, type)        getBlob(key) -> {buffer,type}|null     delBlob(key)
//   refresh() -> Promise              (called once per request; the Postgres adapter loads its snapshot here)
const fs = require('fs');
const path = require('path');

function emptyState() {
  return { schema: 1, users: [], sessions: {}, bays: {}, versions: {}, photoInbox: {}, worldTextures: [], audit: [], cursor: 0 };
}

class LocalStore {
  constructor(dir) {
    this.dir = path.resolve(dir);
    this.blobDir = path.join(this.dir, 'blobs');
    this.file = path.join(this.dir, 'db.json');
    fs.mkdirSync(this.blobDir, { recursive: true, mode: 0o700 });
    fs.chmodSync(this.dir, 0o700);
    this.state = fs.existsSync(this.file) ? JSON.parse(fs.readFileSync(this.file, 'utf8')) : emptyState();
    if (!this.state.photoInbox) this.state.photoInbox = {};
    if (!this.state.worldTextures) this.state.worldTextures = [];
    this.queue = Promise.resolve();
    this.mtime = this.stamp();
  }
  stamp() { try { return fs.statSync(this.file).mtimeMs; } catch { return 0; } }
  // Pick up writes made by another process (e.g. setup-owner.js while the server runs).
  sync() { const m = this.stamp(); if (m && m !== this.mtime) { this.state = JSON.parse(fs.readFileSync(this.file, 'utf8')); if (!this.state.photoInbox) this.state.photoInbox = {}; if (!this.state.worldTextures) this.state.worldTextures = []; this.mtime = m; } }
  async refresh() { this.sync(); }
  read(fn) { this.sync(); return fn(this.state); }
  mutate(fn) {
    const run = this.queue.then(() => {
      this.sync();
      const draft = JSON.parse(JSON.stringify(this.state));
      const result = fn(draft);
      const tmp = this.file + '.' + process.pid + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(draft), { mode: 0o600 });
      fs.renameSync(tmp, this.file);
      this.state = draft;
      this.mtime = this.stamp();
      return result;
    });
    this.queue = run.catch(() => {});
    return run;
  }
  blobPath(key) {
    if (/^[a-f0-9]{64}\.(webp|jpg|png)$/.test(key)) return path.join(this.blobDir, key);
    const texture = /^textures\/([a-f0-9]{64}\.webp)$/.exec(key);
    if (!texture) throw new Error('bad blob key');
    const dir = path.join(this.blobDir, 'textures');
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    return path.join(dir, texture[1]);
  }
  async putBlob(key, buffer) {
    const p = this.blobPath(key);
    if (!fs.existsSync(p)) fs.writeFileSync(p, buffer, { mode: 0o600 });
  }
  async delBlob(key) { const p = this.blobPath(key); if (fs.existsSync(p)) fs.unlinkSync(p); }
  async getBlob(key) {
    const p = this.blobPath(key);
    if (!fs.existsSync(p)) return null;
    const ext = key.split('.').pop();
    return { buffer: fs.readFileSync(p), type: ext === 'jpg' ? 'image/jpeg' : 'image/' + ext };
  }
}
module.exports = { LocalStore };
