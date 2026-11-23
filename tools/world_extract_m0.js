#!/usr/bin/env node
/* ONE-SHOT (milestone M0): derive world/store-23073/world.base.json and an empty world.edits.json from the pre-M0 data:
   - src/layout-23073.js (the generated LAYOUT_23073 object) and
   - values that used to be hardcoded in src/store3d.js, src/freight3d.js and src/freight-model.js.
   Usage: node tools/world_extract_m0.js --legacy-src <dir containing the pre-M0 layout-23073.js and freight-model.js> [--force]
   (Pre-M0 sources: `git show 0179739:src/layout-23073.js` etc.) Refuses to overwrite an existing base unless --force:
   after M0 the JSON files are the source of truth and this script must not be re-run. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const WorldDoc = require('../src/world-doc.js');
const arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1]; };
const legacy = arg('--legacy-src');
if (!legacy) { console.error('usage: --legacy-src <dir> [--force]'); process.exit(2); }
const outDir = path.resolve(__dirname, '..', 'world', 'store-23073');
const basePath = path.join(outDir, 'world.base.json'), editsPath = path.join(outDir, 'world.edits.json');
if (fs.existsSync(basePath) && process.argv.indexOf('--force') < 0) { console.error('world.base.json exists; refusing to overwrite (use --force)'); process.exit(1); }

const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(legacy, 'layout-23073.js'), 'utf8') + ';this.L=LAYOUT_23073', ctx);
const L = JSON.parse(JSON.stringify(ctx.L));
const freightModel = require(path.resolve(legacy, 'freight-model.js'));

const extras = {
  // store3d.js: var WT=0.33, WH=13; var WALLD=20*IN (wall-fixture depth, inches)
  params: { wall_thickness_ft: 0.33, wall_height_ft: 13, wall_fixture_depth_in: 20 },
  // store3d.js levelsFor(h): shelf-surface heights (ft) for tall (> tall_above_ft) and short fixtures
  merch: { shelf_levels_ft: { tall_above_ft: 6, tall: [0.45, 1.55, 2.6, 3.65, 4.7, 5.75], short: [0.45, 1.6, 2.75, 3.85] } },
  freight: {
    // freight3d.js: FREIGHT_RECEIVING={x:BX0+6.5,y:(RECEIVING_BAY.y0+RECEIVING_BAY.y1)/2}, FREIGHT_RACK={x:BX0+6.5,y:54}
    anchors: { receiving: { dx_from_building_x0: 6.5, y: 'receiving_bay_center' }, rack: { dx_from_building_x0: 6.5, y: 54 } },
    // freight-model.js CATALOG
    catalog: JSON.parse(JSON.stringify(freightModel.catalog))
  }
};
const doc = WorldDoc.fromLegacy(L, extras);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(basePath, WorldDoc.stringify(doc));
fs.writeFileSync(editsPath, WorldDoc.stringify(WorldDoc.emptyEdits(doc.revision)));
const back = WorldDoc.toLegacy(doc);
const same = WorldDoc.canonicalJSON(back) === WorldDoc.canonicalJSON(L) && JSON.stringify(back) === JSON.stringify(L);
console.log('wrote', basePath, fs.statSync(basePath).size, 'bytes;', editsPath, fs.statSync(editsPath).size, 'bytes');
console.log('round trip toLegacy(fromLegacy(L)) identical (canonical + key order):', same);
process.exit(same ? 0 : 1);
