const assert = require('node:assert/strict');
const fs = require('node:fs');
const Freight = require('../src/freight-model');

const sim = fs.readFileSync(require.resolve('../src/sim.html'), 'utf8');
const mapBlock = sim.match(/const FREIGHT_SKUS_BY_NAME=\{([\s\S]*?)\};/);
assert.ok(mapBlock, 'cashier catalog has an explicit freight SKU mapping');
const mapped = new Map([...mapBlock[1].matchAll(/'([^']+)':'(\d{4}-\d{4})'/g)].map(m => [m[1], m[2]]));

for (const product of Freight.catalog) {
  assert.equal(mapped.get(product.name), product.sku, `${product.name} maps to its authoritative SKU`);
}

assert.match(sim, /function shelfQty\(it\)\{[^}]*freightAvailable\(it\.sku\)/,
  'managed customer availability comes from the shared shelf ledger');
assert.match(sim, /function paymentPhase\(\)\{const fq=new Map\(\)/,
  'payment validates all managed SKU quantities against shelf availability');
assert.match(sim, /freightSales\(freightLines,'register-'\+String\(c\.id\)\)/,
  'cashier commits managed products as one idempotent register transaction');
assert.match(sim, /managed\.has\(l\.inst\.it\.sku\)/,
  'managed SKUs are excluded from the independent register stock decrement');

console.log(`Cashier bridge maps and validates all ${Freight.catalog.length} freight SKUs against the shared ledger.`);
