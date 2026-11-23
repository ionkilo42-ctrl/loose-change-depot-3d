# Cashier-mode smoke test: walk up to register 1, press E (enters cashier mode with the embedded cashier simulator),
# clock in (Endless), ring up a customer by clicking the items on the belt, TOTAL, card payment, bagging -> sale complete,
# check the 3D customer walks to the counter and leaves with a bag, queue customers appear on the queue line, Esc leaves the register.
# Fails on any console error. Screenshots: screens/41..45.
import asyncio, json, sys
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html'; SC='/workspace/cashier-3d/screens/'
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':760})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()");await pg.evaluate('STORE3D.setLow(false)')
    await pg.evaluate('STORE3D.teleport(22,19.5,Math.PI-0.05,-0.12)');await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'41-register-area-AFTER.png')
    await pg.evaluate('STORE3D.teleport(20.8,4.0,0.12,-0.1)');await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'42-register-cashier-side.png')
    # walk up to register 1 and press E
    await pg.evaluate('STORE3D.teleport(29.2,5.2,0,0)');await pg.wait_for_timeout(400)
    res['near']=await pg.evaluate('STORE3D.nearRegister()');res['hint']='Press E' in await pg.inner_text('#hud')
    await pg.keyboard.press('e');await pg.wait_for_timeout(2500)
    res['enter']=await pg.evaluate('STORE3D.cashier()')
    fr=[f for f in pg.frames if f!=pg.main_frame][0]
    await fr.click('#tEndless');await pg.wait_for_timeout(500)
    # deterministic first customer (plain items, pays by card); the sim's own customer generator is used
    await fr.evaluate("""(()=>{const G=CSIM.G;const c=CSIM.genCustomer('regular');c.items=c.items.filter(x=>!x.it.age&&!x.it.plu&&!x.it.weighted&&!x.damaged&&!x.clear);if(!c.items.length)c.items=[CSIM.genCustomer('regular').items[0]];c.pay='card';c.coupons=[];c.toddler=false;c.wantSenior=false;c.hidden=null;G.queue=[c];G.nextCust=999})()""")
    await fr.click('#go');await pg.wait_for_timeout(1500)
    await pg.evaluate('STORE3D.simulateCustomers(12)');await pg.wait_for_timeout(1500)
    cust=await pg.evaluate('STORE3D.customers()');res['custAtCounter']=[c for c in cust if c['state']=='counter']
    await pg.screenshot(path=SC+'43-cashier-mode-HUD.png')
    n0=await fr.evaluate('CSIM.G.belt.length');scanned=0
    for i in range(15):
      items=await fr.query_selector_all('#belt .item')
      if not items: break
      await items[0].click();await pg.wait_for_timeout(350);scanned+=1
    res['scan']={'belt_before':n0,'clicked':scanned,'lines':await fr.evaluate('CSIM.G.lines.filter(l=>!l.void).length'),'belt_after':await fr.evaluate('CSIM.G.belt.length')}
    await pg.wait_for_timeout(600);res['posScreen']=await pg.evaluate('(STORE3D.simState()||{}).cur')
    await pg.screenshot(path=SC+'44-cashier-mode-scanned.png')
    await fr.click('#bTotal');await pg.wait_for_timeout(700)
    await fr.click('#cpGo');await pg.wait_for_timeout(3500)
    for k in range(40):
      if await fr.evaluate("!!document.querySelector('#modal [data-t]')"):
        pref=await fr.evaluate("(document.querySelector('#modal').innerText.match(/\"(Paper|Plastic)/)||[])[1]||'Plastic'")
        await fr.click(f"#modal [data-t='{pref.lower()}']");await fr.click("#modal [data-n='2']");await fr.click('#bgo');await pg.wait_for_timeout(1500);continue
      if await fr.evaluate('CSIM.G.st.served')>=1 and not await fr.evaluate('CSIM.G.modalOpen'): break
      if await fr.evaluate('CSIM.G.modalOpen'):
        bt=await fr.query_selector('#modal button.grn:not([disabled])')
        if bt: await bt.click()
      await pg.wait_for_timeout(700)
    res['sale']=await fr.evaluate("({served:CSIM.G.st.served,cur:!!CSIM.G.cur,phase:CSIM.G.phase})")
    await pg.wait_for_timeout(800);await pg.evaluate('STORE3D.simulateCustomers(1)')
    cust=await pg.evaluate('STORE3D.customers()');res['leaving']=[c for c in cust if c['state']=='leave']
    # queue: three more customers from the sim's generator walk in and line up on the queue line
    await fr.evaluate("(()=>{const G=CSIM.G;for(let i=0;i<3;i++)G.queue.push(CSIM.genCustomer('regular'));G.cur=null})()")
    await pg.wait_for_timeout(1500);await pg.evaluate('STORE3D.simulateCustomers(25)')
    cust=await pg.evaluate('STORE3D.customers()');res['queued']=[c for c in cust if c['state'] in('queue','counter')]
    # leave the register with Esc (pressed inside the register UI)
    await fr.focus('body');await pg.keyboard.press('Escape');await pg.wait_for_timeout(800)
    res['left']=await pg.evaluate('STORE3D.cashier()')
    res['iframeHidden']=await pg.evaluate("getComputedStyle(document.getElementById('simframe')).display==='none'")
    res['simPaused']=await fr.evaluate('CSIM.G.paused');res['focus']=await pg.evaluate('[document.activeElement&&document.activeElement.tagName,document.hasFocus()]')
    await pg.evaluate('STORE3D.teleport(27,22,Math.PI+0.25,-0.1)');await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'45-customers-in-queue.png')
    # free roam still works
    await pg.evaluate('STORE3D.teleport(44.9,40,0,0)');await pg.wait_for_timeout(300);p0=await pg.evaluate('STORE3D.cam()');await pg.keyboard.down('w');await pg.wait_for_timeout(2500);await pg.keyboard.up('w');p1=await pg.evaluate('STORE3D.cam()')
    res['freeRoam']=abs(p1[1]-p0[1])>0.5
    await b.close()
  res['errors']=errs
  res['pass']=(not errs) and res['near']==1 and res['hint'] and res['enter']==1 and res['scan']['lines']>=1 and res['scan']['belt_after']==0 and res['sale']['served']>=1 \
    and len(res['custAtCounter'])>=1 and len(res['leaving'])>=1 and len(res['queued'])>=2 and res['left'] is None and res['iframeHidden'] and res['simPaused'] and res['freeRoam']
  open('/workspace/cashier-3d/tests/cashier-result.json','w').write(json.dumps(res,indent=1));print(json.dumps(res,indent=1)[:2500])
  sys.exit(0 if res['pass'] else 1)
asyncio.run(main())
