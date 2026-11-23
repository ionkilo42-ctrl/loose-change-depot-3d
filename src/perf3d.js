/* ---------- performance: sign texture atlas + static geometry merging (draw-call reduction) ---------- */
/* Sign atlas: every sign canvas is drawn into a shared 2048x2048 page (desktop slots up to 1024 px, mobile 256 x 24..128) and its plane gets remapped UVs,
   so all signs share a handful of textures/materials (was one CanvasTexture + material per sign). */
var SATL={pages:[],cur:null,mats:[]};
function signSlot(w,h){var P=SATL.cur,S=ui.mobile?1024:2048;if(!P||P.x+w>S&&P.y+P.rowH+h>S||(P.x+w>S?P.y+P.rowH:P.y)+h>S){var c=document.createElement('canvas');c.width=c.height=S;
    var t=tuneTexture(new THREE.CanvasTexture(c));P=SATL.cur={c:c,g:c.getContext('2d'),t:t,x:0,y:0,rowH:0,i:SATL.pages.length};SATL.pages.push(P);
    SATL.mats.push(new THREE.MeshBasicMaterial({map:t}))}
  if(P.x+w>S){P.x=0;P.y+=P.rowH;P.rowH=0}var r={p:P,x:P.x+1,y:P.y+1,w:w-2,h:h-2};P.x+=w;P.rowH=Math.max(P.rowH,h);P.t.needsUpdate=true;return r}
var SIGNSLOT={};
function signAtlas(lines,w,h,bg,fg){var key=lines.join('|')+w+h+bg+fg;if(SIGNSLOT[key])return SIGNSLOT[key];var r=signSlot(w+2,h+2),g=r.p.g;g.save();g.translate(r.x,r.y);
  g.fillStyle=bg;g.fillRect(-1,-1,w+2,h+2);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';var n=lines.length;
  for(var i=0;i<n;i++){var fs=Math.floor(h/n*(i===0?0.62:0.5));g.font='bold '+fs+'px Arial';var t=lines[i];while(g.measureText(t).width>w-10&&fs>8){fs--;g.font='bold '+fs+'px Arial'}g.fillText(t,w/2,h/n*(i+0.5))}
  g.restore();var S=ui.mobile?1024:2048;r.uv=[r.x/S,1-(r.y+h)/S,(r.x+w)/S,1-r.y/S];r.mat=SATL.mats[r.p.i];return SIGNSLOT[key]=r}
function atlasPlane(w,hh,r){var g=new THREE.PlaneGeometry(w,hh),uv=g.attributes.uv;for(var i=0;i<uv.count;i++)uv.setXY(i,r.uv[0]+uv.getX(i)*(r.uv[2]-r.uv[0]),r.uv[1]+uv.getY(i)*(r.uv[3]-r.uv[1]));return g}

/* BufferAttribute.getX/Y/Z return the stored integer for normalized attributes.
   The GPU normalizes these values during drawing, so CPU-side geometry baking
   must do the same or quantized GLTF meshes become thousands of times too large. */
function mergeAttributeComponent(a,index,component){var data=a.data?a.data.array:a.array,stride=a.data?a.data.stride:a.itemSize,offset=a.offset||0,value=data[index*stride+offset+component];
  if(!a.normalized)return value;
  if(data instanceof Int8Array)return Math.max(value/127,-1);
  if(data instanceof Uint8Array||data instanceof Uint8ClampedArray)return value/255;
  if(data instanceof Int16Array)return Math.max(value/32767,-1);
  if(data instanceof Uint16Array)return value/65535;
  if(data instanceof Int32Array)return Math.max(value/2147483647,-1);
  if(data instanceof Uint32Array)return value/4294967295;
  return value}

/* Coplanar-face resolver (store-wide z-fighting fix). Fixtures are built from many independent boxes and instanced details; where two
   different-looking surfaces end up in the same plane (a door frame laid over an older mullion post, a rail inside a header box, a kick
   plate flush with a base, a product face flush with a back panel...) the depth test cannot decide which is in front and the GPU flips
   between them per pixel: the jagged, stair-stepped flicker along joints. This pass runs once after the build, before the static merge:
   it finds every pair of axis-aligned faces that face the same way, lie within ZFIX.tol of each other and overlap, and moves the
   backdrop face (the bigger one; a box always yields to a thin sheet/decal) ZFIX.eps behind the detail face. 1.2 mm: invisible, but
   ~15x the depth-buffer resolution at 30 ft. ?nozfix=1 disables it (before/after comparisons). */
