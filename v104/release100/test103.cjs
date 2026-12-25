'use strict';
// Exercise the actual display paths. A moving shadow, aura or translation of a
// single image does not count: compare one plate with the other plates in the
// local coordinate frame of the first one. Texture reads are stubbed in the VM.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const cwd=path.resolve(__dirname,'../dist/client');
const suite=fs.readFileSync(path.join(__dirname,'test.cjs'),'utf8');
const setup=suite.slice(suite.indexOf('const old='),suite.indexOf('const test=engine('));
const run=new Function('require','__dirname','fs','path','assert',setup+';return engine')(require,__dirname,fs,path,assert);
const test=run('?stage=4');
const go=test.call;
const textures=Array.from({length:45},(_,id)=>{
 const file=fs.readFileSync(path.join(cwd,'art105/foes',id+'.webp'));
 assert.equal(file.toString('ascii',12,16),'VP8X');
 return {naturalWidth:file.readUIntLE(24,3)+1,naturalHeight:file.readUIntLE(27,3)+1,complete:true}
});
go('const tex103='+JSON.stringify(textures));
const result=go(`
class Path2D{constructor(){return new Proxy({}, {get:()=>()=>{}})}}
const render103=layerCanvas(600,600).getContext('2d');
const jointFrames103=(fn,procedural=false)=>{
 let M=[1,0,0,1,0,0],stack=[],calls=[],arcs=[];
 function mul(u,v){
  const [a,b,c,d,e,f]=u,[x,y,z,w,i,j]=v;
  return [a*x+c*y,b*x+d*y,a*z+c*w,b*z+d*w,a*i+c*j+e,b*i+d*j+f]
 }
 function inv([a,b,c,d,e,f]){
  const k=a*d-b*c;
  assert(Math.abs(k)>1e-12);
  return [d/k,-b/k,-c/k,a/k,(f*c-d*e)/k,(e*b-a*f)/k]
 }
 Object.assign(render103,{path80:null,getTransform(){const [a,b,c,d,e,f]=M;return {a,b,c,d,e,f}},
  save(){stack.push(M)},restore(){assert(stack.length>0);M=stack.pop()},
  translate(x,y){M=mul(M,[1,0,0,1,x,y])},
  rotate(r){const s=Math.sin(r),c=Math.cos(r);M=mul(M,[c,s,-s,c,0,0])},
  scale(x,y){M=mul(M,[x,0,0,y,0,0])},
  transform(...a){M=mul(M,a)},
  drawImage(obj,...args){
   assert(args.every(Number.isFinite));assert(M.every(Number.isFinite));
   calls.push(M)
  },
  ellipse(){arcs.push(M)}
 });
 // V105：章鱼、水母的触手是当场画的曲线，不是贴图，直接比较曲线上的点
 const curve=(...a)=>calls.push([M[0]+a[0]/1e3,M[1],M[2],M[3]+a[1]/1e3,a[a.length-2],a[a.length-1]]);
 for(const k of ['quadraticCurveTo','bezierCurveTo','lineTo'])render103[k]=procedural==='path'?curve:()=>{};
 fn(render103);
 assert.equal(stack.length,0);
 if(procedural===true)calls=arcs;
 const count=calls.length;
 if(count<2)return [count,''];
 const I=inv(calls[0]);
 return [count,calls.slice(1).map(m=>mul(I,m).map(x=>Math.round(x*1e4))).join('|')]
};
const checks103=[],fails103=[];
function verify103(label,fn,procedural=false){
 let idle=new Set(),walk=new Set(),n=Infinity;
 for(let i=0;i<12;i++){
  const t=i*.19;
  for(const m of [0,1]){
   const [size,s]=jointFrames103(g=>fn(g,t,m,0,0),procedural);
   (m?walk:idle).add(s);n=Math.min(size,n)
  }
  jointFrames103(g=>fn(g,t,0,i<6?i/6:0,i>=6?(12-i)/6:0),procedural)
 }
 if(n<2||idle.size<4||walk.size<4)fails103.push([label,n,idle.size,walk.size]);
 checks103.push(n)
}
for(const a of Art74.actors){
 const e={type:a.key,sk:a.key,rival:a.role==='rival'};
 assert.equal(Art74.idOf(e),a.id,a.key);
 verify103('I-III '+a.id+' '+a.name,(g,t,m,w,k)=>Art74.paint(g,a.id,125,264,150,false,t,m?t*6.1:0,m,w,k,0,0,0,0,false,1,null),a.id===48||([9,39].includes(a.id)?'path':false))
}
let plates=0;
for(let i=0;i<45;i++){
 const im=Object.assign(Foes100.image(i),tex103[i]);
 const model=Rig103.prepare(i,im);
 const {parts,stack,page}=model;assert.equal(parts.length,stack.length);
 assert.equal(new Set(stack).size,parts.length);
 plates+=parts.length;
 for(const a of parts){
  assert(a.w>0&&a.h>0&&a.x+a.w<=page.width&&a.y+a.h<=page.height);
  assert(a.path.length%2===0&&a.path.length>=6);
  if(a.parent!=null)assert(a.parent<a.j)
 }
 verify103('IV-V '+i+' '+Foes100.names[i],(g,t,m,wind,cast)=>{
  assert(Foes100.draw(g,i,125,264,150,t,{move:m,gait:m?t*5:0,wind,cast,live:true,low:false,flat:true,cel:0}))
 });
 const frozen=t=>jointFrames103(g=>Foes100.draw(g,i,125,264,150,t,{live:true,still:true,low:true,flat:true}))[0];
 assert.equal(frozen(0),frozen(1.5))
}
assert.equal(checks103.length,183);
[checks103.length,plates,fails103]
`);
console.log('Relative part motion (183 models), late joints and exceptions',JSON.stringify(result));
assert.equal(result[2].length,0);
assert.deepEqual(test.log,[]);

