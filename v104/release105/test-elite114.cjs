'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../release98');
const harness=fs.readFileSync(path.join(root,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:120000');
const engine=new Function('require','__dirname',harness+';return engine')(require,root);
const fresh=()=>{
 const x=engine('?stage=4');
 x.call(`
 dialog=(q,next)=>next?.();battle=null;newRun();
 const reset114=(id,empty=false)=>{
  battle=null;state='map';Object.assign(run,{act:1,base:0,pos:run.map[4][0],route:0,line:{1:0,2:0,3:0},bossPick:{},boonDone:true,cqDone:true,xm:0,
   stat:{maxhp:0,dmg:0,cd:0,area:0,speed:0,crit:0,armor:0},dmgBonus:0,maxHpBase:1000,hp:1000,xx:{d:0,h:0,s:0,n:0},relics:[],skills:{wrench:1},teq:null,score2:0,crystals:2000,rank2:1,rvWins:0,flags:{}});
  run.rv={id:'ting',who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=['ting'];
  run.forms114={known:[id],eq:id};computeStats();sbCore('battle');battle.enemies=[];battle.time=1;
  player.x=player.y=0;player.inv=0;player.dx=1;player.dy=0;S.dodge=S.armor=0;TOUCH.on=false;
  for(const k of ['KeyD','KeyS','KeyA','KeyW','Space'])keys[k]=false;
  if(empty)return;
  for(const [x,y] of [[65,0],[120,6],[70,47],[150,-21],[-80,8],[210,0]]){
   const e=spawnEnemy('swarm',x,y);Object.assign(e,{x,y,hp:1e6,maxHp:1e6,armor:1,dmg:0,flash:0,kbx:0,kby:0});
  }
 };
 const Q=Elite114,none=(b,e)=>assert.equal(Q.idOf(b,e),-1);
 `);return x
};
function check(fn){
 const x=fresh();const out=x.call('('+fn.toString()+')()');
 assert.equal(x.call('wlErrList().length'),0,JSON.stringify(x.log).slice(0,430));assert.deepEqual(x.log,[]);return out
}
console.log('sources',check(()=>{
 assert.equal(new Set(Q.list.map(q=>q.n)).size,40);
 assert.equal(Q.list.filter(q=>q.dur).length,20);
 for(const r of new Set(Q.list.map(q=>q.role)))assert.equal(Q.list.filter(q=>q.role===r).length,8);
 let found=new Set();
 function paid(b,e){
  const id=Q.idOf(b,e);assert(id>=0,e?.name||e?.cfg?.n);found.add(id);
  run.forms114=Q.fresh();Q.learn({...b,won:false});assert.equal(run.forms114.known.length,0);
  Q.learn({...b,won:true,dead:true});assert.equal(run.forms114.known.length,0);
  Q.learn({...b,won:true});Q.learn({...b,won:true});assert.equal(run.forms114.eq,id);assert.deepEqual([...run.forms114.known],[id]);
  none({...b,team83:{}},e);none({...b,trial88:{}},e);none({...b,eliteFled:true},e);none({...b,rival:e},e)
 }
 const e={name:'四阶 · 裂锋',dead:true};paid({open78:e,first81:{paid:true},chest:{opened:true}},e);
 none({kind:'battle',rival:e},e);
 for(const [i,pool] of [EL1,EL2,EL3].entries()){
  for(const c of pool){
   const cfg=c.base!=null?ELITE2[c.base]:c;
   const x={cfg,dead:true,name:cfg.n};paid({kind:'elite',elite:x},x);
   none({kind:'boss',boss:x},x);none({kind:'battle',champ:x},x)
  }
 }
 for(const c of Act84.cfg){const v={name:c.n,dead:true},b={kind:c.i===8?'boss':'elite',elite:v,a84:{i:c.i,e:v}};
  if([0,4,5,8].includes(c.i))none(b,v);else paid(b,v)
 }
 for(const [key,c] of Object.entries(Chapter98.tasks)){
  const v={name:c[1],dead:true},b={kind:'elite',a98:{key},elite:v,a84:{i:c[4],e:v}};
  if(['white','shadow'].includes(key))none(b,v);else paid(b,v)
 }
 assert.equal(found.size,40);
 const old=run.forms114;delete run.forms114;assert(!Q.modern());assert(tBagHtml(true).includes('天 赋 囊'));run.forms114=old;
 const st={};run.forms114={eq:3,known:[0,3]};Q.route(run,st,{serial:1});
 run.forms114={eq:5,known:[0,5]};Q.route(run,st,{serial:1});assert.equal(st.routes114.ids.join(','),'0,3,5');
 Q.route(run,st,{serial:2});assert.equal(st.routes114.ids.join(','),'0,5');
 return found.size
}));
console.log('active skills',check(()=>{
 let n=0;
 for(const t of Q.list)for(const manual of [false,true]){
  reset114(t.id);const b=battle,o=b.enemies[0],p=player;
  const record=b.enemies.map(x=>x.hp);
  Q.tick(b,.02);assert(!b.q114);assert(b.enemies.every((x,k)=>x.hp===record[k]));
  tUse();const q=b.q114;assert(q,t.n);assert.equal(b.ready114,13);
  assert.equal(q.id,t.id);tUse();assert.equal(b.q114,q);
  for(let j=1;j<=130;j++){
   b.time=1+j*.05;keys.KeyS=j>=12&&j<24;keys.KeyA=j>=24&&j<36;keys.KeyW=j>=36&&j<48;
   if(j%6===0){CUR_SK=['hama','wrench','tanzhi','liumai','xianglong','dugu'][j/6%6];dmgEnemy(o,12,1,0,100);CUR_SK=null}
   if(j===6||j===48){p.ddx=1;p.ddy=0;Q.dash(b,p)}
   if(j===9)healAmt(40);
   if(j===5||j===27||j===81)Q.draw(LC,b);
   if(j===8&&manual)tUse();
   Q.tick(b,.05);assert(Number.isFinite(player.x+player.y+run.hp));assert(b.enemies.every(x=>Number.isFinite(x.hp)))
  }
  assert(!b.q114,t.n);assert(q.left>=-.01,t.n);
  assert([...q.paid.values()].every(v=>v<=q.one+.01));assert(q.paid.size>0,t.n);
  b.time=12.99;tUse();assert(!b.q114);b.time=13;tUse();assert(b.q114,t.n);n++
 }
 return n
}));
console.log('abilities',check(()=>{
 reset114(0);let b=battle,p=player;tUse();assert(p.x>100);b.time+=.2;tUse();assert.equal(p.x,0);
 reset114(0);b=battle;tUse();b.time+=2.1;Q.tick(b,.1);assert(player.x>100);
 reset114(3,true);tUse();assert(!battle.ready114);
 reset114(17);run.hp=400;tUse();assert.equal(run.hp,460);healAmt(900);assert.equal(battle.q114.fire,80);
 reset114(24);tUse();hurtBase(180);assert.equal(run.hp,920);assert(!battle.q114.guard);
 reset114(13);tUse();let u={x:20,y:0,dmg:140,r:5,life:2};assert(!Q.shield(u));assert.equal(u.dmg,40);assert.equal(battle.q114.absorb,100);
 reset114(27);tUse();for(let i=0;i<5;i++)assert(Q.shield({x:-20,y:0,dmg:1,r:5,life:2}));assert(!Q.shield({x:0,y:0,dmg:1,r:5,life:2}));
 reset114(34);battle.v68s={root:3};tUse();assert(!v68On('root'));
 reset114(28);b=battle;tUse();const q=b.q114,v=q.e;
 v.x=400;assert.equal(densest(410),q.shade);let before=v.hp;
 Q.weapons(b,()=>{V57A={};CUR_SK='anran';dmgEnemy(q.shade,50,1,0,0);const dealt=v.hp;assert(dealt<before);dmgEnemy(v,50,1,0,0);assert.equal(v.hp,dealt);V57A=null;CUR_SK=null});
 assert(!b.enemies.includes(q.shade));b.a98={phase:2};Q.tick(b,.1);assert(!b.q114);
 reset114(14);b=battle;b.paused=true;tUse();assert(!b.q114);b.paused=false;tUse();player.x=92;b.time+=.2;tUse();assert.equal(player.x,0);
 assert(!Q.change(3));state='map';assert(!Q.change(3));run.forms114.known.push(3);assert(Q.change(3));assert(Q.library(true).includes('万虫归巢'));
 const coins=run.crystals;Quest88.talent(['s9']);assert.equal(run.tbag.length,0);assert.equal(run.skills.wrench,2);
 run.pos.done=true;run.route=null;cycle78.assign(run);Save97.checkpoint();assert.equal(Save97.saved().r.forms114.eq,3);run.forms114=Q.fresh();Save97.resume();assert.equal(Q.equip().id,3);
 return 'cooldown, caps, shadow, return, eligibility, skill and save'
}));
console.log('real combat loops',check(()=>{
 for(const t of Q.list){
  reset114(t.id);const b=battle;
  for(const k of ['dugu','xianglong','liumai','anran','hama','xixing','taiji','jiuyang','tanzhi']){run.skills[k]=3;b.skillT[k]=.2}
  player.inv=99;tUse();
  for(let frame=0;frame<136;frame++){
    keys.KeyS=frame%40<12;keys.KeyD=frame%40>=12&&frame%40<23;
    keys.Space=frame===12;run.xp=0;        // 怪围得快了，杀得也快，别让升级页打断这一轮
    ubBase(.05);if(b.paused)break
  }
  assert(!b.q114,t.n);assert(Number.isFinite(run.hp+player.x+player.y),t.n);assert(b.enemies.every(e=>!e.shade114));
 }
 return 40
}));
console.log('reward panels',check(()=>{
 reset114(0);run.forms114=Q.fresh();const b=battle;
 b.won=true;b.chest={opened:true};b.first81={paid:true};b.open78={name:'裂锋',dead:true};endBattle();
 assert.equal(Q.equip().id,0);assert(UI.firstElementChild.innerHTML.includes('学会了 · 回身裂空斩'));
 const study=run.forms114;
 reset114(0);run.forms114=study;const v=battle;v.kind='elite';v.elite=v.enemies[0];v.elite.name='噬星族 · 骨刃统领';v.elite.cfg=EL1[0];v.elite.dead=true;v.won=true;endBattle();
 assert.equal(Q.equip().id,0);assert(run.forms114.known.includes(1));assert(UI.firstElementChild.innerHTML.includes('学会了 · 白骨刀身'));assert(Q.change(1));
 assert.equal(run.tStealQ.length,0);
 return 'opener, elite, keep or switch'
}));
