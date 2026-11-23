'use strict';
// Rate limits behind one async interface:  take(name,key,max,windowMs) -> bool (checks AND counts)
//   check(name,key,max,windowMs) -> {ok,retryAfter}   hit(name,key,windowMs)   reset(name,key)
// MemoryLimits: one server process (local). Serverless instances do not share memory, so production uses the database (store-postgres.js).
const { Limiter } = require('./security');
class MemoryLimits {
  constructor() { this.m = new Map(); }
  lim(name, max, win) { let l = this.m.get(name); if (!l) { l = new Limiter(max || 1, win || 6e4); this.m.set(name, l); } if (max) l.max = max; if (win) l.windowMs = win; return l; }
  async check(name, key, max, win) { return this.lim(name, max, win).check(key); }
  async hit(name, key, win) { this.lim(name, null, win).hit(key); }
  async reset(name, key) { const l = this.m.get(name); if (l) l.reset(key); }
  async take(name, key, max, win) { const l = this.lim(name, max, win); if (!l.check(key).ok) return false; l.hit(key); return true; }
}
module.exports = { MemoryLimits };