// Exercise actual spawn and draw dispatch including the Act III prison guard.
// Fill the texture slots as boot would. Keep the real ID lookup, layers and cues.
const boot=setup.replace("setup+';return engine'",`setup.replace("call(bundle);","call(bundle.replace('let ready=false;\\\\n const icons=new Map();','let ready=true;for(let i=0;i<4;i++)textures.push(new Image());const icons=new Map();'));")+';return engine'`);
const real=new Function('require','__dirname','fs','path','assert',boot+';return engine')(require,__dirname,fs,path,assert)('?stage=4');
const actual=real.call(`
Object.assign(Image.prototype,{complete:true,naturalWidth:420,naturalHeight:400});
class Path2D{constructor(){return new Proxy({}, {get:()=>()=>{}})}}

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

const ids103=new Set(),roles103=new Set();
const route103=(b,e,role)=>{
 assert(e);
 const id=Art74.idOf(e);
 if(e.warden87){
   assert.equal(Actors100.idOf(b,e),1)
 }else{
   roles103.add(role+':'+Art74.actors[id].role);
   ids103.add(id);
   if(role==='boss')assert(id>=126,e.sk+' '+id);
   if(role==='rival')assert(id>=108&&id<126,e.sk+' '+id);
   if(role==='elite')assert(id>=50,e.sk+' '+id)
 }
 const ground=LC;LC=Actors100.begin(b);LC.path80=null;
 try{
   e.x=player.x+55;e.y=player.y;b.time+=.2;
   drawEnemyLo(e);assert(e._q?.h>0);
   if(!e.warden87)assert(Art74.activity(e),e.sk+' missing animator');
   e.x+=4;b.time+=.08;drawEnemyLo(e);
   Art74.release(e,1);b.time+=.01;drawEnemyLo(e)
 } finally{LC=ground}
};
for(let act=1;act<=3;act++){
 for(let n=0;n<6;n++){
  const b=prep102(act,'elite',n%3);
  if(!b.elite)spawnElite();
  rvWith(rvSpawn);pwUpd(1/60);
  route103(b,b.elite,'elite');route103(b,b.rival,'rival');
  const r=prep102(act,'boss',n%3);pwUpd(1/60);
  route103(r,r.boss,'boss')
 }
 prep102(act,'battle');sbCore('elite',Team83.round());route103(battle,battle.elite,'team')
}
assert.equal(wlErrList().length,0);
[ids103.size,...roles103]
`);
console.log('Real encounter spawns',actual);
assert.deepEqual(real.log,[]);
