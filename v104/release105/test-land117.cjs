'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:85000');
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const x=boot('?land=39');
const call=s=>{try{return x.call(s)}catch(e){console.error('failed at',s.slice(0,60),e.stack?.split('\n').filter(x=>x.length<220).slice(0,10),x.log.slice(-2));process.exit(1)}};
call(`dialog=(lines,next)=>next?.();assert(landDemo117&&preview115&&!demo116);assert(Land117.places.length===66);const before117=JSON.stringify(Object.entries(localStorage));`);
call(`function ground117(){const b=battle;Field87.camera(b);if(b.a84)Act84.floor(b);else{drawGroundLo(b.time);drawFloorTheme()}drawShrLo()}`);
const storageBefore=Array.from(x.storage);
const seen=new Set(),tools=new Set();let fights=0;
for(let i=0;i<66;i++){
 call('Land117.gallery('+i+')');
 const row=JSON.parse(call('JSON.stringify(Land117.places['+i+'])'));
 assert(!seen.has(row.name));seen.add(row.name);
 if(i>=64)continue;
 call('Land117.launch('+i+')');
 if(i===60||i===53){
   assert.equal(call('Chapter98.current()'),i===53?'coin':'fix');
 }else{
  assert.equal(call('state'),'battle','battle '+i+' '+row.name);
  assert.equal(call('Land117.idFor(battle)'),i,row.name);
  call('battle.time=1.5;battle.paused=false;updShr(.02);ground117()');
  assert.equal(call('battle.shr?.length||0')+call('battle.shr89?1:0'),row.tool?1:0,row.name);
  fights++;
  if(row.tool){
   tools.add(row.tool);
   assert.equal(call('(battle.shr89||battle.shr[0]).k'),row.tool);
   call(`(()=>{
    const b=battle,o=b.shr89||b.shr[0];player.x=o.x;player.y=o.y;player.dashT=0;run.hp=S.maxHp*.6;
    const step=()=>{updShr(.05);Field89.tick(b,.05);Land117.after(b)};
    step();
    if(['beacon','cluster','scroll','bell'].includes(o.k)){
     assert(!o.done);player.dashT=.08;step();assert(o.done)
    }
    if(o.k==='trap'){
     assert.equal(o.uses,2);assert.equal(o.burst117.length,2);
     b.paused=true;Land117.after(b);assert.equal(o.burst117.length,2);
     b.paused=false;b.time+=.81;step();assert.equal(o.burst117.length,0)
    }
    if(o.k==='pair'){player.x=o.other.x;player.y=o.other.y;step()}
    if(o.k==='pod'||o.k==='stele')for(let j=0;j<64;j++){b.time+=.05;step()}
    assert(b.lit117!=null,'no effect '+o.k);ground117()
   })()`)
  }
 }
 assert.equal(call('wlErrList().length'),0,row.name+' '+call('JSON.stringify(wlErrList())').slice(-330));
 call('Land117.back();assert(!battle);assert(before117===JSON.stringify(Object.entries(localStorage)))');
}
assert.deepEqual(Array.from(x.storage),storageBefore);assert.equal(fights,62);assert.equal(tools.size,10);
assert.deepEqual(x.log,[]);
console.log('V117:',seen.size,'places,',fights,'playable arenas,',tools.size,'devices, saved game isolated');
