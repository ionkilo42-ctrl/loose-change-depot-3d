"""Rebrand guard: the built index.html (3D build + embedded register sim) must not contain the old brand or its store brand/trade
strings; the live page's STORE_BRAND is Loose Change Depot and the register sim's text is clean."""
import asyncio,json,re,sys
from playwright.async_api import async_playwright
BAD=re.compile(r'dollar\s*general|dollargeneral|DG Market|bucksworth|south jersey|clover valley|dg-research',re.I)
async def main():
  html=open('/workspace/cashier-3d/index.html',encoding='utf8').read();hits=[m.group(0) for m in BAD.finditer(html)]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///workspace/cashier-3d/index.html?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')");await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock();STORE3D.enterRegister(1)");await pg.wait_for_timeout(2500)
    live=await pg.evaluate("({brand:STORE_BRAND.name,title:document.title,start:document.getElementById('start').innerText.slice(0,80),sim:document.getElementById('simframe').contentDocument.body.innerText})")
    await pg.screenshot(path='screens/99-brand-register.png');await b.close()
  simbad=[m.group(0) for m in BAD.finditer(live['sim'])]
  ok=not hits and not simbad and live['brand']=='LOOSE CHANGE DEPOT' and 'Loose Change Depot' in live['title'] and not errs
  print(json.dumps({'builtHits':hits[:10],'simHits':simbad,'brand':live['brand'],'title':live['title'],'errors':errs,'pass':ok},indent=1));sys.exit(0 if ok else 1)
asyncio.run(main())
