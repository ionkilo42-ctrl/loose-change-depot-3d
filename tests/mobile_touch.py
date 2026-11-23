"""Phone test: iPhone-13-like landscape 844x390 (hasTouch, isMobile). Touch UI present, joystick + look at the same time (multi-touch via CDP),
pinch zoom, crouch button, FTUE shows for touch, enter cashier mode by touch (Use), tap in the register UI, leave; portrait shows the rotate overlay.
Fails on console errors. Screenshots: screens/96-mobile-*.png"""
import asyncio,json,sys
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html';SC='/workspace/cashier-3d/screens/'
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
async def touch(cdp,typ,pts):await cdp.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in pts]})
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ctx=await b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,is_mobile=True,has_touch=True,user_agent=UA)
    pg=await ctx.new_page();cdp=await ctx.new_cdp_session(pg)
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    res['mobile']=await pg.evaluate('STORE3D.ui.mobile');res['low']=await pg.evaluate('STORE3D.ui.low')
    await pg.tap('#go');await pg.wait_for_timeout(800)
    res['ui']=await pg.evaluate("['joy','lookpad','mbtns','mMenu','mCrouch','mRun','mJump','mUse'].map(id=>{const e=document.getElementById(id);return [id,!!e&&e.getBoundingClientRect().width>0]})")
    res['rot_hidden']=await pg.evaluate("getComputedStyle(document.getElementById('rot')).display==='none'")
    res['ftue']=await pg.evaluate("document.getElementById('coach').style.display!=='none'")
    await pg.screenshot(path=SC+'96-mobile-ftue.png')
    await pg.evaluate('STORE3D.teleport(44.9,30,0,0)');await pg.wait_for_timeout(300)
    p0=await pg.evaluate('STORE3D.cam()')
    j=await pg.evaluate("(()=>{const r=document.getElementById('joy').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    jx,jy=j;lx,ly=620,200
    await touch(cdp,'touchStart',[(0,(jx,jy)),(1,(lx,ly))])
    for k in range(1,13):
      await touch(cdp,'touchMove',[(0,(jx,jy-min(50,k*8))),(1,(lx-k*6,ly))]);await pg.wait_for_timeout(120)
    await pg.wait_for_timeout(1200);await pg.screenshot(path=SC+'96-mobile-walking.png')
    await touch(cdp,'touchEnd',[]);await pg.wait_for_timeout(500)
    p1=await pg.evaluate('STORE3D.cam()');res['move']={'from':p0,'to':p1}
    moved=abs(p1[0]-p0[0])+abs(p1[1]-p0[1])>1;looked=abs(p1[2]-p0[2])>0.05
    # pinch zoom on the look side
    await touch(cdp,'touchStart',[(0,(560,200)),(1,(700,200))])
    for k in range(1,8):await touch(cdp,'touchMove',[(0,(560-k*12,200)),(1,(700+k*12,200))]);await pg.wait_for_timeout(60)
    await touch(cdp,'touchEnd',[]);zf=await pg.evaluate('STORE3D.ui.zoomFov');res['pinchZoomFov']=zf
    await pg.evaluate('STORE3D.zoomReset()')
    await pg.tap('#mCrouch');await pg.wait_for_timeout(1500);res['crouchEye']=await pg.evaluate('STORE3D.eye()');await pg.tap('#mCrouch')
    # cashier by touch
    await pg.evaluate('STORE3D.teleport(29.2,5.2,0,0)');await pg.wait_for_timeout(500)
    await pg.tap('#mUse');await pg.wait_for_timeout(3000);res['cashier']=await pg.evaluate('STORE3D.cashier()')
    fr=[f for f in pg.frames if f!=pg.main_frame][0]
    await fr.tap('#tEndless');await pg.wait_for_timeout(800)
    res['simZoom']=await fr.evaluate('document.documentElement.style.zoom')
    res['touchUIHiddenInCashier']=await pg.evaluate("getComputedStyle(document.getElementById('joy')).display==='none'")
    await pg.screenshot(path=SC+'96-mobile-cashier.png')
    await pg.tap('#leaveReg');await pg.wait_for_timeout(800);res['left']=await pg.evaluate('STORE3D.cashier()')
    await pg.screenshot(path=SC+'96-mobile-landscape.png')
    await pg.evaluate('document.exitFullscreen&&document.fullscreenElement&&document.exitFullscreen()');await pg.wait_for_timeout(500)
    await pg.set_viewport_size({'width':390,'height':844});await pg.wait_for_timeout(800)
    res['rot_portrait']=await pg.evaluate("getComputedStyle(document.getElementById('rot')).display!=='none'")
    await pg.screenshot(path=SC+'96-mobile-portrait.png')
    await b.close()
  res['errors']=errs
  checks={'touch_detected':res['mobile'],'auto_low':res['low'],'ui_present':all(v for _,v in res['ui']),'landscape_ok':res['rot_hidden'],'ftue':res['ftue'],
    'joystick_move':moved,'look_drag_same_time':looked,'pinch_zoom':bool(zf) and zf<70,'crouch_btn':abs((res['crouchEye'] or 0)-3.4)<0.3,
    'cashier_touch':res['cashier']==1,'sim_scaled':bool(res['simZoom']),'controls_hidden_in_cashier':res['touchUIHiddenInCashier'],'leave':res['left'] is None,'portrait_overlay':res['rot_portrait'],'no_errors':not errs}
  res['checks']=checks;res['pass']=all(checks.values());print(json.dumps(res,indent=1));sys.exit(0 if res['pass'] else 1)
asyncio.run(main())
