/* ===================== FRONT CHECKOUT AREA + CASHIER MODE (inserted into store3d.js by build.py) =====================
   Low-poly modelled fixtures replace the flat MISC boxes at the front of the store (positions unchanged, from the plan photos /
   PLAN-MEASUREMENTS.md). Cashier mode embeds the existing cashier simulator (copied from ../cashier-next/index.html into
   src/sim.html, unmodified + a small bridge script) as the register HUD; 3D customers mirror the sim's queue. */
var CYLG={},TEXM={},M={},REGS={},SPHG=null,COOLER_BODY_MATS={},COOLER_CASINGS=Object.create(null),SHOPPING_CARTS=[];
function miscBodySpec(){return PART.misc&&PART.role==='body'&&PART.mats&&PART.mats.body||null}
function mbox(x0,y0,x1,y1,z0,z1,m,uvSpec){var w=Math.max(0.01,x1-x0),h=Math.max(0.01,z1-z0),d=Math.max(0.01,y1-y0),spec=miscBodySpec(),geo=spec&&spec.map?ovBoxGeo(spec,w,d,h):uvSpec&&uvSpec.map?ovBoxGeo(uvSpec,w,d,h):boxGeo,o=new THREE.Mesh(geo,spec?ovMaterial(spec,1,1,'misc-body'):m);o.scale.set(w,h,d);o.position.set((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2);scene.add(o);return o}
function cylm(x,y,z0,z1,r,m,seg){seg=seg||12;var g=CYLG[seg]||(CYLG[seg]=new THREE.CylinderGeometry(1,1,1,seg)),spec=miscBodySpec(),tile=spec&&spec.tile||5,material=spec?ovMaterial(spec,Math.PI*2*r/tile,Math.max(0.01,z1-z0)/tile,'misc-body'):m,o=new THREE.Mesh(g,material);o.scale.set(r,Math.max(0.01,z1-z0),r);o.position.set(x,(z0+z1)/2,-y);scene.add(o);return o}
function vplane(x,y,z,w,h,nx,ny,m){var o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,z,-y);o.rotation.y=ryFor(nx,ny);scene.add(o);return o}
function fplane(x0,y0,x1,y1,z,m){var o=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,y1-y0),m);o.rotation.x=-Math.PI/2;o.position.set((x0+x1)/2,z,-(y0+y1)/2);scene.add(o);return o}
function cmat(key,w,h,draw,basic,extra){if(TEXM[key])return TEXM[key];var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=tuneTexture(new THREE.CanvasTexture(c));var o={map:t};if(extra)for(var k in extra)o[k]=extra[k];
  var m=basic?new THREE.MeshBasicMaterial(o):registerSharedPbr(new THREE.MeshStandardMaterial(Object.assign({roughness:key==='floormat'?0.92:key==='pin'?0.46:0.78,metalness:0,envMapIntensity:ui.mobile?0:(key==='pin'?0.04:0.14)},o)));m.userData.canvas=c;return TEXM[key]=m}
