/* ===== STORE DATA MODEL (DG sim) — plain ES5, no DOM. Works in browser (window.StoreModel) and node (module.exports). =====
   Every default below is ADJUSTABLE. Tags: [SOURCED] public planning docs / filings, [GUESS] sensible default to be corrected. */
(function(root){
'use strict';
function clone(o){return JSON.parse(JSON.stringify(o))}
function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n}

/* ---------- STORE_LAYOUT: adjustable default config. Drop the real store's details in here later. ---------- */
var STORE_LAYOUT={
  _note:'Default scaffold for a generic small-box dollar store. Units feet. Generic only: no real address/location data.',
  building:{width:76,length:140,eave:14,src:'SOURCED: 76x140 prototype on several public site plans; 14 ft min eave'},
  salesFloor:{width:74,depth:113,src:'SOURCED: ~74 x 112.83 ft sales area on a public prototype plan'},
  backStrip:{depth:27,src:'DERIVED: 140-113',rooms:[
    {id:'stockroom',name:'Stockroom / receiving',x:0,w:44,src:'SOURCED area ~1,177-1,359 sf; position GUESS'},
    {id:'restrooms',name:'Restrooms + hall',x:44,w:8,src:'SOURCED ~205 sf total; position GUESS'},
    {id:'office',name:'Office + break room',x:52,w:8,src:'SOURCED ~205 sf total; position GUESS'},
    {id:'misc',name:'Mech / janitor',x:60,w:16,src:'SOURCED ~540 sf misc; use GUESS'}]},
  receivingDoor:{wall:'back',x:6,src:'GUESS (store-specific)'},
  entrance:{corner:'front-right',vestibule:true,src:'vestibule SOURCED; corner GUESS'},
  checkout:{shape:'U',registers:2,x:52,y:4,w:18,d:14,impulse:['candy','gum','drinks'],src:'GUESS'},
  format:'traditionalPlus', /* key into FORMATS; drives cooler door count */
  coolers:{wall:'left',doors:null,doorWidthIn:28,shelvesPerDoor:5,src:'doors from FORMATS (SOURCED); 26-30in door width vendor SOURCED; wall GUESS'},
  gondola:{sectionWidthIn:48,sectionWidth:4,aisleHeightIn:72,wallHeightIn:84,baseIn:8,depthIn:[16,22],shelves:5,
    src:'48in sections, 72/84in uprights, 8in base: vendor catalog SOURCED (DG use unverified); ~5 shelves ANECDOTAL'},
  /* top to bottom. Label = section letter + shelf number, e.g. B5 (ANECDOTAL). Numbering top=5 is a GUESS (direction unknown). */
  shelfLevels:[
    {lvl:'SKY',kind:'sky',note:'sky shelf: partial-case leftovers only, no full cases, no heavy items (ANECDOTAL)'},
    {lvl:'5',kind:'face',note:'top: light items'},{lvl:'4',kind:'face'},{lvl:'3',kind:'face',note:'eye level: best sellers'},
    {lvl:'2',kind:'face'},{lvl:'1',kind:'face',note:'base deck: bulk/heavy'}],
  /* aisles run front-to-back. sections per side = floor of usable aisle length / section width */
  aisleLength:64, aisleStartY:26,
  aisles:[ /* 10 aisles [GUESS 8-12]. Categories match the game's catalog */
    {id:'A01',cats:['drink']},{id:'A02',cats:['snack']},{id:'A03',cats:['food']},{id:'A04',cats:['food','produce']},
    {id:'A05',cats:['house']},{id:'A06',cats:['house','auto','tech']},{id:'A07',cats:['health','beauty']},
    {id:'A08',cats:['pet','apparel']},{id:'A09',cats:['toys','party','school']},{id:'A10',cats:['season']}],
  coolerCats:['dairy','frozen'],
  registerCats:['age'] /* behind-counter / locked */
};

/* ---------- RULES (all configurable) ---------- */
var FORMATS={ /* selling sf + cooler doors */
  small:{sf:5800,doors:16,src:'<6,000 sf SOURCED; doors GUESS'},
  traditional:{sf:7300,doors:22,src:'SOURCED (earnings call via trade press)'},
  traditionalPlus:{sf:7300,doors:36,src:'SOURCED'},
  dgPlus:{sf:9000,doors:34,src:'SOURCED'},
  base8500:{sf:8500,doors:36,src:'sf SOURCED; doors GUESS'},
  large:{sf:9500,doors:50,src:'SOURCED (~50)'}};
var RECEIVING_FLOW=[ /* SOURCED/ANECDOTAL steps; order partly GUESS */
  {n:1,step:'Truck arrives (dry weekly; fresh 1-2x/week)'},{n:2,step:'Unload rolltainers/u-boats/totes at receiving door'},
  {n:3,step:'Count and check against manifest; log RT count on whiteboard'},{n:4,step:'Stage by department (never in exit routes)'},
  {n:5,step:'Work totes up front (cashiers)'},{n:6,step:'Throw freight by aisle: face, rotate, partials to sky shelf, full cases to backroom O/S'},
  {n:7,step:'Work O/S and sky shelves before next truck'},{n:8,step:'Scan O/S and out-of-stocks'},{n:9,step:'Bale cardboard, return empty RTs (repair tag if broken)'}];
var SAFETY={exitRouteMinIn:28,sprinklerClearanceIn:18,panelClearIn:[30,36],noRtInEgress:true,stableStacks:true,
  src:'OSHA 29 CFR 1910.36/.176/.303/.159 + DOL Dollar General releases: SOURCED (regulation text not re-verified)'};
var RULES={
  truckDays:[2],            /* dry truck weekday (0=Sun). weekly ANECDOTAL; day GUESS */
  freshTruckDays:[2,5],     /* fresh/frozen separate truck, e.g. Tue/Fri ANECDOTAL */
  freshCats:['dairy','frozen','produce'],
  toteCats:['health','beauty','tech','age'], /* small items arrive in totes ANECDOTAL; mapping GUESS */
  toteCapacity:30,          /* GUESS */
  backroomRtLanes:20,       /* ~20 RTs (2 wide x 10 deep) ANECDOTAL */
  workRates:{rtMinOffRegister:60,rtMinOnRegister:120,toteMin:10,toteMinOnRegister:15}, /* ANECDOTAL */
  priceChangesPerDay:2,     /* GUESS */
  safetyEvents:true,
  orderLeadDays:2,          /* GUESS: order cutoff before truck */
  rolltainerCapacity:60,    /* units per RT in sim. GUESS (truck 400-600 pieces ANECDOTAL) */
  minDaysCover:3,maxDaysCover:10, /* min/max auto-order targets in days of sales. GUESS */
  markdownDaysBeforeExpiry:2, markdownPct:50, /* GUESS */
  rotation:'FEFO',          /* first-expired-first-out for dated goods, FIFO otherwise */
  frontFacing:true
};
/* category defaults: shelf life (days, null = non-perishable), case pack, vendor, tax class. GUESS unless noted. */
var CAT_DEFAULTS={
  food:{life:365,cs:12,vendor:'DC-Grocery',tax:'food-exempt'},produce:{life:6,cs:20,vendor:'Produce-DSD',tax:'food-exempt'},
  dairy:{life:12,cs:6,vendor:'Dairy-DSD',tax:'food-exempt'},frozen:{life:180,cs:8,vendor:'DC-Frozen',tax:'food-exempt'},
  drink:{life:270,cs:12,vendor:'Beverage-DSD',tax:'taxable'},snack:{life:120,cs:24,vendor:'Snack-DSD',tax:'taxable'},
  house:{life:null,cs:6,vendor:'DC-HBC',tax:'taxable'},health:{life:730,cs:6,vendor:'DC-HBC',tax:'taxable'},
  beauty:{life:null,cs:6,vendor:'DC-HBC',tax:'taxable'},toys:{life:null,cs:6,vendor:'DC-GM',tax:'taxable'},
  party:{life:null,cs:12,vendor:'DC-GM',tax:'taxable'},pet:{life:540,cs:4,vendor:'DC-Grocery',tax:'taxable'},
  auto:{life:null,cs:6,vendor:'DC-GM',tax:'taxable'},tech:{life:null,cs:4,vendor:'DC-GM',tax:'taxable'},
  apparel:{life:null,cs:6,vendor:'DC-GM',tax:'clothing-exempt'},school:{life:null,cs:12,vendor:'DC-GM',tax:'taxable'},
  age:{life:null,cs:10,vendor:'DC-Restricted',tax:'taxable'},season:{life:null,cs:12,vendor:'DC-Seasonal',tax:'taxable'}
};
var HEAVY=/water|dog food|litter|detergent|bleach|motor oil/i;
var DAIRY=/milk|egg|cheese|hot dog|butter/i, FROZEN=/frozen|ice cream|waffle|pizza/i;

/* ---------- build SKUs + locations ---------- */
function buildSkus(catalog){var out={};
  for(var i=0;i<catalog.length;i++){var c=catalog[i];var cat=c.cat;
    if(cat==='food'&&FROZEN.test(c.name))cat='frozen';else if(cat==='food'&&DAIRY.test(c.name))cat='dairy';
    var d=CAT_DEFAULTS[cat]||CAT_DEFAULTS.house;
    out[c.id]={id:c.id,name:c.name,category:cat,gameCat:c.cat,price:c.price,
      taxClass:c.tax?'taxable':(d.tax==='taxable'?'food-exempt':d.tax),ebt:!!c.ebt,
      barcode:c.bc||null,plu:c.plu||null,unitPack:1,casePack:d.cs,vendor:d.vendor,
      shelfLifeDays:d.life,dated:d.life!==null,ageRestricted:c.age||0,seasonal:c.hol||null,heavy:HEAVY.test(c.name),
      minQty:0,maxQty:0,src:'GUESS: pack/vendor/shelf-life by category'}}
  return out}

function buildLocations(layout,skus){var locs={},assign={};var L=layout,i,j,k;
  var nSec=Math.max(1,Math.floor(L.aisleLength*12/L.gondola.sectionWidthIn));var doors=L.coolers.doors||(FORMATS[L.format]||FORMATS.traditionalPlus).doors;
  var byCat={};for(var id in skus){var c=skus[id].category;(byCat[c]=byCat[c]||[]).push(+id)}
  function add(loc){locs[loc.id]=loc;return loc}
  /* aisles: list face positions in order, then deal SKUs of the aisle's categories round-robin */
  for(i=0;i<L.aisles.length;i++){var a=L.aisles[i];var pos=[];
    for(var s=0;s<2;s++)for(j=0;j<nSec;j++)for(k=0;k<L.shelfLevels.length;k++){var lv=L.shelfLevels[k];
      var lid=a.id+'-'+(s?'R':'L')+pad(j+1,2)+'-'+lv.lvl;var letter=String.fromCharCode(65+j);
      var loc=add({id:lid,zone:'sales',aisle:a.id,side:s?'R':'L',section:j+1,level:lv.lvl,kind:lv.kind,label:letter+(lv.kind==='sky'?'-SKY':lv.lvl),sku:null,facings:0,depth:0,capacity:0});
      if(lv.kind==='face')pos.push(loc)}
    var list=[];for(j=0;j<a.cats.length;j++)list=list.concat(byCat[a.cats[j]]||[]);
    placeSkus(list,pos,locs,assign)}
  /* cooler doors */
  var cpos=[];for(i=0;i<doors;i++)for(k=L.coolers.shelvesPerDoor;k>=1;k--)cpos.push(add({id:'CL-D'+pad(i+1,2)+'-'+k,zone:'cooler',aisle:'CL',side:'W',section:i+1,level:String(k),label:'D'+(i+1)+'-'+k,kind:'face',sku:null,facings:0,depth:0,capacity:0}));
  var cl=[];for(j=0;j<L.coolerCats.length;j++)cl=cl.concat(byCat[L.coolerCats[j]]||[]);placeSkus(cl,cpos,locs,assign);
  /* register / behind-counter */
  var rpos=[];for(i=0;i<8;i++)rpos.push(add({id:'REG-BK-'+pad(i+1,2),zone:'register',aisle:'REG',side:'B',section:i+1,level:'1',label:'REG'+(i+1),kind:'face',sku:null,facings:0,depth:0,capacity:0}));
  var rl=[];for(j=0;j<L.registerCats.length;j++)rl=rl.concat(byCat[L.registerCats[j]]||[]);placeSkus(rl,rpos,locs,assign);
  /* anything unplaced -> first empty face anywhere */
  for(var sid in skus)if(!assign[sid]){for(var lid2 in locs){var l2=locs[lid2];if(l2.kind==='face'&&!l2.sku){setPos(l2,+sid,skus[sid]);assign[sid]=[lid2];break}}}
  add({id:'STOCKROOM',zone:'back',kind:'stockroom',label:'Backroom O/S racks (full cases)',capacity:1e9});
  add({id:'DAMAGES',zone:'back',kind:'shrink',capacity:1e9});
  return {locs:locs,assign:assign}}
function setPos(loc,skuId,sku){loc.sku=skuId;loc.facings=sku&&sku.casePack>=12?3:2;loc.depth=sku&&/house|pet/.test(sku.category)?4:6;loc.capacity=loc.facings*loc.depth;
  if(loc.label&&loc.label.indexOf('F')<0)loc.tag=loc.label+' F'+loc.facings}
function placeSkus(list,pos,locs,assign){if(!list.length)return;var per=Math.max(1,Math.floor(pos.length/list.length));
  per=Math.min(per,2); /* each SKU gets up to 2 face positions; rest stay empty (other merch) */
  var p=0;for(var i=0;i<list.length&&p<pos.length;i++){var ids=[];for(var n=0;n<per&&p<pos.length;n++,p++){pos[p].sku=list[i];ids.push(pos[p].id)}assign[list[i]]=ids}
  /* top-stock: each sku gets the TOP level over its first face position */
  for(var sid in assign){var first=locs[assign[sid][0]];if(!first||first.zone!=='sales')continue;
    var tid=first.id.replace(/-[A-Z0-9]+$/,'-SKY');if(locs[tid]){locs[tid].shared=true;locs[tid].capacity=40;assign[sid].top=tid}}}

/* ---------- Store ---------- */
function Store(){this.state=null;this.skus=null;this.locs=null;this.layout=null}
Store.prototype.init=function(catalog,opts){opts=opts||{};this.layout=opts.layout||STORE_LAYOUT;this.rules=opts.rules||RULES;
  this.skus=buildSkus(catalog);var b=buildLocations(this.layout,this.skus);this.locs=b.locs;this.assign=b.assign;
  for(var id in this.locs){var l=this.locs[id];if(l.sku!=null&&l.kind==='face')setPos(l,l.sku,this.skus[l.sku]);
}
  this.state={v:1,day:opts.day||1,lots:{},seq:1,orders:[],trucks:[],rolltainers:[],log:[],
    ledger:{opening:0,received:0,sold:0,shrink:0,returned:0},priceLog:[],markdowns:{},hazards:[],cardboard:0};
  for(var s in this.skus){var k=this.skus[s];var d=this.dailyRate(+s);k.minQty=Math.ceil(d*this.rules.minDaysCover)+2;k.maxQty=Math.max(k.minQty+k.casePack,Math.ceil(d*this.rules.maxDaysCover)+k.casePack)}
  /* opening stock: fill shelves, half the top, one case in stockroom */
  for(s in this.skus){var sk=this.skus[s],ids=this.assign[s]||[];var q=0;
    for(var i=0;i<ids.length;i++)q+=this.locs[ids[i]].capacity;if(ids.top)q+=this.skyRoom(+s,ids.top)>0?Math.floor((sk.casePack-1)/2):0;q+=sk.casePack;
    this._addLot('STOCKROOM',+s,q,this._exp(sk,opts.day||1));this.state.ledger.opening+=q}
  this.putAway();this.state.log=[];return this};
Store.prototype.dailyRate=function(skuId){var p=this.skus[skuId].price;var r=p<150?4:p<400?2.5:1.2;if(this.skus[skuId].seasonal)r=1;if(this.skus[skuId].ageRestricted)r=1;return r};
Store.prototype._exp=function(sku,day,jitter){if(!sku.dated)return null;return day+Math.max(1,sku.shelfLifeDays-(jitter||0))};
Store.prototype._addLot=function(loc,sku,qty,exp,recv){if(qty<=0)return;var L=this.state.lots[loc]||(this.state.lots[loc]=[]);
  for(var i=0;i<L.length;i++)if(L[i].sku===sku&&L[i].exp===exp){L[i].qty+=qty;return}
  L.push({lot:this.state.seq++,sku:sku,qty:qty,exp:exp,recv:recv==null?this.state.day:recv})};
Store.prototype._sortLots=function(L){L.sort(function(a,b){var ea=a.exp==null?1e9:a.exp,eb=b.exp==null?1e9:b.exp;return ea-eb||a.recv-b.recv||a.lot-b.lot})};
/* take qty of sku from location, oldest/earliest-expiring first. returns array of taken lots */
Store.prototype._take=function(loc,sku,qty){var L=this.state.lots[loc]||[];this._sortLots(L);var got=[];
  for(var i=0;i<L.length&&qty>0;i++){if(L[i].sku!==sku||L[i].qty<=0)continue;var t=Math.min(qty,L[i].qty);L[i].qty-=t;qty-=t;got.push({sku:sku,qty:t,exp:L[i].exp,recv:L[i].recv})}
  this.state.lots[loc]=L.filter(function(x){return x.qty>0});return got};
/* sky shelf is shared by the SKUs of a section (cap ~40 units GUESS); each SKU may hold < 1 case there; heavy never */
Store.prototype.skyRoom=function(sku,loc){var k=this.skus[sku];if(k.heavy)return 0;return Math.max(0,Math.min(k.casePack-1-this.qtyAt(loc,sku),this.locs[loc].capacity-this.qtyAt(loc)))};
Store.prototype.qtyAt=function(loc,sku){var L=this.state.lots[loc]||[],n=0;for(var i=0;i<L.length;i++)if(sku==null||L[i].sku===sku)n+=L[i].qty;return n};
Store.prototype.onHand=function(sku){var o={shelf:0,top:0,stockroom:0,rolltainer:0,total:0};var ids=this.assign[sku]||[];
  for(var i=0;i<ids.length;i++)o.shelf+=this.qtyAt(ids[i],sku);if(ids.top)o.top=this.qtyAt(ids.top,sku);
  o.stockroom=this.qtyAt('STOCKROOM',sku);for(var r=0;r<this.state.rolltainers.length;r++)o.rolltainer+=this.qtyAt(this.state.rolltainers[r].id,sku);
  o.total=o.shelf+o.top+o.stockroom+o.rolltainer;return o};
Store.prototype.totalUnits=function(){var n=0;for(var l in this.state.lots)if(l!=='DAMAGES')n+=this.qtyAt(l);return n};
Store.prototype.price=function(sku){var k=this.skus[sku];var md=this.state.markdowns[sku];return md?Math.round(k.price*(100-md.pct)/100):k.price};

/* SELL: customer takes from face positions (FEFO). Returns {sold, short}. Never goes negative. */
Store.prototype.sell=function(sku,qty,opts){qty=qty||1;opts=opts||{};if(!this.skus[sku])return{sold:0,short:qty,err:'unknown sku'};
  var ids=this.assign[sku]||[],sold=0;var pool=ids.slice();if(opts.allowBack){if(ids.top)pool.push(ids.top);pool.push('STOCKROOM')}
  for(var i=0;i<pool.length&&sold<qty;i++){var g=this._take(pool[i],sku,qty-sold);for(var j=0;j<g.length;j++)sold+=g[j].qty}
  this.state.ledger.sold+=sold;if(sold)this._log('sell',sku,sold);return{sold:sold,short:qty-sold}};
Store.prototype.returnItem=function(sku,qty,resellable){qty=qty||1;this.state.ledger.returned+=qty;
  if(resellable)this._addLot('STOCKROOM',sku,qty,this._exp(this.skus[sku],this.state.day,5));else{this._addLot('DAMAGES',sku,qty,null);this.state.ledger.shrink+=qty}
  this._log('return',sku,qty)};
/* front-facing / fill: pull from TOP then STOCKROOM to fill face positions (rotate older stock forward) */
Store.prototype.fillShelf=function(sku){var ids=this.assign[sku]||[],moved=0;
  for(var i=0;i<ids.length;i++){var loc=this.locs[ids[i]];var need=loc.capacity-this.qtyAt(loc.id,sku);
    var src=[];if(ids.top)src.push(ids.top);src.push('STOCKROOM');
    for(var s=0;s<src.length&&need>0;s++){var g=this._take(src[s],sku,need);for(var j=0;j<g.length;j++){this._addLot(loc.id,sku,g[j].qty,g[j].exp,g[j].recv);need-=g[j].qty;moved+=g[j].qty}}}
  return moved};
/* ROTATE: FEFO sort every location; pull expired to DAMAGES (shrink); markdown items near expiry; front-face shelves */
Store.prototype.rotate=function(){var day=this.state.day,R=this.rules,exp=0,md=0;
  for(var l in this.state.lots){if(l==='DAMAGES')continue;var L=this.state.lots[l];this._sortLots(L);
    for(var i=0;i<L.length;i++){var x=L[i];if(x.exp!=null&&x.exp<=day){this._addLot('DAMAGES',x.sku,x.qty,x.exp);this.state.ledger.shrink+=x.qty;exp+=x.qty;this._log('expired',x.sku,x.qty);x.qty=0}
      else if(x.exp!=null&&x.exp-day<=R.markdownDaysBeforeExpiry&&!this.state.markdowns[x.sku]){this.state.markdowns[x.sku]={pct:R.markdownPct,until:x.exp};md++}}
    this.state.lots[l]=L.filter(function(z){return z.qty>0})}
  for(var s in this.state.markdowns)if(this.state.markdowns[s].until<=day)delete this.state.markdowns[s];
  var filled=0;if(R.frontFacing)for(s in this.skus)filled+=this.fillShelf(+s);
  return{expired:exp,markdowns:md,faced:filled}};
Store.prototype.shrink=function(sku,qty,reason,from){from=from||null;var ids=from?[from]:(this.assign[sku]||[]).concat(this.assign[sku]&&this.assign[sku].top?[this.assign[sku].top]:[],['STOCKROOM']);var done=0;
  for(var i=0;i<ids.length&&done<qty;i++){var g=this._take(ids[i],sku,qty-done);for(var j=0;j<g.length;j++){done+=g[j].qty;this._addLot('DAMAGES',sku,g[j].qty,g[j].exp)}}
  this.state.ledger.shrink+=done;this._log('shrink:'+(reason||'damage'),sku,done);return done};
Store.prototype.priceChange=function(sku,newPrice,reason){var k=this.skus[sku];this.state.priceLog.push({day:this.state.day,sku:sku,from:k.price,to:newPrice,reason:reason||'',tagUpdated:false});k.price=newPrice};
Store.prototype.pendingTags=function(){return this.state.priceLog.filter(function(p){return !p.tagUpdated})};
Store.prototype.pendingTagFor=function(sku){var p=this.pendingTags().filter(function(x){return x.sku===sku});return p.length?p[p.length-1]:null};
Store.prototype.hangTags=function(n){var p=this.pendingTags();n=n==null?p.length:n;for(var i=0;i<n&&i<p.length;i++){p[i].tagUpdated=true;p[i].hungDay=this.state.day}return Math.min(n,p.length)};
/* SAFETY hazards (optional gameplay). types: rt-egress, stack-high (18in sprinkler), unstable, panel-blocked, exit-blocked */
var HAZARD_TEXT={'stack-high':'Boxes on a sky shelf within 18 in of the sprinkler heads','unstable':'Unstable stack of cases on backroom racks',
  'panel-blocked':'Cases in front of the electrical panel (keep 30 x 36 in clear)','exit-blocked':'U-boat in the backroom exit route (keep 28 in clear)'};
Store.prototype.addHazard=function(type,text){var h={id:'HZ'+pad(this.state.seq++,4),type:type,text:text||HAZARD_TEXT[type],day:this.state.day};this.state.hazards.push(h);return h};
Store.prototype.randomHazard=function(rng){rng=rng||Math.random;var t=Object.keys(HAZARD_TEXT);return this.addHazard(t[Math.floor(rng()*t.length)])};
Store.prototype.fixHazard=function(id){var self=this,h=null;this.state.hazards=this.state.hazards.filter(function(x){if(x.id===id||id==null){h=x;
    if(x.type==='rt-egress')self.state.rolltainers.forEach(function(r){if(x.text.indexOf(r.id)>=0)r.lane='LANE-OVERFLOW-POD'});return false}return true});return h};
Store.prototype.markdown=function(sku,pct,days){this.state.markdowns[sku]={pct:pct,until:this.state.day+(days||7)}};

/* ORDERS: min/max auto-order rounded up to case packs, delivered on next truck day after lead time */
Store.prototype.nextTruckDay=function(fromDay,fresh){var R=this.rules,days=fresh?R.freshTruckDays:R.truckDays;for(var d=fromDay+(fresh?1:R.orderLeadDays);d<fromDay+30;d++){if(days.indexOf(this.weekday(d))>=0)return d}return fromDay+7};
/* calendar sync: weekdayOffset makes store day N land on the game's real weekday */
Store.prototype.weekday=function(d){return (((d+(this.rules.weekdayOffset||0))%7)+7)%7};
Store.prototype.syncDay=function(day){var n=0;while(this.state.day<day&&n<60){this.endOfDay();n++}if(this.state.day>day)this.state.day=day;return n};
Store.prototype.isFresh=function(sku){return this.rules.freshCats.indexOf(this.skus[sku].category)>=0};
Store.prototype.nextTruckArrival=function(){for(var d=this.state.day+1;d<this.state.day+30;d++)if(this.rules.truckDays.indexOf(this.weekday(d))>=0)return d;return this.state.day+7};
Store.prototype.pendingFor=function(sku){var n=0;for(var i=0;i<this.state.orders.length;i++){var o=this.state.orders[i];if(o.status==='open')for(var j=0;j<o.lines.length;j++)if(o.lines[j].sku===sku)n+=o.lines[j].qty}return n};
Store.prototype.autoOrder=function(){var lines=[];
  for(var s in this.skus){var k=this.skus[s];var have=this.onHand(+s).total+this.pendingFor(+s);
    if(have<k.minQty){var q=k.maxQty-have;q=Math.ceil(q/k.casePack)*k.casePack;lines.push({sku:+s,qty:q,cases:q/k.casePack})}}
  if(!lines.length)return null;var self=this,made=[];
  [false,true].forEach(function(fr){var ls=lines.filter(function(l){return self.isFresh(l.sku)===fr});if(!ls.length)return;
    var o={id:'PO'+pad(self.state.seq++,5),truck:fr?'fresh':'dry',day:self.state.day,due:self.nextTruckDay(self.state.day,fr),status:'open',lines:ls};self.state.orders.push(o);made.push(o)});
  this._log('order',null,lines.length);var r=made[0];r.all=made;r.lineCount=lines.length;return r};
/* RECEIVE TRUCK: open orders due by today -> rolltainers grouped by aisle/zone, capped by capacity */
Store.prototype.receiveTruck=function(manifest){var day=this.state.day,lines=[],self=this;
  if(manifest)lines=manifest;else for(var i=0;i<this.state.orders.length;i++){var o=this.state.orders[i];if(o.status==='open'&&o.due<=day){lines=lines.concat(o.lines);o.status='received';o.recvDay=day}}
  if(!lines.length)return null;var groups={};
  lines.forEach(function(ln){var ids=self.assign[ln.sku]||[];var z=ids.length?self.locs[ids[0]].aisle:'MISC';(groups[z]=groups[z]||[]).push(ln)});
  var made=[],units=0,cap=this.rules.rolltainerCapacity;
  Object.keys(groups).sort().forEach(function(z){var cur=null;groups[z].forEach(function(ln){var left=ln.qty;
    var tote=self.rules.toteCats.indexOf(self.skus[ln.sku].category)>=0,c2=tote?self.rules.toteCapacity:cap;
    while(left>0){if(!cur||cur.tote!==tote||self.qtyAt(cur.id)>=c2){var staged=self.state.rolltainers.filter(function(r){return !r.tote}).length;
        cur={id:(tote?'TT':'RT')+pad(self.state.seq++,4),tote:tote,aisle:z,day:day,status:'staged',lane:tote?'FRONT':(staged<self.rules.backroomRtLanes?'LANE'+(staged+1):'EXIT-ROUTE')};
        self.state.rolltainers.push(cur);made.push(cur);if(cur.lane==='EXIT-ROUTE')self.addHazard('rt-egress','Rolltainer '+cur.id+' staged in exit route (backroom full)')}
      var t=Math.min(left,c2-self.qtyAt(cur.id));self._addLot(cur.id,ln.sku,t,self._exp(self.skus[ln.sku],day,Math.floor(Math.random()*3)),day);left-=t;units+=t}})});
  var rts=made.filter(function(r){return !r.tote}).length,totes=made.length-rts;
  this.state.ledger.received+=units;this.state.trucks.push({day:day,units:units,rolltainers:rts,totes:totes});this._log('truck',null,units);
  return{units:units,rtCount:rts,toteCount:totes,labor:this.laborEstimate(rts,totes),flow:RECEIVING_FLOW,rolltainers:made.map(function(r){return{id:r.id,tote:r.tote,lane:r.lane,aisle:r.aisle,units:self.qtyAt(r.id)}})}};
/* labor minutes to work freight. ANECDOTAL rates */
Store.prototype.laborEstimate=function(rts,totes){var w=this.rules.workRates;return{offRegisterMin:rts*w.rtMinOffRegister+totes*w.toteMin,onRegisterMin:rts*w.rtMinOnRegister+totes*w.toteMinOnRegister}};
/* PUT AWAY: work each rolltainer: face shelf to capacity (new stock BEHIND old via FEFO sort), overflow to TOP, rest to STOCKROOM.
   Also drains STOCKROOM to shelves. Empty rolltainers go back on the truck. */
Store.prototype.putAway=function(){var self=this,toShelf=0,toTop=0,toBack=0;
  var srcs=this.state.rolltainers.map(function(r){return r.id});srcs.push('STOCKROOM');
  srcs.forEach(function(src){var L=(self.state.lots[src]||[]).slice();L.forEach(function(lot){var ids=self.assign[lot.sku]||[];var q=lot.qty;
    for(var i=0;i<ids.length&&q>0;i++){var room=self.locs[ids[i]].capacity-self.qtyAt(ids[i],lot.sku);if(room>0){var g=self._take(src,lot.sku,Math.min(room,q));g.forEach(function(x){self._addLot(ids[i],x.sku,x.qty,x.exp,x.recv);q-=x.qty;toShelf+=x.qty})}}
    /* leftover: full cases -> backroom O/S racks; only the partial-case remainder may go to the sky shelf */
    var cs=self.skus[lot.sku].casePack,part=q%cs;
    if(part>0&&src!=='STOCKROOM'&&ids.top){var room2=self.skyRoom(lot.sku,ids.top);if(room2>=part){var g2=self._take(src,lot.sku,part);g2.forEach(function(x){self._addLot(ids.top,x.sku,x.qty,x.exp,x.recv);q-=x.qty;toTop+=x.qty})}}
    if(q>0&&src!=='STOCKROOM'){var g3=self._take(src,lot.sku,q);g3.forEach(function(x){self._addLot('STOCKROOM',x.sku,x.qty,x.exp,x.recv);toBack+=x.qty})}})});
  var returned=0;this.state.rolltainers=this.state.rolltainers.filter(function(r){if(self.qtyAt(r.id)>0)return true;delete self.state.lots[r.id];returned++;return false});
  this.state.cardboard+=returned;this.state.hazards=this.state.hazards.filter(function(h){return h.type!=='rt-egress'||self.state.rolltainers.some(function(r){return h.text.indexOf(r.id)>=0})});
  return{toShelf:toShelf,toTop:toTop,toStockroom:toBack}};
/* END OF DAY: advance day, rotate, auto-order, truck if due + overnight put-away */
Store.prototype.endOfDay=function(rng){rng=rng||Math.random;this.state.day++;var r={day:this.state.day};
  r.priceChanges=[];var ids=Object.keys(this.skus);for(var p=0;p<this.rules.priceChangesPerDay;p++){var s=+ids[Math.floor(rng()*ids.length)];var k=this.skus[s];if(k.plu)continue;
    var np=Math.max(25,k.price+(rng()<.6?1:-1)*[25,50][Math.floor(rng()*2)]);this.priceChange(s,np,'cost change');r.priceChanges.push(s)}r.rotate=this.rotate();r.order=this.autoOrder();
  r.truck=this.receiveTruck();if(r.truck)r.putAway=this.putAway();return r};
Store.prototype._log=function(t,sku,q){this.state.log.push([this.state.day,t,sku,q]);if(this.state.log.length>400)this.state.log.splice(0,100)};
/* AUDIT: invariants for tests */
Store.prototype.audit=function(){var errs=[],L=this.state.ledger;
  for(var l in this.state.lots)this.state.lots[l].forEach(function(x){if(!(x.qty>0))errs.push('non-positive lot at '+l)});
  for(var id in this.locs){var c=this.locs[id];if(c.kind==='face'||c.kind==='sky'){var q=this.qtyAt(id);if(q>c.capacity)errs.push('over capacity '+id+' '+q+'/'+c.capacity);
    var lots=this.state.lots[id]||[];for(var i=0;i<lots.length;i++){if(c.kind==='face'&&lots[i].sku!==c.sku)errs.push('wrong sku at '+id);if(c.kind==='sky'&&(this.qtyAt(id,lots[i].sku)>=this.skus[lots[i].sku].casePack||this.skus[lots[i].sku].heavy))errs.push('full case/heavy on sky '+id)}}}
  var expect=L.opening+L.received+L.returned-L.sold-L.shrink;var have=this.totalUnits();if(expect!==have)errs.push('ledger mismatch expect '+expect+' have '+have);
  var dmg=this.qtyAt('DAMAGES');if(dmg!==L.shrink)errs.push('damages '+dmg+' != shrink '+L.shrink);
  return errs};
Store.prototype.serialize=function(){return JSON.stringify({state:this.state,skus:this.skus,layout:this.layout,rules:this.rules})};
Store.prototype.load=function(catalog,json){var o=JSON.parse(json);this.init(catalog,{layout:o.layout,rules:o.rules});this.state=o.state;
  for(var s in o.skus)if(this.skus[s]){this.skus[s].price=o.skus[s].price;this.skus[s].minQty=o.skus[s].minQty;this.skus[s].maxQty=o.skus[s].maxQty}return this};
Store.prototype.exportJSON=function(){var self=this;var skus=[];for(var s in this.skus){var k=clone(this.skus[s]);k.onHand=this.onHand(+s);k.locations=(this.assign[s]||[]).slice();if(this.assign[s]&&this.assign[s].top)k.locations.push(this.assign[s].top);skus.push(k)}
  return JSON.stringify({exported:'store-sim',day:this.state.day,layout:this.layout,rules:this.rules,skus:skus,
    locations:Object.keys(this.locs).map(function(id){var l=clone(self.locs[id]);l.qty=self.qtyAt(id);return l}),
    rolltainers:this.state.rolltainers,orders:this.state.orders,trucks:this.state.trucks,ledger:this.state.ledger,priceLog:this.state.priceLog,markdowns:this.state.markdowns},null,1)};

/* ---------- PLAYABLE STOCKING TASK (off register) ---------- */
/* GENERAL_SAFETY: generic safe-handling practice, NOT a company procedure (GUESS/general OSHA-style guidance) */
var GENERAL_SAFETY=[
  {id:'egress',q:'Before you start: where is the rolltainer?',ok:'Make sure it is out of exit routes and away from the electrical panel',bad:'Leave it wherever it fits, you will be quick'},
  {id:'net',q:'The rolltainer is netted. How do you open it?',ok:'Unhook one side, stand to the side, open from the top and work the top layer first',bad:'Cut the bottom strap and pull the net off fast'},
  {id:'cutter',q:'Opening cases:',ok:'Cut away from your body with a shallow blade, retract it after every cut',bad:'Stab deep through the top so it opens faster'},
  {id:'ladder',q:'Reaching the top (sky) shelf:',ok:'Use the step ladder: 3 points of contact, never the top step',bad:'Climb the bottom shelf, it is just one box'}];
Store.prototype.makeStockingTask=function(rng){rng=rng||Math.random;var self=this;
  var rt=null;for(var i=0;i<this.state.rolltainers.length;i++)if(!this.state.rolltainers[i].tote&&this.qtyAt(this.state.rolltainers[i].id)>0){rt=this.state.rolltainers[i];break}
  if(!rt){/* no freight staged: a small delivery for practice (counts as received) */
    var ids=Object.keys(this.skus).filter(function(s){var k=self.skus[s];return !k.plu&&!k.ageRestricted&&!k.seasonal&&self.rules.toteCats.indexOf(k.category)<0&&!self.isFresh(+s)});
    var man=[],used={};for(var n=0;n<8&&ids.length;n++){var s=+ids[Math.floor(rng()*ids.length)];if(used[s])continue;used[s]=1;var cs=this.skus[s].casePack;man.push({sku:s,qty:cs*(1+Math.floor(rng()*2))+Math.floor(rng()*cs*0.6)})}
    var tot=0;man.forEach(function(l){tot+=l.qty});var save=this.rules.rolltainerCapacity;this.rules.rolltainerCapacity=Math.max(save,tot);
    var r=this.receiveTruck(man);this.rules.rolltainerCapacity=save;var first=r.rolltainers[0].id;
    /* DC rolltainers arrive mixed (ANECDOTAL): merge this delivery onto one RT */
    r.rolltainers.slice(1).forEach(function(o){(self.state.lots[o.id]||[]).forEach(function(x){self._addLot(first,x.sku,x.qty,x.exp,x.recv)});delete self.state.lots[o.id];self.state.rolltainers=self.state.rolltainers.filter(function(z){return z.id!==o.id})});
    rt=this.state.rolltainers.filter(function(x){return x.id===first})[0];rt.mixed=true}
  var lines=[],L=this.state.lots[rt.id]||[],seen={};
  L.forEach(function(lot){if(seen[lot.sku])return;seen[lot.sku]=1;var k=self.skus[lot.sku],q=self.qtyAt(rt.id,lot.sku),ids=self.assign[lot.sku]||[],loc=self.locs[ids[0]];
    lines.push({sku:lot.sku,name:k.name,qty:q,casePack:k.casePack,cases:Math.ceil(q/k.casePack),heavy:k.heavy,aisle:loc.aisle,locId:loc.id,label:loc.label,tag:loc.tag||loc.label})});
  return{rtId:rt.id,lane:rt.lane,lines:lines,parMin:this.rules.workRates.rtMinOffRegister,boxes:lines.reduce(function(a,l){return a+l.cases},0)}};
/* label choices for a line: correct + 2 decoys */
Store.prototype.labelChoices=function(line,rng){rng=rng||Math.random;var self=this,c=[line.locId];
  var pool=Object.keys(this.locs).filter(function(id){var l=self.locs[id];return l.kind==='face'&&l.sku!=null&&l.sku!==line.sku&&l.zone==='sales'&&(l.aisle===line.aisle||rng()<.05)});
  while(c.length<3&&pool.length){var p=pool.splice(Math.floor(rng()*pool.length),1)[0];c.push(p)}
  return c.map(function(id){var l=self.locs[id];return{id:id,text:l.aisle+' · '+(l.tag||l.label),ok:id===line.locId}}).sort(function(){return rng()-.5})};
/* expected overflow decision for the partial-case remainder after the shelf is full */
Store.prototype.previewLot=function(rtId,sku){var ids=this.assign[sku]||[],q=this.qtyAt(rtId,sku),room=0;
  for(var i=0;i<ids.length;i++)room+=this.locs[ids[i]].capacity-this.qtyAt(ids[i],sku);var left=Math.max(0,q-room),cs=this.skus[sku].casePack;
  var part=left%cs,full=left-part;var sky=ids.top?this.skyRoom(sku,ids.top):0;return{qty:q,toShelf:q-left,fullCases:full/cs,fullUnits:full,partial:part,skyOk:part>0&&sky>=part,heavy:this.skus[sku].heavy}};
/* work one SKU off the rolltainer. locId = where the player put it; overflow = 'sky'|'backroom' for the partial case */
Store.prototype.workLot=function(rtId,sku,locId,overflow){var ids=this.assign[sku]||[],self=this,res={ok:true,errors:[],toShelf:0,toSky:0,toBack:0};
  if(ids.indexOf(locId)<0){res.ok=false;res.errors.push('wrong-location');return res}
  var pv=this.previewLot(rtId,sku);var order=[locId].concat(ids.filter(function(x){return x!==locId}));
  for(var i=0;i<order.length;i++){var room=this.locs[order[i]].capacity-this.qtyAt(order[i],sku);if(room<=0)continue;
    this._take(rtId,sku,room).forEach(function(x){self._addLot(order[i],sku,x.qty,x.exp,x.recv);res.toShelf+=x.qty})}
  if(pv.partial>0){if(overflow==='sky'&&pv.skyOk){this._take(rtId,sku,pv.partial).forEach(function(x){self._addLot(ids.top,sku,x.qty,x.exp,x.recv);res.toSky+=x.qty})}
    else if(overflow==='sky')res.errors.push(pv.heavy?'heavy-on-sky':'sky-full')}
  this._take(rtId,sku,1e9).forEach(function(x){self._addLot('STOCKROOM',sku,x.qty,x.exp,x.recv);res.toBack+=x.qty});
  if(overflow==='backroom'&&pv.skyOk)res.errors.push('partial-to-backroom');
  return res};
Store.prototype.finishRt=function(rtId,brokeDown,boxes){var self=this,empty=this.qtyAt(rtId)===0;
  if(empty){this.state.rolltainers=this.state.rolltainers.filter(function(r){return r.id!==rtId});delete this.state.lots[rtId]}
  if(brokeDown)this.state.cardboard+=boxes||0;else this.addHazard('exit-blocked','Flattened boxes left in the aisle (trip hazard)');
  this.state.hazards=this.state.hazards.filter(function(h){return h.type!=='rt-egress'||h.text.indexOf(rtId)<0||!empty});return empty};
var api={GENERAL_SAFETY:GENERAL_SAFETY,Store:Store,FORMATS:FORMATS,RECEIVING_FLOW:RECEIVING_FLOW,SAFETY:SAFETY,STORE_LAYOUT:STORE_LAYOUT,RULES:RULES,CAT_DEFAULTS:CAT_DEFAULTS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.StoreModel=api;
})(this);
