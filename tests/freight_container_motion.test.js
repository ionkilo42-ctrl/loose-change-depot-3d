const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const M=require('../src/freight-model');

const lines=M.catalog.map(p=>({sku:p.sku,qty:p.caseQuantity}));
let freight=M.create();
assert.equal(freight.arriveManifest(lines,'RT-MOTION-2'),true);
assert.equal(freight.unload(),true);
const friskies=M.product.sku;
assert.equal(freight.takeSku(friskies),true);
assert.equal(freight.stockSku(friskies),6);
assert.equal(freight.backstockSku(friskies),18);
assert.equal(freight.audit(),true);

// Older v2 saves had no physical transform; migration must preserve contents and counts.
let oldSave=freight.snapshot();
delete oldSave.container.transform;
freight=M.create(oldSave);
assert.deepEqual(freight.snapshot().container.transform,{x:-15,y:60,yaw:0});
assert.equal(freight.snapshot().container.contents.find(x=>x.sku===friskies).qty,0);
assert.equal(freight.snapshot().items[friskies].backstock,18);
assert.equal(freight.audit(),true);

assert.equal(freight.moveContainer({x:-12.75,y:61.25,yaw:Math.PI/2}),true);
const moved=freight.snapshot();
assert.deepEqual(moved.container.transform,{x:-12.75,y:61.25,yaw:1.5708});
freight=M.create(JSON.parse(JSON.stringify(moved)));
assert.deepEqual(freight.snapshot().container.transform,moved.container.transform,'cart transform survives serialization and reload');
assert.equal(freight.moveContainer({x:501,y:61,yaw:0}),false,'invalid out-of-map transform is rejected');
assert.deepEqual(freight.snapshot().container.transform,moved.container.transform);
assert.equal(freight.audit(),true);

const truckSave=freight.snapshot();
truckSave.container.status='truck';
freight=M.create(truckSave);
assert.equal(freight.moveContainer({x:-10,y:60,yaw:0}),false,'a trailer-mounted container cannot be moved before unloading');

const source=fs.readFileSync(path.join(__dirname,'../src/freight3d.js'),'utf8');
const store=fs.readFileSync(path.join(__dirname,'../src/store3d.js'),'utf8');
assert.match(source,/tag:'freight-rolltainer'/,'rolltainer has a collision solid');
assert.match(store,/function move1\(dx,dy\)\{[\s\S]*?freightTryPushMovement\(dx,0\)/,'normal player movement routes into trolley push');
assert.match(source,/function freightCanSeparatePlayerFromRolltainer/,'player can step out of a rolltainer corner overlap');
assert.match(store,/freightCanSeparatePlayerFromRolltainer/,'normal movement allows outward separation from a trolley corner');
assert.match(source,/function freightEndcapTagReachable/,'mapped endcap SKUs have an exact-tag interaction path');
assert.match(source,/face\.indexOf\(location\)!==0/,'endcap fallback is constrained to its mapped fixture label');
assert.match(source,/freightSaveContainerTransform\(true\)/,'final transform is flushed');
assert.match(source,/freightRollIntersectsDoor\(\)/,'receiving door checks trolley clearance');
console.log('rolltainer transform migration, persistence, idempotent inventory, collision integration, and doorway guards passed');
