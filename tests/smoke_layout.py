# Layout smoke test for the store 23073 walkthrough (v2, geometry from the wall plan photos).
# Loads index.html, checks console errors, counts vs plan, overall dimensions, partition/rooms, overlaps, aisle widths,
# collision, stocked shelves by category, then writes screenshots to screens/ and the plan-vs-model comparison image.
import asyncio, json, base64, io
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html'; SC='/workspace/cashier-3d/screens/'
EXPECT={'gondolas':14,'islands':6,'backWallSections':26,'leftWallSections':11,'rightCoolerDoors':21,'frontCoolerDoors':15,'registers':3,'endcaps':40,'rooms':5}
PLAN_AISLE=4.2   # clear width drawn on the plan between 30" gondola bodies (printed callouts say 4'-6"; see PLAN-MEASUREMENTS.md)
# expected stock type per label keyword (category -> product shape family)
CAT={'Cat food':'cat food','Dog food':'dog food','Soda':'soda','Water':'water','Laundry detergent':'laundry','Bath tissue':'bath tissue','Paper towels':'paper towels',
     'Diapers':'diapers','Cereal':'cereal','Cough-cold':'cough-cold','Hair care':'hair care','Core toys':'toys','Party goods':'party','Greeting cards':'greeting cards','Cookware':'cookware',
     'Bagged candy':'candy','Juice':'juice/drink mix','Prepared food':'canned meat','Condiments':'condiments','Crackers':'crackers','Cleaning products':'cleaning','Automotive':'automotive','Meat snacks':'meat snacks/popcorn','Nuts':'nuts','Expanded snacks':'expanded snacks'}