var ZFIX={eps:0.004,tol:0.0035,pairs:0,moved:0,ms:0,els:0,off:typeof location!=="undefined"&&/[?&]nozfix=1/.test(location.search)};
function resolveCoplanar(){if(ZFIX.off)return ZFIX;var t0=performance.now();scene.updateMatrixWorld(true);
  var EPS=ZFIX.eps,TOL=ZFIX.tol,els=[],F=new Map(),gb=new THREE.Box3(),inv=new THREE.Matrix4(),cc=new THREE.Color();
  function frozen(o){for(var a=o;a;a=a.parent)if(a.userData&&(a.userData.dyn||a.userData.c))return true;return false}
  function axes(e){var m=[];for(var k=0;k<3;k++){var x=e[k*4],y=e[k*4+1],z=e[k*4+2],L=Math.sqrt(x*x+y*y+z*z),a=-1;if(L<1e-9)return null;
    if(Math.abs(x)>L*0.99999)a=0;else if(Math.abs(y)>L*0.99999)a=1;else if(Math.abs(z)>L*0.99999)a=2;if(a<0||m.indexOf(a)>=0)return null;m.push(a)}return m}
  function kindOf(g){if(!g||!g.attributes||!g.attributes.position)return null;var t=g.type,n=g.attributes.position.count;
    if(t==='BoxGeometry'||t==='BoxBufferGeometry'||(n===24&&!g.parameters))return 'box';if(t==='PlaneGeometry'||t==='PlaneBufferGeometry'||n===4)return 'plane';return null}
  function add(W,o,i,mk,kind,ds){var map=axes(W.elements);if(!map)return;var g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();gb.copy(g.boundingBox).applyMatrix4(W);
    els.push({lo:[gb.min.x,gb.min.y,gb.min.z],hi:[gb.max.x,gb.max.y,gb.max.z],W:W.clone(),o:o,i:i,mk:mk,kind:kind,ds:ds,nz:[W.elements[8],W.elements[9],W.elements[10]],can:!frozen(o)&&(i<0?!!(o.parent&&axes(o.parent.matrixWorld.elements)):true)})}
  function buildFaces(){F=new Map();els.forEach(function(el,id){for(var a=0;a<3;a++){var ext=el.hi[a]-el.lo[a],sides;
      if(el.kind==='plane'){if(ext>1e-4)continue;sides=el.ds?[-1,1]:[el.nz[a]>0?1:-1]}else{if(ext<1e-5)continue;sides=[-1,1]}
      sides.forEach(function(s){var c=s>0?el.hi[a]:el.lo[a];if(a===1&&s<0&&c<0.05)return;/* undersides on the floor / ground: never seen */
        var k=a*2+(s>0?1:0)+'|'+Math.round(c/TOL),L=F.get(k);if(!L)F.set(k,L=[]);L.push({e:id,a:a,s:el.ds?0:s,sd:s})})}})}
  var use=new Map();
  scene.traverse(function(o){if(!o.isMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.material)return;var kind=kindOf(o.geometry),m=o.material,u=use.get(m);if(!u)use.set(m,u={plane:true});if(kind!=='plane')u.plane=false;if(!kind)return;
    if(m.transparent&&m.depthWrite===false)return;/* see-through glass/acrylic does not write depth, so it cannot fight */
    var ds=m.side===THREE.DoubleSide,base=m.uuid;
    if(o.isInstancedMesh){var W=new THREE.Matrix4(),I=new THREE.Matrix4(),tex=!!m.map;for(var i=0;i<o.count;i++){o.getMatrixAt(i,I);W.multiplyMatrices(o.matrixWorld,I);
        var mk=base+(tex?'#'+i:'')+(o.instanceColor?'/'+cc.fromArray(o.instanceColor.array,i*3).getHexString():'');add(W,o,i,mk,kind,ds)}}
    else add(o.matrixWorld,o,-1,base,kind,ds)});
  ZFIX.els=els.length;ZFIX.decals=0;
  // printed planes (signs, labels, screens, decals) also get a polygon offset toward the camera: they win any remaining near-tie with the
  // curved / extruded body they sit on (cases the box pass cannot move), with no visible shift.
  use.forEach(function(u,m){if(u.plane&&m.map&&!m.polygonOffset){m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-1;m.needsUpdate=true;ZFIX.decals++}});
  var faceC=function(f){var e=els[f.e];return f.sd>0?e.hi[f.a]:e.lo[f.a]};
  function rect(e,a){var u=(a+1)%3,v=(a+2)%3;return [e.lo[u],e.hi[u],e.lo[v],e.hi[v]]}
  function apply(e,A){var M=new THREE.Matrix4().multiplyMatrices(A,e.W);e.W=M;var o=e.o;
    if(e.i>=0){inv.copy(o.matrixWorld).invert();o.setMatrixAt(e.i,new THREE.Matrix4().multiplyMatrices(inv,M));o.instanceMatrix.needsUpdate=true}
    else{inv.copy(o.parent.matrixWorld).invert();new THREE.Matrix4().multiplyMatrices(inv,M).decompose(o.position,o.quaternion,o.scale);o.updateMatrix();o.updateMatrixWorld(true)}
    var g=o.geometry;gb.copy(g.boundingBox).applyMatrix4(M);e.lo=[gb.min.x,gb.min.y,gb.min.z];e.hi=[gb.max.x,gb.max.y,gb.max.z];ZFIX.moved++}
  function shift(e,a,d){var A=new THREE.Matrix4();A.elements[12+a]=d;apply(e,A)}
  function inset(e,a,s,d){var lo=e.lo[a],hi=e.hi[a],ext=hi-lo,f=(ext-d)/ext,p=s>0?lo:hi,A=new THREE.Matrix4();A.elements[a*5]=f;A.elements[12+a]=p*(1-f);apply(e,A)}
  for(var pass=0;pass<6;pass++){var before=ZFIX.pairs;buildFaces();
  F.forEach(function(_,k){var parts=k.split('|'),r=+parts[1],L=F.get(k).concat(F.get(parts[0]+'|'+(r+1))||[]);if(L.length<2)return;
    var R=L.map(function(f){return rect(els[f.e],f.a)}),ord=L.map(function(_,i){return i}).sort(function(x,y){return R[x][0]-R[y][0]}),act=[];
    ord.forEach(function(i){var Ri=R[i];act=act.filter(function(j){return R[j][1]>Ri[0]+1e-4});
      act.forEach(function(j){var A=L[i],B=L[j],ea=els[A.e],eb=els[B.e];if(A.e===B.e||ea.mk===eb.mk)return;if(A.s&&B.s&&A.s!==B.s)return;
        var Ra=rect(ea,A.a),Rb=rect(eb,B.a),w=Math.min(Ra[1],Rb[1])-Math.max(Ra[0],Rb[0]),h=Math.min(Ra[3],Rb[3])-Math.max(Ra[2],Rb[2]);if(w<=0.002||h<=0.002)return;
        var s=A.sd,ca=faceC(A),cb=faceC(B);if(Math.abs(ca-cb)>TOL)return;
        var tha=ea.hi[A.a]-ea.lo[A.a],thb=eb.hi[B.a]-eb.lo[B.a],sa=tha<0.02,sb=thb<0.02,aa=(Ra[1]-Ra[0])*(Ra[3]-Ra[2]),ab=(Rb[1]-Rb[0])*(Rb[3]-Rb[2]);
        var loseA=sa!==sb?sb:aa>ab||(aa===ab&&A.e>B.e),Lf=loseA?A:B,Wf=loseA?B:A,le=els[Lf.e],we=els[Wf.e];
        if(!le.can&&we.can){var t=Lf;Lf=Wf;Wf=t;le=els[Lf.e];we=els[Wf.e];loseA=!loseA;var d0=s*(faceC(Wf)-faceC(Lf))+EPS;ZFIX.pairs++;if(d0>0)shift(le,Lf.a,s*d0);return}
        if(!le.can)return;var d=s*(faceC(Lf)-faceC(Wf))+EPS;if(d<=0)return;ZFIX.pairs++;
        var th=le.hi[Lf.a]-le.lo[Lf.a];if(th>d+0.008&&th>=0.02)inset(le,Lf.a,s,d);else shift(le,Lf.a,-s*d)});
      act.push(i)})});ZFIX.passes=pass+1;if(ZFIX.pairs===before)break}
  ZFIX.ms=Math.round(performance.now()-t0);return ZFIX}

