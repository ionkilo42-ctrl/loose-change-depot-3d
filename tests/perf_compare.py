"""Performance vs the recorded v9 baseline (tests/ref/baseline.html, pre-optimisation). Same machine, same browser, run back to back.
Mobile emulation (iPhone 13 landscape, touch, 4x CPU throttle) and desktop 1280x800. Measures draw calls, triangles, textures,
geometries, JS heap, median/p95 frame interval (walking a fixed path), time to ready and the longest main-thread block during startup.
PASS = current build is better than baseline on draw calls, textures, geometries, and startup longest block, and not worse (+10%)
on frame time and heap. No fixed draw-call threshold."""
import asyncio,json,sys,os,statistics
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
REF='file://'+os.path.join(os.path.dirname(os.path.abspath(__file__)),'ref','baseline.html');CUR='file:///workspace/cashier-3d/index.html'
INIT="""window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(e.duration)}).observe({type:'longtask',buffered:true})}catch(e){}window.__t0=performance.now();"""
async def measure(b,url,mobile):
  ctx=await (b.new_context(viewport={'width':844,'height':390},is_mobile=True,has_touch=True,user_agent=UA,device_scale_factor=3) if mobile else b.new_context(viewport={'width':1280,'height':800}))
  pg=await ctx.new_page();await pg.add_init_script(INIT);cdp=await ctx.new_cdp_session(pg)
  if mobile:await cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
  await pg.goto(url+'?tutorial=0');await pg.wait_for_function("window.STORE3D&&STORE3D.info&&STORE3D.info()&&STORE3D.info().calls>0&&!document.querySelector('#go').disabled",timeout=180000,polling=200)
  ready=await pg.evaluate("performance.now()");lt=await pg.evaluate("window.__lt.slice()")
  await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')")
  if mobile:await pg.tap('#go')
  else:await pg.click('#go')
  await pg.evaluate("document.exitPointerLock&&document.exitPointerLock();document.fullscreenElement&&document.exitFullscreen();var c=document.getElementById('coach');if(c)c.style.display='none'")
  await pg.evaluate("STORE3D.teleport(43.25,8,0,0)");await pg.wait_for_timeout(1500)
  # time per RENDERED frame while walking (the optimised build may skip rAF ticks under its frame cap, so count real renders)
  ft=await pg.evaluate("""new Promise(res=>{const t=[];const R=()=>STORE3D.perf?STORE3D.perf().rendered:null;let last=performance.now(),r0=R(),i=0;STORE3D.ui.joy=[0,1];
    function f(now){const r=R();if(r===null||r!==r0){t.push(now-last);last=now;r0=r;i++}if(i<60&&t.length<400)requestAnimationFrame(f);else{STORE3D.ui.joy=null;res(t.slice(5))}}requestAnimationFrame(f)})""")
  info=await pg.evaluate("Object.assign({},STORE3D.info(),{heap:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null})")
  calls=[]
  for pose in [(43.25,8,0,0),(16.9,49.5,1.2,-0.15),(100,33.8,-1.95,-0.45),(43,40,0.3,0)]:
    await pg.evaluate(f"STORE3D.teleport({pose[0]},{pose[1]},{pose[2]},{pose[3]})");await pg.wait_for_timeout(700);calls.append(await pg.evaluate("STORE3D.info().calls"))
  await ctx.close()
  ft.sort();return {'readyMs':round(ready),'longestBlockMs':round(max(lt) if lt else 0),'longTasks':len(lt),'frameMedMs':round(statistics.median(ft),1),'frameP95Ms':round(ft[int(len(ft)*0.95)],1),
    'calls':info['calls'],'callsMax':max(calls),'callsAvg':round(sum(calls)/len(calls)),'tris':info['tris'],'textures':info['tex'],'geometries':info['geo'],'heapMB':info['heap']}
async def main():
  out={};ok=True
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info'])
    for mode in ('mobile','desktop'):
      base=await measure(b,REF,mode=='mobile');cur=await measure(b,CUR,mode=='mobile')
      chk={'calls':cur['callsAvg']<base['callsAvg'],'textures':cur['textures']<base['textures'],'geometries':cur['geometries']<base['geometries'],
           'startupBlock':cur['longestBlockMs']<base['longestBlockMs'],'frame':cur['frameMedMs']<=base['frameMedMs']*1.1,'heap':(cur['heapMB'] or 0)<=(base['heapMB'] or 0)*1.1+2}
      out[mode]={'baseline':base,'current':cur,'checks':chk};ok=ok and all(chk.values())
    await b.close()
  out['pass']=ok;print(json.dumps(out,indent=1));json.dump(out,open('/workspace/cashier-3d/tests/perf-result.json','w'),indent=1);sys.exit(0 if ok else 1)
asyncio.run(main())
