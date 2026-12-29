'use strict';
// Uses the shipping bundle. No browser/phone required for geometry and input tests.
// Visual testing is separate. In particular this cannot validate a real iOS keyboard.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.resolve(__dirname,'../release98'),base=path.resolve(__dirname,'../dist/client');
const read=name=>fs.readFileSync(path.join(base,name),'utf8'),html=read('index.html');
const file=html.match(/src="\.\/(wulin-[a-f0-9]+\.js)"/)[1];
assert(html.includes('V120.1 ·'));
assert(!read(file).includes('orientation.lock('));
const css=fs.readFileSync(path.join(__dirname,'viewport119.css'),'utf8').trim();
assert(html.includes(css));
for(const k of ['--zone119','--stick119','--second119','--h119','--w119','--sa-top119','--sa-left119','--sa-right119','--sa-bottom119'])assert(css.includes(k),k);
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('TOUCH.reset=()=>{};','')
 .replace("addEventListener(t,f){this['on'+t]=f}", "addEventListener(t,f){const first=this['on'+t];this['on'+t]=first?e=>{first.call(this,e);f.call(this,e)}:f}")
 .replace('const x={id,textContent:',"const x={id,firstElementChild:id==='#tcs'?{style:{}}:null,textContent:")
 .replace('style:{setProperty:noop,removeProperty:noop}',"style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}}")
 .replace('o.window=o.self=o;',String.raw`
 o.window=o.self=o;
 o.events={};o.addEventListener=(t,f)=>{(o.events[t]??=[]).push(f)};
 if(seed.touch){o.innerWidth=390;o.innerHeight=844;o.matchMedia=q=>({matches:q==='(pointer:coarse)',addEventListener:noop,addListener:noop})}
 o.visualViewport={scale:1,addEventListener:o.addEventListener};
 `);