function txt(g,t,x,y,font,col,align){g.font=font;g.fillStyle=col;g.textAlign=align||'center';g.textBaseline='middle';g.fillText(t,x,y)}
function initMats(){
  M.lam=cmat('lam',512,256,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#45494b');gr.addColorStop(1,'#303437');g.fillStyle=gr;g.fillRect(0,0,w,h);for(var i=0;i<1800;i++){var v=85+Math.random()*50|0,a=0.035+Math.random()*0.045;g.fillStyle='rgba('+v+','+(v+2)+','+(v+3)+','+a.toFixed(3)+')';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1)}});
  M.cab=registerSharedPbr(new THREE.MeshStandardMaterial({color:0x494d50,roughness:0.76,metalness:0.12,envMapIntensity:ui.mobile?0:0.12}));
  M.trim=registerSharedPbr(new THREE.MeshStandardMaterial({color:0x777d80,roughness:0.46,metalness:0.58,envMapIntensity:ui.mobile?0:0.28}));
  M.rubber=registerSharedPbr(new THREE.MeshStandardMaterial({color:0x17191b,roughness:0.88,metalness:0.01,envMapIntensity:ui.mobile?0:0.03}));
  M.bagPlastic=registerSharedPbr(new THREE.MeshPhysicalMaterial({color:0xf0eee8,transparent:true,opacity:0.62,roughness:0.78,metalness:0,clearcoat:0.04,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:ui.mobile?0:0.03}));
  M.panel=cmat('panel',512,256,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2e3136');gr.addColorStop(1,'#1d1f22');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle=STORE_BRAND.colors.primary;g.fillRect(0,h*0.08,w,h*0.06);g.fillStyle='rgba(255,255,255,0.05)';for(var x=0;x<w;x+=96)g.fillRect(x,h*0.18,3,h*0.82)});
  M.dark=mat(0x2a2d31);M.black=mat(0x141517);M.grey=mat(0x9aa0a6);M.lgrey=mat(0xc9ccd0);M.white=mat(0xf4f4f2);M.red=mat(0xc8102e);M.yellow=mat(0xffd200);M.wood=mat(0x8a6a48);M.blue=mat(0x1f4e8c);
  M.counterFront=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xffffff,map:goldBrushedTexture(),roughness:0.48,metalness:0.24,envMapIntensity:ui.mobile?0:0.16}));installPhysicalBoxUV(M.counterFront,3.28);
  M.counterTop=cmat('counterTop',512,256,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2c2f33');gr.addColorStop(1,'#1a1c1e');g.fillStyle=gr;g.fillRect(0,0,w,h);for(var i=0;i<1600;i++){var v=40+Math.random()*36|0,a=0.04+Math.random()*0.05;g.fillStyle='rgba('+v+','+(v+1)+','+(v+2)+','+a.toFixed(3)+')';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1)} });
  M.chrome=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xc6ccd3,roughness:0.30,metalness:0.72,envMapIntensity:ui.mobile?0:0.48}));
  M.glass=registerSharedPbr(new THREE.MeshPhysicalMaterial({color:0xd6ecff,transparent:true,opacity:0.24,roughness:0.18,metalness:0,clearcoat:0.16,clearcoatRoughness:0.12,envMapIntensity:ui.mobile?0:0.48,depthWrite:false}));
  M.scanGlass=new THREE.MeshBasicMaterial({color:0x8a0d18,transparent:true,opacity:0.85});
  M.light=new THREE.MeshBasicMaterial({color:0xf2f8ff});
  M.bag=registerSharedPbr(new THREE.MeshPhysicalMaterial({color:0xffd200,transparent:true,opacity:0.85,roughness:0.56,metalness:0,clearcoat:0.14,clearcoatRoughness:0.44,side:THREE.DoubleSide,envMapIntensity:ui.mobile?0:0.16}));
  M.floormat=cmat('floormat',128,256,function(g,w,h){g.fillStyle='#27282a';g.fillRect(0,0,w,h);g.fillStyle='#343538';for(var y=6;y<h-6;y+=7)g.fillRect(6,y,w-12,3);g.fillStyle=STORE_BRAND.colors.primary;g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4)});
  M.entmat=cmat('entmat',256,256,function(g,w,h){g.fillStyle='#2d2f33';g.fillRect(0,0,w,h);g.fillStyle='#3a3d42';for(var y=0;y<h;y+=10)g.fillRect(0,y,w,4);txt(g,'WELCOME',w/2,h/2,'bold 40px Arial',STORE_BRAND.colors.primary)});
  M.pin=cmat('pin',128,160,function(g,w,h){g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#4a7ab8';g.fillRect(10,10,w-20,60);txt(g,'INSERT CARD',w/2,40,'bold 13px Arial','#fff');for(var r=0;r<4;r++)for(var c=0;c<3;c++){g.fillStyle='#555';g.fillRect(14+c*36,80+r*19,30,15)}});
}
/* small real-looking signs (header strips, not floating slabs) */
function hdr(key,t,bg,fg,w,h){return cmat('hdr'+key,512,Math.round(512*h/w),function(g,W2,H2){g.fillStyle=bg;g.fillRect(0,0,W2,H2);var fs=Math.floor(H2*0.62);g.font='bold '+fs+'px Arial';while(g.measureText(t).width>W2-16&&fs>8){fs--;g.font='bold '+fs+'px Arial'}txt(g,t,W2/2,H2/2,'bold '+fs+'px Arial',fg)},true)}
/* generic stocked rack: rect m, faces = list of [nx,ny], merch key, shelf heights */
function faceRun(m,nx,ny,dep,h){var r=nx?{ox:nx>0?m.x1:m.x0,oy:nx>0?m.y1:m.y0,dx:0,dy:nx>0?-1:1,nx:nx,ny:0,len:m.y1-m.y0}:{ox:ny>0?m.x0:m.x1,oy:ny>0?m.y1:m.y0,dx:ny>0?1:-1,dy:0,nx:0,ny:ny,len:m.x1-m.x0};r.dep=dep;r.h=h;return r}
function stockRack(m,faces,key,lv,opt){opt=opt||{};var h=opt.h||m.h,two=faces.length>1,dep=(two?(Math.abs(faces[0][0])?(m.x1-m.x0):(m.y1-m.y0))/2:(Math.abs(faces[0][0])?(m.x1-m.x0):(m.y1-m.y0)))-0.08;
  if(!opt.noFrame){mbox(m.x0,m.y0,m.x1,m.y1,0,0.3,M.dark);
    if(two){if(Math.abs(faces[0][0]))mbox((m.x0+m.x1)/2-0.04,m.y0,(m.x0+m.x1)/2+0.04,m.y1,0.3,h,M.grey);else mbox(m.x0,(m.y0+m.y1)/2-0.04,m.x1,(m.y0+m.y1)/2+0.04,0.3,h,M.grey)}
    else{var f=faces[0];if(f[0])mbox(f[0]>0?m.x0:m.x1-0.08,m.y0,f[0]>0?m.x0+0.08:m.x1,m.y1,0.3,h,M.grey);else mbox(m.x0,f[1]>0?m.y0:m.y1-0.08,m.x1,f[1]>0?m.y0+0.08:m.y1,0.3,h,M.grey)}
    [[m.x0,m.y0],[m.x1-0.06,m.y0],[m.x0,m.y1-0.06],[m.x1-0.06,m.y1-0.06]].forEach(function(p){mbox(p[0],p[1],p[0]+0.06,p[1]+0.06,0,h,M.lgrey)});
    lv.forEach(function(z){inst(shelfM,(m.x0+m.x1)/2,(m.y0+m.y1)/2,z-0.04,m.x1-m.x0,0.06,m.y1-m.y0)})}
  faces.forEach(function(f,i){var r=faceRun(m,f[0],f[1],dep,h);r.noTags=opt.noTags;var itemKey=opt.keys?opt.keys[i]:key;if(BAY_MODE){r.owner='CHECKOUT-'+m.id.toUpperCase();r.face=f[0]?(f[0]>0?'E':'W'):(f[1]>0?'N':'S');r.fixtureId=r.owner+'-'+r.face;r.segs=[{a0:0,a1:r.len,type:itemKey}];bayCollect(r,lv)}else fillStretch(r,0.04,r.len-0.04,{key:itemKey,mode:opt.mode||'shelf'},lv,m.id+i)});
  if(opt.sign||opt.signCap){var f0=faces[0],cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2,w=Math.abs(f0[0])?m.y1-m.y0:m.x1-m.x0;if(opt.sign)vplane(cx+f0[0]*((m.x1-m.x0)/2+0.02),cy+f0[1]*((m.y1-m.y0)/2+0.02),h+0.22,w,0.42,f0[0],f0[1],hdr(opt.sign,opt.sign,opt.bg||STORE_BRAND.colors.primary,opt.fg||'#111',w,0.42));mbox(m.x0,m.y0,m.x1,m.y1,h,h+0.02,M.grey)}}
/* glass-door merchandiser cooler */
function coolerBaseBodyMaterial(color){var key=String(color>>>0),body=COOLER_BODY_MATS[key];if(!body)body=COOLER_BODY_MATS[key]=registerSharedPbr(new THREE.MeshStandardMaterial({color:color,roughness:0.48,metalness:0.28,envMapIntensity:ui.mobile?0:0.40}));return body}
function coolerBodyMaterial(color,fixtureId){var o=OVR[fixtureId],spec=o&&o.mats&&o.mats.body;if(spec)return {material:ovMaterial(spec,1,1,'cooler-casing'),spec:spec};return {material:coolerBaseBodyMaterial(color),spec:null}}
function coolerUvKey(spec){return spec&&spec.map?String(spec.tile||5):''}
function coolerCasingBox(id,color,x0,y0,x1,y1,z0,z1,material,spec){var w=Math.max(0.01,x1-x0),d=Math.max(0.01,y1-y0),h=Math.max(0.01,z1-z0),mesh=mbox(x0,y0,x1,y1,z0,z1,material,spec);mesh.userData.coolerCasing=true;mesh.userData.coolerCasingId=id;(COOLER_CASINGS[id]||(COOLER_CASINGS[id]=[])).push({mesh:mesh,base:coolerBaseBodyMaterial(color),w:w,d:d,h:h,uvKey:coolerUvKey(spec)});return mesh}
function previewCoolerMaterial(id,spec){var parts=COOLER_CASINGS[id];if(!parts)return false;var material=spec?ovMaterial(spec,1,1,'cooler-casing'):null,key=coolerUvKey(spec);parts.forEach(function(p){var mesh=p.mesh;if(!mesh||!mesh.parent)return;mesh.material=material||p.base;if(key!==p.uvKey){var old=mesh.geometry;mesh.geometry=key?ovBoxGeo(spec,p.w,p.d,p.h):boxGeo;if(old!==boxGeo)old.dispose();p.uvKey=key}});return true}
function coolerModel(m,nx,ny,key,brand,bg,fg,ownerId){var h=m.h,id=ownerId||m.id,bodyInfo=coolerBodyMaterial(bg,id),body=bodyInfo.material,bodySpec=bodyInfo.spec;
  function casing(x0,y0,x1,y1,z0,z1){return coolerCasingBox(id,bg,x0,y0,x1,y1,z0,z1,body,bodySpec)}
  var fx0=m.x0,fy0=m.y0,fx1=m.x1,fy1=m.y1;mbox(fx0,fy0,fx1,fy1,0,0.45,M.black);
  // shell (sides, top, back) leaving the front open for the glass door
  var t=0.12;if(ny){var fy=ny>0?fy1:fy0,by=ny>0?fy0:fy1;casing(fx0,fy0,fx0+t,fy1,0.45,h);casing(fx1-t,fy0,fx1,fy1,0.45,h);
      // Keep the rear closure tucked between the side panels to avoid the
      // coincident shell faces that produced flashing edges at close range.
      casing(fx0+t+0.015,Math.min(by,by+ny*(t-0.03)),fx1-t-0.015,Math.max(by,by+ny*(t-0.03)),0.45,h-0.02);casing(fx0+t,fy0+t,fx1-t,fy1-t,h-0.75,h);
      vplane((fx0+fx1)/2,by+ny*(t+0.01),(h-0.3)/2+0.3,fx1-fx0-0.3,h-1.2,ny?0:nx,ny,M.light);
      vplane((fx0+fx1)/2,fy+ny*0.02,h-0.38,fx1-fx0-0.1,0.6,0,ny,hdr(brand,brand,bg===0xffffff?'#1f4e8c':'#'+bg.toString(16).padStart(6,'0'),fg||'#fff',fx1-fx0,0.6));
      vplane((fx0+fx1)/2,fy+ny*0.03,(h-0.75+0.45)/2,fx1-fx0-0.12,h-1.25,0,ny,M.glass);mbox(fx1-0.3,fy+ny*0.03,fx1-0.25,fy+ny*0.1,1.6,4,M.chrome)}
  else{var fx=nx>0?fx1:fx0,bx=nx>0?fx0:fx1;casing(fx0,fy0,fx1,fy0+t,0.45,h);casing(fx0,fy1-t,fx1,fy1,0.45,h);
      casing(Math.min(bx,bx+nx*(t-0.03)),fy0+t+0.015,Math.max(bx,bx+nx*(t-0.03)),fy1-t-0.015,0.45,h-0.02);casing(fx0+t,fy0+t,fx1-t,fy1-t,h-0.75,h);
      vplane(bx+nx*(t+0.01),(fy0+fy1)/2,(h-0.3)/2+0.3,fy1-fy0-0.3,h-1.2,nx,0,M.light);
      vplane(fx+nx*0.02,(fy0+fy1)/2,h-0.38,fy1-fy0-0.1,0.6,nx,0,hdr(brand,brand,'#'+bg.toString(16).padStart(6,'0'),fg||'#fff',fy1-fy0,0.6));
      vplane(fx+nx*0.03,(fy0+fy1)/2,(h-0.75+0.45)/2,fy1-fy0-0.12,h-1.25,nx,0,M.glass);mbox(fx+nx*0.03,fy1-0.3,fx+nx*0.1,fy1-0.25,1.6,4,M.chrome)}
  var lv=[],top=h-0.8;for(var z=0.6;z<top-0.6;z+=(top-0.6)/(h>5.5?5:3))lv.push(z);
  var inner={id:m.id,x0:fx0+(nx?0:t),x1:fx1-(nx?0:t),y0:fy0+(ny?0:t),y1:fy1-(ny?0:t),h:top};
  lv.forEach(function(z){inst(shelfM,(inner.x0+inner.x1)/2,(inner.y0+inner.y1)/2,z-0.03,inner.x1-inner.x0,0.04,inner.y1-inner.y0)});
  var r=faceRun(inner,nx,ny,(nx?fx1-fx0:fy1-fy0)-0.3,top);r.noTags=true;r.faceGap=0.015;r.photoGap=0.13;if(!BAY_MODE||BAY_3D_STOCK)fillStretch(r,0.05,r.len-0.05,{key:key,mode:'shelf'},lv,m.id);if(BAY_MODE){r.owner='CHECKOUT-'+String(m.id).toUpperCase();r.face=nx?(nx>0?'E':'W'):(ny>0?'N':'S');r.fixtureId=r.owner+'-'+r.face;r.fixtureType='checkout cooler';r.keepModel=BAY_3D_STOCK;r.noLegacy=true;r.segs=[{a0:0,a1:r.len,type:key}];bayCollect(r,lv)}}
/* Shared, subtly radiused equipment cases. Dimensions are world feet from the measured lane rectangles. */
var REG_CASE_GEO={};
function regCase(parent,x0,y0,x1,y1,z0,z1,material,round){var w=x1-x0,h=z1-z0,d=y1-y0,r=Math.min(round||0.035,w*0.14,h*0.14,d*0.20);if(w<=0||h<=0||d<=0)return null;
  var key=[w,h,d,r].map(function(v){return Math.round(v*1000)}).join('|'),geo=REG_CASE_GEO[key];if(!geo){var s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);var b=Math.min(0.009,r*0.23,d*0.12);geo=new THREE.ExtrudeGeometry(s,{depth:d,steps:1,bevelEnabled:b>0.001,bevelSegments:1,bevelSize:b,bevelThickness:b});geo.translate(0,0,-d/2);geo.computeVertexNormals();REG_CASE_GEO[key]=geo}
  var mesh=new THREE.Mesh(geo,material);mesh.position.set((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2);parent.add(mesh);return mesh}
function regCylinder(parent,x,y,z0,z1,r,material,segments){var g=CYLG[segments||12]||(CYLG[segments||12]=new THREE.CylinderGeometry(1,1,1,segments||12)),o=new THREE.Mesh(g,material);o.scale.set(r,Math.max(0.01,z1-z0),r);o.position.set(x,(z0+z1)/2,-y);parent.add(o);return o}
function regRod(parent,a,b,r,material,segments){var start=new THREE.Vector3(a[0],a[2],-a[1]),end=new THREE.Vector3(b[0],b[2],-b[1]),delta=new THREE.Vector3().subVectors(end,start),len=delta.length(),o=new THREE.Mesh(new THREE.CylinderGeometry(r*0.72,r,len,segments||6),material);o.position.copy(start).add(end).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());parent.add(o);return o}
function regPlane(parent,x,y,z,w,h,nx,ny,material){var o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);o.position.set(x,z,-y);o.rotation.y=ryFor(nx,ny);parent.add(o);return o}
function drawTerminal(R){if(!R.ptc)return;var g=R.ptc.getContext('2d'),w=R.ptc.width,h=R.ptc.height,status=R.paymentStatus||'ready',isBad=status==='declined',isGood=status==='approved',cash=R.paymentMethod==='cash';g.fillStyle='#161b20';g.fillRect(0,0,w,h);g.fillStyle='#252c31';g.fillRect(10,10,w-20,h-20);g.fillStyle=isBad?'#8c2026':isGood?'#155b3a':status==='pending'?'#183d55':'#102c22';g.fillRect(22,22,w-44,82);g.fillStyle=isBad?'#ffd6d3':isGood?'#d8ffe5':'#cfe6dc';g.font='bold 19px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(isBad?'DECLINED':isGood?'APPROVED':status==='pending'?(cash?'CASH PAYMENT':'FOLLOW PROMPT'):'READY TO PAY',w/2,52);g.font='12px Arial';g.fillStyle='#adc0b7';g.fillText(isGood?'THANK YOU':isBad?'TRY AGAIN':status==='pending'?(cash?'TENDER / CHANGE':'INSERT · TAP · SWIPE'):'DEBIT / CREDIT',w/2,79);
  g.fillStyle='#89949a';g.font='11px Arial';g.fillText('CONTACTLESS',w/2,119);g.strokeStyle='#7e9d92';g.lineWidth=3;[13,22,31].forEach(function(r){g.beginPath();g.arc(w/2-52,119,r,Math.PI*1.22,Math.PI*1.78);g.stroke()});
  for(var row=0;row<4;row++)for(var col=0;col<3;col++){var x=39+col*58,y=143+row*35;g.fillStyle=(row===3&&col===2)?'#277553':'#4b5459';g.beginPath();g.roundRect(x,y,45,25,5);g.fill();g.fillStyle='#eff2ef';g.font='bold 16px Arial';g.fillText(row===3&&col===2?'↵':String((row*3+col+1)%10),x+22.5,y+13)}
  R.ptx.needsUpdate=true}
function drawReceipt(R,raw){if(!R.receiptCanvas)return;var c=R.receiptCanvas.getContext('2d'),w=R.receiptCanvas.width,h=R.receiptCanvas.height;c.fillStyle='#fffdf7';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font='bold 15px monospace';c.textAlign='center';c.fillText('LOOSE CHANGE DEPOT',w/2,22);c.font='12px monospace';c.textAlign='left';(String(raw||'').split('\n').slice(0,24)).forEach(function(line,i){c.fillText(String(line).slice(0,31),10,44+i*17,w-20)});R.receiptTex.needsUpdate=true}
/* POS, customer and payment displays mirror the existing cashier simulator. */
function drawPOS(n,st){var R=REGS[n];if(!R)return;var g=R.pc.getContext('2d'),w=R.pc.width,h=R.pc.height,on=st&&ui.cashier&&ui.cashier.reg===n;
  g.fillStyle='#0d1b21';g.fillRect(0,0,w,h);g.fillStyle='#050708';g.fillRect(0,0,w,48);drawBrandLockupCanvas(g,10,2,91,44);txt(g,'REG '+n,w-14,24,'bold 22px Arial','#fff','right');
  var lines=on&&st.cur?st.cur.list||[]:[];g.fillStyle='#eff2ef';g.fillRect(12,60,w-24,h-145);
  if(!lines.length)txt(g,on?(st.cur?'Ready to scan':'Register open'):'Register closed',w/2,60+(h-145)/2,'bold 26px Arial','#52615b','center');
  lines.slice(-8).forEach(function(l,i){txt(g,String(l[0]).slice(0,32),22,81+i*29,'17px Arial','#202523','left');txt(g,l[1],w-22,81+i*29,'17px Arial','#202523','right')});
  g.fillStyle='#183642';g.fillRect(12,h-73,w-24,61);txt(g,st&&st.phase==='pay'?'PAYMENT':'TOTAL',28,h-42,'bold 25px Arial','#fff','left');txt(g,on&&st.cur?st.cur.tot||'$0.00':'$0.00',w-26,h-42,'bold 30px Arial',STORE_BRAND.colors.primary,'right');R.ptex.needsUpdate=true;
  var c=R.cc.getContext('2d');c.fillStyle='#101b17';c.fillRect(0,0,R.cc.width,R.cc.height);txt(c,on&&st.cur?'TOTAL '+(st.cur.tot||'$0.00'):(on?'WELCOME':'CLOSED'),R.cc.width/2,28,'bold 24px Arial','#f5f5ef');txt(c,on&&st.cur?'THANK YOU FOR SHOPPING':'PLEASE WAIT',R.cc.width/2,57,'14px Arial','#b8c4bc');R.ctex.needsUpdate=true;drawTerminal(R)}
