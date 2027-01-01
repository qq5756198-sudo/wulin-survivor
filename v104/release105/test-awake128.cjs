// V128 · Test the shipped client inside isolated, disposable storage. No network or device storage.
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
function rules(){
const check128=(ok,msg)=>{if(!ok)throw Error('V128 '+msg)};
dialog=(q,next)=>next?.();newRun();run.pos=run.map[4][0];run.pos.type='battle';run.systemOn=true;run.level=12;
run.relics=[];run.skills={wrench:2,xianglong:2,jiuyang:3};computeStats();sbCore('battle');
const b=battle;check128(window.__wl.version===128&&Awake128.on(b),'version');
const set=new Set();for(let i=0;i<96;i++){
 const ch=levelChoices();check128(ch.length===3&&new Set(ch.map(o=>o.k)).size===3,'duplicate or missing');
 check128(ch.some(o=>o.t==='up')&&!ch.some(o=>o.rec),'choice');
 for(const c of ch)if(c.why?.includes('此重激活'))set.add(c.k);
}
check128(set.has('xianglong')&&!S.paths128.龙焰,'preview');
const e={x:player.x+70,y:player.y,hp:20,maxHp:100,big:true,buT:2,vulnT:2,poT:2};
gainSkill('xianglong',true);
check128(S.paths128.龙焰===1&&Math.abs(Awake128.power(b,e,'xianglong')-1.12)<.001,'three ranks');
check128(Awake128.power(b,e,'tanzhi')===1,'no off-school boost');
run.relics=['liehuo','xuantie'];computeStats();
check128(Math.abs(Awake128.power(b,e,'jiuyang')-1.21)<.001,'relic applied once');
run.skills.xianglong=5;run.skills.jiuyang=5;computeStats();
for(let i=0;i<12;i++)check128(levelChoices().some(o=>o.t==='fuse'&&o.k==='f_longxiao'),'fusion');
for(const k of SKILL_POOL)run.skills[k]=3;
run.relics=['liehuo','shenghuo','shehun','chuanxin','ruanwei','duxin','yanjiaxin','jinshe'];
computeStats();check128(Object.values(S.paths128).filter(x=>x===2).length===8,'8 paths');
check128(bagHtml().includes('武学搭配')&&bagHtml().includes('追命'),'bag');
b.time=4;b._guDash=3;run.hp=S.maxHp*.4;
for(const f of V62PAIR){if(f==='f_yunvtaiji')continue;
 const v=Awake128.power(b,e,f);
 check128(v>1&&v<=1.30,'fusion bonus '+f)
}
check128(Awake128.reduce(b,100)===82&&Awake128.reduce(b,100)===100,'ward');
b.time+=7;check128(Awake128.reduce(b,100)===82,'ward cd');
let before=run.hp;Awake128.power(b,e,'hama');check128(run.hp>before,'healing');let old=run.hp;Awake128.power(b,e,'hama');check128(run.hp===old,'shared healing cooldown');
const lo=Awake128.tower(0,1),hi=Awake128.tower(8,90);check128(lo<hi&&hi<28100,'bounded scaling');
const table=[{ik:'shop_page',n:'推演残页'}];run.skills={wrench:3,xianglong:4,jiuyang:3};run.rerolls=1;
Awake128.shelf(table);
check128(table[0].n.includes('游龙十八爪')&&table[0].p===105,'shop');
table[0].a();check128(table[0].unavailable()&&run.v57q.includes('xianglong'),'finisher');
table.at(-1).a();check128(run.rerolls===2&&table.at(-1).unavailable(),'reserve');
const clean=JSON.parse(JSON.stringify(run));S.paths128={};run=clean;computeStats();
check128(S.paths128.龙焰===2&&!run.awake128,'rebuild after reload');
const h={id:'flamer',rv:false},c={index:0,heavy:true,side:1},v={marks:[],sec:1};
Object.assign(e,{x:player.x-266,y:player.y});Awake128.style(b,e,h,c,v);check128(c.fires.length===3&&!v.last,'fire');
c.index=1;player.x+=115;const w={marks:[],sec:1};Awake128.style(b,e,h,c,w);
Awake128.impact(b,e,h,c,w,false);check128(c.fires.length===0,'sweep');
const a={heavy:true,side:1,index:1},m={marks:[],sec:1};Awake128.noteSkill('tanzhi');Awake128.style(b,e,{id:'mirr'},a,m);
check128(m.marks.length===2&&a.copy==='tanzhi','mirror');
const track=Ink104.path(e,player,18),m2={move:track,marks:[{track,r:42}],sec:1,last:true};
Awake128.style(b,e,{id:'mantis'},{heavy:true,index:2,pins:[track[7]],side:1},m2);
check128(m2.crash&&m2.move.length<track.length,'bone');
check128(!Awake128.on({...b,floor:3})&&!Awake128.on({...b,trial88:{}}),'opener');
const nearby={x:player.x+8,y:player.y,hp:30,dead:false};
e.x=player.x+130;e.hunt120={open:b.time+1.3,expose:1.5};b.elite=e;b.enemies=[nearby,e];b.awake128={fx:[]};
check128(nearest(player.x,player.y,300)===e&&nearest(player.x,player.y,80)===nearby,'focus range');
b.skillT.xianglong=2;b.hunt120={free:0};Awake128.release(b,e,{id:'ting'},{riposte:true},false);
check128(b.skillT.xianglong<.2,'riposte');b.skillT.xianglong=2;Awake128.release(b,e,{id:'ting'},{riposte:true},false);
check128(b.skillT.xianglong===2,'riposte cooldown');
check128(!wlErrList().length,'game error');
return [Object.keys(S.paths128).length,run.rerolls];
}
function story(params127){
dialog=(q,next)=>{next?.()};Land117.launch(params127.id);
const b128=battle,e128=b128?.a84?.e||b128?.boss;
if(!b128)return [params127.id,state,'missing'];
let phases128=new Set(),kinds128=new Set(),late128=new Set();
for(let i=0;i<(params127.len||840)&&battle===b128&&!b128.dead&&!b128.won;i++){
 const b=b128,z=b.a98,d=b.awake128,e=e128;
 if(z?.frozen)UI.firstElementChild.querySelector('#skip98').click();
 if(b.paused)b.paused=false;
 b.pendingLv=0;
 if(e?.subOn?.L)for(const x of e.subOn.L)if(x.hp>0){x.hp=0;killEnemy(x)}
 if(e?.shield)breakShield();if(e&&i===270){for(let j=0;j<12&&e.hp>e.maxHp*.65;j++)e.hp=e.maxHp*.64}
 if(e&&i===1040&&!z?.white)e.hp=e.maxHp*.29;
 if(z?.white&&i>425&&z.sky&&i%25===0){
    const o=d?.tether?.o||z.suns.find(o=>!o.got);
    if(o){player.x=o.x;player.y=o.y;z.near=o;Chapter98.steal(b)}
 }
 if(z?.white&&i>675&&z.phase===2&&!z.sky)e.hp=e.maxHp*.31;
 if(z?.white&&z.phase===3&&d?.rim?.length){
   let q=d.rim[0];if(d.counter){player.x=0;player.y=0}else{player.x=q.x;player.y=q.y}
 }
 if(z?.white&&d?.event?.refuge)Object.assign(player,{x:d.event.refuge.x,y:d.event.refuge.y});
 player.inv=1.3;
 updateBattle(1/60);
 if(b.awake128&&battle===b){
  if(i%7===0){Awake128.draw(LC,b,b.time,false);Awake128.over(LC,b,b.time,false)}
  phases128.add(z?.phase||b.awake128.phase||0);
  if(b.awake128.event)kinds128.add(b.awake128.event.id||b.awake128.event.kind);
  if(z?.signals.length)late128.add(z.signals[0].kind);
 }
}
const d128=b128.awake128,z128=b128.a98;
return [params127.id,b128.floor,e128?.name||z128?.key,Math.round(b128.time),[...phases128],[...kinds128],d128?.orders||0,z128?.white?[z128.stolen,d128?.rescued,d128?.rim?.length,d128?.final,b128.a84.team.length]:[...late128],wlErrList().map(e=>[e.site,e.msg]).filter(x=>!/styleSheets/.test(x[1])).slice(0,2)]
}
assert.deepEqual(probe('?stage=4',rules),[1,2]);
const ids=[14,57,58,24,59,63,34,61,62,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52];
const names=new Set();
for(const id of ids){
 // Only this structural test advances health thresholds with invulnerability. Never use these runs as balance data.
 const row=probe('?land='+id,story,{id,len:1550});
 assert(row.length===9&&row[3]>=5,JSON.stringify(row));
 assert.deepEqual(row[8],[],JSON.stringify(row));
 if(id===51){
  assert.deepEqual(row[4],[1,2,3]);assert(row[5].includes('edict'));assert.equal(row[7][0],7);
  assert(row[7][1]>0&&row[7][2]<7&&row[7][4]>0,'rescue + sun counter '+JSON.stringify(row))
 }
 if(id===52)assert.deepEqual(row[4],[1,2,3]);
 if(id>=35&&id<=43)assert(row[4].some(p=>p>=2),JSON.stringify(row));
 if(row[1]<=35)for(const name of row[5])names.add(name);
}
assert.equal(names.size,9,[...names].join(','));
console.log('V128 · 8 martial pairings, 16 relic slots, skill upgrade and counter checks, '+ids.length+' encounters');
