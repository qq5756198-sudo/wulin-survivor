'use strict';
// V105 只改样子：同样的随机数、同样的走位，V104 和 V105 每一秒的战斗数字必须完全一样。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const cl=path.join(__dirname,'../dist/client'),old=path.join(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0];
const make=file=>new Function('require','__dirname',(file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup)+';return engine')(require,old);
const V104='wulin-3b05019d8a8c.js',a=make(V104),b=make();
const script=(act,kind,skills,secs)=>`(()=>{
 dialog=(q,next)=>{if(next)next()};battle=null;newRun();
 Object.assign(run,{act:${act},base:[0,0,15,25][${act}],pos:{f:'${kind}'==='boss'?(${act}===1?14:9):5,type:'${kind}',mod:null,gift:-1},route:0,line:{1:0,2:0,3:0},bossPick:{},cqDone:true,boonDone:true,xm:0});
 run.rv={id:['','ting','yan','lanpo'][${act}],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(${act}===3)run.rv3=run.rv;
 for(const [k,l] of ${JSON.stringify(skills)})if(SK[k])run.skills[k]=l;
 computeStats();sbCore('${kind}');const o=battle,log=[];
 for(let i=0;i<60*${secs}&&battle===o&&!o.dead&&!o.won;i++){
  if(o.paused)o.paused=false;player.x+=Math.cos(i/90)*1.4;player.y+=Math.sin(i/70)*1.1;player.inv=1;updateBattle(1/60);
  if(i%60===0)log.push([Math.round(o.time*100),o.kills,o.crystals,o.foes?.length??o.enemies?.length??0,Math.round((o.foes||o.enemies||[]).reduce((n,e)=>n+(e.hp||0),0)),Math.round((o.boss?.hp||0)+(o.elite?.hp||0)+(o.rival?.hp||0)),o.xp??run.xp??0,Math.round(run.hp*10)])
 }
 return JSON.stringify({log,err:wlErrList().map(e=>[e.site,e.msg]).slice(0,3),dmg:S.dmg,hp:S.maxHp})
})()`;
const ids=JSON.parse(a('?stage=4').call('JSON.stringify(Object.keys(SK))'));
let n=0,sec=0;
for(const act of [1,2,3])for(const kind of ['battle','elite','boss'])for(let k=0;k<2;k++){
 const skills=[0,1,2,3,4].map(i=>[ids[(act*7+k*11+i*5+kind.length)%ids.length],1+(i+k)%5]);
 const s=script(act,kind,skills,kind==='boss'?40:30),x=JSON.parse(a('?stage=4').call(s)),y=JSON.parse(b('?stage=4').call(s));
 assert(x.log.length>5,'fight too short '+act+kind);assert.deepEqual(y.err,x.err);assert.deepEqual(y,x,`act ${act} ${kind} ${skills}`);n++;sec+=x.log.length
}
// 所有数值表（天赋、武功、敌人、宝物）逐字相同；只允许文字说明和画法变化
const tables=['SK','TAL','MODS','ACHV','RELICS','SKN'],pick=t=>`(()=>{try{return JSON.stringify(${t},(k,v)=>typeof v==='function'?undefined:v)}catch(e){return ''}})()`;
for(const t of tables){const x=a('?stage=4').call(pick(t)),y=b('?stage=4').call(pick(t));if(x)assert.equal(y,x,t)}
console.log('V104 = V105 combat numbers:',n,'fights,',sec,'seconds,',ids.length,'skills in the pool');