function regModel(n,r){var x0=r[0],y0=r[1],x1=r[2],y1=r[3],cx=(x0+x1)/2,TOP=3.0,root=new THREE.Group();root.name='checkout-register-'+n;root.userData={register:n,kind:'checkout-hardware'};scene.add(root);
  var metal=M.trim,black=M.rubber,cab=M.counterFront,topMat=M.counterTop;
  // Existing 3.0 ft counter envelope and plan-derived footprint stay unchanged.
  regCase(root,x0+0.08,y0+0.1,x1-0.08,y1-0.08,0.25,TOP-0.08,cab,0.045);regCase(root,x0+0.04,y0+0.08,x1-0.04,y1-0.04,0.12,0.26,black,0.022);
  // Recessed customer-side panels, toe kick, door seams and brushed pulls.
  regCase(root,x0+0.15,y1-0.11,cx-0.06,y1-0.045,0.52,TOP-0.2,M.counterFront,0.018);regCase(root,cx+0.06,y1-0.11,x1-0.15,y1-0.045,0.52,TOP-0.2,M.counterFront,0.018);
  [cx-0.12,cx+0.27].forEach(function(x){regCase(root,x,y1-0.136,x+0.045,y1-0.108,1.18,1.36,metal,0.012);regCylinder(root,x+0.02,y1-0.15,1.12,1.2,0.018,black,8)});
  for(var q=0;q<6;q++){var bx=x0+0.22+q*((x1-x0-0.44)/5);regCase(root,bx,y1-0.14,bx+0.025,y1-0.106,0.61,0.66,metal,0.006)}
  // Slight overhang, layered laminate top and metal edge band.
  regCase(root,x0-0.045,y0-0.04,x1+0.045,y1+0.045,TOP-0.09,TOP,topMat,0.04);regCase(root,x0-0.035,y0-0.025,x1+0.035,y0+0.018,TOP-0.105,TOP-0.065,metal,0.012);regCase(root,x0-0.035,y1+0.018,x1+0.035,y1+0.04,TOP-0.105,TOP-0.065,metal,0.012);
  // Cash drawer is mounted under the cashier edge. Only its tray group moves.
  regCase(root,cx-0.69,y0+0.22,cx+0.69,y0+0.91,TOP-0.78,TOP-0.36,black,0.026);var drawer=new THREE.Group();drawer.name='cash-drawer-register-'+n;root.add(drawer);
  regCase(drawer,cx-0.63,y0+0.12,cx+0.63,y0+0.22,TOP-0.76,TOP-0.36,metal,0.018);regCase(drawer,cx-0.60,y0+0.2,cx+0.60,y0+0.74,TOP-0.72,TOP-0.39,mat(0x25292b),0.018);
  for(var d=0;d<5;d++)regCase(drawer,cx-0.54+d*0.22,y0+0.28,cx-0.36+d*0.22,y0+0.62,TOP-0.66,TOP-0.61,mat(0x50565a),0.006);
  for(var d2=0;d2<5;d2++)regCase(drawer,cx-0.54+d2*0.22,y0+0.65,cx-0.36+d2*0.22,y0+0.70,TOP-0.66,TOP-0.61,mat(0x50565a),0.006);
  regCase(drawer,cx-0.23,y0+0.095,cx+0.23,y0+0.145,TOP-0.63,TOP-0.49,metal,0.015);regCase(drawer,cx-0.095,y0+0.06,cx+0.095,y0+0.09,TOP-0.58,TOP-0.54,black,0.009);
  // Cashier touchscreen: 15.6 in class proportions, without a vendor mark.
  var mx=cx-0.25,my=y0+0.72,pc=document.createElement('canvas');pc.width=640;pc.height=360;var ptex=tuneTexture(new THREE.CanvasTexture(pc));
  regCase(root,mx-0.71,my-0.07,mx+0.71,my+0.07,TOP+0.64,TOP+1.43,black,0.055);
  // Narrow front bezel rails leave the rear of the monitor as a single dark molded shell.
  var bezelY=my-0.084,bezelY1=my-0.072;
  regCase(root,mx-0.71,bezelY,mx-0.625,bezelY1,TOP+0.64,TOP+1.43,black,0.012);regCase(root,mx+0.625,bezelY,mx+0.71,bezelY1,TOP+0.64,TOP+1.43,black,0.012);
  regCase(root,mx-0.625,bezelY,mx+0.625,bezelY1,TOP+0.64,TOP+0.68,black,0.008);regCase(root,mx-0.625,bezelY,mx+0.625,bezelY1,TOP+1.39,TOP+1.43,black,0.008);
  regPlane(root,mx,my-0.078,TOP+1.035,1.25,0.703,0,-1,new THREE.MeshBasicMaterial({map:ptex,toneMapped:false}));
  regCase(root,mx-0.22,my-0.0,mx+0.22,my+0.16,TOP+0.11,TOP+0.63,metal,0.04);regCase(root,mx-0.44,my-0.08,mx+0.43,my+0.27,TOP+0.035,TOP+0.14,black,0.035);
  // Low-profile keyboard and tucked cable channel.
  regCase(root,mx-0.47,y0+0.28,mx+0.39,y0+0.62,TOP+0.025,TOP+0.075,black,0.018);for(var kr=0;kr<3;kr++)for(var kc=0;kc<10;kc++)regCase(root,mx-0.41+kc*0.078,y0+0.31+kr*0.087,mx-0.365+kc*0.078,y0+0.36+kr*0.087,TOP+0.076,TOP+0.095,metal,0.006);
  // Receipt printer with paper slot and a reusable paper display driven by actual receipts.
  var prx=x0+0.43,pry=y0+0.31;regCase(root,prx-0.30,pry-0.22,prx+0.30,pry+0.22,TOP+0.025,TOP+0.32,mat(0x34393d),0.055);regCase(root,prx-0.20,pry-0.235,prx+0.20,pry-0.20,TOP+0.20,TOP+0.23,black,0.01);
  regCase(root,prx-0.18,pry-0.28,prx+0.18,pry-0.235,TOP+0.18,TOP+0.205,metal,0.008);
  var receiptCanvas=document.createElement('canvas');receiptCanvas.width=256;receiptCanvas.height=512;var receiptTex=tuneTexture(new THREE.CanvasTexture(receiptCanvas)),receiptMat=new THREE.MeshBasicMaterial({map:receiptTex,transparent:true,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}),paper=regPlane(root,prx,pry-0.255,TOP+0.36,0.21,0.42,0,-1,receiptMat);paper.visible=false;
  // Integrated inset bi-optic scanner. Its two glass windows stay flush to the worktop.
  var sx=cx+0.48,sy=y1-0.7;regCase(root,sx-0.38,sy-0.31,sx+0.38,sy+0.31,TOP-0.012,TOP+0.018,black,0.035);regCase(root,sx-0.29,sy-0.23,sx+0.29,sy+0.23,TOP+0.018,TOP+0.026,M.glass,0.025);
  var scannerGlow=new THREE.MeshBasicMaterial({color:0xff2435,transparent:true,opacity:0,depthWrite:false,toneMapped:false});regCase(root,sx-0.28,sy-0.014,sx+0.28,sy+0.014,TOP+0.027,TOP+0.03,scannerGlow,0.003);
  regCase(root,sx-0.29,y1-0.105,sx+0.29,y1-0.055,TOP+0.05,TOP+0.59,black,0.028);regCase(root,sx-0.22,y1-0.05,sx+0.22,y1-0.043,TOP+0.12,TOP+0.51,M.glass,0.018);
  // Tethered handheld imager and cradle, reachable from the cashier work zone.
  var hx=x0+0.32,hy=y0+0.79;regCase(root,hx-0.16,hy-0.14,hx+0.16,hy+0.14,TOP+0.02,TOP+0.12,metal,0.03);regCase(root,hx-0.075,hy-0.025,hx+0.075,hy+0.10,TOP+0.12,TOP+0.43,black,0.026);regCase(root,hx-0.15,hy-0.04,hx+0.15,hy+0.12,TOP+0.40,TOP+0.56,black,0.03);regCase(root,hx-0.095,hy-0.045,hx+0.095,hy-0.035,TOP+0.44,TOP+0.52,M.scanGlass,0.006);
  regRod(root,[hx+0.10,hy+0.02,TOP+0.12],[hx+0.37,hy-0.14,TOP+0.05],0.014,black,6);regRod(root,[hx+0.37,hy-0.14,TOP+0.05],[mx+0.32,y0+0.18,TOP-0.01],0.014,black,6);
  // Customer-facing payment terminal with a readable live canvas, chip slot and raised bezel.
  var px=x1-0.37,py=y1-0.42,ptc=document.createElement('canvas');ptc.width=256;ptc.height=256;var ptx=tuneTexture(new THREE.CanvasTexture(ptc));
  // Mount the customer display just outside the molded case so close views cannot occlude it.
  regCase(root,px-0.26,py-0.18,px+0.26,py+0.18,TOP+0.08,TOP+0.25,black,0.045);regCase(root,px-0.23,py-0.15,px+0.23,py+0.15,TOP+0.24,TOP+0.67,black,0.04);regPlane(root,px,py+0.185,TOP+0.455,0.39,0.37,0,1,new THREE.MeshBasicMaterial({map:ptx,toneMapped:false}));regCase(root,px-0.18,py+0.08,px+0.18,py+0.11,TOP+0.28,TOP+0.31,metal,0.008);
  for(var kr2=0;kr2<4;kr2++)for(var kc2=0;kc2<3;kc2++)regCase(root,px-0.16+kc2*0.12,py-0.12+kr2*0.072,px-0.08+kc2*0.12,py-0.07+kr2*0.072,TOP+0.265,TOP+0.29,kr2===3&&kc2===2?mat(0x31805c):metal,0.006);
  // Customer display and pole, oriented to the customer side of the lane.
  var cc=document.createElement('canvas');cc.width=320;cc.height=160;var ctex=tuneTexture(new THREE.CanvasTexture(cc)),cx2=x0+0.38,cy2=y1-0.28;
  regCylinder(root,cx2,cy2,TOP,TOP+1.04,0.035,metal,12);regCase(root,cx2-0.34,cy2-0.08,cx2+0.34,cy2+0.08,TOP+0.98,TOP+1.30,black,0.035);regPlane(root,cx2,cy2+0.085,TOP+1.14,0.61,0.25,0,1,new THREE.MeshBasicMaterial({map:ctex,toneMapped:false}));
  // Small fasteners, rear cable clips and existing lane sign.
  for(var screw=0;screw<4;screw++){var sx2=x0+0.14+screw*((x1-x0-0.28)/3);regCylinder(root,sx2,y0+0.045,TOP-0.055,TOP-0.045,0.018,metal,8)}
  regCase(root,mx+0.45,y0+0.88,mx+0.55,y0+0.98,TOP-0.02,TOP+0.055,black,0.012);regCase(root,prx+0.24,y0+0.30,prx+0.30,y0+0.36,TOP-0.02,TOP+0.05,black,0.01);
  regCylinder(root,x0+0.12,y0+0.25,TOP,6.9,0.045,metal,12);var ll=cmat('lane'+n,256,160,function(g,w,h){g.fillStyle=STORE_BRAND.colors.primary;g.fillRect(0,0,w,h);g.fillStyle='#111';g.fillRect(0,h-34,w,34);txt(g,String(n),w/2,(h-34)/2+4,'bold 104px Arial','#111');txt(g,'OPEN',w/2,h-17,'bold 24px Arial',STORE_BRAND.colors.primary)},true),llSide=cmat('laneSide'+n,160,160,function(g,w,h){g.fillStyle=STORE_BRAND.colors.primary;g.fillRect(0,0,w,h);g.fillStyle='#111';g.fillRect(0,h-34,w,34);txt(g,String(n),w/2,(h-34)/2+4,'bold 104px Arial','#111');txt(g,'OPEN',w/2,h-17,'bold 21px Arial',STORE_BRAND.colors.primary)},true);
  // Keep register numbers readable from all four customer approach directions.
  regCase(root,x0-0.28,y0+0.10,x0+0.50,y0+0.42,6.9,7.45,black,0.035);regPlane(root,x0+0.11,y0+0.425,7.17,0.72,0.5,0,1,ll);regPlane(root,x0+0.11,y0+0.095,7.17,0.72,0.5,0,-1,ll);regPlane(root,x0-0.283,y0+0.26,7.17,0.32,0.5,-1,0,llSide);regPlane(root,x0+0.503,y0+0.26,7.17,0.32,0.5,1,0,llSide);
  REGS[n]={n:n,x0:x0,x1:x1,y0:y0,y1:y1,cx:cx,top:TOP,root:root,pc:pc,ptex:ptex,cc:cc,ctex:ctex,ptc:ptc,ptx:ptx,paymentStatus:'ready',receiptCanvas:receiptCanvas,receiptTex:receiptTex,receiptPaper:paper,scannerGlow:scannerGlow,drawer:drawer,carousel:null,scanUntil:0,drawerUntil:0,receiptUntil:0,bagging:false,items:[]};drawPOS(n,null)}
