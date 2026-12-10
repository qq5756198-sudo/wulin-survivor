// ================= v27 手机端 =================
var TOUCH={on:false,mx:0,my:0,dev:false,rotOk:false};
{const mq=s=>!!(window.matchMedia&&matchMedia(s).matches);
 TOUCH.dev=mq('(pointer:coarse)')||(navigator.maxTouchPoints>0&&mq('(hover:none)'));}
function mobSmall(){return innerHeight<=600||innerWidth<=700;}
function applyMob(){const r=document.documentElement.classList;r.toggle('touch',TOUCH.dev);r.toggle('small',mobSmall());}
// 禁止双指缩放 / 双击放大
(function(){let m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m);}
  m.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';})();
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});

// 手机上的画面比例：像素放大倍数可以是 1.5（在 2 倍屏上正好是 3 个物理像素）
function mobPX(){if(!TOUCH.dev)return;
  const dd=Math.min(2,window.devicePixelRatio||1),px=Math.max(1,Math.round(H*dd/300))/dd;if(Math.abs(px-PX)<.01)return;
  PX=px;LW=Math.ceil(W/PX);LH=Math.ceil(H/PX);VW=LW*WU;VH=LH*WU;
  for(const c of [lo,lit,em]){c.width=LW;c.height=LH;}blm.width=Math.ceil(LW/4);blm.height=Math.ceil(LH/4);
  for(const g of [LC,LT,EC,SC])g.imageSmoothingEnabled=false;vignette=null;}
addEventListener('resize',()=>{mobPX();applyMob();});
addEventListener('orientationchange',()=>setTimeout(()=>{resize();mobPX();applyMob();},250));

// 触屏时把“按键”字样换成按钮名
function touchText(s){return typeof s==='string'&&s.indexOf('按')>=0?s.replace(/按空格/g,'点「闪」').replace(/按 ?E/g,'点「偷」'):s;}
{const _m=msg;msg=function(t,d,b){return _m(TOUCH.dev?touchText(t):t,d,b);};}
{const _t=txt;txt=function(t,...a){return _t(TOUCH.dev?touchText(t):t,...a);};}

// ---------- 触屏操作层 ----------
const TC=document.createElement('div');TC.id='tc';
TC.innerHTML=`<div id="tcz"></div><div id="tcs"><i></i></div>
<button id="tcu" aria-label="偷天换日"><b>偷</b><small>偷天换日</small></button>
<button id="tcd" aria-label="冲刺"><b>闪</b><small>冲刺</small></button>
<button id="tcp" aria-label="暂停">Ⅱ</button>`;
document.body.appendChild(TC);
const ROT=document.createElement('div');ROT.id='rot';
ROT.innerHTML=`<div class="rot-ph"></div><div class="rot-t">把手机横过来玩</div><div class="rot-s">横屏视野更大，左手走位、右手出招</div><button class="btn ghost" id="rotok">仍然竖屏玩</button>`;
document.body.appendChild(ROT);
ROT.querySelector('#rotok').addEventListener('click',()=>{TOUCH.rotOk=true;document.documentElement.classList.add('rotok');});
{const R=52,DEAD=8,z=TC.querySelector('#tcz'),st=TC.querySelector('#tcs'),kn=st.firstElementChild;let id=null,ox=0,oy=0;
  const place=()=>{st.style.left=ox+'px';st.style.top=oy+'px';};
  const reset=()=>{id=null;TOUCH.on=false;TOUCH.mx=TOUCH.my=0;st.classList.remove('act');kn.style.transform='';};
  z.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();audioInit();id=e.pointerId;try{z.setPointerCapture(id);}catch(_){}
    const rc=st.getBoundingClientRect();ox=rc.left+rc.width/2;oy=rc.top+rc.height/2;st.classList.add('act');kn.style.transform='';move(e);});
  // 固定摇杆：底座不动，方向 = 手指相对底座中心
  function move(e){let dx=e.clientX-ox,dy=e.clientY-oy;const l=Math.hypot(dx,dy);
    const k=l>R?R/l:1;kn.style.transform=`translate(${dx*k}px,${dy*k}px)`;
    if(l>DEAD){TOUCH.on=true;TOUCH.mx=dx/l;TOUCH.my=dy/l;}else{TOUCH.on=false;TOUCH.mx=TOUCH.my=0;}}
  z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;e.preventDefault();move(e);});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])z.addEventListener(ev,e=>{if(e.pointerId===id)reset();});
  TOUCH.reset=reset;}
