"""Desktop: fluid movement (acceleration curve, deceleration inertia, wall slide, FOV kick, eased view transition) + FTUE coach marks
(fresh context shows it, trying a control advances it, Skip hides it, reload doesn't show it again, ?tutorial=1 forces it). Fails on console errors."""
import asyncio,json,sys
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html'
async def main():
  res={};errs=[];ok=True
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ctx=await b.new_context(viewport={'width':1280,'height':760});pg=await ctx.new_page()
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)+' '+str(e.stack)[:300]))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000);await pg.click('#go');await pg.wait_for_timeout(600)
    vis=lambda: pg.evaluate("(()=>{const c=document.getElementById('coach');return c&&c.style.display!=='none'&&getComputedStyle(c).opacity>0.05?c.innerText:null})()")
    res['ftue_first']=await vis()
    await pg.keyboard.down('w');await pg.wait_for_timeout(700);await pg.keyboard.up('w');await pg.wait_for_timeout(600)
    res['ftue_after_move']=await vis()
    await pg.evaluate('document.exitPointerLock&&document.exitPointerLock()');await pg.wait_for_timeout(300)
    await pg.click('#ftSkip');await pg.wait_for_timeout(700);res['ftue_after_skip']=await vis()
    await pg.reload();await pg.wait_for_timeout(2500);await pg.click('#go');await pg.wait_for_timeout(800);res['ftue_after_reload']=await vis()
    # motion, driven deterministically through the step function (60 fps steps)
    curve=await pg.evaluate("""(()=>{const S=STORE3D;S.teleport(44.9,40,0,0);S.ui.joy=[0,1];const v=[];for(let i=0;i<90;i++){S.stepSim(1/60);if(i%10==9)v.push(+Math.hypot(...S.motion.vel).toFixed(2))}
      S.ui.joy=null;S.stepSim(1/60);const after1=Math.hypot(...S.motion.vel);S.stepSim(1/60,60);const after60=Math.hypot(...S.motion.vel);return {accel:v,decel1:+after1.toFixed(2),decel60:+after60.toFixed(3)}})()""")
    res['curve']=curve
    acc=curve['accel'];good_acc=all(acc[i]<=acc[i+1]+1e-6 for i in range(len(acc)-1)) and acc[0]<4.0 and acc[-1]>4.3
    good_dec=curve['decel1']>0.5 and curve['decel60']<0.05
    # frame-rate independence: distance after 1 s at 20 fps vs 120 fps
    fi=await pg.evaluate("""(()=>{const S=STORE3D,d=[];[[1/20,20],[1/120,120]].forEach(([dt,n])=>{S.teleport(44.9,30,0,0);S.ui.joy=[0,1];S.stepSim(dt,n);d.push(S.cam()[1]-30)});S.ui.joy=null;S.stepSim(1/60,60);return d})()""")
    res['fps_indep']=fi;good_fi=abs(fi[0]-fi[1])<0.6
    # wall slide: push diagonally into the front wall from inside (x free, y blocked)
    ws=await pg.evaluate("""(()=>{const S=STORE3D;S.teleport(70,9,Math.PI,0);S.ui.joy=[0.7,0.7];S.stepSim(1/60,180);const p=S.cam();S.ui.joy=null;S.stepSim(1/60,60);return p})()""")
    res['wallslide']=ws
    good_ws=ws[0]<70-3 and ws[1]>3.6
    fov=await pg.evaluate("""(()=>{const S=STORE3D;S.teleport(44.9,30,0,0);const f0=S.camFov();S.ui.joy=[0,1];S.motion.run=true;S.stepSim(1/60,60);const f1=S.camFov();S.motion.run=false;S.ui.joy=null;S.stepSim(1/60,120);return [f0,f1,S.camFov()]})()""")
    res['fov']=fov;good_fov=fov[1]>fov[0]+2 and abs(fov[2]-fov[0])<0.5
    tr=await pg.evaluate("""(()=>{const S=STORE3D;S.teleport(44.9,30,0,0);S.stepSim(1/60,2);S.toggleTop();S.stepSim(1/60,1);const mid=S.camPose()[1];S.stepSim(1/60,90);const end=S.camPose()[1];S.toggleTop();S.stepSim(1/60,90);return [mid,end]})()""")
    res['transition']=tr;good_tr=6<tr[0]<100 and tr[1]>100
    # Minecraft keys: double-tap W sprint (within 300 ms), Shift crouch (hold)
    await pg.evaluate("STORE3D.teleport(44.9,30,0,0)")
    # double-tap timing driven in-page so slow software-GL frames can't skew it: 2nd press 100 ms after release -> sprint; 450 ms -> no sprint
    sp=await pg.evaluate("""(()=>{const M=STORE3D.motion,K=(t,k)=>window.dispatchEvent(new KeyboardEvent(t,{key:k}));const r=[];
      K('keydown','w');K('keyup','w');M.lastWUp=performance.now()-100;K('keydown','w');r.push(M.sprintKey);K('keyup','w');r.push(M.sprintKey);
      K('keydown','w');K('keyup','w');M.lastWUp=performance.now()-450;K('keydown','w');r.push(M.sprintKey);K('keyup','w');
      K('keydown','w');K('keyup','w');M.lastWUp=performance.now()-100;K('keydown','w');K('keydown','Shift');STORE3D.stepSim(1/60,2);r.push(M.sprintKey);K('keyup','Shift');K('keyup','w');return r})()""")
    sp1,sp2,sp3,sp4=sp
    res['sprint']=sp;good_sp=sp1 and not sp2 and not sp3 and not sp4
    await pg.evaluate("STORE3D.teleport(44.9,30,0,0)");await pg.keyboard.down('Shift')
    cr=await pg.evaluate("(()=>{const S=STORE3D;S.stepSim(1/60,90);const e=S.eye(),c=S.motion.crouching;S.ui.joy=[0,1];const y0=S.cam()[1];S.stepSim(1/60,60);const d=S.cam()[1]-y0;S.ui.joy=null;S.stepSim(1/60,30);return [e,c,d]})()")
    await pg.keyboard.up('Shift');stand=await pg.evaluate("(()=>{STORE3D.stepSim(1/60,90);return STORE3D.eye()})()")
    res['crouch']={'eye_crouched':cr[0],'flag':cr[1],'dist_1s':cr[2],'eye_standing':stand}
    good_cr=abs(cr[0]-3.4)<0.15 and cr[1] and cr[2]<2.6 and abs(stand-5.3)<0.15
    zm=await pg.evaluate("(()=>{const S=STORE3D;S.teleport(44.9,30,0,0);for(let i=0;i<40;i++)S.zoomBy(0.7);S.stepSim(1/60,180);const zin=S.camFov();for(let i=0;i<40;i++)S.zoomBy(1.5);S.stepSim(1/60,180);const zout=S.camFov();S.zoomBy(0.5);S.zoomReset();S.stepSim(1/60,180);return [zin,zout,S.camFov()]})()")
    res['zoom']=zm;good_zm=abs(zm[0]-20)<0.5 and abs(zm[1]-78)<0.5 and abs(zm[2]-78)<0.5
    ob=await pg.evaluate("(()=>{const S=STORE3D,L=S.orbitLimits();S.toggleTop();S.orbitReset();const o0=S.orbit();S.orbitBy(200,0);const o1=S.orbit();S.orbitBy(0,-5000);const lo=S.orbit().elev;S.orbitBy(0,5000);const hi=S.orbit().elev;S.orbitBy(0,-150);S.stepSim(1/60,120);const p=S.camPose();S.orbitReset();S.toggleTop();S.stepSim(1/60,60);return {h0:o0.head,h1:o1.head,lo,hi,L,camY:p[1],pitch:p[4]}})()")
    res['orbit']=ob;good_ob=abs(ob['h1']-ob['h0'])>0.5 and abs(ob['lo']-ob['L'][0])<1e-6 and abs(ob['hi']-ob['L'][1])<1e-6 and ob['camY']>5 and -1.6<ob['pitch']<-0.25
    gait=await pg.evaluate("""(()=>{const S=STORE3D;function run(sprint){S.teleport(44.9,15,0,0);S.motion.bobOn=true;S.motion.run=sprint;S.ui.joy=[0,1];S.stepSim(1/60,90);const z=[],r=[];
      for(let i=0;i<120;i++){S.stepSim(1/60);const c=S.camPose();z.push(c[1]);r.push(c[5]);if(S.cam()[1]>60)S.teleport(44.9,15,0,0)}
      S.ui.joy=null;S.motion.run=false;S.stepSim(1/60,90);let peaks=0;for(let i=1;i<z.length-1;i++)if(z[i]>z[i-1]&&z[i]>=z[i+1])peaks++;
      return {speed:+Math.hypot(...S.motion.vel).toFixed(2),bobHz:+(peaks/2).toFixed(2),ampFt:+(Math.max(...z)-Math.min(...z)).toFixed(3),rollMax:+Math.max(...r.map(Math.abs)).toFixed(4)}}
      return {walk:run(false),sprint:run(true)}})()""")
    res['gait']=gait;w_,s_=gait['walk'],gait['sprint'];ratio=s_['bobHz']/max(w_['bobHz'],0.01)
    res['gait']['cadence_ratio']=round(ratio,2);good_gait=1.1<=ratio<=1.6 and s_['ampFt']>w_['ampFt']
    await ctx.close()
    ctx2=await b.new_context(viewport={'width':1280,'height':760});pg2=await ctx2.new_page()
    pg2.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg2.goto(URL+'?tutorial=1');await pg2.wait_for_timeout(2500);await pg2.click('#go');await pg2.wait_for_timeout(700)
    res['ftue_forced']=await pg2.evaluate("document.getElementById('coach').style.display!=='none'")
    await b.close()
  res['errors']=errs
  checks={'ftue_first':bool(res['ftue_first']),'ftue_advanced':res['ftue_after_move']!=res['ftue_first'],'ftue_skip':res['ftue_after_skip'] is None,'ftue_once':res['ftue_after_reload'] is None,'ftue_forced':res['ftue_forced'],
    'accel':good_acc,'decel':good_dec,'fps_indep':good_fi,'wallslide':good_ws,'fov_kick':good_fov,'transition':good_tr,'sprint_doubletap':good_sp,'crouch_shift':good_cr,'zoom_limits':good_zm,'orbit':good_ob,'gallop_gait':good_gait,'no_errors':not errs}
  res['checks']=checks;res['pass']=all(checks.values());print(json.dumps(res,indent=1));sys.exit(0 if res['pass'] else 1)
asyncio.run(main())