function bagStand(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2,TOP=3.0,root=new THREE.Group();root.name='checkout-bag-carousel-'+m.id;root.position.set(cx,0,-cy);scene.add(root);for(var si=0;si<SOLIDS.length;si++){var ss=SOLIDS[si];if(ss.tag==='misc'&&Math.abs(ss.x0-m.x0)<0.01&&Math.abs(ss.x1-m.x1)<0.01&&Math.abs(ss.y0-m.y0)<0.01&&Math.abs(ss.y1-m.y1)<0.01)ss.height=TOP+0.74}
  // The measured bagging footprint remains fixed. Turntable, center spindle and six light hooks share one assembly.
  regCase(root,-(m.x1-m.x0)/2+0.08,0,(m.x1-m.x0)/2-0.08,m.y1-m.y0-0.08,0.16,TOP-0.08,M.cab,0.04);regCase(root,-(m.x1-m.x0)/2+0.04,0,(m.x1-m.x0)/2-0.04,m.y1-m.y0-0.04,0.1,0.23,M.rubber,0.02);
  var turn=new THREE.Group();root.add(turn);regCylinder(turn,0,(m.y1-m.y0)/2,TOP-0.03,TOP+0.02,0.35,M.trim,20);regCylinder(turn,0,(m.y1-m.y0)/2,TOP,TOP+0.08,0.22,M.rubber,18);regCylinder(turn,0,(m.y1-m.y0)/2,TOP+0.04,TOP+0.70,0.045,M.trim,12);regCylinder(turn,0,(m.y1-m.y0)/2,TOP+0.64,TOP+0.74,0.14,M.trim,16);
  for(var i=0;i<6;i++){var a=i*Math.PI/3+0.22,rad=Math.min(0.32,(m.x1-m.x0)*0.25),ex=Math.cos(a)*rad,ey=(m.y1-m.y0)/2+Math.sin(a)*rad;regRod(turn,[0,(m.y1-m.y0)/2,TOP+0.68],[ex,ey,TOP+0.66],0.018,M.trim,6);regRod(turn,[ex,ey,TOP+0.66],[ex,ey,TOP+0.40],0.012,M.trim,6);regRod(turn,[ex,ey,TOP+0.41],[ex+(Math.cos(a)*0.09),ey+(Math.sin(a)*0.09),TOP+0.41],0.012,M.trim,6);
    var bag=new THREE.Mesh(new THREE.PlaneGeometry(0.20,0.42),M.bagPlastic);bag.position.set(ex,TOP+0.17,-ey);bag.rotation.y=a+Math.PI/2;turn.add(bag);var gusset=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.36),M.bagPlastic);gusset.position.set(ex+Math.cos(a)*0.035,TOP+0.16,-(ey+Math.sin(a)*0.035));gusset.rotation.y=a;turn.add(gusset);regRod(turn,[ex-0.075,ey,TOP+0.34],[ex-0.035,ey,TOP+0.43],0.008,M.bagPlastic,5);regRod(turn,[ex+0.035,ey,TOP+0.43],[ex+0.075,ey,TOP+0.34],0.008,M.bagPlastic,5)}
  REGS[m.id==='bag1'?1:m.id==='bag2'?2:3].carousel=turn}
function umbrellas(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2;cylm(cx,cy,0,1.6,0.75,M.dark,16);var cols=[0x1e88e5,0x111111,0xc62828,0x6a1b9a,0x2e7d32,0xf9a825,0x546e7a];
  for(var i=0;i<14;i++){var a=i*2.4,rr=0.15+(i%3)*0.18,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;var u=cylm(x,y,0.8,3.6+(i%4)*0.12,0.09,mat(cols[i%cols.length]),6);u.rotation.z=(Math.cos(a)*0.06);u.rotation.x=(Math.sin(a)*0.06);cylm(x,y,3.6+(i%4)*0.12,3.95+(i%4)*0.12,0.03,M.black,6)}
  vplane(cx,m.y1+0.02,1.2,1.4,0.35,0,1,hdr('umb','UMBRELLAS','#1f4e8c','#fff',1.4,0.35))}
function heliumTank(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2;mbox(m.x0+0.15,m.y0+0.15,m.x1-0.15,m.y1-0.15,0,0.25,M.dark);cylm(cx,cy,0.25,4.2,0.42,mat(0x8a9a5b),16);var d=cylm(cx,cy,4.2,4.45,0.32,mat(0x8a9a5b),16);
  cylm(cx,cy,4.45,4.75,0.07,M.chrome,8);mbox(cx-0.05,cy-0.25,cx+0.05,cy+0.05,4.6,4.7,M.chrome);mbox(cx-0.3,m.y0+0.1,cx+0.3,m.y0+0.18,0.2,3.2,M.black)}
var PHOTO_KIOSK_MARBLE=null,PHOTO_KIOSK_GOLD=null;
function photoKioskMaterials(){if(!PHOTO_KIOSK_MARBLE){var tex=tuneTexture(new THREE.TextureLoader().load('/assets/materials/loose-change-kiosk/color.jpg'));tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(1,1);PHOTO_KIOSK_MARBLE=registerSharedPbr(new THREE.MeshPhysicalMaterial({color:0xffffff,map:tex,roughness:0.24,metalness:0.08,clearcoat:0.58,clearcoatRoughness:0.16,envMapIntensity:ui.mobile?0:0.46}));usePhysicalBoxUV(PHOTO_KIOSK_MARBLE,1.8)}if(!PHOTO_KIOSK_GOLD)PHOTO_KIOSK_GOLD=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xe9c45b,emissive:0x342307,emissiveIntensity:0.42,roughness:0.25,metalness:0.62,envMapIntensity:ui.mobile?0:0.58}));return{marble:PHOTO_KIOSK_MARBLE,gold:PHOTO_KIOSK_GOLD}}
function photoDropBoxModel(m){var firstChild=scene.children.length,cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2,front=m.y0-0.05,matSet=photoKioskMaterials(),screenW=Math.min(1.2,m.x1-m.x0-0.42),screenBottom=1.28,screenTop=m.h-1.55,screenX0=cx-screenW/2,screenX1=cx+screenW/2,trim=0.08,root=new THREE.Group();root.name='photo-drop-box-upload-kiosk';mbox(m.x0,m.y0,m.x1,m.y1,0,m.h,matSet.marble);
  // Polished stone and a warm-metal threshold make the intake feel like a permanent store feature.
  mbox(m.x0,front-0.04,m.x1,m.y0+0.06,0.12,0.23,matSet.gold);
  mbox(screenX0-trim,front-0.10,screenX1+trim,front-0.02,screenBottom-trim,screenTop+trim,matSet.gold);
  mbox(screenX0,front-0.15,screenX1,front-0.08,screenBottom,screenTop,mat(0x111315));
  vplane(cx,front-0.155,(screenBottom+screenTop)/2,screenW-0.16,screenTop-screenBottom-0.16,0,-1,hdr('photo-upload-screen','Upload','#111315','#f6f3eb',screenW-0.16,screenTop-screenBottom-0.16));
  vplane(cx,front-0.158,0.56,screenW-0.22,0.28,0,-1,hdr('photo-upload-note','Tap to add photos','#111315','#f2cf69',screenW-0.22,0.28));
  brandMark(cx,front-0.16,m.h-0.72,0,1.05,0.58,scene);
  scene.children.slice(firstChild).forEach(function(part){scene.remove(part);part.traverse(function(node){if(node.isMesh)node.userData.photoDropBox=true});part.position.x-=cx;part.position.z+=cy;root.add(part)});root.position.set(cx,0,-cy);root.rotation.y=Number.isFinite(m.yaw)?m.yaw:Math.atan2(49-cx,-(10-cy));root.userData.photoDropBox=true;scene.add(root)}
function chimes(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2;cylm(cx,cy,0,0.08,0.6,M.dark,16);cylm(cx,cy,0,5.6,0.04,M.chrome);
  for(var i=0;i<6;i++){var a=i*Math.PI/3,x=cx+Math.cos(a)*0.55,y=cy+Math.sin(a)*0.55;cylm(x,y,4.0+(i%2)*0.6,4.2+(i%2)*0.6,0.18,M.wood,10);
    for(var k=0;k<5;k++){var ka=k*1.256;cylm(x+Math.cos(ka)*0.12,y+Math.sin(ka)*0.12,2.7+(i%2)*0.6+(k%3)*0.15,4.0+(i%2)*0.6,0.018,M.chrome,6)}}
  vplane(cx,cy+0.62,5.25,1.2,0.3,0,1,hdr('chimes','WIND CHIMES','#1f4e8c','#fff',1.2,0.3))}
