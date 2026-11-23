#!/usr/bin/env node
/* Dump world-space position/facing of every bay target from the running dev server (feeds tools/build_store_directory.js).
   Usage: NODE_PATH=<dir with playwright-core> node tools/export_bay_geometry.js [out.json] [url] */
const fs=require('fs');const {chromium}=require('playwright-core');
(async()=>{const out=process.argv[2]||'bay-targets/bay-geometry.json',url=process.argv[3]||'http://127.0.0.1:4173/';
const b=await chromium.launch({channel:'chrome',headless:true});const pg=await b.newPage({viewport:{width:1280,height:760}});await pg.goto(url);
await pg.waitForFunction('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())&&window.BAY_IMAGERY',{timeout:240000});await pg.waitForTimeout(2000);
const r=await pg.evaluate(()=>BAY_IMAGERY.slots().map(s=>({id:s.id,x:+s.x.toFixed(2),y:+s.y.toFixed(2),nx:+s.nx.toFixed(2),ny:+s.ny.toFixed(2),z0:+(s.z-s.height/2).toFixed(2),z1:+(s.z+s.height/2).toFixed(2)})));
await b.close();fs.writeFileSync(out,JSON.stringify(r)+'\n');console.log('Wrote',r.length,'geometry rows to',out)})().catch(e=>{console.error(e.message);process.exit(1)});
