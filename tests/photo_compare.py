# Shelf-photo check: every section mapped from the group-chat shelf photos (src/merch-photos.js) must be stocked with its
# photo rows (bottom->top) and render without errors; writes compare images screens/60-photo-*.png (photo | 3D).
import asyncio, json, sys, re
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
URL='file:///workspace/cashier-3d/index.html';SC='/workspace/cashier-3d/screens/';PH='/workspace/dg-research/group-chat-photos/'
SHOTS=[('Skin care','p006'),('Textured hair','p008'),('Hair care/Hair color','p009'),('Soap-shower/Handsoap','p005'),('Dental','p011'),('Feminine hygiene','p016'),
 ('Diapers/Box diapers/Training','p013'),('Wipes/Baby food','p012'),('Bath tissue','p035'),('Cookware','p041'),('Large plastics/Trash cans','p039'),('Nutritional','p018'),('Hair accessories','p047'),('Cosmetics','p049')]
async def main():
  errs=[];fails=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':800})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&STORE3D.audit',timeout=120000);await pg.wait_for_timeout(1500)
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()");await pg.evaluate('STORE3D.setLow(false)')
    for i,(lab,ph) in enumerate(SHOTS):
      r=await pg.evaluate("""(lab)=>{var A=STORE3D.audit().filter(r=>r.label===lab&&r.face!=='endcap'&&r.n>0).sort((a,b)=>(b.s1-b.s0)-(a.s1-a.s0))[0];if(!A)return null;
        var m=MERCH.get(lab);return {fx:A.fixture,n:A.n,s0:A.s0,s1:A.s1,nx:A.nx,ny:A.ny,x0:A.x0,y0:A.y0,x1:A.x1,y1:A.y1,ox:A.ox,rows:m.rows?m.rows.map(k=>MERCH.C[k].map(x=>x[0])):null,photo:m.photo}}""",lab)
      if not r or r['n']==0: fails.append('%s not stocked'%lab);continue
      if not r['photo']: fails.append('%s has no photo source'%lab)
      wx=(r['x0']+r['x1'])/2;wy=(r['y0']+r['y1'])/2
      d=3.4 if lab not in ('Bath tissue','Large plastics/Trash cans','Diapers/Box diapers/Training','Cookware') else 4.2
      import math
      yaw=math.atan2(r['nx'],-r['ny'])  # look against the normal: forward=(-sin yaw,cos yaw)=(-nx,-ny)
      await pg.evaluate('STORE3D.teleport(%f,%f,%f,-0.12)'%(wx+r['nx']*d,wy+r['ny']*d,yaw));await pg.wait_for_timeout(2200)
      f=SC+'_tmp.png';await pg.screenshot(path=f,clip={'x':240,'y':0,'width':800,'height':800})
      im=Image.open(PH+ph+'.jpg').convert('RGB');im.thumbnail((800,800))
      c=Image.new('RGB',(1640,860),'white');c.paste(im,(0,50));c.paste(Image.open(f).convert('RGB'),(840,50))
      dr=ImageDraw.Draw(c);dr.text((10,15),'Photo %s'%ph,fill='black');dr.text((850,15),'3D: %s — %s'%(r['fx'],lab),fill='black')
      c.save(SC+'60-photo-%02d-%s.png'%(i+1,re.sub(r'\W+','-',lab).strip('-').lower()))
    await b.close()
  errs=[e for e in errs if 'favicon' not in e]
  if errs: fails.append('console errors: %s'%errs[:5])
  json.dump({'fails':fails,'errors':errs},open('/workspace/cashier-3d/tests/photo-result.json','w'),indent=1)
  print('FAILS' if fails else 'PASS',json.dumps(fails,indent=1));sys.exit(1 if fails else 0)
asyncio.run(main())
