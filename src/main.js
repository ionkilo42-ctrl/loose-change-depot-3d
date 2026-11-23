/* Store Sim 3D prototype. Units: feet. World x = store width (0 = left wall), z = depth (0 = front wall). */
(function(){
'use strict';
var SM=window.StoreModel,L=SM.STORE_LAYOUT,$=function(s){return document.getElementById(s)};
var KEY_MODEL='store3d.v1.model',KEY_UI='store3d.v1.ui';
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function clamp(v,a,b){return v<a?a:v>b?b:v}
/* ---------- layout derived from STORE_LAYOUT ---------- */
var BW=L.building.width,BL=L.building.length,FLOOR_D=L.salesFloor.depth,EAVE=L.building.eave;
var SECW=L.gondola.sectionWidth,NSEC=Math.max(1,Math.floor(L.aisleLength*12/L.gondola.sectionWidthIn));
var GH=L.gondola.aisleHeightIn/12,WALLH=L.gondola.wallHeightIn/12,GD=1.25; /* gondola depth per side (ft) */
var Z0=L.aisleStartY,Z1=Z0+NSEC*SECW,PITCH=6.6,X0=7;
var DOORS=L.coolers.doors||(SM.FORMATS[L.format]||SM.FORMATS.traditionalPlus).doors,DOORW=L.coolers.doorWidthIn/12;
var CZ0=12,CX=3; /* cooler face plane */
var LEVEL_Y={'1':0.67,'2':1.78,'3':2.88,'4':3.98,'5':5.05,'SKY':GH};
var LEVEL_H={'1':1.0,'2':1.0,'3':1.0,'4':1.0,'5':0.85,'SKY':1.2};
var CATNAME={drink:'Drinks',snack:'Snacks',food:'Food',produce:'Produce',house:'Household',auto:'Auto',tech:'Tech',health:'Health',beauty:'Beauty',pet:'Pet',apparel:'Clothes',toys:'Toys',party:'Party',school:'School',season:'Seasonal',dairy:'Dairy',frozen:'Frozen',age:'Restricted'};
var CATCOL={drink:0x2f7fd8,snack:0xe8a21c,food:0xc7542b,produce:0x4caf50,house:0x8e63c9,auto:0x555b66,tech:0x26a6a6,health:0xe05a8a,beauty:0xf08fc0,pet:0x9a6b3c,apparel:0x5c6bc0,toys:0xf2d021,party:0xff6f3c,school:0x7cb342,season:0xb71c1c,dairy:0xeeeeee,frozen:0x9fd8ff,age:0x444444};
function aisleCx(i){return X0+PITCH/2+PITCH*i}
/* gondola faces (picking + rendering). side L = gondola on low-x side of walkway, faces +x */
var FACES=[];
L.aisles.forEach(function(a,i){var cx=aisleCx(i);
  FACES.push({kind:'gondola',aisle:a.id,side:'L',x:cx-1.9,nx:1,z0:Z0,z1:Z1,cats:a.cats});
  FACES.push({kind:'gondola',aisle:a.id,side:'R',x:cx+1.9,nx:-1,z0:Z0,z1:Z1,cats:a.cats})});
FACES.push({kind:'cooler',aisle:'CL',x:CX,nx:1,z0:CZ0,z1:CZ0+DOORS*DOORW});
/* back strip + egress */
var BACK_Z=FLOOR_D;
var EGRESS=[{x0:30,z0:BACK_Z,x1:36,z1:BL,name:'backroom exit route'},{x0:70,z0:0,x1:BW,z1:10,name:'front entrance'}];
var RACKS=[{x0:0.3,z0:114,x1:3,z1:130},{x0:41,z0:114,x1:43.7,z1:138},{x0:12,z0:138.3,x1:27,z1:139.7}];
var BALER={x0:6.8,z0:131,x1:9.2,z1:133};
function laneXZ(lane){if(lane==='EXIT-ROUTE')return[33,124];if(lane==='LANE-OVERFLOW-POD')return[24,117];if(lane==='FRONT')return[45,20];
  var m=/LANE(\d+)/.exec(lane||'');var i=m?(+m[1]-1):0;return[15+(i%2)*4,116+Math.floor(i/2)*2.2]}
/* ---------- static collision boxes ---------- */
var SOLIDS=[];function solid(x0,z0,x1,z1,h,col,y0){SOLIDS.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1),h:h||WALLH,col:col,y0:y0||0});}
var T=0.5,WC=0xd8d4c8;
solid(-T,0,0,BL,EAVE,WC);solid(BW,0,BW+T,BL,EAVE,WC);solid(0,-T,BW,0,EAVE,0xbfd8e8);solid(0,BL,BW,BL+T,EAVE,WC);
/* back strip wall with door gaps */
[[0,30],[36,45],[48,53],[56,61],[64,BW]].forEach(function(s){solid(s[0],BACK_Z,s[1],BACK_Z+T,EAVE,WC)});
L.backStrip.rooms.forEach(function(r){if(r.x>0)solid(r.x,BACK_Z,r.x+T,BL,EAVE,WC)});
/* vestibule */
solid(69.5,0,70,8,9,0xbfd8e8);solid(70,8,72,8.4,9,0xbfd8e8);solid(75,8,BW,8.4,9,0xbfd8e8);
/* checkout U (open side toward the back of the counter = toward sales floor) */
var CK=L.checkout;solid(CK.x,CK.y,CK.x+CK.w,CK.y+2.5,3.2,0x7a5b3a);solid(CK.x,CK.y,CK.x+2.5,CK.y+CK.d,3.2,0x7a5b3a);solid(CK.x+CK.w-2.5,CK.y,CK.x+CK.w,CK.y+CK.d,3.2,0x7a5b3a);
/* candy/gum divider racks inside the queue */
solid(CK.x+CK.w/2-0.5,CK.y+5,CK.x+CK.w/2+0.5,CK.y+CK.d,4.5,0xd04040);
FACES.forEach(function(f){if(f.kind==='gondola'){var xa=f.x,xb=f.x-f.nx*GD;solid(xa,f.z0,xb,f.z1,0)}else solid(0,f.z0,CX,f.z1,0)});
RACKS.forEach(function(r){solid(r.x0,r.z0,r.x1,r.z1,8,0x3d5fa8)});
solid(BALER.x0,BALER.z0,BALER.x1,BALER.z1,0);
/* ---------- persistence + model ---------- */
var store=new SM.Store(),ui=null;
function freshUi(){return{pos:[66,12],yaw:Math.PI,pitch:0,rtPos:{},task:null,doneLines:{},mistakes:0,mistakeLog:[],held:null,boxes:0,heldRt:null,startT:0,elapsed:0,completed:0,pay:0,settings:{low:false,drag:false,touch:false}}}
function load(){try{var m=localStorage.getItem(KEY_MODEL);if(m)store.load(CATALOG,m);else store.init(CATALOG,{day:1});ui=JSON.parse(localStorage.getItem(KEY_UI)||'null')}catch(e){console.warn('save load failed, resetting',e);store=new SM.Store().init(CATALOG,{day:1});ui=null}
  if(!ui||!ui.pos)ui=freshUi();var fu=freshUi();for(var k in fu)if(ui[k]===undefined)ui[k]=fu[k]}