async def shot(pg,js,path,wait=2500):
  await pg.evaluate('STORE3D.setLow(false)');await pg.evaluate(js);await pg.wait_for_timeout(wait);await pg.screenshot(path=path);await pg.evaluate('STORE3D.setLow(true)');await pg.wait_for_timeout(1500)
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':760})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    res['noGL']=await pg.evaluate('STORE3D.noGL()')
    c=await pg.evaluate('STORE3D.counts');res['counts']=c
    res['countsOk']={k:(c.get(k)==v) for k,v in EXPECT.items()}
    dims=await pg.evaluate('STORE3D.dims');res['dims']=dims
    res['dimsOk']=abs(dims['W']-107.3333)<0.01 and abs(dims['D']-68.5)<0.01 and dims['BX0']<-20
    g=await pg.evaluate('STORE3D.geometry')
    rooms={r['id']:r for r in g['rooms']}
    res['roomsOk']=all(k in rooms for k in ('stock','rr1','rr2','break','office')) and all(rooms[k]['x1']<=0 for k in rooms) \
      and rooms['break']['y0']==0 and rooms['office']['y0']==0 and rooms['rr1']['y0']>rooms['break']['y1'] and rooms['stock']['y0']>=rooms['rr1']['y1']-0.01
    res['partitionOk']=g['partition']['x']==0 and await pg.evaluate('STORE3D.hits(-0.1,30)') and not await pg.evaluate('STORE3D.hits(-0.6,63)')  # wall solid, staff door walkable
    res['overlaps']=await pg.evaluate('STORE3D.overlaps()')
    res['runLengths']=await pg.evaluate('STORE3D.runs.filter(r=>r.scaled).map(r=>r.owner+" "+r.face)')
    res['aisleClear']=await pg.evaluate('''(()=>{const A=STORE3D.aisles,o=[];for(let i=1;i<A.length;i++)o.push(+(A[i].x0-A[i-1].x1).toFixed(3));return o})()''')
    res['g14ToCooler']=await pg.evaluate('+(STORE3D.geometry.coolers.right.x0-STORE3D.aisles[13].x1).toFixed(3)')
    res['islandRowClear']=await pg.evaluate('''(()=>{const I=STORE3D.fixtures.filter(f=>f.kind=="island"),o=[];I.forEach(a=>I.forEach(b=>{if(b.y0>a.y1&&a.x0<b.x1&&b.x0<a.x1)o.push(+(b.y0-a.y1).toFixed(3))}));return Math.min(...o)})()''')
    res['aisleOk']=min(res['aisleClear'])>=PLAN_AISLE-1e-3 and res['islandRowClear']>=PLAN_AISLE-1e-3 and res['g14ToCooler']>=PLAN_AISLE-1e-3
    # stock: every run non-empty, category mapping
    runs=await pg.evaluate('STORE3D.runs.map(r=>({o:r.owner+" "+r.face,n:r.stock}))');res['emptyRuns']=[r['o'] for r in runs if r['n']<=0]
    st=await pg.evaluate('STORE3D.stockTypes()');bad=[]
    for k,v in st.items():
      for kw,t in CAT.items():
        if k.split(': ',1)[1].lower().startswith(kw.lower()) and v!=t: bad.append(k+' -> '+v+' (want '+t+')')
    res['stockCategoryMismatches']=bad;res['stockOk']=not res['emptyRuns'] and not bad and c['stockItems']>5000
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()")
    await pg.wait_for_timeout(600)
    await shot(pg,'STORE3D.teleport(43.25,1.5,0.05,0)',SC+'01-entrance.png')
    p0=await pg.evaluate('STORE3D.cam()');await pg.keyboard.down('w');await pg.wait_for_timeout(2500)  # software GL runs ~5 fps (dt capped at 0.1 s);await pg.keyboard.up('w')
    p1=await pg.evaluate('STORE3D.cam()');res['walk']={'from':p0,'to':p1,'ok':p1[1]-p0[1]>1}
    g10=await pg.evaluate('STORE3D.fixtures.filter(f=>f.id=="G10")[0]');g9=await pg.evaluate('STORE3D.fixtures.filter(f=>f.id=="G9")[0]')
    ax=(g9['x1']+g10['x0'])/2
    await pg.evaluate(f'STORE3D.teleport({ax},45,0,0)');await pg.keyboard.down('d');await pg.wait_for_timeout(1500);await pg.keyboard.up('d')
    cc=await pg.evaluate('STORE3D.cam()');res['shelfCollision']={'pos':cc,'ok':cc[0]<g10['x0']}
    await pg.evaluate(f'STORE3D.teleport({ax},{g9["y0"]-2},-0.05,0)');await pg.keyboard.press('w');await pg.keyboard.down('w')
    for _ in range(40):
      await pg.wait_for_timeout(500)
      if (await pg.evaluate('STORE3D.cam()'))[1]>=g9['y1']:break
    await pg.keyboard.up('w')  # walk until the aisle end (frame-rate independent under software GL); sprint = double-tap W (Minecraft keys)
    wc=await pg.evaluate('STORE3D.cam()');res['aisleWalk']={'pos':wc,'needY':g9['y1'],'ok':wc[1]>=g9['y1']}
    res['fov']=await pg.evaluate('STORE3D.camFov()');res['near']=await pg.evaluate('STORE3D.camNear()')
    await shot(pg,f'STORE3D.teleport({ax},29,0,0)',SC+'02-aisle.png')
    await pg.evaluate(f'STORE3D.teleport({g10["x1"]+1.2},43,Math.PI/2+0.3,-0.05)');await pg.wait_for_timeout(400);res['facing_catfood']=await pg.evaluate('STORE3D.facing()')
    res['catfoodOk']='Cat food' in (res['facing_catfood'] or '')
    await shot(pg,f'STORE3D.teleport({g10["x1"]+1.5},40,Math.PI/2+0.45,-0.12)',SC+'06-catfood-shelf.png')
    await shot(pg,'STORE3D.teleport(100.5,22,-1.1,0)',SC+'04-cooler-wall.png')
    await shot(pg,'STORE3D.teleport(100,63.5,1.35,0.05)',SC+'05-back-wall.png')
    await shot(pg,'STORE3D.teleport(70,6.5,-0.6,-0.02)',SC+'07-islands-front-coolers.png')
    await shot(pg,'STORE3D.teleport(4.5,12,1.75,0)',SC+'10-front-left-rooms.png')
    await shot(pg,'STORE3D.teleport(-6,10.9,Math.PI/2,0)',SC+'11-staff-hall.png')
    await shot(pg,'STORE3D.teleport(5,63,1.45,0)',SC+'12-stockroom-door.png')
    # walk through the STAFF ONLY door into the stockroom
    await pg.evaluate('STORE3D.teleport(2.2,63.1,Math.PI/2,0)');await pg.keyboard.down('w')
    for _ in range(30):
      await pg.wait_for_timeout(400)
      if (await pg.evaluate('STORE3D.cam()'))[0]<-1.5:break
    await pg.keyboard.up('w')
    sp=await pg.evaluate('STORE3D.cam()');res['stockDoorWalk']={'pos':sp,'ok':sp[0]<-1}
    await pg.wait_for_timeout(500);await pg.screenshot(path=SC+'13-stockroom.png')
    await pg.evaluate('STORE3D.teleport(52,24,0,0)');await pg.keyboard.press('m');await pg.wait_for_timeout(700);await pg.screenshot(path=SC+'03-plan-view.png')
    await pg.keyboard.press('o');await pg.wait_for_timeout(900);await pg.screenshot(path=SC+'03b-plan-view-photo-overlay.png');await pg.keyboard.press('o');await pg.keyboard.press('m')
    await pg.keyboard.press('p');await pg.wait_for_timeout(1200);await pg.screenshot(path=SC+'08-birds-eye.png')
    await pg.keyboard.press('o');await pg.wait_for_timeout(1500);await pg.screenshot(path=SC+'08b-birds-eye-overlay.png');await pg.keyboard.press('o');await pg.keyboard.press('p')
    await shot(pg,'STORE3D.teleport(70,20.3,-Math.PI/2,0)',SC+'09-island-aisle.png')
    f=[]
    for i in range(3): await pg.wait_for_timeout(1100); f.append(await pg.evaluate('STORE3D.fps()'))
    res['fps_swiftshader_1280x760_low_auto']=f
    await pg.evaluate('STORE3D.setLow(false)');f=[]
    for i in range(2): await pg.wait_for_timeout(1100); f.append(await pg.evaluate('STORE3D.fps()'))
    res['fps_swiftshader_full_quality']=f;await pg.evaluate('STORE3D.setLow(true)')
    # model plan rendered at the same feet bounds as the rectified photo crop, for the side-by-side
    data=await pg.evaluate('''(()=>{const c=document.createElement("canvas");c.width=1600;c.height=1000;STORE3D.drawPlanTo(c,false);return c.toDataURL("image/png")})()''')
    open('/tmp/modelplan.png','wb').write(base64.b64decode(data.split(',')[1]))
    await b.close()
  res['consoleErrors']=errs
  res['pass']=(not errs) and all(res['countsOk'].values()) and res['dimsOk'] and res['roomsOk'] and res['partitionOk'] and not res['overlaps'] and res['walk']['ok'] and res['shelfCollision']['ok'] \
     and not res['noGL'] and res['catfoodOk'] and res['aisleOk'] and res['aisleWalk']['ok'] and res['stockOk'] and res['stockDoorWalk']['ok']
  open('/workspace/cashier-3d/tests/smoke-result.json','w').write(json.dumps(res,indent=1));print(json.dumps({k:v for k,v in res.items() if k not in('counts',)},indent=0)[:3000]);print(res['counts'])
asyncio.run(main())
