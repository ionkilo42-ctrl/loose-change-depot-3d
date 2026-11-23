#!/usr/bin/env node
/* Build internal image-generation prompts plus slim, runtime bay context.
   Same sources as the store directory (tools/build_store_directory.js -> STORE_LAYOUT_AND_MERCHANDISE.md, docs/store-directory/*):
     bay-targets/bay-manifest.json (IDs, category, size), bay-targets/bay-geometry.json (shelf heights, position, facing),
     src/layout-23073.js (floor-plan labels = Confirmed), tools/merch_library.js (merchandise per category = Inferred/Proposed).
   Usage: node tools/build_bay_prompts.js      (the runtime serves only bay-context.json) */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'src/assets/bay-imagery/bay-prompts.json');
const CONTEXT_OUT=path.join(ROOT,'src/assets/bay-imagery/bay-context.json');
const M=JSON.parse(fs.readFileSync(path.join(ROOT,'bay-targets/bay-manifest.json'))),G={};
JSON.parse(fs.readFileSync(path.join(ROOT,'bay-targets/bay-geometry.json'))).forEach(g=>G[g.id]=g);
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(ROOT,'src/layout-23073.js'),'utf8')+';this.L=LAYOUT_23073',ctx);const LAY=ctx.L;
const LIB=require('./merch_library.js');
/* Draft descriptions for manifest categories with no library entry (marked confidence 'generated-fallback', shown as Draft). */
const FALLBACK={'infant HBC':{d:'Infant health & beauty care: baby lotion, baby shampoo and wash, diaper rash cream, petroleum jelly, baby powder, infant pain and gas relief, thermometers and nail care kits.',t:'small boxed infant medicines, thermometers and nail-care kits',m:'baby lotion, shampoo and wash bottles in pastel brand blocks',b:'large baby-wash pumps, value lotions and petroleum jelly tubs',p:'pastel plastic bottles, pumps, tubes, small cartons and blister packs',w:3}};
const lib=c=>LIB[c]||LIB[String(c).toLowerCase()]||null;
const VAGUE=new Set(['seasonal','mixed','clearance','grocery','health','dinner','hba','unknown']);
const DIR={E:'east',W:'west',N:'north (toward the back wall)',S:'south (toward the registers)'};
const facing=g=>g.nx>0.5?'E':g.nx<-0.5?'W':g.ny>0.5?'N':'S';
const FXNAME={gondola:'gondola',endcap:'endcap','wall shelving':'wall shelving',island:'food island','cooler door':'cooler door','cooler/freezer door':'cooler/freezer door','freezer door (photo model)':'freezer door','checkout rack':'checkout rack','checkout cooler':'checkout cooler','specialty display':'specialty display','ice merchandiser':'ice merchandiser','pallet display':'pallet display','HBA cart':'HBA cart','clearance cart':'clearance cart','tier table':'tier table'};
const PRETTY=id=>id.replace(/^Left_wall-$/,'Left wall').replace(/^Back_wall-$/,'Back wall');
const ART={'wall shelving':'wall-shelving section'};
const SIDE={W:'west side',E:'east side',N:'north side',S:'south side',EC:'end'};
/* group */
const FX={};for(const t of M){t.g=G[t.id];if(!t.g)throw new Error('no geometry '+t.id);
  const f=FX[t.fixtureId]||(FX[t.fixtureId]={id:t.fixtureId,type:t.fixtureType,aisle:t.aisle,face:t.face,bays:{}});(f.bays[t.bayId]||(f.bays[t.bayId]=[])).push(t)}
for(const f of Object.values(FX)){const a=Object.values(f.bays).flat();f.x=a.reduce((s,t)=>s+t.g.x,0)/a.length;f.y=a.reduce((s,t)=>s+t.g.y,0)/a.length;f.n=Object.keys(f.bays).length}
function layoutLabels(f){const gd=(LAY.gondolas||[]).concat(LAY.islands||[]).find(x=>x.id===f.aisle);if(!gd)return [];
  if(f.type==='endcap'){const k=f.id.endsWith('ECN')?'endcap_back':f.id.endsWith('ECS')?'endcap_front':f.id.endsWith('ECW')?'endcap_west':'endcap_east';return gd[k]?[gd[k]]:[]}
  const s=gd.sides&&gd.sides[f.face];return s?s.map(x=>x.label):[]}
