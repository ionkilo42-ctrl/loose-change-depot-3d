# Freezer-wall test: the 16 photographed right-wall doors (door-01 = back-most) must be stocked from
# src/freezer-wall.js in photo order, each with its expected product groups and products; then screenshots + photo compares.
import asyncio, json, sys, math
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
URL='file:///workspace/cashier-3d/index.html';SC='/workspace/cashier-3d/screens/';PH='/workspace/dg-research/cooler-photos/'
EXP=json.load(open('/workspace/cashier-3d/tests/freezer-expected.json'))
async def main():
  errs=[];fails=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':800})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&STORE3D.audit',timeout=120000);await pg.wait_for_timeout(1500)
    A=await pg.evaluate("STORE3D.audit().filter(r=>r.freezerDoor).map(r=>({d:r.freezerDoor,y:(r.y0+r.y1)/2,x0:r.x0,y0:r.y0,y1:r.y1,n:r.n,groups:r.groups,shelves:r.shelves,letter:r.planLetter,label:r.label,photo:r.photo,minDot:r.minDot,top:r.top}))")
    others=await pg.evaluate("STORE3D.audit().filter(r=>r.cooler&&!r.freezerDoor).map(r=>r.fixture+'|'+r.label+'|'+r.cat)")
    if len(A)!=16: fails.append('expected 16 freezer doors, got %d'%len(A))
    byY=sorted(A,key=lambda r:-r['y'])
    for i,r in enumerate(byY):
      e=EXP[i]
      if r['d']!=i+1: fails.append('door order: position %d (from back) holds door %d'%(i+1,r['d']))
      if r['photo']!=e['photo']: fails.append('door %d photo %s != %s'%(i+1,r['photo'],e['photo']))
      if sorted(r['groups'])!=sorted(e['groups']): fails.append('door %d groups %s != %s'%(i+1,r['groups'],e['groups']))
      if r['n']<sum(x[6] for s in e['shelves'] for x in s): fails.append('door %d under-stocked (%d items)'%(i+1,r['n']))
      want=[[x[0]+' x'+str(x[6]) for x in s] for s in e['shelves']]
      if r['shelves']!=want: fails.append('door %d shelf contents differ'%(i+1))
      if r['minDot']<0.9: fails.append('door %d label not facing aisle'%(i+1))
      if r['top']>7.0: fails.append('door %d stock above door'%(i+1))
      if r['label']!=e['plan_group'] or r['letter']!=e['plan_letter']: fails.append('door %d plan %s %s != %s %s'%(i+1,r['label'],r['letter'],e['plan_group'],e['plan_letter']))
    # front-wall and deli coolers keep their plan labels
    ok_front=[o for o in others if o.split('|')[1] in ('Drink cooler','Dairy','Deli')]
    if len(ok_front)!=len(others): fails.append('unexpected non-freezer cooler labels: %s'%others)
    # screenshots
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()");await pg.evaluate('STORE3D.setLow(false)')
    await pg.evaluate('STORE3D.teleport(101.6,24,-Math.PI/2+0.62,-0.05)');await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'50-freezer-wall-from-aisle.png')
    mid=byY[5];await pg.evaluate('STORE3D.teleport(%f,%f,-Math.PI/2,-0.08)'%(mid['x0']-4.3,mid['y']));await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'51-freezer-3-doors-closeup.png')
    for n in (1,6,10,14):
      r=byY[n-1];await pg.evaluate('STORE3D.teleport(%f,%f,-Math.PI/2,-0.12)'%(r['x0']-3.4,r['y']));await pg.wait_for_timeout(2500)
      f=SC+'_tmp.png';await pg.screenshot(path=f,clip={'x':340,'y':0,'width':600,'height':800})
      im=Image.open(PH+'door-%02d.jpg'%n);from PIL import ImageOps;im=ImageOps.exif_transpose(im).convert('RGB');im=im.resize((600,800))
      c=Image.new('RGB',(1220,850),'white');c.paste(im,(0,50));c.paste(Image.open(f).convert('RGB'),(620,50))
      d=ImageDraw.Draw(c);d.text((10,15),'Photo door-%02d'%n,fill='black');d.text((630,15),'3D door %d (%s %s)'%(n,r['label'],r['letter']),fill='black')
      c.save(SC+'52-compare-door-%02d.png'%n)
    await b.close()
  errs=[e for e in errs if 'favicon' not in e]
  if errs: fails.append('console errors: %s'%errs[:5])
  json.dump({'doors':len(A),'fails':fails,'errors':errs},open('/workspace/cashier-3d/tests/freezer-result.json','w'),indent=1)
  print('FAILS' if fails else 'PASS',json.dumps(fails,indent=1))
  sys.exit(1 if fails else 0)
asyncio.run(main())