function easPedestals(){
  // Electronic article surveillance (EAS) pedestals flank the entrance opening.
  // P30 marks place them just inside the vestibule on the floor-plan sensor line.
  [V.door_x0-0.32,V.door_x1+0.32].forEach(function(x,i){var y=4.2;
    mbox(x-0.22,y-0.18,x+0.22,y+0.18,0,0.18,M.black);
    mbox(x-0.16,y-0.12,x+0.16,y+0.12,0.18,5.9,mat(0x454c54));
    mbox(x-0.2,y-0.14,x+0.2,y+0.14,5.25,5.95,mat(0x303740));
    cylm(x,y,5.72,5.82,0.075,mat(i?0x30b77a:0x2e78c5),12);
    SOLIDS.push({x0:x-0.22,y0:y-0.18,x1:x+0.22,y1:y+0.18,tag:'EAS-pedestal',height:5.95});
  });
}
/* One shared brand-yellow handlebar material for every cart, GLB and fallback. It matches the GLB's own 'teal' handle material (rough 0.7, non-metal) and is untextured, so there is no extra download or draw cost. */
var CART_HANDLE_MAT=null;
function cartHandleMaterial(){return CART_HANDLE_MAT||(CART_HANDLE_MAT=new THREE.MeshStandardMaterial({color:new THREE.Color(STORE_BRAND.colors.primary),roughness:0.7,metalness:0}))}
/* shopping-trolley.glb has two meshes: 'shopping-trolley_0' (dark body, 1188 verts) and 'shopping-trolley_1' (the 36-vertex handlebar box, the only user of the 'teal' material). Recolor only that mesh. */
function tintCartHandle(root){root.traverse(function(o){if(o.isMesh&&o.material&&!Array.isArray(o.material)&&o.material.name==='teal')o.material=cartHandleMaterial()})}
function cart(x,y,ry){var g=new THREE.Group(),model=COLD_MODELS.modelShoppingTrolley,fallback=new THREE.Group();g.name='shopping-trolley-instance';g.userData.asset='shopping-trolley.glb';g.userData._cartFallback=fallback;if(model&&model.scene){var o=model.scene.clone(true),cartScale=model.scale||3.28;o.position.copy(model.center).multiplyScalar(-cartScale);o.scale.setScalar(cartScale);tintCartHandle(o);g.add(o);g.position.set(x,1.73,-y);g.userData._cartModelLoaded=true}else{ // Minimal wire-frame fallback; never substitute the former solid yellow panels.
    function rod(a,b,r,material){var d=new THREE.Vector3().subVectors(b,a),mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),6),material);mesh.position.copy(a).add(b).multiplyScalar(0.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());fallback.add(mesh)}
    var metal=M.chrome,handle=cartHandleMaterial();[-0.65,0.65].forEach(function(x0){rod(new THREE.Vector3(x0,0,-1),new THREE.Vector3(x0,1.8,1),0.025,metal);rod(new THREE.Vector3(x0,0,-1),new THREE.Vector3(x0,0,1),0.025,metal);rod(new THREE.Vector3(x0,1.8,1),new THREE.Vector3(x0,1.8,-0.35),0.025,metal);rod(new THREE.Vector3(x0,0,1),new THREE.Vector3(x0,1.8,1),0.025,metal)});for(var k=0;k<5;k++){var yy=.25+k*.34;rod(new THREE.Vector3(-.65,yy,-.75),new THREE.Vector3(.65,yy,-.75),0.018,metal);rod(new THREE.Vector3(-.65,yy,-.75),new THREE.Vector3(-.65,yy,0.8),0.018,metal);rod(new THREE.Vector3(.65,yy,-.75),new THREE.Vector3(.65,yy,0.8),0.018,metal)}rod(new THREE.Vector3(-.65,1.8,-.35),new THREE.Vector3(.65,1.8,-.35),0.04,handle);g.add(fallback);g.position.set(x,0,-y)}g.rotation.y=ry;SHOPPING_CARTS.push(g);scene.add(g);return g}
function refreshShoppingCarts(){var model=COLD_MODELS.modelShoppingTrolley;if(!model||!model.scene)return;SHOPPING_CARTS.forEach(function(g){if(g.userData._cartModelLoaded)return;var fallback=g.userData._cartFallback;if(fallback){fallback.visible=false}var o=model.scene.clone(true),scale=model.scale||3.28;o.position.copy(model.center).multiplyScalar(-scale);o.scale.setScalar(scale);tintCartHandle(o);g.add(o);g.position.y=1.73;g.userData._cartModelLoaded=true})}
function cartCorral(m){var n=5,rows=2,pitch=1.02,x0=(m.x0+m.x1)/2-(n-1)*pitch/2;for(var r=0;r<rows;r++){var y=m.y0+1.45+r*((m.y1-m.y0)-2.9);for(var i=0;i<n;i++)cart(x0+i*pitch,y,Math.PI/2)}
  mbox(m.x0,m.y0,m.x1,m.y0+0.08,2.4,2.5,M.chrome);mbox(m.x0,m.y1-0.08,m.x1,m.y1,2.4,2.5,M.chrome);[[m.x0,m.y0],[m.x0,m.y1-0.08],[m.x1-0.08,m.y0],[m.x1-0.08,m.y1-0.08]].forEach(function(p){mbox(p[0],p[1],p[0]+0.08,p[1]+0.08,0,2.5,M.chrome)});
  faceSign(m.x1+0.05,(m.y0+m.y1)/2,3.0,2.4,0.45,'carts','CARTS',STORE_BRAND.colors.primary,'#111')}
function basketStack(x,y){for(var i=0;i<6;i++){var z=0.15+i*0.17;mbox(x-0.6,y-0.42,x+0.6,y+0.42,z,z+0.04,M.red);mbox(x-0.6,y-0.42,x+0.6,y-0.38,z,z+0.75,M.red);mbox(x-0.6,y+0.38,x+0.6,y+0.42,z,z+0.75,M.red)}
  mbox(x-0.62,y-0.05,x+0.62,y+0.05,1.15,1.2,M.black);faceSign(x,y,1.75,1.1,0.3,'bask','BASKETS','#c8102e','#fff')}
function sanitizer(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2;faceSign(cx,cy,5.0,1.3,0.32,'sanit2','SANITIZER','#1f4e8c','#fff');cylm(cx,cy,0,0.06,0.45,M.dark,16);cylm(cx,cy,0,4.0,0.05,M.chrome);mbox(cx-0.28,cy-0.15,cx+0.28,cy+0.15,3.6,4.6,M.white);mbox(cx-0.25,cy+0.15,cx+0.25,cy+0.17,3.7,4.5,hdr('sanit','SANITIZER','#1f4e8c','#fff',0.5,0.8))}
function atm(m){var cx=(m.x0+m.x1)/2;mbox(m.x0+0.2,m.y0+0.2,m.x1-0.2,m.y1-0.2,0,m.h,mat(0x23507a));mbox(m.x0+0.2,m.y1-0.6,m.x1-0.2,m.y1-0.18,3.0,3.2,M.dark);
  var sc=cmat('atm',256,192,function(g,w,h){g.fillStyle='#0b2a4a';g.fillRect(0,0,w,h);txt(g,'PHONE',w/2,60,'bold 34px Arial','#7fe0ff');txt(g,'RECYCLING KIOSK',w/2,110,'bold 26px Arial','#fff');txt(g,'Get cash today',w/2,155,'20px Arial',STORE_BRAND.colors.primary)},true);
  vplane(cx,m.y1-0.19,4.3,1.3,0.95,0,1,sc);mbox(m.x0+0.5,m.y1-0.2,m.x1-0.5,m.y1-0.15,2.2,2.9,M.black)}
function iceChest(m){mbox(m.x0,m.y0,m.x1,m.y1,0,m.h,M.white);mbox(m.x0+0.1,m.y0-0.04,m.x1-0.1,m.y0,1.0,m.h-0.4,mat(0xe3eef7));vplane((m.x0+m.x1)/2,m.y0-0.05,m.h-0.9,m.x1-m.x0-0.6,0.8,0,-1,hdr('ice','ICE','#1565c0','#fff',m.x1-m.x0-0.6,0.8))}
function poolRack(m){mbox(m.x0,m.y0,m.x1,m.y1,0,0.2,M.grey);var cols=[0xff4081,0x00e5ff,0xffea00,0x76ff03,0xff9100,0x7c4dff];for(var i=0;i<24;i++){var x=m.x0+0.3+(i%12)*((m.x1-m.x0-0.6)/11),y=m.y0+0.6+Math.floor(i/12)*1.6;cylm(x,y,0.2,4.8,0.13,mat(cols[i%6]),8)}}
function cartHba(m,col){var cx=(m.x0+m.x1)/2;[0.4,1.6,2.8].forEach(function(z){mbox(m.x0,m.y0,m.x1,m.y1,z,z+0.08,mat(col));mbox(m.x0,m.y0,m.x1,m.y0+0.05,z,z+0.35,mat(col))});[[m.x0,m.y0],[m.x1-0.06,m.y0],[m.x0,m.y1-0.06],[m.x1-0.06,m.y1-0.06]].forEach(function(p){mbox(p[0],p[1],p[0]+0.06,p[1]+0.06,0.1,3.4,M.grey);cylm(p[0]+0.03,p[1]+0.03,0,0.18,0.09,M.black,8)})}
function tierTable(m,key){var steps=3,d=(m.y1-m.y0)/steps;for(var i=0;i<steps;i++){var y0=m.y0+i*d,z=1.0+i*0.75;mbox(m.x0,y0,m.x1,m.y1,0,z,mat(0x8d96a3));
    var r={ox:m.x1,oy:y0,dx:-1,dy:0,nx:0,ny:-1,len:m.x1-m.x0,dep:d-0.05,h:z+0.9,noTags:true};if(!BAY_MODE||BAY_3D_STOCK)fillStretch(r,0.05,r.len-0.05,{key:key,mode:'shelf'},[z+0.01],m.id+i);if(BAY_MODE){r.owner='DISPLAY-'+String(m.id).toUpperCase();r.face='S';r.fixtureId=r.owner+'-T'+(i+1);r.fixtureType='tier table';r.keepModel=BAY_3D_STOCK;r.noLegacy=true;r.segs=[{a0:0,a1:r.len,type:key}];bayCollect(r,[z+0.01])}}}
function stanchions(){
  // Five short checkout gondolas trace the former belt queue run. These are
  // low, double-sided impulse fixtures with four merchandisable shelf levels.
  // Keep each module on the measured queue line (y=16.4), clear of register fronts.
  for(var i=0;i<5;i++){
    var x0=17.2+i*4.02, m={id:'queue-snack-gondola-'+(i+1),x0:x0,y0:15.62,x1:x0+3.82,y1:17.18,h:4.5};
    stockRack(m,[[0,1],[0,-1]],'impulse',[0.45,1.35,2.25,3.15],
      {keys:i%2?['candy','impulse']:['impulse','candy'],signCap:true,h:4.35});
    SOLIDS.push({x0:m.x0,y0:m.y0,x1:m.x1,y1:m.y1,tag:'checkout-gondola',height:m.h});
  }
}

function pallet(m){mbox(m.x0,m.y0,m.x1,m.y1,0,0.4,M.wood)}
function stackBoxes(m,bw,bd,bh,cols,z0,zmax,byLayer){var nx=Math.max(1,Math.floor((m.x1-m.x0-0.1)/bw)),ny=Math.max(1,Math.floor((m.y1-m.y0-0.1)/bd)),ox=m.x0+(m.x1-m.x0-nx*bw)/2,oy=m.y0+(m.y1-m.y0-ny*bd)/2,k=0;
  for(var z=z0;z+bh<=zmax+0.01;z+=bh)for(var i=0;i<nx;i++)for(var j=0;j<ny;j++){mbox(ox+i*bw+0.02,oy+j*bd+0.02,ox+(i+1)*bw-0.02,oy+(j+1)*bd-0.02,z+0.01,z+bh-0.01,mat(cols[byLayer?Math.floor((z-z0+0.001)/bh)%cols.length:(k++)%cols.length]))}}
function charcoalStack(m){pallet(m);stackBoxes(m,1.3,0.95,0.42,[0x1c1c1c,0x2b2b2b,0x1d3d7a],0.4,Math.min(m.h,3.3));var lx=(m.x0+m.x1)/2,ly=(m.y0+m.y1)/2,inside=m.y0>=0;
  if(inside)faceSign(lx,0,6.3,2.2,0.48,'charc','CHARCOAL','#111',STORE_BRAND.colors.primary,lx,1);
  else faceSign(lx,ly,3.9,2.2,0.48,'charc','CHARCOAL','#111',STORE_BRAND.colors.primary)}
function caseStack(m,cols,label,bg,fg){pallet(m);stackBoxes(m,1.3,0.9,0.42,cols,0.4,Math.min(m.h,3.0),true);var lx=(m.x0+m.x1)/2,ly=(m.y0+m.y1)/2;
  cylm(lx,ly,3.4,4.3,0.03,M.chrome,6);faceSign(lx,ly,4.55,2.4,0.5,'cs'+label,label,bg,fg,null,ly)}
