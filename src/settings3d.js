/* ---------- settings panel (persisted in localStorage 'store23073_settings') ---------- */
var SETK='store23073_settings',QMK='store23073_quality_default_v5',SET={quality:'high',fps:60,res:'auto',battery:false,tags:true,extDetail:true,bob:true,steps:true,sound:true,ambience:true,volume:42,radioVolume:4,radioMuted:false,radioShuffle:false,radioLoop:true,audioVersion:3,skyType:'clouds'};
function fpsTarget(){var n=+SET.fps;return Number.isFinite(n)&&n>=24&&n<=240?Math.round(n):60}
function setLoad(){try{var o=JSON.parse(localStorage.getItem(SETK)||'{}');for(var k in o)if(k in SET)SET[k]=o[k];if(localStorage.getItem(QMK)!=='1'){/* High is the default for unset profiles; existing explicit choices are preserved. */if(!('quality'in o))SET.quality='high';localStorage.setItem(QMK,'1')}var validQuality=['auto','high','advanced','medium','low'];if(validQuality.indexOf(SET.quality)<0)SET.quality='high';if(['clouds','sunset','storm','night','galaxy'].indexOf(SET.skyType)<0)SET.skyType='clouds';if((+o.audioVersion||0)<3){if(!('radioVolume'in o)||+o.radioVolume===14)SET.radioVolume=4;SET.audioVersion=3}SET.radioVolume=Math.max(0,Math.min(25,+SET.radioVolume||0));if(ui.mobile){var mq=localStorage.getItem('store23073_mobile_quality');SET.quality=validQuality.indexOf(mq)>=0?mq:'high'}setSave()}catch(e){}}
function setSave(){try{var saved=Object.assign({},SET);if(ui.mobile){localStorage.setItem('store23073_mobile_quality',SET.quality);var previous=JSON.parse(localStorage.getItem(SETK)||'{}');saved.quality=previous.quality||'high'}localStorage.setItem(SETK,JSON.stringify(saved))}catch(e){}}
function applySettings(){var q=SET.quality,mob=!!ui.mobile;if(SET.battery&&(q==='auto'||q==='high'||q==='advanced'))q='medium';
  if(typeof applyRetailSkyPreference==='function')applyRetailSkyPreference(SET.skyType||'clouds');
  // Auto preserves the merchandise and price-tag artwork on touch devices. Frame
  // pacing and adaptive resolution protect phones without silently removing detail.
  if(q==='auto'){ui.low=!!ui.lite;ui.medium=mob&&!ui.low}else if(q==='high'||q==='advanced'){ui.low=false;ui.medium=false}else if(q==='medium'){ui.low=false;ui.medium=true}else{ui.low=true;ui.medium=false}
  PERF.minGap=1000/fpsTarget();PERF.on=true;PERF.idle=true;
  PERF.adapt=SET.res==='auto'&&!mob&&SET.battery;PERF.fixed=SET.res==='auto'?1:+SET.res/100;PERF.scale=SET.res==='auto'?(SET.battery?0.75:(mob?(ui.low?0.8:0.9):1)):PERF.fixed;if(SET.battery)PERF.scale=Math.min(PERF.scale,0.75);
  MOT.bobOn=!!SET.bob;MOT.steps=!!SET.steps;applyQuality();if(typeof audioApply==='function')audioApply();
  if(ui._tags)ui._tags.visible=SET.tags;(ui._stock||[]).forEach(function(m){if(m.userData.tag)m.visible=SET.tags});
  if(ui._extDetail&&ui._extDetail.children[0])ui._extDetail.visible=SET.extDetail;if(typeof btn==='function'){btn('oBob',MOT.bobOn);btn('oSteps',MOT.steps)}if(typeof updateAudioButtons==='function')updateAudioButtons();setRender()}
