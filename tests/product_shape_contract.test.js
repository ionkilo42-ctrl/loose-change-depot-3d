const assert = require('node:assert/strict');
const fs = require('node:fs');

const modules = ['merch.js', 'merch-photos.js', 'merch-estimated.js', 'sku.js'];
const source = modules.map(name => fs.readFileSync(`src/${name}`, 'utf8')).join('\n');
const { MERCH, SKU } = new Function(`${source}\nreturn { MERCH, SKU };`)();
const renderer = fs.readFileSync('src/store3d.js', 'utf8');
assert.match(renderer, /var shape=pr\[1\]\|\|'box';/, 'the instanced renderer must honor each SKU product archetype');
const shape = (category, pattern) => {
  const product = MERCH.C[category].find(item => pattern.test(item[0]));
  assert.ok(product, `missing ${category} product matching ${pattern}`);
  return product;
};

for (const category of ['chips', 'valuechips', 'frito']) {
  assert.ok(MERCH.C[category].length > 0);
  assert.ok(MERCH.C[category].every(item => item[1] === 'shareBag'), `${category} should use flexible snack bags`);
}
assert.equal(shape('meatsnk', /beef jerky/i)[1], 'shareBag');
assert.equal(shape('meatsnk', /meat sticks/i)[1], 'shareBag');
assert.equal(shape('meatsnk', /pop secret/i)[1], 'box');
assert.equal(shape('meatsnk', /skinny.?pop/i)[1], 'shareBag');
assert.equal(shape('expanded', /cheez.?it/i)[1], 'box');
for (const pattern of [/pork rinds/i, /pretzels/i, /cheetos puffs/i, /chex mix/i]) {
  assert.equal(shape('expanded', pattern)[1], 'shareBag');
}
assert.equal(shape('nuts', /trail mix/i)[1], 'shareBag');

for (const item of MERCH.C.bread) {
  assert.equal(item[1], 'pouch', `${item[0]} should retain a flexible bag source archetype`);
  assert.equal(item[6], 'bread');
}
const singles = MERCH.C.papertowel.filter(item => /paper towels.*1 roll/i.test(item[0]));
assert.ok(singles.length >= 4, 'single-roll towel SKUs should be present');
assert.ok(singles.every(item => item[1] === 'paperroll'), 'single-roll towels must be cylindrical rolls');
assert.ok(MERCH.C.papertowel.filter(item => /paper towels.*(?:6 rolls|6 double rolls|6 big rolls)/i.test(item[0])).every(item => item[1] === 'paperpack'));
assert.equal(shape('papertowel', /napkins/i)[1], 'box');

const catalog = Object.values(MERCH.C).flat();
const missingSku = catalog.filter(item => !SKU.get(item[0]));
assert.deepEqual(missingSku.map(item => item[0]), [], 'visual-shape edits must preserve each item’s SKU lookup');
console.log(`Product form/SKU contract passed for ${catalog.length} merchandise records.`);