function trashCan(m){var cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2,r=Math.min(m.x1-m.x0,m.y1-m.y0)/2-0.02;cylm(cx,cy,0,m.h-0.15,r,mat(0x3b3f45),16);cylm(cx,cy,m.h-0.15,m.h,r+0.04,mat(0x2a2c30),16)}

/* front-end signs face the entry walkway (x = door centre line), so they read head-on walking in/out; recorded for tests/fe_signs */
var FESIGNS=[];function faceSign(x,y,z,w,h,key,label,bg,fg,tx,ty){var cx=(V.door_x0+V.door_x1)/2;tx=tx==null?cx:tx;ty=ty==null?Math.max(-3,Math.min(8,y)):ty;
  var dx=tx-x,dy=ty-y,n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;var o=vplane(x+dx*0.05,y+dy*0.05,z,w,h,dx,dy,hdr(key,label,bg,fg,w,h));FESIGNS.push({label:label,x:x,y:y,nx:dx,ny:dy,tx:tx,ty:ty});return o}
function bagRack(m){var c=M.chrome;[[m.x0,m.y0],[m.x1-0.06,m.y0],[m.x0,m.y1-0.06],[m.x1-0.06,m.y1-0.06]].forEach(function(p){mbox(p[0],p[1],p[0]+0.06,p[1]+0.06,0,m.h,c)});
  [0.35,1.9,3.35].forEach(function(z){mbox(m.x0,m.y0,m.x1,m.y1,z,z+0.05,M.grey)});
  var n=Math.floor((m.x1-m.x0-0.2)/0.36);for(var i=0;i<n;i++){var x=m.x0+0.12+i*0.36;
    mbox(x,m.y0+0.1,x+0.3,m.y1-0.12,3.41,3.41+0.55+(i%2)*0.08,mat(0xffd200));   // 25c yellow reusable bags (folded stacks)
    mbox(x,m.y0+0.1,x+0.3,m.y1-0.12,1.96,1.96+0.7,mat(0x1b1b1d));mbox(x,m.y0+0.1,x+0.3,m.y1-0.12,0.41,0.41+0.7,mat(0x1b1b1d))} // $1 black insulated totes
  faceSign((m.x0+m.x1)/2,m.y0,m.h+0.35,1.8,0.4,'bagr','REUSABLE BAGS 25\u00a2',STORE_BRAND.colors.primary,'#111',(m.x0+m.x1)/2,m.y0-5);
  faceSign((m.x0+m.x1)/2,m.y0,2.85,1.6,0.32,'tote','INSULATED TOTES $1','#111',STORE_BRAND.colors.primary,(m.x0+m.x1)/2,m.y0-5)}
var CHECKOUT_IDS={};
function buildCheckout(){initMats();var byId={};MISC.forEach(function(m){var c={};for(var k in m)c[k]=m[k];var e=0.015;c.x0+=e;c.y0+=e;c.x1-=e;c.y1-=e;byId[m.id]=c}); // render inset: no faces coplanar with walls/neighbours (z-fight)
  function H(id,fn){var m=byId[id];if(!m)return;CHECKOUT_IDS[id]=1;var oldMats=PART.mats,oldRole=PART.role,oldMisc=PART.misc;if(!/^(coke|redbull|hyd|nestle|sh)$/.test(id)){PART.mats=partMats(id);PART.role='body';PART.misc=true}try{fn(m)}finally{PART.mats=oldMats;PART.role=oldRole;PART.misc=oldMisc}}
  Object.keys(G.registers).forEach(function(n){regModel(+n,G.registers[n]);CHECKOUT_IDS['reg'+n]=1});
  ['bag1','bag2','bag3'].forEach(function(id){H(id,bagStand)});
  ['imp1','imp3'].forEach(function(id){H(id,function(m){stockRack(m,[[0,1],[0,-1]],'impulse',[0.55,1.35,2.15,2.95,3.7],{keys:['candy','impulse'],signCap:true,h:4.0})})});
  H('coke',function(m){coolerModel(m,0,1,'cokecool','ICE COLD COLA',0xc8102e)});
  H('redbull',function(m){coolerModel(m,0,1,'energy','ENERGY DRINKS',0x1a2a6c)});
  H('hyd',function(m){coolerModel(m,0,1,'iso','HYDRATION',0x0277bd)});
  H('nestle',function(m){coolerModel(m,0,1,'icecream','FROZEN TREATS',0x1565c0)});
  H('sh',function(m){var mid=(m.y0+m.y1)/2;coolerModel({id:'sh1',x0:m.x0,y0:m.y0,x1:m.x1,y1:mid-0.05,h:m.h},1,0,'drinkcool','COLD DRINKS',0x2e7d32,null,m.id);coolerModel({id:'sh2',x0:m.x0,y0:mid+0.05,x1:m.x1,y1:m.y1,h:m.h},1,0,'drinkcool','COLD DRINKS',0x0d47a1,null,m.id)});
  H('umb',function(m){umbrellas(m);bayDisplay(m,0,-1,[0.3],'umbrellas',{h:4,keepModel:true,type:'specialty display'})});H('helium',heliumTank);H('safe',photoDropBoxModel);easPedestals();
  H('rack',function(m){stockRack(m,[[0,-1],[0,1]],'impulse',[0.5,1.4,2.3,3.2,4.1],{keys:['impulse','meatsnk'],sign:'GRAB & GO',h:5.0})});
  H('frito',function(m){stockRack(m,[[0,1]],'frito',[0.5,1.55,2.6,3.65],{signCap:true,h:5.0,noTags:true})});
  H('lobby',function(m){stockRack(m,[[0,1]],'water',[0.02,0.8,1.58,2.36],{noTags:true,h:3.3});mbox(m.x0,m.y0,m.x1,m.y1,0,0.02,M.wood)});
  H('sweet',function(m){stockRack(m,[[0,1]],'sweet',[0.4,1.3,2.2,3.1,4.0],{signCap:true,h:5.0,noTags:true})});
  H('tasty',function(m){stockRack(m,[[0,1]],'sweet',[0.4,1.3,2.2,3.1,4.0],{signCap:true,h:5.0,noTags:true})});
  H('hostess',function(m){stockRack(m,[[0,1]],'sweetdeals',[0.4,1.3,2.2,3.1,4.0],{signCap:true,h:5.0,noTags:true})});
  H('hershey',function(m){stockRack(m,[[0,1],[0,-1]],'candy',[0.5,1.3,2.1,2.9,3.7],{sign:'CANDY',bg:'#4e2a14',fg:'#fff',h:4.6})});
  H('atm',atm);H('ice',function(m){iceChest(m);bayDisplay(m,0,-1,[0.3],'ice',{keepModel:true,type:'ice merchandiser'})});H('pool',function(m){poolRack(m);bayDisplay(m,0,-1,[0.3],'seasonal pool',{h:5,keepModel:true,type:'specialty display'})});H('sanit',sanitizer);H('carts',cartCorral);
  H('grill',function(m){charcoalStack(m);bayDisplay(m,0,-1,[0.3],'charcoal',{h:3.3,keepModel:true,type:'pallet display'})});H('charc',function(m){charcoalStack(m);bayDisplay(m,0,-1,[0.3],'charcoal',{h:3.3,keepModel:true,type:'pallet display'})});H('vtrash',trashCan);
  var WATERC=[0x4fc3f7,0x81d4fa,0x29b6f6],SODAC=[0xc62828,0x2e7d32,0x6d4c41,0x1565c0];
  H('fsoda',function(m){caseStack(m,[0x81d4fa,0x4fc3f7,0xc62828,0x1565c0,0xc62828],'SODA & WATER','#c8102e','#fff');bayDisplay(m,0,-1,[0.3],'soda',{h:3.0,keepModel:true,type:'pallet display'})});H('bagrack',bagRack);
  H('bask',function(m){basketStack((m.x0+m.x1)/2,(m.y0+m.y1)/2)});
  H('dvd1',function(m){stockRack(m,[[1,0]],'dvd',[0.6,1.5,2.4,3.3,4.2],{h:5.0})});H('dvd2',function(m){stockRack(m,[[1,0]],'dvd',[0.6,1.5,2.4,3.3,4.2],{h:5.0})});
  H('hbacart',function(m){cartHba(m,0x5c6bc0);bayDisplay(m,0,-1,[0.4,1.6,2.8],'health',{h:3.4,type:'HBA cart'})});H('clear',function(m){cartHba(m,0xc8102e);bayDisplay(m,0,-1,[0.4,1.6,2.8],'clearance',{h:3.4,type:'clearance cart'})});
  H('tier1',function(m){tierTable(m,'seasonal')});H('tier2',function(m){tierTable(m,'dinner')});
  stanchions();
  // The vestibule floor is at y=0.02; lift the welcome mat above it to avoid z-fighting.
  fplane(V.door_x0,V.y0+0.2,V.door_x1,V.y1-0.2,0.035,M.entmat);
  Object.keys(REGS).forEach(function(n){var R=REGS[n];fplane(R.x0-0.2,R.y0-2.4,R.x1+0.2,R.y0-0.15,0.012,M.floormat)})}
/* ===================== CUSTOMERS (mirror the sim's queue) ===================== */
var CUST=[],SIMST=null,LASTREG=1,QHEAD=[33.8,13.2],LAST_POS_KEY='';
function renderCheckoutOnce(){if(!ui.cashier||!renderer||!scene||!camera)return;try{renderer.render(scene,camera)}catch(e){}}
function qSlot(i){return [QHEAD[0]-2.1*i,QHEAD[1]]}
function mkPerson(seed){var g=new THREE.Group();g.userData.dyn=true;var h=hash32(String(seed));
  var shirt=[0x1e88e5,0xe53935,0x43a047,0x8e24aa,0xfb8c00,0x546e7a,0xf06292,0x00897b,0xfdd835][h%9],pants=[0x263238,0x1a237e,0x4e342e,0x37474f,0x6d4c41,0x1565c0][(h>>4)%6],
      skin=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac][(h>>8)%5],hair=[0x2b1b0e,0x5a3a1a,0x111111,0xb08a4a,0x9e9e9e,0x7b3f00][(h>>12)%6];
  if(!SPHG)SPHG=new THREE.SphereGeometry(1,10,8);
  function add(parent,geo,col,x,y,z,sx,sy,sz){var o=new THREE.Mesh(geo,typeof col==='number'?mat(col):col);o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o}
  var legs=[],arms=[];[-0.21,0.21].forEach(function(x){var L=new THREE.Group();L.position.set(x,2.65,0);g.add(L);add(L,boxGeo,pants,0,-1.28,0,0.3,2.56,0.34);add(L,boxGeo,0x202020,0,-2.55,0.08,0.32,0.2,0.52);legs.push(L)});
  add(g,boxGeo,shirt,0,3.7,0,0.92,2.1,0.5);add(g,boxGeo,shirt,0,4.65,0,1.0,0.25,0.52);
  [-0.6,0.6].forEach(function(x){var A=new THREE.Group();A.position.set(x,4.62,0);g.add(A);add(A,boxGeo,shirt,0,-0.55,0,0.24,1.1,0.26);add(A,boxGeo,skin,0,-1.45,0,0.2,0.75,0.22);arms.push(A)});
  add(g,boxGeo,skin,0,4.9,0,0.22,0.25,0.22);add(g,SPHG,skin,0,5.28,0,0.36,0.42,0.38);add(g,SPHG,hair,0,5.45,-0.05,0.38,0.32,0.38);add(g,boxGeo,skin,0,5.27,0.38,0.08,0.12,0.08);
  var basket=new THREE.Group();add(basket,boxGeo,M.red,0,0,0,0.9,0.5,0.55);add(basket,boxGeo,0x111111,0,0.4,0,0.06,0.35,0.06);var basketContents=new THREE.Group();basket.add(basketContents);basket.position.set(0.75,2.2,0.15);g.add(basket);
  var bag=new THREE.Group();add(bag,boxGeo,M.bag,0,0,0,0.55,0.75,0.25);bag.position.set(-0.75,2.25,0.05);bag.visible=false;g.add(bag);
  var sc=0.92+(h%14)/100;g.scale.setScalar(sc);scene.add(g);return {g:g,legs:legs,arms:arms,basket:basket,basketContents:basketContents,bag:bag}}