const boot=new Function('require','__dirname',setup+';return engine')(require,old);
const x=boot('?land=6'),run=s=>x.call(s);
const phone=boot('?land=39',{touch:1});
assert(phone.call("W===390&&H===844&&PX===1&&TOUCH.dev&&document.documentElement.style['--h119']==='844px'&&wlErrList().length===0"));
const dims=[
 // W, H, left notch, right notch, top safe area, home indicator, touch
 [320,568],[360,640],[375,667],[390,844,0,0,47,34],[412,915,0,0,35,24],[430,932,0,0,59,34],
 [568,320],[640,360],[667,375],[740,360,30,0,0,15],[812,375,44,44,0,21],[844,390,47,47,0,21],
 [915,412,0,36,0,16],[932,430,59,59,0,21],[768,1024,0,0,24,20],[1024,768,0,0,24,20],
 [800,480,0,0,0,0,false],[1024,576,0,0,0,0,false],[1280,720,0,0,0,0,false],[1440,900,0,0,0,0,false],
 [1920,1080,0,0,0,0,false],[2560,1440,0,0,0,0,false],[3840,2160,0,0,0,0,false],[480,880,0,0,0,0,false]
];
run("assert.equal(window.__wl.version,120);audioInit=()=>{};dialog=(l,next)=>next?.();Land117.launch(6);assert(tcBattleActive());const game119=battle,hp119=run.hp;UI.innerHTML=''");
const storage=Array.from(x.storage);
const report=run(`(()=>{
 const sizes119=${JSON.stringify(dims)};
 let controls=0,layouts=0;
 for(const [w,h,l=0,r=0,t=0,b=0,touch=true] of sizes119){
  {
   innerWidth=w;innerHeight=h;TOUCH.dev=touch;
   getComputedStyle=()=>({paddingLeft:l+'px',paddingRight:r+'px',paddingTop:t+'px',paddingBottom:b+'px'});
   for(const d of [1,1.5,2,3]){
    devicePixelRatio=d;QUAL='high';resize();mobPX();applyMob();insets73();
    assert.equal(W,w);assert.equal(H,h);assert.equal(cv.width,Math.round(w*DPR));assert.equal(cv.height,Math.round(h*DPR));
    assert.equal(VW,LW*WU);assert.equal(VH,LH*WU);
    assert.equal(LW,Math.ceil(w/PX));assert.equal(LH,Math.ceil(h/PX));assert(!size119());
    assert(cv.width*cv.height<=Math.max(4005000,w*h));
    if(!touch&&w===1280)assert.equal(PX,2);
    if(touch){
     const dd=Math.min(d,2);
     assert.equal(PX,Math.max(.75,Math.min(Math.max(1,Math.floor(h*dd/300*.75*2)/2)/dd,Math.max(1,Math.floor(w/360*4)/4))));
    }
    const vw=VW,vh=VH;QUAL='low';resize();mobPX();qualDPR();
    assert.equal(DPR,1);assert.equal(VW,vw);assert.equal(VH,vh);
    QUAL='mid';resize();layouts++;
   }
   const m=hud119(w,h,touch,safe73);
   assert(m.L>=l&&m.Tp>=t&&m.R<=w-r);
   if(!m.tall){
    assert(m.L+m.bw+9<=m.cx-m.cw/2);
    assert(m.cx+m.cw/2+8<=m.R-m.pause-m.rw)
   }
   assert(m.cw>120&&m.rw>65);
   if(touch)
   for(const left97 of [false,true])for(const pad97 of ['low','normal','high'])for(const size97 of ['s','m','l']){
    Object.assign(SET,{size97,pad97,left97});controls119();
    const p=pads119(w,h,safe73,SET);
    assert.equal(TC.style['--second119'],p.second+'px');
    assert.equal(TC.style['--zone119'],p.zone+'px');
    const u=w-l-r,v=h-t-b;
    assert(p.stick/2<=p.mid&&p.stick/2+p.mid<=p.zone);
    assert(p.stickBottom>=p.stick/2&&p.stickBottom+p.stick/2<v);
    assert(p.zone+8<=u-p.second-p.steal);
    assert(p.edge+p.flash+9<=p.second);
    assert(v-p.rise-p.size-11-p.talent>=60);
    assert(Math.min(p.flash,p.talent,p.steal)>=44);
    for(const n of [1,3,6,9,17,29]){
     const z=slots119(w,h,true,safe73,SET,n,t+125,false);
     assert(z.lo>=l&&z.hi<=w-r);
     assert(z.per*z.size+(z.per-1)*z.gap<=z.hi-z.lo);
     assert(z.y>=t&&z.y+z.size+(z.rows-1)*(z.size+11)<=h-b);
     if(z.y>h-b-p.rise-p.size*2-12)assert(z.lo>=p.left&&z.hi<=p.right)
    }
    controls++
   }
  }
  Field87.hud();tcTick();assert.equal(!!_tcShow,touch);assert.equal(_desk119,!touch);
  assert.equal(battle,game119);assert.equal(run.hp,hp119);assert.equal(wlErrList().length,0)
 }
 return [layouts,controls]
})()`);
run(`
 const point119=(pointerId,clientX=103,clientY=660)=>({pointerId,clientX,clientY,preventDefault(){},type:'pointerdown',pointerType:'touch'});
 const event119=type=>events[type].forEach(f=>f({type}));
 const tick119=()=>{const work=q119.splice(0);work.forEach(f=>f(0))};
 const pad119=k=>TC.querySelector('#'+k);
 const q119=[];requestAnimationFrame=f=>q119.push(f);
 getComputedStyle=()=>({paddingLeft:'0',paddingRight:'0',paddingTop:'0',paddingBottom:'0'});
 TOUCH.dev=true;innerWidth=390;innerHeight=844;request119();request119();
 assert.equal(q119.length,1);tick119();assert.equal(W,390);assert.equal(H,844);
 SET.roam97=true;SET.left97=false;
 pad119('tcz').onpointerdown(point119(1));assert(!TOUCH.on); // A floating stick starts under the finger.
 events.pointermove.forEach(f=>f({...point119(1,130,660),type:'pointermove'}));
 assert(TOUCH.on&&TOUCH.mx===1&&TOUCH.my===0);
 pad119('tcd').onpointerdown(point119(2));
 pad119('tcu').onpointerdown(point119(3));assert(TOUCH.on&&keys.Space&&keys.KeyE);
 event119('orientationchange');innerWidth=844;innerHeight=390;request119();tick119();
 assert(!TOUCH.on&&!keys.Space&&!keys.KeyE);assert.equal(TOUCH.mx,0);assert.equal(TOUCH.my,0);
 assert.equal(W,844);assert.equal(H,390);assert.equal(battle,game119);
 pad119('tcd').onpointerdown(point119(4));assert(keys.Space);
 pad119('tcd').onlostpointercapture({...point119(4),target:pad119('tcd')});assert(!keys.Space);
 visualViewport.height=328;request119();tick119();assert.equal(H,328);
 visualViewport.scale=1.2;request119();tick119();assert.equal(H,390);
 delete visualViewport.height;visualViewport.scale=1;
 pad119('tcp').click();assert(battle.paused);resume();assert(!battle.paused);
 TOUCH.dev=false;innerWidth=1024;innerHeight=576;resize();tcTick();assert(_desk119);
 pad119('tcp').click();assert(battle.paused);resume();assert(!battle.paused);
 assert.equal(battle,game119);assert.equal(run.hp,hp119);assert.equal(wlErrList().length,0)
`);
assert.deepEqual(Array.from(x.storage),storage);assert.deepEqual(x.log,[]);
console.log('V119 geometry and input:',dims.length,'viewports,',report[0],'DPR/quality checks,',report[1],'touch layouts, rotation, multi-touch, pause and resume');
