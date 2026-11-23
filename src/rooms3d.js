/* Room interiors: measured room shell with movable-equipment staging kept on rolltainers. */
function buildRooms(){var RB={},RC=[],CAGE_WHEELS=[];function rb(x0,y0,x1,y1,z0,z1,c){var o=new THREE.Object3D();o.position.set((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2);o.scale.set(Math.max(0.01,Math.abs(x1-x0)),Math.max(0.01,z1-z0),Math.max(0.01,Math.abs(y1-y0)));o.updateMatrix();(RB[c]=RB[c]||[]).push(o.matrix.clone())}
  function carton(x0,y0,x1,y1,z0,z1,c,department){var o=new THREE.Object3D();o.position.set((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2);o.scale.set(Math.max(0.12,x1-x0),Math.max(0.12,z1-z0),Math.max(0.12,y1-y0));o.updateMatrix();RC.push({m:o.matrix.clone(),c:c,department:department||'MIXED FREIGHT'})}
  var S=function(x0,y0,x1,y1,height){solid(x0,y0,x1,y1,'furn',height||6)};
  var bathCube=new THREE.BoxGeometry(1,1,1),bathSphere=new THREE.SphereGeometry(1,20,12),bathCylinder=new THREE.CylinderGeometry(1,1,1,16),bathTorus=new THREE.TorusGeometry(1,0.14,8,28);
  function bathMat(color,roughness,metalness,emissive){var m=new THREE.MeshStandardMaterial({color:color,roughness:roughness==null?0.72:roughness,metalness:metalness||0,emissive:emissive||0,emissiveIntensity:emissive?0.6:0});return registerSharedPbr(m)}
  var bathWhite=bathMat(0xf4f3ef,0.28),bathChrome=bathMat(0xaeb6b8,0.24,0.78),bathMirror=bathMat(0xb9c9cb,0.18,0.62),bathWood=bathMat(0x493628,0.82),bathShelf=bathMat(0x342b24,0.76),bathGray=bathMat(0x73797a,0.84),bathDark=bathMat(0x252729,0.72),bathPaper=bathMat(0xf5f3ea,0.9),bathGreen=bathMat(0x4b8a56,0.65),bathBlue=bathMat(0x4381a9,0.6),bathYellow=bathMat(0xd5b33c,0.65),bathCan=bathMat(0xbcc4c5,0.52,0.32),bathCeiling=bathMat(0xe5e5e0,0.9),bathGrid=bathMat(0xc3c5c3,0.82),bathVent=bathMat(0x8a8d8d,0.76,0.12),bathTroffer=bathMat(0xfff8e5,0.3,0,0xffe6b5);
  var bathCeilingGroup=new THREE.Group();bathCeilingGroup.name='Restroom ceilings';scene.add(bathCeilingGroup);ui._restroomCeilings=bathCeilingGroup;
  function roomBox(x,h,y,sx,sh,sy,m,parent){var o=new THREE.Mesh(bathCube,m);o.position.set(x,h,-y);o.scale.set(sx,sh,sy);o.castShadow=!ui.mobile;o.receiveShadow=!ui.mobile;(parent||scene).add(o);return o}
  function roomSphere(x,h,y,sx,sh,sy,m){var o=new THREE.Mesh(bathSphere,m);o.position.set(x,h,-y);o.scale.set(sx,sh,sy);o.castShadow=!ui.mobile;o.receiveShadow=!ui.mobile;scene.add(o);return o}
  function rod(a,b,r,m){var A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),d=B.clone().sub(A),o=new THREE.Mesh(bathCylinder,m);o.position.copy(A).add(B).multiplyScalar(0.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());o.scale.set(r,d.length(),r);o.castShadow=!ui.mobile;o.receiveShadow=!ui.mobile;scene.add(o);return o}
  function rodPlan(x0,y0,h0,x1,y1,h1,r,m){return rod([x0,h0,-y0],[x1,h1,-y1],r,m)}
  function bathFloorMaterial(){var c=document.createElement('canvas');c.width=c.height=512;var g=c.getContext('2d');g.fillStyle='#956e4f';g.fillRect(0,0,512,512);var seed=23073;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
    for(var i=0;i<1100;i++){var x=rnd()*512,y=rnd()*512,w=1+rnd()*9,h=1+rnd()*4;g.fillStyle=rnd()>.48?'rgba(234,222,201,.12)':'rgba(48,35,27,.11)';g.fillRect(x,y,w,h)}
    for(i=0;i<65;i++){x=rnd()*512;y=rnd()*512;g.strokeStyle='rgba(237,229,211,'+(0.08+rnd()*.12)+')';g.lineWidth=1+rnd()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*54,y+(rnd()-.5)*10);g.stroke()}
    var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);if(typeof lcdSharpenTexture==='function'&&!ui.mobile)lcdSharpenTexture(t);else t.anisotropy=4;return registerSharedPbr(new THREE.MeshStandardMaterial({map:t,roughness:0.88,metalness:0}))}
  var bathFloor=bathFloorMaterial();
  function restroomSign(x,h,y,ry,w,hh,kind){var pw=ui.mobile?512:1024,ph=ui.mobile?256:512,c=document.createElement('canvas');c.width=pw;c.height=ph;var g=c.getContext('2d'),sx=pw/512,sy=ph/256;g.scale(sx,sy);g.fillStyle=kind==='wash'?'#f4f1e8':'#e4bd24';g.fillRect(0,0,512,256);g.fillStyle=kind==='wash'?'#26302f':'#262626';g.fillRect(0,175,512,81);g.textAlign='center';g.textBaseline='middle';g.fillStyle=kind==='wash'?'#222827':'#191919';g.font='bold 38px Arial';g.fillText(kind==='wash'?'ALL EMPLOYEES':'PLEASE DO NOT',256,72);g.font='bold 32px Arial';g.fillText(kind==='wash'?'MUST WASH HANDS':'FLUSH WIPES',256,127);g.fillStyle='#fff';g.font='bold 22px Arial';g.fillText(kind==='wash'?'THANK YOU':'USE TRASH BIN',256,214);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(typeof lcdSharpenTexture==='function'&&!ui.mobile)lcdSharpenTexture(t);var m=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.set(x,h,-y);m.rotation.y=ry||0;if(typeof lcdMarkImage==='function')lcdMarkImage(x,y);scene.add(m);return m}
  function restroom(r,index){var side=index===1?-1:1,x0=r.x0,x1=r.x1,y0=r.y0,y1=r.y1,door=r.door,cx=(x0+x1)/2,cy=(y0+y1)/2;
    var west0=index===1?x0+0.02:x0+0.16,west1=index===1?x0+0.05:x0+0.19,east0=index===1?x1-0.19:x1-0.05,east1=index===1?x1-0.16:x1-0.02;
    var floor=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0-0.12,y1-y0-0.12),bathFloor);floor.rotation.x=-Math.PI/2;floor.position.set(cx,0.032,-cy);floor.receiveShadow=!ui.mobile;scene.add(floor);
    // Washable white wall panels, dark cove base and the suspended acoustic-tile ceiling.
    rb(x0+0.05,y1-0.05,x1-0.05,y1-0.02,0.12,8.28,0xf2f1ed);rb(west0,y0+0.06,west1,y1-0.05,0.12,8.28,0xf2f1ed);rb(east0,y0+0.06,east1,y1-0.05,0.12,8.28,0xf2f1ed);
    if(door.a0>x0+0.08)rb(x0+0.05,y0+0.02,door.a0-0.04,y0+0.05,0.12,8.28,0xf2f1ed);if(door.a1<x1-0.08)rb(door.a1+0.04,y0+0.02,x1-0.05,y0+0.05,0.12,8.28,0xf2f1ed);
    rb(x0+0.04,y1-0.07,x1-0.04,y1-0.02,0,0.25,0x141618);rb(west0,y0+0.06,west1,y1-0.06,0,0.25,0x141618);rb(east0,y0+0.06,east1,y1-0.06,0,0.25,0x141618);
    if(door.a0>x0+0.08)rb(x0+0.05,y0+0.02,door.a0-0.03,y0+0.05,0,0.25,0x141618);if(door.a1<x1-0.08)rb(door.a1+0.03,y0+0.02,x1-0.05,y0+0.05,0,0.25,0x141618);
    for(var sx=x0+3;sx<x1-0.2;sx+=3){rb(sx-0.012,y1-0.075,sx+0.012,y1-0.015,0.3,8.15,0xd3d2cd)}
    for(var sy=y0+3;sy<y1-0.2;sy+=3){rb(west0,sy-0.012,west1,sy+0.012,0.3,8.15,0xd3d2cd);rb(east0,sy-0.012,east1,sy+0.012,0.3,8.15,0xd3d2cd)}
    roomBox(cx,8.27,cy,x1-x0-0.06,0.08,y1-y0-0.06,bathCeiling,bathCeilingGroup);
    for(var gx=x0+0.2;gx<x1-0.1;gx+=2)roomBox(gx,8.335,cy,0.05,0.025,y1-y0-0.12,bathGrid,bathCeilingGroup);for(var gy=y0+0.2;gy<y1-0.1;gy+=2)roomBox(cx,8.335,gy,x1-x0-0.12,0.025,0.05,bathGrid,bathCeilingGroup);
    // Flush ceiling light, return grille and a real local light source for each room.
    roomBox(cx,8.31,cy-0.4,2.0,0.08,0.72,bathTroffer,bathCeilingGroup);
    roomBox(cx+side*2.0,8.30,y1-1.25,1.0,0.06,0.9,bathVent,bathCeilingGroup);for(var v=-2;v<=2;v++)roomBox(cx+side*2.0+v*0.17,8.34,y1-1.25,0.035,0.025,0.72,bathGrid,bathCeilingGroup);
    var lamp=new THREE.PointLight(0xfff2dc,0.95,10,2);lamp.position.set(cx,7.85,-cy);lamp.userData.restroom=index;bathCeilingGroup.add(lamp);
    // Accessible toilet with tank, pedestal, open seat and a side-mounted flush lever.
    var toiletX=index===1?x1-2.3:x0+2.1,toiletY=19.4,bowlY=toiletY-0.35;
    roomBox(toiletX,1.7,toiletY+0.58,1.28,1.08,0.42,bathWhite);roomBox(toiletX,2.26,toiletY+0.58,1.38,0.14,0.48,bathWhite);
    roomBox(toiletX+(index===1?-0.68:0.68),1.92,toiletY+0.33,0.06,0.19,0.06,bathChrome);
    var pedestal=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.34,0.75,20),bathWhite);pedestal.position.set(toiletX,0.56,-(bowlY+0.08));pedestal.castShadow=!ui.mobile;pedestal.receiveShadow=!ui.mobile;scene.add(pedestal);
    roomSphere(toiletX,1.04,bowlY,0.48,0.49,0.64,bathWhite);roomSphere(toiletX,1.49,bowlY-0.01,0.33,0.035,0.43,bathCan);
    var seat=new THREE.Mesh(bathTorus,bathWhite);seat.position.set(toiletX,1.56,-bowlY);seat.rotation.x=Math.PI/2;seat.scale.set(0.39,0.53,0.06);seat.castShadow=!ui.mobile;scene.add(seat);
    S(toiletX-0.7,toiletY-1.05,toiletX+0.7,toiletY+0.88,2.5);
    // Wall-mounted sink, chrome faucet, exposed drain pipe and a framed mirror.
    var sinkWall=index===1?x1-0.165:x0+0.165,sinkX=sinkWall+side*0.82,sinkY=15.6;
    roomBox(sinkX,2.73,sinkY,1.62,0.16,0.82,bathWhite);roomSphere(sinkX,2.76,sinkY-0.02,0.59,0.13,0.34,bathCan);roomSphere(sinkX,2.85,sinkY-0.02,0.49,0.045,0.28,bathWhite);
    roomBox(sinkWall+side*0.08,2.78,sinkY,0.12,0.18,0.82,bathWhite);
    rodPlan(sinkX, sinkY+0.12,2.9,sinkX, sinkY+0.12,3.26,0.055,bathChrome);rodPlan(sinkX, sinkY+0.12,3.26,sinkX-side*0.22,sinkY+0.12,3.26,0.045,bathChrome);
    rodPlan(sinkX, sinkY-0.02,2.69,sinkX, sinkY-0.02,2.04,0.045,bathChrome);rodPlan(sinkX, sinkY-0.02,2.04,sinkWall+side*0.12,sinkY-0.02,2.04,0.045,bathChrome);
    var mirrorX=sinkWall+side*0.07;roomBox(mirrorX,4.48,sinkY,0.075,1.94,1.68,bathChrome);roomBox(mirrorX+side*0.045,4.48,sinkY,0.025,1.78,1.52,bathMirror);
    restroomSign(mirrorX+side*0.07,5.57,sinkY,side*Math.PI/2,1.0,0.32,'wash');
    // Stainless grab rails and toilet-paper holder sit within reach of the seat.
    rodPlan(toiletX-1.48,y1-0.24,2.82,toiletX+1.35,y1-0.24,2.82,0.055,bathChrome);
    rodPlan(sinkWall+side*0.23,17.75,2.82,sinkWall+side*0.23,19.92,2.82,0.055,bathChrome);
    rodPlan(sinkWall+side*0.23,18.35,2.74,sinkWall+side*0.23,18.35,4.28,0.055,bathChrome);
    [toiletX-1.38,toiletX+1.25].forEach(function(x){roomBox(x,2.82,y1-0.24,0.12,0.22,0.12,bathChrome)});
    [17.85,19.82].forEach(function(y){roomBox(sinkWall+side*0.23,2.82,y,0.22,0.12,0.12,bathChrome)});
    roomBox(sinkWall+side*0.18,2.1,18.1,0.12,0.52,0.46,bathChrome);var tissue=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.19,0.36,20),bathPaper);tissue.position.set(sinkWall+side*0.39,2.1,-18.1);tissue.rotation.z=Math.PI/2;tissue.castShadow=!ui.mobile;scene.add(tissue);
    S(Math.min(sinkWall,sinkX)-0.74,sinkY-0.44,Math.max(sinkWall,sinkX)+0.10,sinkY+0.44,3.1);
    // Small corner supply shelves, cleaner bottles, paper goods and a lined waste bin.
    var shelfX=index===1?x0+1.10:x1-1.10,shelfY=y1-0.62;
    roomBox(shelfX,1.05,shelfY,0.78,1.96,0.58,bathWood);roomBox(shelfX,1.55,shelfY-0.02,0.90,0.07,0.64,bathShelf);roomBox(shelfX,0.72,shelfY-0.02,0.90,0.07,0.64,bathShelf);
    roomBox(shelfX-0.39,1.10,shelfY-0.01,0.06,1.05,0.62,bathShelf);roomBox(shelfX+0.39,1.10,shelfY-0.01,0.06,1.05,0.62,bathShelf);
    roomBox(shelfX-0.17,1.94,shelfY,0.32,0.47,0.34,bathBlue);roomBox(shelfX+0.19,1.90,shelfY,0.28,0.42,0.30,bathGreen);roomBox(shelfX-0.05,2.16,shelfY,0.68,0.08,0.46,bathShelf);
    roomBox(shelfX-0.18,0.44,shelfY-0.01,0.32,0.38,0.3,bathPaper);roomBox(shelfX+0.19,0.46,shelfY-0.01,0.30,0.42,0.30,bathYellow);
    S(shelfX-0.47,shelfY-0.34,shelfX+0.47,shelfY+0.34,2.3);
    // Leaning mop and broom handles, with a small wringer bucket at the supply corner.
    var mopX=shelfX+side*0.24,mopY=shelfY-0.48;
    rodPlan(mopX,mopY,0.42,mopX+side*0.18,mopY+0.12,5.05,0.035,bathYellow);
    rodPlan(mopX-side*0.12,mopY-0.15,0.38,mopX+side*0.08,mopY-0.03,4.82,0.035,bathDark);
    roomBox(mopX,0.18,mopY,0.48,0.16,0.22,bathGray);roomBox(mopX-side*0.12,0.16,mopY-0.15,0.46,0.14,0.22,bathDark);
    var bucketX=shelfX-side*0.56,bucketY=shelfY-0.88,bucket=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.39,0.62,18),bathBlue);bucket.position.set(bucketX,0.32,-bucketY);bucket.castShadow=!ui.mobile;bucket.receiveShadow=!ui.mobile;scene.add(bucket);
    roomBox(bucketX,0.68,bucketY,0.56,0.14,0.48,bathDark);S(bucketX-0.42,bucketY-0.35,bucketX+0.42,bucketY+0.35,0.95);
    var binX=index===1?sinkX-0.15:sinkX+0.15,binY=14.55;var bin=new THREE.Mesh(new THREE.CylinderGeometry(0.31,0.38,0.92,18),bathDark);bin.position.set(binX,0.48,-binY);bin.castShadow=!ui.mobile;scene.add(bin);
    var lid=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.09,18),bathGray);lid.position.set(binX,0.95,-binY);scene.add(lid);S(binX-0.4,binY-0.4,binX+0.4,binY+0.4,1.0);
    restroomSign(toiletX-1.7,4.25,y1-0.07,0,0.96,0.58,'flush');
    // A round floor drain marks the wet-cleaning area.
    var drain=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.035,24),bathChrome);drain.position.set(cx-1.6,0.055,-(cy-0.25));scene.add(drain);roomBox(cx-1.6,0.078,cy-0.25,0.27,0.016,0.27,bathGray);
    for(var gi=-2;gi<=2;gi++){roomBox(cx-1.6+gi*0.045,0.09,cy-0.25,0.012,0.012,0.24,bathDark);roomBox(cx-1.6,0.09,cy-0.25+gi*0.045,0.24,0.012,0.012,bathDark)}
  }
  // Both measured rooms share the accessible single-user layout in the supplied photos.
  restroom(rr1,1);restroom(rr2,2);
  // break room (x -21.9..-11.1, y 0..8.3, door N at x -14.3..-11.5)
  rb(-18.6,3.0,-15.4,5.6,2.4,2.5,0xd7ccc8);rb(-17.1,4.1,-16.9,4.5,0,2.4,0x424242);S(-18.6,3.0,-15.4,5.6,2.5);
  [[-19.3,4.3],[-14.7,4.3],[-17,2.3],[-17,6.3]].forEach(function(c){rb(c[0]-0.4,c[1]-0.4,c[0]+0.4,c[1]+0.4,1.4,1.5,0x37474f);rb(c[0]-0.4,c[1]-0.4,c[0]+0.4,c[1]+0.4,0,1.4,0x263238)});
  rb(-21.85,6.3,-19.6,8.25,0,6.0,0xeceff1);rb(-19.62,6.4,-19.6,8.1,3.2,3.25,0x9e9e9e);S(-21.85,6.3,-19.6,8.25,6);// fridge
  rb(-21.85,0.3,-19.9,4.6,0,3.0,0x8d6e63);rb(-21.85,0.3,-19.9,4.6,3.0,3.15,0xe0e0e0);rb(-21.6,1.0,-20.2,2.6,3.15,4.1,0x212121);S(-21.85,0.3,-19.9,4.6,4.1);// counter + microwave
  for(var i=0;i<4;i++)rb(-19.4+i*1.35,0.05,-18.15+i*1.35,1.4,0,6.0,i%2?0x546e7a:0x607d8b);S(-19.4,0.05,-14.0,1.4,6);// lockers
  rb(-15.5,8.2,-13.9,8.25,3.6,5.8,0xa1887f);rb(-15.3,8.15,-14.1,8.2,3.9,5.5,0xfafafa);// notice board
  // office (x -11.1..0, y 0..8.3, door W at y 1.2..4.3)
  rb(-3.0,4.0,-0.35,8.2,2.4,2.55,0x6d4c41);rb(-2.9,4.1,-0.45,8.1,0,2.4,0x5d4037);S(-3.0,4.0,-0.35,8.2,2.55);// desk
  rb(-1.0,5.0,-0.6,7.4,2.55,4.2,0x212121);rb(-1.05,5.1,-1.0,7.3,2.7,4.1,0x1e88e5);// CCTV monitor
  rb(-2.0,4.5,-1.4,5.1,2.55,3.4,0x212121);// PC monitor
  rb(-5.0,5.4,-3.8,6.6,0,2.0,0x263238);rb(-5.0,5.4,-3.8,6.6,2.0,3.4,0x37474f);// chair
  rb(-2.2,0.35,-0.35,2.3,0,3.0,0x424242);rb(-2.25,1.0,-2.2,1.7,1.8,2.3,0xb0bec5);S(-2.2,0.35,-0.35,2.3,3.4);// safe
  rb(-10.9,6.6,-9.4,8.2,0,4.4,0x78909c);S(-10.9,6.6,-9.4,8.2,4.4);// file cabinet
  rb(-6,8.2,-3,8.25,4.5,6.5,0xeceff1);// whiteboard
  // stockroom (x -21.9..-0.33, y 20.3..68.5; staff door on x=0 at y 60..66.2)
  function rack(x0,y0,x1,y1,department,accent){
    var blue=0x496779,beam=0xc7772a,deck=0x727b7d,depth=y1-y0;
    // Selective pallet rack: four uprights, paired orange beams and open wire decks.
    [[x0,y0],[x1-0.12,y0],[x0,y1-0.12],[x1-0.12,y1-0.12]].forEach(function(p){rb(p[0],p[1],p[0]+0.12,p[1]+0.12,0,10,blue)});
    [0.4,3.35,6.3,9.25].forEach(function(z,k){
      rb(x0+0.12,y0+0.05,x1-0.12,y0+0.25,z,z+0.14,beam);rb(x0+0.12,y1-0.25,x1-0.12,y1-0.05,z,z+0.14,beam);
      // Six narrow galvanized deck rails replace the old solid, full-depth slab.
      for(var d=0;d<6;d++){var yy=y0+0.33+d*(depth-0.74)/5;rb(x0+0.16,yy,x1-0.16,yy+0.045,z+0.14,z+0.19,deck)}
      // Cases are packed as individual cartons in two pallet rows. Their widths,
      // depths, heights and gaps vary; none spans the entire rack like a shelf slab.
      for(var row=0;row<2;row++){var xx=x0+0.24,yy=y0+0.36+row*2.68,j=0;while(xx<x1-0.32){var cw=0.78+((j*7+k*3+row)%5)*0.17,cd=0.92+((j*3+k+row*2)%4)*0.16,ch=0.82+((j*5+k*2+row)%4)*0.20;
          if(xx+cw>x1-0.16)cw=x1-0.16-xx;
          if(cw>0.5&&yy+cd<y1-0.16&&z+0.20+ch<z+2.88&&((j+k+row)%9!==6)){
            var kraft=[0xb18b61,0xc09b6d,0xa87f55,0xc4a477][(j+k+row)%4];carton(xx,yy,xx+cw,yy+cd,z+0.20,z+0.20+ch,kraft,department);
            // A small printed department label on the west-facing carton end.
            rb(xx+0.012,yy+0.12,xx+0.038,yy+0.52,z+0.37,z+0.63,0xe5dfd2);rb(xx+0.01,yy+0.12,xx+0.041,yy+0.52,z+0.37,z+0.42,accent);
            for(var bc=0;bc<4;bc++)rb(xx+0.014,yy+0.25+bc*0.052,xx+0.036,yy+0.27+bc*0.052,z+0.45,z+0.59,0x363a39)
          }xx+=cw+0.16;j++}}
    });
    // Perforated-style upright holes, diagonal safety straps and a restrained floor anchor.
    for(var uz=0.45;uz<9.2;uz+=0.34)[x0+0.025,x1-0.06].forEach(function(xx){rb(xx,y0+0.045,xx+0.035,y0+0.085,uz,uz+0.055,0xb7c0c0)});
    [x0+0.03,x1-0.07].forEach(function(xx){rb(xx,y0+0.03,xx+0.035,y1-0.03,0.8,0.86,blue);rb(xx,y0+0.03,xx+0.035,y1-0.03,9.55,9.61,blue)});
    sign(['BACKSTOCK',department],(x0+x1)/2,y0-0.20,10.45,0,Math.min(4.8,x1-x0-0.3),0.72,'#263b4b','#f4e6c1',true);S(x0,y0,x1,y1)
  }
  // Unverified permanent rack guesses are omitted; the existing rolltainers below are the movable stock staging.
  // Yellow receiving/staging boundaries are flush with the slab and do not obstruct freight routes.
  var receiveMid=(RECEIVING_BAY.y0+RECEIVING_BAY.y1)/2,receiveLo=receiveMid-3.45,receiveHi=receiveMid+3.45;[[-20.85,receiveLo,-17.1,receiveLo+0.13],[-20.85,receiveHi-0.13,-17.1,receiveHi],[-20.85,receiveLo,-20.72,receiveHi],[-17.23,receiveLo,-17.1,receiveHi]].forEach(function(a){rb(a[0],a[1],a[2],a[3],0.012,0.035,0xc49a2f)});
  // Receiving identification is on the dock header in freight3d.js; avoid a second floating board here.
  // Muted washable wall-protection panels and a steel top rail temper bright plaster in this work area.
  [[-21.80,20.7,-21.62,59.5],[-21.80,67.1,-21.62,68.3],[-0.51,20.7,-0.34,59.8],[-0.51,66.35,-0.34,68.3],[-21.5,20.66,-0.45,20.80],[-21.5,68.31,-0.45,68.45]].forEach(function(a){rb(a[0],a[1],a[2],a[3],0.25,4.15,0xb5b7b2);rb(a[0],a[1],a[2],a[3],4.15,4.23,0x6d7675)});
  // Safety equipment and utility service panel stay against the west wall, clear of the aisle.
  rb(-21.58,30.0,-21.39,31.9,3.4,6.7,0x535e61);rb(-21.36,30.25,-21.31,31.65,3.55,6.45,0xb2b9b8);rb(-21.29,30.4,-21.26,30.62,5.65,5.88,0xc84735);sign(['ELECTRICAL','SERVICE'], -21.28,30.95,7.0,Math.PI/2,1.35,0.52,'#293235','#f0d26a',true);
  var extinguisher=new THREE.Mesh(new THREE.CylinderGeometry(0.20,0.22,1.65,12),new THREE.MeshStandardMaterial({color:0xb7342c,roughness:0.62,metalness:0.12}));extinguisher.position.set(-21.35,1.2,-34);extinguisher.castShadow=!ui.mobile;scene.add(extinguisher);rb(-21.52,32.9,-21.4,33.15,1.75,2.15,0x42494a);sign(['FIRE','EXTINGUISHER'],-21.28,34,4.4,Math.PI/2,1.4,0.58,'#a52b25','#fff5df',true);
  // Illustrative freight cages: metal frames, castors, mixed cartons and a retaining net.
  function cage(x,y,loaded){var m=0x7d898c,n=0x252a2b;
    rb(x,y,x+2.2,y+3,0.3,0.43,m);
    [x,x+2.15].forEach(function(xx){[y,y+2.95].forEach(function(yy){rb(xx,yy,xx+0.05,yy+0.05,0.4,6,m);rb(xx-0.08,yy-0.08,xx+0.13,yy+0.13,0.04,0.3,0x252525)})});
    [0.8,2,3.2,4.4,5.9].forEach(function(z){[x,x+2.16].forEach(function(xx){rb(xx,y,xx+0.04,y+3,z,z+0.04,m)});rb(x,y+2.96,x+2.2,y+3,z,z+0.04,m)});
    for(var j=1;j<5;j++){var yy=y+j*0.6;[x,x+2.16].forEach(function(xx){rb(xx,yy,xx+0.04,yy+0.035,0.4,5.9,m)})}
    if(loaded){for(var k=0;k<5;k++){var z=0.49+k*1.03;for(var q=0;q<4;q++){var xx=x+0.08+(q%2)*1.04,yy=y+0.12+Math.floor(q/2)*1.42;carton(xx,yy,xx+0.91,yy+1.22,z,z+0.76+(q%2)*0.08,[0xb18b61,0xc09b6d,0xa87f55,0xc4a477][(k+q)%4],'MIXED FREIGHT')}}
      for(var i=0;i<5;i++){var nx=x+i*0.53;rb(nx,y-0.02,nx+0.035,y+0.02,0.55,5.5,n)}for(var h=0;h<7;h++){var zz=0.7+h*0.7;rb(x,y-0.02,x+2.2,y+0.02,zz,zz+0.035,n)}
      // Sliding gate latch and a small destination card are shared instanced details.
      rb(x+2.12,y-0.05,x+2.18,y+0.05,1.25,2.35,0x4b5354);rb(x+0.18,y-0.07,x+0.72,y-0.015,4.55,4.93,0xd9d5c9);rb(x+0.20,y-0.075,x+0.68,y-0.02,4.74,4.82,0x52758a)}
    [[0.24,0.25],[1.92,0.25],[0.24,2.74],[1.92,2.74]].forEach(function(p){CAGE_WHEELS.push([x+p[0],y+p[1]])});
    S(x,y,x+2.2,y+3,6)}
  cage(-20.8,27,true);cage(-17.9,32,true);cage(-9.5,37,true);cage(-20.8,47,true);cage(-17.9,47,false);
  rb(-10,65.6,-5.5,68.4,0,7.5,0x616161);rb(-9.9,65.5,-5.6,65.6,3,5.5,0xffca28);S(-10,65.6,-5.5,68.4,7.5);// baler
  rb(-21.85,58.6,-21.75,59.6,4.2,5.2,0x37474f)
  // Four real point-light sources illuminate the stockroom under eight visible
  // low-profile LED panels; these are local to the backroom, not decorative glow.
  ;(function(){var panelMat=new THREE.MeshStandardMaterial({color:0xfff3dd,emissive:0xffe6bd,emissiveIntensity:0.38,roughness:0.68}),panels=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),panelMat,8),o=new THREE.Object3D(),placements=[[-17.1,27],[-7.0,27],[-17.1,40],[-7.0,40],[-17.1,53],[-7.0,53],[-17.1,64],[-7.0,64]];
    placements.forEach(function(p,i){o.position.set(p[0],12.35,-p[1]);o.scale.set(2.15,0.075,4.15);o.updateMatrix();panels.setMatrixAt(i,o.matrix)});panels.frustumCulled=false;scene.add(panels);
    // Four warm broad-area approximations cover pairs of visible 4000K panels;
    // narrower falloff keeps the wall corners from washing out.
    [[-12.0,29],[-12.0,42],[-12.0,55],[-12.0,64]].forEach(function(p){var l=new THREE.PointLight(0xfff0d9,2.35,20,2);l.position.set(p[0],11.7,-p[1]);l.userData.stockroomFixture=true;l.userData.coveredPanels=2;scene.add(l)});})();
  ;(function(){var ks=Object.keys(RB),n=0;ks.forEach(function(c){n+=RB[c].length});if(n){var backroomMat=registerSharedPbr(new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.87,metalness:0.07,envMapIntensity:ui.mobile?0:0.12})),geo=boxGeo.clone(),im=new THREE.InstancedMesh(geo,backroomMat,n),q=0,col=new THREE.Color();ks.forEach(function(c){col.setHex(+c);RB[c].forEach(function(m){im.setMatrixAt(q,m);im.setColorAt(q,col);q++})});im.castShadow=!ui.mobile;im.receiveShadow=!ui.mobile;im.userData.stockroom=true;im.geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(-11,5.2,-34.5),40);im.frustumCulled=!ui.mobile;scene.add(im)}
    // Four reusable department case skins make backstock legible without a mesh per carton.
    if(RC.length){var cartonDepartments=[['GROCERY · SNACKS','#496d43'],['HBA · HOUSEHOLD','#386c86'],['PAPER · PET','#806643'],['MIXED FREIGHT','#a66e2e']],col=new THREE.Color();cartonDepartments.forEach(function(def){var items=RC.filter(function(item){return item.department===def[0]});if(!items.length)return;var c=document.createElement('canvas');c.width=c.height=512;var g=c.getContext('2d');g.fillStyle='#e1c99b';g.fillRect(0,0,512,512);g.fillStyle='#c8a675';g.fillRect(0,0,512,18);g.fillRect(0,494,512,18);g.fillStyle='rgba(74,50,29,.07)';for(var seam=0;seam<512;seam+=64)g.fillRect(seam,0,1,512);g.fillStyle='#eee3ce';g.fillRect(28,40,456,150);g.fillStyle=def[1];g.fillRect(38,50,436,130);g.fillStyle='#f6eedf';g.textAlign='left';g.font='bold 33px Arial';g.fillText('LCD · STORE 23073',58,98);g.font='bold 20px Arial';g.fillText('BACKSTOCK  /  '+def[0],58,139);g.fillStyle='#2d302e';g.font='bold 18px Arial';g.fillText('AISLE CASE  ·  HANDLE WITH CARE',32,236);g.fillRect(32,266,448,4);for(var b=0;b<48;b++){var w=b%5===0?5:2;g.fillRect(34+b*8.8,302,w,112)}g.fillStyle='#292d2b';g.font='bold 18px Arial';g.fillText('STORE 23073     DEPT CASE',32,454);var tex=tuneTexture(new THREE.CanvasTexture(c));tex.encoding=THREE.sRGBEncoding;var cm=registerSharedPbr(new THREE.MeshStandardMaterial({map:tex,roughness:0.91,metalness:0,envMapIntensity:ui.mobile?0:0.08})),cg=boxGeo.clone(),ci=new THREE.InstancedMesh(cg,cm,items.length);items.forEach(function(item,i){ci.setMatrixAt(i,item.m);col.setHex(item.c);ci.setColorAt(i,col)});ci.castShadow=!ui.mobile;ci.receiveShadow=!ui.mobile;ci.userData.stockroomCartons=items.length;ci.userData.stockroomDepartment=def[0];ci.frustumCulled=true;ci.geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(-12,4.2,-36),23);scene.add(ci)})}
    // Twenty low-poly casters make all five rolltainers read as wheeled equipment.
    if(CAGE_WHEELS.length){var wg=new THREE.CylinderGeometry(0.16,0.16,0.12,12),wm=new THREE.MeshStandardMaterial({color:0x242729,roughness:0.88,metalness:0.06}),wi=new THREE.InstancedMesh(wg,wm,CAGE_WHEELS.length),wp=new THREE.Object3D();CAGE_WHEELS.forEach(function(p,i){wp.position.set(p[0],0.17,-p[1]);wp.rotation.z=Math.PI/2;wp.updateMatrix();wi.setMatrixAt(i,wp.matrix)});wi.castShadow=!ui.mobile;wi.receiveShadow=!ui.mobile;wi.frustumCulled=true;wi.geometry.boundingSphere=new THREE.Sphere(new THREE.Vector3(-12,0.17,-38),22);wi.userData.stockroomRolltainerWheels=CAGE_WHEELS.length;scene.add(wi)}})()}// time clock
