"""Front end: (1) walkway clearance - a 2.6 ft wide lane (circle r=1.3 ft; the plan's vestibule corner to register 1 leaves 2.7 ft, both MEASURED) exists from inside the entrance to each register's cashier spot,
and the normal player (r=PR) reaches register 1; (2) sliding doors: closed + blocking when nobody is near, open + passable on approach,
close again after; (3) front-end signs face the entry walkway (normal . direction-to-walkway > 0.9); (4) soda/water stacks are inside the store
(y > vestibule inner wall), no stack in the vestibule; bag rack sits behind the registers between reg 1 and reg 2. Fails on console errors."""
import asyncio,json,sys
from playwright.async_api import async_playwright
JS=r"""()=>{const S=STORE3D,V=S.geometry.vestibule,SO=S.solids;S.doorsStep(0.05,1);
function hits(x,y,r){for(const s of SO){if(s.off||s.tag==='sdoor')continue;if(x+r>s.x0&&x-r<s.x1&&y+r>s.y0&&y-r<s.y1)return true}return false}
function reach(a,b,r){const st=0.25,key=(i,j)=>i+','+j,q=[[Math.round(a[0]/st),Math.round(a[1]/st)]],seen=new Set([key(...q[0])]);
 if(hits(a[0],a[1],r))return 'start blocked';while(q.length){const [i,j]=q.shift();if(Math.hypot(i*st-b[0],j*st-b[1])<0.3)return true;
  for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj,k=key(ni,nj);if(seen.has(k))continue;seen.add(k);const x=ni*st,y=nj*st;
   if(x<-25||x>112||y<-12||y>72)continue;if(!hits(x,y,r))q.push([ni,nj])}}return false}
const start=[(V.door_x0+V.door_x1)/2,V.y1+1.6],out={};
Object.keys(S.geometry.registers).forEach(n=>{const r=S.geometry.registers[n],cx=(r[0]+r[2])/2;out['lane_reg'+n]=reach(start,[cx-1.2,r[1]-1.7],1.3)});
out.player_reg1=reach(start,[29.2,5.2],S.PR);out.entrance_from_lot=reach([(V.door_x0+V.door_x1)/2,-10],start,S.PR);
const fe=S.feSigns().map(f=>{const dx=f.tx-f.x,dy=f.ty-f.y,n=Math.hypot(dx,dy)||1;return {label:f.label,dot:+((f.nx*dx+f.ny*dy)/n).toFixed(3),nx:+f.nx.toFixed(2),ny:+f.ny.toFixed(2)}});
const M=S.misc,by=id=>M.find(m=>m.id===id);return {paths:out,fe,soda:by('fsoda'),vsoda:!!by('vsoda'),vwater:!!by('vwater'),bag:by('bagrack'),rbags:!!by('rbags'),regs:S.geometry.registers,Vy1:V.y1,V:V,carts:by('carts'),cartCol:(S.misc.find(m=>m.id==='carts')||{}).col}}"""
async def main():
  res={};errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1100,'height':700})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto('file:///workspace/cashier-3d/index.html?tutorial=0');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    await pg.evaluate("STORE3D.teleport(80,30,0,0)")
    r=await pg.evaluate(JS);res.update(r)
    d=await pg.evaluate("""(()=>{const S=STORE3D,V=S.geometry.vestibule,cx=(V.door_x0+V.door_x1)/2,o={};S.teleport(80,30,0,0);S.doorsStep(1/30,90);o.far=S.doors();
      S.teleport(cx,-8,0,0);S.doorsStep(1/30,60);o.approach=S.doors();S.ui.joy=[0,1];for(let i=0;i<300;i++){S.stepSim(1/30);S.doorsStep(1/30);}S.ui.joy=null;o.walkedTo=S.cam();
      S.teleport(80,30,0,0);S.doorsStep(1/30,120);o.after=S.doors();return o})()""")
    res['doors']=d;await b.close()
  res['errors']=errs;P=res['paths']
  checks={'lanes_2_6ft':all(v is True for k,v in P.items() if k.startswith('lane_')),'player_reg1':P['player_reg1'] is True,'lot_to_store':P['entrance_from_lot'] is True,
   'signs_face_walkway':all(f['dot']>0.9 for f in res['fe']) and len(res['fe'])>=6,
   # Jonathan (Oct 28 15:49): soda/water case stack inside the vestibule, east side, clear of the sliding-door walkway; carts stay west
   'soda_in_vestibule_east':res['soda'] is not None and res['soda']['x0']>=res['V']['x0'] and res['soda']['x1']<=res['V']['x1'] and res['soda']['y0']>=res['V']['y0'] and res['soda']['y1']<=res['V']['y1'] and res['soda']['x0']>res['V']['door_x1']+2.5 and not res['vsoda'] and not res['vwater'],
   'carts_vestibule_west':res['carts'] is not None and res['carts']['x1']<res['V']['door_x0'] and res['carts']['x0']>=res['V']['x0']-0.1,
   'bag_rack_behind_regs':res['bag'] is not None and not res['rbags'] and res['regs']['2'][2]<res['bag']['x0'] and res['bag']['x1']<res['regs']['1'][0] and res['bag']['y1']<=res['regs']['1'][1]+0.01,
   'doors_closed_far':all(x['blocked'] and x['open']==0 for x in d['far']),'door_opens_on_approach':d['approach'][0]['open']>0.9 and not d['approach'][0]['blocked'],
   'walk_through_doors':d['walkedTo'][1]>8,'doors_close_after':all(x['open']<0.05 and x['blocked'] for x in d['after']),'no_errors':not errs}
  res['checks']=checks;res['pass']=all(checks.values());print(json.dumps(res,indent=1));sys.exit(0 if res['pass'] else 1)
asyncio.run(main())
