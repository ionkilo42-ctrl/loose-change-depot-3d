"""Desktop visual-regression: render fixed poses with the reference build (tests/ref/baseline.html, pre-optimisation) and the current
build, compare pixels. PASS if every pose has < 1.5% of pixels differing by > 40 (0-255) and mean abs diff < 3."""
import asyncio,io,json,sys,os
from playwright.async_api import async_playwright
from PIL import Image,ImageChops
POSES=[(43.25,8,0,0),(16.9,49.5,1.2,-0.15),(100,33.8,-1.95,-0.45),(43.25,-14,0,0.02),(66,12,3.14159,-0.15),(8,30,-0.7,-0.1),(43,40,0.3,0.0)]
REF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ref','baseline.html')
async def shots(b,url):
  pg=await b.new_page(viewport={'width':1100,'height':650});await pg.goto(url+'?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
  await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')");await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock();STORE3D.setLow(false);var c=document.getElementById('coach');if(c)c.style.display='none';STORE3D.ui.bobOff=true;STORE3D.motion.bobOn=false")
  out=[]
  for x,y,yaw,pi in POSES:
    await pg.evaluate(f"STORE3D.teleport({x},{y},{yaw},{pi})");await pg.wait_for_timeout(1800)
    out.append(Image.open(io.BytesIO(await pg.screenshot(clip={'x':0,'y':120,'width':1100,'height':420}))).convert('RGB'))
  await pg.close();return out
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    A=await shots(b,'file://'+REF);B=await shots(b,'file:///workspace/cashier-3d/index.html');await b.close()
  res=[];ok=True
  for i,(a,c) in enumerate(zip(A,B)):
    d=ImageChops.difference(a,c).convert('L');h=d.histogram();n=sum(h);big=sum(h[41:])/n;mean=sum(k*v for k,v in enumerate(h))/n
    res.append({'pose':POSES[i],'pctBig':round(big*100,3),'mean':round(mean,2)});ok=ok and big<0.015 and mean<3
    if big>=0.002:d.point(lambda v:255 if v>40 else 0).save(f'/tmp/pd{i}.png');a.save(f'/tmp/pa{i}.png');c.save(f'/tmp/pb{i}.png')
  print(json.dumps({'poses':res,'pass':ok},indent=1));sys.exit(0 if ok else 1)
asyncio.run(main())
