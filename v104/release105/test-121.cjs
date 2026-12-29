'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=__dirname;
const old=path.resolve(dir,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('const c=new Proxy({','const c=new Proxy({path80:null,').replace('timeout:20000','timeout:110000');
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const base={wlxcz_best:'{"wins":99}',wlxcz_meta:'{"rep":521}',wlxcz_act4:'abc','v121.wlxcz_meta':'{"rep":76}'};
const clean=x=>{assert.deepEqual(x.log,[]);assert.equal(x.call('JSON.stringify(wlErrList())'),'[]')};
function click(x,sel){x.call("UI.firstElementChild.querySelector("+JSON.stringify('#'+sel)+").click()")}
function pilot(){
 const b=battle,z=b.echo121;
 const {abs,cos,sin,hypot}=Math;
 for(let j=0;j<=1900&&state==='battle'&&!b.paused;j++){
  const p=player,o=z.locks.find(s=>!s.open),c=b.champ,time=b.time;
  const angle=time*1.9;

  const dx=o?o.x-p.x:c.x+cos(angle)*55-p.x,dy=o?o.y-p.y:c.y+sin(angle)*55-p.y;
  keys.KeyD=dx>18;keys.KeyA=dx< -18;keys.KeyW=dy< -18;keys.KeyS=dy>18;
  keys.Space=!!(!o&&j%101===42);
  if(j>4&&((!b.q114&&b.time>=(b.ready114||0))||b.q114&&b.time-b.q114.t>.36))tUse();
  if(j%13===1){Craft121.draw(LC,b);Echo121.front(LC,b)}
  updateBattle(1/30);
  if(!Number.isFinite(run.hp+p.x+p.y))throw Error('invalid health or pos')
 }
 for(const id of ['KeyD','KeyA','KeyS','KeyW','Space'])keys[id]=false;
 return {state,done:z.done,win:b.won,t:Math.round(b.time*10)/10,life:Math.ceil(run.hp),foe:Math.ceil(b.champ.hp),q:z.casts,locks:z.locks.filter(s=>s.open).length,k:b.kills,errors:wlErrList().slice(0,1)}
}

const harness114=fs.readFileSync(path.join(dir,'test-elite114.cjs'),'utf8').split("console.log('sources'")[0];
const fresh=new Function('require','__dirname',harness114+';return fresh')(require,dir);
function cases(){
 const C=Craft121;
 for(const [i,s] of C.styles.entries()){
  for(const k of s.k){reset114(0);run.skills[k]=1;assert.equal(C.selected(),i,k);assert(C.picker().includes(s.n))}
  for(const t of Q.list){
   reset114(t.id);const b=battle;run.skills[s.k[0]]=2;
   tUse();const q=b.q114;assert(q,t.n);assert.equal(q.ink121,i);assert(!C.change(i));
   let count=0,v;
   for(let f=1;f<=166;f++){
    b.time=1+f*.05;Q.tick(b,.05);C.tick(b,.05);
    if(b.art121){count++;v=b.art121;if(count===3||count===14)C.draw(LC,b)}
    assert(Number.isFinite(run.hp+player.x+player.y));assert(b.enemies.every(x=>Number.isFinite(x.hp)))
   }
   assert(count>0&&count<26,t.n+' '+s.n);
   assert.equal(v.i,i);assert(v.left>=-.001);assert([...v.paid.values()].every(n=>n<=q.one*.25));
   assert(!b.q114&&!b.art121);assert(!b.enemies.some(e=>e.shade114))
  }
 }
 reset114(0);run.skills={f_longxiao:1};assert(C.source(0)&&C.source(2));assert(!C.source(1));
 battle.paused=true;assert(C.change(2));assert(!C.change(1));battle.paused=false;
 tUse();battle.time+=.2;tUse();const b=battle,z=b.art121;
 assert.equal(z.i,2);
 for(let i=0;i<7;i++)b.ebul.push({x:40,y:0,r:6,dmg:9,vx:-38,vy:0,life:2});
 b.ebul.unshift({x:40,y:0,r:6,dmg:9,vx:-38,vy:0,life:2,boss:true});
 C.tick(b,.01);assert.equal(b.ebul.filter(q=>q.own).length,5);assert(!b.ebul[0].own);
 C.dodge(b);C.dodge(b);C.dodge(b);assert.equal(b.ready114,10);
 reset114(0);run.skills.xixing=1;run.hp=100;tUse();battle.time+=.1;tUse();C.tick(battle,.02);
 assert.equal(run.hp,130);C.tick(battle,.02);assert.equal(run.hp,130);
 reset114(0);run.skills.lingbo=1;tUse();battle.time+=.2;tUse();
 C.tick(battle,.02);assert(!battle.art121.pulses);player.y=70;battle.time+=.5;C.tick(battle,.02);assert.equal(battle.art121.mid.y,70);
 reset114(0);run.skills.xianglong=1;tUse();assert.equal(battle.q114.ink121,0);
 run.skills.taiji=1;battle.paused=true;assert(C.change(2));battle.paused=false;battle.time+=.3;tUse();assert.equal(battle.art121.i,0);
 return '40 x 4, 16 sources, fusion, return, reflect, healing and cooldown'
}
const sandbox=fresh();
console.log('V121',sandbox.call('('+cases.toString()+')()'));clean(sandbox);
const normal=boot('',base);assert.equal(normal.call('window.__wl.version'),121);
normal.call("newRun();Object.assign(run,{boonDone:true,scrollDone:true,cqDone:true,packDone:true});run.pos=run.map[0][0];run.pos.done=true;cycle78.assign(run);finishFloor82();run.forms114={known:[0],eq:0,ink121:2};run.skills.taiji=2;showRoute82()");
click(normal,'knock121');click(normal,'later121');assert(!normal.call('run.knock121'));
click(normal,'knock121');click(normal,'line1211');
normal.call("const s121=Save97.saved().r;assert.equal(s121.knock121.left,3);assert.equal(s121.knock121.id,1);assert.equal(s121.forms114.ink121,2);const ok121={won:true};Echo121.settle(ok121);Echo121.settle(ok121);Echo121.settle({won:false});Echo121.settle({won:true,trial88:true});assert.equal(run.knock121.left,2);Echo121.settle({won:true});Echo121.settle({won:true});assert.equal(run.knock121.left,0)");
for(const [k,v] of Object.entries(base))if(!k.startsWith('v121.'))assert.equal(normal.storage.get(k),v);
assert.equal(normal.call("metaGet().rep"),76);clean(normal);
const result=[];
for(let i=0;i<4;i++){
 const x=boot('?echo=1',base);
 x.call("const pilot=("+pilot.toString()+");");
 click(x,"school121"+i);click(x,"go121");
 assert.equal(x.call("Craft121.selected()"),i);
 const first=x.call("pilot()");assert(first.win,JSON.stringify(first));assert.equal(first.locks,2);
 assert(x.call('UI.firstElementChild.innerHTML.includes("救生舱")'));
 for(let w=0;w<2;w++){
  click(x,w?'retry121':'line1210');
  assert.equal(x.call('battle.echo121.way'),w);
  const final=x.call("pilot()");assert(final.win,JSON.stringify(final));
  assert(x.call('UI.firstElementChild.innerHTML.includes("'+(w?'整个港口':'第十三把扳手')+'")'));
  result.push([i,w,first.t,final.t,final.life])
 }
 click(x,'menu121');click(x,'go121');
 x.call("battle.champ.dead=true;Echo121.outcome(battle);assert.equal(state,'battle');battle.time=battle.dur;Echo121.outcome(battle);assert.equal(state,'story')");
 click(x,'retry121');x.call("assert.equal(battle.time,0);assert(!battle.echo121.locks.some(q=>q.open));run.hp=0;gameOver();assert.equal(state,'story')");
 click(x,'retry121');x.call("assert.equal(run.hp,S.maxHp);assert.equal(battle.time,0);assert.equal(Craft121.selected(),"+i+")");
 assert.deepEqual(Object.fromEntries(x.storage),base);clean(x)
}
console.log('V121 isolated story, saves, defeat, retries, 8 finishes',JSON.stringify(result));