function setRender(){var P=$('setPanel');if(!P||P.style.display!=='block')return;
  var oldBody=P.querySelector('.setBody'),keepTop=oldBody?oldBody.scrollTop:0; // re-render must not jump the list back to the top
  function seg(key,opts){return '<span class="seg">'+opts.map(function(o){return '<button data-k="'+key+'" data-v="'+o[0]+'" class="'+(String(SET[key])===String(o[0])?'on':'')+'">'+o[1]+'</button>'}).join('')+'</span>'}
  P.innerHTML='<div class="setWrap"><div class="setHead"><h3>Settings</h3><button type="button" id="setX" class="setX" aria-label="Close settings">\u2715</button></div><div class="setBody">'+
   '<div class="row"><label>App updates</label><span>Refresh cached offline app files and check for an update without reloading this page. New simulator code loads the next time you open it.</span><button class="btn primary" type="button" id="setUpdateApp">Refresh app cache</button></div>'+
   '<div class="row"><label>Quality</label>'+seg('quality',[['auto','Auto'],['high','High'],['advanced','Advanced'],['medium','Medium'],['low','Low']])+'</div>'+
   '<div class="row"><label for="setSkyType">Sky type</label><select id="setSkyType">'+(window.STORE3D&&STORE3D.skyTypes?STORE3D.skyTypes():[{id:'clouds',label:'Day Clouds'},{id:'sunset',label:'Sunset'},{id:'storm',label:'Storm'},{id:'night',label:'Starry Sky Loop'},{id:'galaxy',label:'Galaxy'}]).map(function(o){return '<option value="'+o.id+'"'+(SET.skyType===o.id?' selected':'')+'>'+o.label+'</option>'}).join('')+'</select><span id="setSkyStatus">Backdrop and reflections only. Starry Sky Loop plays forward, then backward.</span></div>'+
   '<div class="row"><label>Advanced</label><span>Optional desktop reflections and cached shadows, with the same core PBR materials used in High.</span></div>'+
   '<div class="row"><label>Frame rate</label><span>'+fpsTarget()+' FPS target · 10 FPS while stationary</span></div>'+
   '<div class="row"><label>Resolution</label>'+seg('res',[['auto','Auto'],['100','100%'],['75','75%'],['60','60%']])+'</div>'+
   '<div class="row"><label>Battery saver</label>'+seg('battery',[[true,'On'],[false,'Off']])+'</div>'+
   '<div class="row"><label>Shelf tags</label>'+seg('tags',[[true,'On'],[false,'Off']])+'</div>'+
   '<div class="row"><label>Outdoor detail</label>'+seg('extDetail',[[true,'On'],[false,'Off']])+'</div>'+
   '<div class="row"><label>Head bob</label>'+seg('bob',[[true,'On'],[false,'Off']])+'</div>'+
   '<div class="row"><label>Ambient store sound</label>'+seg('ambience',[[true,'On'],[false,'Off']])+'</div>'+ 
   '<div class="row"><label>Sound effects</label>'+seg('sound',[[true,'On'],[false,'Off']])+'</div>'+ 
   '<div class="row"><label>Sound-effects volume <span id="volumeRead">'+SET.volume+'</span>%</label><input id="volumeRange" type="range" min="0" max="100" step="1" value="'+SET.volume+'"></div>'+ 
   '<div class="row"><label>Footsteps</label>'+seg('steps',[[true,'On'],[false,'Off']])+'</div>'+ 
   '<div class="row" style="color:var(--lc-dim);font-size:12px">High is the default and uses the shared PBR material set. Advanced adds tuned reflections and cached shadows where device capability permits. Resolution Auto limits supersampling; choose 100% to use the full device pixel ratio.</div>'+
   '</div><div class="setFoot"><button class="btn primary" id="setClose" type="button">Done</button><button class="btn" id="setReset" type="button">Reset</button></div></div>';
  var newBody=P.querySelector('.setBody');if(newBody&&keepTop)newBody.scrollTop=keepTop;
  [].forEach.call(P.querySelectorAll('button[data-k]'),function(b){b.onclick=function(e){e.stopPropagation();var k=b.dataset.k,v=b.dataset.v;SET[k]=v==='true'?true:v==='false'?false:v;setSave();applySettings()}});
  var skySelect=$('setSkyType');if(skySelect)skySelect.onchange=function(){SET.skyType=skySelect.value;setSave();ui._skyNotice='';applySettings()};if(typeof syncRetailSkyUi==='function')syncRetailSkyUi();
  var updateAppBtn=$('setUpdateApp');if(updateAppBtn)updateAppBtn.onclick=function(){if(window.LCD_SHARED_UI&&window.LCD_SHARED_UI.updateApp)window.LCD_SHARED_UI.updateApp()};
  var vr=$('volumeRange');vr.oninput=function(){SET.volume=+vr.value;$('volumeRead').textContent=vr.value;setSave();audioApply()};
  $('setClose').onclick=function(){setOpen(false)};$('setX').onclick=function(){setOpen(false)};$('setReset').onclick=function(){try{localStorage.removeItem(SETK)}catch(e){}SET={quality:'high',fps:60,res:'auto',battery:false,tags:true,extDetail:true,bob:true,steps:true,sound:true,ambience:true,volume:42,radioVolume:4,radioMuted:false,radioShuffle:false,radioLoop:true,audioVersion:3,skyType:'clouds'};applySettings();setRender()}}
function setOpen(v){var P=$('setPanel');if(!P)return;var bd=$('setBackdrop'),was=P.style.display==='block';v=!!v;P.style.display=v?'block':'none';if(bd)bd.style.display=v?'block':'none';if(window.LCD_MODAL)LCD_MODAL.set('settings',v);
  if(v!==was&&typeof mobileReleaseInput==='function')mobileReleaseInput(); // drop any held stick/look touch when the panel opens or closes
  if(v){if(document.exitPointerLock)document.exitPointerLock();var pause=$('pauseMenu');if(pause)pause.style.display='none';if(!was)P.innerHTML='';setRender()}else if(ui.pauseSettings){ui.pauseSettings=false;if(ui.paused){var pausePanel=$('pauseMenu');if(pausePanel)pausePanel.style.display='flex'}}}
/* outside tap closes (click, so the tap completes on the backdrop and never falls through to the game); touches inside the panel never reach the game handlers */
(function(){var bd=$('setBackdrop'),P=$('setPanel');if(bd)bd.addEventListener('click',function(e){if(e.target===bd)setOpen(false)});if(P)['pointerdown','touchstart'].forEach(function(t){P.addEventListener(t,function(e){e.stopPropagation()},{passive:true})})})();
