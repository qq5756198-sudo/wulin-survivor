'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:85000');
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const base=path.resolve(__dirname,'../dist/client');
const main=fs.readFileSync(path.join(base,'index.html'),'utf8').match(/src="\.\/(wulin-[\da-f]+\.js)"/)[1];
const j=fs.readFileSync(path.join(base,main),'utf8');
const x=boot('?dock=1');
const go=code=>{try{return x.call(code)}catch(e){console.error(code.slice(0,110),String(e),e.stack?.split('\n').filter(l=>l.length<150).slice(0,10));process.exit(1)}};
go("dialog=(l,next)=>next?.();Voyage116.preview();");
const before=Array.from(x.storage);
assert.equal(go("window.__wl.version"),125);
assert.match(go('UI.innerHTML'),/禾二丫/);assert.match(go('UI.innerHTML'),/地球代表团长/);
assert.match(go('UI.innerHTML'),/小石/);assert.doesNotMatch(go('UI.innerHTML'),/赛前留影|陆行舟|data-who="2"/);
go(`Voyage116.data().heard={'2-2':1,'3-2':1};Voyage116.home(()=>{},2,2)`);
assert.doesNotMatch(go('UI.innerHTML'),/陆行舟|data-topic|重看签字|报名/);
go('Voyage116.home(()=>{},3,2)');assert.match(go('UI.innerHTML'),/多放点/);
assert.match(go("Voyage116.lead('bento','')"),/撒了把葱/);
assert.equal(go("Voyage116.lead('replay','原文')"),'原文');
go('showCamp()');assert.doesNotMatch(go("UI.innerHTML"),/陆行舟|data-k="lx"/);
assert.equal(go("Object.keys(CAMP).join()"),'he,tz,yj');
assert.equal(go("PROLOGUE.length"),15);
assert(go("PROLOGUE.some(l=>l.who==='陆行舟')"));
for(const [line,scene,m] of [['普通的一天','','calm'],['我没有！那箱晶石是他们自己塞进货舱的！','','worry'],['花完了。还送一回全场投屏。','','smile'],['熟客再减一百。','','trade'],['他们把小石带走了！','','worry'],['商队完了……','','calm'],['','market','trade'],['飞雨，别去！','trap','worry'],['说好了，你请。','shop','smile'],['飞雨！别管我了！','','worry'],['地球赢了','','smile']]){
 assert.equal(go('Mood118.choose('+JSON.stringify(line)+','+JSON.stringify(scene)+')'),m);
 const url=go('Mood118.file("'+m+'")');
 assert(fs.existsSync(path.join(base,url)));
}
for(const [topic,mood] of [[-1,'smile'],[0,'smile'],[1,'calm'],[2,'worry']]){
 const pic=go("Voyage116.home(()=>{},0,"+topic+");UI.firstElementChild.querySelector('.bust116 img').src");
 assert.equal(pic,go("Mood118.file('"+mood+"')"));
}
assert(j.includes("Mood118.face('','market')"));
assert(!j.includes('Voyage116.warrant('));assert(!j.includes('Land117.sky('));
assert(!j.includes('赛前留影 · 未播出'));assert(!j.includes("【陆行舟的录音】"));
assert.equal(go('Floor118.table.length'),66);
go(`(()=>{
 const ids=new Set();
 for(const p of Land117.places){
  const [s,r,a,b]=Floor118.table[p.id];
  assert(Ground105.has(a)&&Ground105.has(b));assert(s>=-1&&s<12&&r>=0&&r<=3);
  if(s>=0)ids.add(s);
  assert(!String(Floor118.sheet(p).src).includes('vista117/'));
  for(const [cx,cy] of [[0,0],[-439,-162],[156,188]])Floor118.paint(LC,p,cx,cy,488,317,Ground105.fill,Ground105.prop)
 }
 assert.equal(ids.size,12);
 assert.equal(Mood118.sprite('bento'),'ey_smile');assert.equal(Mood118.sprite('a2bet'),'ey_trade')
})()`);
assert.deepEqual(Array.from(x.storage),before);assert.deepEqual(x.log,[]);
console.log('V118 deck: 3 speakers, 4 expressions, 12 ground tiles, 66 map entries, replay and old topic IDs checked.');