function save(){try{localStorage.setItem(KEY_MODEL,store.serialize());localStorage.setItem(KEY_UI,JSON.stringify(ui))}catch(e){}}
load();
/* ---------- WebGL check ---------- */
function hasGL(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
if(!hasGL()||!window.THREE){$('glNote').innerHTML='<b style="color:#f88">WebGL is not available in this browser, so the 3D view cannot run.</b><br>Try enabling hardware acceleration in Chrome settings, or use the 2D build.';$('go').disabled=true;window.SIM={noGL:true};return}
/* ---------- renderer ---------- */
var canvas=$('c'),renderer;
try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false,powerPreference:'low-power'})}catch(e){$('glNote').textContent='WebGL failed to start: '+e.message;$('go').disabled=true;window.SIM={noGL:true};return}
renderer.shadowMap.enabled=false;
var scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2e36);scene.fog=new THREE.Fog(0x2a2e36,30,110);
var W=new THREE.Group();W.scale.z=-1;scene.add(W); /* world z = -store z so the store is not mirrored (store x=0 is on your left facing the back) */
var camera=new THREE.PerspectiveCamera(70,1,0.2,160);camera.rotation.order='YXZ';var EYE=5.3;
scene.add(new THREE.HemisphereLight(0xffffff,0x666655,0.85));var dl=new THREE.DirectionalLight(0xffffff,0.35);dl.position.set(0.3,1,0.5);scene.add(dl);
function applyQuality(){var low=ui.settings.low;renderer.setPixelRatio(low?0.6:Math.min(1,window.devicePixelRatio||1));
  camera.far=low?70:160;scene.fog.near=low?18:30;scene.fog.far=low?65:110;camera.updateProjectionMatrix();if(fillerMesh)fillerMesh.visible=!low;resize();$('oLow').className=low?'on':''}
function resize(){var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
window.addEventListener('resize',resize);
var lam={};function mat(c){return lam[c]||(lam[c]=new THREE.MeshLambertMaterial({color:c}))}
var BOX=new THREE.BoxGeometry(1,1,1);BOX.translate(0,0.5,0); /* origin at bottom center */
/* floor/ceiling */
var floor=new THREE.Mesh(new THREE.PlaneGeometry(BW,BL),mat(0xb9b5aa));floor.rotation.x=-Math.PI/2;floor.position.set(BW/2,0,BL/2);W.add(floor);
var bfloor=new THREE.Mesh(new THREE.PlaneGeometry(BW,BL-BACK_Z),mat(0x8d8a80));bfloor.rotation.x=-Math.PI/2;bfloor.position.set(BW/2,0.01,(BACK_Z+BL)/2);W.add(bfloor);
var ceil=new THREE.Mesh(new THREE.PlaneGeometry(BW,BL),new THREE.MeshBasicMaterial({color:0x5a5e66,side:THREE.BackSide}));ceil.rotation.x=-Math.PI/2;ceil.position.set(BW/2,EAVE,BL/2);W.add(ceil);
EGRESS.forEach(function(e){var m=new THREE.Mesh(new THREE.PlaneGeometry(e.x1-e.x0,e.z1-e.z0),new THREE.MeshBasicMaterial({color:0xd8c020,transparent:true,opacity:.35}));m.rotation.x=-Math.PI/2;m.position.set((e.x0+e.x1)/2,0.03,(e.z0+e.z1)/2);W.add(m)});
/* lanes */
for(var li=1;li<=SM.RULES.backroomRtLanes;li++){var p=laneXZ('LANE'+li);var lm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2),new THREE.MeshBasicMaterial({color:0x666a72}));lm.rotation.x=-Math.PI/2;lm.position.set(p[0],0.02,p[1]);W.add(lm)}
/* static solids as instanced boxes per color */
(function(){var byCol={};SOLIDS.forEach(function(s){if(s.col==null)return;(byCol[s.col]=byCol[s.col]||[]).push(s)});
  var d=new THREE.Object3D();for(var c in byCol){var list=byCol[c],im=new THREE.InstancedMesh(BOX,mat(+c),list.length);
    list.forEach(function(s,i){d.position.set((s.x0+s.x1)/2,s.y0,(s.z0+s.z1)/2);d.scale.set(s.x1-s.x0,s.h,s.z1-s.z0);d.updateMatrix();im.setMatrixAt(i,d.matrix)});W.add(im)}})();
/* text sprites/planes */
function textTex(lines,w,h,bg,fg,font){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font||'bold 40px Arial';g.textAlign='center';g.textBaseline='middle';
  for(var i=0;i<lines.length;i++)g.fillText(lines[i],w/2,h*(i+1)/(lines.length+1));var t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;return t}
