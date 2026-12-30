'use strict';
// V126 界面：该有的边框、图标、字体一张不缺；页面上的字和 V125 一样；皮肤代码不碰随机数。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const cl=path.join(__dirname,'../dist/client'),old=path.join(__dirname,'../release98'),here=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:120000');
const make=file=>new Function('require','__dirname',(file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup)+';return engine')(require,old);
const a=make('wulin-2d141a994be3.js'),b=make(),html=fs.readFileSync(path.join(cl,'index.html'),'utf8'),main=fs.readFileSync(path.join(cl,/wulin-[\da-f]{12}\.js/.exec(html)[0]),'utf8');
// —— 图标 ——
const names=require('./skin126/icons.json'),icon=n=>fs.existsSync(path.join(cl,'art105/ic126',n+'.webp'));
for(const [k,f] of Object.entries(names))assert(icon(f),k+' 的图标文件不在：'+f);
const o=JSON.parse(b('?stage=4').call(`JSON.stringify({relic:[...Object.keys(RELICS),...Object.keys(Quest88.drops)].map(id=>[id,Skin126.relicIcon(id)]),skill:Object.keys(SK).map(k=>[k,Skin126.has('m-'+k)]),node:Object.keys(NODE105).map(k=>[k,Skin126.has(NODE105[k][0])]),err:wlErrList().length})`));
assert.equal(o.err,0);for(const [id,n] of o.relic)assert(names[n],'遗物 '+id+' 没有图标');for(const [k,x] of [...o.skill,...o.node])assert(x,k+' 没有图标');
const by={};for(const [id,n] of o.relic)(by[names[n]]||(by[names[n]]=[])).push(id);
assert(!by[names['swap-bag']]||by[names['swap-bag']].length<4,'太多遗物用了通用的包袱图标：'+(by[names['swap-bag']]||[]));
// —— 边框 ——
const frames=fs.readdirSync(path.join(cl,'art105/ui126')).filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5)),css=/<style id="skin126">([\s\S]*?)<\/style>/.exec(html)[1];
for(const file of ['index.html','foes.html','portraits.html']){const t=fs.readFileSync(path.join(cl,file),'utf8');for(const [,n] of t.matchAll(/var\(--f-([\w-]+)[,)]/g))assert(frames.includes(n),file+' 用到没有的边框 '+n);assert(t.includes('--f-card:url('),file+' 没有边框表')}
for(const [,n] of here('src/08-skin126.js').match(/FRAME=\[([^\]]+)\]/)[1].matchAll(/'([\w-]+)'/g))assert(frames.includes(n),'要预取的边框不在 '+n);
for(const [,n] of css.matchAll(/var\(--i-([\w-]+)\)/g))assert(here('dress126.js').match(/VAR=\[([^\]]+)\]/)[1].includes("'"+n+"'"),'样式里的小图标没有登记 '+n);
// —— 包：在 githack 上边框和图标都靠它 ——
const pack=k=>{const f=fs.readdirSync(path.join(cl,'art105/pack')).filter(x=>new RegExp('^'+k+'-[0-9a-f]{10}\\.js$').test(x));assert.equal(f.length,1,k+' 包应当只有一个');assert(main.includes(f[0]),k+' 包没有写进程序');return fs.readFileSync(path.join(cl,'art105/pack',f[0]),'utf8')};
{const s=pack('skin'),i=pack('icon');for(const n of frames)assert(s.includes('"art105/ui126/'+n+'.webp"'),n);for(const f of new Set(Object.values(names)))assert(i.includes('"art105/ic126/'+f+'.webp"'),f);pack('kai');pack('font')}
assert(!/fonts\/head\.woff2/.test(html),'还在用旧标题字体');
// —— 皮肤代码不许动随机数、存档和战斗 ——
for(const f of ['dress126.js','hud126.js','src/08-skin126.js']){const t=here(f);assert(!/Math\.random|\brnd\(|\brand\(/.test(t),f+' 用了随机数');assert(!/localStorage|metaSet\(|run\.\w+\s*=[^=]|S\.\w+\s*=[^=]/.test(t),f+' 写了存档或属性')}
// —— 页面上的字 ——
// 图标格里原来写着一个单字，现在是画，不算
const text=s=>s.replace(/<(div|i|span)\b[^>]*\bclass="[^"]*\bseal\b[^>]*>[^<]*<\/\1>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<i class="i105[^>]*>[\s\S]*?<\/i>/g,'').replace(/<[^>]+>/g,'').replace(/V12[56]/g,'V').replace(/\s+/g,'');
const pages={标题:'showTitle()',设置:'showSettings(showTitle)',生平:'showLife(showTitle)',名册:'showCodex()',心魔:'showXmPick()',地图:'newRun();showMap()',行囊:'newRun();showMap();UI.innerHTML+=bagHtml()',商队:'newRun();run.crystals=640;showShop()',奇遇:'newRun();showEvent()',打坐:'newRun();showRest()',结算:"newRun();showRunResult('<h2>倒下</h2>','<button>再来</button>')"};
let n=0;for(const [k,code] of Object.entries(pages)){const run=g=>{try{return g('?dock=1').call('(()=>{dialog=(q,next)=>{if(next)next()};'+code+';return UI.innerHTML})()')}catch(e){return 'ERR '+e.message}},x=run(a),y=run(b);if(x.startsWith('ERR')&&y.startsWith('ERR'))continue;assert.equal(text(y),text(x),k+' 的字变了');assert(text(y).length>10,k);n++}
assert(n>=8,'只比到 '+n+' 页');
console.log('V126 界面：',Object.keys(names).length,'个图标名、',new Set(Object.values(names)).size,'张图标、',frames.length,'张边框，',o.relic.length,'件遗物都有图；',n,'页文字和 V125 一致')
