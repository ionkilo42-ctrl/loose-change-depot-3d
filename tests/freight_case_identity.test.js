const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const freight = fs.readFileSync(path.join(__dirname, '../src/freight3d.js'), 'utf8');
const store = fs.readFileSync(path.join(__dirname, '../src/store3d.js'), 'utf8');

const materialFn = freight.match(/function freightCaseMaterial\(product\)\{([\s\S]*?)\nfunction freightCarryDimensions/);
assert.ok(materialFn, 'SKU-specific case material factory exists');
assert.match(materialFn[1], /product\.name/, 'case label includes the product name');
assert.match(materialFn[1], /product\.sku/, 'case label includes the SKU');
assert.match(materialFn[1], /product\.caseQuantity/, 'case label includes the case quantity');

const carryFn = freight.match(/function updateFreightCarryAppearance\(\)\{([\s\S]*?)\nfunction /);
assert.ok(carryFn, 'carried case appearance updater exists');
assert.match(carryFn[1], /freightHeldSku\(s\)/, 'carried case follows the currently held SKU');
assert.match(carryFn[1], /freightCaseMaterial\(product\)/, 'carried case uses matching SKU art');
assert.match(carryFn[1], /userData\.freightSku=sku/, 'live carried mesh records its SKU');

assert.match(freight, /new THREE\.Mesh\(boxGeo,freightCaseMaterial\(p\)\)/,
  'each rolltainer case receives matching SKU artwork');
assert.match(freight, /MIXED DELIVERY · '\+FreightModel\.catalog\.length\+' SKUS/,
  'truck manifest label identifies a mixed delivery instead of the pilot Friskies SKU');
assert.match(store, /if\(typeof updateFreightCarryAppearance==='function'\)updateFreightCarryAppearance\(\)/,
  'render quality/material refresh preserves active carried-case identity');

console.log('Freight case art, rolltainer cases and carried SKU identity stay bound to the shared catalog.');
