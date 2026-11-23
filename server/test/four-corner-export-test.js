'use strict';
// Regression (Cooler-R-D18-B01, version 7f703f78): a four-dot publish baked leftover sx=108/sy=134/sky=-5 from an older
// saved edit into the export, cropping ~12.7% off the top and bottom of the dotted region. The four-dot export must reset
// every geometry transform so output == the warped quad stretched 1:1 onto the bay rectangle (same as the In-the-bay preview).
const assert = require('assert'), fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../src/app/lcd-shared.js'), 'utf8');
const m = src.match(/function cornersPreview\(\)[\s\S]*?var GEO = (\{[^}]*\})/);
assert(m, 'cornersPreview must define a GEO reset');
const GEO = Function('return ' + m[1])();
const want = { fit: 'stretch', zoom: 1, ox: 0, oy: 0, sx: 100, sy: 100, rot: 0, fine: 0, skx: 0, sky: 0, kv: 0, kh: 0, flip: false };
for (const k of Object.keys(want)) assert.strictEqual(GEO[k], want[k], 'four-dot export must reset ' + k);
assert(/Object\.assign\(ed, GEO\)/.test(src), 'GEO reset must be applied before makeOutput');
// Visible fraction of the dotted region for a given stretch: must be the full 0..1 range.
const visible = (sy) => [0.5 - 0.5 / sy, 0.5 + 0.5 / sy];
assert.deepStrictEqual(visible(GEO.sy / 100), [0, 1]);
console.log('four-corner export regression: ok');
