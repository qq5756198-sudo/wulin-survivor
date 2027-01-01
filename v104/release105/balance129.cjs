// V129 · Optional seeded balance run. Starts one disposable map per fight, no health override or artificial kills.
// The 90 second cap is measured in 60 Hz steps. The game may slow time. Results are simulated fights, never player win rates.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../release98'),base=fs.readFileSync(path.join(root,'test.cjs'),'utf8')
 .split('function pilot(')[0].replace('getImageData:','getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),getImageData:')
 .replace('screen:{width:1280,height:720}', 'screen:{width:390,height:664}').replace('timeout:20000','timeout:120000').replace('innerWidth:1280,innerHeight:720','innerWidth:390,innerHeight:664');

const builds=[
 [
  {
   "build": {
    "wrench": 2,
    "xianglong": 4,
    "jiuyang": 3,
    "tanzhi": 3
   },
   "rels": [
    "jinshe"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 5,
    "jiuyang": 4,
    "tanzhi": 5,
    "jiuyin": 3,
    "lingbo": 2
   },
   "rels": [
    "jinshe",
    "xuantie"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 5,
    "jiuyang": 5,
    "tanzhi": 5,
    "jiuyin": 5,
    "lingbo": 3,
    "liumai": 3,
    "yiyang": 3
   },
   "rels": [
    "jinshe",
    "xuantie",
    "chuanxin"
   ]
  }
 ],
 [
  {
   "build": {
    "wrench": 2,
    "xianglong": 3,
    "jiuyang": 3,
    "tanzhi": 2,
    "lingbo": 2
   },
   "rels": [
    "dagou"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 3,
    "jiuyang": 3,
    "tanzhi": 4,
    "lingbo": 3,
    "yunv": 2,
    "dugu": 2,
    "liumai": 2
   },
   "rels": [
    "dagou",
    "ruanwei"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 4,
    "jiuyang": 4,
    "tanzhi": 4,
    "lingbo": 4,
    "yunv": 3,
    "dugu": 3,
    "liumai": 3,
    "taiji": 2,
    "yiyang": 2
   },
   "rels": [
    "dagou",
    "ruanwei",
    "shenghuo"
   ]
  }
 ],
 [
  {
   "build": {
    "wrench": 2,
    "xianglong": 1,
    "dugu": 1,
    "hama": 1,
    "yunv": 1,
    "qiankun": 1,
    "lingbo": 1,
    "yiyang": 1,
    "liumai": 1,
    "taiji": 1,
    "zhemei": 1
   },
   "rels": [
    "suanpan"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 2,
    "dugu": 2,
    "hama": 2,
    "yunv": 1,
    "qiankun": 1,
    "lingbo": 1,
    "yiyang": 1,
    "liumai": 1,
    "taiji": 1,
    "zhemei": 1,
    "jiuyang": 1,
    "xixing": 1,
    "bangfa": 1,
    "anran": 1,
    "jiuyin": 1,
    "tanzhi": 1
   },
   "rels": [
    "suanpan",
    "tongxing"
   ]
  },
  {
   "build": {
    "wrench": 3,
    "xianglong": 2,
    "dugu": 2,
    "hama": 2,
    "yunv": 2,
    "qiankun": 2,
    "lingbo": 2,
    "yiyang": 2,
    "liumai": 2,
    "taiji": 2,
    "zhemei": 2,
    "jiuyang": 2,
    "xixing": 2,
    "bangfa": 2,
    "anran": 1,
    "jiuyin": 1,
    "tanzhi": 1
   },
   "rels": [
    "suanpan",
    "tongxing",
    "baonang"
   ]
  }
 ]
];
const seeds=[{"a":1,"r":0,"ie":0,"ir":0,"seed":930},{"a":1,"r":1,"ie":0,"ir":0,"seed":936},{"a":1,"r":2,"ie":0,"ir":0,"seed":942},{"a":1,"r":2,"ie":2,"ir":1,"seed":947},{"a":2,"r":0,"ie":0,"ir":0,"seed":948},{"a":2,"r":1,"ie":0,"ir":0,"seed":954},{"a":2,"r":2,"ie":0,"ir":0,"seed":960},{"a":2,"r":2,"ie":2,"ir":1,"seed":965},{"a":3,"r":0,"ie":0,"ir":0,"seed":966},{"a":3,"r":1,"ie":0,"ir":0,"seed":972},{"a":3,"r":2,"ie":0,"ir":0,"seed":978},{"a":3,"r":2,"ie":2,"ir":1,"seed":983}];
for(let a=0;a<3;a++){
 const totals=builds.map(kit=>Object.values(kit[a].build).reduce((x,n)=>x+n));
 assert(totals.every(v=>v===12+10*a));assert(builds.every(kit=>kit[a].rels.length===a+1))
}
function play(params127){
const o127=params127;
const {a:act127=1,r:line127=0,ie=0,ir=0,kit=1,match=2,crowd=1,mode='circle',secs=42,detail=false}=o127;
const branch127=LINES[act127][line127],el127=branch127.el[ie],rv127=branch127.rv[ir];
let result127={a:act127,r:line127,el:el127,rv:rv127,kit,mode,match,crowd,seed:o127.seed,hits:0,loss:0,hard:0,light:0,mobs:0,times:[],minH:1,levs:0,fast:0,soft:0,overlap:0,casts:0};
const startTest127=()=>{
 const opts127=Hunt120.setup;
 Object.assign(opts127,{act:act127,route:line127,el:el127,rv:rv127,mode:match,crowd,kit,history:{},rounds:{}});
 
 const {min}=Math;
 dialog=(q,next)=>{next?.()};
  battle=null;clearUI();TOUCH.reset?.();newRun();
  const s=Hunt120.setup,a=s.act,r=s.route,base=[0,0,15,25][a],k=s.kit,duo=s.mode===2;
  NF=a===1?15:10;
  Object.assign(run,{act:a,base,cqDone:true,boonDone:true,scrollDone:true,packDone:true,systemOn:true,score2:0,rank2:0,evs:[],slap3:[],xm:0,
   scenes:Array.from({length:35},(_,i)=>i),route:r,line:{1:r,2:r,3:r},
   bossPick:{1:LINES[1][r].boss,2:LINES[2][r].boss,3:LINES[3][r].boss}});
  run.map=genMap();run.rv=rvPlan();if(a===3)run.rv3=rv3Plan();
  run.pos=run.map[(o127.floor??(a===1?6:5))-1][0];run.pos.type='elite';run.pos.mod=null;run.floorsDone=gF()-1;
  const v=rvActPlan();v.who[a]=s.rv;v.mc[s.rv]=min(6,s.rounds[s.rv]||0);run.huntNotes120={...s.history};
  run.elBag[a]=[s.el];
  const m=min(5,a+k+1);
  run.skills={wrench:min(3,a+1),tanzhi:m,xianglong:m,jiuyang:m,lingbo:min(4,m)};
  if(a>=2||k===2)run.skills.jiuyin=m;if(a===3)run.skills.liumai=k===2?m:4;
  if(a>=2||k===2)run.skills.yiyang=a===3&&k<2?4:m;
  run.stat.dmg=.18*a+.2*k;run.stat.maxhp=113*a+56*k+(duo?102:0);run.stat.armor=4*a+k;run.stat.cd=.065*a+.083*k;
  run.level=3+a*7;run.forms114={known:[0],eq:0};run.xp=0;
  computeStats();run.hp=S.maxHp;state='map';
 const kind=o127.kind||'elite';run.pos.type=kind;
 if(o127.bigDps)run.bigDps=o127.bigDps;
 if(o127.build){run.skills={...o127.build};run.relics=o127.rels.slice();Object.assign(run.stat,o127.stat||{});computeStats();run.hp=S.maxHp}
 startBattle(kind);

};
const old127=hurt;
hurt=function(d,k,e,...rest){
 let hp=run.hp;
 const out=old127(d,k,e,...rest),n=hp-run.hp;
 if(n>0){const m=result127;m.hits++;m.loss+=n/S.maxHp;
 const type=e?.hunt120?(e.hunt120?.cast?.heavy?'hard':'light'):'mobs';m[type]+=n/S.maxHp;
 if(detail)m.times.push([+battle?.time?.toFixed(2),e?.hunt120?.id||e?.type||k,n,type])}
 return out
};
startTest127();
const watch127=new Map(),seen127=new Set(),waves127=new Set(),stats127=result127;
const box127=battle,p127=player;Object.assign(stats127,{hp:S.maxHp,dmg:S.dmg,armor:S.armor,ms:S.speed,fl:box127.floor,heroSkills:detail?run.skills:null});
const snap127=(b,dt)=>{
 const t=b.time;stats127.minH=Math.min(stats127.minH,run.hp/S.maxHp);
 for(const e of [b.elite,b.rival,b.boss]){if(!e)continue;
 if(!watch127.has(e))watch127.set(e,{id:e.hunt120?.id||e.name,spawn:t,hp:e.maxHp,kind:e===b.elite?'el':e===b.rival?'rv':'boss',first:null,move:null,last:null,ttk:null,casts:0,ended:0,hits:0,cc:0,lp:0});
 const r=watch127.get(e),h=e.hunt120;
 if(e.dead||e.hp<=0){r.ttk??=t-r.spawn;continue}
 if(e._paceK)r.adjust=e._paceK;
 if(e.stunT>0||e.frozenT>0||e.v54Hold>0||e.busy>0||b.cqFreeze>0)r.cc+=dt;
 if(h){
 r.casts=h.casts;r.lp=h.light;
 if(h.casts)r.first??=t-r.spawn;
 const w=h.cast?.beat;
 if(w?.fired!=null&&!seen127.has(w)){seen127.add(w);r.hits++;if(h.cast.heavy){r.move??=t-r.spawn;
 if(w.last){r.last??=t-r.spawn;r.ended++}}
 }
 }
 }
 const z=b.mind127;if(z){
 if(z.ease>t)stats127.soft+=dt;if(z.push>t)stats127.fast+=dt;
 if(z.ease>t&&z.push>t)stats127.overlap+=dt;
 for(const e of z.live)if(e.m127?.lg)waves127.add(e.m127.lg)
 }
};
snap127(box127,0);
function walkNew127(mode,secs,each){
 const b=battle,p=player,dt=1/60;let r=17,ang=0,next=0,q=0;const rnd=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),M={t:0,n:0,quiet:0,long:0,sect:0,front:0};let ax=1,ay=0,ph=0;
 for(let i=0;i<60*secs&&battle===b&&!b.dead&&!b.won;i++){
  if(b.paused)b.paused=false;if(b.pendingLv>0)stats127.levs+=b.pendingLv;b.pendingLv=0;
  if(b.time>=next){next=b.time+.18;
   if(mode==='run'){if(rnd()<.07)ang+=(rnd()-.5)*2.4;ax=Math.cos(ang);ay=Math.sin(ang)}
   else if(mode==='circle'){ph+=.18*S.speed/210;ax=-Math.sin(ph);ay=Math.cos(ph)}
   else if(mode==='still'){ax=ay=0}
   else{let best=-1e9,bx=0,by=0;for(let k=0;k<16;k++){const a=k/16*6.2832,sx=Math.cos(a),sy=Math.sin(a);let s=.35*(sx*ax+sy*ay);
     if(o127.dodge){
      const target=[b.elite,b.rival].filter(e=>e&&!e.dead).sort((a,c)=>(c.hunt120?.open>b.time)-(a.hunt120?.open>b.time)||a.hp/a.maxHp-c.hp/c.maxHp)[0];
      if(target){
       const q=target.hunt120?.open>b.time?77:157;
       const dist=Math.hypot(p.x+sx*S.speed*.61-target.x,p.y+sy*S.speed*.61-target.y);s-=Math.abs(dist-q)/68
      }
     }
     for(const T of [.25,.55]){const x=p.x+sx*S.speed*T,y=p.y+sy*S.speed*T;for(const e of b.enemies)if(!e.dead){const d=Math.hypot(e.x-x,e.y-y)-e.r;if(d<150&&!(e.hunt120?.open>b.time&&d>27))s-=(d<14?6:0)+((150-d)/150)**2}for(const o of b.ebul)if(Math.hypot(o.x+o.vx*T-x,o.y+o.vy*T-y)<30)s-=3}
     if(s>best){best=s;bx=sx;by=sy}}ax=bx;ay=by}}

 TOUCH.on=!!(ax||ay);TOUCH.mx=ax;TOUCH.my=ay;keys.Space=false;
 if(o127.dodge&&p.dashCd<=0){for(const e of [b.elite,b.rival]){let w=e?.hunt120?.cast?.beat;if(w&&w.fired==null&&w.end-b.time<.19&&w.marks.some(q=>Hunt120.touches(q,p)))keys.Space=true}}

 if(o127.dodge&&i%18===0){if(ultReady())ultFire();if(!b.q114&&b.time>(b.ready114||0))Elite114.use()} updateBattle(dt);if(each)each(b,dt);
 }
}
walkNew127(mode,secs,snap127);
const end127=box127;Object.assign(stats127,{returned:box127.returns120||0,style:o127.style,t:end127.time,k:end127.kills,win:!!end127.won,beat:!!end127.rvBeat,dead:!!end127.dead||run.hp<=0,fled:!!end127.eliteFled,remaining:run.hp/S.maxHp,err:wlErrList().map(e=>[e.site,e.msg]).filter(x=>!/styleSheets/.test(x[1])).slice(0,2),names:[...watch127.values()],lunges:waves127.size});
return stats127;
}
const names=['集中','常规','分散','常规＋主动走位、冲刺和绝招','集中＋主动走位、冲刺和绝招','分散＋主动走位、冲刺和绝招'];
const records=[];
for(const seed of seeds)for(let style=0;style<6;style++){
 const special=style>=3, o={...seed,...builds[special?[1,0,2][style-3]:style][seed.a-1],style,kit:1,secs:90,dodge:special,mode:special?'kite':'circle'};
 const engine=new Function('require','__dirname',base.replace('let rand=930','let rand='+seed.seed)+';return engine')(require,root);
 const e=engine('?stage=4');
 const row=JSON.parse(e.call('JSON.stringify(('+play.toString()+')('+JSON.stringify(o)+'))'));
 assert.deepEqual(e.log,[]);assert.deepEqual(row.err,[]);records.push(row);
 if(process.env.VERBOSE)console.log(JSON.stringify(row))
}
console.table(names.map((name,i)=>{
 const group=records.filter(x=>x.style===i),both=group.filter(x=>x.win&&!x.fled&&x.beat&&x.names.some(s=>s.kind==='el'&&s.ttk!=null)).length;
 return {name,total:group.length,both,dead:group.filter(x=>x.dead).length,rest:group.length-both-group.filter(x=>x.dead).length,
  averageLowestHP:Math.round(100*group.reduce((x,y)=>x+y.minH,0)/group.length)}
}));