var CUST_BASKET_GEO={},CUST_BASKET_MAT={};
function customerBasketShape(sku){if(/^0925/.test(sku))return 'roll';if(/^0109|^0994/.test(sku))return 'can';if(/^0905|^9191/.test(sku))return 'bottle';if(/^1647/.test(sku))return 'bread';return 'box'}
function customerBasketProduct(item,index){var sku=String(item.sku||''),shape=customerBasketShape(sku),key=shape,colors={'0109-0601':0x2872a5,'0994-7804':0x438a3c,'3955-2501':0x4b8e66,'1647-6852':0xd8a45d,'0925-9148':0xe6e4d9,'9191-0611':0x2f8e70,'0905-3026':0x9d2823};
  if(!CUST_BASKET_GEO[key])CUST_BASKET_GEO[key]=shape==='can'?new THREE.CylinderGeometry(1,1,1,10):shape==='roll'?new THREE.CylinderGeometry(1,1,1,12):shape==='bottle'?new THREE.CylinderGeometry(0.78,1,1,10):new THREE.BoxGeometry(1,1,1);
  if(!CUST_BASKET_MAT[sku])CUST_BASKET_MAT[sku]=new THREE.MeshStandardMaterial({color:colors[sku]||0x6e87a0,roughness:shape==='bottle'?0.38:0.78,metalness:shape==='can'?0.22:0});
  var mesh=new THREE.Mesh(CUST_BASKET_GEO[key],CUST_BASKET_MAT[sku]),slots=[[-0.24,0.39,-0.11],[0,0.43,-0.11],[0.24,0.39,-0.11],[-0.12,0.4,0.12],[0.12,0.43,0.12]],s=slots[index%slots.length];
  mesh.scale.set(shape==='roll'?0.17:shape==='bottle'?0.12:shape==='can'?0.13:0.18,shape==='roll'?0.38:shape==='bottle'?0.39:shape==='can'?0.27:shape==='bread'?0.28:0.30,shape==='roll'?0.17:shape==='bottle'?0.12:shape==='can'?0.13:shape==='bread'?0.14:0.16);
  mesh.position.set(s[0],s[1],s[2]);mesh.userData.sku=sku;return mesh}
function customerBasketSync(c,items){if(!c||!c.p||!c.p.basketContents)return;items=Array.isArray(items)?items:[];var signature=items.map(function(i){return (i.sku||i.name||'item')+':'+(i.qty||1)}).join('|');if(signature===c.basketSignature)return;c.basketSignature=signature;while(c.p.basketContents.children.length)c.p.basketContents.remove(c.p.basketContents.children[0]);var q=0;items.forEach(function(i){var n=Math.max(1,Math.min(3,i.qty||1));for(var j=0;j<n&&q<5;j++)c.p.basketContents.add(customerBasketProduct(i,q++))})}
function spawnCust(id){var p=mkPerson(id);var c={id:id,x:43.2,y:-3.6,p:p,path:[],state:'new',ph:Math.random()*6,face:[0,1]};CUST.push(c);c.path=[[43.2,7.5]];return c}
function custById(id){for(var i=0;i<CUST.length;i++)if(CUST[i].id===id)return CUST[i];return null}
function activeReg(){return ui.cashier?ui.cashier.reg:LASTREG}
function custSync(st){SIMST=st;var seen={},q=st.queue||[];
  q.forEach(function(qc,i){var c=custById(qc.id)||spawnCust(qc.id);seen[qc.id]=1;customerBasketSync(c,qc.basket);if(c.state!=='queue'||c.slot!==i){var s=qSlot(Math.min(i,8));
      c.path=(c.state==='new'?[[43.2,7.5],[36.2,QHEAD[1]]]:[]).concat([s]);c.state='queue';c.slot=i;c.face=[-1,0]}});
  if(st.cur){var c=custById(st.cur.id);if(!c){c=spawnCust(st.cur.id);c.path=[[43.2,7.5],[36.2,QHEAD[1]]]}seen[st.cur.id]=1;customerBasketSync(c,st.cur.basket);
    if(c.state!=='counter'){var R=REGS[activeReg()];c.state='counter';c.reg=R.n;c.path=(c.path.length?c.path:[]).concat([[R.cx+0.3,QHEAD[1]-0.4],[R.cx+0.3,R.y1+1.0]]);c.face=[0,-1]}
    c.belt=st.cur.belt;c.lines=st.cur.lines}
  CUST.forEach(function(c){if(!seen[c.id]&&c.state!=='leave'){var served=c.state==='counter';c.state='leave';c.p.basket.visible=false;c.p.bag.visible=served;
    c.path=[[c.x,Math.max(c.y,10.1)],[36.2,10.1],[43.2,7.5],[43.2,-3.8]];clearCounter(c)}});
  Object.keys(REGS).forEach(function(n){drawPOS(+n,st)});
  var cur=st.cur||null,posKey=JSON.stringify([st.started,st.running,st.paused,st.phase,cur&&cur.id,cur&&cur.phase,cur&&cur.tot,cur&&cur.list||[]]);
  if(ui.cashier&&posKey!==LAST_POS_KEY){LAST_POS_KEY=posKey;renderCheckoutOnce()}}
function checkoutHardwareEvent(e){if(!e)return;var R=REGS[ui.cashier?ui.cashier.reg:LASTREG];if(!R)return;var now=performance.now(),d=e.detail||{};
  if(e.type==='scan'){R.scanUntil=now+520;if(R.scannerGlow)R.scannerGlow.opacity=0.95;setTimeout(function(){if(R.scannerGlow&&performance.now()>=R.scanUntil){R.scannerGlow.opacity=0;renderCheckoutOnce()}},560)}
  else if(e.type==='payment'){R.paymentStatus=d.status||'pending';R.paymentMethod=d.method||R.paymentMethod||'';R.paymentUntil=now+(R.paymentStatus==='pending'?15000:2600);drawTerminal(R)}
  else if(e.type==='drawer'){if(d.open){R.drawerUntil=now+1250;R.drawerTarget=0.48}else{R.drawerUntil=0;R.drawerTarget=0}
    if(ui.cashier&&!document.hasFocus()&&R.drawer)R.drawer.position.z=d.open?0.48:0;
    if(d.open)setTimeout(function(){if(ui.cashier&&R.drawer&&performance.now()>=R.drawerUntil){R.drawer.position.z=0;renderCheckoutOnce()}},1300)}
  else if(e.type==='receipt'){drawReceipt(R,d.text||'');R.receiptUntil=now+5200;if(R.receiptPaper)R.receiptPaper.visible=true;
    setTimeout(function(){if(ui.cashier&&R.receiptPaper&&performance.now()>=R.receiptUntil){R.receiptPaper.visible=false;renderCheckoutOnce()}},5300)}
  else if(e.type==='bagging'){R.bagging=!!d.active;if(R.bagging&&R.carousel)R.carousel.rotation.y+=Math.PI/3}
  renderCheckoutOnce()
}
function checkoutHardwareUpdate(dt){var now=performance.now();Object.keys(REGS).forEach(function(n){var R=REGS[n];
  if(R.scannerGlow){var rem=Math.max(0,R.scanUntil-now);R.scannerGlow.opacity=rem?0.22+0.72*(rem/520):0}
  if(R.drawer){if(now>R.drawerUntil)R.drawerTarget=0;var target=R.drawerTarget||0;R.drawer.position.z+=(target-R.drawer.position.z)*(1-Math.exp(-Math.max(0,dt)*15))}
  if(R.receiptPaper&&R.receiptPaper.visible&&now>R.receiptUntil)R.receiptPaper.visible=false;
  if(R.carousel){if(R.bagging)R.carousel.rotation.y+=Math.max(0,dt)*1.25;else R.carousel.rotation.y*=Math.exp(-Math.max(0,dt)*5)}
  if(R.paymentStatus!=='ready'&&R.paymentUntil&&now>R.paymentUntil){R.paymentStatus='ready';R.paymentMethod='';R.paymentUntil=0;drawTerminal(R)}
})}
var ITEMCOLS=[0xe53935,0x1e88e5,0xfdd835,0x43a047,0x8e24aa,0xfb8c00,0x6d4c41,0xec407a];
function clearCounter(c){(c.items||[]).forEach(function(o){scene.remove(o)});c.items=[];c.shownB=-1;c.shownL=-1}
function showCounter(c){var R=REGS[c.reg];if(!R)return;var b=c.belt||0,l=c.lines||0;if(b===c.shownB&&l===c.shownL)return;clearCounter(c);c.shownB=b;c.shownL=l;c.items=[];
  for(var i=0;i<Math.min(b,12);i++){var col=ITEMCOLS[(hash32(c.id+'b'+i))%8],w=0.25+(i%3)*0.08,hh=0.3+(i%4)*0.12;c.items.push(mbox(R.x0+0.15+(i%5)*0.32,R.y1-0.3-Math.floor(i/5)*0.32-0.12,R.x0+0.15+(i%5)*0.32+w,R.y1-0.3-Math.floor(i/5)*0.32+0.12,R.top,R.top+hh,mat(col)))}
  var bx=R.x1+0.55;for(var j=0;j<Math.min(l,9);j++){var col2=ITEMCOLS[(hash32(c.id+'l'+j))%8];c.items.push(mbox(bx-0.2+(j%3)*0.13,R.y0+0.6+Math.floor(j/3)*0.13,bx-0.1+(j%3)*0.13,R.y0+0.7+Math.floor(j/3)*0.13,R.top+0.1,R.top+0.4,mat(col2)))}
  if(l>0)c.items.push(Object.assign(new THREE.Mesh(boxGeo,M.bag),{}));var bg=c.items[c.items.length-1];if(l>0){bg.scale.set(0.55,0.7,0.35);bg.position.set(bx,R.top+0.4,-(R.y0+0.75));scene.add(bg)}}
function custUpdate(dt){for(var i=CUST.length-1;i>=0;i--){var c=CUST[i],p=c.p,moving=false;
    if(c.path.length){var t=c.path[0],dx=t[0]-c.x,dy=t[1]-c.y,d=Math.hypot(dx,dy),sp=(c.state==='counter'?6.5:3.3)*dt;if(d<=sp){c.x=t[0];c.y=t[1];c.path.shift()}else{c.x+=dx/d*sp;c.y+=dy/d*sp;c.dir=[dx/d,dy/d];moving=true}}
    if(!c.path.length&&c.state==='leave'){scene.remove(p.g);CUST.splice(i,1);continue}
    if(!c.path.length&&c.state==='counter')showCounter(c);
    var f=moving?c.dir:c.face;p.g.position.set(c.x,0,-c.y);var tr=ryFor(f[0],f[1]),cr=p.g.rotation.y,dd=Math.atan2(Math.sin(tr-cr),Math.cos(tr-cr));p.g.rotation.y=cr+dd*Math.min(1,dt*8);
    c.ph+=dt*(moving?7:1.5);var sw=moving?Math.sin(c.ph)*0.5:0;p.legs[0].rotation.x=sw;p.legs[1].rotation.x=-sw;p.arms[0].rotation.x=-sw*0.8;p.arms[1].rotation.x=c.p.basket.visible?-0.3:sw*0.8;
    p.g.position.y=moving?Math.abs(Math.sin(c.ph))*0.06:0}if(typeof checkoutHardwareUpdate==='function')checkoutHardwareUpdate(dt)}
