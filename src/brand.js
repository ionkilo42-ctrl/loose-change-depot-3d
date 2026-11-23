/* Loose Change Depot brand assets: exact PNG/GIF artwork supplied by the owner. */
var STORE_BRAND={
  name:'LOOSE CHANGE DEPOT',
  title:'Loose Change Depot',
  storeBrand:'Depot Choice',
  tagline:'Every cent counts',
  colors:{primary:'#FDDE07',text:'#000000',outline:'#000000',accent:'#FDDE07'},
  lockupAspect:501/275,
  assets:{
    master:'/assets/brand/loose_change_depot_static_lockup.png',
    lockup:'/assets/brand/lockup_original_crop.png',
    monogram:'/assets/brand/monogram_from_original_gif.png',
    intro:'/assets/brand/loose_change_depot_brand_intro.gif',
    icon16:'/app/icons/icon-lc-v3-16.png',icon32:'/app/icons/icon-lc-v3-32.png',icon48:'/app/icons/icon-lc-v3-48.png',
    icon180:'/app/icons/apple-touch-icon-lc-v3.png',icon192:'/app/icons/icon-lc-v3-192.png',icon512:'/app/icons/icon-lc-v3-512.png'
  }
};

/* Exact lockup pixels for the POS canvas. Never redraw brand lettering or geometry. */
var BRAND_LOCKUP_IMAGE=new Image();BRAND_LOCKUP_IMAGE.onload=function(){if(typeof REGS!=='undefined')Object.keys(REGS).forEach(function(n){if(REGS[n])drawPOS(+n,null)})};BRAND_LOCKUP_IMAGE.src=STORE_BRAND.assets.lockup;
function drawBrandLockupCanvas(g,x,y,maxW,maxH){if(!BRAND_LOCKUP_IMAGE.complete||!BRAND_LOCKUP_IMAGE.naturalWidth)return false;
  var ratio=BRAND_LOCKUP_IMAGE.naturalWidth/BRAND_LOCKUP_IMAGE.naturalHeight,w=maxW,h=maxH;
  if(w/h>ratio)w=h*ratio;else h=w/ratio;
  g.drawImage(BRAND_LOCKUP_IMAGE,x+(maxW-w)/2,y+(maxH-h)/2,w,h);return true}

/* One cached, color-correct Three.js texture. Geometry always letterboxes to the source PNG ratio. */
var BRAND_TEXTURE=null;
function brandMark(x,y,z,ry,w,h,parent){var t=BRAND_TEXTURE;
  if(!t){t=window.tuneTexture(new THREE.TextureLoader().load(STORE_BRAND.assets.lockup));t.encoding=THREE.sRGBEncoding;BRAND_TEXTURE=t}
  var ratio=STORE_BRAND.lockupAspect;if(w/h>ratio)w=h*ratio;else h=w/ratio;
  var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,z,-y);m.rotation.y=ry;parent.add(m);return m}
