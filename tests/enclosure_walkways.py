"""(1) Sky-leak: rays from a grid of interior points (eye 5.3 ft, elevations 35-85 deg, 16 azimuths) must hit building geometry
    (walls/headers/ceiling) - a miss means the outside shows through a gap (e.g. above a door). Stock instances are ignored.
(2) Doorway: the entrance centreline (outside -> through both sliding doors -> sales floor) has no fixed solid and is walkable.
(3) Walkways: no solid fixture overlaps the main walkways (action alley east of the entrance, the aisles between gondolas)."""
import asyncio,json,sys
from playwright.async_api import async_playwright
JS="""(()=>{const S=STORE3D,sc=S._scene(),R=new THREE.Raycaster(),V=S.geometry.vestibule,W=S.dims.W,D=S.dims.D,B=S.dims.BX0,out={leaks:[],rays:0};
 const stock=new Set(S.ui._stock||[]);const objs=[];sc.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&!stock.has(o)&&o.visible!==false)objs.push(o)});
 R.far=80;for(let x=B+3;x<W-2;x+=6)for(let y=3;y<D-2;y+=6){if(x>V.x0-1&&x<V.x1+1&&y<V.y1+1)continue;
  for(const el of [35,55,85])for(let a=0;a<16;a++){const e=el*Math.PI/180,az=a*Math.PI/8,d=new THREE.Vector3(Math.cos(e)*Math.cos(az),Math.sin(e),-Math.cos(e)*Math.sin(az));
   R.set(new THREE.Vector3(x,5.3,-y),d);out.rays++;if(!R.intersectObjects(objs,false).length&&out.leaks.length<20)out.leaks.push([x,y,el,a])}}
 const mid=(V.door_x0+V.door_x1)/2;out.doorBlock=S.solids.filter(s=>s.tag!=='sdoor'&&s.x1>V.door_x0+0.2&&s.x0<V.door_x1-0.2&&s.y1>-8&&s.y0<V.y1+3).map(s=>[s.tag,s.x0,s.y0,s.x1,s.y1]);
 S.teleport(mid,-8,0,0);S.ui.joy=[0,1];for(let i=0;i<400&&S.cam()[1]<V.y1+3;i++){S.doorsStep(1/30);S.stepSim(1/30)}S.ui.joy=null;out.walked=S.cam();
 const C=[[40.5,6.0,66,9.6,'action alley']];const g=S.aisles.slice().sort((a,b)=>a.x0-b.x0);for(let i=1;i<g.length;i++)if(g[i].x0-g[i-1].x1>2)C.push([g[i-1].x1+0.2,Math.max(g[i].y0,g[i-1].y0)+0.5,g[i].x0-0.2,Math.min(g[i].y1,g[i-1].y1)-0.5,'aisle '+g[i-1].id+'/'+g[i].id]);
 out.walkBlock=[];C.forEach(c=>S.solids.forEach(s=>{if(s.tag!=='sdoor'&&s.x1>c[0]&&s.x0<c[2]&&s.y1>c[1]&&s.y0<c[3])out.walkBlock.push([c[4],s.tag,+s.x0.toFixed(1),+s.y0.toFixed(1),+s.x1.toFixed(1),+s.y1.toFixed(1)])}));out.corridors=C.length;
 out.misc=S.misc.filter(m=>C.some(c=>m.x1>c[0]&&m.x0<c[2]&&m.y1>c[1]&&m.y0<c[3])).map(m=>m.id);return out})()"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///workspace/cashier-3d/index.html');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    r=await pg.evaluate(JS);await b.close()
  V_y1=4.06;ok=not r['leaks'] and not r['doorBlock'] and r['walked'][1]>V_y1+2 and not r['walkBlock'] and not r['misc'] and not errs
  r['errors']=errs;r['pass']=ok;print(json.dumps(r,indent=1));sys.exit(0 if ok else 1)
asyncio.run(main())