function sign(lines,x,y,z,ry,w,h,bg,fg){var t=textTex(lines,256,Math.round(256*h/w),bg||'#163a7a',fg||'#fff');var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry||0;W.add(m);return m}
/* gondola structure: instanced */
(function(){var parts=[];FACES.forEach(function(f){if(f.kind!=='gondola')return;var cx=f.x-f.nx*GD/2,len=f.z1-f.z0,zc=(f.z0+f.z1)/2;
    parts.push([f.x-f.nx*(GD-0.05),0,zc,0.1,GH,len,0x9aa0a8]);parts.push([cx,0,zc,GD,0.6,len,0x4a4f58]);
    ['2','3','4','5','SKY'].forEach(function(lv){parts.push([cx,LEVEL_Y[lv]-0.08,zc,GD,0.08,len,0xb8bcc4])});
    for(var s=0;s<=NSEC;s++)parts.push([f.x-f.nx*0.05,0,f.z0+s*SECW,0.1,GH,0.12,0x70757e])});
  var byCol={};parts.forEach(function(p){(byCol[p[6]]=byCol[p[6]]||[]).push(p)});var d=new THREE.Object3D();
  for(var c in byCol){var a=byCol[c],im=new THREE.InstancedMesh(BOX,mat(+c),a.length);a.forEach(function(p,i){d.position.set(p[0],p[1],p[2]);d.scale.set(p[3],p[4],p[5]);d.updateMatrix();im.setMatrixAt(i,d.matrix)});W.add(im)}
  /* cooler wall: frame + glass doors */
  var cl=CZ0+DOORS*DOORW;var fr=new THREE.Mesh(BOX,mat(0x30343c));fr.position.set(CX/2,0,(CZ0+cl)/2);fr.scale.set(CX,0.5,cl-CZ0);W.add(fr);
  var top=new THREE.Mesh(BOX,mat(0x30343c));top.position.set(CX/2,6.6,(CZ0+cl)/2);top.scale.set(CX,1.4,cl-CZ0);W.add(top);
  var gl=new THREE.InstancedMesh(BOX,new THREE.MeshBasicMaterial({color:0xaee4ff,transparent:true,opacity:.18}),DOORS),mul=new THREE.InstancedMesh(BOX,mat(0x222222),DOORS+1);
  for(var i=0;i<DOORS;i++){d.position.set(CX+0.04,0.5,CZ0+(i+.5)*DOORW);d.scale.set(0.05,6.1,DOORW-0.1);d.updateMatrix();gl.setMatrixAt(i,d.matrix)}
  for(i=0;i<=DOORS;i++){d.position.set(CX+0.05,0.5,CZ0+i*DOORW);d.scale.set(0.1,6.1,0.1);d.updateMatrix();mul.setMatrixAt(i,d.matrix)}W.add(gl);W.add(mul);
  for(i=0;i<DOORS;i+=6)sign(['Doors '+(i+1)+'-'+Math.min(DOORS,i+6)],CX+0.1,7.6,CZ0+(i+3)*DOORW,Math.PI/2,6,0.9,'#0c5c8a');
  /* section letter strips + aisle end signs */
  FACES.forEach(function(f){if(f.kind!=='gondola')return;var c=document.createElement('canvas');c.width=1024;c.height=32;var g=c.getContext('2d');g.fillStyle='#f4f4f0';g.fillRect(0,0,1024,32);g.fillStyle='#111';g.font='bold 22px Arial';g.textAlign='center';g.textBaseline='middle';
    for(var s=0;s<NSEC;s++){var px=(s+.5)*1024/NSEC;g.fillText(f.aisle+' '+String.fromCharCode(65+s),f.nx>0?px:px,16);g.fillRect(Math.round((s)*1024/NSEC),0,2,32)}
    var t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;var m=new THREE.Mesh(new THREE.PlaneGeometry(f.z1-f.z0,0.32),new THREE.MeshBasicMaterial({map:t}));
    m.position.set(f.x+f.nx*0.02,GH-0.25,(f.z0+f.z1)/2);m.rotation.y=f.nx>0?Math.PI/2:-Math.PI/2;    /* +x facing plane: local +x maps to world -z, so flip for that side to read front->back */
    t.wrapS=THREE.RepeatWrapping;if(f.nx>0){t.repeat.x=-1;t.offset.x=1}
    W.add(m)});
  L.aisles.forEach(function(a,i){var names=a.cats.map(function(c){return CATNAME[c]||c}).join(' / ');sign([a.id,names],aisleCx(i),9,Z0-0.5,0,5.4,1.8,'#163a7a');sign([a.id,names],aisleCx(i),9,Z1+0.5,0,5.4,1.8,'#163a7a')});
  sign(['STOCKROOM'],33,8.5,BACK_Z-0.1,0,6,1,'#444');sign(['EXIT ROUTE','keep clear'],33,8,BL-0.4,0,5,1.4,'#8a1c1c');
  L.backStrip.rooms.slice(1).forEach(function(r){sign([r.name.split(' ')[0]],r.x+r.w/2,8.5,BACK_Z-0.1,0,5,0.8,'#444')});
  sign(['CHECKOUT','2 registers'],CK.x+CK.w/2,9,CK.y+CK.d/2,0,6,1.5,'#7a1c1c');sign(['RECEIVING'],7,9,BL-0.4,0,5,1,'#444');sign(['BOXES / BALER'],8,5.5,BALER.z0-0.05,0,3.4,0.7,'#5a4a20');
  sign(['O/S RACKS'],1.6,9,122,Math.PI/2,5,0.9,'#3d5fa8');sign(['O/S RACKS'],42.3,9,126,-Math.PI/2,5,0.9,'#3d5fa8');
  /* registers */
  [CK.x+1.2,CK.x+CK.w-1.2].forEach(function(x,i){var r=new THREE.Mesh(BOX,mat(0x222831));r.position.set(x,3.2,CK.y+7);r.scale.set(1.2,0.9,1.4);W.add(r);sign(['REG '+(i+1)],x,4.9,CK.y+7,Math.PI/2,1.4,0.5,'#222')});
  /* baler cart */
  var bc=new THREE.Mesh(BOX,mat(0x8b6b3a));bc.position.set((BALER.x0+BALER.x1)/2,0,(BALER.z0+BALER.z1)/2);bc.scale.set(2.4,4.5,2);W.add(bc);window._baler=bc})();
/* ---------- product rendering (from model) ---------- */
/* a face is 'live' only if the model's assign table points at it (the 2D model leaves some faces with a stale sku when a category spans 2 aisles) */
function live(loc){return loc.sku!=null&&(store.assign[loc.sku]||[]).indexOf(loc.id)>=0}
var FACE_LOCS=[],SKY_LOCS=[];
for(var id in store.locs){var lc=store.locs[id];if(lc.zone==='sales'&&lc.kind==='face')FACE_LOCS.push(lc);else if(lc.zone==='sales'&&lc.kind==='sky')SKY_LOCS.push(lc);else if(lc.zone==='cooler')FACE_LOCS.push(lc)}
function faceOf(loc){for(var i=0;i<FACES.length;i++){var f=FACES[i];if(f.aisle===loc.aisle&&(f.kind==='cooler'||f.side===loc.side))return f}return null}
function locSpan(loc){var f=faceOf(loc);if(loc.zone==='cooler'){var z=CZ0+(loc.section-1)*DOORW;return{f:f,z0:z+0.08,z1:z+DOORW-0.08,y:0.55+(+loc.level-1)*1.2,h:1.0}}
  return{f:f,z0:Z0+(loc.section-1)*SECW+0.1,z1:Z0+loc.section*SECW-0.1,y:LEVEL_Y[loc.level],h:LEVEL_H[loc.level]}}
