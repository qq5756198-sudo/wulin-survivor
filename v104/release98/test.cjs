'use strict';
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=k=>fs.readFileSync(path.resolve(__dirname,'..','dist','client',k),'utf8');
const name=read('index.html').match(/src="\.\/(wulin-[a-f0-9]+.js)"/)[1];
const bundle=read(name).replace('bootWulin().catch(window.WLStart.fail);','');
const noop=()=>{};
function engine(search='?stage=5',seed={}){
 const storage=new Map(Object.entries(seed)),log=[];
 const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const c=new Proxy({getImageData:()=>({data:new Uint8ClampedArray(32*32*4)}),measureText:()=>({width:20}),createRadialGradient:()=>c,createLinearGradient:()=>c,addColorStop:noop,createPattern:()=>c},{get:(o,k)=>k in o?o[k]:noop});
 const nodes=new Map();
 function node(id=''){
  const children=new Map();
  const x={id,textContent:'',tagName:'DIV',style:{setProperty:noop,removeProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},dataset:{},children:[],clientWidth:780,clientHeight:350,isConnected:true,
    getBoundingClientRect:()=>({x:0,y:0,width:200,height:100,left:0,top:0,right:200,bottom:100}),getContext:()=>c,toDataURL:()=>'',getAttribute:()=>null,hasAttribute:()=>false,setAttribute:noop,removeAttribute:noop,blur:noop,focus:noop,remove:noop,append:noop,appendChild:q=>q,replaceChildren:noop,insertBefore:noop,insertAdjacentHTML:noop,addEventListener(t,f){this['on'+t]=f},removeEventListener:noop,closest:()=>null,contains:()=>false,
    querySelector(k){if(!children.has(k))children.set(k,node(k));return children.get(k)},
    querySelectorAll(k){return ['[data-pick]','[data-kit]','[data-jump]'].includes(k)?[0,1,2].map(i=>{const n=this.querySelector(k+i);n.dataset={pick:String(i),kit:String(i),jump:['4','5','52'][i]};return n}):[]},
    click(){if(!this.disabled)this.onclick?.({target:this,preventDefault:noop,stopPropagation:noop})},
    set innerHTML(s){this.html=s;if(id==='ui'){this.firstElementChild=s?node('wrapper'):null;if(s)this.firstElementChild.html=s}},
    get innerHTML(){return this.html||''}
   };
  return x
 }
 const doc={body:node(),head:node(),documentElement:node(),createElement:()=>node(),createElementNS:()=>node(),createTextNode:()=>node(),addEventListener:noop,removeEventListener:noop,getElementById(k){if(['dm','ni','cn','wlErrDot','saveMsg97'].includes(k))return null;if(!nodes.has(k))nodes.set(k,node(k));return nodes.get(k)},querySelector:()=>null,querySelectorAll:()=>[],fonts:{}};
 let rand=930;
 const M=Object.create(Math);M.random=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296);
 const o={MutationObserver:class{observe(){}},Path2D:class{constructor(){}addPath(){}moveTo(){}lineTo(){}arc(){}arcTo(){}ellipse(){}rect(){}roundRect(){}bezierCurveTo(){}quadraticCurveTo(){}closePath(){}},ResizeObserver:class{observe(){}},document:doc,localStorage,sessionStorage:localStorage,Math:M,alert:noop,confirm:()=>true,requestAnimationFrame:noop,cancelAnimationFrame:noop,addEventListener:noop,removeEventListener:noop,setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,location:{search,host:'example.test',href:'https://example.test/'+search,pathname:'/'},URL,URLSearchParams,navigator:{userAgent:'test'},innerWidth:1280,innerHeight:720,devicePixelRatio:1,performance,Date,Blob,Image:class{},Audio:class{addEventListener(){}load(){}pause(){}},screen:{width:1280,height:720},getComputedStyle:()=>({getPropertyValue:()=>'',paddingTop:'0'}),matchMedia:()=>({matches:false,addEventListener:noop,addListener:noop}),console:{...console,error:(...a)=>log.push(a.join(' '))},atob,btoa,crypto,TextDecoder,TextEncoder,structuredClone,assert};
 o.window=o.self=o;const context=vm.createContext(o);
 function call(s){return vm.runInContext(s,context,{filename:'game98',timeout:20000})}
 call(bundle);
 call('TOUCH.reset=()=>{};sfx=()=>{};fadeFx=()=>{};showTitle()');
 return {call,storage,log}
}
function pilot(kit,mode='contact'){
 const a=engine('?stage=test');
 const result=a.call(`
  const press98=k=>UI.firstElementChild.querySelector(k).click();
  press98('[data-kit]${kit}');press98('[data-jump]2');press98('.next98');tUse();
  let checks=[],original=battle,sec=0;
  for(let j=0;j<60*180&&battle===original;j++){
   const b=battle,e=b.a84.e,z=b.a98;
   if(b.dead||b.won)break;
   if(z.frozen)press98('#skip98');
   if(b.paused||state!=='battle')break;
   if(z.sky){const o=z.suns.find(o=>!o.got);if(o){player.x=o.x;player.y=o.y;if(z.near&&j%48===0)ultFire()}}
   else if('${mode}'==='contact'){player.x=e.x-60;player.y=e.y+14}
   player.inv=1;updateBattle(1/60);
   if(j%1800===0)checks.push([Math.round(b.time),Math.round(e.hp),e.maxHp,z.phase,z.lock,z.stolen]);
   if(ultReady()&&!z.sky)ultFire();
   sec=b.time
  }
  [S.maxHp,S.dmg,checks,Math.round(sec),original.won,wlErrList().map(e=>[e.site,e.msg]).slice(0,3)]
 `);
 console.log('balance',kit,JSON.stringify(result),a.log.slice(-2));
}
function story(){
 const baseline={wlxcz_best:'{"wins":10}',wlxcz_meta:'{"rep":87}',wlxcz_stcur:'{"f":12}'};
 const a=engine('?stage=5',baseline);
 const res=a.call(`
  const click98=k=>UI.firstElementChild.querySelector(k).click();
  const btn98=()=>click98('.next98'),skip98=()=>click98('#skip98');
  const fights98=[],floors98=new Set();
  function trial98(){
   const key=Chapter98.current(),b=battle,z=b.a98,e=b.a84.e;
   assert.equal(state,'battle');
   assert.equal(b.floor,45+run.a98.i);assert.equal(z.key,key);
   fights98.push(key);
   for(let i=0;i<1450&&battle===b;i++){
    if(z.frozen){skip98();assert(!b.paused)}
    if(b.paused)throw Error(key+' paused '+state+' '+UI.innerHTML.slice(0,100));
    player.inv=2;
    if(z.objs.length&&i===0){e.hp=-1;killEnemy(e);assert(!e.dead)}
    if(z.key==='gun'&&i===190)for(const gun of z.objs)if(!gun.dead)killEnemy(gun);
    if(z.key==='hold'){player.x=player.y=0}
    if(z.key==='archive'||z.key==='cages'||z.key==='court'){
     const o=z.objs.find(o=>!o.got);if(o&&i>160){player.x=o.x;player.y=o.y;player.dashT=.3}
    }
    if(z.sky&&i>380){
     const o=z.suns.find(o=>!o.got);
     if(o){player.x=o.x;player.y=o.y;if(z.near){assert(ultReady());keys.KeyE=true}}
    }
    if(i>195&&!e.dead&&z.key!=='hold'){
     e.hp-=1e6;
     if(e.hp<=0)killEnemy(e)
    }
    if(i===150){Chapter98.ground(b);if(z.white||z.shadow)Chapter98.actor(b,e)}
    updateBattle(1/60);keys.KeyE=false
   }
   assert.equal(b.won,true,key+' victory');
   assert.notEqual(battle,b,key+' exit');
   if(z.white){assert.equal(z.stolen,7);assert.equal(z.phase,3)}
   if(z.shadow)assert.equal(z.phase,3)
  }
  for(let n=0;n<88&&!bestGet().free98;n++){
   const key=Chapter98.current();floors98.add(run.a98.i);
   if(Plot98[key])skip98();
   else if(key==='loot')click98('[data-pick]0');
   else if(Chapter98.tasks[key]){btn98();trial98()}
   else btn98()
  }
  assert.equal(floors98.size,9);
  assert.equal(bestGet().floor,53);assert.equal(bestGet().free98,1);
  assert.equal(Act84.read('wlxcz_act5_progress'),null);
  assert.equal(run.a98.coins,0);assert.equal(run.a98.choices.length,7);
  btn98();assert(UI.firstElementChild.html.includes('封印深处'));skip98();
  assert.equal(state,'title');
  [fights98,wlErrList().map(e=>[e.site,e.msg]).slice(0,7)]
 `);
 console.log('story',res,a.log.slice(-3));assert.equal(res[0].length,9);
 assert.deepEqual(Object.fromEntries(a.storage),baseline);assert.equal(res[1].length,0);
}
function profiles98(){
 const seed={'v121.wlxcz_best':JSON.stringify({routes:[0,1,2],floor:44,act4:1,champion84:1})};
 const lab=engine('?stage=4');
 const start=lab.call("assert.equal(run.act,4);JSON.stringify(run)");
 seed['v121.wlxcz_act4']=start;seed['v121.wlxcz_meta']='{"rep":415}';
 const migrate=engine('',seed);
 migrate.call(`
   assert.equal(state,'title');
   assert.equal(Chapter98.entry(),'第五幕 · 向天问罪');
   Chapter98.resume();assert.equal(run.act,5);assert(run.legacy98);
   const pressX=k=>UI.firstElementChild.querySelector(k).click();
   pressX('#skip98');pressX('.next98');pressX('#skip98');pressX('[data-pick]1');pressX('#skip98');
   assert.equal(Chapter98.current(),'gun');assert.equal(run.a98.choices.length,1);
   pressX('#exit98');assert.equal(state,'title');
 `);
 assert.equal(migrate.storage.get('v121.wlxcz_act4'),start);
 const reload=engine('',Object.fromEntries(migrate.storage));
 reload.call(`
   Chapter98.resume();assert.equal(Chapter98.current(),'gun');assert.equal(run.a98.choices.length,1);
   const pressX=k=>UI.firstElementChild.querySelector(k).click();
   const lastHp=run.hp;pressX('.next98');run.hp=0;gameOver();assert.equal(state,'over');
   pressX('.next98');assert.equal(run.hp,lastHp);assert.equal(Chapter98.current(),'gun');
   assert.equal(run.a98.choices.length,1);assert.equal(bestGet().free98,undefined);
   assert.equal(metaGet().rep,415);
 `);
 const campaign=engine('',{...seed,'v121.wlxcz_best':'{"routes":[0,1,2],"act4":1}'});
 campaign.call(`
   Act84.resume();run.a84.next=8;run.pos=run.map[8][0];run.level=43;run.skills.taiji=5;
   startBattle('boss');battle.a84.allow=true;battle.a84.e.dead=true;battle.won=true;
   Act84.reward(battle);assert(bestGet().champion84);assert.equal(state,'over');
   assert(UI.innerHTML.includes('进入第五幕'));UI.firstElementChild.querySelector('#after84').click();
   assert.equal(Chapter98.current(),'job');assert.equal(run.skills.taiji,5);assert.equal(run.level,43);assert.equal(run.act,5);
 `);
 for(const d of [migrate,reload,campaign])assert.deepEqual(Array.from(d.call('wlErrList().map(o=>o.at+o.msg)')),[]);
 const failure=engine('?stage=52');
 failure.call(`
   assert.equal(Chapter98.current(),'white');
   UI.firstElementChild.querySelector('.next98').click();
   for(let i=0;i<5000&&state==='battle';i++)updateBattle(1/60);
   assert.equal(state,'over','standing still should lose to the chair');assert(!bestGet().free98);
   UI.firstElementChild.querySelector('.next98').click();assert.equal(run.hp,S.maxHp);assert.equal(Chapter98.current(),'white');
 `);
 assert.equal(failure.storage.size,0);
 console.log('OK: fourth-act handoff, legacy champion, reload, retry, direct duel, lab isolation');
}
function test(){profiles98();story();for(let n=0;n<3;n++)pilot(n)}
try{test()}catch(e){console.error(e.stack.split('\n').map(x=>x.slice(0,235)).slice(0,14).join('\n'));process.exitCode=1}