function nearby(f){return Object.values(FX).filter(o=>o.id!==f.id).map(o=>[o,Math.hypot(o.x-f.x,o.y-f.y)]).sort((a,b)=>a[1]-b[1]).slice(0,2).map(([o])=>o)}
const clean=s=>String(s).replace(/\s*\([^)]*"[^)]*\)/g,'').replace(/\s*The 3D photo model[^.]*\.[^.]*\./,'').replace(/\s+/g,' ').trim();
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function shortOf(cat,l){if(!l||l.fb)return cap(String(cat))+' (draft: general merchandise for this area)';const h=clean(l.d).split(':')[0].replace(/\s*\([^)]*\)/g,'').trim();return h.length<=70?h:cap(String(cat))}
function itemsOf(l){const d=clean(l.d),i=d.lastIndexOf(':');return (i>=0?d.slice(i+1):d).replace(/\s*The 3D photo model[^.]*\./,'').replace(/\.$/,'').trim()}
function ratio(w,h){const r=w/h;const C=[[1,1],[4,5],[3,4],[2,3],[3,5],[1,2],[2,5],[1,3],[5,4],[4,3],[3,2],[16,9],[2,1],[5,2],[3,1],[4,1]];let b=C[0],e=9;for(const c of C){const d=Math.abs(Math.log(r/(c[0]/c[1])));if(d<e){e=d;b=c}}return b[0]+':'+b[1]}
const SHELVED=new Set(['gondola','endcap','wall shelving','island','checkout rack']);
const COOLER=new Set(['cooler door','cooler/freezer door','freezer door (photo model)','checkout cooler']);
const out={version:1,generated:new Date().toISOString().slice(0,10),sources:['bay-targets/bay-manifest.json','bay-targets/bay-geometry.json','src/layout-23073.js','tools/merch_library.js','STORE_LAYOUT_AND_MERCHANDISE.md','docs/store-directory/'],bays:{}};
for(const f of Object.values(FX)){const labels=layoutLabels(f),near=nearby(f);
 for(const [bayId,T] of Object.entries(f.bays)){const all=T.find(t=>t.whole);if(!all)continue;
  const shelves=T.filter(t=>!t.whole).sort((a,b)=>a.shelf-b.shelf),n=shelves.length,cat=all.category,l=lib(cat)||FALLBACK[cat]||null,isFb=!lib(cat);
  const conf=isFb?'generated-fallback':(l.u==='Proposed'||VAGUE.has(String(cat).toLowerCase()))?'proposed':'inferred';
  const type=f.type,ftn=FXNAME[type]||type,side=/^Cooler/.test(f.id)?'':(SIDE[f.face]||(f.face?'side '+f.face:''));
  const loc=`${/wall/.test(f.id)?PRETTY(f.id):cap(ftn)+' '+f.id}${side?', '+side:''} · bay ${all.bay} of ${f.n} · faces ${DIR[facing(all.g)]}`;
  const prev=f.bays[bayId.replace(/B(\d+)$/,(m,d)=>'B'+String(+d-1).padStart(2,'0'))],next=f.bays[bayId.replace(/B(\d+)$/,(m,d)=>'B'+String(+d+1).padStart(2,'0'))];
  const nb=[prev&&('left/previous bay: '+prev[0].category),next&&('next bay: '+next[0].category)].filter(Boolean);
  const z0=Math.min(...T.map(t=>t.g.z0)),z1=Math.max(...T.map(t=>t.g.z1)),W=all.width,H=z1-z0,rt=ratio(all.width,all.height);
  const short=isFb&&l?clean(l.d).split(':')[0]:shortOf(cat,l);
  const run=Object.keys(f.bays).sort().filter(k=>f.bays[k][0].category===cat),k=run.indexOf(bayId),parts=[...new Set((l?[l.m,l.t,l.b].join(', '):'').split(/,\s*(?:and\s+)?|\s+and\s+/).map(x=>x.trim()).filter(x=>x.length>2))];
  const emph=run.length>1&&parts.length>1?`Variety for this bay (${k+1} of ${run.length} consecutive ${cat} bays on this fixture): lean toward ${parts[k%parts.length]} and ${parts[(k+1)%parts.length]}${k===0?', starting the category block':k===run.length-1?', closing the category block':''}.`:'';
  const items=l?itemsOf(l):`general discount-store merchandise suited to the ${f.aisle} area (${labels.join(', ')||'no plan label'})`;
  const pack=l?l.p:'mixed boxes, bottles, bags and blister cards';
  const tiers=l?(n>=3?`Top shelf: ${l.t}. Middle/eye-level shelves: ${l.m}. Bottom shelf: ${l.b}.`:n===2?`Upper shelf: ${l.t}; ${l.m}. Lower shelf: ${l.b}.`:`${cap(l.m)}, with ${l.t} and ${l.b}.`):'Light, small items high; core items at eye level; heavy and bulky items low.';
  const facings=l?Math.max(1,Math.round(W*12/l.w)):Math.round(W*12/5);
  const detailed=`${isFb?'Draft — the store directory has no merchandise notes for "'+cat+'"; suggested from the category and neighboring baby-care bays. ':''}${l?clean(l.d):'No specific merchandise description exists for "'+cat+'" in the store directory; this is a draft based on the category and area.'} ${tiers} Packaging: ${pack}. Roughly ${Math.max(1,Math.round(facings*.8))}–${Math.max(2,Math.round(facings*1.2))} facings across each shelf, dense discount-retail presentation.`;
  const status=/existing 3D/.test(all.status)||type==='freezer door (photo model)';
  const position=`This is ${loc}${labels.length?' (floor-plan label'+(labels.length>1?'s':'')+': '+labels.map(x=>'"'+x+'"').join(', ')+')':''}${nb.length?'; neighbors — '+nb.join(', '):''}${near.length?'; nearby fixtures '+near.map(o=>o.id).join(', '):''}.`;
  let view,structure;
  if(COOLER.has(type)){view=`Straight-on, head-on photo of the merchandise inside ONE glass-door ${type==='checkout cooler'?'checkout cooler':'cooler/freezer door section'}, as if the door glass were removed`;
    structure=`The door frame, glass, handle and cooler shelving already exist in the 3D simulator: show only the chilled/frozen products and their facings filling the frame edge to edge, ${n?n+' shelf rows':'in neat rows'}, with a light frosty cold-case look but no door frame, glass reflections, handle or cabinet edges.`}
  else if(SHELVED.has(type)){view=`Straight-on, head-on, eye-level orthographic-style photo of ONE full bay of a ${ART[type]||ftn} in a discount store`;
    structure=`The shelving (uprights, back panel, shelf decks) already exists in the 3D simulator: show products and their facings filling the frame edge to edge in exactly ${n} horizontal shelf row${n===1?'':'s'}, bottom row the heaviest; thin shelf edges with price-tag strips may appear only incidentally between rows. Do not render a new shelving unit, side uprights or the top header.`}
  else {view=`Straight-on, head-on photo of the merchandise on ONE ${ftn} in a discount store`;
    structure=`The display structure already exists in the 3D simulator: show the merchandise filling the frame edge to edge${n?' in '+n+' tier'+(n===1?'':'s'):''}, no full fixture outline, no floor around it.`}
  const prompt=[`${view}, merchandised as "${short}" (Loose Change Depot bay ${bayId}).`,
   `Products: ${items}. ${tiers}`,
   `Packaging and shapes: ${pack}; realistic packaging with generic, fictional-looking brand labels and value/store-brand items mixed in, no real logos needed.`,
   `Merchandising: dense Dollar General-style discount-retail presentation, about ${Math.max(1,Math.round(facings*.8))}–${Math.max(2,Math.round(facings*1.2))} facings across each row, products faced forward and pulled to the front, brand blocks, ${COOLER.has(type)?'cold-case rows of identical facings, small shelf price-tag strips.':!SHELVED.has(type)?'stacked and leaned the way a floor display is filled, a small price sign at most.':'some hang-tab/peg items where natural for this category, small yellow-and-white shelf price-tag strips.'}`,
   emph,
   structure,
   `Frame: one full bay only, ${W.toFixed(1)} ft wide × ${H.toFixed(1)} ft tall, aspect ratio about ${rt} (${all.pixelWidth}×${all.pixelHeight} px, ${W>=H?'landscape':'portrait'}).`,
   position,
   status?'Note: the simulator currently shows 3D merchandise here; this image replaces it when published.':'',
   `Style: photorealistic, flat even store lighting, sharp focus, high resolution, no perspective distortion.`,
   `Avoid: store background, floor, ceiling, aisle, people, hands, carts, extra shelving or fixtures, text overlays, captions, watermarks, readable real prices, empty gaps, blurry or warped packaging.`].filter(Boolean).join('\n');
  out.bays[all.id]={id:all.id,bayId,fixtureId:f.id,fixtureType:type,location:loc,category:cat,shortDescription:short,detailedDescription:detailed,imagePrompt:prompt,
   confidence:conf,categorySource:'confirmed (simulator manifest'+(labels.length?' + floor-plan label':'')+')',sources:l?['tools/merch_library.js','docs/store-directory/']:['bay-targets/bay-manifest.json (category only)'],
   planLabels:labels,widthFt:+W.toFixed(2),heightFt:+H.toFixed(2),aspect:all.aspect,aspectRatio:rt,pixelWidth:all.pixelWidth,pixelHeight:all.pixelHeight,shelfCount:n,existing3D:status}}}