var prodMesh=new THREE.InstancedMesh(BOX,new THREE.MeshLambertMaterial({color:0xffffff}),FACE_LOCS.length*3);
var skyMesh=new THREE.InstancedMesh(BOX,mat(0xa07a48),SKY_LOCS.length*3);
var fillerMesh;var locInst={},dummy=new THREE.Object3D(),tmpC=new THREE.Color(),ZERO=new THREE.Matrix4().makeScale(0,0,0);
(function(){var fl=FACE_LOCS.filter(function(l){return !live(l)&&l.zone==='sales'});fillerMesh=new THREE.InstancedMesh(BOX,mat(0xa39478),fl.length);
  fl.forEach(function(l,i){var s=locSpan(l),f=s.f;dummy.position.set(f.x-f.nx*0.55,s.y,(s.z0+s.z1)/2);dummy.scale.set(1.0,s.h*0.7,s.z1-s.z0);dummy.updateMatrix();fillerMesh.setMatrixAt(i,dummy.matrix)});W.add(fillerMesh)})();
FACE_LOCS.forEach(function(l,i){locInst[l.id]={mesh:prodMesh,base:i*3}});SKY_LOCS.forEach(function(l,i){locInst[l.id]={mesh:skyMesh,base:i*3}});
function renderLoc(loc){var li=locInst[loc.id];if(!li)return;var s=locSpan(loc),f=s.f,k;
  if(loc.kind==='sky'){var q=store.qtyAt(loc.id),n=q>0?Math.min(3,Math.ceil(q/6)):0;for(k=0;k<3;k++){if(k<n){dummy.position.set(f.x-f.nx*0.6,s.y,s.z0+0.6+k*1.2);dummy.scale.set(1.0,0.9,1.0);dummy.updateMatrix();skyMesh.setMatrixAt(li.base+k,dummy.matrix)}else skyMesh.setMatrixAt(li.base+k,ZERO)}skyMesh.instanceMatrix.needsUpdate=true;return}
  var sku=live(loc)?store.skus[loc.sku]:null;var fc=loc.facings||0,dep=loc.depth||1,qty=sku?store.qtyAt(loc.id,loc.sku):0;var colw=(s.z1-s.z0)/Math.max(1,fc);
  tmpC.setHex(sku?(CATCOL[sku.category]||0xaaaaaa):0xaaaaaa);
  for(k=0;k<3;k++){var u=k<fc?clamp(qty-k*dep,0,dep):0;
    if(u>0){var dd=1.1*u/dep;dummy.position.set(f.x-f.nx*(0.05+dd/2),s.y,s.z0+(k+.5)*colw);dummy.scale.set(dd,s.h*0.85,colw*0.86);dummy.updateMatrix();prodMesh.setMatrixAt(li.base+k,dummy.matrix);prodMesh.setColorAt(li.base+k,tmpC)}
    else{prodMesh.setMatrixAt(li.base+k,ZERO);prodMesh.setColorAt(li.base+k,tmpC)}}
  prodMesh.instanceMatrix.needsUpdate=true;if(prodMesh.instanceColor)prodMesh.instanceColor.needsUpdate=true}
function renderAll(){FACE_LOCS.forEach(renderLoc);SKY_LOCS.forEach(renderLoc)}
renderAll();prodMesh.frustumCulled=skyMesh.frustumCulled=fillerMesh.frustumCulled=false;W.add(prodMesh);W.add(skyMesh);
function renderSku(sku){var ids=store.assign[sku]||[];ids.forEach(function(i){renderLoc(store.locs[i])});if(ids.top)renderLoc(store.locs[ids.top])}
/* ---------- rolltainers ---------- */
var rtObjs={};var frameMat=new THREE.MeshBasicMaterial({color:0xc0c4cc,wireframe:true}),loadMat=mat(0x9a7a50);
var RTW=2.2,RTD=1.8,RTH=5.6;
function rtPos(r){if(!ui.rtPos[r.id]){var p=laneXZ(r.lane);ui.rtPos[r.id]=[p[0],p[1]]}return ui.rtPos[r.id]}
function syncRts(){var live={};store.state.rolltainers.forEach(function(r){if(r.tote)return;live[r.id]=1;var o=rtObjs[r.id];
    if(!o){o=new THREE.Group();var fr=new THREE.Mesh(BOX,frameMat);fr.scale.set(RTW,RTH,RTD);o.add(fr);var ld=new THREE.Mesh(BOX,loadMat);o.add(ld);o.load=ld;o.position.y=0.25;W.add(o);rtObjs[r.id]=o}
    var q=store.qtyAt(r.id),f=Math.min(1,q/60);o.load.visible=q>0;o.load.scale.set(RTW*0.9,Math.max(0.05,RTH*0.9*f),RTD*0.9);
    var p=rtPos(r);o.position.x=p[0];o.position.z=p[1]});
  for(var id in rtObjs)if(!live[id]){W.remove(rtObjs[id]);delete rtObjs[id];delete ui.rtPos[id]}}
function rtBox(id,p){p=p||ui.rtPos[id];return{x0:p[0]-RTW/2,z0:p[1]-RTD/2,x1:p[0]+RTW/2,z1:p[1]+RTD/2}}
/* ---------- collision ---------- */
function circleHits(x,z,r,ignoreRt){for(var i=0;i<SOLIDS.length;i++){var s=SOLIDS[i];if(x+r>s.x0&&x-r<s.x1&&z+r>s.z0&&z-r<s.z1)return true}
  for(var id in rtObjs){if(id===ignoreRt)continue;var b=rtBox(id);if(x+r>b.x0&&x-r<b.x1&&z+r>b.z0&&z-r<b.z1)return true}return false}
var PR=0.7,PUSH=2.4;
function fwd(){return[-Math.sin(ui.yaw),-Math.cos(ui.yaw)]}
function heldSpot(px,pz){var f=fwd();return[px+f[0]*PUSH,pz+f[1]*PUSH]}
function blocked(x,z){if(circleHits(x,z,PR,ui.heldRt))return true;if(ui.heldRt){var h=heldSpot(x,z);if(circleHits(h[0],h[1],1.15,ui.heldRt))return true}return false}
function moveBy(dx,dz){var p=ui.pos;if(!blocked(p[0]+dx,p[1]))p[0]+=dx;if(!blocked(p[0],p[1]+dz))p[1]+=dz;
  p[0]=clamp(p[0],PR,BW-PR);p[1]=clamp(p[1],PR,BL-PR);if(ui.heldRt){ui.rtPos[ui.heldRt]=heldSpot(p[0],p[1])}}
