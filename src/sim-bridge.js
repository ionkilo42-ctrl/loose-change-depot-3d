/* Bridge injected into the embedded cashier simulator (src/sim.html = copy of ../cashier-next/index.html, game logic untouched).
   - hides the 2D shelf/queue art (the 3D store shows the customers instead), keeps the register UI, speech bubble and dialogs
   - reports the queue / current customer / receipt lines to the 3D store every 200 ms
   - Esc leaves the register (pauses the shift instead of opening the pause menu); the 3D store sends pause/resume */
(function(){
  var st=document.createElement('style');st.textContent='#shelves,#queue{display:none!important}#title .card{max-width:92%}';document.head.appendChild(st);
  function g(){try{return CSIM.G}catch(e){return null}}
  addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();parent.postMessage({sim:'leave'},'*')}},true);
  addEventListener('message',function(e){var d=e.data||{},G=g();if(d.cmd==='audio'){try{Audio.muted=!d.enabled;Audio.vol=0.07*Math.max(0,Math.min(1,+d.volume||0));Audio.set()}catch(x){}return}if(d.cmd==='resume'&&Number.isInteger(+d.reg)&&+d.reg>=1&&+d.reg<=3){window.LCD_REGISTER_NUMBER=+d.reg;if(typeof renderScreen==='function')renderScreen()}if(!G)return;
    if(d.cmd==='catalog'){var P3={};(d.items||[]).forEach(function(r){(P3[r.gcat]=P3[r.gcat]||[]).push(r)});window.SKU3D={pool:P3,n:(d.items||[]).length,selectionShare:0.30};
      if(!window._mkInst0){window._mkInst0=mkInst;mkInst=function(it,day){var x=window._mkInst0(it,day),P=window.SKU3D&&window.SKU3D.pool[it.cat];
        if(P&&P.length&&!it.plu&&!it.age&&!it.weighted){
          var need=Math.max(1,x.qty||1),available=P.filter(function(r){try{return parent.STORE3D.freightAvailable(r.sku)>=need}catch(e){return false}});
          var alreadyManaged=it.sku&&available.some(function(r){return r.sku===it.sku});
          if(available.length&&!alreadyManaged&&Math.random()<window.SKU3D.selectionShare){var weight=available.reduce(function(n,r){return n+parent.STORE3D.freightAvailable(r.sku)},0),roll=Math.random()*weight,r=available[0];
            for(var i=0;i<available.length;i++){roll-=parent.STORE3D.freightAvailable(available[i].sku);if(roll<0){r=available[i];break}}
            x.it=Object.assign({},it,{name:r.name,price:r.price,bc:r.upc,sku:r.sku,tagCode:r.tag,slot:r.slot,skuStatus:r.status})}
        }return x}}}
    if(d.cmd==='pause'&&G.running&&!G.paused){G.paused=true;G.pausedBy3D=true}
    if(d.cmd==='resume'&&G.running&&G.paused&&G.pausedBy3D){G.paused=false;G.pausedBy3D=false;try{tick.last=performance.now()}catch(x){}}});
  function money(c){try{return fm(c)}catch(e){return '$'+(c/100).toFixed(2)}}
  setInterval(function(){var G=g();if(!G)return;var cur=null;
    var basket=function(c){return (c&&c.items||[]).map(function(x){var it=x.it||{};return {sku:it.sku||'',name:it.name||'Merchandise',cat:it.cat||'',qty:x.qty||1}})};
    if(G.cur){var T=null;try{T=totals()}catch(e){}cur={id:String(G.cur.id),face:G.cur.face,belt:(G.belt||[]).length,phase:G.phase,basket:basket(G.cur),
      lines:(G.lines||[]).filter(function(l){return !l.void&&!l.coupon}).length,
      list:(G.lines||[]).filter(function(l){return !l.void}).map(function(l){var it=l.inst&&l.inst.it;return [l.name,money((l.price||0)*(l.qty||1)),it&&it.sku?it.sku:'',it&&it.skuStatus?it.skuStatus:'']}),tot:T?money(T.total):''}}
    parent.postMessage({sim:'state',running:!!G.running,paused:!!G.paused,started:!!G.started,queue:(G.running?G.queue:[]).map(function(c){return {id:String(c.id),face:c.face,basket:basket(c)}}),cur:G.running?cur:null,
      served:G.st?G.st.served:0,phase:G.phase},'*')},200);
  // Keep the parent's loading layer visible until the cashier DOM and app state
  // are initialized. Posting ready during inline-script parsing could expose a
  // blank dark iframe on mobile full-screen entry.
  var readySent=false,readyAttempts=0;
  function announceReady(){
    if(readySent)return;
    if(document.readyState==='loading'&&readyAttempts===0){readyAttempts++;document.addEventListener('DOMContentLoaded',announceReady,{once:true});return}
    if(document.getElementById('screen')&&typeof renderScreen==='function'&&g()){
      readySent=true;parent.postMessage({sim:'ready'},'*');return
    }
    if(++readyAttempts<100)setTimeout(announceReady,50);
  }
  announceReady();
  try{Audio.startAmb=function(){};Audio.stopAmb()}catch(e){}
})();