/* Static merge: after the scene is built, every static leaf Mesh (not instanced, not animated, not visibility-toggled) is baked into
   world space and merged with others that share its material, per 40 ft chunk (keeps frustum culling useful).
   ?nomerge=1 disables (geometry tests scan the unmerged scene). */
var MERGE={before:0,after:0,groups:0,off:/[?&]nomerge=1/.test(location.search)};
function mergeStatic(){if(MERGE.off)return;scene.updateMatrixWorld(true);var skip=new Set();
  [ui._roof,ui._ceil,OVERLAY,ui._extDetail&&ui._extDetail.children[0]].forEach(function(o){if(o)skip.add(o)});
  (typeof SDOORS!=='undefined'?SDOORS:[]).forEach(function(D){D.panels.forEach(function(P){skip.add(P.g)})});
  (typeof CUST!=='undefined'?CUST:[]).forEach(function(c){skip.add(c.p.g)});
  function skipped(o){for(var a=o;a;a=a.parent){if(skip.has(a)||a.userData.dyn||a.userData.coolerCasing||a.visible===false)return true}return false}
  var G={},C=40,list=[];scene.traverse(function(o){if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.children.length||o.renderOrder||!o.geometry||!o.geometry.attributes.normal)return;
    if(Array.isArray(o.material)||skipped(o)||(o.userData.c))return;list.push(o)});
  list.forEach(function(o){var p=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld),k=o.material.uuid+'|'+Math.floor(p.x/C)+','+Math.floor(p.z/C);(G[k]=G[k]||{m:o.material,L:[]}).L.push(o)});
  MERGE.before=list.length;var nm=new THREE.Matrix3(),v=new THREE.Vector3();
  Object.keys(G).forEach(function(k){var g=G[k];if(g.L.length<2)return;var useUV=!!g.m.map,nv=0,ni=0;g.L.forEach(function(o){var ge=o.geometry;nv+=ge.attributes.position.count;ni+=ge.index?ge.index.count:ge.attributes.position.count});
    var P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=useUV?new Float32Array(nv*2):null,I=new Uint32Array(ni),vo=0,io=0;
    g.L.forEach(function(o){var ge=o.geometry,pa=ge.attributes.position,na=ge.attributes.normal,ua=ge.attributes.uv,mw=o.matrixWorld;nm.getNormalMatrix(mw);var flip=mw.determinant()<0;
      for(var i=0;i<pa.count;i++){v.set(mergeAttributeComponent(pa,i,0),mergeAttributeComponent(pa,i,1),mergeAttributeComponent(pa,i,2)).applyMatrix4(mw);P[(vo+i)*3]=v.x;P[(vo+i)*3+1]=v.y;P[(vo+i)*3+2]=v.z;
        v.set(mergeAttributeComponent(na,i,0),mergeAttributeComponent(na,i,1),mergeAttributeComponent(na,i,2)).applyMatrix3(nm).normalize();N[(vo+i)*3]=v.x;N[(vo+i)*3+1]=v.y;N[(vo+i)*3+2]=v.z;
        if(U){U[(vo+i)*2]=ua?mergeAttributeComponent(ua,i,0):0;U[(vo+i)*2+1]=ua?mergeAttributeComponent(ua,i,1):0}}
      var n=ge.index?ge.index.count:pa.count;for(var t=0;t<n;t+=3){var a=ge.index?ge.index.getX(t):t,b=ge.index?ge.index.getX(t+1):t+1,c=ge.index?ge.index.getX(t+2):t+2;if(flip){var z=b;b=c;c=z}I[io++]=a+vo;I[io++]=b+vo;I[io++]=c+vo}
      vo+=pa.count;o.parent.remove(o)});
    var bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(P,3));bg.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)bg.setAttribute('uv',new THREE.BufferAttribute(U,2));bg.setIndex(new THREE.BufferAttribute(I,1));bg.computeBoundingSphere();bg.computeBoundingBox();
    var m=new THREE.Mesh(bg,g.m);m.castShadow=g.L.some(function(o){return o.castShadow});m.receiveShadow=g.L.some(function(o){return o.receiveShadow});m.matrixAutoUpdate=false;m.userData.merged=g.L.length;scene.add(m);MERGE.groups++});
  var left=0;scene.traverse(function(o){if(o.isMesh)left++});MERGE.after=left;
  // everything static stops recomputing matrices every frame
  scene.traverse(function(o){if(o===scene||skipped(o))return;var dyn=false;for(var a=o;a;a=a.parent)if(a.userData.dyn)dyn=true;if(!dyn&&!(o.isInstancedMesh&&o.userData.c)){o.updateMatrix();o.matrixAutoUpdate=false}})}
