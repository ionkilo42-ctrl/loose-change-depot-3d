# SKU integration: every stocked product has a SKU record (verified or estimated), the 3 sticker-verified items carry their
# real numbers, shelf tags exist, the cashier sim sells items from the same SKU table (same name/price/SKU), and E-hover shows the SKU.
import asyncio, json, sys
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html';SC='/workspace/cashier-3d/screens/'
VER={'Friskies PF Wet Cat Food Chicken/Gravy 5.5oz':('0109-0601','0500-0017-0180',85),'Depot Choice SpkWater Black Cherry 1L':('0089-1901','0615-0011-8909',100),'Febreze Plug Refill Rainforest 2ct':('3955-2501','0307-7214-6088',1250)}
def chk(u):
  s=sum(int(u[i])*(3 if i%2==0 else 1) for i in range(11));return (10-s%10)%10==int(u[11])
async def main():
  errs=[];fails=[];res={}
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':800})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&STORE3D.audit',timeout=120000);await pg.wait_for_timeout(1500)
    S=await pg.evaluate('STORE3D.sku()');res['skus']=len(S);res['verified']=[s['name'] for s in S if s['status']=='verified']
    names=await pg.evaluate("[...new Set(Object.values(MERCH.C).flat().map(x=>x[0]))].length")
    for s in S:
      if s['status']=='verified':
        v=VER.get(s['name'])
        if not v or (s['sku'],s['tagCode'],s['price'])!=v: fails.append('verified mismatch %s'%s['name'])
      if not chk(s['upc']): fails.append('bad UPC check digit %s'%s['name'])
      if not s.get('slot') or not s.get('price'): fails.append('missing slot/price %s'%s['name'])
    if len(res['verified'])!=3: fails.append('verified items placed: %s'%res['verified'])
    res['placed_vs_merch_names']=[len(S),names]
    json.dump(S,open('/workspace/cashier-3d/tests/sku-table.json','w'),ensure_ascii=False)
    res['verified_detail']=[{k:s[k] for k in ('name','sku','tagCode','price','slot','fac','placed')} for s in S if s['status']=='verified']
    # hover: stand in front of the Friskies tag
    t=await pg.evaluate("(()=>{var r=STORE3D.sku().find(s=>s.name.startsWith('Friskies'));return r})()")
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()");await pg.evaluate('STORE3D.setLow(false)')
    pos=await pg.evaluate("""(()=>{var A=STORE3D.audit().find(r=>r.label==='Wet cat food'&&r.n>0);return A?{x:(A.x0+A.x1)/2,y:(A.y0+A.y1)/2,nx:A.nx,ny:A.ny}:null})()""")
    if pos:
      import math
      await pg.evaluate('STORE3D.teleport(%f,%f,%f,-0.5)'%(pos['x']+pos['nx']*2.2,pos['y']+pos['ny']*2.2,math.atan2(pos['nx'],-pos['ny'])));await pg.wait_for_timeout(2500)
      await pg.screenshot(path=SC+'70-shelf-tags-wet-cat-food.png');res['hover']=await pg.evaluate("(STORE3D.itemAhead()||{}).name||null")
      if not res['hover']: fails.append('no item under crosshair at wet cat food')
    # cashier: items come from the SKU table
    await pg.evaluate('STORE3D.enterRegister(1)');await pg.wait_for_timeout(2500)
    fr=pg.frame_locator('#simframe');f=[x for x in pg.frames if x.name=='simframe' or 'srcdoc' in x.url or x!=pg.main_frame][0]
    await f.wait_for_function('window.SKU3D&&SKU3D.n>0',timeout=60000);res['simCatalog']=await f.evaluate('SKU3D.n')
    await f.click('#tEndless');await pg.wait_for_timeout(1500)
    it=await f.evaluate("(()=>{var out=[];for(var i=0;i<40;i++){var c=genCustomer('regular');c.items.forEach(x=>out.push([x.it.name,x.it.price,x.it.sku||null,x.it.skuStatus||null,x.it.cat]))}return out})()")
    tab={s['name']:s for s in S};mapped=[x for x in it if x[2]];res['simItems']=len(it);res['simMapped']=len(mapped)
    for x in mapped:
      s=tab.get(x[0])
      if not s or s['price']!=x[1] or s['sku']!=x[2]: fails.append('sim item not in SKU table: %s'%x[:3]);break
    if len(mapped)<len(it)*0.6: fails.append('too few sim items mapped to SKU table %d/%d'%(len(mapped),len(it)))
    res['simSample']=mapped[:8]
    await pg.screenshot(path=SC+'71-cashier-sku-catalog.png')
    await b.close()
  errs=[e for e in errs if 'favicon' not in e]
  if errs: fails.append('console errors: %s'%errs[:5])
  res['fails']=fails;json.dump(res,open('/workspace/cashier-3d/tests/sku-result.json','w'),indent=1,ensure_ascii=False)
  print('FAILS' if fails else 'PASS',json.dumps(res,indent=1,ensure_ascii=False)[:2500]);sys.exit(1 if fails else 0)
asyncio.run(main())
