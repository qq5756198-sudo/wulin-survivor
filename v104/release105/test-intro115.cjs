'use strict';
// 演练真实开局的读档、翻页、跳过和交接。把选武功与收拾行囊的操作留给网页端测试。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../release98');
const harness=fs.readFileSync(path.join(root,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:120000');
const engine=new Function('require','__dirname',harness+';return engine')(require,root);
const lines=require('./prologue115.json');
assert.equal(lines.length,15);
assert.equal(new Set(lines.map(l=>l.art)).size,10);
assert.equal(lines.filter(l=>l.who==='地球代表团长').length,3);
assert(!lines.some(l=>/队长|陆承舟/.test(l.who+l.t)));
for(const [i,who,word] of [[0,'四阶拍卖师','地球'],[3,'禾二丫','地球是他们的'],[4,'地球代表团长','不卖'],[6,'禾二丫','七阶比武令'],[7,'曜衡','首战'],[9,'陆行舟','代表地球出战'],[14,'历飞雨','一个字']]){
 assert.equal(lines[i].who,who);assert(lines[i].t.includes(word));
}
const old={'v121.wlxcz_story77':'{"intro78":true,"seats":[4]}','v121.wlxcz_best':'{"routes":[1]}'};
function check(search,skipAt){
 const {storage,call}=engine(search,old);
 assert.deepEqual(JSON.parse(call('JSON.stringify(PROLOGUE)')),lines);
 assert(call('Prologue115.ready()'));
 call("let active115,exits115=0;\n UI.appendChild=p=>(active115=p);\n Image.prototype.addEventListener=()=>{};\n showMap=()=>{state='map'};\n const key115=code=>uiKey({code,preventDefault(){}});\n const embark115=()=>{Object.assign(run,{pos:run.map[0][0],boonDone:true,cqDone:true,scrollDone:1,packDone:1});\n node77(run.pos,()=>{exits115++;sbCore('battle')})};\n startRunBase()");
 for(let k=1;k<=15;k++){
  if(k===12){
   assert.equal(call('state'),'map');
   assert(call('read77().intro115'));
   call('embark115()');
   if(skipAt&&skipAt<12)break;
  }
  assert.equal(call('state'),'story');
  assert.equal(call('active115.dataset.line'),k);
  assert.equal(call('active115.querySelector(".text115").textContent'),lines[k-1].t);
  assert.equal(call('active115.querySelector(".speaker115 b").textContent'),lines[k-1].who);
  if(k===6){call('key115("ArrowLeft")');assert.equal(call('active115.dataset.line'),5);call('key115("ArrowRight")')}
  if(k===skipAt){call('key115("Escape")');if(k>=12)break;k=11;continue}
  call('key115("Enter")')
 }
 assert.equal(call('exits115'),1);
 assert.equal(call('state'),'battle');
 assert.equal(call('battle.floor'),1);
 assert(call('!battle.paused&&!battle.scene78&&battle.first81.wave===0&&player.inv>0'));
 assert(call('run.route==null'));
 if(search)assert.deepEqual(Object.fromEntries(storage),old);
 else assert.deepEqual(JSON.parse(storage.get('v121.wlxcz_story77')).seats,[4]);
}
check('',0);
check('?intro=1',0);
check('?intro=1',1);
check('?intro=1',13);
for(const stage of ['4','5','52'])assert(!engine('?intro=1&stage='+stage).call('preview115'));
console.log('V115 序章通过 · 15 句 · 10 幅画 · 回看与跳过 · 开幕战交接 · 旧存档及试玩隔离');

