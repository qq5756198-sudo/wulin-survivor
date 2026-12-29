'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.join(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace("querySelectorAll(k){return","querySelectorAll(k){if(k==='[data-i]'){return [...this.innerHTML.matchAll(/data-i=[\\x22'](\\d+)[\\x22']/g)].map(m=>{let n=this.querySelector('card'+m[1]);n.dataset.i=m[1];return n})}return")
 .replace('setTimeout:noop','setTimeout:(f,d)=>{if(d===280)f()}');
const engine=new Function('require','__dirname',setup+';return engine')(require,old);
const test=engine('?stage=4');
const go=s=>test.call(s);
go(`
 const click99=k=>UI.firstElementChild.querySelector(k).click();
 const pick99=i=>uiKey({key:String(i+1),code:'Digit'+(i+1)});
 const active99=()=>run.a84.tower99;
 const row99=()=>active99().rows[active99().cursor];
 const act99=id=>Tower99.visit(row99().nodes.findIndex(n=>n.id===id));
 const fresh99=()=>Act84.resume(true);
 const pretendWin99=()=>{battle.a84.allow=true;battle.a84.e.dead=true;battle.won=true;run.tStealQ=[];Act84.reward(battle);if(state==='reward')pick99(0)};
`);

assert(go('window.__wl.version')>=99);
assert.equal(go('run.act'),4);
const paths=go(`
 const patterns99=new Set();
 let lo99=Infinity,hi99=0;
 for(let i=0;i<500;i++){
  const t=Tower99.generate(run),rows=t.rows;
  patterns99.add(JSON.stringify(rows));
  assert.equal(rows.length,16);
  assert.equal(rows.filter(r=>r.kind==='gate').length,9);
  assert.equal(rows[0].nodes.length,3);assert(rows[0].nodes.some(n=>n.id==='chain'));
  let counts=[1,1,1];
  for(const [index,r] of rows.entries()){
   assert.equal(counts.length,r.nodes.length);
   assert(counts.every(q=>q>0));
   if(!rows[index+1]){assert.equal(r.f,8);assert.equal(r.nodes[0].id,'arena');break}
   const ns=Array(rows[index+1].nodes.length).fill(0);
   for(const n of r.nodes){
    assert(n.next.length);
    for(const k of n.next){assert(k>=0&&k<ns.length);ns[k]+=counts[n.j]}
   }
   counts=ns
  }
  lo99=Math.min(lo99,counts[0]);hi99=Math.max(hi99,counts[0]);
 }
 assert(patterns99.size>475);
 [patterns99.size,lo99,hi99]
`);
console.log('Verified 500 climbs, distinct layouts and range of possible paths',paths);
go(`
 const finishEvent99=(fail=false)=>{
  if(state==='battle'){
   const z=battle.trial88;assert(z);
   if(fail){z.out=true;updateBattle(.02)}
   else if(z.items.length){
    for(const q of [...z.items].reverse()){
     if(state!=='battle')break;
     player.x=q.x;player.y=q.y;updateBattle(.02)
    }
   }else{z.targets.forEach(e=>e.dead=true);updateBattle(.02)}
   if(state==='battle'){battle.time=z.dur;updateBattle(.02)}
   assert.equal(state,'event');pick99(0)
  }
  if(state==='event'&&UI.innerHTML.includes('id="ok"'))click99('#ok');
  assert.equal(state,'map',UI.innerHTML.slice(0,95))
 };
 const win99=()=>{
  act99('arena');click99('#go99');assert.equal(state,'battle');assert(battle.a84);
  for(let j=0;j<8;j++)updateBattle(1/60);
  pretendWin99()
 };
 const start99=(id,idx=0)=>{
  fresh99();row99().nodes[0].id=id;
  Tower99.visit(0);
  if(id==='shop'){click99('#leave');return}
  pick99(idx)
 };
 act99('chain');pick99(0);finishEvent99();
 assert(active99().effects.freed);
 act99('arena');click99('#back99');assert.equal(active99().cursor,1);
 win99();assert.equal(run.a84.next,1);act99('shop');click99('#leave');
 act99('arena');click99('#go99');assert(battle.a84.team.some(n=>n.n==='燕九'));
 start99('chain',1);finishEvent99();
 assert(active99().effects.key);
 win99();act99('shop');click99('#leave');
 assert.equal(Tower99.open().length,3);
 act99('tunnel');pick99(1);assert.equal(run.floorsDone,37);assert.equal(run.a84.next,2);
 assert(!run.relics.includes('arena84_1'));
 fresh99();const alive99=run.hp;
 act99('chain');pick99(0);finishEvent99(true);
 assert.equal(run.hp,alive99-10);assert.equal(active99().cursor,1);
 assert(!active99().effects.freed);assert.equal(run.floorsDone,35);
 assert.equal(Tower99.complete(),false);
`);
console.log('Verified key route, ally, combat preview, bypass and failed rescue');
const results=go(`
 const cases99=[];
 for(const id of Object.keys(Tower99.info)){
   let count=1;
   for(let k=0;k<count;k++){
    try{
     fresh99();row99().nodes[0].id=id;Tower99.visit(0);
     if(id==='shop')click99('#leave');
     else{
      count=UI.firstElementChild.querySelectorAll('[data-i]').length;
      if(id==='rest'||id==='treasure')count=2;
      assert(count>=1);pick99(k);
      finishEvent99()
     }
     assert.equal(state,'map');assert.equal(active99().cursor,1);
     assert.equal(run.a84.next,0);assert(Number.isFinite(run.hp)&&run.hp>0);
     cases99.push(id+'-'+k)
    }catch(error){throw Error(id+' option '+k+' '+error.message+' '+error.stack.slice(0,235))}
   }
 }
 cases99.length
`);
console.log('Verified event and facility options',results);
go(`
 fresh99();
 for(let i=0;i<16;i++){
   assert.equal(state,'map');
   const row=row99();assert.equal(row.f,run.a84.next);
   if(row.kind==='gate'){win99();continue}
   const available=Tower99.open();assert(available.length);
   const blocked=row.nodes.find(o=>!available.includes(o.j));
   if(blocked){Tower99.visit(blocked.j);assert.equal(state,'map');assert.equal(active99().cursor,i)}
   const node=row.nodes[available[0]];
   Tower99.visit(node.j);
   if(node.id==='shop')click99('#leave');else{pick99(0);finishEvent99()}
   assert.equal(active99().cursor,i+1);
   const cached=JSON.stringify(active99());Act84.resume();assert.equal(JSON.stringify(active99()),cached)
 }
 assert.equal(state,'over');assert.equal(run.floorsDone,44);assert(UI.innerHTML.includes('进入第五幕'));
 click99('#after84');assert.equal(run.act,5);assert.equal(Chapter98.current(),'job');
 assert.equal(wlErrList().length,0)
`);
assert.equal(test.storage.size,0);
console.log('Verified 36-44, map saves, victory and Chapter 5, isolated test mode');
const oldSave=go('fresh99();run.a84.next=4;run.floorsDone=39;delete run.a84.tower99;JSON.stringify(run)');
const saved={'v121.wlxcz_act4':oldSave,'v121.wlxcz_act4_progress':oldSave,'v121.wlxcz_best':JSON.stringify({routes:[0,1,2],floor:39,act4:1})};
const live=engine('',saved);
const resumed=live.call("Act84.resume();assert.equal(run.a84.next,4);const t=run.a84.tower99;assert.equal(t.rows[t.cursor].f,4);assert.equal(run.floorsDone,39);JSON.stringify(t)");
const copy=engine('',Object.fromEntries(live.storage));assert.equal(copy.call('Act84.resume();JSON.stringify(run.a84.tower99)'),resumed);
console.log('Verified V98 mid-tower checkpoint and reload');
