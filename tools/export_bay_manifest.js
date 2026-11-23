#!/usr/bin/env node
/* Export every bay/shelf image target from the running dev server (python3 dev_server.py) to JSON and CSV.
   Needs playwright-core and Google Chrome:  npm i --no-save playwright-core   (or set NODE_PATH to a folder that has it)
   Usage: node tools/export_bay_manifest.js [outDir] [url]                                                       */
const fs=require('fs'),path=require('path');const {chromium}=require('playwright-core');
(async()=>{const out=path.resolve(process.argv[2]||'bay-targets'),url=process.argv[3]||'http://127.0.0.1:4173/';fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({channel:'chrome',headless:true});const pg=await b.newPage({viewport:{width:1280,height:760}});await pg.goto(url);
await pg.waitForFunction('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())&&window.BAY_IMAGERY',{timeout:240000});await pg.waitForTimeout(2500);
const r=await pg.evaluate(()=>({m:BAY_IMAGERY.manifest(),c:BAY_IMAGERY.coverage(),a:BAY_IMAGERY.aliases()}));await b.close();
const k=Object.keys(r.m[0]),q=v=>{v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
fs.writeFileSync(path.join(out,'bay-manifest.json'),JSON.stringify(r.m,null,2)+'\n');
fs.writeFileSync(path.join(out,'bay-manifest.csv'),k.join(',')+'\n'+r.m.map(x=>k.map(f=>q(x[f])).join(',')).join('\n')+'\n');
fs.writeFileSync(path.join(out,'bay-coverage.json'),JSON.stringify(r.c,null,2)+'\n');fs.writeFileSync(path.join(out,'bay-id-aliases.json'),JSON.stringify(r.a,null,2)+'\n');
console.log(`Wrote ${r.m.length} targets to ${out}`,r.c)})().catch(e=>{console.error(e.message);process.exit(1)});
