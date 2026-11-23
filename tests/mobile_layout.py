"""Phone landscape layout: no two visible touch controls / HUD / minimap overlap and all sit inside the viewport (with the View menu
closed and open), at 667x375, 844x390, 915x412 and Safari-toolbar heights (844x370, 844x340). The help/start overlay scrolls and its
Enter button stays reachable."""
import asyncio,json,sys
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
SEL="#hud,#mini,#joy,#mMenu,#mbtns button,#mviews button,#leaveReg"
PROBE="""(()=>{const S=%r,els=[...document.querySelectorAll(S)].filter(e=>{const cs=getComputedStyle(e),r=e.getBoundingClientRect();return cs.display!=='none'&&cs.visibility!=='hidden'&&r.width>0&&r.height>0});
 const R=els.map(e=>{const r=e.getBoundingClientRect();return [e.id||e.parentElement.id+'>'+e.textContent.trim(),r.left,r.top,r.right,r.bottom]});const W=innerWidth,H=innerHeight,ov=[],out=[];
 for(let i=0;i<R.length;i++){const a=R[i];if(a[1]<-0.5||a[2]<-0.5||a[3]>W+0.5||a[4]>H+0.5)out.push(a[0]);for(let j=i+1;j<R.length;j++){const b=R[j];if(a[0].startsWith(b[0]+'>')||b[0].startsWith(a[0]+'>'))continue;
  if(Math.min(a[3],b[3])-Math.max(a[1],b[1])>1&&Math.min(a[4],b[4])-Math.max(a[2],b[2])>1)ov.push(a[0]+' x '+b[0])}}return {names:R.map(r=>r[0]),n:R.length,overlaps:ov,outside:out}})()"""%SEL
async def main():
  res={};ok=True
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for w,h in [(667,375),(844,390),(915,412),(844,370),(844,340)]:
      ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,user_agent=UA);pg=await ctx.new_page()
      await pg.goto('file:///workspace/cashier-3d/index.html?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
      st=await pg.evaluate("(()=>{const s=document.getElementById('start'),g=document.getElementById('go');s.scrollTop=s.scrollHeight;const r=g.getBoundingClientRect();return {scrollable:getComputedStyle(s).overflowY,goVisible:r.bottom<=innerHeight+1&&r.top>=0}})()")
      await pg.evaluate("localStorage.setItem('store23073_ftue_done','1')");await pg.tap('#go');await pg.wait_for_timeout(700)
      await pg.evaluate("document.fullscreenElement&&document.exitFullscreen();var c=document.getElementById('coach');if(c)c.style.display='none'")
      a=await pg.evaluate(PROBE);await pg.tap('#mMenu');await pg.wait_for_timeout(200);o=await pg.evaluate(PROBE)
      if (w,h)==(844,390):await pg.screenshot(path='screens/99-mobile-controls-menu-844x390.png')
      await pg.tap('#mMenu');await pg.wait_for_timeout(200)
      if (w,h)==(844,390):await pg.screenshot(path='screens/99-mobile-controls-844x390.png')
      c=not a['overlaps'] and not a['outside'] and not o['overlaps'] and not o['outside'] and a['n']>=9 and st['goVisible'] and st['scrollable'] in ('auto','scroll')
      res[f'{w}x{h}']={'closed':a,'menu':o,'start':st,'pass':c};ok=ok and c;await ctx.close()
    await b.close()
  res['pass']=ok;print(json.dumps(res,indent=1));sys.exit(0 if ok else 1)
asyncio.run(main())
