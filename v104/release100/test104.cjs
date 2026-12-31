'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const suite=fs.readFileSync(path.join(__dirname,'test.cjs'),'utf8');
const engine=new Function('require','__dirname','fs','path','assert',suite.slice(suite.indexOf('const old='),suite.indexOf('const test=engine('))+';return engine')(require,__dirname,fs,path,assert);
const checks=`
 Object.assign(Image.prototype,{complete:true,naturalWidth:342,naturalHeight:361});
 const g104=layerCanvas(500,500).getContext('2d'),stack104=[];
 let strokes104=0;
 g104.globalAlpha=1;g104.path80=null;                      // 描动作轨迹的开关只有图鉴页会开，假画布别替它打开
 g104.save=()=>stack104.push(g104.globalAlpha);
 g104.restore=()=>{assert(stack104.length>0);g104.globalAlpha=stack104.pop()};
 for(const key of ['translate','arc','scale','rotate','moveTo','lineTo','ellipse','bezierCurveTo','quadraticCurveTo','setTransform','fillRect']){
  g104[key]=(...args)=>{strokes104++;assert(args.every(x=>typeof x==='boolean'||Number.isFinite(x)),key+' '+args)}
 }
 const paint104=(b)=>{
  const t=b.time;
  Force104.far(g104,b);Force104.under(g104,b);Force104.front(g104,b);
  assert.equal(stack104.length,0);assert.equal(b.time,t);
 };
`;
const a=engine('?stage=52');
const result=a.call(checks+`
 UI.firstElementChild.querySelector('.next98').click();
 const b=battle,e=b.a84.e,I=Ink104,A=Tactics104;
 assert.equal(window.__wl.version,127);assert.equal(A.id(e,b),154);
 const move104=(x,y,vx,vy)=>Object.assign(player,{x,y,vx,vy});
 const npc={x:0,y:0,type:'mantis'},kit=['slam','charge','pools','blink'];
 const open104=()=>A.choose({...npc},kit,0);
 move104(60,0,0,0);assert.equal(open104(),'slam');
 move104(390,0,0,0);assert.equal(open104(),'blink');
 move104(210,0,0,145);assert.equal(open104(),'pools');
 for(let j=0;j<12;j++)assert.equal(new Set(kit.map((_,i)=>A.choose(npc,kit,i))).size,kit.length);
 const P=I.path({x:0,y:0},{x:320,y:0},73);
 assert(I.inside(P,I.at(P,.5),1));assert(!I.inside(P,{x:160,y:0},18));
 const laser={x:0,y:0,ang:0,len:820,arc104:82,w:24,t:0,warn:1};
 move104(248,0,0,0);A.onRay(b,laser);assert(A.rayHit(laser,player));
 const locked=JSON.stringify(laser.track);
 move104(248,181,0,0);A.onRay(b,laser);assert.equal(locked,JSON.stringify(laser.track));assert(!A.rayHit(laser,player));
 const sims=new Set();
 for(let i=0;i<183;i++){
  const p=I.style(i);sims.add(p.k);
  const sim=(fps)=>{
   const o={x:0,y:0,vx:213,vy:0,r:7,id104:i,spin104:1};
   for(let j=0;j<fps;j++){A.fly(b,o,1/fps);o.x+=o.vx/fps;o.y+=o.vy/fps}
   assert(Math.abs(Math.hypot(o.vx,o.vy)-213)<1e-5);
   assert(A.shots.get(o).path.length<=6);
   I.missile(g104,o,A.shots.get(o),p,fps===30);
   o.own=true;const v=o.vy;A.fly(b,o,.041);assert.equal(o.vy,v);
   return o
  };
  const u=sim(30),v=sim(90);
  assert(Math.hypot(u.x-v.x,u.y-v.y)<3.7);
  for(const low of [true,false]){
   I.impact(g104,5,12,119,.236,p,low);I.field(g104,0,0,105,.73,p,1.4,low);
   I.charge(g104,13,40,70,.88,p,5.2,low);
   I.beam(g104,P,40,.26,p,.24,low,true);I.beam(g104,P,40,.68,p,.64,low);
  }
  if(i>=138)I.demo(g104,i-138,88,59,160,2,{wind:.5,cast:.84,action:i});
  assert.equal(stack104.length,0)
 }
 assert.equal(sims.size,12);
 for(let i=0;i<9;i++){
  const q={a84:{e:npc,i}},z={rush:i===0||i===5,haz:[{x:0,y:0,a:0,w:41,len:362}]};
  move104(189,0,0,0);A.plan4(q,z);
  if(z.rush){
   assert(I.inside(z.track,player,4));
   const r={track:z.track,to:.29},o={x:0,y:0};
   for(let n=0;n<29;n++){assert(A.rush(o,r,n/100,.01));o.x+=o.vx*.01;o.y+=o.vy*.01}
   assert(Math.abs(o.x-362)<.001&&Math.abs(o.y)<.001)
  }
 }
 for(const key of ['gun','court','cages','archive','hold','convoy','guards','white','shadow']){
  for(const kind of ['line','dash']){
   const o={from:{x:kind==='dash'?0:-855,y:0},to:{x:kind==='dash'?337:930,y:0},kind};
   A.plan5({a84:{e:npc},a98:{key,seq:2}},o);
   assert(I.inside(o.track,player,5),key+' '+kind);
   assert(!I.inside(o.track,{x:189,y:156},42))
  }
 }
 const kinds=['slash','bolt','qi','beam','line','ring','vortex','palm','bigpalm','taiji','image'];
 b.atks=kinds.map(kind=>({kind,e,x:20,y:15,x0:0,y0:1,x2:199,y2:31,ang:.3,arc:1.8,r:14,R:115,vx:221,vy:1,life:.5,t:.25,delay:.19,boom:true}));
 b.lasers=[laser];
 b.v55=['met','mark','blink','laser','vortex','spiral','safe','cross'].map(k=>({e,k,x:6,y:7,r:82,land:.6,fuse:.5,warn:.75,t:.47,w:21,wd:47,a:1,zs:[{x:132,y:0}]}));
 b.hz=['wave','pool','storm','bomb'].map(k=>({k,x:3,y:6,sx:100,sy:45,r:83,R:331,grow:.42,life:2,land:1.1,t:.49}));
 b.tz=[{x:43,y:41,t:.69,warn:.83,r:128,kind:'orbit'}];
 Force104.cue(b,e,true);Force104.hit(b,player,30,true);
 for(let j=0;j<16;j++){
  b.time+=.04;b.atks.forEach(o=>o.t=j*.042-.13);
  paint104(b)
 }
 assert.equal(wlErrList().length,0);
 [sims.size,kinds.length,strokes104]
`);
assert.deepEqual(a.log,[]);
console.log('V104 locked paths, range decisions, 30/90 Hz flight, 183 palettes, hero attacks, balanced canvas',result);