function holdBtn(el,code){let t0=0,tm=0;const up=()=>{el.classList.remove('dn');clearTimeout(tm);tm=setTimeout(()=>{keys[code]=false;},Math.max(0,70-(performance.now()-t0)));};
  el.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();clearTimeout(tm);t0=performance.now();keys[code]=true;el.classList.add('dn');try{el.setPointerCapture(e.pointerId);}catch(_){}});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,up);
  el.addEventListener('contextmenu',e=>e.preventDefault());}
holdBtn(TC.querySelector('#tcd'),'Space');holdBtn(TC.querySelector('#tcu'),'KeyE');
TC.querySelector('#tcp').addEventListener('click',()=>{if(state==='battle'&&battle&&!battle.paused)showPause();});
addEventListener('blur',()=>{TOUCH.reset&&TOUCH.reset();});
// 第一次摸到屏幕：打开触屏模式（有的平板一开始认不出来）
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!TOUCH.dev){TOUCH.dev=true;applyMob();mobPX();}},true);

// 每帧：只在战斗进行中显示操作层，并刷新按钮状态
let _tcShow=null;
function tcTick(){
  const b=battle,show=TOUCH.dev&&state==='battle'&&b&&!b.paused&&!b.won&&!UI.querySelector('.panel,.dlg,.card');
  if(show!==_tcShow){_tcShow=show;TC.classList.toggle('on',!!show);if(!show){TOUCH.reset&&TOUCH.reset();keys.Space=false;keys.KeyE=false;}}
  if(show){const k=ultK(),u=TC.querySelector('#tcu');
    u.style.setProperty('--k',(k*100).toFixed(0)+'%');u.classList.toggle('rdy',k>=1&&!b.surge&&!!b.v12);u.classList.toggle('sg',!!b.surge);
    TC.querySelector('#tcd').classList.toggle('cd',!!(player&&player.dashCd>0));}
  requestAnimationFrame(tcTick);}
requestAnimationFrame(tcTick);

// ---------- 标题：触屏说明 + 全屏 ----------
function goFull(){const d=document.documentElement;try{const r=(d.requestFullscreen||d.webkitRequestFullscreen||function(){}).call(d,{navigationUI:'hide'});
  if(r&&r.then)r.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{});}catch(_){}}).catch(()=>{});}catch(_){}}
{const _st=showTitle;showTitle=function(...a){const r=_st.apply(this,a);
  if(TOUCH.dev){const h=UI.querySelector('.help');if(h){const extra=h.innerHTML.split('<br>').slice(2).join('<br>');
      h.innerHTML=`左手：按住屏幕左半边拖动走位 · 右手：<span class="kbd">闪</span> 冲刺闪避 <span class="kbd">偷</span> 偷天换日<br>武功自动出招 · 右上 <span class="kbd">Ⅱ</span> 暂停与行囊${extra?'<br>'+extra:''}`;}
    const row=UI.querySelector('.row');
    if(row&&!document.fullscreenElement&&(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)&&!row.querySelector('#fs')){
      const fb=document.createElement('button');fb.className='btn ghost';fb.id='fs';fb.textContent='全屏';fb.addEventListener('click',goFull);row.appendChild(fb);}
    const go=UI.querySelector('#go');if(go)go.addEventListener('click',goFull);}
  return r;};}

// ---------- 小屏排版：面板不再缩到看不清，改成可以上下滑 ----------
{const _fp=fitPanel;fitPanel=function(el){_fp(el);if(!(TOUCH.dev||mobSmall()))return;const p=el&&el.querySelector&&el.querySelector('.panel');if(!p)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const z=parseFloat(p.style.zoom||'1');
    if(z<.9){p.style.zoom='.9';el.classList.add('scrolly');}}));};}
{const _su=setUI;setUI=function(html,cls){const el=_su(html,cls);if(el&&(TOUCH.dev||mobSmall()))requestAnimationFrame(()=>{
    if(el.scrollHeight>el.clientHeight+4)el.classList.add('scrolly');});return el;};}

applyMob();mobPX();
