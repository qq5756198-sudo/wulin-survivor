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

const x=boot('',base);
function early(){
 const M=March121;
 dialog=(q,next)=>next?.();
 const start=(a=1,r=0,kind='battle')=>{
  battle=null;state='map';newRun();
  Object.assign(run,{act:a,base:[0,0,15,25][a],pos:{f:kind==='boss'?(a===1?14:9):3,type:kind,mod:null,gift:-1,done:true},route:r,line:{1:r,2:r,3:r},bossPick:{},cqDone:true,boonDone:true,xm:0,score2:0,rank2:0});
  run.rv={id:['','ting','yan','lanpo'][a],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(a===3)run.rv3=run.rv;
  run.forms114={known:[0],eq:0};run.skills.xianglong=2;
  computeStats();sbCore(kind);const b=battle;assert(b.m121,'missing act '+a);
  assert.equal(b.m121.a,a);b.time=2;M.step(b,.02);return b
 };
 const at=o=>{player.x=o.x;player.y=o.y};
 const take=(b,n)=>{for(let i=0;i<n;i++){b.time+=.05;M.step(b,.05)}};
 const sweep=(b,o)=>{at({x:o.x-110,y:o.y});player.ddx=1;player.ddy=0;M.dash(b,player);player.x+=175;M.step(b,.05)};
 const paid=b=>{b.won=true;M.won(b);M.won(b)};
 const render=b=>{M.draw(LC,b);Field87.hud();assert(M.info(b).length>10)};
 newRun();run.pos=run.map[0][0];run.pos.done=true;sbCore('battle');
 const pre=battle;assert(pre.m121?.first);assert.equal(routeK(),null);Cargo81.begin(pre,2);
 render(pre);sweep(pre,pre.open78);assert.equal(pre.m121.n,1);assert(pre.echo97);paid(pre);assert.equal(run.rerolls,2);
 for(let r=0;r<3;r++){
  const b=start(1,r),m=b.m121;
  render(b);assert(m.goal);assert(M.preview('battle',4,'').length>8);const initial=run.crystals;
  if(!r){at(m.goal);take(b,35)}
  if(r===1)sweep(b,m.goal);
  if(r===2){at(m.goal);take(b,1);assert.equal(m.count,1);at(m.goal);take(b,1)}
  assert.equal(m.n,1);M.won(b);assert(!m.paid);paid(b);assert.equal(run.m121.proof,1);
  assert.equal(run.rerolls,2);assert.equal(run.crystals,initial);assert(M.receipt(b).includes('换一批'));
  run.m121.proof=2;run.pos={done:true,f:14,type:'boss'};computeStats();sbCore('boss');
  const c=battle;assert(c.m121.support);c.boss.hp=.5*c.boss.maxHp;
  const h=c.boss.hp;c.ult=0;c.ebul=[{x:player.x,y:player.y}];player.inv=0;M.step(c,.04);
  assert.equal(c.m121.n,1);
  if(r===0)assert.equal(c.ult,30);if(r===1)assert(!c.ebul.length&&player.inv===2);if(r===2)assert(c.boss.hp<h)
 }
 for(const n of [0,2,5]){
  const b=start(2),m=b.m121;render(b);at(m.goal);take(b,26);assert.equal(m.points,2);
  if(n!==2){player.ddx=1;player.ddy=0;M.dash(b,player);assert.equal(m.points,0);if(n===5)at(m.goal)}
  take(b,109);assert(m.done);M.dash(b,player);assert(!m.goal);
  assert.equal(run.score2,0);paid(b);assert.equal(run.score2,n)
 }
 const d=start(2);at(d.m121.goal);take(d,27);d.dead=true;paid(d);assert.equal(run.score2,0);
 start(2);run.m121={flags:2,proof:2,aid:true};
 run.pos={f:9,done:true,type:'boss'};sbCore('boss');
 const duel=battle;duel.ult=0;M.dodge(duel);M.dodge(duel);assert.equal(duel.ult,10);
 duel.time+=3;M.dodge(duel);assert.equal(duel.ult,20);assert.equal(duel.m121.stand,0);
 assert.equal(M.echo('rise',['a','b']).length,3);
 const c=start(3);render(c);
 const e=spawnEnemy('swarm',player.x,player.y);
 Object.assign(e,{x:player.x,y:player.y,hp:100000,maxHp:100000,armor:1});take(c,33);assert.equal(e.hp,100000);
 take(c,162);assert(c.m121.goal);e.x=player.x;e.y=player.y;player.x+=180;c.ult=0;take(c,33);
 assert(e.hp<100000);assert.equal(c.ult,8);assert.equal(c.m121.n,1);
 take(c,600);assert.equal(c.m121.round,3);c.st7=1;take(c,500);assert(c.m121.seven&&c.m121.round===2);paid(c);assert.equal(run.m121.cannons,1);
 const z=start(1);run.level=6;z.pendingLv=1;
 const f=FUSE[V62PAIR[0]];run.skills={[f.a]:4,wrench:1};
 const hand=out=>out.map(o=>o.t+'-'+o.k).sort().join(',');
 let matches=0,last='';
 for(let i=0;i<100;i++){
  const out=levelChoices();assert.equal(out.length,3);assert.equal(new Set(out.map(o=>o.k)).size,3);
  assert(out.some(o=>o.t==='new'||o.t==='up'));
  if(out.some(o=>o.k===f.b))matches++;
  assert.notEqual(last,hand(out));last=hand(out)
 }
 assert(matches>40);
 run.skills[f.b]=5;run.skills[f.a]=5;
 assert(M.fit({t:'up',k:f.a})==='');
 for(let i=0;i<34;i++)assert(levelChoices().some(o=>o.t==='fuse'));
 return 'opener, 3 routes, 3 assists, 0/2/5 points, death, 3 + 2 volleys, 134 hands'
}
console.log('I–III',x.call('('+early.toString()+')()'));clean(x);
function late(){
 const M=March121,press=k=>UI.firstElementChild.querySelector(k).click();
 assert(run.a84.tower99.rows.length);
 const initial=run;
 for(let i=0;i<9;i++){
  battle=null;run=initial;run.act=4;run.base=35;
  run.pos=run.map[i][0];run.pos.gift=-1;
  sbCore(i===8?'boss':'elite');const b=battle,e=b.a84.e;assert.equal(b.a84.i,i);assert.equal(b.m121.a,4);
  b.time=2;const s=b.a84;s.mobs=1e6;player.inv=3;
  const moveTo=o=>{player.x=o.x;player.y=o.y};
  if(i===0||i===5){
   s.chain=0;s.perfect=true;e.rush84={to:1,hit:false};moveTo({x:e.x-90,y:e.y});Act84.move(e,.02,90,1,0)
  }else if(i===1||i===2||i===6||i===4){
   s.next=1;Act84.tick(b,.02);assert(s.aim);
   if(i===1&&s.aim.haz.length>1){s.aim=null;s.next=1;s.turn=0;Act84.tick(b,.02)}
   const z=s.aim;moveTo(i===2?z.safe:{x:-420,y:270});b.time=z.end+.01;Act84.tick(b,.02);
   if(i===1&&z.haz.length>1){
    b.time+=4;s.next=1;Act84.tick(b,.02);assert.equal(s.aim.haz.length,1);
    player.x+=280;b.time=s.aim.end+.01;Act84.tick(b,.02)
   }
  }else if(i===3||i===7){
   moveTo(s.goal);Act84.tick(b,.02);if(i===7){moveTo(s.goal);Act84.tick(b,.02)}
  }else{
   e.hp=e.maxHp*.79;Act84.tick(b,.02);assert(s.echo.length===3);
   s.echo.forEach(v=>v.dead=true);Act84.tick(b,.02)
  }
  M.draw(LC,b);Field87.hud();assert(b.m121.open>b.time,'no counter in fight '+i);assert(M.label(b));
  b.ready114=b.time+8;
  e.shield=0;
  if(i%2){player.x=e.x-95;player.y=e.y;M.dash(b,player);player.x+=162;M.step(b,.02)}
  else M.cast(b,{});
  assert.equal(b.m121.open,0);const n=b.m121.n;assert(n>=0&&n<=1);if(n)assert(Math.abs(b.ready114-b.time-6.5)<.00001);
  M.close(b);assert.equal(b.m121.n,n);
  b.time+=4;M.window4(b);b.time+=2.5;M.cast(b,{});assert.equal(b.m121.n,n);
  if(i===0){assert.equal(n,1);assert.equal(b.ready114,8.5)}
 }
 return '9 windows, dash/Q counter, expiry and no double dip'
}
const four=boot('?stage=4');console.log('IV',four.call('('+late.toString()+')()'));clean(four);
function final(){
 const M=March121,sel=k=>UI.firstElementChild.querySelector(k).click();
 const names=new Set(),original=JSON.stringify(run);
 for(let i=0;i<=6;i++)for(let j=0;j<3;j++){
  run=JSON.parse(original);const opts=[];M.rewards(opts,i);assert.equal(opts.length,3);
  const [name,desc,take]=opts[j];assert(name&&desc);names.add(name);take();
  assert.equal(run.a98.pacts121[i],j);
  const saved=JSON.stringify(run.stat);take();assert.equal(saved,JSON.stringify(run.stat));assert(Object.values(run.stat).every(Number.isFinite));
 }
 assert.equal(names.size,21);
 run=JSON.parse(original);sel('.next98');const b=battle,z=b.a98;
 assert(z.white&&b.m121);z.sky=true;z.phase=2;b.time=8;
 for(const n of [6,0,4]){
  const o=z.suns[n];player.x=o.x;player.y=o.y;z.near=o;
  b.ebul=[{x:o.x,y:o.y}];Chapter98.steal(b);M.draw(LC,b);
  assert.equal(b.ebul.length,n===0?0:1)
 }
 assert.equal(z.stolen,3);assert.equal(b.m121.count,1);assert(z.sky);
 battle=null;run.a98.i=8;run.a98.j=3;run.pos=run.map[8][0];run.a98.pacts121=Array(7).fill(2);
 sbCore('boss');const s=battle,k=s.a98;assert(k.shadow);s.time=1;player.inv=0;
 assert(s.m121.g.length===7);tUse();assert(k.copy121);assert.equal(s.ready114,9);
 s.time=1.52;Chapter98.tick(s,.02);const sig=k.signals[0];
 assert.equal(sig.kind,'line');assert(sig.track.length>1);assert(!k.copy121);
 assert(sig.end>s.time+1);assert(Ink104.inside(sig.track,{x:0,y:0},40));
 s.time+=.5;M.cast(s,{o:{x:1,y:1},a:0});assert(!k.copy121);Chapter98.ground(s);
 player.dashCd=2;M.dodge(s);assert.equal(player.dashCd,0);player.dashCd=1;M.dodge(s);assert.equal(player.dashCd,1);
 run.hp=S.maxHp*.22;M.step(s,.02);assert(player.inv>=1.6);
 const hp=run.hp;M.close(s);assert(run.hp>hp);M.close(s);assert(run.hp<S.maxHp*.33);
 k.copy121={phase:k.phase,due:0};s.a84.e.hp=k.lock;Chapter98.tick(s,.02);assert(!k.copy121);
 return '21 distinct rewards, adjacency, shadow telegraph, phase reset, healing and dash limits'
}
const five=boot('?stage=52');console.log('V',five.call('('+final.toString()+')()'));clean(five);

const profile=boot('?stage=5',base);
 profile.call(`
  const pickM=k=>UI.firstElementChild.querySelector(k).click();
  pickM('#skip98');pickM('.next98');pickM('#skip98');
  assert.equal(Chapter98.current(),'loot');assert(UI.firstElementChild.html.includes('点火'));
  pickM('[data-pick]2');Chapter98.resume();assert.equal(run.a98.pacts121[0],2);
  pickM('#skip98');pickM('.next98');assert.equal(battle.m121.g[0],2);assert(battle.ult>=24);
  battle.ult=0;battle.a98.count=2;March121.step(battle,.02);March121.step(battle,.02);assert.equal(battle.ult,12);
  run.hp=0;gameOver();pickM('.next98');assert.equal(run.a98.pacts121[0],2);
 `);
 clean(profile);assert.deepEqual(Object.fromEntries(profile.storage),base);
for(const a of [2,3,53]){
 const p=boot('?stage='+a,base);
 if(a===53){
  p.call("assert.equal(Chapter98.current(),'shadow');UI.firstElementChild.querySelector('.next98').click();assert(battle.a98.shadow&&battle.m121);tUse();assert(battle.a98.copy121)")
 }else{
  p.call("assert.equal(run.act,"+a+");assert.equal(state,'story');uiKey({code:'Escape'});assert.equal(state,'map');dialog=(q,next)=>next?.();enterNode(run.map[0][0]);assert.equal(state,'battle','stage '+run.act);assert(battle.m121);player.inv=10");
  p.call(`
   for(let i=0;i<124;i++){
    if(battle.paused)battle.paused=false;
    updateBattle(1/60)
   }
   assert(battle.m121.goal);March121.draw(LC,battle);Field87.hud();
   assert(March121.preview('battle',battle.floor,'').includes(run.act===2?'守旗':'蓝圈'));
   if(run.act===2){
    player.x=battle.m121.goal.x;player.y=battle.m121.goal.y;player.vx=player.vy=0;
    for(let i=0;i<90;i++){battle.paused=false;updateBattle(1/60)}
    assert.equal(battle.m121.points,2);
    player.needRelease=false;keys.KeyD=true;keys.Space=true;
    updateBattle(1/60);assert(battle.m121.risk);keys.Space=false;keys.KeyD=false
   }
  `)
 }
 clean(p);assert.deepEqual(Object.fromEntries(p.storage),base)
}
console.log('Direct links use isolated data, real map nodes, dash and Q');
