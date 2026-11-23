const assert = require('node:assert/strict');
const fs = require('node:fs');

const source = fs.readFileSync('src/perf3d.js', 'utf8');
const start = source.indexOf('function mergeAttributeComponent');
const end = source.indexOf('\n\n/* Static merge:', start);
assert.ok(start >= 0 && end > start, 'static merge attribute decoder should be present');
const read = new Function(`${source.slice(start, end)}\nreturn mergeAttributeComponent;`)();

const attr = (array, normalized, itemSize = 1) => ({ array, normalized, itemSize });
assert.equal(read(attr(new Int16Array([-32768, 32767]), true), 0, 0), -1);
assert.equal(read(attr(new Int16Array([-32768, 32767]), true), 1, 0), 1);
assert.equal(read(attr(new Uint16Array([0, 65535]), true), 1, 0), 1);
assert.equal(read(attr(new Int8Array([-128, 127]), true), 0, 0), -1);
assert.equal(read(attr(new Uint8Array([0, 255]), true), 1, 0), 1);
assert.equal(read(attr(new Int16Array([32767]), false), 0, 0), 32767);

// Representative quantized trolley position from the bundled shopping-trolley GLB.
// These are GPU-normalized during normal rendering; merging must bake values near
// [-1, 1], not the raw integer range that caused the sales-floor slab.
const trolley = attr(new Int16Array([-15601, -32767, -13693]), true, 3);
const decoded = [0, 1, 2].map(component => read(trolley, 0, component));
assert.ok(decoded.every(value => Number.isFinite(value) && Math.abs(value) <= 1));
assert.ok(Math.abs(decoded[1] + 1) < 1e-5);
assert.match(source, /v\.set\(mergeAttributeComponent\(pa,i,0\),mergeAttributeComponent\(pa,i,1\),mergeAttributeComponent\(pa,i,2\)\)\.applyMatrix4\(mw\)/);
assert.match(source, /mergeAttributeComponent\(na,i,0\)/);
assert.match(source, /mergeAttributeComponent\(ua,i,0\)/);

console.log('Static geometry merge decodes normalized integer vertex attributes before baking.');