const runSeries=(route,program)=>{
 const env=engine(route);const info=env.call(checks+program+';assert.equal(wlErrList().length,0);[strokes104,runs104]');
 assert(info[0]>0);
 assert.deepEqual(env.log,[]);console.log('Encounter rendering',route,info)
};
const steps=`
 let runs104=0;
 function run104(b){
  runs104++;
  for(let i=0;i<460&&b===battle&&!b.dead&&!b.won;i++){
   player.inv=1;
   updateBattle(1/60);
   if(i%9===0)paint104(b);
  }
 }
`;
runSeries('?stage=4',steps+`
 for(let i=0;i<9;i++){
  Act84.resume(true);run.pos={f:i,type:i===8?'boss':'elite',gift:-1};sbCore(run.pos.type);
  run104(battle)
 }
`);
runSeries('?stage=52',steps+`
 for(const [i,j] of [[1,1],[2,1],[3,1],[4,1],[5,1],[5,3],[6,1],[7,1],[8,3]]){
  run.a98.i=i;run.a98.j=j;run.pos=run.map[i][0];sbCore(run.pos.type);run104(battle)
 }
`);
const prepare=suite.slice(suite.indexOf('const prep102='),suite.indexOf('for(let act=1;act<=3;act++){',suite.indexOf('const prep102=')));
runSeries('?stage=4',steps+prepare+`
 for(let a=1;a<=3;a++){
  for(let i=0;i<3;i++){
   const b=prep102(a,'elite',i);if(!b.elite)spawnElite();rvWith(rvSpawn);pwUpd(1/60);run104(b);
   run104(prep102(a,'boss',i))
  }
 }
`);
