'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:85000');
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const test=(fn,mode='')=>{
 const x=boot(mode);x.call('dialog=(lines,next)=>next?.();newRun();battle=null;');
 const out=x.call('('+fn.toString()+')()');
 assert.equal(x.call('wlErrList().length'),0,JSON.stringify(x.log).slice(0,300));
 assert.deepEqual(x.log,[]);return out
};
test(()=>{
 const v=Voyage116,ids=[...Quest88.all,...DREAMS,...DREAMS3,...Seats77.items].map(e=>e.id);
 assert.equal(Quest88.all.length,67);assert.equal(DREAMS.length+DREAMS3.length,17);
 for(const k of 'chain once forge lost bridge auction lamp rain bounty mirror stove years fight clash mine shade archive borrow ferry tunnel'.split(' '))ids.push('tower99_'+k);
 for(const a of [1,2,3])for(const k of [0,1,2])ids.push('q'+a+k);
 ids.push('treasure','altar','rest','ambush','black','fix','hand','turn','coin','sprout','kitchen','fugitive','bench','lantern','dawn');
 assert.deepEqual(ids.sort(),Object.keys(v.book).sort());
 assert.equal(new Set(ids.map(id=>v.book[id][2])).size,ids.length);
 for(const id of ids){
  const [type,label,ending]=v.book[id];assert(Hands116.rules[type]&&label.length>2&&ending.length>5,id);
  for(let n=0;n<50;n++){
   const g=Hands116.create(type);g.paint();g.status();
   if(g.peek){g.remember();g.tap((g.solution[0]+1)%g.paint().length);assert(g.peek);g.remember()}
   for(let i of g.solution){g.tap(i);g.paint();g.status()}
   assert(g.won,id+' '+type+' '+JSON.stringify(g.solution));g.tap(0);assert(g.won)
  }
 }
 assert.equal(ids.length,133)
});
test(()=>{
 const v=Voyage116;Object.assign(run,{boonDone:true,scrollDone:true,cqDone:true,packDone:true});
 run.pos=run.map[0][0];run.pos.done=true;cycle78.assign(run);finishFloor82();Save97.checkpoint(true);showRoute82();
 assert(UI.innerHTML.includes('回舱'));assert(!UI.innerHTML.includes('陆行舟'));assert(!UI.innerHTML.includes('赛前留影'));assert(!UI.innerHTML.includes('data-who="2"'));
 for(const i of [0,1,3])for(let j=0;j<3;j++){v.home(()=>{},i,j);assert(UI.innerHTML.includes('data-topic'));assert(!UI.innerHTML.includes('undefined'))}
 v.data().heard['1-1']=1;assert(v.lead('icecave','').includes('捉拿'));Save97.checkpoint(true);
 assert(Save97.saved().r.flags.voyage116.heard['1-1']);Save97.resume();assert(UI.innerHTML.includes('回舱'));
 const card=UI.firstElementChild.querySelector('#go116');card.click();card.click();assert(v.data().home);assert(Save97.saved().r.flags.voyage116.home);
 for(const [seed,part,end] of [['mushroom','sprout','kitchen'],['bounty','fugitive','bench'],['refugee','lantern','dawn']]){
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
   delete run.flags.voyage116;run.crystals=300;run.pos=run.map[2][0];run.pos.done=true;run.hp=S.maxHp*.6;state='event';
   let opts=Quest88.choose(Quest88.by(seed));assert.equal(opts.length,3);v.conclude(seed,opts[i],i,opts[i].r());assert(!v.due());Save97.checkpoint(false);
   assert.equal(Save97.saved().r.flags.voyage116.pending.id,part);
   for(const [at,id,n] of [[4,part,j],[6,end,k]]){
    run.pos=run.map[at][0];run.pos.done=true;assert(v.due());assert.equal(v.data().pending.id,id);
    const e=v.episode(id),op=Quest88.choose(e)[n];assert(e.text&&!e.text.includes('undefined'));v.mail();assert(!v.due());assert(UI.innerHTML.includes(e.t));v.conclude(id,op,n,op.r())
   }
   assert(v.data().ending);assert(v.echo('no',Plot98.no[2]).join('').includes(v.data().ending));assert(!v.due())
  }
 }
});
test(()=>{
 const v=Voyage116;
 for(let k=0;k<3;k++)for(let x=0;x<27;x++){
  newRun(true);run.route=k;run.pos=run.map[4][0];run.score2=40;run.crystals=500;run.boonDone=true;
  for(let a=1,n=x;a<=3;a++,n=Math.floor(n/3)){
   run.act=a;run.base=[0,0,15,25][a];run.hp=70;computeStats();
   const i=n%3,e=QEV[a][k],text=v.routeText(a,k,e),opts=v.route(a,k,e);
   if(k===0&&a===2&&x%3===1)assert(text.includes('镜片'));
   assert.equal(opts.length,3);const msg=opts[i].r();assert(msg&&!msg.includes('undefined'));
   assert.equal(v.data().road['q'+a+k],i);const before=JSON.stringify(run);assert.equal(opts[i].r(),'');assert.equal(JSON.stringify(run),before)
  }
  assert(v.data().epilogue);assert(v.echo('no',Plot98.no[2]).length>Plot98.no[2].length)
 }
});
test(()=>{
 const v=Voyage116;run.pos=run.map[1][0];run.route=0;run.hp=40;computeStats();const f=v.data();
 for(const k of Object.keys(v.arts)){
  f.borrow=k;const b={time:1,trial88:{},enemies:[],ebul:[{x:5,y:2,r:4}],flashes:[],parts:[],nums:[]},p={x:0,y:0,inv:.5,ddx:1,ddy:0,dashCd:1};battle=b;player=p;
  v.enter(b);assert(!b.art116);b.trial88=null;v.enter(b);assert.equal(b.art116.k,k);v.dash(b,p);assert(b.art116.used);
  if(k==='线')assert.equal(b.ebul.length,0);if(k==='步')assert.equal(p.dashCd,0);if(k==='影')assert(b.pcT>1);
  if(k==='铜')assert(p.inv>1);if(k==='秤')assert(run.hp>40);
  const before=JSON.stringify([run.hp,p,b.flashes]);v.dash(b,p);assert.equal(before,JSON.stringify([run.hp,p,b.flashes]));
  v.settle(b);assert.equal(f.borrow,k);b.won=true;v.settle(b);assert.equal(f.borrow,null)
 }
});
test(()=>{
 const before=JSON.stringify(Object.entries(localStorage));Voyage116.preview();assert(demo116&&preview115);
 assert(UI.innerHTML.includes('奇遇演练'));assert.equal(JSON.stringify(Object.entries(localStorage)),before);
 UI.firstElementChild.querySelector('#faces116').onclick({type:'click'});
 assert(UI.innerHTML.includes('1 · 4')&&UI.innerHTML.includes('alt="禾二丫"'));
 UI.firstElementChild.querySelector('#back116').click();
 UI.firstElementChild.querySelector('#try116').click();assert(UI.innerHTML.includes('汤'));assert(UI.innerHTML.includes('赏金'))
},'?dock=1');
console.log('V116: 133 distinct scripts, 6650 solvable boards, 36 story paths, 81 route builds, save/resume, 8 dash effects, isolated dock.');

