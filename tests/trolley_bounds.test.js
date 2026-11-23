const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('src/store3d.js', 'utf8');
const start = source.indexOf('function normalizedAttributeComponent');
const end = source.indexOf('\nfunction decodeNormalizedModelAttributes', start);
assert.ok(start >= 0 && end > start, 'normalized integer decoder exists for loaded GLTF assets');
const read = new Function(`${source.slice(start, end)}\nreturn normalizedAttributeComponent;`)();

const bytes = fs.readFileSync('src/models/store/shopping-trolley.glb');
let offset = 12;
let json;
let bin;
while (offset < bytes.length) {
  const length = bytes.readUInt32LE(offset);
  const type = bytes.readUInt32LE(offset + 4);
  offset += 8;
  const chunk = bytes.subarray(offset, offset + length);
  offset += length;
  if (type === 0x4e4f534a) json = JSON.parse(chunk.toString('utf8').replace(/[\0\s]+$/, ''));
  if (type === 0x004e4942) bin = chunk;
}
assert.ok(json && bin, 'trolley GLB contains JSON and vertex data');

const bounds = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
for (const node of json.nodes) {
  if (node.mesh == null) continue;
  const primitive = json.meshes[node.mesh].primitives[0];
  const accessor = json.accessors[primitive.attributes.POSITION];
  const view = json.bufferViews[accessor.bufferView];
  assert.equal(accessor.componentType, 5122);
  assert.equal(accessor.normalized, true);
  const byteOffset = (view.byteOffset || 0) + (accessor.byteOffset || 0);
  const bytesPerComponent = 2;
  const componentOffset = byteOffset / bytesPerComponent;
  const raw = new Int16Array(bin.buffer, bin.byteOffset, bin.byteLength / bytesPerComponent);
  const attr = {
    data: { array: raw, stride: view.byteStride / bytesPerComponent },
    offset: componentOffset,
    count: accessor.count,
    itemSize: 3,
    normalized: true
  };
  const scale = node.scale || [1, 1, 1];
  const translation = node.translation || [0, 0, 0];
  for (let i = 0; i < accessor.count; i++) {
    for (let c = 0; c < 3; c++) {
      const value = read(attr, i, c) * scale[c] + translation[c];
      bounds.min[c] = Math.min(bounds.min[c], value);
      bounds.max[c] = Math.max(bounds.max[c], value);
    }
  }
}
const size = bounds.max.map((value, axis) => value - bounds.min[axis]);
assert.ok(size.every(Number.isFinite));
assert.ok(size.every(value => value > 0 && value < 1.5), `decoded trolley bounds should be metre-scale; got ${size}`);
assert.ok(Math.abs(size[0] - 0.6) < 0.02, `expected trolley width near 0.60 m; got ${size[0]}`);
assert.ok(Math.abs(size[1] - 1.05) < 0.02, `expected trolley height near 1.05 m; got ${size[1]}`);
assert.ok(Math.abs(size[2] - 0.94) < 0.02, `expected trolley depth near 0.94 m; got ${size[2]}`);

const loader = /function\(g\)\{try\{decodeNormalizedModelAttributes\(g\.scene\);g\.scene\.updateMatrixWorld\(true\);if\(key==='modelShoppingTrolley'\)/.test(source);
assert.ok(loader, 'loaded model positions and normals are decoded before matrix transforms and bounds');
assert.match(source, /Shopping trolley asset rejected: decoded bounds exceed the documented metre-scale cart/);
console.log(`Normalized GLTF trolley bounds decode to ${size.map(v => v.toFixed(2)).join(' × ')} m.`);
