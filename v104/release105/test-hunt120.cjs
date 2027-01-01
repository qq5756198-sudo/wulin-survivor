'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../release98');
const harness=fs.readFileSync(path.join(root,'test.cjs'),'utf8').split('function pilot(')[0].replace('getImageData:','getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),getImageData:').replace('timeout:20000','timeout:120000');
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

// Probe the compiled shipping bundle. Rendering is exercised by a stub canvas.
const opponents=check(()=>{
 const out=[],dt=1/60;
 const g=document.createElement('canvas').getContext('2d');
 for(let act=1;act<=3;act++)for(let route=0;route<3;route++){
  const line=LINES[act][route];
  for(const id of [...line.el,...line.rv]){
   reset114(0,true);run.act=act;run.base=[0,0,15,25][act];run.route=route;run.line[act]=route;run.elBag={};battle.kind='elite';battle.floor=gF();battle.time=3;run.tbag=[];run.forms114=Q.fresh();run.rvT={};run.rvAb={};battle.paused=false;state='battle';run.huntNotes120={};
   const rv=line.rv.includes(id),b=battle;
   if(!rv){run.elBag[act]=[id];spawnElite()}else{run.rv={id,who:{[act]:id},ids:[id],fl:[gF(),999],n:0,wc:{},mc:{},seen:{}};run.rv3=run.rv;rvSpawn()}
   const e=b.elite||b.rival;
   pwUpd(dt);assert.equal(run.hp,1000,id+' spawn');assert.equal(e?.hunt120?.id,id,'spawn');
   assert.equal(v55Key(e),(rv?'rv:':'el:')+id);assert.equal(rv?Q.idOf(b,e)===-1:Q.idOf(b,e)>=0,true,id+' drop');
   const h=e.hunt120;let beats=0,threats=0,light=0,seen=null;
   e.x=203;e.y=20;
   for(let i=0;i<515;i++){
    b.time+=dt;v55Upd(dt);const c=h.cast,w=c?.beat;
    if(w&&seen!==w){
     seen=w;assert(w.end-w.at>.64,id);assert(w.marks.length>0,id);
     if(c.heavy){beats++;if(w.marks.some(m=>Hunt120.touches(m,player)))threats++}else light++;
     for(const m of w.marks){
      assert(m.r>0,id);
      for(const p of m.track||[m])assert(Number.isFinite(p.x+p.y),id)
     }
    }
    if(i%6===0){Hunt120.art(g,b,b.time,i%12===0);Hunt120.detail(g,b,b.time,false)}
    if(!c&&h.open>b.time){assert(Hunt120.incoming(e)>1);break}
   }
   assert.equal(h.casts,1,id);assert(beats&&light&&h.open>b.time,id);
   out.push([id,beats,threats,1000-run.hp])
  }
 }
 return out
});
assert.equal(opponents.length,45);assert.equal(new Set(opponents.map(o=>o[0])).size,45);
for(const [id,beats,threats] of opponents)assert(beats>0&&threats>0,id+' no stationary threat');
console.log('45 enemies',opponents.reduce((sum,v)=>sum+v[1],0),'attack beats');
console.log('mechanics',check(()=>{
 const dt=1/60;
 function build(id,heroX=0){
  reset114(0,true);run.elBag={1:[id]};run.tbag=[];run.forms114=Q.fresh();battle.kind='elite';battle.floor=5;battle.time=1;state='battle';spawnElite();
  const b=battle,e=b.elite;e.x=254;e.y=0;e.v55T=0;e.hunt120.arrive=0;player.x=heroX;player.y=0;
  return [b,e,e.hunt120]
 }
 let [b,e,h]=build('siege');
 b.shr=[{k:'stele',x:109,y:0}];b.time+=dt;v55Upd(dt);
 assert(h.cast.beat.crash);assert(!Hunt120.touches(h.cast.beat.marks[0],player));
 assert.equal(Hunt120.incoming(e),.40);
 player.x=368;assert(Hunt120.incoming(e)>1);player.x=0;
 for(let j=0;j<86;j++){b.time+=dt;v55Upd(dt)}
 assert.equal(run.hp,1000);assert.equal(Hunt120.incoming(e),1.45);
 [b,e,h]=build('siege');b.time+=dt;v55Upd(dt);
 const when=h.cast.beat.end,orig=e.hp;
 b.paused=true;v55Upd(.1);assert.equal(h.cast.beat.end,when);b.paused=false;
 for(let i=0;i<91;i++){
  b.time+=dt;
  if(b.time>when-.11&&b.time<=when+.04){player.inv=.3;player.dashT=.12}
  v55Upd(dt)
 }
 assert.equal(b.returns120,1);assert.equal(run.hp,1000);assert(e.hp<orig);assert.equal(Hunt120.incoming(e),1.6);
 [b,e,h]=build('mantis');b.time+=dt;v55Upd(dt);assert(h.cast.heavy);
 v57Break(e,5);assert(!h.cast&&!b.hunt120.lead&&e.v54Hold>0);
 for(let i=0;i<110;i++){b.time+=dt;v55Upd(dt)}assert.equal(run.hp,1000);
 [b,e,h]=build('bomber');b.time+=dt;v55Upd(dt);
 const disk=h.cast.beat.marks[0];assert.equal(disk.x,0);player.x=180;
 for(let i=0;i<48;i++){b.time+=dt;v55Upd(dt)}
 assert.equal(run.hp,1000);assert.equal(disk.x,0);
 reset114(0,true);b=battle;b.floor=5;
 for(let i=0;i<20;i++)Hunt120.recruit(b,spawnEnemy('swarm',32+i,11));
 assert.equal(b.pack120.length,7);assert.equal(b.pack120.filter(x=>x.pack120.special).length,2);
 const g=document.createElement('canvas').getContext('2d');
 b.time=3;updateEnemies(dt);Hunt120.detail(g,b,3,false);const ally=b.pack120.find(x=>x.pack120.kind==='host');
 assert(ally.pack120.link?.host120===ally);
 b.pack120[0].dead=true;b.time+=.56;Hunt120.tidy(b);assert.equal(b.pack120.length,6);
 b.lastHit=b.time;assert(Hunt120.rate(b)<1);
 b.kind='boss';const m=spawnEnemy('swarm',53,12);Hunt120.recruit(b,m);assert(!m.pack120);
 return 'guard, terrain, counter, interrupt, freeze, pack'
}));
console.log('next floor',check(()=>{
   reset114(0,true);run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();run.elBag={1:['mantis']};run.tbag=[];run.forms114=Q.fresh();run.skills={wrench:1};run.bigDps=0;
   run.huntNotes120={};run.rv.who[1]='ting';run.flags={};run.pos={...run.pos,f:4,mod:null};computeStats();state='map';startBattle('elite');
   const b=battle;player.inv=75;b.rvWgAsk=0;const id='ting';
   for(let i=0;i<730;i++){if(b.paused)break;updateBattle(1/60)}
   assert(b.elite?.hunt120&&b.rival?.hunt120,'campaign spawn');
   const v=b.rival;assert(v.hunt120.obs.n>9);assert(!v.resist);
   v.afx=[];v.tal=[];v.hp=0;killEnemy(v);
   for(let i=0;i<15;i++)updateBattle(1/60);
   assert(!b.won);assert(run.huntNotes120[id]?.includes('still'));
   const note=JSON.parse(JSON.stringify(run.huntNotes120));
   b.elite.afx=[];b.elite.tal=[];b.elite.hp=0;killEnemy(b.elite);assert(b.won);
   run.pos.f=5;run.huntNotes120=note;state='map';startBattle('elite');battle.rvWgAsk=0;player.inv=20;
   for(let i=0;i<654&&!battle.rival;i++)updateBattle(1/60);
   assert(battle.rival.hunt120.learn.includes('still'));assert(!battle.rival.resist);
   return [b.rvBeat,b.won,battle.rival.rvM,battle.rival.hunt120.learn]
}));
function route(search,fn){
 const keep={wlxcz_best:'{"floor":25}',wlxcz_meta:'{"rep":87}',wlxcz_stcur:'{"f":12}'};
 const x=engine(search,keep);const result=x.call('('+fn.toString()+')()');
 assert.equal(x.call('wlErrList().length'),0,JSON.stringify(x.log).slice(0,450));assert.deepEqual(x.log,[]);
 for(const [k,v] of Object.entries(keep))assert.equal(x.storage.get(k),v,k);
 return result
}
assert.equal(route('?stage=duel',()=>{
 const setup=Hunt120.setup,dt=1/60;
 assert(Hunt120.train&&UI.innerHTML.includes('duelGo120'));
 assert(UI.innerHTML.includes('武林幸存者　·　V129</small>'));let fights=0;
 for(let act=1;act<=3;act++)for(let route=0;route<3;route++){
  const line=LINES[act][route];for(const el of line.el)for(const rv of line.rv){
   Object.assign(setup,{act,route,el,rv,mode:2,kit:fights%3,crowd:0});
   Hunt120.room();UI.firstElementChild.querySelector('#duelGo120').click();
   const b=battle,E=b.elite,V=b.rival;
   assert.equal(E.hunt120.id,el);assert.equal(V.hunt120.id,rv);assert(Number.isFinite(V.hp+E.hp+run.hp));assert(b.practice120);
   assert(Tour97.summary().includes("lesson120"));
   const left={x:-180,y:0,k:'pair'},right={x:95,y:0,k:'pair'};
   left.other=right;const pair={shr89:left,hunt120:b.hunt120};
   assert(Hunt120.hideLabel(pair,left)&&!Hunt120.hideLabel(pair,right));
   player.inv=60;const before=JSON.stringify(setup.history[rv]||[]);
   for(let i=0;i<670;i++){
    b.time+=dt;v55Upd(dt);
    assert(!(E.hunt120.cast&&V.hunt120.cast),'overlap '+el+' / '+rv);
    if(i%100===0){const g=document.createElement('canvas').getContext('2d');Force104.under(g,b);Force104.front(g,b)}
   }
   assert(E.hunt120.casts&&V.hunt120.casts,el+' / '+rv);
   Hunt120.remember(V);assert(run.huntNotes120[rv].includes('still'));
   assert.equal(JSON.stringify(V.hunt120.learn),before,'reading current inputs');
   Hunt120.finishPractice(b);assert(!battle);fights++;
  }
 }
 Object.assign(setup,{act:1,route:0,el:'mantis',rv:'ting',mode:1});
 Hunt120.room();Hunt120.spar();let b=battle,e=b.rival;assert(e.hunt120.learn.includes('still'));
 const round=e.rvM;e.tal=[];e.afx=[];e.hp=0;killEnemy(e);
 for(let i=0;i<105&&battle===b;i++)updateBattle(dt);
 assert(!battle&&b.won&&b.rvBeat);assert(setup.rounds.ting>round);
 for(const mode of [0,1,2]){
  Object.assign(setup,{mode,kit:1,crowd:1});Hunt120.room();Hunt120.spar();const b=battle;player.inv=90;
  for(let j=0;j<210&&battle===b;j++)updateBattle(dt);
  assert(b.recruits120>0);assert(!b.won);assert(!b.side97);
  const drop=o=>{if(o){o.tal=[];o.afx=[];o.hp=0;killEnemy(o)}};
  drop(b.elite);if(mode===2)assert(!b.won);drop(b.rival);
  for(let i=0;i<147&&battle===b;i++)updateBattle(dt);
  assert(!battle&&b.won,mode+' failed to finish');
 }
 Hunt120.room();Hunt120.spar();b=battle;gameOver();assert(b.dead);Hunt120.finishPractice(b);assert(!battle);
 return fights
}),54);
console.log('54 pairs, 3 battle modes, private save, late encounters',route('?land=36',()=>{
 const seen=[];
 for(const k of [36,37,38,41,42,44,45,46,47,48,49,50,51,52]){
  Land117.launch(k);let b=battle;assert(b?.a84);const s=b.a84;let count=0;
  for(let j=0;j<385;j++){
   if(b.a98?.frozen)UI.firstElementChild.querySelector('#skip98').click();
   b.time+=1/30;player.inv=2;director(1/30);
   if(s.aim){count++;assert(s.aim.end>b.time);for(const m of s.aim.haz)assert(Number.isFinite(m.x+m.y+(m.w||m.r||0)))}
   for(const m of b.a98?.signals||[]){count++;assert(Number.isFinite(m.to.x+m.to.y+m.d+m.end));assert(m.end-m.start>=.6||b.a98?.shadow)}
   if(s.aim?.safe)Object.assign(player,{x:s.aim.safe.x,y:s.aim.safe.y});
  }
  assert(count>0,'no attacks '+k);seen.push(b.a98?.key||s.i)
 }
 return seen
}));
