'use strict';
// Exercise shipping code with deterministic timestamps. These are workload
// counts and simulation checks, not an estimate of FPS on physical hardware.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const old=path.resolve(__dirname,'../release98'),client=path.resolve(__dirname,'../dist/client');
const html=fs.readFileSync(path.join(client,'index.html'),'utf8');
const files=html.match(/wulin-[a-f0-9]{12}\.js/g);
assert.equal(new Set(files).size,1);assert(files.length>=2);assert(html.includes('V120.1 ·'));
const sha=crypto.createHash('sha256').update(fs.readFileSync(path.join(client,files[0]))).digest('hex');
assert(files[0].includes(sha.slice(0,12)));
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('o.window=o.self=o;', 'o.window=o.self=o;o.events={};o.addEventListener=(t,f)=>{(o.events[t]??=[]).push(f)};')
 .replace('TOUCH.reset=()=>{};', '')
 .replace('const x={id,textContent:', 'const x={id,firstElementChild:id==="#tcs"?{style:{}}:null,textContent:')
 .replace("const c=new Proxy({","const c=new Proxy({path80:null,");
const make=new Function('require','__dirname',setup+';return engine')(require,old);
function check(){
 assert.equal(__wl.version,120);assert.equal(__wl.patch,1);assert.equal(Stage120.mode,'120');
 const counts=[];
 for(const hz of [60,90,120,144]){
  Smooth120.rest();let frames=0;
  for(let i=0;i<hz*10;i++)frames+=Number(Smooth120.backdrop(i*1000/hz));
  counts.push(frames);assert(Math.abs(frames-300)<=1);
  assert(Smooth120.backdrop(10001));
 }
 dialog=(a,next)=>next?.();Land117.launch(6);assert(tcBattleActive());UI.innerHTML='';
 const game=battle,hero=player,hp=run.hp;
 const spans=(ms,count)=>{for(let i=0;i<count;i++)Smooth120.watch(ms)};
 const areas=[];
 for(const [w,h,d,touch] of [[390,844,3,true],[844,390,3,true],[768,1024,2,true],[1440,900,2,false],[3840,2160,1,false]]){
  innerWidth=w;innerHeight=h;devicePixelRatio=d;TOUCH.dev=touch;QUAL='high';SET.adapt97=true;resize();
  const world=[W,H,PX,LW,LH,VW,VH],start=cv.width*cv.height;
  spans(16.67,60);spans(68,1);spans(16.67,65);assert.equal(render120,0);
  document.hidden=true;spans(43,60);document.hidden=false;
  battle.paused=true;spans(42,80);battle.paused=false;
  assert.equal(render120,0);
  spans(33,80);assert.equal(render120,2);assert.equal(game,battle);assert.equal(hero,player);assert.equal(hp,run.hp);
  const end=cv.width*cv.height;
  assert(end<start);areas.push([w,h,start,end]);
  assert.deepEqual(world,[W,H,PX,LW,LH,VW,VH]);assert(!size119());
  spans(16.67,180);assert.equal(render120,2);
  spans(16.67,620);assert.equal(render120,0);assert.equal(cv.width*cv.height,start);
  SET.adapt97=false;spans(38,84);assert.equal(render120,0);assert.equal(cv.width*cv.height,start);
 }
 // The movement state changes immediately. A batch of pointer events performs
 // just one DOM update and no read after writing the floating joystick position.
 const tasks=[];requestAnimationFrame=f=>tasks.push(f);const tick=()=>tasks.splice(0).forEach(f=>f(1));
 const z=TC.querySelector('#tcz'),st=TC.querySelector('#tcs');
 st.getBoundingClientRect=()=>{throw Error('synchronous reflow')};
 audioInit=()=>{};TOUCH.dev=true;devicePixelRatio=3;T_BOX=[];SET.adapt97=true;
 const finger=(x,y)=>({clientX:x,clientY:y,pointerId:78,preventDefault(){}});
 for(const [w,h,l,r,b] of [[390,844,0,0,34],[844,390,47,47,21]]){
  innerWidth=w;innerHeight=h;resize();Object.assign(safe73,{l,r,b,t:0});
  for(const left of [false,true])for(const roam of [false,true]){
   SET.left97=left;SET.roam97=roam;TOUCH.reset();tick();
   const p=pads119(w,h,safe73,SET),x=left?w-r-p.mid:l+p.mid,y=h-b-p.stickBottom;
   z.onpointerdown(finger(x,y));assert(!TOUCH.on);
   for(let n=0;n<40;n++)for(const f of events.pointermove)f(finger(x+(left?-n:n),y));
   assert.equal(TOUCH.mx,left?-1:1);assert.equal(tasks.length,1);tick();
   assert(st.firstElementChild.style.transform.startsWith('translate3d('));
   for(const f of events.pointercancel)f({...finger(x,y),type:'pointercancel'});
   assert(!TOUCH.on);assert.equal(st.firstElementChild.style.transform,'');
  }
 }
 // Quick key press and release between two render frames is consumed once.
 TOUCH.dev=false;uiKey=null;player.dashCd=0;player.dashT=0;player.needRelease=false;
 const key=(type,code)=>events[type].forEach(fn=>fn({type,code,preventDefault(){},stopImmediatePropagation(){}}));
 key('keydown','Space');key('keyup','Space');assert(!keys.Space&&dash120);
 updateBattle(1/60);assert(player.dashT>0&&dash120===null);
 key('keydown','ShiftLeft');key('keyup','ShiftLeft');assert(dash120);
 events.blur.forEach(f=>f({type:'blur'}));assert.equal(dash120,null);
 assert.equal(battle,game);assert.equal(wlErrList().length,0);
 return {counts,areas}
}
try{
 const x=make('?land=6'),r=x.call('('+check.toString()+')()');
 console.log('V120.1 logical frame tests: menu draws / 10 s at 60/90/120/144 Hz',r.counts);
 console.log('Screen pixels before/under sustained load, fixed world, recovery, touch, quick dash',r.areas)
}catch(e){console.error(String(e),e.stack.split('\n').filter(l=>l.length<220).slice(0,12));process.exitCode=1}