/* ---------- input ---------- */
var keys={},locked=false,drag=null;
window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();keys[k]=true;if(k==='e'||k===' '&&false)act();if(k==='f')finishNoBreak();if(k==='g'){forceGrab=true;act();forceGrab=false}if(/^[1-9]$/.test(k))selectLine(+k-1);if(k.indexOf('arrow')===0)e.preventDefault()});
window.addEventListener('keyup',function(e){keys[e.key.toLowerCase()]=false});
window.addEventListener('blur',function(){keys={}});
canvas.addEventListener('click',function(){if(!ui.settings.drag&&canvas.requestPointerLock&&!locked){try{canvas.requestPointerLock()}catch(e){}}else if(locked||ui.settings.drag&&!drag.moved)act()});
document.addEventListener('pointerlockchange',function(){locked=document.pointerLockElement===canvas});
document.addEventListener('mousemove',function(e){if(locked)look(e.movementX,e.movementY)});
drag={on:false,moved:false};
canvas.addEventListener('pointerdown',function(e){if(locked)return;drag.on=true;drag.moved=false;drag.x=e.clientX;drag.y=e.clientY});
window.addEventListener('pointermove',function(e){if(!drag.on||locked)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;look(dx*1.6,dy*1.6)});
window.addEventListener('pointerup',function(){drag.on=false});
function look(dx,dy){ui.yaw+=dx*0.0025;ui.pitch=clamp(ui.pitch-dy*0.0025,-1.2,1.2)}
var touchHold={};
[].forEach.call(document.querySelectorAll('#touch button'),function(b){var k=b.getAttribute('data-k');b.addEventListener('pointerdown',function(e){e.preventDefault();touchHold[k]=true});['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){touchHold[k]=false})})});
$('tAct').addEventListener('click',function(){act()});
function setTouch(){var on=ui.settings.touch;$('touch').style.display=on?'block':'none';$('tAct').style.display=on?'block':'none';$('oTouch').className=on?'on':''}
$('oLow').onclick=function(){ui.settings.low=!ui.settings.low;applyQuality();save()};
$('oDrag').onclick=function(){ui.settings.drag=!ui.settings.drag;if(document.exitPointerLock)document.exitPointerLock();$('oDrag').className=ui.settings.drag?'on':'';save()};
$('oTouch').onclick=function(){ui.settings.touch=!ui.settings.touch;if(ui.settings.touch)ui.settings.drag=true;$('oDrag').className=ui.settings.drag?'on':'';setTouch();save()};
$('oNew').onclick=function(){newTask()};
$('oReset').onclick=function(){if(!confirm('Reset the 3D save (inventory + progress)? The 2D build is not affected.'))return;localStorage.removeItem(KEY_MODEL);localStorage.removeItem(KEY_UI);location.reload()};
$('go').onclick=function(){$('start').style.display='none';if(!ui.settings.drag&&canvas.requestPointerLock){try{canvas.requestPointerLock()}catch(e){}}};
if('ontouchstart' in window&&!ui.settings.touch&&!localStorage.getItem(KEY_UI)){ui.settings.touch=true;ui.settings.drag=true}
/* ---------- picking (analytic ray tests) ---------- */
var RAY_MAX=7;
function rayDir(){var cp=Math.cos(ui.pitch);return[-Math.sin(ui.yaw)*cp,Math.sin(ui.pitch),-Math.cos(ui.yaw)*cp]}
function rayBox(o,d,b,y0,y1){var tmin=0,tmax=RAY_MAX,lo=[b.x0,y0,b.z0],hi=[b.x1,y1,b.z1];for(var a=0;a<3;a++){if(Math.abs(d[a])<1e-6){if(o[a]<lo[a]||o[a]>hi[a])return -1;continue}
  var t1=(lo[a]-o[a])/d[a],t2=(hi[a]-o[a])/d[a];if(t1>t2){var t=t1;t1=t2;t2=t}tmin=Math.max(tmin,t1);tmax=Math.min(tmax,t2);if(tmin>tmax)return -1}return tmin}
function levelAt(y,f){if(f.kind==='cooler'){var k=clamp(Math.floor((y-0.55)/1.2)+1,1,5);return String(k)}
  if(y>=GH-0.1)return y<GH+1.8?'SKY':null;if(y<LEVEL_Y['2'])return '1';if(y<LEVEL_Y['3'])return '2';if(y<LEVEL_Y['4'])return '3';if(y<LEVEL_Y['5'])return '4';return '5'}
function pick(){var o=[ui.pos[0],EYE,ui.pos[1]],d=rayDir(),best=null;
  function cand(t,obj){if(t>=0&&t<=RAY_MAX&&(!best||t<best.t)){obj.t=t;best=obj}}
  FACES.forEach(function(f){var dn=d[0]*f.nx;if(dn>=0)return;var t=(f.x-o[0])/d[0];if(t<0)return;var z=o[2]+d[2]*t,y=o[1]+d[1]*t;if(z<f.z0||z>f.z1||y<0)return;
    var lv=levelAt(y,f);if(!lv)return;var id;if(f.kind==='cooler'){var door=clamp(Math.floor((z-CZ0)/DOORW)+1,1,DOORS);id='CL-D'+pad(door,2)+'-'+lv}else{var sec=clamp(Math.floor((z-f.z0)/SECW)+1,1,NSEC);id=f.aisle+'-'+f.side+pad(sec,2)+'-'+lv}
    if(store.locs[id])cand(t,{type:'loc',loc:store.locs[id]})});
  for(var rid in rtObjs){if(rid===ui.heldRt)continue;cand(rayBox(o,d,rtBox(rid),0,RTH),{type:'rt',id:rid})}
  RACKS.forEach(function(r){cand(rayBox(o,d,r,0,8),{type:'rack'})});cand(rayBox(o,d,BALER,0,4.5),{type:'baler'});
  if(ui.heldRt)cand(rayBox(o,d,rtBox(ui.heldRt),0,RTH)>=0?0.5:-1,{type:'heldrt',id:ui.heldRt});
  return best}
/* ---------- stocking task (calls the shared Store model API) ---------- */
function curRt(){if(!ui.task)return null;for(var i=0;i<store.state.rolltainers.length;i++)if(store.state.rolltainers[i].id===ui.task.rtId)return store.state.rolltainers[i];return null}
function newTask(){if(ui.task&&!ui.task.finished&&curRt()&&!confirm('Abandon the current rolltainer? (stock stays on it)'))return;
  var t=store.makeStockingTask();ui.task={rtId:t.rtId,lines:t.lines,boxes:t.boxes,parMin:t.parMin,finished:false};ui.doneLines={};ui.held=null;ui.boxes=0;ui.mistakes=0;ui.mistakeLog=[];ui.startT=Date.now();ui.elapsed=0;
  var r=curRt();if(r){delete ui.rtPos[r.id];rtPos(r)}syncRts();say('New rolltainer '+t.rtId+' staged in '+t.lane+' (backroom). '+t.lines.length+' SKUs, '+t.boxes+' cases. Push it (E) out to the sales floor and park it at the aisle, then E on it to take items.');save();drawTask()}
function mistake(code,text){ui.mistakes++;ui.mistakeLog.push(code);ui.elapsed+=120;say('Mistake: '+text,true);drawTask()}
function lineFor(sku){var ls=ui.task?ui.task.lines:[];for(var i=0;i<ls.length;i++)if(ls[i].sku===sku)return ls[i];return null}
var selIdx=0;function selectLine(i){if(!ui.task)return;var open=ui.task.lines.filter(function(l){return !ui.doneLines[l.sku]});if(i<open.length){selIdx=i;drawTask()}}
function inEgress(p){for(var i=0;i<EGRESS.length;i++){var e=EGRESS[i];if(p[0]>e.x0-RTW/2&&p[0]<e.x1+RTW/2&&p[1]>e.z0-RTD/2&&p[1]<e.z1+RTD/2)return e}return null}
function clearRtHazard(id){store.state.hazards=store.state.hazards.filter(function(h){return !(h.type==='rt-egress'&&h.text.indexOf(id)>=0)})}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
/* fill the face positions from the rolltainer: same loop as Store.workLot (shelf part), so the shelf visibly fills before the overflow decision */
function fillFaces(rtId,sku,locId){var ids=store.assign[sku]||[],order=[locId].concat(ids.filter(function(x){return x!==locId})),n=0;
  for(var i=0;i<order.length;i++){var room=store.locs[order[i]].capacity-store.qtyAt(order[i],sku);if(room<=0)continue;
    store._take(rtId,sku,room).forEach(function(x){store._addLot(order[i],sku,x.qty,x.exp,x.recv);n+=x.qty})}return n}
function lineDone(line){ui.doneLines[line.sku]=1;ui.boxes+=line.cases;ui.held=null;selIdx=0;
  if(ui.task.lines.every(function(l){return ui.doneLines[l.sku]}))say('Rolltainer empty. Break down the '+ui.boxes+' boxes onto the baler cart (E at BOXES / BALER) or press F to leave them.');}
function act(){var hit=pick(),t=ui.task,rt=curRt();
  if(ui.heldRt){/* park */var hid=ui.heldRt,p=ui.rtPos[hid];var e=inEgress(p);ui.heldRt=null;
    if(e){store.addHazard('rt-egress','Rolltainer '+hid+' parked in the '+e.name);mistake('rt-egress','rolltainer left in the '+e.name+' (move it!)')}else say('Parked.');syncRts();save();return}
  if(!hit){say('Nothing in reach. Look at a shelf, rolltainer, rack or the baler cart.');return}
  if(hit.type==='rt'){var r=null;store.state.rolltainers.forEach(function(x){if(x.id===hit.id)r=x});
    if(t&&!t.finished&&hit.id===t.rtId&&!ui.held){var open=t.lines.filter(function(l){return !ui.doneLines[l.sku]});
      if(open.length&&canTake(hit.id)&&!forceGrab){var ln=open[Math.min(selIdx,open.length-1)];ui.held={sku:ln.sku,stage:'face'};say('Took '+ln.name+' x'+ln.qty+' ('+ln.cases+' cs, case pack '+ln.casePack+'). Shelf tag: '+ln.aisle+' '+ln.tag);drawTask();return}}
    if(ui.held){say('Put what you are holding away first.');return}
    ui.heldRt=hit.id;clearRtHazard(hit.id);ui.rtPos[hit.id]=heldSpot(ui.pos[0],ui.pos[1]);say('Pushing '+hit.id+'. E again to park it.');syncRts();return}
  if(!t||t.finished||!ui.held){if(hit.type==='loc')say(describeLoc(hit.loc));else say('Grab the rolltainer and take an item first (E on the rolltainer).');return}
  var sku=ui.held.sku,line=lineFor(sku),ids=store.assign[sku]||[];
  if(rt&&dist(ui.pos,ui.rtPos[rt.id])>30&&ui.held.stage==='face'){/* allowed but slow: you carried it far */}
  if(hit.type==='loc'){var loc=hit.loc;
    if(ui.held.stage==='face'){if(ids.indexOf(loc.id)<0){mistake('wrong-location','that is '+loc.aisle+' '+loc.label+'; this item goes to '+line.aisle+' '+line.tag);return}
      var n=fillFaces(rt.id,sku,loc.id);renderSku(sku);var pv=store.previewLot(rt.id,sku);
      if(pv.qty===0){store.workLot(rt.id,sku,loc.id,'backroom');lineDone(line);say('Shelved '+n+'. Rotated: older stock pulled forward (FEFO).');}
      else{ui.held.stage='left';ui.held.locId=loc.id;ui.held.pv=pv;say('Shelved '+n+'. Leftover '+pv.qty+': '+(pv.partial?pv.partial+' loose (partial case) -> sky shelf above'+(pv.heavy?' (HEAVY: not allowed on sky -> backroom)':pv.skyOk?'':' (sky full -> backroom)'):'')+(pv.fullCases?(pv.partial?', ':'')+pv.fullCases+' full case(s) -> backroom O/S racks':''))}
      syncRts();drawTask();save();return}
    /* leftover stage */
    if(loc.id===ids.top||loc.kind==='sky'&&loc.id===ids.top){var pv2=store.previewLot(rt.id,sku);
      if(pv2.partial===0){mistake('full-case-on-sky','only partial cases go on the sky shelf; full cases go to the backroom racks');return}
      if(!pv2.skyOk){mistake(pv2.heavy?'heavy-on-sky':'sky-full',pv2.heavy?'heavy items never go on the sky shelf':'sky shelf is full here; take it to the backroom');return}
      var moved=0;store._take(rt.id,sku,pv2.partial).forEach(function(x){store._addLot(ids.top,sku,x.qty,x.exp,x.recv);moved+=x.qty});renderSku(sku);
      if(store.qtyAt(rt.id,sku)===0){lineDone(line);say('Put '+moved+' on the sky shelf.')}else say('Put '+moved+' on the sky shelf. Now take the '+store.previewLot(rt.id,sku).fullCases+' full case(s) to the backroom O/S racks.');
      syncRts();drawTask();save();return}
    if(loc.kind==='sky'){mistake('wrong-sky','wrong sky shelf: it goes above '+line.aisle+' '+line.label.charAt(0));return}
    say('Shelf is already full for this item. Leftovers go to the sky shelf (partial) or backroom racks (full cases).');return}
  if(hit.type==='rack'){if(ui.held.stage==='face'){mistake('skip-shelf','fill the shelf first, then bring only the leftover to the backroom');return}
    var res=store.workLot(rt.id,sku,ui.held.locId,'backroom');res.errors.forEach(function(er){if(er==='partial-to-backroom')mistake(er,'that partial case fit on the sky shelf; partials go up top, full cases to the back')});
    renderSku(sku);lineDone(line);say('Put '+res.toBack+' on the backroom O/S racks.');syncRts();drawTask();save();return}
  if(hit.type==='baler'){say('Finish shelving first. Then break down boxes here.');return}
}
var forceGrab=false;function canTake(id){return ui.rtPos[id]&&ui.rtPos[id][1]<BACK_Z&&dist(ui.pos,ui.rtPos[id])<4.5}
function finishCard(){var t=ui.task;if(!t||t.finished)return false;if(!t.lines.every(function(l){return ui.doneLines[l.sku]}))return false;return true}
/* baler: break down boxes */
var _act=act;act=function(){var hit=pick();if(!ui.heldRt&&!ui.held&&hit&&hit.type==='baler'&&finishCard()){completeTask(true);return}_act()};
function finishNoBreak(){if(finishCard())completeTask(false);else say('F = finish the rolltainer without breaking down boxes (only when it is empty).')}
function completeTask(broke){var t=ui.task,rt=curRt();if(ui.heldRt)ui.heldRt=null;var empty=store.finishRt(t.rtId,broke,ui.boxes);if(!broke)mistake('boxes-left','boxes left in the aisle (trip hazard)');
  t.finished=true;ui.completed++;var mins=Math.round(ui.elapsed/60);var pay=Math.round(16*mins/60*100)/100;ui.pay+=pay;
  syncRts();var errs=store.audit();say('Rolltainer done in '+mins+' min (par '+t.parMin+'), '+ui.mistakes+' mistakes, earned $'+pay.toFixed(2)+' at $16/hr. Audit: '+(errs.length?errs.length+' issue(s)':'balanced')+'.  Press "New rolltainer" for another.');
  save();drawTask()}
/* ---------- HUD ---------- */
var msgT=0;function say(s,bad){var m=$('msg');m.textContent=s;m.className='p'+(bad?' bad':'');m.style.display='block';msgT=Date.now()+(bad?6000:5000)}
function describeLoc(loc){if(loc.kind==='sky'){var q=store.qtyAt(loc.id);return loc.aisle+' '+loc.label+' (sky shelf: partial cases only) - '+q+' units'}
  if(!live(loc))return(loc.aisle==='CL'?'Cooler ':loc.aisle+' ')+loc.label+' - other merchandise';var k=store.skus[loc.sku],q=store.qtyAt(loc.id,loc.sku);
  var lots=store.state.lots[loc.id]||[];var ex=lots.filter(function(x){return x.exp!=null}).map(function(x){return x.exp});
  return(loc.aisle==='CL'?'Cooler ':loc.aisle+' ')+(loc.tag||loc.label)+' - '+k.name+' '+q+'/'+loc.capacity+(q===0?' OUT OF STOCK':'')+(ex.length?' - exp day '+Math.min.apply(null,ex):'')}
function fmtTime(sec){var m=Math.floor(sec/60),s=Math.floor(sec%60);return m+':'+pad(s,2)}
function drawTask(){var t=ui.task,h='<h3>Work Freight 3D</h3>';
  if(!t){h+='No rolltainer yet. <button id="tN">Start a rolltainer</button><br>';}
  else{var open=t.lines.filter(function(l){return !ui.doneLines[l.sku]});h+='RT <b>'+t.rtId+'</b> '+(t.finished?'<b style="color:#8f8">done</b>':'')+'<br>';
    h+='Game time: <b id="tTime">'+fmtTime(ui.elapsed)+'</b> (par '+t.parMin+':00) · Mistakes: <b>'+ui.mistakes+'</b><br>';
    if(ui.held){var ln=lineFor(ui.held.sku);h+='Holding: <b>'+ln.name+'</b> → '+(ui.held.stage==='face'?ln.aisle+' '+ln.tag:'leftover: sky above '+ln.label.charAt(0)+' or backroom racks')+'<br>'}
    if(ui.heldRt)h+='<i>Pushing rolltainer (slow). E to park.</i><br>';
    var oi=0;t.lines.forEach(function(l){var d=ui.doneLines[l.sku];var idx=d?-1:oi++;h+='<div class="ln'+(d?' done':'')+(idx===selIdx&&!d?' sel':'')+'" data-i="'+idx+'">'+(d?'✓':(idx+1)+'.')+' '+l.name+' ×'+l.qty+' — '+l.aisle+' '+l.tag+(l.heavy?' (heavy)':'')+'</div>'});
    if(!open.length&&!t.finished)h+='<b>Break down '+ui.boxes+' boxes at the baler cart (E) or F.</b>';}
  var hz=store.state.hazards.length;h+='<div style="margin-top:4px;color:'+(hz?'#ff9a8a':'#8a8')+'">Hazards: '+hz+(hz?' — '+store.state.hazards.map(function(x){return x.text}).slice(-2).join('; '):'')+'</div>';
  h+='<div style="color:#999">Day '+store.state.day+' · done '+ui.completed+' RT · earned $'+(ui.pay||0).toFixed(2)+'</div>';
  $('task').innerHTML=h;var b=$('tN');if(b)b.onclick=newTask;[].forEach.call(document.querySelectorAll('#task .ln'),function(el){el.onclick=function(){var i=+el.getAttribute('data-i');if(i>=0)selectLine(i)}})}
var mm=$('mm'),mg=mm.getContext('2d'),MS=mm.width/BW;
function drawMini(){var Y=function(z){return (BL-z)*MS};mg.fillStyle='#bbb';mg.fillRect(0,0,mm.width,mm.height);var sx=MS;
  mg.fillStyle='#999';mg.fillRect(0,Y(BL),BW*sx,(BL-BACK_Z)*sx);
  mg.fillStyle='rgba(220,190,0,.6)';EGRESS.forEach(function(e){mg.fillRect(e.x0*sx,Y(e.z1),(e.x1-e.x0)*sx,(e.z1-e.z0)*sx)});
  SOLIDS.forEach(function(s){mg.fillStyle=s.col===0x3d5fa8?'#3d5fa8':s.h===0?'#555':'#333';mg.fillRect(s.x0*sx,Y(s.z1),Math.max(1,(s.x1-s.x0)*sx),Math.max(1,(s.z1-s.z0)*sx))});
  mg.fillStyle='#6cf';mg.fillRect(0,Y(CZ0+DOORS*DOORW),CX*sx,DOORS*DOORW*sx);
  for(var id in rtObjs){var b=rtBox(id);mg.fillStyle=ui.task&&id===ui.task.rtId?'#e33':'#a77';mg.fillRect(b.x0*sx,Y(b.z1),(b.x1-b.x0)*sx,(b.z1-b.z0)*sx)}
  var p=ui.pos,f=fwd();mg.fillStyle='#0a0';mg.beginPath();mg.arc(p[0]*sx,Y(p[1]),3,0,7);mg.fill();mg.strokeStyle='#0a0';mg.beginPath();mg.moveTo(p[0]*sx,Y(p[1]));mg.lineTo((p[0]+f[0]*6)*sx,Y(p[1]+f[1]*6));mg.stroke();
  /* held item target */
  if(ui.held){var ln=lineFor(ui.held.sku),loc=store.locs[ln.locId],s=locSpan(loc);mg.fillStyle='#f0f';mg.fillRect(s.f.x*sx-2,Y(s.z1),4,(s.z1-s.z0)*sx)}}
/* ---------- loop ---------- */
var last=performance.now(),frames=0,fpsT=last,fps=0,lastSave=0,lastLook='';
function step(dt){var sp=(ui.heldRt?3.2:6)*dt,turn=1.9*dt,mx=0,mz=0;
  var fw=(keys.w||keys.arrowup||touchHold.f?1:0)-(keys.s||keys.arrowdown||touchHold.b?1:0),st=(keys.d||touchHold.r?1:0)-(keys.a||touchHold.l?1:0);
  ui.yaw+=((keys.arrowright||touchHold.tr?1:0)-(keys.arrowleft||touchHold.tl?1:0))*turn;
  if(fw||st){var f=fwd();var n=Math.hypot(fw,st);mx=(f[0]*fw+f[1]*st)/n*sp;mz=(f[1]*fw-f[0]*st)/n*sp;moveBy(mx,mz)}
  else if(ui.heldRt)ui.rtPos[ui.heldRt]=heldSpot(ui.pos[0],ui.pos[1]);
  if(ui.task&&!ui.task.finished&&$('start').style.display==='none')ui.elapsed+=dt*60; /* 1 real second = 1 game minute */
  camera.position.set(ui.pos[0],EYE,-ui.pos[1]);camera.rotation.y=Math.PI-ui.yaw;camera.rotation.x=ui.pitch;
  if(ui.heldRt&&rtObjs[ui.heldRt]){var o=rtObjs[ui.heldRt],q=ui.rtPos[ui.heldRt];o.position.x=q[0];o.position.z=q[1];o.rotation.y=ui.yaw}}
function frame(now){var dt=Math.min(0.1,(now-last)/1000);last=now;step(dt);renderer.render(scene,camera);frames++;
  if(now-fpsT>1000){fps=frames*1000/(now-fpsT);frames=0;fpsT=now;var te=$('tTime');if(te)te.textContent=fmtTime(ui.elapsed);drawMini()}
  var h=pick(),txt=h?(h.type==='loc'?describeLoc(h.loc):h.type==='rt'?'Rolltainer '+h.id+' ('+store.qtyAt(h.id)+' units) - E: '+(ui.task&&h.id===ui.task.rtId&&!ui.held&&canTake(h.id)&&!ui.task.finished&&ui.task.lines.some(function(l){return !ui.doneLines[l.sku]})?'take item (G = push)':'push'):h.type==='rack'?'Backroom O/S racks (full cases)':h.type==='baler'?'Baler cart: break down boxes':''):(ui.heldRt?'Pushing rolltainer - E to park':'');
  txt+=' · '+Math.round(fps)+' fps';if(txt!==lastLook){$('look').textContent=txt;lastLook=txt}
  if(msgT&&Date.now()>msgT){$('msg').style.display='none';msgT=0}
  if(now-lastSave>5000){lastSave=now;save()}
  requestAnimationFrame(frame)}
scene.traverse(function(o){if(o.isInstancedMesh)o.frustumCulled=false});applyQuality();setTouch();$('oDrag').className=ui.settings.drag?'on':'';syncRts();drawTask();drawMini();requestAnimationFrame(frame);
/* ---------- test/automation hook ---------- */
window.SIM={store:store,ui:ui,act:function(){act()},pick:pick,step:step,newTask:newTask,fps:function(){return fps},keys:keys,
  teleport:function(x,z,yaw,pitch){ui.pos=[x,z];if(yaw!=null)ui.yaw=yaw;if(pitch!=null)ui.pitch=pitch;if(ui.heldRt)ui.rtPos[ui.heldRt]=heldSpot(x,z);step(0)},
  lookAtLoc:function(id,dist){var loc=store.locs[id],s=locSpan(loc),f=s.f,d=Math.min(dist||2.6,f.kind==='cooler'?3.5:3.1);var zc=(s.z0+s.z1)/2,yc=s.y+s.h*0.4;if(loc.kind==='sky')yc=s.y+0.5;
    ui.pos=[f.x+f.nx*d,zc];ui.yaw=f.nx>0?Math.PI/2:-Math.PI/2;ui.pitch=Math.atan2(yc-EYE,d);step(0);return pick()},
  lookAt:function(x,y,z){var dx=x-ui.pos[0],dz=z-ui.pos[1];ui.yaw=Math.atan2(-dx,-dz);ui.pitch=Math.atan2(y-EYE,Math.hypot(dx,dz));step(0);return pick()},
  rtPos:function(id){return ui.rtPos[id]},cam:function(){return[camera.position.x,-camera.position.z]},racks:RACKS,baler:BALER,egress:EGRESS,lineFor:lineFor,
  enter:function(){$('start').style.display='none'},save:save};
})();
