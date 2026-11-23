'use strict';
// bay29 one-off: Jonathan missed frozen-food door D. Frozen doors run A..M = Cooler-R-D18..D06 (left->right facing the wall).
// Shift each door's CURRENT published photo one door right: D(D15)->E(D14) ... K(D08)->L(D07); old L (duplicate) stays in D07 history.
// Then publish the missed photo on D (D15) with its untouched original + a four-dot quad so it can be re-edited.
// Copies reuse the same blob keys (retention only purges unreferenced blobs). Usage: node tools/shift_frozen_doors_bay29.js [--apply]
const path = require('path'), crypto = require('crypto'), fs = require('fs');
const sharp = require(path.join(__dirname, '..', 'server', 'node_modules', 'sharp'));
const { openStore } = require('../server/lib/stores');
const APPLY = process.argv.includes('--apply');
const id = (n) => `Cooler-R-D${String(n).padStart(2, '0')}-B01-ALL`, letter = (n) => 'ABCDEFGHIJKLM'[18 - n];
const SRC = '/tmp/lcd-door-d-orig.png', QUAD = [[247, 83], [920, 83], [894, 1442], [281, 1442]];
(async () => {
  const { store } = openStore(process.env); await store.refresh('full');
  const st0 = store.state;
  fs.writeFileSync('/tmp/lcd-bay29-backup.json', JSON.stringify({ bays: Object.fromEntries(Object.entries(st0.bays).filter(([k]) => k.startsWith('Cooler-R-'))) }, null, 1));
  for (let n = 18; n >= 6; n--) { const b = st0.bays[id(n)]; console.log('before', letter(n), id(n), b && b.current); }
  // prepare D photo (original + rendered 646x1600 crop of the door quad bounding box)
  const orig = await sharp(SRC).rotate().toColourspace('srgb').webp({ quality: 84, effort: 4 }).toBuffer({ resolveWithObject: true });
  const xs = QUAD.map((p) => p[0]), ys = QUAD.map((p) => p[1]), L = Math.min(...xs), T = Math.min(...ys);
  const out = await sharp(SRC).extract({ left: L, top: T, width: Math.max(...xs) - L, height: Math.max(...ys) - T }).resize(646, 1600, { fit: 'fill' }).toColourspace('srgb').webp({ quality: 84, effort: 4 }).toBuffer({ resolveWithObject: true });
  const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
  const origKey = sha(orig.data) + '.webp', outHash = sha(out.data), outKey = outHash + '.webp';
  if (!APPLY) { console.log('dry run; D photo', orig.info.width + 'x' + orig.info.height, '->', out.info.width + 'x' + out.info.height); return; }
  await store.putBlob(origKey, orig.data, 'image/webp'); await store.putBlob(outKey, out.data, 'image/webp');
  const now = Date.now(), JON = '703cfa78-dd2a-42cf-b5b8-fa9d23065ca4';
  const r = await store.mutate((st) => {
    const plan = []; for (let n = 7; n <= 14; n++) plan.push([n + 1, n]); // source door n+1 (one letter left) -> target n
    const srcCur = Object.fromEntries(plan.map(([s]) => [s, st.versions[st.bays[id(s)].current]]));
    const changed = [];
    const audit = (e) => st.audit.push({ id: crypto.randomUUID(), at: Date.now(), ...e });
    const setCur = (bayId, v, action, extra) => { const bay = st.bays[bayId] || { rev: 0, current: null, seq: 0 }; const prev = bay.current; st.versions[v.id] = v; bay.current = v.id; bay.rev++; bay.seq = ++st.cursor; st.bays[bayId] = bay; audit({ action, actor: JON, bayId, previousVersion: prev, newVersion: v.id, ...extra }); changed.push(bayId); };
    for (const [s, t] of plan) {
      const sv = srcCur[s]; if (!sv) throw new Error('no current on ' + id(s));
      const v = { ...JSON.parse(JSON.stringify(sv)), id: crypto.randomUUID(), bayId: id(t), uploadedAt: now + (t - 7), note: `Shifted from door ${letter(s)} (${id(s)}) — bay29 missed-door insert` };
      delete v.deletedAt; setCur(id(t), v, 'bay.shift', { fromBay: id(s), fromVersion: sv.id });
    }
    const v = { id: crypto.randomUUID(), bayId: id(15), blobKey: outKey, type: 'image/webp', width: out.info.width, height: out.info.height, bytes: out.data.length, sha256: outHash, fit: 'cover', note: 'Missed door D (bay29 insert)', uploadedBy: JON, uploadedAt: now + 10, originalKey: origKey,
      edit: { kh: 0, kv: 0, oh: orig.info.height, ow: orig.info.width, ox: 0, oy: 0, sx: 100, sy: 100, fit: 'stretch', rot: 0, skx: 0, sky: 0, fine: 0, flip: false, quad: QUAD, zoom: 1, bright: 0, shelves: false, contrast: 0 } };
    setCur(id(15), v, 'bay.upload', {});
    return { changed, cursor: st.cursor };
  });
  console.log('applied', r);
  await store.refresh('full');
  for (let n = 18; n >= 6; n--) { const b = store.state.bays[id(n)], v = store.state.versions[b.current]; console.log('after ', letter(n), id(n), b.current, v.sha256.slice(0, 12), v.note || ''); }
  await store.close();
})().catch((e) => { console.error(e); process.exit(1); });
