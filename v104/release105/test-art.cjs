'use strict';
// 图片一定要取得到：包里的图和原图逐字节相同、一张不漏；直接取失败时会重试并换成脚本包
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const cl=path.join(__dirname,'../dist/client'),html=fs.readFileSync(path.join(cl,'index.html'),'utf8'),js=fs.readFileSync(path.join(cl,/src="\.\/(wulin-[\da-f]+\.js)"/.exec(html)[1]),'utf8');
const from=js.indexOf('const Art105='),src=js.slice(from,js.indexOf('\n})();',from)+6),packs=JSON.parse(/const P=(\{.*?\}),where=/.exec(src)[1]);
const walk=d=>fs.readdirSync(path.join(cl,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):d+'/'+e.name);
const want=[...walk('art105').filter(f=>f.endsWith('.webp')||/^art105\/(?:floor118\/\d+|npc\/ey_\w+)\.png$/.test(f)),...walk('fonts').filter(f=>f.endsWith('.woff2')),...fs.readdirSync(cl).filter(f=>/^(ink80|seat79)-\d\.webp$/.test(f))].sort();
const box={self:{}};let have=[];
for(const [k,[file,...list]] of Object.entries(packs)){vm.runInNewContext(fs.readFileSync(path.join(cl,'art105/pack',file),'utf8'),box);const o=box.self.WLP105[k];assert.deepEqual(Object.keys(o),list);for(const f of list){assert(Buffer.from(o[f],'base64').equals(fs.readFileSync(path.join(cl,f))),f);have.push(f)}}
assert.deepEqual(have.sort(),want,'有图没进包');assert.deepEqual(fs.readdirSync(path.join(cl,'art105/pack')).filter(f=>!['icon-3a1b12d8ee.js','core-945c3cb743.js'].includes(f)).sort(),Object.values(packs).map(p=>p[0]).sort());
for(const p of ['front','skin'])assert(html.includes(packs[p][0]),'预加载 '+p);
// 取图流程：fail(地址) 决定哪些请求失败
function run(host,fail,stall=false){
 const asked=[];const ear=()=>{const m={};return {addEventListener:(t,f,o)=>{(m[t]||(m[t]=[])).push([f,o&&o.once])},removeEventListener:(t,f)=>{m[t]=(m[t]||[]).filter(x=>x[0]!==f)},emit(t){for(const x of [...(m[t]||[])]){if(x[1])m[t]=m[t].filter(y=>y!==x);x[0]({target:this})}}}};
 class Image{constructor(){Object.assign(this,ear());this.complete=true;this.naturalWidth=0}set src(v){this._s=v;this.complete=false;this.naturalWidth=0;asked.push(v);setTimeout(()=>{this.complete=true;const bad=fail(v);if(!bad)this.naturalWidth=9;this.emit(bad?'error':'load')},1)}get src(){return this._s||''}}
 const g={location:{protocol:'https:',hostname:host,search:''},Image,Blob,URL:{createObjectURL:()=>'blob:x/'+(++g.n)},n:0,atob,Uint8Array,Map,Set,Promise,Error,Math,setTimeout:(f,ms)=>setTimeout(f,ms===25000?125:Math.min(ms,3)),clearTimeout,...ear(),
  document:{...ear(),hidden:false,documentElement:{style:{setProperty(){}}},fonts:{add(){}},createElement:()=>({remove(){}}),head:{appendChild(s){asked.push(s.src);if(stall){stall=false;return}setTimeout(()=>{if(fail(s.src))return s.onerror();const f=s.src.replace(/\?.*/,'').split('/').pop();vm.runInContext(fs.readFileSync(path.join(cl,'art105/pack',f),'utf8'),ctx);s.onload()},1)}}},FontFace:class{load(){return Promise.resolve()}}};
 g.self=g;const ctx=vm.createContext(g);vm.runInContext(src+';globalThis.A=Art105',ctx);return {A:g.A,asked,Image}}
(async()=>{
 const f='./art105/hero-rig.webp';let r,im,bad;
 r=run('example.com',()=>false);im=r.A.load(new r.Image(),f);await r.A.loaded(im);assert.deepEqual(r.asked,[f]);
 bad=2;r=run('example.com',u=>/hero-rig/.test(u)&&bad-->1);im=r.A.load(new r.Image(),f);await r.A.loaded(im);assert.equal(r.asked.length,2);assert(!r.asked.some(u=>/pack/.test(u)));
 r=run('example.com',u=>/\.webp/.test(u));im=r.A.load(new r.Image(),f);await r.A.loaded(im);assert(im.src.startsWith('blob:')&&r.asked.some(u=>/pack\/core/.test(u)),'直接取不到时改用脚本包');
 r=run('raw.githack.com',()=>false);im=r.A.load(new r.Image(),f);await r.A.loaded(im);assert(!r.asked.some(u=>/\.webp/.test(u)),'githack 上不许去取单张图');assert.equal(r.A.orig(r.A.now(f)),f);
 bad=3;r=run('raw.githack.com',u=>/pack/.test(u)&&bad-->0);im=r.A.load(new r.Image(),f);await r.A.loaded(im);assert.equal(r.asked.filter(u=>/pack/.test(u)).length,4,'包下载失败要重试');
 // 迟到的脚本不可覆盖替补请求。模拟第一次既未成功也未触发错误。
 r=run('raw.githack.com',()=>false,true);im=r.A.load(new r.Image(),'./art105/foes/16.webp');await r.A.loaded(im);assert.equal(r.asked.filter(u=>u.includes('/pack/')).length,2);assert(im.src.startsWith('blob:'));
 console.log('art packs:',have.length,'files in',Object.keys(packs).length,'packs, byte-identical; loader retries and falls back')
})().catch(e=>{console.error(e);process.exit(1)});
