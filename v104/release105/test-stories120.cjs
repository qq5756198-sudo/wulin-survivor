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
const samples=check113(`
let issues=new Set(), samples=0, blank=new Set();
for(const e of Quest88.all){
 const a=e.act||(EV3.includes(e)?3:EV2.includes(e)?2:1);
 for(let hp of [1,49,199,200])for(let cash of [0,40,250])for(let max of [0,1]){
  function reset(){
    setup112(200,0,hp,Math.min(3,a));run.act=a;run.pos.f=[0,7,8,7,7][a];
    run.a84={next:8};run.tbag=[];run.rvWins=3;run.crystals=cash;run.hp=hp;run.ultNeed=100;run.ultClock=0;run.step86=0;run.drill=false;
    if(max){run.skills=Object.fromEntries(Object.keys(SK).map(k=>[k,SK[k].max]));Object.assign(run.flags,{quick88:true,fan:true,iceGuard:true,guard88:true,burst88:true,he19:true,bigHunt:2});run.relics=['dagou','beiming','youti','hulu','tongxing'];}
    computeStats()
  }
  reset();const options=Quest88.choose(e,true);
  for(let t=0;t<6;t++){
    const ops=Quest88.choose(e);
    if(ops.length<2||new Set(ops.map(o=>o.d)).size<ops.length||ops.some(o=>!o.t||/无事发生|undefined|NaN/.test(o.d)))issues.add(e.id+' DUP '+ops.map(o=>o.d).join('/'))
  }
  const capture=()=>JSON.stringify([run.hp,S.maxHp,run.score2,run.crystals,run.dmgBonus,run.flags,run.relics,run.stat,run.skills,run.tbag,run.drill,run.step86,run.rerolls]);
  for(const o of options){
    if(o.trial)continue;
    reset();const before=capture();o.r();computeStats();samples++;
    if(capture()===before)blank.add(e.id+' '+o.t+' '+o.d);
    if(run.hp<1||run.crystals<0||!isFinite(run.hp))issues.add(e.id+' BAD '+o.t+' '+o.d)
  }
 }
}
assert.equal(issues.size,0,[...issues].slice(0,8).join(' / '));
assert.equal(blank.size,0,[...blank].slice(0,8).join(' / '));
return samples
`);
const paths=check113(`
const v=Voyage116;let count=0;
const reset=(a)=>{setup112(200,0,120,a);run.pos.f=2;run.evs=[];run.ultNeed=100;run.ultClock=0};
const choose=(e,i)=>{
 const opts=Quest88.choose(e),o=opts[i];assert(o&&o.d);
 assert.equal(opts.length,new Set(opts.map(u=>u.d)).size);
 const reply=o.r();computeStats();v.conclude(e.id,o,i,reply);
 assert.equal(v.data().picks[e.id],o.pick120??i)
};
for(const [a,seed,middle,end] of [[1,'mushroom','sprout','kitchen'],[1,'bounty','fugitive','bench'],[1,'refugee','lantern','dawn'],[2,'a2ref','whistle','ledger'],[3,'e3_fan','nightshift','stands']]){
 const responses=new Set(),finals=new Set(),echoes=new Set();
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
  reset(a);assert(v.canStart(seed));choose(Quest88.by(seed),i);assert(!v.canStart(seed));
  for(const [id,n] of [[middle,j],[end,k]]){
   run=JSON.parse(JSON.stringify(run));run.pos.f++;assert(!v.due());
   run.pos.f++;assert(v.due());assert.equal(v.data().pending.id,id);
   const e=v.episode(id);assert(e.text&&!e.text.includes('undefined'));
   (id===middle?responses:finals).add(e.text);delete v.data().pending;choose(e,n)
  }
  assert(!v.due());assert(v.data().ends[end]);echoes.add(v.data().ends[end]);
  assert(v.echo('no',Plot98.no[2]).join('').includes(v.data().ending));count++
 }
 assert.equal(responses.size,3);assert.equal(finals.size,2);assert.equal(echoes.size,4)
}
reset(1);run.crystals=0;const refugee=Quest88.by('refugee');
assert.equal(Quest88.choose(refugee).map(o=>o.pick120).join(','),'1,2');
choose(refugee,0);assert(v.episode('lantern').text.includes('引擎'));
reset(1);v.data().jobs.refugee='帮他们修好引擎';assert(v.episode('lantern').text.includes('引擎'));
v.data().endingId='dawn';assert(v.lead('tower99_lamp','').includes('十九号'));
reset(1);run.hp=1;choose(refugee,1);assert.equal(S.maxHp,195);assert.equal(run.hp,1);
for(let k=0;k<3;k++)for(let i=0;i<3;i++){
 reset(3);run.route=k;run.line[3]=k;run.score2=40;
 const o=v.route(3,k,QEV[3][k])[i];assert(o.r());battle={boss:{hp:100,maxHp:100,b3:true}};
 qBossUpd();qBossUpd();assert.equal(battle.boss.hp,90);assert.equal(battle.boss.maxHp,90)
}
reset(1);run.pos=run.map[3][0];
for(const k of ['returnStep','stoke','rebut'])Road113.plan(k,2).a();
sbCore('battle');const p=player,b=battle;b.ult=0;p.dashCd=2;run.ultNeed=100;
Road113.dash(b,p);assert.equal(p.dashCd,0);p.dashCd=2;Road113.dash(b,p);Road113.dash(b,p);
assert.equal(p.dashCd,2);assert.equal(b.ult,36);b.time=6;Road113.took(b);assert.equal(b.pcT,9);
b.time=7;Road113.took(b);assert.equal(b.pcT,9);
for(const pair of [['张飞','包青天'],['王羲之','达摩'],['霍去病','裴旻']])
 for(const e of [...DREAMS,...DREAMS3,...MEMS])assert(!pair.every(s=>JSON.stringify(e).includes(s)));
return count
`);
const demo=boot113('?dock=1&stories=1');
demo.call("Voyage116.preview();assert.equal((UI.innerHTML.match(/data-demo=/g)||[]).length,9)");
assert.deepEqual(demo.log,[]);
console.log('V120.2 通过 · '+paths+' 条支线走法 · '+samples+' 次极端状态结算 · 旧档 / 低血 / 试演 / 首领 / 冲刺');
