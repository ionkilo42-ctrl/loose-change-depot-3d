// ---- Phase 6: exterior (sky, lot, landscaping, facade). Plan feet; y<0 = toward the road. ----
function buildExterior(){
  var IB={},IG={},instancedBoxMat=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.82,metalness:0.02,envMapIntensity:ui.mobile?0:0.06})),instancedShapeMat=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.78,metalness:0.04,envMapIntensity:ui.mobile?0:0.08})),asphaltMeshes=[],asphaltLot=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xdedede,roughness:0.93,metalness:0,envMapIntensity:ui.mobile?0:0.03})),asphaltRoad=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xc9c9c9,roughness:0.95,metalness:0,envMapIntensity:ui.mobile?0:0.02}));
  (function(){var loader=new THREE.TextureLoader(),maps={},specs=[['map','color.jpg',true],['normalMap','normal.jpg',false],['roughnessMap','roughness.jpg',false]],left=specs.length;specs.forEach(function(q){loader.load('/assets/materials/asphalt/'+q[1],function(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ui.mobile?2:(typeof lcdMaxAniso==='function'?lcdMaxAniso():Math.min(16,renderer.capabilities.getMaxAnisotropy()));if(!ui.mobile){t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter}t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.encoding=q[2]?THREE.sRGBEncoding:THREE.LinearEncoding;maps[q[0]]=t;if(!--left){[asphaltLot,asphaltRoad].forEach(function(m){m.map=maps.map;m.normalMap=maps.normalMap;m.roughnessMap=maps.roughnessMap;m.normalScale.set(0.18,0.18);m.needsUpdate=true})}})})})();
  function xb(x0,y0,x1,y1,z0,z1,col){(IB[col]=IB[col]||[]).push([Math.min(x0,x1),Math.min(y0,y1),Math.max(x0,x1),Math.max(y0,y1),z0,z1])}
  function flushBoxes(parent){var g=new THREE.BoxGeometry(1,1,1),m4=new THREE.Matrix4(),n=0,ks=Object.keys(IB);if(!ks.length)return;ks.forEach(function(c){n+=IB[c].length});
    // one instanced mesh for all colours (per-instance colour) -> 1 draw call instead of one per colour
    var im=new THREE.InstancedMesh(g,instancedBoxMat,n),q=0,col=new THREE.Color();
    ks.forEach(function(c){col.setHex(+c);IB[c].forEach(function(b){m4.makeScale(b[2]-b[0],b[5]-b[4],b[3]-b[1]);m4.setPosition((b[0]+b[2])/2,(b[4]+b[5])/2,-(b[1]+b[3])/2);im.setMatrixAt(q,m4);im.setColorAt(q,col);q++})});
    im.frustumCulled=false;parent.add(im);IB={}}
  // generic instanced shapes: key -> {geo,col,list:[[x,y,z,sx,sy,sz,ry]]}
  function xi(key,geo,col,x,y,z,sx,sy,sz,ry){var k=key+'|'+col;(IG[k]=IG[k]||{geo:geo,col:col,L:[]}).L.push([x,y,z,sx,sy,sz,ry||0])}
  function flushShapes(parent){var m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3(),col=new THREE.Color(),BYG=[];
    Object.keys(IG).forEach(function(k){var o=IG[k],G=null;for(var i=0;i<BYG.length;i++)if(BYG[i].geo===o.geo)G=BYG[i];if(!G)BYG.push(G={geo:o.geo,L:[]});G.L.push(o)});
    BYG.forEach(function(G){var n=0;G.L.forEach(function(o){n+=o.L.length});var im=new THREE.InstancedMesh(G.geo,instancedShapeMat,n),j=0;
      G.L.forEach(function(o){col.setHex(o.col);o.L.forEach(function(p){e.set(0,p[6],0);q.setFromEuler(e);v.set(p[0],p[2],-p[1]);s.set(p[3],p[4],p[5]);m4.compose(v,q,s);im.setMatrixAt(j,m4);im.setColorAt(j,col);j++})});
      im.frustumCulled=false;parent.add(im)});IG={}}
  function plane(x0,y0,x1,y1,z,col,par){var w=Math.abs(x1-x0),h=Math.abs(y1-y0),geo=new THREE.PlaneGeometry(x1-x0,y1-y0),isAsphalt=col===0x3b3d40||col===0x35363a;if(isAsphalt){var uv=geo.attributes.uv;for(var i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/8,uv.getY(i)*h/8);uv.needsUpdate=true}var m=new THREE.Mesh(geo,isAsphalt?(col===0x35363a?asphaltRoad:asphaltLot):mat(col));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,z,-(y0+y1)/2);m.receiveShadow=!ui.mobile;if(isAsphalt)asphaltMeshes.push(m);(par||scene).add(m);return m}
  var ext=new THREE.Group(),detail=new THREE.Group(),roof=new THREE.Group(),vestibuleRoof=new THREE.Group();scene.add(ext);scene.add(detail);scene.add(roof);scene.add(vestibuleRoof);roof.visible=!OPEN_AIR_STORE;ui._roof=roof;ui._vestibuleRoof=vestibuleRoof;ui._extDetail=detail;
  var AS=-0.5;                         // asphalt level (sidewalk/floor at 0, 6" curb)
  // ---- sky dome + clouds + sun ----
  var sky=new THREE.Mesh(new THREE.SphereGeometry(900,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
    uniforms:{top:{value:new THREE.Color(0x3f7fd0)},hor:{value:new THREE.Color(0xcfe2f2)}},
    vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'uniform vec3 top;uniform vec3 hor;varying float h;void main(){gl_FragColor=vec4(mix(hor,top,pow(clamp(h,0.0,1.0),0.55)),1.0);}'}));
  sky.renderOrder=-1;sky.position.set(45,0,-20);sky.visible=!OPEN_AIR_STORE;ui._proceduralSky=sky;scene.add(sky);
  var cg=new THREE.IcosahedronGeometry(1,1),cm=new THREE.MeshBasicMaterial({color:0xffffff,fog:false,transparent:true,opacity:0.88});
  var CL=[[-300,-500,330],[150,-620,360],[420,-350,300],[500,100,340],[-480,150,320],[-200,450,350],[250,520,370],[-520,-250,310]];
  var ci=new THREE.InstancedMesh(cg,cm,CL.length*4),m4=new THREE.Matrix4(),k=0;
  CL.forEach(function(c,i){for(var j=0;j<4;j++){m4.makeScale(45-j*6,12+j%2*4,28);m4.setPosition(c[0]+j*35-50,c[2]+(j%2)*8,-(c[1]+((j*17)%30)));ci.setMatrixAt(k++,m4)}});
  ci.frustumCulled=false;ci.visible=!OPEN_AIR_STORE;ui._proceduralClouds=ci;detail.add(ci);
  var sun=new THREE.DirectionalLight(0xfff1d8,0.38);sun.position.set(120,160,140);scene.add(sun);
  // ---- ground: compact two-row frontage lot, west-side approach, Delsea Dr ----
  var LOT_X0=-42,LOT_X1=150,ROAD_N=-78,ROAD_S=-100;
  plane(-420,-420,520,520,AS-0.06,0x5e8a3c,ext);
  plane(LOT_X0,ROAD_N,LOT_X1,-WT,AS,0x3b3d40,ext);          // customer lot in front of the store
  plane(-60,-WT,BX0-WT,D+18,AS,0x3b3d40,ext);              // west-side access follows the photographed curve
  plane(-420,ROAD_S,520,ROAD_N,AS+0.01,0x35363a,ext);      // Delsea Dr
  plane(-60,ROAD_N,-48,ROAD_N+6,AS+0.005,0x3b3d40,ext);   // single west-side lot entrance
  // road markings: two-lane center and road-edge lines
  xb(-420,-89.4,520,-89.1,AS+0.01,AS+0.04,0xe2b62a);xb(-420,-88.8,520,-88.5,AS+0.01,AS+0.04,0xe2b62a);
  xb(-420,ROAD_S,520,ROAD_S+0.4,AS+0.01,AS+0.04,0xf2f2f0);xb(-420,ROAD_N-0.4,-60,ROAD_N,AS+0.01,AS+0.04,0xf2f2f0);xb(-48,ROAD_N-0.4,520,ROAD_N,AS+0.01,AS+0.04,0xf2f2f0);
  // ---- continuous storefront walk, street walk and broken west-entry curb ----
  xb(BX0-8,-12,W+8,-WT-0.01,AS,-0.02,0xbcb8ae);xb(BX0-8,-12.4,W+8,-11.95,AS,0.02,0xd2cec6);
  xb(-48,-78.4,LOT_X1,ROAD_N,AS,AS+0.5,0xc9c5bc);
  xb(-80,ROAD_N-0.1,520,ROAD_N+3.8,AS,AS+0.02,0xbcb8ae); // road-side sidewalk
  var L=0xf4f4f0;function ln(x0,y0,x1,y1){xb(x0,y0,x1,y1,AS+0.005,AS+0.03,L)}
  // Two head-in rows with a clear 24 ft drive aisle, matching the aerial and street views.
  function row(xa,xb2,y0,y1,skip){for(var x=xa;x<=xb2+0.01;x+=9){if(!(skip&&skip(x)))ln(x-0.17,y0,x+0.17,y1)}}
  row(-20,38,-30,-12);row(72,132,-30,-12);
  row(-20,132,-72,-54);ln(-20,-72.2,132,-71.8);
  // Accessible pair and blue hatch beside the entrance; a pedestrian crossing leads to the door.
  for(var cx=38.5;cx<47;cx+=1.6)ln(cx,-30,cx+0.8,-12);
  for(var hy=-29;hy<-13;hy+=2.2)xb(48.2,hy,52.8,hy+0.35,AS+0.005,AS+0.03,0x2f63c4);
  ln(48,-30,48.34,-12);ln(52.8,-30,53.1,-12);ln(61.8,-30,62.1,-12);ln(70.8,-30,71.1,-12);
  [57.4,66.4].forEach(function(x){xb(x-2.6,-25,x+2.6,-19.8,AS+0.004,AS+0.035,0x2f63c4);xb(x-1.2,-24,x+1.2,-21,AS+0.004,AS+0.04,0xffffff);
    xb(x-0.08,-12.9,x+0.08,-12.7,AS,7.4,0x8a8d90);sign(['\u267F','RESERVED'],x,-12.95,6.6,0,1.2,1.5,'#1d4fb0','#fff')});
  // Directional markings stay subtle; keep the central aisle open.
  function arrow(x,y,dir){var s=dir;ln(x-5*s,y-0.25,x+2*s,y+0.25);ln(x+2*s-(s>0?0:1.4),y-1.4,x+2*s+(s>0?1.4:0),y+1.4)}
  [[4,-43,1],[92,-43,-1]].forEach(function(a){arrow(a[0],a[1],a[2])});
  // ---- landscaped islands (curbed, grass + shrubs) at row ends and lot edges ----
  function island(x0,y0,x1,y1,shr){xb(x0,y0,x1,y1,AS,AS+0.5,0xc9c5bc);xb(x0+0.4,y0+0.4,x1-0.4,y1-0.4,AS,AS+0.55,0x5a8a3a);solid(x0,y0,x1,y1,'island',shr?2.4:0.55);
    for(var i=0;i<shr;i++){var sx=x0+1.5+(x1-x0-3)*(shr>1?i/(shr-1):0.5),sy=(y0+y1)/2+((i%2)?1:-1)*Math.min(1.5,(y1-y0)/4);xi('sh',SHG,0x3f6b2e,sx,sy,AS+1,1.6,1.3,1.6)}}
  var SHG=new THREE.IcosahedronGeometry(1,0);
  island(133,-72,141,-54,2);island(134,-30,142,-12,2);
  // Rounded west approach/landscape wedge, matching the curved lot edge shown in the aerial.
  (function(){var s=new THREE.Shape();s.moveTo(-48,-78);s.lineTo(-42,-78);s.quadraticCurveTo(-39,-68,-33,-60);s.quadraticCurveTo(-27,-51,-30,-42);s.quadraticCurveTo(-33,-32,-48,-26);s.closePath();
    var g=new THREE.ShapeGeometry(s,16);g.rotateX(-Math.PI/2);var grass=new THREE.Mesh(g,mat(0x5a8a3a));grass.position.y=AS+0.055;ext.add(grass);
    var edge=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(s.getPoints(32).map(function(p){return new THREE.Vector3(p.x,AS+0.48,-p.y)})),new THREE.LineBasicMaterial({color:0xc9c5bc}));ext.add(edge);
    solid(-48,-78,-27,-26,'island',2.4);[-69,-53,-37].forEach(function(y,i){xi('sh',SHG,0x3f6b2e,-41+(i===1?4:0),y,AS+1,1.6,1.3,1.6)})})();
  island(141,-76,150,D+45,0);
  // ---- trees: restrained edge landscaping, not a forest ring ----
  var TRG=new THREE.CylinderGeometry(0.5,0.7,1,6),CAG=new THREE.IcosahedronGeometry(1,0),TC=[0x4f7f34,0x5d8c3a,0x46702e,0x6b9440];
  function tree(x,y,s,c){s=s||1;xi('tr',TRG,0x5a4330,x,y,AS+5*s,1*s,10*s,1*s);var col=TC[(c==null?Math.abs(Math.round(x*7+y*3)):c)%4];
    xi('ca',CAG,col,x,y,AS+13*s,7*s,6.5*s,7*s,x);xi('ca',CAG,col,x+2.2*s,y-1.5*s,AS+16*s,5*s,4.6*s,5*s,y);solid(x-0.8,y-0.8,x+0.8,y+0.8,'tree',AS+16*s+2.3*s)}
  [[-39,-55],[136,-57],[-50,-30],[-48,8],[-50,38],[-49,68],[143,34],[150,58]].forEach(function(t){tree(t[0],t[1],1.02)});
  // The source photos show a planted rear/east boundary and a landscaped west approach.
  for(var tx=-30;tx<150;tx+=28)tree(tx+((tx*13)%5),D+42+((tx*7)%7),1.05+((tx*3)%3)/10);
  // A few roadside trees echo the established tree line visible from Delsea Dr.
  [-72,-22,34,92,154,204].forEach(function(sx2,i){tree(sx2,-116-(i%2)*4,1.08+(i%3)/10)});
  // ---- light poles ----
  var PG=new THREE.CylinderGeometry(0.3,0.4,1,8);
  [[-24,-55],[92,-58],[139,-19]].forEach(function(p){xi('po',PG,0x6b6e72,p[0],p[1],AS+12.5,1,25,1);xb(p[0]-0.6,p[1]-0.6,p[0]+0.6,p[1]+0.6,AS,AS+2,0xa9a59c);
    xb(p[0]-1.6,p[1]-0.6,p[0]+1.6,p[1]+0.6,AS+24.6,AS+25.4,0x55585c);xb(p[0]-1.4,p[1]-0.45,p[0]+1.4,p[1]+0.45,AS+24.5,AS+24.6,0xfffbe8);solid(p[0]-0.6,p[1]-0.6,p[0]+0.6,p[1]+0.6,'pole',AS+25.4)});
  // ---- parked cars (body + cabin + glass + wheels) ----
  var WG=new THREE.CylinderGeometry(1.15,1.15,0.75,10);WG.rotateZ(Math.PI/2);
  function car(x,y,col,ry){var c=Math.cos(ry),s=Math.sin(ry);function P(dx,dy){return[x+dx*c-dy*s,y+dx*s+dy*c]}
    var B=new THREE.BoxGeometry(1,1,1);xi('cb',B,col,x,y,AS+2.4,6.2,2.4,15,ry);xi('cc',B,col,x,y-0.3,AS+4.4,5.6,1.8,8,ry);xi('cg',B,0x26313a,x,y-0.3,AS+4.4,5.7,1.4,8.1,ry);
    [[-3,-4.7],[3,-4.7],[-3,4.7],[3,4.7]].forEach(function(w){var p=P(w[0],w[1]);xi('wh',WG,0x1b1b1c,p[0],p[1],AS+1.15,1,1,1,ry)});solid(x-3.3,y-7.6,x+3.3,y+7.6,'car',7.9)}
  [[-11.5,-21,0xb3202a],[94,-21,0x1d1e20],[9,-63,0x9aa1a8],[76,-63,0xd9d4c4],[122,-63,0x2260a8]].forEach(function(cc){car(cc[0],cc[1],cc[2],0)});
  // ---- cart corral (lot), trash can + bollards (storefront) ----
  (function(){var x0=96,x1=101,y0=-70,y1=-56,c=0x9c9fa3;xb(x0,y0,x0+0.2,y1,AS,AS+3.4,c);xb(x1-0.2,y0,x1,y1,AS,AS+3.4,c);xb(x0,y1-0.2,x1,y1,AS,AS+3.4,c);
    xb(x0,y0,x1,y0+0.2,AS+3.2,AS+3.4,0xffd200);sign(['CART','RETURN'],(x0+x1)/2,y1+0.05,AS+5,0,4,1.6,'#ffd200','#111',true);solid(x0,y0,x1,y1,'corral',3.4)})();
  xb(58,-8.8,60.4,-6.4,0,3.3,0x3b3f45);xb(57.9,-8.9,60.5,-6.3,3.3,3.6,0x2a2c30);solid(58,-8.8,60.4,-6.4,'trash',3.6);
  var BG=new THREE.CylinderGeometry(0.42,0.42,1,10);[30,34,52.5,56.5,-5,10,80,95].forEach(function(x){xi('bo',BG,0xf1c21b,x,-11.2,1.7,1,3.4,1);solid(x-0.45,-11.65,x+0.45,-10.75,'bollard',3.4)});
  // ---- facade: siding texture planes, stone base, trim, windows, awnings ----
  var cv=document.createElement('canvas');cv.width=8;cv.height=64;var g2=cv.getContext('2d');g2.fillStyle='#ece3c8';g2.fillRect(0,0,8,64);g2.fillStyle='#cfc4a5';for(var r=0;r<64;r+=16){g2.fillRect(0,r,8,2)}
  var sid=tuneTexture(new THREE.CanvasTexture(cv));sid.wrapS=sid.wrapT=THREE.RepeatWrapping;var HT=15.5,SB=3;sid.repeat.set(1,(HT-SB)/2.4);
  var sidM=registerSharedPbr(new THREE.MeshStandardMaterial({map:sid,roughness:0.88,metalness:0,envMapIntensity:ui.mobile?0:0.05}));
  function faceSegment(a0,a1,fixed,axis,col,bottom,top){var w=a1-a0,h=top-bottom;if(w<0.02||h<0.02)return null;var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),sidM);var c=(a0+a1)/2,o=0.06;
    m.position.y=(bottom+top)/2;
    if(axis==='y'){m.position.set(c,(HT+SB)/2,-(fixed-o))}else if(axis==='Y'){m.position.set(c,(HT+SB)/2,-(fixed+o));m.rotation.y=Math.PI}
    else if(axis==='x'){m.position.set(fixed-o,(bottom+top)/2,-c);m.rotation.y=-Math.PI/2}else{m.position.set(fixed+o,(bottom+top)/2,-c);m.rotation.y=Math.PI/2}ext.add(m);return m}
  function face(a0,a1,fixed,axis,col){ // axis 'y': wall along x at y=fixed facing -y; 'Y' facing +y; 'x' facing -x; 'X' facing +x
    return faceSegment(a0,a1,fixed,axis,col,SB,HT)}
  function faceWithOpenings(a0,a1,fixed,axis,gaps){var cur=a0;gaps.slice().sort(function(a,b){return a.a0-b.a0}).forEach(function(g){var lo=Math.max(a0,g.a0),hi=Math.min(a1,g.a1);if(hi<=lo)return;if(lo>cur)face(cur,lo,fixed,axis);if(g.top<HT)faceSegment(lo,hi,fixed,axis,null,g.top,HT);cur=Math.max(cur,hi)});if(cur<a1)face(cur,a1,fixed,axis)}
  var X0=BX0-WT,X1=W+WT,Y0=-WT,Y1=D+WT,TW=0xf7f6f1,ST=0x8d8273,BR=0x3d3127;ui._roofBounds={x0:X0,x1:X1,y0:Y0,y1:Y1,top:HT+0.62};
  face(X0,V.x0-WT,Y0,'y');face(V.x1+WT,X1,Y0,'y');face(X0,X1,Y1,'Y');
  // Keep exterior siding aligned with the measured side-wall openings. The
  // unsplit west façade plane used to cover the receiving bay when its
  // doors were open, leaving a gray wall visible in the trailer. Preserve
  // the upper cladding above each lintel and the side exits.
  faceWithOpenings(Y0,Y1,X0,'x',[
    {a0:RECEIVING_BAY.y0,a1:RECEIVING_BAY.y1,top:8.15},
  ]);
  faceWithOpenings(Y0,Y1,X1,'X',[{a0:G.exit_door.y0,a1:G.exit_door.y1,top:7.2}]);
  // stone base (front, sides, back) + sill trim + top fascia + corner boards
  // Side walls: the base/sill bands stop at the receiving bay and side exits so door openings run down to the floor
  // (only the below-floor footing under the opening, AS..0, stays continuous).
  var SIDE_GAPS={x:[[RECEIVING_BAY.y0,RECEIVING_BAY.y1]],X:[[G.exit_door.y0,G.exit_door.y1]]};
  function sideBand(xa,xc,gaps,z0,z1,col){var cur=Y0;gaps.slice().sort(function(a,b){return a[0]-b[0]}).forEach(function(g){if(g[0]>cur)xb(xa,cur,xc,g[0],z0,z1,col);if(z0<0)xb(xa,g[0],xc,g[1],z0,Math.min(0,z1),col);cur=Math.max(cur,g[1])});if(cur<Y1)xb(xa,cur,xc,Y1,z0,z1,col)}
  function band(z0,z1,col,t){xb(X0-t,Y0-t,V.x0-WT,Y0,z0,z1,col);xb(V.x1+WT,Y0-t,X1+t,Y0,z0,z1,col);xb(X0-t,Y1,X1+t,Y1+t,z0,z1,col);sideBand(X0-t,X0,z1>7?[]:SIDE_GAPS.x,z0,z1,col);sideBand(X1,X1+t,z1>7?[]:SIDE_GAPS.X,z0,z1,col)}
  band(AS,SB,ST,0.25);band(SB,SB+0.35,TW,0.3);band(HT-0.6,HT,TW,0.3);
  [[X0,Y0],[X1,Y0],[X0,Y1],[X1,Y1]].forEach(function(p){xb(p[0]-0.45,p[1]-0.45,p[0]+0.45,p[1]+0.45,SB,HT,TW)});
  // front windows (paired, white frames, dark glass) with bronze awnings
  var WIN=[[-14,-6],[4,12],[16,24],[62,70],[74,82],[86,94],[97,105]];
  WIN.forEach(function(wv){xb(wv[0]-0.3,Y0-0.18,wv[1]+0.3,Y0-0.02,3.6,9.1,TW);xb(wv[0],Y0-0.22,wv[1],Y0-0.16,3.9,8.8,0x2e3a44);
    var mxx=(wv[0]+wv[1])/2;xb(mxx-0.15,Y0-0.26,mxx+0.15,Y0-0.18,3.9,8.8,TW);
    xb(wv[0]-0.8,Y0-2.6,wv[1]+0.8,Y0,9.6,9.9,BR);xb(wv[0]-0.8,Y0-2.7,wv[1]+0.8,Y0-2.5,9.0,9.9,BR);xb(wv[0]-0.8,Y0-1.4,wv[1]+0.8,Y0-1.2,9.9,10.4,BR)});
  // ---- entrance facade: keep the sign fascia joined to the storefront wall ----
  // The raised gable and its roof planes sat well above the facade when the
  // store roof was hidden, so the entrance looked like a floating canopy.
  var TX0=V.x0-WT-0.6,TX1=V.x1+WT+0.6,TY=V.y0-WT,TH=HT,TCOL=0x949680;
  xb(TX0,TY-0.3,V.door_x0-6,TY,AS,SB,ST);xb(V.door_x1+6,TY-0.3,TX1,TY,AS,SB,ST);
  xb(TX0-0.3,TY,TX0,Y0,AS,SB,ST);xb(TX1,TY,TX1+0.3,Y0,AS,SB,ST);
  xb(TX0,TY-0.12,TX1,TY,9,TH,TCOL);xb(TX0-0.12,TY,TX0,Y0,SB,TH,0xc9b48f);xb(TX1,TY,TX1+0.12,Y0,SB,TH,0xc9b48f);
  xb(TX0-0.35,TY-0.35,TX0+0.3,TY+0.3,SB,TH,TW);xb(TX1-0.3,TY-0.35,TX1+0.35,TY+0.3,SB,TH,TW);
  xb(TX0,TY-0.3,TX1,TY-0.1,8.7,9.2,TW);xb(TX0,TY-0.3,TX1,TY-0.1,TH-0.5,TH,TW);
  // glass storefront + doors: bronze mullions, white frame
  // thin storefront mullions, never inside the sliding-door opening (no fixed centre post); slim jambs just outside the opening
  for(var gx2=V.x0;gx2<=V.x1+0.1;gx2+=(V.x1-V.x0)/6){if(gx2>V.door_x0-0.6&&gx2<V.door_x1+0.6)continue;xb(gx2-0.08,TY-0.1,gx2+0.08,TY+0.03,0,9,BR)}
  [V.door_x0-0.1,V.door_x1+0.1].forEach(function(x){xb(x-0.1,TY-0.12,x+0.1,TY+0.03,0,7.6,BR)});
  var cxm=(TX0+TX1)/2;
  // Brand sign (text/colours from STORE_BRAND in src/brand.js), centered in
  // the wall-height fascia above the storefront glazing.
  xb(cxm-5.55,TY-0.35,cxm+5.55,TY-0.12,9.5,14.9,parseInt(STORE_BRAND.colors.outline.slice(1),16));
  brandMark(cxm,TY-0.4,12.2,0,10.8,5.0,ext);
  // Give the vestibule a separate, low-profile roof cap. It meets the top
  // fascia, projects only slightly past the outer glazing, and stays visible
  // when the larger play-view roof is hidden.
  var canopyFront=V.y0-WT-0.12,canopyBack=V.y1+WT+0.06,canopyDepth=canopyBack-canopyFront,canopyWidth=V.x1-V.x0+0.72,canopyCenterY=(canopyFront+canopyBack)/2,canopyCenterX=(V.x0+V.x1)/2;
  var canopy=new THREE.Group();canopy.position.set(canopyCenterX,HT+0.12,-canopyCenterY);canopy.rotation.x=0.012;vestibuleRoof.add(canopy);
  var canopyMetal=registerSharedPbr(new THREE.MeshStandardMaterial({color:0x626b70,roughness:0.48,metalness:0.46,envMapIntensity:ui.mobile?0:0.18})),canopySeam=registerSharedPbr(new THREE.MeshStandardMaterial({color:0x879094,roughness:0.42,metalness:0.56,envMapIntensity:ui.mobile?0:0.22}));
  var canopyDeck=new THREE.Mesh(new THREE.BoxGeometry(canopyWidth,0.24,canopyDepth),canopyMetal);canopyDeck.receiveShadow=true;canopy.add(canopyDeck);
  for(var seamX=-canopyWidth/2+1.45;seamX<canopyWidth/2-0.5;seamX+=3){var seam=new THREE.Mesh(new THREE.BoxGeometry(0.055,0.04,canopyDepth-0.32),canopySeam);seam.position.set(seamX,0.14,0);canopy.add(seam)}
  var canopyFascia=new THREE.Mesh(new THREE.BoxGeometry(canopyWidth,0.30,0.16),mat(TW));canopyFascia.position.set(0,-0.17,canopyDepth/2-0.03);canopy.add(canopyFascia);
  var canopyAccent=new THREE.Mesh(new THREE.BoxGeometry(canopyWidth,0.045,0.18),mat(BR));canopyAccent.position.set(0,-0.35,canopyDepth/2-0.025);canopy.add(canopyAccent);
  [-1,1].forEach(function(side){var fascia=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.22,canopyDepth),mat(TW));fascia.position.set(side*(canopyWidth/2-0.03),-0.13,0);canopy.add(fascia)});
  // roadside pylon sign (grass strip between lot and road)
  xb(149.5,-105.3,150.5,-104.7,AS,22,0x55595e);xb(146.5,-105.5,153.5,-104.5,17.1,20.95,parseInt(STORE_BRAND.colors.outline.slice(1),16));brandMark(150,-105.55,19,0,6.6,3.62,ext);var pb=brandMark(150,-104.45,19,Math.PI,6.6,3.62,ext);
  // ---- roof (hidden in plan/top view) ----
  xb(X0-1.2,Y0-1.2,X1+1.2,Y1+1.2,HT,HT+0.5,0x85898e);flushBoxes(roof);
  for(var rx2=X0;rx2<X1;rx2+=3)xb(rx2,Y0-1.1,rx2+0.15,Y1+1.1,HT+0.5,HT+0.62,0x9a9ea3);flushBoxes(roof);
  // ---- flush instancing; world edge (invisible) ----
  flushShapes(detail);flushBoxes(ext);
  solid(-90,-140,-80,D+60,'edge');solid(200,-140,210,D+60,'edge');solid(-90,-140,210,-132,'edge');solid(-90,D+50,210,D+60,'edge');
}
