// V130. Menu, story and the first fight have separate deadlines. The simulation is
// synchronous once admitted. No progress is stored and no gameplay RNG is consumed.
const Speed130=(()=>{
 const sheets=['hero-rig','fx','fx2','objs','props','moves110'];
 const queued=new Map(),critical=new Set(sheets),pools=new WeakMap();
 const diagnostic=/[?&]perf=1(?:&|$)/.test(location.search);
 let enabled=false,armed=false,ready=false,batch=null,gate=null,veil=null,badge=null;
 let progress=0,total=0,menuAt=0,fightAt=0,sampleAt=0,ticks=0,slow=0,prev=0;
 const mark=name=>{try{performance.mark?.('wl-'+name)}catch{}return Math.round(performance.now())};
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const quiet=f=>{if(typeof requestIdleCallback==='function')requestIdleCallback(f,{timeout:180});else setTimeout(f,24)};
 function request(im,name){
  if(!armed&&critical.has(name)){queued.set(name,im);return}
  Art105.load(im,'./art105/'+name+'.webp')
 }
 // The navbar and title illustrations are the only art requested before the first menu.
 // Give a stalled host a short head start, then paint the usable text controls regardless.
 async function front(){
  enabled=true;mark('code');
  const jobs=['hero-title','bg-title'].map(n=>Art105.loaded(img105(n)));
  if(Art105.host)jobs.push(Art105.pack('skin'),Art105.pack('front'));
  await Promise.race([Promise.all(jobs).catch(()=>{}),delay(950)])
 }
 let cpu=0,peak=0;
 function resetMeter(){prev=ticks=slow=peak=cpu=sampleAt=0}
 function stats(now=performance.now()){
  if(!badge)return;
  const suffix=ticks&&now>sampleAt?'　'+Math.round(1000*ticks/(now-sampleAt))+' FPS　长帧 '+slow+
   '\n主线程 '+(cpu/ticks).toFixed(1)+' ms　峰值 '+Math.round(peak)+' ms　降档 '+render120:'';
  badge.textContent='菜单 '+(menuAt||'—')+' ms　战备 '+(fightAt||'…')+(fightAt?' ms':'')+suffix;
  ticks=slow=cpu=peak=0;prev=sampleAt=now
 }
 function tick(now,shown,work){
  if(!badge)return;
  if(!shown||!battle||battle.paused||state!=='battle'||document.hidden){
   if(prev){resetMeter();stats(now);resetMeter()}return
  }
  if(!prev||now<=prev||now-prev>2400){resetMeter();sampleAt=prev=now;return}
  if(now-prev>50)slow++;
  cpu+=work;peak=Math.max(work,peak);prev=now;ticks++;
  if(now-sampleAt>=1500)stats(now)
 }
 function visible(){
  menuAt=mark('menu');
  if(diagnostic){
   badge=document.createElement('output');
   badge.style.cssText='position:fixed;top:max(4px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);font:11px/1.5 monospace;color:#fff3c9;background:#100e17d9;padding:2px 6px;z-index:99999;pointer-events:none;white-space:pre;text-align:center';
   document.body.appendChild(badge);stats();resetMeter()
  }
 }
 function notify(){
  if(veil)veil.status.textContent='正在准备擂台　'+Math.min(progress,total)+' / '+total
 }
 function overlay(){
  if(veil)return;
  const box=document.createElement('div'),status=document.createElement('span'),btn=document.createElement('button');
  box.id='ready130';box.setAttribute('role','status');
  box.style.cssText='position:fixed;inset:0;z-index:2147483600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:#ffe2a3;background:#0b0912dd;font:600 16px/1.7 WLPix,system-ui;letter-spacing:.08em;touch-action:none';
  btn.className='btn';btn.hidden=true;btn.style.display='none';
  box.append(status,btn);document.body.appendChild(box);veil={box,status,btn,prior:UI.inert};UI.inert=true;
  notify()
 }
 function failed(err){
  if(!veil)return;
  veil.status.textContent=navigator.onLine===false?'网络已断开，联网后重试':'擂台资源还没加载完';
  const b=veil.btn;b.hidden=false;b.style.display='';b.textContent='重试';b.focus?.({preventScroll:true});
  b.onclick=()=>{b.hidden=true;b.style.display='none';notify();attempt()};
  if(diagnostic)console.warn('战斗资源',err)
 }
 function attempt(){
  if(!gate||gate.waiting)return;
  const my=gate;my.waiting=true;
  prepare().then(()=>{
   if(gate!==my)return;
   gate=null;UI.inert=veil.prior;veil.box.remove();veil=null;last=performance.now();
   if(my.node===UI.firstElementChild&&my.run===run)my.done()
  },err=>{if(my===gate){my.waiting=false;failed(err)}})
 }
 function wait(done){
  if(!enabled||ready)return false;
  if(gate)return true;
  gate={done,run,node:UI.firstElementChild};overlay();attempt();return true
 }
 // Limit work after the first paint. Optional display assets never stall the arena.
 function later(){
  if(!Art105.host)return;
  (async()=>{for(const k of ['font','kai']){
   if(navigator.connection?.saveData||document.hidden||battle)return;
   await Art105.pack(k).catch(()=>{})
  }})()
 }
 function preheat(){
  const list=[['slash','iron'],['star','gold'],['burst','gold'],['burst','sun'],['rim','danger']];
  function step(){
   if(!list.length||battle||document.hidden||!Fx105.ready())return;
   const [n,k]=list.shift();
   if(FXM105[n])try{Fx105.tex(n,k)}catch{}
   if(list.length)quiet(step)
  }
  quiet(step)
 }
 let atlas=null;
 function sprites(){
  if(!atlas)atlas=loadSprites().then(finishSprites).catch(e=>{atlas=null;throw e});
  return atlas
 }
 function finishSprites(){
  try{
   const root=document.documentElement.style;
   root.setProperty('--hero-face','url('+heroPortrait().toDataURL()+')');
   root.setProperty('--shop','url('+SPRITE_DATA.shop.src+')');
   installIcons()
  }catch(e){wlErr(e,159)}
 }
 function prepare(){
  if(ready)return Promise.resolve();
  if(batch)return batch;
  armed=true;mark('warm');
  for(const [name,im] of queued)request(im,name);
  queued.clear();
  const jobs=[sprites(),...sheets.map(n=>Art105.loaded(img105(n)))];
  if(Art105.host){
   // Resolve UI icons and dialogue art independently of the battle gates.
   Art105.pack('icon').catch(()=>{});
   if(!navigator.connection?.saveData)Art105.pack('face').catch(()=>{})
  }
  for(const p of Skin126.preload())p.catch(()=>{});
  progress=0;total=jobs.length;notify();
  const token={};active=token;
  let timer;
  batch=Promise.race([Promise.all(jobs.map(p=>p.then(()=>{if(active===token){progress++;notify()}}))),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('等待资源超时')),28000)})])
   .then(()=>{ready=true;fightAt=mark('ready');stats();resetMeter();preheat();quiet(later)})
   .finally(()=>{clearTimeout(timer);if(active===token){active=null;batch=null}});
  return batch
 }
 let active=null;
 function warm(){
  if(!enabled||ready)return;
  prepare().catch(()=>{})
 }
 function afterPaint(){
  // A tap can promote this immediately on a slow device.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(Prologue115.ready()&&!run)Prologue115.warm(0);
   warm();
   if(!landDemo117&&!labRoute98&&!demo116)quiet(()=>{if(!battle&&(!run||run.act===1))Stage120.warm(Land117.places[0])})
  }))
 }
 // Bucket keys, traversal and member order deliberately match the old collision pass.
 function grid(b){
  let p=pools.get(b);
  if(!p){p={G:new Map(),free:[]};pools.set(b,p)}
  else{for(const c of p.G.values()){c.length=0;p.free.push(c)}p.G.clear()}
  return p
 }
 function age(list,dt,mode=0){
  let w=0;
  for(let i=0;i<list.length;i++){
   const v=list[i];v.life-=dt;
   if(mode===1&&!v.ring){v.x+=v.vx*dt;v.y+=v.vy*dt;v.vx*=.92;v.vy*=.92}
   else if(mode===2)v.y-=dt*38;
   if(v.life>0)list[w++]=v
  }
  list.length=w
 }
 return {request,front,prepare,visible,afterPaint,warm,wait,grid,age,tick,resetMeter,
  retry(){if(veil&&!veil.btn.hidden)veil.btn.click()},get diagnostic(){return diagnostic},get stopping(){return !!gate},
  get blocked(){return enabled&&!ready},get times(){return {menu:menuAt,ready:fightAt}}}
})();
