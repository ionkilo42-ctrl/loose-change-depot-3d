/* Conserved, SKU-keyed inventory ledger shared by receiving, shelves and checkout. */
(function(root){'use strict';
  // Catalog lives in world/<store>/world.base.json (freight.catalog); src/world-23073.js is the generated runtime slice.
  var WORLD=typeof module!=='undefined'&&module.exports?require('./world-23073.js'):root.LCD_WORLD;
  var CATALOG=WORLD.freight.catalog;
  var PRODUCT=CATALOG[0],BY_SKU=Object.create(null),BY_NAME=Object.create(null);CATALOG.forEach(function(p){BY_SKU[p.sku]=p;BY_NAME[p.name]=p});
  function zero(){return {opening:0,received:0,sold:0,shelf:0,receiving:0,held:0,backstock:0}}
  function fresh(){var items={};CATALOG.forEach(function(p){items[p.sku]=Object.assign(zero(),{opening:p.openingShelf,shelf:p.openingShelf})});return {version:2,sequence:0,activeSku:null,items:items,delivery:null,container:null,history:[]}}
  function normalize(data){
    if(!data)return fresh();
    var x=JSON.parse(JSON.stringify(data));
    if(x.version===1){var s=fresh();['opening','received','sold','shelf','receiving','held','backstock'].forEach(function(k){s.items[PRODUCT.sku][k]=x[k]});s.sequence=x.sequence||0;s.delivery=x.delivery?{id:x.delivery.id,status:x.delivery.status,manifest:[{sku:PRODUCT.sku,qty:x.delivery.units||PRODUCT.caseQuantity}],cases:1}:null;s.activeSku=x.held?PRODUCT.sku:null;s.history=Array.isArray(x.history)?x.history:[];if(s.delivery&&s.delivery.status==='arrived')s.container={id:'RT-'+s.delivery.id,type:'rolltainer',capacityCases:8,status:'truck',transform:{x:-15,y:60,yaw:0},contents:s.delivery.manifest.map(function(l){return {sku:l.sku,qty:l.qty}})};return s}
    if(x.version!==2||!x.items)throw Error('Unsupported freight save');
    var base=fresh();CATALOG.forEach(function(p){if(x.items[p.sku])base.items[p.sku]=Object.assign(zero(),x.items[p.sku])});
    base.sequence=x.sequence||0;base.activeSku=x.activeSku||null;base.delivery=x.delivery||null;base.container=x.container||null;if(base.container&&!base.container.transform)base.container.transform={x:-15,y:60,yaw:0};base.history=Array.isArray(x.history)?x.history:[];return base;
  }
  function audit(s){
    if(!s||s.version!==2||!Number.isSafeInteger(s.sequence)||s.sequence<0||!s.items||!Array.isArray(s.history))return false;
    for(var i=0;i<CATALOG.length;i++){var p=CATALOG[i],v=s.items[p.sku];if(!v)return false;var keys=['opening','received','sold','shelf','receiving','held','backstock'];if(keys.some(function(k){return !Number.isSafeInteger(v[k])||v[k]<0})||v.shelf>p.capacity||v.opening+v.received-v.sold!==v.shelf+v.receiving+v.held+v.backstock)return false}
    if(s.activeSku&&!BY_SKU[s.activeSku])return false;
    if(s.delivery&&(!Number.isSafeInteger(s.delivery.id)||s.delivery.id<1||['arrived','unloaded','complete'].indexOf(s.delivery.status)<0||!Array.isArray(s.delivery.manifest)||s.delivery.manifest.some(function(l){return !BY_SKU[l.sku]||!Number.isSafeInteger(l.qty)||l.qty<1})))return false;
    if(s.container){var c=s.container,t=c.transform,capacity=c.capacityCases||8,occupied=Array.isArray(c.contents)?c.contents.filter(function(l){return l.qty>0}).length:Infinity;if(!c.id||c.type!=='rolltainer'||['truck','receiving','processed'].indexOf(c.status)<0||!Array.isArray(c.contents)||!Number.isSafeInteger(capacity)||capacity<1||occupied>capacity||c.contents.some(function(l,i){return !BY_SKU[l.sku]||!Number.isSafeInteger(l.qty)||l.qty<0||c.contents.some(function(other,j){return j<i&&other.sku===l.sku})})||!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.yaw)||Math.abs(t.x)>500||Math.abs(t.y)>500)return false;
      if(c.status==='receiving'||c.status==='processed'){for(var ci=0;ci<CATALOG.length;ci++){var remaining=0;for(var cj=0;cj<c.contents.length;cj++)if(c.contents[cj].sku===CATALOG[ci].sku)remaining=c.contents[cj].qty;if(remaining!==s.items[CATALOG[ci].sku].receiving)return false}}
    }
    return true;
  }
  function project(s){var out=JSON.parse(JSON.stringify(s)),v=s.items[PRODUCT.sku];['opening','received','sold','shelf','receiving','held','backstock'].forEach(function(k){out[k]=v[k]});return out}
  function create(data){var s=normalize(data);if(!audit(s))throw Error('Invalid freight save');
    function rec(action,sku,qty,extra){var h={action:action,sku:sku||null,qty:qty||0,delivery:s.delivery?s.delivery.id:null};if(extra)Object.keys(extra).forEach(function(k){h[k]=extra[k]});s.history.push(h);if(s.history.length>160)s.history.splice(0,s.history.length-160)}
    function heldSku(){return s.activeSku&&s.items[s.activeSku]&&s.items[s.activeSku].held?s.activeSku:null}
    function finish(){if(!s.delivery||s.delivery.status!=='unloaded')return;var done=s.delivery.manifest.every(function(l){var v=s.items[l.sku];return v.receiving===0&&v.held===0});if(done){s.delivery.status='complete';if(s.container)s.container.status='processed';rec('delivery-complete',null,0)}}
    function oneCaseManifest(){return [{sku:PRODUCT.sku,qty:PRODUCT.caseQuantity}]}
    function arriveManifest(lines,containerId){if(s.activeSku||CATALOG.some(function(p){var v=s.items[p.sku];return v.receiving>0})||(s.delivery&&s.delivery.status!=='complete'))return false;
      var merged=Object.create(null);(lines||[]).forEach(function(l){var p=BY_SKU[l.sku];if(!p||!Number.isSafeInteger(l.qty)||l.qty<1)throw Error('Invalid delivery line');merged[l.sku]=(merged[l.sku]||0)+l.qty});var manifest=Object.keys(merged).map(function(sku){return {sku:sku,qty:merged[sku]}});if(!manifest.length||manifest.length>8)return false;
      s.delivery={id:++s.sequence,status:'arrived',manifest:manifest,cases:manifest.length,units:manifest.reduce(function(a,l){return a+l.qty},0)};s.container={id:containerId||('RT-'+s.delivery.id),type:'rolltainer',capacityCases:8,status:'truck',transform:{x:-15,y:60,yaw:0},contents:manifest.map(function(l){return {sku:l.sku,qty:l.qty}})};rec('arrive',null,s.delivery.units,{container:s.container.id,cases:manifest.length});return true}
    function unload(){if(!s.delivery||s.delivery.status!=='arrived')return false;s.delivery.manifest.forEach(function(l){s.items[l.sku].received+=l.qty;s.items[l.sku].receiving+=l.qty});s.delivery.status='unloaded';if(s.container)s.container.status='receiving';rec('unload',null,s.delivery.units,{container:s.container&&s.container.id});return true}
    function takeSku(sku){var v=s.items[sku];if(!v||heldSku()||!v.receiving)return false;var n=Math.min(v.receiving,BY_SKU[sku].caseQuantity);v.receiving-=n;v.held+=n;s.activeSku=sku;if(s.container){var c=s.container.contents.find(function(l){return l.sku===sku&&l.qty>0});if(c)c.qty=Math.max(0,c.qty-n)}rec('take',sku,n,{container:s.container&&s.container.id});return true}
    function stockSku(sku){var v=s.items[sku],p=BY_SKU[sku];if(!v||!p||heldSku()!==sku)return 0;var n=Math.min(v.held,p.capacity-v.shelf);v.held-=n;v.shelf+=n;if(n)rec('stock',sku,n);if(!v.held)s.activeSku=null;finish();return n}
    function backstockSku(sku){var v=s.items[sku];if(!v||heldSku()!==sku)return 0;var n=v.held;v.held=0;v.backstock+=n;s.activeSku=null;rec('backstock',sku,n);finish();return n}
    function putBack(sku){var v=s.items[sku];if(!v||heldSku()!==sku)return false;var n=v.held;v.receiving+=n;v.held=0;s.activeSku=null;if(s.container){var c=s.container.contents.find(function(l){return l.sku===sku});if(c)c.qty+=n;else s.container.contents.push({sku:sku,qty:n})}rec('return-receiving',sku,n);return true}
    function takeBackstockSku(sku){var v=s.items[sku],p=BY_SKU[sku];if(!v||!p||heldSku()||!v.backstock)return false;var n=Math.min(p.caseQuantity,v.backstock);v.backstock-=n;v.held=n;s.activeSku=sku;rec('take-backstock',sku,n);return true}
    function nextReceiving(){for(var i=0;i<CATALOG.length;i++){var p=CATALOG[i];if(s.items[p.sku].receiving)return p.sku}return null}
    function nextBackstock(){for(var i=0;i<CATALOG.length;i++){var p=CATALOG[i];if(s.items[p.sku].backstock)return p.sku}return null}
    function sales(lines,transaction){if(!Array.isArray(lines)||!lines.length||!transaction||typeof transaction!=='string')return false;var totals=Object.create(null);lines.forEach(function(l){if(BY_SKU[l.sku]&&Number.isSafeInteger(l.qty)&&l.qty>0)totals[l.sku]=(totals[l.sku]||0)+l.qty});var valid=Object.keys(totals).map(function(sku){return {sku:sku,qty:totals[sku]}});if(!valid.length)return false;
      var prior=s.history.find(function(h){return (h.action==='sale'||h.action==='sale-batch')&&h.transaction===transaction});if(prior){var old=prior.lines||[{sku:prior.sku,qty:prior.qty}];return JSON.stringify(old.slice().sort(function(a,b){return a.sku.localeCompare(b.sku)}))===JSON.stringify(valid.slice().sort(function(a,b){return a.sku.localeCompare(b.sku)}))}
      if(valid.some(function(l){return s.items[l.sku].shelf<l.qty}))return false;valid.forEach(function(l){s.items[l.sku].shelf-=l.qty;s.items[l.sku].sold+=l.qty});s.history.push({action:'sale-batch',transaction:transaction,lines:valid,qty:valid.reduce(function(a,l){return a+l.qty},0),delivery:s.delivery?s.delivery.id:null});if(s.history.length>160)s.history.shift();return true}
    return {snapshot:function(){return project(s)},deliveryStatus:function(){return s.delivery?s.delivery.status:null},audit:function(){return audit(s)},
      arrive:function(){return arriveManifest(oneCaseManifest())},arriveManifest:arriveManifest,unload:unload,
      take:function(){return takeSku(PRODUCT.sku)},stock:function(){return stockSku(PRODUCT.sku)},backstock:function(){return backstockSku(PRODUCT.sku)},takeBackstock:function(){return takeBackstockSku(PRODUCT.sku)},putBackReceiving:function(){return putBack(PRODUCT.sku)},
      takeSku:takeSku,stockSku:stockSku,backstockSku:backstockSku,takeBackstockSku:takeBackstockSku,putBackSku:putBack,nextReceivingSku:nextReceiving,nextBackstockSku:nextBackstock,activeSku:heldSku,
      moveContainer:function(t){if(!s.container||!t||s.container.status==='truck'||typeof t.x!=='number'||typeof t.y!=='number'||typeof t.yaw!=='number'||!Number.isFinite(t.x)||!Number.isFinite(t.y)||!Number.isFinite(t.yaw)||Math.abs(t.x)>500||Math.abs(t.y)>500)return false;var yaw=((t.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;s.container.transform={x:Math.round(t.x*1000)/1000,y:Math.round(t.y*1000)/1000,yaw:Math.round(yaw*10000)/10000};return true},
      sell:function(q,transaction){return sales([{sku:PRODUCT.sku,qty:q}],transaction)},sellSku:function(sku,q,transaction){return sales([{sku:sku,qty:q}],transaction)},sellMany:sales};
  }
  var api={product:PRODUCT,catalog:CATALOG,bySku:function(sku){return BY_SKU[sku]||null},skuForName:function(name){return BY_NAME[name]&&BY_NAME[name].sku||null},create:create,audit:function(data){return audit(normalize(data))}};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FreightModel=api;
})(this);
