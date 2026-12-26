'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
// 在隔离的内存存档里运行打包后的正式引擎。
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('timeout:20000','timeout:90000')
 .replace("querySelectorAll(k){return",`querySelectorAll(k){if(k==='[data-buy]')return Array.from((this.html||'').matchAll(/data-buy="(\\d+)"/g),m=>{const b=this.querySelector('[data-buy="'+m[1]+'"]');b.dataset.buy=m[1];return b});return`);
function engine112(file){
 const code=file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup;
 return new Function('require','__dirname',code+';return engine')(require,old)
}
const fixture=`
dialog=(q,next)=>{if(next)next()};battle=null;newRun();
const setup112=(base,extra,hp,act=3)=>{
 battle=null;state='map';Object.assign(run,{act,base:[0,0,15,25][act],pos:{f:4,type:'shop',mod:null,gift:-1},route:2,line:{1:2,2:2,3:2},bossPick:{},boonDone:true,cqDone:true,xm:0,
   stat:{maxhp:0,dmg:0,cd:0,area:0,speed:0,crit:0,armor:0},dmgBonus:0,maxHpBase:base,hp,xx:{d:0,h:extra,s:0,n:0},relics:[],skills:{wrench:1},teq:null,score2:0,crystals:2000,rank2:1,rvWins:0,flags:{}});
 run.rv={id:['','ting','yan','lanpo'][act],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(act===3)run.rv3=run.rv;
 computeStats()
};
const life112=()=>[Math.ceil(run.hp),S.maxHp],btn112=k=>UI.firstElementChild.querySelector(k),buy112=i=>btn112('[data-buy="'+i+'"]').click();
`;
const boot113=engine112();
function check113(test){
 const x=boot113('?stage=4');x.call(fixture);
 const count=x.call('(()=>{'+test+'})()');
 assert.equal(x.call('wlErrList().length'),0,JSON.stringify(x.log).slice(0,320));
 assert.deepEqual(x.log,[]);
 return count
}
check113(`
 setup112(200,0,70,1);
 const list=Quest88.choose(Quest88.by('mushroom'));
 assert(list[0].d.includes('84'));list[0].r();assert.equal(run.hp,154);assert.equal(run.flags.road113[0].key,'tonic');
 setup112(200,0,200,1);
 const full=Quest88.choose(Quest88.by('mushroom'));
 full[0].r();computeStats();assert.equal(S.maxHp,212);assert.equal(run.hp,212);
 setup112(200,0,85,1);run.route=null;cycle78.assign(run);
 run.pos=run.map[3][0];run.pos.done=true;
 Quest88.choose(Quest88.by('mushroom'))[1].r();
 Road113.plan('pay',2).a();Road113.plan('oath',2).a();Road113.plan('lens',2).a();
 Road113.plan('page',2).a();Road113.plan('box',2).a();
 assert(flagLines().includes('再胜 2 场'));Save97.checkpoint();
 assert.equal(Save97.saved().r.flags.road113.length,6);
 run.flags={};Save97.resume();assert.equal(run.flags.road113[0].left,2);
 sbCore('battle');Road113.settle(battle);assert.equal(run.flags.road113[0].left,2);
 battle.won=true;endBattle();assert.equal(run.flags.road113[0].left,1);
 Road113.settle(battle);assert.equal(run.flags.road113[0].left,1);
 mapBase();sbCore('battle');
 const money=run.crystals,hp=run.hp,items=run.relics.length;assert.equal(S.maxHp,200);
 battle.won=true;Road113.settle(battle);Road113.settle(battle);
 assert.equal(run.flags.road113.length,0);assert.equal(run.stat.maxhp,24);assert.equal(run.hp,hp+24);assert.equal(run.crystals,money+163);
 assert.equal(run.relics.length,items+1);assert.equal(run.stat.dmg,.10);assert.equal(run.stat.crit,.06);
 assert(Object.keys(run.skills).length>1);
`);
check113(`
 setup112(200,0,75,1);run.pos=run.map[3][0];
 for(const id of ['tonic','blood','counter','rush','surge','fire','silk','edge','thunder'])Road113.plan(id,2).a();
 sbCore('battle');const b=battle,p=player;assert.equal(b.ult,run.ultNeed);assert.equal(run.ultClock,ULT_CD);assert(b.burst88);assert(p.inv>=5);
 p.inv=0;S.dodge=0;S.armor=0;hurtBase(10);assert.equal(run.hp,75);assert.equal(b.road113.counter,false);
 p.inv=0;hurtBase(10);assert.equal(run.hp,101);
 p.inv=0;hurtBase(10);assert.equal(run.hp,91);
 b.time=3;perfectDodge();b.time=6;perfectDodge();b.time=9;perfectDodge();assert.equal(run.hp,127);
 p.needRelease=false;p.dashCd=0;keys.Space=true;keys.KeyD=true;
 ubBase(.016);keys.Space=false;keys.KeyD=false;
 assert.equal(b.road113.moves,1);
 b.ebul.push({x:p.x,y:p.y,r:4},{x:p.x,y:p.y,r:14},{x:p.x+390,y:p.y,r:4});
 b.time=12;Road113.dash(b,p);assert.equal(b.ebul.length,2);assert.equal(b.pcT,14);
 b.time=15;Road113.dash(b,p);assert.equal(b.pcT,14);
 b.ebul.push({x:p.x,y:p.y,r:5});Road113.dash(b,p);assert.equal(b.ebul.length,3);
 b.dead=true;b.won=true;Road113.settle(b);assert(run.flags.road113.every(x=>x.left===2));
 b.dead=false;Road113.settle(b);assert(run.flags.road113.every(x=>x.left===1));
 Road113.plan('edge',2).a();assert.equal(run.flags.road113.filter(x=>x.key==='edge').length,1);
 assert.equal(run.flags.road113.find(x=>x.key==='edge').left,3);
 const orig=run;run=JSON.parse(JSON.stringify(orig));
 const o=Quest88.choose(Quest88.by('a2bet'))[0],z={...o.trial,o,original:orig,go:()=>{},targets:[],items:[],count:0};
 sbCore('battle',null,z);assert(!battle.road113);battle.won=true;Road113.settle(battle);
 assert.equal(orig.flags.road113[0].left,1)
`);
check113(`
 setup112(200,0,150,1);run.pos=run.map[3][0];
 Quest88.choose(Quest88.by('wanxiang'))[0].r();sbCore('battle');assert.equal(run.hp,138);assert.equal(run.dmgBonus,.18);
 setup112(200,0,150,1);run.pos=run.map[3][0];run.flags.wanxiang=true;sbCore('battle');assert.equal(run.hp,134);
 setup112(200,0,100,2);run.skills.tanzhi=SK.tanzhi.max;
 const save=Quest88.choose(Quest88.by('a2fung')).find(o=>o.tag==='专属');assert(save);save.r();
 assert.equal(run.flags.rescue88,1);assert.equal(run.crystals,2060);
 setup112(200,0,200,3);run.pos.f=7;
 assert(!Road113.plan('pay',2).d.includes('再胜'));
 for(const name of ['day','iron','rain','skin','map']){
  setup112(200,0,100,2);const choice=Road113.commission('seat77_'+name);choice.r();
  assert.equal(run.crystals,2030);assert(run.flags.road113.length>0);
 }
`);
// 每种事件在两档生命、两档现金与三种武功进度下生成。拿到选项不应预支或扣除费用。
const audit=check113(`
 let draws=0,actions=0,dreams=0,routes=0;
 const prep=(a,h,c,s)=>{
  setup112(200,0,h,Math.min(3,a));run.act=a;
  if(s)run.skills=Object.fromEntries(Object.keys(SK).map(k=>[k,s===1?2:SK[k].max]));
  run.tbag=[];run.a84={next:0};run.rvWins=3;run.crystals=c;run.relics=s?['dagou']:[];run.ultNeed=100;run.ultClock=0;run.drill=false;run.teq=null;run.step86=0;
  computeStats()
 };
 const capture=()=>JSON.stringify([run.hp,S.maxHp,run.score2,run.crystals,run.dmgBonus,run.flags,run.relics,run.stat,run.skills,run.tbag,run.drill,run.step86]);
 const valid=(name,opts)=>{
  assert(opts.length>=2&&opts.length<=3,name);
  assert.equal(new Set(opts.map(o=>o.t)).size,opts.length,name+' 标题重复');
  assert.equal(new Set(opts.map(o=>o.d)).size,opts.length,name+' 收益重复');
  for(const o of opts)assert(o.t&&o.d&&!/undefined|NaN/.test(o.d)&&typeof o.r==='function',name+' '+o.t)
 };
 for(const e of Quest88.all){
  const a=e.act||(EV3.includes(e)?3:EV2.includes(e)?2:1);
  for(let h of [55,200])for(let c of [0,300])for(let s of [0,1,2]){
   prep(a,h,c,s);
   const start=capture(),all=Quest88.choose(e,true);
   for(let t=0;t<8;t++){
    const options=Quest88.choose(e);
    valid(e.id,options);draws++;
    assert(options.every(o=>o.tag&&o.lane),e.id);
   }
   assert.equal(capture(),start,e.id+' 生成时改动了数值');
   for(const o of all){
    if(o.trial)continue;
    prep(a,h,c,s);
    const before=capture();o.r();computeStats();actions++;
    assert.notEqual(capture(),before,e.id+' '+o.t+' '+o.d+' '+s);
    assert(run.crystals>=0&&Number.isFinite(run.hp)&&run.hp>0&&Number.isFinite(S.maxHp),e.id+' '+o.t);
   }
  }
 }
 for(let s of [0,2])for(let h of [55,200]){
  for(const dr of [...DREAMS,...DREAMS3]){
   prep(2,h,300,s);const opts=Road113.dream(dr,dr.o());valid(dr.id,opts);
   assert.equal(opts.length,3);const before=capture();opts[2].r();assert.notEqual(before,capture(),dr.id);dreams++
  }
  for(let a of [1,2,3])for(let k of [0,1,2]){
   prep(a,h,300,s);run.line[a]=k;run.route=k;
   const opts=Road113.route(a,k,QEV[a][k].pool);valid(a+'-'+k,opts);
   for(let i of [1,2]){
    prep(a,h,300,s);run.line[a]=k;run.route=k;opts[i].r();
    assert(run.flags.road113?.length>0,a+'-'+k+'-'+i)
   }
   routes++
  }
 }
 assert.equal(Quest88.all.length,67);assert.equal(draws,6432);
 return {events:Quest88.all.length,draws,actions,dreams,routes}
`);
console.log('V113 choices, combat, stakes, save and settlement OK',audit);
