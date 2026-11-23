#!/usr/bin/env node
/* Build STORE_LAYOUT_AND_MERCHANDISE.md + docs/store-directory/*.md from the real manifest, bay geometry and LAYOUT_23073.
   Inputs: bay-targets/bay-manifest.json (tools/export_bay_manifest.js), bay-targets/bay-geometry.json (tools/export_bay_geometry.js),
           src/layout-23073.js, tools/merch_library.js.   Usage: node tools/build_store_directory.js   (also validates ID coverage) */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'docs/store-directory');
const M=JSON.parse(fs.readFileSync(path.join(ROOT,'bay-targets/bay-manifest.json'))),G={};
JSON.parse(fs.readFileSync(path.join(ROOT,'bay-targets/bay-geometry.json'))).forEach(g=>G[g.id]=g);
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'src/layout-23073.js'),'utf8')+';this.L=LAYOUT_23073',ctx);const LAY=ctx.L;
const LIB=require('./merch_library.js');
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
const FACE={E:'east (+x, toward the right/cooler wall)',W:'west (−x, toward the left/HBA wall)',N:'north (+y, toward the back wall)',S:'south (−y, toward the front/registers)'};
function facing(g){if(g.nx>0.5)return 'E';if(g.nx<-0.5)return 'W';if(g.ny>0.5)return 'N';return 'S'}
/* ---------- group fixtures / bays ---------- */
const FX={},BAYS={};
for(const t of M){const g=G[t.id];if(!g)throw new Error('no geometry for '+t.id);t.g=g;
  (FX[t.fixtureId]||(FX[t.fixtureId]={id:t.fixtureId,type:t.fixtureType,aisle:t.aisle,face:t.face,bays:[],targets:[]})).targets.push(t);
  if(!BAYS[t.bayId]){BAYS[t.bayId]={id:t.bayId,fixtureId:t.fixtureId,targets:[]};FX[t.fixtureId].bays.push(BAYS[t.bayId])}BAYS[t.bayId].targets.push(t)}
for(const f of Object.values(FX)){const xs=f.targets.map(t=>t.g.x),ys=f.targets.map(t=>t.g.y);f.x=(Math.min(...xs)+Math.max(...xs))/2;f.y=(Math.min(...ys)+Math.max(...ys))/2;f.x0=Math.min(...xs);f.x1=Math.max(...xs);f.y0=Math.min(...ys);f.y1=Math.max(...ys);f.dir=facing(f.targets[0].g)}
/* ---------- areas ---------- */
const AREAS=[
 ['front-end-checkout','Front End, Checkout, Front Wall & Specialty Displays',f=>/^(CHECKOUT|FRONT|DISPLAY)-/.test(f.id)],
 ['walls-left-back','Left Wall (HBA) and Back Wall (Baby, Paper, Cookware)',f=>/^(Left_wall|Back_wall)/.test(f.id)],
 ['coolers-freezers','Refrigerated & Frozen: Front-Wall Coolers and Right-Wall Doors',f=>/^Cooler-/.test(f.id)],
 ['gondolas-g1-g5','Gondolas G1–G5: Health, Beauty, Apparel, Electronics, Seasonal, Home Decor',f=>/^G[1-5]-/.test(f.id)],
 ['gondolas-g6-g9','Gondolas G6–G9: Home, Bedding, Cards, Giftwrap, Party, Crafts, Toys, Stationery',f=>/^G[6-9]-/.test(f.id)],
 ['gondolas-g10-g14','Gondolas G10–G14: Hardware, Automotive, Pet, Laundry, Cleaning, Paper/Plastics, Beverages',f=>/^G1[0-4]-/.test(f.id)],
 ['food-islands-i1-i6','Food Islands I1–I6: Snacks, Drinks, Coffee, Bread, Candy, Grocery, Breakfast',f=>/^I[1-6]-/.test(f.id)]];
const areaOf={};for(const f of Object.values(FX)){const a=AREAS.find(a=>a[2](f));if(!a)throw new Error('no area for '+f.id);areaOf[f.id]=a[0]}
/* ---------- layout labels (Confirmed) ---------- */
function layoutLabels(f){const id=f.aisle;const gd=(LAY.gondolas||[]).concat(LAY.islands||[]).find(x=>x.id===id);if(!gd)return null;
  if(f.type==='endcap'){const k=f.id.endsWith('ECN')?'endcap_back':f.id.endsWith('ECS')?'endcap_front':f.id.endsWith('ECW')?'endcap_west':'endcap_east';return gd[k]?['"'+gd[k]+'"']:null}
  const s=gd.sides&&gd.sides[f.face];return s?s.map(x=>x.label+(x.length_ft?' ('+x.length_ft+' ft)':'')):null}