// Each pilot starts a clean chapter preview. No hit point overrides, grants, or forced kills.
function fight129(opts){
 const press=k=>UI.firstElementChild.querySelector(k).click();
 press('[data-kit]'+opts.kit);press('[data-jump]2');press('.next98');
 const b=battle,z=b.a98,p=player,e=b.a84.e;
 let ax=0,ay=0,n=0,evades=0,got=0,ult=0,last=-1;
 const cap=(n,a,c)=>Math.max(a,Math.min(n,c)),dist=(a,c)=>Math.hypot(a.x-c.x,a.y-c.y);
 const inside=(v,q)=>v.kind==='circle'?dist(q,v.to)<v.r:Ink104.inside(v.track,q,v.r+6);
 let minHp=1;
 for(let i=0;i<60*155&&battle===b&&!b.dead&&!b.won;i++){
  if(z.frozen)press('#skip98');
  if(b.paused||state!=='battle')break;
  const d=b.awake128,t=b.time;
  const signals=z.signals.filter(o=>!o.fired&&o.end>t&&o.start<=t);
  keys.Space=false;
  if(i%7===0){
   const r=d?.event?.refuge;
   const target=r|| (z.sky?(d?.tether?.o||z.suns.filter(o=>!o.got).sort((a,c)=>dist(a,p)-dist(c,p))[0]):(d?.rim?.length&&!d.counter?d.rim.slice().sort((a,c)=>dist(a,p)-dist(c,p))[0]:e))||e;
   let score=-1e8;
   for(let j=0;j<17;j++){
    const a=j*Math.PI/8,x=j===16?0:Math.cos(a),y=j===16?0:Math.sin(a);
    const future=u=>({x:cap(p.x+x*S.speed*u,-365,365),y:cap(p.y+y*S.speed*u,-220,220)});
    const q=future(.39);
    let v=-Math.abs(dist(q,target)-(target===e?98:16))/60+.3*(x*ax+y*ay);
    for(const o of signals)if(inside(o,future(Math.min(.85,o.end-t))))v-=7;
    for(const o of b.ebul)if(dist({x:o.x+o.vx*.28,y:o.y+o.vy*.28},future(.28))<30)v-=2;
    if(dist(q,e)<60)v-=1.4;
    if(v>score){score=v;ax=x;ay=y}
   }
   if(z.sky&&z.near){ultFire();got++}
   else if(!z.sky&&ultReady()&&t>last+1){ultFire();last=t;ult++}
   if(!b.q114&&t>(b.ready114||0))Elite114.use()
  }
  if(p.dashCd<=0&&signals.some(o=>o.end-t<.17&&inside(o,p))){keys.Space=true;evades++}
  TOUCH.on=true;TOUCH.mx=ax;TOUCH.my=ay;
  updateBattle(1/60);n++;minHp=Math.min(minHp,run.hp/S.maxHp)
 }
 return {kit:opts.kit,t:Math.round(b.time),hp:Math.round(run.hp),left:Math.round(e.hp*100/e.maxHp),phase:z.phase,won:b.won||false,dead:b.dead||false,stolen:z.stolen,shattered:b.awake128?.rim?7-b.awake128.rim.length:0,evades,ult,err:wlErrList().map(o=>[o.site,o.msg]).slice(0,2)}
}
function towerTest129(o){
 dialog=(q,fn)=>fn?.();const kit=Chapter98.fieldKit117;
 if(o.kit!=null)Chapter98.fieldKit117=(_,stage)=>kit(o.kit,stage);
 try{Land117.launch(o.id)}finally{Chapter98.fieldKit117=kit}
 const b=battle,s=b.a84,e=s.e,p=player,dist=(o,v)=>Math.hypot(o.x-v.x,o.y-v.y);
 const hit=(q,w)=>w?.haz.some(v=>v.track?Ink104.inside(v.track,q,v.w):(dist(q,v)<=v.r&&(!v.inner||dist(q,v)>v.inner)))&&(!w.safe||dist(q,w.safe)>w.safe.r);
 let x=0,y=0,flo=1,locked=0;
 for(let i=0;i<60*118&&battle===b&&!b.won&&!b.dead;i++){
  if(b.paused)b.paused=false;b.pendingLv=0;
  const t=b.time,w=s.aim,cc=b.clash87?.cast,g=w?.safe||(cc?.j?cc.p:null)||s.goal||s.echo[0]||e;
  if(i%10===0){
   let best=-1e8;
   for(let j=0;j<=16;j++){
    const a=j*Math.PI/8,v=j===16?0:Math.cos(a),u=j===16?0:Math.sin(a),future=n=>({x:p.x+v*S.speed*n,y:p.y+u*S.speed*n}),q=future(.36);
    let rating=-Math.abs(dist(q,g)-(g===e?104:10))/53+.21*(v*x+u*y);
    if(w&&hit(future(Math.min(w.end-t,.64)),w))rating-=10;
    if(cc){
     const pos=future(Math.min(cc.end-t,.65)),u=cc.z,vx=pos.x-u.x,vy=pos.y-u.y;
     if(cc.j?(dist(pos,u)>u.min&&dist(pos,u)<u.r):[0,1].some(n=>Math.abs(vx*Math.sin(u.dir+n*Math.PI*.5)-vy*Math.cos(u.dir+n*Math.PI*.5))<u.width+4))rating-=9;
    }
    if(g!==e&&dist(g,q)<38)rating+=2;
    for(const a of b.ebul)if(dist({x:a.x+a.vx*.27,y:a.y+a.vy*.27},future(.27))<27)rating-=2;
    for(const a of b.enemies)if(!a.dead&&dist(a,q)<a.r+12)rating-=1.2;
    if(rating>best){best=rating;x=v;y=u}
   }
   if(ultReady()||s.ready)ultFire();
   if(!b.q114&&t>(b.ready114||0))Elite114.use()
  }
  TOUCH.on=true;TOUCH.mx=x;TOUCH.my=y;
  keys.Space=!!(w&&w.end-b.time<.16&&p.dashCd<=0&&hit(p,w));if(cc&&cc.end-b.time<.15&&p.dashCd<=0)keys.Space=true;
  if(keys.Space)locked++;
  updateBattle(1/60);flo=Math.min(flo,run.hp/S.maxHp)
 }
 return {id:o.id,title:e.name,t:Math.round(b.time),won:!!b.won,dead:!!b.dead,left:Math.round(e.hp/e.maxHp*100),low:Math.round(100*flo),goals:s.books||s.locks||s.cores||s.waves||0,locked,err:wlErrList().map(s=>[s.site,s.msg]).slice(0,2)}
}

function exercise(search,fn,opts,seed){
 const engine=new Function('require','__dirname',base.replace('let rand=930','let rand='+seed)+';return engine')(require,root);
 const sim=engine(search);
 const row=JSON.parse(sim.call('JSON.stringify(('+fn.toString()+')('+JSON.stringify(opts)+'))'));
 assert.deepEqual(sim.log,[]);assert.deepEqual(row.err,[]);
 return {seed,...opts,...row}
}
const bosses=[],tower=[];
for(const seed of [930,951,978]){
 for(const kit of [0,1,2])bosses.push(exercise('?stage=test',fight129,{kit},seed));
 for(let id=35;id<44;id++)tower.push(exercise('?land='+id,towerTest129,{id,kit:1},seed));
 for(const id of [39,42,43])tower.push(exercise('?land='+id,towerTest129,{id,kit:2},seed))
}
console.table(tower);console.table(bosses);
