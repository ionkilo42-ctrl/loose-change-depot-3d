'use strict';
const crypto = require('crypto');

// scrypt N=2^15, r=8, p=1 (~32 MiB, OWASP-recommended floor), 16-byte salt, 64-byte key.
const KDF = { N: 32768, r: 8, p: 1, keylen: 64, maxmem: 64 * 1024 * 1024 };

function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16);
    crypto.scrypt(password.normalize('NFKC'), salt, KDF.keylen, KDF, (err, key) => {
      if (err) return reject(err);
      resolve(`scrypt$${KDF.N}$${KDF.r}$${KDF.p}$${salt.toString('base64')}$${key.toString('base64')}`);
    });
  });
}

// A fixed dummy hash so unknown usernames cost the same time as real ones.
let DUMMY = null;
async function verifyPassword(password, stored) {
  if (!stored) { DUMMY = DUMMY || await hashPassword(crypto.randomBytes(12).toString('hex')); stored = DUMMY; password = password + '\u0000x'; }
  const [alg, N, r, p, saltB64, keyB64] = String(stored).split('$');
  if (alg !== 'scrypt') return false;
  const expected = Buffer.from(keyB64, 'base64');
  const key = await new Promise((resolve, reject) => crypto.scrypt(String(password).normalize('NFKC'), Buffer.from(saltB64, 'base64'), expected.length,
    { N: +N, r: +r, p: +p, maxmem: KDF.maxmem }, (e, k) => e ? reject(e) : resolve(k)));
  return key.length === expected.length && crypto.timingSafeEqual(key, expected);
}

const token = (n = 32) => crypto.randomBytes(n).toString('base64url');
const b64url = (buf) => Buffer.from(buf).toString('base64url');
const sha256 = (x) => crypto.createHash('sha256').update(x).digest('hex');
function safeEqual(a, b) {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y);
}

// Fixed-window limiter kept in memory (per server instance).
class Limiter {
  constructor(max, windowMs) { this.max = max; this.windowMs = windowMs; this.hits = new Map(); }
  check(key) {
    const now = Date.now(); const h = this.hits.get(key);
    if (!h || now - h.start > this.windowMs) return { ok: true };
    return h.count >= this.max ? { ok: false, retryAfter: Math.ceil((h.start + this.windowMs - now) / 1000) } : { ok: true };
  }
  hit(key) {
    const now = Date.now(); const h = this.hits.get(key);
    if (!h || now - h.start > this.windowMs) this.hits.set(key, { start: now, count: 1 }); else h.count++;
    if (this.hits.size > 50000) for (const [k, v] of this.hits) if (now - v.start > this.windowMs) this.hits.delete(k);
  }
  reset(key) { this.hits.delete(key); }
}

// Image sniffing: magic bytes + dimensions for PNG, JPEG, WebP. Returns null if not a recognised, well-formed image header.
function sniffImage(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 32) return null;
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) && buf.toString('ascii', 12, 16) === 'IHDR')
    return { type: 'image/png', ext: 'png', width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      if ((m >= 0xc0 && m <= 0xcf) && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
        return { type: 'image/jpeg', ext: 'jpg', height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      if (len < 2) return null;
      i += 2 + len;
    }
    return null;
  }
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8 ' && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a)
      return { type: 'image/webp', ext: 'webp', width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L' && buf[20] === 0x2f) {
      const b = buf.readUInt32LE(21);
      return { type: 'image/webp', ext: 'webp', width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { type: 'image/webp', ext: 'webp', width: buf.readUIntLE(24, 3) + 1, height: buf.readUIntLE(27, 3) + 1 };
  }
  return null;
}

module.exports = { hashPassword, verifyPassword, token, b64url, sha256, safeEqual, Limiter, sniffImage };