/* ===================== CASHIER MODE (embeds the cashier simulator) ===================== */
var SIMF=null,SIMLOAD=null,SIMREADY=false,SIM_RESUME_REG=null,SIMLOAD_TIMER=0;
function registerContextBlocked(){if(ui.cashier||ui.top||ui.plan||ui._view||BAY_PICKING||MOT.fly||MOT.landing||MOT.jz>0.25)return true;var body=document.body;if(body.classList.contains('inventoryOpen')||body.classList.contains('mvopen')||body.classList.contains('optionsOpen'))return true;var start=$('start');if(start&&getComputedStyle(start).display!=='none')return true;var editor=$('bayEditor'),terms=$('retailTerms');if((editor&&getComputedStyle(editor).display!=='none')||(terms&&getComputedStyle(terms).display!=='none'))return true;var radio=$('radioPanel');if(radio&&getComputedStyle(radio).display!=='none'&&!radio.classList.contains('radio-background'))return true;return false}
function registerKeyBlocked(e){if(!e||e.ctrlKey||e.metaKey||e.altKey)return true;var a=e.target||document.activeElement,tag=a&&a.tagName||'';return !!(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(tag)))}
function nearRegister(){if(registerContextBlocked())return null;var best=null,bd=4.2;Object.keys(REGS).forEach(function(n){var R=REGS[n],d=Math.hypot(ui.pos[0]-R.cx,ui.pos[1]-(R.y0+R.y1)/2);if(d<bd&&ui.pos[1]<R.y1+3.5){bd=d;best=R}});return best}
function cashierLoading(show,message){if(!SIMLOAD)return;SIMLOAD.style.display=show?'flex':'none';SIMLOAD.textContent=message||'Loading cashier…';if(!show&&SIMLOAD_TIMER){clearTimeout(SIMLOAD_TIMER);SIMLOAD_TIMER=0}}
function ensureSim(){if(SIMF)return;SIMF=document.createElement('iframe');SIMF.id='simframe';SIMF.title='Register (cashier simulator)';SIMF.setAttribute('allow','autoplay');
  SIMF.style.cssText='position:fixed;right:0;top:0;width:min(56vw,900px);min-width:420px;height:100vh;height:100dvh;border:0;z-index:2147483000;display:none;background:#10141a;box-shadow:-6px 0 18px rgba(0,0,0,.45)';
  SIMLOAD=document.createElement('div');SIMLOAD.id='cashierLoading';SIMLOAD.setAttribute('role','status');SIMLOAD.setAttribute('aria-live','polite');SIMLOAD.style.cssText='position:fixed;right:0;top:0;width:min(56vw,900px);min-width:420px;height:100vh;height:100dvh;z-index:2147483001;display:none;align-items:center;justify-content:center;box-sizing:border-box;padding:24px;background:#10141a;color:#f3f3f3;font:600 16px/1.45 system-ui;text-align:center';SIMLOAD.textContent='Loading cashier…';
  if(ui.mobile){SIMF.style.width='60vw';SIMF.style.minWidth='0';SIMF.style.height='100%';SIMF.addEventListener('load',function(){try{var d=SIMF.contentDocument;if(d&&d.head){var st=d.createElement('style');st.textContent='html{touch-action:manipulation;-webkit-text-size-adjust:100%}';d.head.appendChild(st)}}catch(e){}if(ui.cashier)simLayout()});window.addEventListener('resize',function(){if(ui.cashier){simLayout();resize()}});window.addEventListener('orientationchange',function(){if(ui.cashier)setTimeout(function(){simLayout();resize()},80)});if(window.visualViewport)window.visualViewport.addEventListener('resize',function(){if(ui.cashier){simLayout();resize()}})}
  SIMF.addEventListener('load',function(){if(ui.cashier){simLayout();simScale()}});SIMF.addEventListener('error',function(){if(ui.cashier)cashierLoading(true,'Cashier could not load. You can exit and try again.')});SIMF.src=new URL('./register/index.html',document.baseURI).href;document.body.appendChild(SIMF);document.body.appendChild(SIMLOAD)}
/* phone-size touch devices: cashier mode shows the register sim full-screen (no 3D behind it); desktop/tablet keep the side panel */
function simFullMode(){return !!(ui.mobile&&Math.min(window.innerWidth,window.innerHeight)<=500)}
var SIMNAT=null;function simLayout(){if(!SIMF)return;var full=!!ui.cashier&&simFullMode();document.body.classList.toggle('simfull',full);
  if(full){SIMF.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;width:100vw;height:100vh;height:100dvh;min-width:0;border:0;z-index:2147483000;display:block;background:#10141a;box-shadow:none;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'}
  else if(ui.mobile){SIMF.style.cssText='position:fixed;right:0;top:0;width:60vw;min-width:0;height:100%;border:0;z-index:2147483000;display:'+(ui.cashier?'block':'none')+';background:#10141a;box-shadow:-6px 0 18px rgba(0,0,0,.45)'}
  else{SIMF.style.cssText='position:fixed;right:0;top:0;width:min(56vw,900px);min-width:420px;height:100vh;height:100dvh;border:0;z-index:2147483000;display:'+(ui.cashier?'block':'none')+';background:#10141a;box-shadow:-6px 0 18px rgba(0,0,0,.45)'}
  if(SIMLOAD){SIMLOAD.style.cssText='position:fixed;'+(full?'left:0;right:0;width:100vw;':'right:0;width:'+(ui.mobile?'60vw':'min(56vw,900px)')+';min-width:'+(ui.mobile?'0':'420px')+';')+'top:0;height:100vh;height:100dvh;z-index:2147483001;display:'+(ui.cashier&&!SIMREADY?'flex':'none')+';align-items:center;justify-content:center;box-sizing:border-box;padding:24px;background:#10141a;color:#f3f3f3;font:600 16px/1.45 system-ui;text-align:center'}
  simScale()}
function simScale(){try{if(!SIMF||!ui.mobile)return;var d=SIMF.contentDocument.documentElement,r=SIMF.getBoundingClientRect(),rotated=document.body.classList.contains('mobileLandscapeFallback'),w=rotated?window.innerHeight:(r.width||window.innerWidth*0.6),h=rotated?window.innerWidth:r.height;
  if(document.body.classList.contains('simfull')){ // fit the sim's natural layout into the viewport: fill the width, never cut off the bottom bar
    if(!SIMNAT){d.style.zoom=1;SIMNAT=[Math.max(860,d.scrollWidth),Math.max(500,d.scrollHeight)]}var zw=w/SIMNAT[0],zh=h/SIMNAT[1];d.style.zoom=Math.max(0.4,Math.min(1.2,Math.max(zh,Math.min(zw,zh*1.6)))).toFixed(3)}
  else d.style.zoom=Math.min(1,Math.max(0.45,w/860)).toFixed(3)}catch(e){}}
function simPost(o){if(SIMF&&SIMF.contentWindow)SIMF.contentWindow.postMessage(o,'*')}
function cashierResumeWhenReady(){if(!SIMREADY||!ui.cashier||SIM_RESUME_REG!==ui.cashier.reg)return false;SIM_RESUME_REG=null;cashierLoading(false);simPost({cmd:'resume',reg:ui.cashier.reg});if(typeof audioSendToCashier==='function')audioSendToCashier();try{SIMF.focus();SIMF.contentWindow.focus()}catch(e){}return true}
function enterCashier(R){if(!R||!R.n||registerContextBlocked())return false;freightInventoryClose();ensureSim();if(typeof audioRegister==='function')audioRegister(true);if(document.exitPointerLock)document.exitPointerLock();ui.cashier={reg:R.n,prev:[ui.pos[0],ui.pos[1],ui.yaw,ui.pitch]};SIM_RESUME_REG=R.n;LASTREG=R.n;LAST_POS_KEY='';keys={};touchHold={};MOT.vel=[0,0];MOT.jz=0;MOT.jv=0;MOT.sprintKey=false;MOT.run=false;
  ui.pos=[R.cx+0.35,R.y0-1.7];ui.yaw=0;ui.pitch=-0.2;SIMF.style.display='block';simLayout();var lb=$('leaveReg');if(lb)lb.style.display='block';
  if(SIMREADY)cashierResumeWhenReady();else{cashierLoading(true,'Loading Register '+R.n+'…');SIMLOAD_TIMER=setTimeout(function(){if(ui.cashier&&!SIMREADY)cashierLoading(true,'The cashier is still loading. Please wait or exit and try again.')},9000)}
  resize();if(SIMST)custSync(SIMST);hud();return true}
function leaveCashier(){if(!ui.cashier)return;if(typeof audioRegister==='function')audioRegister(false);var p=ui.cashier.prev;ui.cashier=null;SIM_RESUME_REG=null;cashierLoading(false);simPost({cmd:'pause'});if(SIMF)SIMF.style.display='none';document.body.classList.remove('simfull');var lb=$('leaveReg');if(lb)lb.style.display='none';
  ui.pos=[p[0],p[1]];ui.yaw=p[2];ui.pitch=p[3];if(camera){camera.clearViewOffset();camera.updateProjectionMatrix()}resize();try{if(SIMF)SIMF.blur();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}keys={};if(SIMST)Object.keys(REGS).forEach(function(n){drawPOS(+n,SIMST)});hud()}
function cashierView(w,h){if(!camera)return;if(ui.cashier&&simFullMode()){camera.clearViewOffset()}else if(ui.cashier){var fw=SIMF?SIMF.getBoundingClientRect().width:w*0.5;camera.setViewOffset(w,h,fw/2,0,w,h)}else camera.clearViewOffset();camera.updateProjectionMatrix()}
function gameCat(c){c=String(c||'').toLowerCase();return /pet|cat food|dog/.test(c)?'pet':/frozen|ice cream|pizza/.test(c)?'frozen':/dairy|deli/.test(c)?'dairy':/drink|soda|water|isoton|energy|juice/.test(c)?'drink':/chips|snack|candy|cookies|crackers|nuts|popcorn|gum/.test(c)?'snack':
  /cereal|pasta|soup|canned|condiment|vegetable|coffee|breakfast|baking|spice|food/.test(c)?'food':/skin|hair|soap|dental|shave|deodorant|medicine|cough|first aid|nutritional|feminine|infant|baby|diaper|wipes|incontinence|foot/.test(c)?'health':
  /cosmetic|nail|beauty/.test(c)?'beauty':/toy/.test(c)?'toys':/party|gift|greeting|craft/.test(c)?'party':/electronic|phone/.test(c)?'tech':/auto/.test(c)?'auto':/school|office/.test(c)?'school':'house'}
function sendCatalog(){try{var f=document.getElementById('simframe');if(!f||!f.contentWindow)return;var placed=SKU.all().filter(function(r){return r.placed}),items=STORE3D.freightCatalog().map(function(p){var r=placed.find(function(x){return x.sku===p.sku});return {name:p.name,price:p.price,upc:r&&r.upc||p.sku,tag:r&&r.tagCode||p.sku,sku:p.sku,slot:p.location,status:'managed',gcat:gameCat(p.category)}});f.contentWindow.postMessage({cmd:'catalog',items:items},'*')}catch(e){console.warn(e)}}
window.addEventListener('message',function(e){var d=e.data||{};if(!d.sim)return;if(d.sim==='ready'){SIMREADY=true;sendCatalog();if(ui.cashier)cashierResumeWhenReady();else if(typeof audioSendToCashier==='function')audioSendToCashier()}if(d.sim==='state')custSync(d);if(d.sim==='hardware')checkoutHardwareEvent(d);if(d.sim==='leave')leaveCashier()});
function cashierHint(){if(ui.cashier)return '<br><span style="color:#7fe08a"><b>Cashier mode — Register '+ui.cashier.reg+'</b><br>'+(ui.mobile?'Tap <b>Exit Register</b> to return to the store':'Esc or "Exit Register" to return to the store')+'</span>';var R=nearRegister();return R?'<br><span class="registerPrompt" role="status" style="color:'+STORE_BRAND.colors.primary+'"><b>'+(ui.mobile?'Tap the register to open it':'Press E to Use Register')+' '+R.n+'</b></span>':''}
