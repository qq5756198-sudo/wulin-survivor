// V130 · Test the shipped client inside isolated, disposable storage. No network or device storage.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../release98'),base=fs.readFileSync(path.join(root,'test.cjs'),'utf8')
 .split('function pilot(')[0].replace('getImageData:','getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),getImageData:')
 .replace('timeout:20000','timeout:120000').replace('innerWidth:1280,innerHeight:720','innerWidth:390,innerHeight:664');
const engine=new Function('require','__dirname',base+';return engine')(require,root);
function probe(search,fn,params={}){
 const e=engine(search),s='JSON.stringify(('+fn.toString()+')('+JSON.stringify(params)+'))',result=JSON.parse(e.call(s));
 assert.deepEqual(e.log,[],search);
 return result
}
function check129(){
 const ok=(value,n)=>{if(!value)throw Error('V130 '+n)};
 dialog=(lines,done)=>done?.();newRun();run.pos=run.map[4][0];run.pos.type='battle';
 run.systemOn=true;run.level=12;run.skills={wrench:2,xianglong:3,jiuyang:3};run.relics=[];
 computeStats();run.hp=S.maxHp;sbCore('battle');const b=battle;b.time=6;
 const D=Duel129,p=player,e={x:225,y:0,hp:500,maxHp:500,r:41,spd:120,big:1},h=e.hunt120={id:'mantis',heading:Math.PI,side:1,open:0,learn:[]};
 p.x=p.y=0;p.inv=0;p.dashT=0;b.elite=e;b.hunt120={};b.enemies=[e];
 ok(window.__wl.version===130&&D.on(b)&&!D.on({...b,floor:3})&&!D.on({...b,twin:{}})&&!D.on({...b,trial88:{}}),'scope');
 ok([1,1.05,1.08,1.12,1.15].every((v,i)=>D.factor(b,i+1)===v),'five acts');
 run.act=2;D.scale(b,e);D.scale(b,e);ok(e.maxHp===525&&e.hp===525,'once');
 run.bigDps=1;paceBig(e);ok(e.hp===525,'low dps');run.bigDps=1e6;e._paced=0;paceBig(e);ok(e.hp===525,'high dps');
 run.act=1;
 const m=b.mind127={v:165,w:.74,h:0,sure:.95,dashAt:-9,ease:-1,live:[]};
 for(let i=0;i<10;i++){D.read(b,m,[],[]);b.time+=.25}
 const beat=()=>({sec:.78,marks:[{x:0,y:0,r:47}]});
 const early=beat();D.fence(b,early);ok(!early.cut129,'2.5s');
 D.read(b,m,[],[]);const w=beat();D.fence(b,w);
 ok(w.cut129&&w.sec>=.9&&Hunt120.touches(w.cut129,D.leading(b,w.sec)),'prediction');
 const locked=JSON.stringify(w);m.w=-.8;p.x=35;b.time+=.25;D.read(b,m,[],[]);
 ok(b.duel129.turn<1&&locked===JSON.stringify(w),'reversal and lock');
 const covered=beat();D.fence(b,covered);ok(covered.marks.length===1,'one opening');
 b.duel129.turn=4;b.duel129.next=0;b.hunt120.readUntil=0;b.lastHurtT=b.time;
 run.act=2;D.fence(b,covered);ok(!covered.cut129,'grace');b.lastHurtT=0;
 const rv=b.rival={x:-40,y:-13,r:22,rvId:'ting',hp:500,maxHp:500,rvM:0,spd:120},r=rv.hunt120={id:'ting',side:1,rv:true,learn:[],open:0,obs:{n:28,run:18,close:0,cw:18,ccw:0,still:0,dash:0}};
 D.join(b,rv,r);for(const k of ['dugu','dugu','xianglong'])D.note(b,k);
 ok(!r.art129&&b.duel129.top==='dugu','no instant adaptation');
 Hunt120.remember(rv);
 const save=JSON.parse(JSON.stringify(run));ok(save.read129.ting==='dugu'&&save.huntNotes120.ting.length===1,'two lessons');
 rv.rvM=1;r.learn=save.huntNotes120.ting;D.join(b,rv,r);D.note(b,'dugu');
 ok(r.art129==='dugu'&&r.side129&&r.next129>b.time&&r.learn.length===1,'sidestep');
 b.time+=.3;D.sidestep(b,rv,r,b.time);ok(Math.hypot(rv.vx,rv.vy)>100,'sidestep displacement');
 rv.rvM=2;D.join(b,rv,r);r.casts=1;
 let fake=beat();D.combo(b,rv,r,{index:0,side:1,heavy:true},fake);ok(fake.fake&&fake.sec>=.97,'feint');
 rv.rvM=3;D.join(b,rv,r);r.casts=2;
 const c={index:1,heavy:true,side:-1},last=beat();last.last=true;
 D.combo(b,rv,r,c,last);ok(c.fin129&&!last.last,'reserved thrust');
 p.x+=147;const final=D.finish(b,rv,r,c);ok(final.last&&final.sec>.9&&final.held129&&!c.fin129,'final');
 const bait={heavy:true,side:1,index:1,beat:{last:true,marks:[{x:rv.x,y:rv.y,r:30}]}};
 D.impact(b,e,h,bait,bait.beat,false);ok(rv.hp<500&&rv.hp>0&&bait.bait129,'friendly fire');
 for(const [fields,interrupt,mul] of [[{},false,1.15],[{},true,1.35],[{bait129:true},false,1.45],[{riposte:true,bait129:true},false,1.6]]){
  D.grade(b,e,h,{beat:{},...fields},interrupt);ok(h.expose===mul,'counter '+mul)
 }
 h.id='bheng';e.m3='bheng';h.cast={heavy:true,index:0,beat:{marks:[{x:0,y:0,r:130}]}};
 const projectile={x:4,y:0,kind:'bolt',dmg:44};
 for(let j=0;j<3;j++){b.time+=.2;ok(D.swallow(b,projectile),'absorb '+j)}
 b.time+=.2;ok(!D.swallow(b,projectile)&&!D.swallow(b,{...projectile,kind:'ring'}),'bounded absorption');
 h.cast.well={x:0,y:0};h.cast.index=1;const shot=beat();D.combo(b,e,h,h.cast,shot);
 ok(shot.charged129&&shot.marks[0].track&&shot.sec>=1,'charged counter');
 const oils={heavy:true,index:0};D.impact(b,e,{id:'acid'},oils,{marks:[0,1,2].map(i=>({track:Ink104.path(e,{x:0,y:i*75},6)}))},false);
 ok(b.tz.filter(z=>z.acid129&&z.warn>=.9&&z.life<=3).length===2,'acid');
 const ids=new Set();
 for(let i=0;i<3;i++){
  const shop=[];run.shopRr=i;D.offer(shop);ok(shop.length===2,'offer');
  for(const q of shop)ids.add(q.manual129);
  shop[0].a();const id=run.practice129;shop[1].a();
  ok(run.practice129===id&&shop[1].unavailable()&&D.book().includes(shop[0].n.slice(-2)),'one per run');
  delete run.practice129
 }
 ok(ids.size===6,'six manuals');run.practice129='hold';b.time=34;
 ok(D.reduce(b,100)===76&&D.reduce(b,100)===100,'guard');
 run.practice129='aid';b.enemies.push({charmT:4,hp:2});ok(D.bonus(b,e)===1.10,'ally');
 run.practice129='poison';e.poT=1;ok(D.bonus(b,e)===1.13,'poison');
 run.practice129='strike';ok(D.bonus(b,e)===1.16,'opening');
 run.practice129='risk';run.hp=S.maxHp*.32;ok(D.bonus(b,e)===1.22,'risk');
 run.practice129='step';p.dashCd=2;D.grade(b,e,h,{beat:{},riposte:true},false);
 ok(p.dashCd===.53&&D.bonus(b,e)===1.12,'reversal');
 ok(!wlErrList().length,'runtime');
 return [ids.size,save.read129.ting,shot.charged129]
}
function demoReturn129(){
 dialog=(lines,next)=>next?.();Land117.launch(39);
 const b=battle;b.ebul=[];b.lasers=[];b.enemies.length=0;
 player.inv=0;
 run.hp=1;
 b.ebul.push({x:player.x,y:player.y-6,vx:0,vy:0,life:1,r:25,dmg:9999});
 updateBattle(1/60);
 const back=battle===null&&state==='story';
 Land117.launch(40);
 return [back,battle?.a84?.i,wlErrList().map(s=>s.msg)]
}
assert.deepEqual(probe('?stage=4',check129),[6,'dugu',true]);
assert.deepEqual(probe('?land=39',demoReturn129),[true,5,[]]);
console.log('V130 · scope, fixed encounter budgets, movement, rival memory, crossfire, four counters, six manuals, defeat and retry');
