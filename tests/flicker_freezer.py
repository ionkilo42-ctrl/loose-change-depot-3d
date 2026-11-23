"""Flicker probe (z-fight regression): renders the freezer wall and the storefront from several poses, nudges the camera 0.003 ft,
diffs the frames and keeps only solid blobs (MinFilter 7 removes the thin edge shifts every move causes). Z-fighting shows up as blobs.
PASS if total blob pixels <= 40."""
import asyncio,io,sys,json
from playwright.async_api import async_playwright
from PIL import Image,ImageChops,ImageFilter
POSES=[(100,33.8,-1.95,-0.45),(100,20,-1.7,-0.35),(100,48,-1.4,-0.4),(98,10,-2.2,-0.3),(43,-14,0,0.05),(66,12,3.14159,-0.15)]
async def main():
  out={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1000,'height':600});pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto('file:///workspace/cashier-3d/index.html?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')");await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock();STORE3D.setLow(false);document.getElementById('coach').style.display='none'")
    for k,(x,y,yaw,pit) in enumerate(POSES):
      ims=[]
      for d in (0,0.003):
        await pg.evaluate(f"STORE3D.teleport({x+d},{y+d},{yaw},{pit})");await pg.wait_for_timeout(1600)
        ims.append(Image.open(io.BytesIO(await pg.screenshot(clip={'x':0,'y':110,'width':1000,'height':420}))).convert('L'))
      df=ImageChops.difference(ims[0],ims[1]).point(lambda v:255 if v>40 else 0).filter(ImageFilter.MinFilter(7))
      n=sum(1 for v in df.getdata() if v);out[str((x,y))]=n
      if n:df.save(f'/tmp/blob{k}.png')
    await b.close()
  tot=sum(out.values());print(json.dumps({'blobs':out,'total':tot,'errors':errs}));print('PASS' if tot<=40 and not errs else 'FAIL');sys.exit(0 if tot<=40 and not errs else 1)
asyncio.run(main())
