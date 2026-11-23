"""No floating merchandise: every stock instance must rest on something (floor, shelf deck, fixture or another product: some box whose
top is within 0.06 ft of its bottom and overlaps it in plan), and every shelf-edge tag strip must touch a shelf deck (within 0.06 ft),
and no thin deck may slice through a product (the duplicate freezer decks that caused the box-top flicker)."""
import asyncio,json,sys
from playwright.async_api import async_playwright
JS="""(()=>{const S=STORE3D,sc=S._scene(),stock=new Set(S.ui._stock||[]),m=new THREE.Matrix4(),bb=new THREE.Box3(),G=4,grid=new Map(),items=[],tags=[];
 function add(b,kind){const r=[];r.k=kind;r.push(b.min.x,b.max.x,b.min.y,b.max.y,b.min.z,b.max.z);if(kind==='s')items.push(r);else if(kind==='t')tags.push(r);
  for(let gx=Math.floor(r[0]/G);gx<=Math.floor(r[1]/G);gx++)for(let gz=Math.floor(r[4]/G);gz<=Math.floor(r[5]/G);gz++){const k=gx+','+gz;(grid.get(k)||grid.set(k,[]).get(k)).push(r)}}
 sc.updateMatrixWorld(true);sc.traverse(o=>{if(!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const kind=stock.has(o)?'s':o.userData.kind==='tag'?'t':'';
  if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);bb.copy(o.geometry.boundingBox).applyMatrix4(m);add(bb,kind)}}
  else if(o.isMesh&&o.geometry.type==='BoxGeometry'){bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);add(bb,kind)}});
 function near(r){const out=[];for(let gx=Math.floor(r[0]/G);gx<=Math.floor(r[1]/G);gx++)for(let gz=Math.floor(r[4]/G);gz<=Math.floor(r[5]/G);gz++)(grid.get(gx+','+gz)||[]).forEach(q=>out.push(q));return out}
 const ov=(a,b,e)=>a[0]<b[1]-e&&a[1]>b[0]+e&&a[4]<b[5]-e&&a[5]>b[4]+e;
 const fl=[],ft=[];items.forEach(r=>{if(r[2]<0.06)return;if(!near(r).some(q=>q!==r&&ov(r,q,0.01)&&Math.abs(q[3]-r[2])<0.06))fl.length<15?fl.push(r.map(v=>+v.toFixed(2))):fl.push(1)});
 const cut=[];items.forEach(r=>{near(r).forEach(q=>{if(q.k===''&&q[3]-q[2]<0.1&&ov(r,q,0.03)&&q[2]>r[2]+0.03&&q[3]<r[3]-0.03&&cut.length<10)cut.push([r.map(v=>+v.toFixed(2)),q.map(v=>+v.toFixed(2))])})});
 tags.forEach(r=>{if(!near(r).some(q=>q!==r&&ov(r,q,-0.02)&&(Math.abs(q[2]-r[3])<0.06||Math.abs(q[3]-r[3])<0.06||(q[2]<r[3]&&q[3]>r[2]))))ft.push(r.map(v=>+v.toFixed(2)))});
 return {deckThroughProduct:cut.length,cutEx:cut.slice(0,3),items:items.length,tags:tags.length,floatingItems:fl.length,examples:fl.slice(0,15),floatingTags:ft.length,tagEx:ft.slice(0,5)}})()"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///workspace/cashier-3d/index.html?nomerge=1');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    r=await pg.evaluate(JS);await b.close()
  r['errors']=errs;r['pass']=r['deckThroughProduct']==0 and r['floatingItems']==0 and r['floatingTags']==0 and not errs;print(json.dumps(r));sys.exit(0 if r['pass'] else 1)
asyncio.run(main())
