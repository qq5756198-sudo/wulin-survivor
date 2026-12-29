'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('const c=new Proxy({','const c=new Proxy({path80:null,')
 .replace('timeout:20000','timeout:100000')
 .replace("querySelectorAll(k){return",`querySelectorAll(k){if(k==='[data-look]')return ['116','119','120'].map(l=>{const n=this.querySelector('look'+l);n.dataset.look=l;return n});return`);
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const x=boot('?land=0&look=116',{testSave:'unchanged'});
const before=Array.from(x.storage);
function check(){
 dialog=(l,next)=>next?.();
 const ready=i=>Object.assign(i,{complete:true,naturalWidth:768,naturalHeight:512});
 ready(img105('props'));
 assert.equal(Stage120.mode,'116');
 Land117.gallery(0);
 for(const look of ['119','120','116']){
  UI.firstElementChild.querySelector('look'+look).click();
  assert.equal(Stage120.mode,look);
  assert(UI.firstElementChild.innerHTML.includes('data-look="'+look+'" aria-pressed="true"'))
 }
 const rnd=Math.random;
 let samples=0;
 try{
  for(const look of ['116','119','120']){
   Stage120.select(look);
   for(const p of Land117.places){
    ready(Ground105.tile(p.tile));ready(Stage120.sheet(p));
    if(look==='120'&&p.id<35)assert.equal(Stage120.material(p),SCENES[p.id].tile);
    if(p.id>=35&&p.id<=52)assert.equal(Stage120.material(p),p.id<44?'tower':'temple');
    Math.random=()=>{throw Error('map advanced run RNG '+look+' '+p.id)};
    for(const [w,h] of [[480,270],[280,500],[715,224]]){
     Stage120.sample(LC,p,w,h);
     const items=Stage120.paint(LC,p,24,-20,w,h);
     if(look==='119')assert.equal(items.length,0);
     for(const d of items)assert(Number.isFinite(d.x+d.y+d.w+d.h));
     samples++
    }
    Math.random=rnd
   }
  }
 }finally{Math.random=rnd}
 assert.equal(samples,594);
 Land117.launch(0);
 assert.equal(state,'battle');
 LW=510;LH=270;CY=0;player.x=0;player.y=0;
 const draw=x=>{CX=x;return drawGroundLo(1.2)};
 for(const look of ['120','119','116','120']){
  Stage120.select(look);
  if(look==='119'){assert.equal(draw(0).length,0);continue}
  for(const x of [0,12,80,5]){
   const d=draw(x).find(d=>d.type==='wreck');
   assert(d,'missing wreck '+look);
   const pos=Stage120.recipe(Land117.places[0]).lm.find(v=>v[0]==='wreck');
   assert(Math.abs(d.x+x-LW/2-pos[1])<.01,'world anchor shifted')
  }
 }
 CX=CY=0;
 assert.equal(Stage120.select('invalid'),'120');
 const d={x:255,y:135,h:25,w:35};
 assert(!Stage120.visible(d));d.x+=110;
 battle.shr89={x:110*WU,y:0};assert(!Stage120.visible(d));
 battle.shr89.done=true;assert(Stage120.visible(d));
 return samples
}
try{
 const n=x.call('('+check.toString()+')()');
 assert.deepEqual(Array.from(x.storage),before);
 const normal=boot('?look=116');
 assert.equal(normal.call('Stage120.select("119")'),'120');
 assert.equal(normal.call('Stage120.mode'),'120');
 console.log('V120: '+n+' map renders, 3 looks, camera cache, player and device clearance, atlas isolation and default game look passed')
}catch(e){console.error(String(e),e.stack?.split('\n').filter(l=>l.length<250).slice(0,11));process.exitCode=1}
