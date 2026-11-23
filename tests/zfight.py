"""Z-fight guard: finds coplanar, same-facing, overlapping faces of axis-aligned boxes/planes
(different meshes or instances) in the storefront / vestibule / front-end zone. Fails if any are found."""
import asyncio,json,sys
from playwright.async_api import async_playwright
JS=r"""(reg)=>{const S=STORE3D._scene(),T=THREE;S.updateMatrixWorld(true);const F={},m4=new T.Matrix4(),bb=new T.Box3(),out=[];let id=0;
function add(b,name,kind){id++;const lo=[b.min.x,b.min.y,b.min.z],hi=[b.max.x,b.max.y,b.max.z];
 // plan coords: px=x, py=-z ; region filter
 const py0=-hi[2],py1=-lo[2];if(py1<reg[1]||py0>reg[3]||hi[0]<reg[0]||lo[0]>reg[2])return;
 for(let a=0;a<3;a++){const th=hi[a]-lo[a];const o=[0,1,2].filter(k=>k!==a);
  if(a===1&&Math.abs(lo[1])<0.01&&th>=1e-4){/*bottom on floor is hidden*/}
  const faces=th<1e-4?(kind==='plane'?[[lo[a],0]]:[]):[[lo[a],-1],[hi[a],1]];
  faces.forEach(([c,s])=>{if(a===1&&s<0&&c<5.3)return;if(a===1&&s>0&&c>5.3)return;const k=a+'|'+s+'|'+Math.round(c*1000);(F[k]=F[k]||[]).push({id,n:name,col:(name.indexOf('#t')>=0?name:name.split('#')[1].slice(0,6)),r:[lo[o[0]],hi[o[0]],lo[o[1]],hi[o[1]]]})})}}
S.traverse(o=>{if(!o.isMesh)return;if(!(o.userData&&o.userData.c)){if(!o.visible)return;let p=o;while(p){if(!p.visible)return;p=p.parent}}
 const g=o.geometry;let t=g.type;if(t!=='BoxGeometry'&&t!=='PlaneGeometry'){if(g.attributes&&g.attributes.position&&g.attributes.position.count===24)t='BoxGeometry';else return}if(!g.boundingBox)g.computeBoundingBox();
 const q=new T.Quaternion();o.getWorldQuaternion(q);const e=new T.Euler().setFromQuaternion(q);const ax=v=>Math.abs(Math.sin(2*v))<1e-3;if(!(ax(e.x)&&ax(e.y)&&ax(e.z)))return;
 const nm=(o.name||'')+'#'+(o.material&&o.material.color?o.material.color.getHexString():'');const kind=t==='PlaneGeometry'?'plane':'box';
 if(o.isInstancedMesh){const tex=!!(o.material&&o.material.map),ic=o.instanceColor&&!tex,cc=new T.Color();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);bb.copy(g.boundingBox).applyMatrix4(m4).applyMatrix4(o.matrixWorld);if(ic)cc.fromArray(o.instanceColor.array,i*3);add(bb.clone(),tex?('#t'+o.id+'_'+i+'['+i+']'):ic?('#'+cc.getHexString()+'['+i+']'):(nm+'['+i+']'),kind)}}
 else{bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);add(bb.clone(),nm,kind)}});
for(const k in F){const L=F[k];if(L.length<2)continue;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i].r,B=L[j].r;
 const w=Math.min(A[1],B[1])-Math.max(A[0],B[0]),h=Math.min(A[3],B[3])-Math.max(A[2],B[2]);if(L[i].col===L[j].col)continue;if(w>0.1&&h>0.1&&w*h>0.3){const R=[Math.max(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[2],B[2]),Math.min(A[3],B[3])];
  const [ax_,sg,cc]=k.split('|');const opp=F[ax_+'|'+(-sg)+'|'+cc]||[];if(opp.some(f=>f.r[0]<=R[0]+0.01&&f.r[1]>=R[1]-0.01&&f.r[2]<=R[2]+0.01&&f.r[3]>=R[3]-0.01))continue;out.push([k,L[i].n,L[j].n,+(w*h).toFixed(3)])}}}
return out}"""
REG=[-80,-135,200,120]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':640,'height':400})
    await pg.goto('file:///workspace/cashier-3d/index.html?nomerge=1');await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    r=await pg.evaluate(JS,REG);await b.close()
  import collections
  C=collections.Counter((x[0],x[1].split('[')[0],x[2].split('[')[0]) for x in r)
  for k,v in C.most_common(60):print(v,k)
  print('coplanar overlapping faces (store + exterior):',len(r));print('PASS' if not r else 'FAIL');sys.exit(0 if not r else 1)
asyncio.run(main())
