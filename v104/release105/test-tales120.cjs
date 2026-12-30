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
const checks=check113(`
 const v=Voyage116,book=Tales120;
 const reset=(act=3,hp=100)=>{
  setup112(200,0,hp,Math.min(act,3));run.act=act;run.tbag=[];run.evs=[];run.ultNeed=100;run.ultClock=0;run.pos.f=2;run.crystals=300;run.rvWins=3;run.step86=0;run.a84={next:2};run.drill=false;computeStats()
 };
 const reload=()=>{run=JSON.parse(JSON.stringify(run));computeStats()};
 const act=id=>{const e=Quest88.by(id);return e.act||(EV3.includes(e)?3:EV2.includes(e)?2:1)};
 const scenes=new Set(),echoes=new Set(),lines=new Set(),visits=new Set(),roads=new Set();
 for(let i=0;i<7;i++)for(let j=0;j<3;j++){
  reset(5);run.a98={i,choices:[]};
  const before=JSON.stringify(run),options=book.finalOptions(i,null);assert.equal(JSON.stringify(run),before);
  assert.equal(options.length,3);scenes.add(options[j][0]);assert(!/undefined|NaN/.test(options[j][1]));
  options[j][2]();const after=JSON.stringify(run);options[(j+1)%3][2]();assert.equal(JSON.stringify(run),after);
  reload();book.finalOptions(i,null)[(j+2)%3][2]();assert.equal(run.a98.links120[i],j);
  const key=['saved','trial','free','truth','brace','gate','duel'][i],base=Plot98[key][2],out=book.echo(key,base);
  assert.equal(out.length,base.length+1);assert(out.every(x=>typeof x==='string'&&x.includes('|')));assert(run.flags.road113?.length);echoes.add(out.find(x=>!base.includes(x)));
 }
 assert.equal(scenes.size,21);assert.equal(echoes.size,21);
 for(const [id,[seed,rows]] of Object.entries(book.visits))for(const row of rows){
  reset(act(seed));const source=Quest88.choose(Quest88.by(seed),true);
  assert(source.some(o=>o.t===row[0]),seed+' unavailable '+row[0]+' '+source.map(o=>o.t).join(' / '));
  reset(act(id));v.data().jobs[seed]=row[0];
  const donor=seed==='wanxiang'&&row[0].startsWith('答应');if(donor){run.dmgBonus=.18;run.flags.donor113=true}
  reload();assert.equal(book.lead(id,''),row[1]);
  for(let n=0;n<12;n++){
   const options=Quest88.choose(Quest88.by(id)),linked=options.find(o=>o.link120);
   assert(linked,id+' ← '+row[0]+' '+options.map(o=>o.t).join('/'));assert.equal(linked.t,row[2]);
   assert(options.length>=2&&options.length<=3);assert.equal(new Set(options.map(o=>o.d)).size,options.length)
  }
  const pick=Quest88.choose(Quest88.by(id)).find(o=>o.link120);pick.r();computeStats();assert(run.hp>=1);visits.add(pick.line120);
  if(donor){assert(!run.flags.donor113);assert.equal(run.dmgBonus,0)}
 }
 assert.equal(visits.size,38);
 for(const dr of [...DREAMS,...DREAMS3])for(let i=0;i<3;i++)for(const hp of [1,200]){
  reset(2,hp);const out=Road113.dream(dr,dr.o());assert.equal(out.length,3);
  const msg=out[i].r();assert(msg&&!/undefined|NaN/.test(msg),dr.id+' '+msg);assert(run.hp>0);
  lines.add(msg.split('　')[0]);reload();assert.equal(v.data().dreams120[dr.id],i);assert(v.data().journal[0][1].includes(msg.split('　')[0]));
  if(i===2)assert(Road113.dream(dr,dr.o())[2].t.includes('倒着走'));
 }
 assert.equal(lines.size,60);
 for(let k=0;k<3;k++)for(let j=0;j<3;j++){
  reset(3);run.route=k;run.line[3]=k;run.relics=[QCH[k][1]];computeStats();
  const opts=v.route(3,k,QEV[3][k]);assert(opts[0].d.includes('本次增加'));opts[j].r();reload();const f=v.data();
  const line=book.routeEnd(f,k);assert(v.echo('no',Plot98.no[2]).includes(line));roads.add(line);
 }
 assert.equal(roads.size,9);
 for(let j=0;j<3;j++){
  reset(3);run.flags.cageNote=true;const opts=Quest88.choose(Quest88.by('e3_white'));assert.equal(opts.length,3);opts[j].r();
  assert.equal(!!run.flags.exposed88,j===0);assert(j===1||run.flags.road113.length>0);
 }
 for(const [a,k] of [[1,2],[2,0],[3,1]]){
  reset(a,1);run.route=k;const opt=v.route(a,k,QEV[a][k])[1];assert(opt.d.includes('改扣'));opt.r();computeStats();assert(run.hp===1&&S.maxHp<200)
 }
 return {finalChoices:echoes.size,visits:visits.size,dreams:lines.size,routeEndings:roads.size}
`);
console.log('V120.3 回访、无重复领取、残血支付、旧梦、路线和终幕回声通过',checks);
