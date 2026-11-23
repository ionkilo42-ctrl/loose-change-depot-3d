"""Cashier mode layout. Phones (touch + small viewport): the register sim iframe covers 100% of the viewport, the 3D canvas/HUD/touch
controls are hidden, Exit stays visible, sim is tappable, and the layout re-evaluates on resize. Desktop: unchanged side panel with
the 3D store (customers) visible on the left."""
import asyncio,json,sys
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
URL='file:///workspace/cashier-3d/index.html'
PROBE="""(()=>{const f=document.getElementById('simframe'),r=f.getBoundingClientRect(),W=innerWidth,H=innerHeight,cv=[...document.querySelectorAll('body > canvas, #c')][0]||document.querySelector('canvas');
 let hits=0,tot=0,other=[];for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const x=Math.min(W-1,W*i/10),y=Math.min(H-1,H*j/10);const e=document.elementFromPoint(x,y);tot++;if(e===f||e&&e.id==='leaveReg')hits++;else if(other.length<4)other.push(e&&(e.id||e.tagName))}
 const lb=document.getElementById('leaveReg'),lr=lb.getBoundingClientRect();let inner={};try{const d=f.contentDocument.documentElement;inner={zoom:d.style.zoom,sw:d.scrollWidth,cw:d.clientWidth,buttons:f.contentDocument.querySelectorAll('button').length}}catch(e){inner={err:String(e)}}
 return {vw:W,vh:H,frame:[r.left,r.top,r.width,r.height],cover:+(Math.max(0,Math.min(r.right,W)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,H)-Math.max(r.top,0))/(W*H)).toFixed(4),
  pointsOnSim:hits+'/'+tot,other,canvasVisible:cv?getComputedStyle(cv).visibility!=='hidden'&&cv.getBoundingClientRect().width>0:false,simfull:document.body.classList.contains('simfull'),
  exit:{visible:getComputedStyle(lb).display!=='none'&&getComputedStyle(lb).visibility!=='hidden',inView:lr.left>=0&&lr.top>=0&&lr.right<=W&&lr.bottom<=H,rect:[lr.left,lr.top,lr.width,lr.height]},inner,cashier:STORE3D.cashier()}})()"""
async def enter(pg,touch):
  await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')")
  if touch:await pg.tap('#go')
  else:await pg.click('#go')
  await pg.wait_for_timeout(600);await pg.evaluate("document.exitPointerLock&&document.exitPointerLock();STORE3D.enterRegister(1)");await pg.wait_for_timeout(2500)
async def main():
  res={};ok=True;errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for name,(w,h) in {'iphone13':(844,390),'pixel7':(915,412),'se':(667,375)}.items():
      ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,is_mobile=True,has_touch=True,user_agent=UA);pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(URL+'?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000);await enter(pg,True)
      r=await pg.evaluate(PROBE);await pg.screenshot(path=f'screens/98-mobile-cashier-{name}-{w}x{h}.png')
      # sim must take taps: tap the first visible button inside the sim
      # tap 'Clock In' by its on-screen position (real touch hit-testing through the zoomed iframe); the menu must react
      fh=await pg.query_selector('#simframe');fd=await fh.content_frame();before=await fd.evaluate("document.body.innerText.length+'|'+document.querySelectorAll('button:not([hidden])').length")
      bb=await fd.evaluate("(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Clock In/.test(x.textContent));if(!b)return null;const r=b.getBoundingClientRect(),z=parseFloat(document.documentElement.style.zoom||1)||1;return [r.left,r.top,r.width,r.height,z]})()")
      fr0=await fh.bounding_box();tapped=False
      if bb:
        z=bb[4];import os
        await pg.touchscreen.tap(fr0['x']+(bb[0]+bb[2]/2)*z if False else fr0['x']+(bb[0]+bb[2]/2),fr0['y']+(bb[1]+bb[3]/2));await pg.wait_for_timeout(1200)
        after=await fd.evaluate("document.body.innerText.length+'|'+document.querySelectorAll('button:not([hidden])').length");tapped=after!=before
      r['simTap']=tapped
      if name=='iphone13':  # re-evaluate on resize/orientation: portrait-ish then back
        await pg.evaluate('document.fullscreenElement&&document.exitFullscreen()');await pg.wait_for_timeout(400);await pg.set_viewport_size({'width':915,'height':412});await pg.wait_for_timeout(800);r['afterResize']=(await pg.evaluate(PROBE))['cover']
      c=r['cover']>=0.999 and r['pointsOnSim']=='121/121' and not r['canvasVisible'] and r['simfull'] and r['exit']['visible'] and r['exit']['inView'] and r['inner'].get('sw',1)<=r['inner'].get('cw',0)+2 and r['simTap'] is True and r.get('afterResize',1)>=0.999
      # exit works
      await pg.locator('#leaveReg').tap();await pg.wait_for_timeout(600);ex=await pg.evaluate("[STORE3D.cashier(),document.body.classList.contains('simfull')]");r['afterExit']=ex;c=c and ex==[None,False]
      r['pass']=c;ok=ok and c;res[name]=r;await ctx.close()
    ctx=await b.new_context(viewport={'width':1280,'height':800});pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(URL+'?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000);await enter(pg,False)
    r=await pg.evaluate(PROBE);await pg.screenshot(path='screens/98-desktop-cashier-1280x800.png')
    fw=min(0.56*1280,900);c=abs(r['frame'][2]-max(420,fw))<2 and abs(r['frame'][0]-(1280-r['frame'][2]))<2 and r['frame'][3]>=799 and r['canvasVisible'] and not r['simfull'] and 0.4<r['cover']<0.7
    r['pass']=c;ok=ok and c;res['desktop']=r;await b.close()
  ok=ok and not errs;res['errors']=errs;res['pass']=ok;print(json.dumps(res,indent=1));sys.exit(0 if ok else 1)
asyncio.run(main())
