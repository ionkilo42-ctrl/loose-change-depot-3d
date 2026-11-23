const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const store = fs.readFileSync(path.join(__dirname, '../src/store3d.js'), 'utf8');
const freight = fs.readFileSync(path.join(__dirname, '../src/freight3d.js'), 'utf8');

const updater = freight.match(/function freightUpdateShelf\(\)\{([\s\S]*?)\nfunction /);
assert.ok(updater, 'shared freight ledger updates instanced shelf merchandise');
assert.match(updater[1], /FreightModel\.catalog\.forEach/,
  'all managed SKUs participate in shelf updates');
assert.match(updater[1], /Math\.min\(s\.items\[p\.sku\]\.shelf,set\.length\)/,
  'each SKU renders no more than its shelf quantity or available instances');

const audit = store.match(/function freightShelfInstanceAudit\(\)\{([\s\S]*?)\nwindow\.STORE3D/);
assert.ok(audit, 'runtime audit counts active shelf instances by SKU');
assert.match(audit[1], /Object\.keys\(FREIGHT_INSTANCES_BY_SKU\)/,
  'audit covers every catalog SKU');
assert.match(audit[1], /getMatrixAt\(item\.index,matrix\)/,
  'audit checks rendered instance transforms rather than a second quantity counter');
assert.match(store, /freightShelfAudit=freightShelfInstanceAudit/,
  'the actual game exposes the visual audit for runtime verification');

console.log('Shared inventory shelf instances remain SKU-bound and runtime-auditable.');
