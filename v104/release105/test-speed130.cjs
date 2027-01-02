'use strict';
// V130 regression gates. Test frame counts & allocations, never infer device FPS.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const client=path.resolve(__dirname,'../dist/client'),old=path.resolve(__dirname,'../release98');
const read=k=>fs.readFileSync(path.join(client,k),'utf8').replace(/\r\n/g,'\n');
const html=read('index.html'),name=/src="\.\/(wulin-[a-f0-9]{12}\.js)"/.exec(html)[1],js=read(name);
const packs=JSON.parse(/const P=(\{.*?\}),where=/.exec(js)[1]);
const preload=JSON.parse(/,l=h\?(\[.*?\]):/.exec(html)[1]);
assert.deepEqual(preload,['front','skin'].map(k=>'art105/pack/'+packs[k][0]));
const size=preload.reduce((n,k)=>n+Buffer.byteLength(read(k)),0),first=size+Buffer.byteLength(html)+Buffer.byteLength(js);
assert(size<1500000&&first<6300000,'首屏资源预算超标');
assert(html.indexOf('id="boot"')<4096&&html.indexOf('id="bootLabel"')<32768);
assert(!html.includes('ink80-0.webp')&&html.includes('V130 ·'));
const data=JSON.parse(/^const SPRITE_DATA=(\{.*\});$/m.exec(js)[1]);
const retired=Object.values(data).filter(v=>v.rig130);
assert.equal(retired.length,352);assert(retired.every(v=>!v.src&&v.n>0&&v.fw&&v.fh));
const h5=require('./h5-130.cjs')(html,js);
assert(!h5.page.includes('art105/pack/')&&h5.script.includes('host=false;'));
for(const p of h5.files)assert(fs.existsSync(path.join(client,p)),p);
console.log('V130 首屏 HTML + JS + 标题两包（未压缩）',first,'bytes，H5 素材清单',h5.files.size);
// Use the released harness to verify all old animation aliases and hot paths.
const base=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0];
const engine=new Function('require','__dirname',base+';return engine')(require,old);
function work(){
 let count=0;
 for(const [k,v] of Object.entries(SPRITE_DATA))if(v.rig130){Art74.register(k,v);count++}
 v3Recolor();
 for(const s of Object.values(SPR))if(s.rig130)assert(s.fr.length===s.n&&Art74.actors[s.actor130]);
 for(const k in EVIS)assert(SPR[EVIS[k].w],k);
 const b={},other={},allocated=new Set();
 for(let frame=0;frame<600;frame++){
  const {G,free}=Speed130.grid(b);assert.equal(G.size,0);
  for(let k=-32;k<32;k++){
   const c=free.pop()||[];assert.equal(c.length,0);
   c.push(k,frame);allocated.add(c);G.set(k,c)
  }
  if(frame%30===0)assert.equal(Speed130.grid(other).G.size,0);
  assert.deepEqual(G.get(-5),[-5,frame])
 }
 assert.equal(allocated.size,64);
 for(const mode of [0,1,2]){
  const a=Array.from({length:83},(_,i)=>({i,life:(i%15)/10,x:i,y:2*i,vx:i/3,vy:i*.1,ring:i%4===0}));
  let ref=a.map(v=>({...v}));
  for(let f=0;f<100;f++){
   const dt=f%3?.016:.031;
   ref=ref.filter(v=>{v.life-=dt;if(mode===1&&!v.ring){v.x+=v.vx*dt;v.y+=v.vy*dt;v.vx*=.92;v.vy*=.92}if(mode===2)v.y-=dt*38;return v.life>0});
   Speed130.age(a,dt,mode);assert.equal(JSON.stringify(a),JSON.stringify(ref))
  }
 }
 const desk={enemies:[],ebul:[],parts:[],atks:[]};
 Perf85.reset();
 for(let i=0;i<500;i++){
  Perf85.begin(desk);
  assert(Perf85.walk(LC,()=>{},Math.floor(i/12)%32,0,0,40,false,(i%12+.1)*Math.PI/6,1,1,0));
 }
 return [count,allocated.size]
}
function stress130(){
 dialog=(a,next)=>next?.();Land117.launch(6);UI.innerHTML='';
 const spans=(ms,n)=>{while(n-->0)Smooth120.watch(ms)};
 const out=[];
 for(const [w,h,d,touch] of [[1920,869,1,false],[390,844,3,true],[844,390,3,true],[1366,768,1,false]]){
  innerWidth=w;innerHeight=h;devicePixelRatio=d;TOUCH.dev=touch;QUAL='high';SET.adapt97=true;resize();
  const a=[W,H,LW,LH,PX,VW,VH,run.hp,battle.time],base=cv.width*cv.height;
  spans(16.67,40);spans(800,1);spans(16.67,1);spans(400,2);assert.equal(render120,0);
  battle.paused=true;spans(520,4);battle.paused=false;spans(520,2);assert.equal(render120,0);
  document.hidden=true;spans(900,5);document.hidden=false;spans(3500,10);assert.equal(render120,0);
  spans(630,3);assert.equal(render120,2);Perf85.begin(battle);assert(Perf85.busy&&Perf85.save);
  assert.deepEqual(a,[W,H,LW,LH,PX,VW,VH,run.hp,battle.time]);
  const load=cv.width*cv.height;assert(load<=base);
  spans(760,4);assert.equal(render120,2);spans(16,750);assert.equal(render120,0);assert.equal(cv.width*cv.height,base);
  SET.adapt97=false;spans(640,6);assert.equal(render120,0);SET.adapt97=true;out.push([w,h,base,load])
 }
 return out
}
const instance=engine('?stage=4');
assert.deepEqual(JSON.parse(instance.call('JSON.stringify(('+work.toString()+')())')),[352,64]);
const slow=engine('?land=6');
console.log('持续超长帧、降档与恢复',slow.call('('+stress130.toString()+')()'));
assert.deepEqual(slow.log,[]);assert.deepEqual(instance.log,[]);
// Run real loader and boot code with a deliberately delayed atlas and fast local fake images.
async function startup(host){
 const asked=[],hold=[],buttons=[],img=[],seen=[],raf=[];
 const setup=base.replace('const context=vm.createContext(o);','init(o);const context=vm.createContext(o);')
  .replace('TOUCH.reset=()=>{};sfx=()=>{};fadeFx=()=>{};showTitle()','sfx=()=>{};fadeFx=()=>{};')
  .replace('return {call,storage,log}','return {call,storage,log,o}');
 const init=o=>{
  o.document.styleSheets=[];o.location.protocol='https:';o.location.hostname=host;
  o.WLStart={done(){seen.push('menu')},progress(){},fail(e){throw e}};
  o.ImageData=class{constructor(data,width,height){Object.assign(this,{data,width,height})}};
  o.performance={now:()=>42,mark:n=>seen.push(n)};
  o.requestAnimationFrame=f=>raf.push(f);o.requestIdleCallback=()=>{};
  o.setTimeout=(f,n)=>{if(n<9)return setTimeout(f,0);if(n===28000)o.expire=f};
  o.clearTimeout=t=>clearTimeout(t);
  o.URL={createObjectURL:()=> 'blob:local/'+img.length};
  const create=o.document.createElement;
  o.document.createElement=tag=>{
   const el=create(tag);el.tagName=tag.toUpperCase();
   if(tag==='button')buttons.push(el);
   if(tag==='canvas')el.toDataURL=()=>'data:image/png;base64,AA==';
   return el
  };
  o.document.head.appendChild=n=>{
   if(n.tagName!=='SCRIPT')return n;
   const k=n.src.split('/').at(-1).split('-')[0];asked.push(k);
   const fire=()=>{(o.WLP105??={})[k]=Object.fromEntries(packs[k].slice(1).map(path=>[path,'AA==']));n.onload()};
   if(k==='ink3')hold.push(fire);else queueMicrotask(fire);return n
  };
  o.Image=class{
   constructor(){this.handlers={};this.width=this.height=40}
   addEventListener(k,f){(this.handlers[k]??=[]).push(f)}
   get src(){return this.path||''}
   set src(v){this.path=v;img.push(v);const fire=()=>{
    this.complete=true;this.naturalWidth=this.naturalHeight=120;this.onload?.();
    for(const f of this.handlers.load||[])f()
   };if(v.endsWith('ink80-3.webp'))hold.push(fire);else queueMicrotask(fire)}
  }
 };
 const e=new Function('require','__dirname','init',setup+';return engine')(require,old,init)('?perf=1');
 await e.call('bootWulin()');
 assert.equal(e.call('state'),'title');assert(seen.includes('menu'));
 assert.deepEqual(asked,host==='raw.githack.com'?['front','skin']:[]);
 if(host!=='raw.githack.com')assert.deepEqual(img.filter(u=>u.startsWith('./')),['./art105/hero-title.webp','./art105/bg-title.webp']);
 e.call('let calls130=0;Speed130.wait(()=>calls130++);Speed130.wait(()=>calls130+=10)');
 assert.equal(hold.length,1);assert(e.call('Speed130.stopping&&Speed130.blocked&&!battle'));
 e.o.expire();await new Promise(r=>setTimeout(r,5));
 const retry=buttons.find(b=>b.textContent==='重试');assert(retry);retry.click();hold[0]();
 await e.call('Speed130.prepare()');await new Promise(r=>setTimeout(r,0));
 assert(e.call('!Speed130.stopping&&!Speed130.blocked&&calls130===1'));
 assert(e.call('MONS.every(m=>SPRITE_DATA[m.k+"_run"].src)'));
 assert.equal(e.call('wlErrList().length'),0);
 assert.equal(asked.length,new Set(asked).size);
 assert.deepEqual(e.log,[])
}
(async()=>{await startup('raw.githack.com');await startup('demo.test');console.log('V130 启动、超时重试、重复点击、敌人动画和队列复用通过')})().catch(e=>{console.error(e);process.exitCode=1});
