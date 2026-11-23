/* ---------- automatic sliding entrance + exit doors (vestibule outer and inner openings) ---------- */
var SDOORS=[];
function buildSlidingDoors(){var w=V.door_x1-V.door_x0,half=w/2,mid=(V.door_x0+V.door_x1)/2,F=0x3d3127;
  GLASSM=GLASSM||registerSharedPbr(new THREE.MeshPhysicalMaterial({color:0xc8dbe5,transparent:true,opacity:0.29,roughness:0.20,metalness:0,clearcoat:0.12,clearcoatRoughness:0.18,envMapIntensity:ui.mobile?0:0.42,depthWrite:false}));
  [[V.y0,V.y0+0.28,'ENTRANCE'],[V.y1,V.y1-0.28,'EXIT']].forEach(function(d,di){var y=d[1],sol={x0:V.door_x0,y0:y-0.12,x1:V.door_x1,y1:y+0.12,tag:'sdoor',height:7.2};SOLIDS.push(sol);
    var panels=[-1,1].map(function(s){var g=new THREE.Group(),pw=half+0.08;
      function bx(x0,x1,z0,z1,m){var o=new THREE.Mesh(boxGeo,m||mat(F));o.scale.set(x1-x0,z1-z0,0.12);o.position.set((x0+x1)/2,(z0+z1)/2,0);g.add(o)}
      bx(-pw/2,-pw/2+0.16,0,7.2);bx(pw/2-0.16,pw/2,0,7.2);bx(-pw/2,pw/2,0,0.35);bx(-pw/2,pw/2,6.95,7.2);
      var gl=new THREE.Mesh(boxGeo,GLASSM);gl.scale.set(pw-0.32,6.6,0.04);gl.position.set(0,3.65,0);gl.renderOrder=2;g.add(gl);
      bx(-pw/2+0.2,pw/2-0.2,3.1,3.18,mat(0xc0c4c8));
      var cx=mid+s*(pw/2-0.04);g.position.set(cx,0,-y);scene.add(g);return {g:g,cx:cx,s:s,pw:pw}});
    // track / header with sensor box + decal
    box(V.door_x0-half-0.3,y-0.2,V.door_x1+half+0.3,y+0.2,7.2,7.75,F);box(mid-0.5,y-0.32,mid+0.5,y-0.2,7.3,7.6,0x1c1c1c);box(mid-0.5,y+0.2,mid+0.5,y+0.32,7.3,7.6,0x1c1c1c);
    // Compact labels are fixed to the automatic-door header, not suspended in the glass opening.
    sign([d[2]],mid,d[0]<0?y-0.22:y+0.22,7.47,d[0]<0?0:Math.PI,2.0,0.34,'#f0eee7','#273238');
    SDOORS.push({y:y,mid:mid,panels:panels,sol:sol,o:0,hold:0,soundTarget:0,label:d[2]})})}
function doorsUpdate(dt){SDOORS.forEach(function(D){var near=false,who=[[ui.pos[0],ui.pos[1]]];(typeof CUST!=='undefined'?CUST:[]).forEach(function(c){who.push([c.x,c.y])});
    who.forEach(function(p){if(Math.abs(p[0]-D.mid)<4.5&&Math.abs(p[1]-D.y)<6)near=true});
    if(near)D.hold=0.9;else D.hold=Math.max(0,D.hold-dt);var t=D.hold>0?1:0;if(t!==D.soundTarget){D.soundTarget=t;if(typeof audioDoor==='function')audioDoor(!!t)}
    D.o+=(t-D.o)*(1-Math.exp(-dt*(t?6:3.5)));if(Math.abs(t-D.o)<0.002)D.o=t;
    var e=D.o*D.o*(3-2*D.o);D.panels.forEach(function(P){P.g.position.x=P.cx+P.s*e*(P.pw-0.1)});
    D.sol.off=D.o>0.55});if(typeof receivingDoorUpdate==='function')receivingDoorUpdate(dt)}