const ids=M.filter(t=>t.whole).map(t=>t.id),missing=ids.filter(i=>!out.bays[i]);
if(missing.length){console.error('missing prompts:',missing);process.exit(1)}
fs.writeFileSync(OUT,JSON.stringify(out));
const contextFields=['id','bayId','fixtureId','fixtureType','location','category','shortDescription','detailedDescription','confidence','categorySource','planLabels','aspectRatio','pixelWidth','pixelHeight','shelfCount','existing3D'];
const context={version:1,generated:out.generated,bays:{}};
for(const [id,b] of Object.entries(out.bays))context.bays[id]=Object.fromEntries(contextFields.filter(k=>b[k]!==undefined).map(k=>[k,b[k]]));
fs.writeFileSync(CONTEXT_OUT,JSON.stringify(context));
const B=Object.values(out.bays),cnt={};B.forEach(b=>cnt[b.confidence]=(cnt[b.confidence]||0)+1);
const dup=B.length-new Set(B.map(b=>b.imagePrompt)).size,dupBody=B.length-new Set(B.map(b=>b.imagePrompt.split('\n').filter(x=>!/^This is |Loose Change Depot bay/.test(x)).join('\n'))).size;
console.log(`${B.length} bay prompts (${ids.length} -ALL targets) -> ${path.relative(ROOT,OUT)} ${fs.statSync(OUT).size} bytes`);
console.log(`${Object.keys(context.bays).length} prompt-free bay contexts -> ${path.relative(ROOT,CONTEXT_OUT)} ${fs.statSync(CONTEXT_OUT).size} bytes`);
console.log('confidence:',cnt,'| identical full prompts:',dup,'| prompts identical apart from bay ID/position line:',dupBody);
console.log('fallback:',B.filter(b=>b.confidence==='generated-fallback').map(b=>b.id).join(', ')||'none');