const MISC={};((LAY.geometry||{}).misc||[]).concat((LAY.geometry||{}).inside_vestibule||[],(LAY.geometry||{}).front_end_adds||[]).forEach(r=>MISC[r[0]]=r[6]);
const MISCKEY={'CHECKOUT-IMP1':'imp1','CHECKOUT-IMP3':'imp3','CHECKOUT-COKE':'coke','CHECKOUT-REDBULL':'redbull','CHECKOUT-HYD':'hyd','CHECKOUT-NESTLE':'nestle','CHECKOUT-SH1':'sh','CHECKOUT-SH2':'sh','DISPLAY-UMB':'umb','CHECKOUT-RACK':'rack','CHECKOUT-FRITO':'frito','CHECKOUT-LOBBY':'lobby','CHECKOUT-SWEET':'sweet','CHECKOUT-TASTY':'tasty','CHECKOUT-HOSTESS':'hostess','CHECKOUT-HERSHEY':'hershey','DISPLAY-GRILL':'grill','DISPLAY-CHARC':'charc','DISPLAY-FSODA':'fsoda','CHECKOUT-DVD1':'dvd1','CHECKOUT-DVD2':'dvd2','DISPLAY-HBACART':'hbacart','DISPLAY-CLEAR':'clear','DISPLAY-TIER1':'tier1','DISPLAY-TIER2':'tier2','FRONT-SUNG':'sung','FRONT-DEO':'deo','FRONT-ELEC':'elec','FRONT-SUPP':'supp','FRONT-TOB':'tob'};
function planLabel(f){const k=MISCKEY[f.aisle]||MISCKEY[f.id.replace(/-[A-Z0-9]+$/,'')];return k&&MISC[k]?MISC[k]:null}
/* ---------- nearby ---------- */
function nearby(f){return Object.values(FX).filter(o=>o.id!==f.id).map(o=>[o,Math.hypot(o.x-f.x,o.y-f.y)]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(([o,d])=>'`'+o.id+'` ('+o.type+', '+f1(d)+' ft)').join(', ')}
/* ---------- merchandise text ---------- */
const VAGUE=new Set(['seasonal','mixed','clearance','grocery','health','dinner','hba','unknown']);
function lib(cat){return LIB[cat]||LIB[String(cat).toLowerCase()]||null}
function tierOf(t,bay){const sh=bay.targets.filter(x=>!x.whole).map(x=>+x.shelf).sort((a,b)=>a-b),n=sh.length,i=sh.indexOf(+t.shelf),zc=(t.g.z0+t.g.z1)/2;
  if(i===0)return ['bottom','b'];if(i===n-1&&n>2)return ['top','t'];if(zc>=3.3&&zc<=5.4)return ['eye level','m'];return [zc<3.3?'lower-middle':'upper-middle','m']}
const MODEL_NOTE='This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned.';
function facings(widthFt,w){const n=Math.max(1,Math.round(widthFt*12/w));const lo=Math.max(1,Math.round(n*.8)),hi=Math.max(lo,Math.round(n*1.2));return lo===hi?'~'+lo:lo+'–'+hi}
/* ---------- render bay ---------- */
function prov(cat){return VAGUE.has(String(cat).toLowerCase())?'Proposed':'Inferred'}
function renderBay(bay,f){const T=bay.targets,cats=[...new Set(T.map(t=>t.category))],all=T.find(t=>t.whole),shelves=T.filter(t=>!t.whole).sort((a,b)=>a.shelf-b.shelf);
  const ref=all||T[0],z0=Math.min(...T.map(t=>t.g.z0)),z1=Math.max(...T.map(t=>t.g.z1));const o=[];
  o.push(`#### Bay \`${bay.id}\``);
  const cat=cats.join(' / '),L0=lib(cats[0]),unknown=!L0;
  o.push(`| Field | Value |\n|---|---|`);
  o.push(`| Permanent bay ID | \`${bay.id}\` |`);
  o.push(`| Fixture | \`${f.id}\` — ${f.type} (**Confirmed**) |`);
  o.push(`| Area / aisle | ${f.aisle}${f.face?' · side '+f.face:''} (**Confirmed**) |`);
  o.push(`| Facing | ${FACE[f.dir]} (**Confirmed**, from target normal) |`);
  o.push(`| Bay face size | ${f2(ref.width)} ft wide × ${f2(z1-z0)} ft merchandised height (${f2(z0)}–${f2(z1)} ft above floor); bay center x=${f1(T[0].g.x)}, y=${f1(T[0].g.y)} ft |`);
  o.push(`| Shelf targets | ${shelves.length} (+ ${all?'1 whole-bay `-ALL` target':'no whole-bay target'}) |`);
  o.push(`| Existing category | \`${cat}\` (**Confirmed**, simulator manifest) |`);
  o.push(`| Nearby fixtures | ${nearby(f)} (**Confirmed**, geometry) |`);
  if(unknown)o.push(`| Realistic merchandise | **Unknown** — no library match. **Proposed** temporary arrangement: general merchandise, light items high, heavy low. |`);
  else o.push(`| Realistic merchandise | ${cats.map(c=>{const l=lib(c);return l?l.d+` (**${l.u==='Proposed'||VAGUE.has(c.toLowerCase())?'Proposed':'Inferred'}**)`:'Unknown'}).join(' ')} |`);
  if(T.some(t=>/existing 3D/.test(t.status)||/photo model/.test(t.fixtureType))||f.type==='freezer door (photo model)')o.push(`| Note | ${MODEL_NOTE} |`);
  if(cats.length>1)o.push(`| Note | Bay spans several layout segments; shelf rows below use the bay's dominant/first category. |`);
  o.push('');
  o.push(`Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):`);
  o.push('');
  o.push('| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |');
  o.push('|---|---|---|---|---|---|---|');
  for(const t of shelves.concat(all?[all]:[])){const l=lib(t.category);let pos,sug,pack,arr;
    if(t.whole){pos='whole bay ('+f2(t.g.z0)+'–'+f2(t.g.z1)+' ft)';sug=l?l.d:'Unknown — proposed general merchandise';pack=l?l.p:'mixed';arr=`Full-bay straight-on composite of all ${shelves.length} shelves; only used when one image should cover the bay.`}
    else{const [tn,k]=tierOf(t,bay);pos=`${tn} (S${t.shelf}, ${f2(t.g.z0)}–${f2(t.g.z1)} ft)`;sug=l?l[k]:'Unknown — proposed: mid-size general merchandise';pack=l?l.p:'mixed retail packaging';
      arr=`${facings(t.width,l?l.w:5)} front-facing facings across, ${k==='b'?'stacked/heavier, packed tight to the deck':k==='t'?'lighter items, one row, slight gaps OK':'dense brand blocks, labels facing out'}`}
    o.push(`| \`${t.id}\` | \`${bay.id}\` | ${pos} | ${f2(t.width)}×${f2(t.height)} · ${t.pixelWidth}×${t.pixelHeight} · ${t.aspect} | ${sug} (**${l?prov(t.category):'Proposed'}**) | ${pack} | ${arr}; status: ${t.status}${t.image?' ('+t.image+')':''}; file \`${t.filename}\` |`)}
  o.push('');return o.join('\n')}
/* ---------- write area files ---------- */
fs.mkdirSync(OUT,{recursive:true});
const PROMPT=`**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.`;
const fileOf={};
for(const [key,title,test] of AREAS){const fx=Object.values(FX).filter(f=>areaOf[f.id]===key);const o=[`# ${title}`,'',`[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)`,'',PROMPT,'','## Fixtures in this file','',fx.map(f=>`- [\`${f.id}\`](#fixture-${f.id.toLowerCase().replace(/[^a-z0-9]+/g,'-')}) — ${f.type}, ${f.bays.length} bay(s), ${f.targets.length} targets`).join('\n'),''];
  for(const f of fx){o.push(`<a id="fixture-${f.id.toLowerCase().replace(/[^a-z0-9]+/g,'-')}"></a>`);o.push(`### Fixture \`${f.id}\` — ${f.type}`);
    const ll=layoutLabels(f),pl=planLabel(f);
    o.push(`Location: ${f.aisle}${f.face?' / side '+f.face:''}; faces ${FACE[f.dir]}; spans x ${f1(f.x0)}–${f1(f.x1)} ft, y ${f1(f.y0)}–${f1(f.y1)} ft (front wall y=0, back wall y≈66). **Confirmed**`);
    if(ll)o.push(`Plan labels for this side (src/layout-23073.js): ${ll.join('; ')}. **Confirmed**`);
    if(pl)o.push(`Plan item label: "${pl}". **Confirmed**`);
    o.push('');for(const b of f.bays){o.push(renderBay(b,f));fileOf[b.id]=key;b.targets.forEach(t=>fileOf[t.id]=key)}}
  fs.writeFileSync(path.join(OUT,key+'.md'),o.join('\n')+'\n')}
/* ---------- ID index ---------- */
{const o=['# Quick-reference index of every image target ID','',`[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md)`,'',`${M.length} targets. Columns: target · parent bay · fixture · category · px · area file.`,'','| Target ID | Bay | Fixture | Category | px | File |','|---|---|---|---|---|---|'];
  for(const t of M)o.push(`| \`${t.id}\` | \`${t.bayId}\` | \`${t.fixtureId}\` | ${t.category} | ${t.pixelWidth}×${t.pixelHeight} | [${fileOf[t.id]}](${fileOf[t.id]}.md) |`);
  fs.writeFileSync(path.join(OUT,'ID-INDEX.md'),o.join('\n')+'\n')}
/* ---------- master ---------- */
const nF=Object.keys(FX).length,nB=Object.keys(BAYS).length,nS=M.filter(t=>!t.whole).length;
const tCount=k=>M.filter(t=>t.fixtureType===k).length;
const master=fs.readFileSync(path.join(__dirname,'store_directory_master.md'),'utf8')
 .replace('{{COUNTS}}',`| Fixtures | Bays | Shelf targets | Whole-bay (-ALL) targets | Total image targets |\n|---|---|---|---|---|\n| ${nF} | ${nB} | ${nS} | ${M.length-nS} | ${M.length} |`)
 .replace('{{TYPES}}','| Fixture type | Targets |\n|---|---|\n'+[...new Set(M.map(t=>t.fixtureType))].map(k=>`| ${k} | ${tCount(k)} |`).join('\n'))
 .replace('{{FIXTURES}}',AREAS.map(([key,title])=>`### ${title}\n[docs/store-directory/${key}.md](docs/store-directory/${key}.md)\n\n| Fixture | Type | Faces | Bays | Targets | Existing categories |\n|---|---|---|---|---|---|\n`+Object.values(FX).filter(f=>areaOf[f.id]===key).map(f=>`| \`${f.id}\` | ${f.type} | ${f.dir} | ${f.bays.map(b=>'`'+b.id+'`').join(' ')} | ${f.targets.length} | ${[...new Set(f.targets.map(t=>t.category))].join(', ')} |`).join('\n')).join('\n\n'));
fs.writeFileSync(path.join(ROOT,'STORE_LAYOUT_AND_MERCHANDISE.md'),master);
/* ---------- validate ---------- */
const ids=new Set(M.map(t=>t.id)),allowed=new Set([...ids,...M.map(t=>t.aisle),...M.map(t=>t.legacyId).filter(Boolean),...Object.keys(BAYS),...Object.keys(FX)]);
const docs=['STORE_LAYOUT_AND_MERCHANDISE.md',...fs.readdirSync(OUT).map(f=>'docs/store-directory/'+f)];
const seen=new Set(),bad=new Set(),areaSeen=new Set();
for(const d of docs){const txt=fs.readFileSync(path.join(ROOT,d),'utf8');for(const m of txt.matchAll(/`([A-Za-z0-9_-]+)`/g)){const v=m[1];if(/^(G\d+|I\d|CHECKOUT|DISPLAY|FRONT|Cooler|Left_wall|Back_wall)/.test(v)){if(!allowed.has(v))bad.add(d+': '+v);seen.add(v);if(!/ID-INDEX|STORE_LAYOUT/.test(d))areaSeen.add(v)}}}
const missing=[...ids].filter(i=>!areaSeen.has(i));
console.log(`fixtures ${nF}, bays ${nB}, shelf targets ${nS}, total targets ${M.length}`);
console.log(`validation: ${missing.length} manifest IDs missing from area files, ${bad.size} doc IDs not in manifest`);
if(missing.length||bad.size){console.log(missing.slice(0,20),[...bad].slice(0,20));process.exit(1)}
