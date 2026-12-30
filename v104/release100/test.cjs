'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.join(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace("querySelectorAll(k){return","querySelectorAll(k){if(k==='[data-i]'){return [...this.innerHTML.matchAll(/data-i=[\\x22'](\\d+)[\\x22']/g)].map(m=>{let n=this.querySelector('card'+m[1]);n.dataset.i=m[1];return n})}return")
 .replace('getContext:()=>c,','getContext:()=>Object.create(c),')
 .replace('setTimeout:noop','setTimeout:(f,d)=>{if(d===280)f()}');
const engine=new Function('require','__dirname',setup+';return engine')(require,old);
const test=engine('?stage=4');
const go=s=>test.call(s);
go(`
 const click99=k=>UI.firstElementChild.querySelector(k).click();
 const pick99=i=>uiKey({key:String(i+1),code:'Digit'+(i+1)});
 const active99=()=>run.a84.tower99;
 const row99=()=>active99().rows[active99().cursor];
 const act99=id=>Tower99.visit(row99().nodes.findIndex(n=>n.id===id));
 const fresh99=()=>Act84.resume(true);
 const pretendWin99=()=>{battle.a84.allow=true;battle.a84.e.dead=true;battle.won=true;run.tStealQ=[];Act84.reward(battle);if(state==='reward')pick99(0)};
`);

const cwd=path.join(__dirname,'../dist/client');
const dir=path.join(cwd,'foes100');
const index=fs.readFileSync(path.join(cwd,'index.html'),'utf8');
assert(index.includes('V120.2 ·'));assert(index.includes('id="act100"'));assert(!index.includes('id="tower99"'));
assert.equal(go('window.__wl.version'),120);assert.equal(go('window.__wl.patch'),2);assert(!go("UI.innerHTML.includes('海选 · ')"));
assert(go("UI.innerHTML.includes('map late100')&&UI.innerHTML.includes('node ')&&UI.innerHTML.includes('mapinner')"));
const sizes={};
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.png'))){
 const b=fs.readFileSync(path.join(dir,f));const W=b.readUInt32BE(16),H=b.readUInt32BE(20);
 assert.equal(b[25],6);assert(W>85&&H>85&&W<630&&H<630);// V111：同一角色的动作图（webp）必须和原 PNG 尺寸一致
 const w=fs.readFileSync(path.join(cwd,'art105/foes',f.replace('.png','.webp'))),x=w.toString('latin1',12,16);assert.equal(x,'VP8X');
 assert.deepEqual([1+w.readUIntLE(24,3),1+w.readUIntLE(27,3)],[W,H],f);sizes['./art105/foes/'+f.replace('.png','.webp')]=[W,H]
}
const vm=require('node:vm');
for(const f of ['motion.js','rig103.js','paint.js','book.js'])new vm.Script(fs.readFileSync(path.join(dir,f),'utf8'),{filename:f});
const script=fs.readFileSync(path.join(cwd,'foes.html'),'utf8');for(const f of ['motion.js','rig103.js','paint.js','book.js'])assert(script.includes('./foes100/'+f));
const mock='Object.assign(Image.prototype,{complete:true,naturalWidth:342,naturalHeight:361});';
go(mock);
const count=go(`
 const files=${JSON.stringify(sizes)};
 const cv100=layerCanvas(530,530).getContext('2d');
 let depth100=0,body100=0;
 cv100.save=()=>depth100++;
 cv100.restore=()=>{depth100--;assert(depth100>=0)};
 cv100.drawImage=(im,...args)=>{if(typeof im?.src==='string'&&im.src.startsWith('./art105/foes/')){assert(files[im.src],im.src);++body100}else if(im?.width>0&&im?.height>0&&args.length===8){assert(args[0]+args[2]<=im.width&&args[1]+args[3]<=im.height);++body100}assert(args.every(Number.isFinite))};
 const names100=new Set(Foes100.names);assert.equal(names100.size,45);
 let count100=0;
 for(let id=0;id<45;id++){
  const list=Motion100.list(id),boss=[4,8,16,17].includes(id),little=id>=18&&id<=34;
  assert.equal(list.length,boss?36:little?4:12);assert.equal(list.length,new Set(list).size);
  assert(files[Foes100.file(id)]);Motion100.warm(id);
  const signatures=new Set(),celSets=new Set();
  for(let a=0;a<list.length;a++){
   let signature='',cel='';
   assert(Motion100.seconds(id,a)>0);
   for(let k=0;k<=36;k++){
    const u=k/36,m=Motion100.sample(id,a,u);
    signature+=[m.index,m.dx,m.dy,m.angle,m.fx].join(',')+'|';cel+=m.index;
    if(m.index)assert(files[Motion100.get(id,m.index).src]);
    const bits=Motion100.preview(id,a,u,1+(k%3));
    const before=body100;
    assert(Foes100.draw(cv100,id,215,410,320,u*2,bits));assert.equal(depth100,0);
    assert(body100>before);
   }
   signatures.add(signature);celSets.add(cel);count100++
  }
  assert.equal(signatures.size,list.length);
  if(boss)assert.equal(celSets.size,list.length)
 }
 count100
`);
console.log('Unique tracks',count,'samples',count*37,'PNG files',Object.keys(sizes).length);
const check=`
 const savedHero101=player;player={x:100,y:0};
 // Sustained idle and travel never cause a strike. Previews still expose all poses.
 for(let id=0;id<45;id++){
  const e={x:0,y:0},s={e,i:id,echo:[],turn:0},b={time:0,a84:s},st={};
  for(let i=0;i<601;i++){
   b.time=i/30;
   const rest=Actors100.motion(st,id,b,e,s,null,0);
   assert.equal(rest.action,0);assert.equal(rest.cel,0);
   const move=Actors100.motion(st,id,b,e,s,null,.9);
   assert.equal(move.action,id===13||id===34?0:1);assert.equal(move.cast,0);
   if(!(i%60)){
    assert(Foes100.draw(cv100,id,180,250,126,b.time,rest));assert.equal(depth100,0)
   }
  }
 }
 for(const id of [4,8,16,17]){
  for(let i=0;i<24;i++){
   const e={x:-60,y:-20},s={e,i:id,turn:i+1,echo:[]};
   const kind=id===17?['dash','circle'][i%2]:['line','circle','dash'][i%3];
   const o={at:3,end:4,haz:i%3===1?[{r:135}]:[],safe:i%3===2,a:.2};
   const z=id<16?null:{phase:1+Math.floor(i/8),seq:i%8+1,white:id===16,shadow:id===17,signals:[{kind,end:4,from:{x:0,y:0},to:{x:2,y:1}}]};
   const b={time:3,a84:s,a98:z},st={time:0,seed:0};
   if(z)Actors100.fifth(b,0);else{s.aim=o;Actors100.fourth(b,o)}
   b.time=3.68;
   const prep=Actors100.motion(st,id,b,e,s,z,0);
   assert(prep.wind>.9&&prep.u<.5);
   b.time=3.94;st.hit=b.time;
   const held=Actors100.motion(st,id,b,e,s,z,0);
   assert.equal(prep.action,held.action);assert.equal(prep.cel,held.cel);
   b.time=4;
   if(z)z.signals[0].fired=true;else{s.aim=null;s.last=o;Actors100.fourth(b,o,true)}
   const strike=Actors100.motion(st,id,b,e,s,z,0);
   assert.equal(prep.action,strike.action);assert.equal(strike.u,.5);assert.equal(strike.cast,1);
   assert(strike.cel);b.time=4.27;
   const follow111=Actors100.motion(st,id,b,e,s,z,0);assert.notEqual(follow111.cel,strike.cel);
   b.time=4.85;assert.equal(Actors100.motion(st,id,b,e,s,z,0).action,0)
  }
 }
 {
  const e={x:0,y:0,type:'swarm'},s={i:0},b={a84:s,time:0};
  for(const id of [16,17]){
   const caster={x:-100,y:-10},s2={e:caster},z2={seq:2,phase:1,white:id===16,shadow:id===17,signals:[]};
   const b2={time:1,a84:s2,a98:z2};Actors100.fifth(b2,0);
   const pose=Actors100.motion({},id,b2,caster,s2,z2,0);
   assert.equal(pose.wind,0);assert.equal(pose.cast,1)
  }
  let count=0,old=0;
  for(let i=0;i<300;i++){
   b.time=i/30;Actors100.contact(b,e);
   const hit=Actors100.motion({},18,b,e,s,null,0).cast;
   if(hit>0&&old===0)count++;
   old=hit
  }
  assert.equal(count,1);
  const gun={anchor98:{},type:'shell'},z={shots:15};b.a98=z;
  for(let i=0;i<150;i++){
   b.time=10+i/30;
   assert.equal(Actors100.motion({},34,b,gun,s,z,0).cast,0)
  }
  b.time=15;Actors100.release(b,gun);assert.equal(Actors100.motion({},34,b,gun,s,z,0).cast,1);
  const boss={x:-40,y:0};s.i=8;s.e=boss;s.aim={at:15,end:16,a:0,haz:[]};
  Actors100.fourth(b,s.aim);s.aim=null;b.time=16;
  assert.equal(Actors100.motion({},8,b,boss,s,null,0).action,0)
 }
 for(const id of [0,8,45,51,89,123,127]){
  const e={x:0,y:0,r:20},st={seed:.4};
  for(let j=0;j<480;j++){
   const p=Motion75.advance(st,e,id,j/30,1/30,0,0,0,false,false,true);
   assert.equal(p.slot,-1)
  }
  st.shot=16;st.signal=1;
  assert.equal(Motion75.advance(st,e,id,16,1/30,0,0,0,false,false,true).slot,1)
 }
 player=savedHero101;
`;
go(check);
const fifth=engine('?stage=5');
assert(fifth.call("UI.innerHTML.includes('map late100')&&UI.innerHTML.includes('mapinner')"));
fifth.call("assert(!UI.innerHTML.includes('海选 · '));uiKey({key:'1'});assert(UI.innerHTML.includes('say98')&&!UI.innerHTML.includes('say98 dlg'))");
const duel=engine('?stage=52');
duel.call(mock+`
 assert(UI.innerHTML.includes('prep100'));UI.firstElementChild.querySelector('.next98').click();assert.equal(state,'battle');
 assert.equal(Actors100.idOf(battle,battle.a84.e),16);
 const b100=battle,e100=b100.a84.e;
 assert(Actors100.enemy(e100));assert(e100._q.h>0);
 const normal100=LC;const new100=Actors100.begin(b100);assert.notEqual(normal100,new100);
 LC=new100;try{drawEnemyLo(e100)}finally{LC=normal100}
 Actors100.compose();
 // The headless engine omits the legacy hero preload. Exercise the real enemy pass on both paths.
 drawHeroLo=()=>{};drawBattle();assert.equal(LC,normal100);
 assert.equal(wlErrList().length,0);
`);
console.log('Verified original map UI, dialogue and combat layers, idle, contact, artillery, cancelled attacks, 96 timed boss attacks and recovery');
// Run the actual spawn, roll, HUD and pause code with the test engine.
const profile=engine('?stage=4');
const harness=`
const rT={totals:0,ranges:{},layouts:0,names:0};
const check102=(b,e,lo,hi,who)=>{
 assert(e&&!e.dead,'no '+who);
 const a=e.tal;assert(a?.length>=lo&&a.length<=hi,who+' '+a?.length);
 assert.equal(new Set(a).size,a.length);
 for(const id of a)assert(TAL[id]?.n&&TAL[id]?.d,'no entry '+id);
 const pos=rT.ranges[who]||[99,0];rT.ranges[who]=[Math.min(pos[0],a.length),Math.max(pos[1],a.length)];
 rT.totals++;rT.names+=a.length;
 const p=FoeTalents102.palette(e);assert.equal(p.items.length,a.length);
 assert.equal(new Set(p.items.map(o=>o.color)).size,a.length);
};
const draw102=b=>{
 for(const [w,h,m] of [[320,568,true],[667,375,true],[844,390,true],[1440,900,false]]){
  W=w;H=h;TOUCH.dev=m;
  const words=[];
  SC.fillText=(t,x,y,cap)=>{assert(Number.isFinite(x+y));assert(cap===undefined||cap>0);words.push({t:String(t),x,y,cap,c:SC.fillStyle})};
  SC.measureText=t=>({width:[...t].reduce((n,c)=>n+(c.charCodeAt(0)>128?12:7),0)});
  Field87.hud();Field89.stage();
  const bar=b.bars89;assert(bar);const boxes=[];
  const pane=FoeTalents102.details(b);
  for(const row of bar.rows){
   const e=row.e;
    // V105：几个强敌时血条左右并排，每条有自己的左右边界，点哪条开哪条
   const l=row.x0??bar.x0,q=row.x1??bar.x0+bar.width;
   for(const o of boxes)assert(l>=o[1]||q<=o[0]||row.y0>=o[3]||row.y0+row.step<=o[2],'bars overlap');
   boxes.push([l,q,row.y0,row.y0+row.step]);
   assert.equal(FoeTalents102.hit(b,l+4,row.y0+5),e);
   assert(!FoeTalents102.hit(b,bar.x0-60,row.y0+5));
   const p=FoeTalents102.palette(e);
   // V119 paints each tint separately. Count only labels inside this enemy's own chip.
   const line=words.filter(z=>z.x>=l&&z.x<q&&z.y>=row.y0&&z.y<=row.y0+row.step);
   assert(line.length);let num=0;
   for(const z of line){
    assert(z.x+z.cap<=q+1,'talent width');
    if(/^[+][0-9]+$/.test(z.t)||/^[0-9]+门天赋$/.test(z.t)){num+=parseInt(z.t,10);continue}
    const entry=p.items[num++];assert.equal(z.t,entry.entry.n);
    assert.equal(z.c,FoeTalents102.stateOf(b,e,entry.key)?'#aca4b2':entry.color)
   }
   assert.equal(num,p.items.length);
   assert(p.items.every(q=>pane.includes(esc(q.entry.n))));
  }
  rT.layouts++;
 }
 TOUCH.dev=false;W=1280;H=720;
};

`;
const early=profile.call(harness+`
const dialog102=dialog;
const prep102=(a,k,r=0)=>{
battle=null;newRun();
Object.assign(run,{act:a,base:[0,0,15,25][a],pos:{f:k==='boss'?(a===1?14:9):5,type:k,mod:null,gift:-1},route:r,line:{1:r,2:r,3:r},bossPick:{},cqDone:true,boonDone:true,xm:0});
run.rv={id:['','ting','yan','lanpo'][a],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];
if(a===3)run.rv3=run.rv;
computeStats();
sbCore(k);
return battle;
};dialog=(q,next)=>{if(next)next()};
for(let act=1;act<=3;act++){
 const [lo,hi]=Talents85.ranges[act];
 for(let cycle=0;cycle<12;cycle++){
  const n=cycle%3;
  const b=prep102(act,'elite',n);
  if(!b.elite)spawnElite();
  rvWith(rvSpawn);
  pwUpd(1/60);
  check102(b,b.elite,lo,hi,'elite'+act);check102(b,b.rival,lo,hi,'rival'+act);
  if(cycle===0){
   draw102(b);
   const e=b.rival,k=e.tal[0];e.tBroke[k]=1;
   assert.equal(FoeTalents102.stateOf(b,e,k),'已破');
   b.v57seal=[{e,t:k,until:b.time+1}];assert.equal(FoeTalents102.stateOf(b,e,k),'封印');
   b.rival.dead=true;draw102(b);
   assert.equal(b.bars89.rows.length,1);
  }
  const r=prep102(act,'boss',n);pwUpd(1/60);
  check102(r,r.boss,hi,hi,'boss'+act);
  if(cycle===0)draw102(r)
 }
 prep102(act,'battle');sbCore('elite',Team83.round());const high=Talents85.ranges[act+1][1];
 check102(battle,battle.elite,high,high,'team'+act);draw102(battle)
}

const growth=[];
for(let act=1;act<=3;act++){
 let b=prep102(act,'elite');
 const r=run.rv,series=[];
 for(let j=0;j<8;j++){
  if(j)sbCore('elite');
  b=battle;
  r.wc[r.id]=j;
  rvWith(rvSpawn);pwUpd(1/60);
  const e=b.rival;
  const st=run.rvT[act],count=e.tal.filter(k=>V68RSS.includes(k)).length;
  if(j){assert(e.tal.includes(st.x.at(-1)));assert(e.tal.includes(st.sv.at(-1)));assert(count>0)}
  assert(e.tal.length<=Talents85.ranges[act][1]);
  series.push(count)
 }
 growth.push(series);
}

dialog=dialog102;
assert.equal(wlErrList().length,0);
[rT,growth]
`);
const late=engine('?stage=4'),ending=engine('?stage=52');
const fourth=late.call(harness+`
const fourT=[];
for(let i=0;i<9;i++){
 Act84.resume(true);run.pos={f:i,type:i===8?'boss':'elite',gift:-1};sbCore(run.pos.type);
 const b=battle,e=b.a84.e,n=[8,9,10,10,20,12,13,14,14][i];
 check102(b,e,n,n,'arena'+i);fourT.push([e.name,e.tal.length]);
 draw102(b)
}

assert.equal(wlErrList().length,0);
[fourT,rT.layouts]
`);
const finalAct=ending.call(harness+`
const fifthT=[];
for(const [i,j] of [[1,1],[2,1],[3,1],[4,1],[5,1],[5,3],[6,1],[7,1],[8,3]]){
 run.a98.i=i;run.a98.j=j;run.pos=run.map[i][0];sbCore(run.pos.type);
 const b=battle,e=b.a84.e,q=FoeTalents102.palette(e);
 assert(q.items.length&&!e.tal.length);assert.equal(new Set(q.items.map(p=>p.color)).size,q.items.length);
 draw102(b);
 fifthT.push([b.a98.key,q.items.length]);
 if(b.a98.white){assert.equal(e.hp,205000);b.a98.stolen=7;assert.equal(FoeTalents102.stateOf(b,e,q.items[1].key),'已破')}
}

assert.equal(wlErrList().length,0);
[fifthT,rT.layouts]
`);
for(const session of [profile,late,ending])assert.deepEqual(session.log,[]);
console.log('Rolled and rendered',JSON.stringify(early),JSON.stringify(fourth),JSON.stringify(finalAct));
