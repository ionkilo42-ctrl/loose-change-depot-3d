import asyncio, json, sys, time
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.prev.html'
SC='/workspace/cashier-3d/screens/prev/'
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1024,'height':640})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto(URL);await pg.evaluate('localStorage.clear()');await pg.reload();await pg.wait_for_timeout(1500)
    res['noGL']=await pg.evaluate('!!SIM.noGL')
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()")
    await pg.wait_for_timeout(2500);await pg.screenshot(path=SC+'01-entrance.png')
    # walking
    p0=await pg.evaluate('SIM.teleport(40,20,Math.PI,0),SIM.cam()')
    await pg.keyboard.down('w');await pg.wait_for_timeout(1200);await pg.keyboard.up('w')
    p1=await pg.evaluate('SIM.cam()');res['walk']={'from':p0,'to':p1,'moved':abs(p1[1]-p0[1])>1}
    # collision: face the right wall from 3ft, hold w 3 s
    await pg.evaluate('SIM.teleport(72,100,-Math.PI/2,0)')
    await pg.keyboard.down('w');await pg.wait_for_timeout(3000);await pg.keyboard.up('w')
    c=await pg.evaluate('SIM.cam()');res['wallCollision']={'pos':c,'ok':c[0]<=76-0.69}
    # collision with gondola: inside aisle A03 walk sideways into shelf
    await pg.evaluate('SIM.teleport(%f,50,Math.PI,0)'%(7+3.3+6.6*2))
    await pg.keyboard.down('a');await pg.wait_for_timeout(2000);await pg.keyboard.up('a')
    c2=await pg.evaluate('SIM.cam()');res['shelfCollision']={'pos':c2,'ok':c2[0]>(7+3.3+6.6*2)-1.9}
    await pg.evaluate('SIM.teleport(%f,30,Math.PI,0)'%(7+3.3+6.6*2));await pg.wait_for_timeout(1200);await pg.screenshot(path=SC+'02-aisle.png')
    # fps
    f=[];
    for i in range(4): await pg.wait_for_timeout(1100); f.append(await pg.evaluate('SIM.fps()'))
    res['fps_swiftshader_1024x640']=f
    # scripted stocking
    out=await pg.evaluate(r"""()=>{const S=SIM,st=S.store,log=[];const a0=st.audit();
      S.newTask();const t=S.ui.task;const rt=t.rtId;let p=S.rtPos(rt);log.push('rt at '+p);
      // stand south... approach from the side and grab
      S.teleport(p[0]+3,p[1],0,0);let h=S.lookAt(p[0],3,p[1]);log.push('aim '+(h&&h.type));S.act();log.push('held '+S.ui.heldRt);
      // push: teleport is fine for scripted test; walk the rt out through door to sales floor near aisle of first line
      // test exit-route hazard: park in egress
      S.teleport(33,124,Math.PI,0);S.act();const hz=st.state.hazards.filter(h=>h.type==='rt-egress').length;log.push('egress hazards '+hz);
      p=S.rtPos(rt);S.teleport(p[0],p[1]-3,Math.PI,0);S.lookAt(p[0],3,p[1]);S.act();log.push('regrab '+S.ui.heldRt);
      const ln0=t.lines[0];const loc0=st.locs[ln0.locId];
      S.teleport(33,106,Math.PI,0);S.act();log.push('parked hazards now '+st.state.hazards.filter(h=>h.type==='rt-egress').length);
      let wrong=0,steps=[];
      for(const ln of t.lines){p=S.rtPos(rt);S.teleport(p[0],p[1]-2.5,Math.PI,0);S.lookAt(p[0],3,p[1]);S.act();
        if(!S.ui.held){steps.push('no take '+ln.name);break}
        const sku=S.ui.held.sku,L=S.lineFor(sku);
        // first a deliberate wrong place for line 0
        if(ln===t.lines[0]){const ids=st.assign[sku];const other=Object.keys(st.locs).find(id=>st.locs[id].kind==='face'&&st.locs[id].zone==='sales'&&ids.indexOf(id)<0);S.lookAtLoc(other);S.act();wrong++}
        const hh=S.lookAtLoc(L.locId);S.act();
        if(S.ui.held&&S.ui.held.stage==='left'){const pv=S.ui.held.pv;
          if(pv.partial>0&&pv.skyOk){window._sky=(window._sky||0)+1;const top=st.assign[sku].top;S.lookAtLoc(top);S.act()}
          if(S.ui.held){window._rack=(window._rack||0)+1;const r=S.racks[1];S.teleport(r.x0-2.5,120,-Math.PI/2,0);S.lookAt(r.x0,3,120);S.act()}}
        steps.push(L.name+':'+(S.ui.doneLines[sku]?'ok':'FAIL'))}
      const b=S.baler;S.teleport((b.x0+b.x1)/2,b.z0-3,Math.PI,0);S.lookAt((b.x0+b.x1)/2,2,b.z0);S.act();
      return {skyPlacements:window._sky||0,rackPlacements:window._rack||0,log,steps,wrong,mistakes:S.ui.mistakes,mlog:S.ui.mistakeLog,finished:t.finished,audit0:a0,audit:st.audit(),rtLeft:st.state.rolltainers.filter(r=>r.id===rt).length,cardboard:st.state.cardboard,hazards:st.state.hazards.map(h=>h.type)}}""")
    res['stocking']=out
    await pg.wait_for_timeout(800);await pg.screenshot(path=SC+'03-after-stocking.png')
    # look at a stocked shelf for screenshot
    await pg.evaluate("SIM.lookAtLoc(SIM.ui.task.lines[0].locId,3)");await pg.wait_for_timeout(900);await pg.screenshot(path=SC+'04-shelf-hud.png')
    await pg.evaluate("SIM.teleport(30,104,Math.PI*0.97,0)");await pg.wait_for_timeout(900);await pg.screenshot(path=SC+'05-backroom-door.png')
    # persistence: reload, same state
    await pg.evaluate('SIM.save()');d1=await pg.evaluate('SIM.store.state.cardboard+":"+SIM.ui.completed')
    keys=await pg.evaluate('Object.keys(localStorage)')
    await pg.reload();await pg.wait_for_timeout(1500);d2=await pg.evaluate('SIM.store.state.cardboard+":"+SIM.ui.completed')
    res['persist']={'before':d1,'after':d2,'keys':keys,'auditAfterReload':await pg.evaluate('SIM.store.audit()')}
    # low quality fps
    await pg.evaluate("SIM.enter();document.getElementById('oLow').click()");f=[]
    for i in range(3): await pg.wait_for_timeout(1100); f.append(await pg.evaluate('SIM.fps()'))
    res['fps_low']=f
    await b.close()
  res['consoleErrors']=errs
  print(json.dumps(res,indent=1))
asyncio.run(main())
