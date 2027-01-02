'use strict';
// V126 界面：该有的边框、图标、字体一张不缺；页面上的字和 V125 一样（V127 多出来的只有人名）；皮肤代码不碰随机数。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const cl=path.join(__dirname,'../dist/client'),old=path.join(__dirname,'../release98'),here=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:120000');
const make=file=>new Function('require','__dirname',(file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup)+';return engine')(require,old);
const a=make('wulin-2d141a994be3.js'),b=make(),html=fs.readFileSync(path.join(cl,'index.html'),'utf8'),main=fs.readFileSync(path.join(cl,/wulin-[\da-f]{12}\.js/.exec(html)[0]),'utf8');
// —— 图标 ——
const names=require('./skin126/icons.json'),icon=n=>fs.existsSync(path.join(cl,'art105/ic126',n+'.webp'));
for(const [k,f] of Object.entries(names))assert(icon(f),k+' 的图标文件不在：'+f);
const o=JSON.parse(b('?stage=4').call(`JSON.stringify({relic:[...Object.getOwnPropertyNames(RELICS),...Object.keys(Quest88.drops)].map(id=>[id,Skin126.relicIcon(id)]),skill:Object.keys(SK).map(k=>[k,Skin126.has('m-'+k)]),node:Object.keys(NODE105).map(k=>[k,Skin126.has(NODE105[k][0])]),err:wlErrList().length})`));
assert.equal(o.err,0);for(const [id,n] of o.relic)assert(names[n],'遗物 '+id+' 没有图标');for(const [k,x] of [...o.skill,...o.node])assert(x,k+' 没有图标');
const by={};for(const [id,n] of o.relic)(by[names[n]]||(by[names[n]]=[])).push(id);
assert(!by[names['swap-bag']],'遗物没有自己的图，画成了包袱：'+by[names['swap-bag']]);
// 天骄战八件是专属战利品，标 S；名字里写着 SS 的就标 SS（以前认错前缀，全掉成了 C）
assert.deepEqual(JSON.parse(b('?stage=4').call("JSON.stringify([...new Set(Object.getOwnPropertyNames(RELICS).filter(k=>/^arena84_/.test(k)).map(grade105)),grade105('order88')])")),['S','SS']);
// —— 选项牌 V127：画的是它说的那件事。没有一张画问号，同一页三张不重样；遗物都有了、武功都练满了也一样 ——
{const r=JSON.parse(b('?stage=4').call(`(()=>{const out=[],page=(n,L)=>out.push([n,L.map(o=>[o.name,(/ic126\\/([\\w-]+)\\.webp/.exec(cardHtml({i:0,rar:2,...o}))||[])[1]])]),opt=o=>({seal:null,name:o.t,desc:o.d});newRun();
 for(const full of [0,1]){if(full){run.relics=Object.keys(RELICS);for(const k in SK)run.skills[k]=SK[k].max}else run.relics=[];Smart105.ctx=null;const s=full?'（都有了）':'';
  for(const d of [...DREAMS,...DREAMS3])page('旧梦 '+d.who+' '+d.place+s,Road113.dream(d,d.o()).map(opt));
  for(const hp of [.4,1]){run.hp=S.maxHp*hp;const o=[{ic:'息',n:'调息',d:''},{ic:'武',n:'演武',d:''}];if(!full)o.push({ic:'演',n:'推演',d:''});Road113.rest(o);page('打坐'+s,o.map(x=>({seal:sealHtml(x.ic,'ink'),name:x.n,desc:x.d})))}
  for(let i=0;i<7;i++)for(const t of [null,'hui'])page('五幕 '+i+s,Tales120.finalOptions(i,t).map(([name,desc],j)=>({name,desc,seal:['一','二',/^夺天/.test(name)?'夺':'三'][j]})));
  for(const f of [showTreasure,showAltar]){const g=choicePanel;let v;choicePanel=(a,b,c,ic,il,o)=>{v=Road113.facility(il,o).map(x=>({seal:sealHtml(ic,'alien'),name:x.t,desc:x.d}))};run.crystals=300;f();page(f.name+s,v);run.crystals=0;f();page(f.name+s,v);choicePanel=g}}
 page('偷本事',STEALS.map(o=>({seal:sealHtml(o.ic,'alien'),name:o.n,desc:''})));page('残卷',SCROLLS.map(o=>({seal:sealHtml(o.ic,'gold'),name:o.n,desc:o.d})));page('行囊',BOON10.map(o=>({seal:sealHtml(o.ic,'gold'),name:o.n,desc:o.d})));
 out.push(['天赋',Object.keys(TAL).filter(k=>TAL[k].t!=='X'&&!TAL[k].ns).map(k=>[TAL[k].n+k,(/ic126\\/([\\w-]+)\\.webp/.exec(cardHtml({i:0,rar:2,seal:tSeal(k,true),name:TAL[k].n,desc:TAL[k].pd}))||[])[1]])]);
 return JSON.stringify({out,err:wlErrList().map(e=>e.msg)})})()`));
 assert.deepEqual(r.err,[]);for(const [n,L] of r.out){for(const [t,i] of L)assert(i&&i!=='uncertainty',n+' 「'+t+'」画的是问号');if(n!=='天赋')assert.equal(new Set(L.map(x=>x[1])).size,L.length,n+' 有两张画了一样的图：'+L.map(x=>x.join('=')))}
 console.log('V127 选项牌：',r.out.length,'页、',r.out.reduce((n,x)=>n+x[1].length,0),'张，没有一张画问号')}
// —— 边框 ——
const frames=fs.readdirSync(path.join(cl,'art105/ui126')).filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5)),css=/<style id="skin126">([\s\S]*?)<\/style>/.exec(html)[1];
for(const file of ['index.html','foes.html','portraits.html']){const t=fs.readFileSync(path.join(cl,file),'utf8');for(const [,n] of t.matchAll(/var\(--f-([\w-]+)[,)]/g))assert(frames.includes(n),file+' 用到没有的边框 '+n);assert(t.includes('--f-card:url('),file+' 没有边框表')}
for(const [,n] of here('src/08-skin126.js').match(/FRAME=\[([^\]]+)\]/)[1].matchAll(/'([\w-]+)'/g))assert(frames.includes(n),'要预取的边框不在 '+n);
for(const [,n] of css.matchAll(/var\(--i-([\w-]+)\)/g))assert(here('dress126.js').match(/VAR=\[([^\]]+)\]/)[1].includes("'"+n+"'"),'样式里的小图标没有登记 '+n);
// —— 包：在 githack 上边框和图标都靠它 ——
const pack=k=>{const f=fs.readdirSync(path.join(cl,'art105/pack')).filter(x=>main.includes(x)&&new RegExp('^'+k+'-[0-9a-f]{10}\\.js$').test(x));assert.equal(f.length,1,k+' 包应当只有一个');assert(main.includes(f[0]),k+' 包没有写进程序');return fs.readFileSync(path.join(cl,'art105/pack',f[0]),'utf8')};
{const s=pack('skin'),i=pack('icon')+pack('front');for(const n of frames)assert(s.includes('"art105/ui126/'+n+'.webp"'),n);for(const f of new Set(Object.values(names)))assert(i.includes('"art105/ic126/'+f+'.webp"'),f);pack('kai');pack('font')}
assert(!/fonts\/head\.woff2/.test(html),'还在用旧标题字体');
// —— 皮肤代码不许动随机数、存档和战斗 ——
for(const f of ['dress126.js','hud126.js','src/08-skin126.js']){const t=here(f);assert(!/Math\.random|\brnd\(|\brand\(/.test(t),f+' 用了随机数');assert(!/localStorage|metaSet\(|run\.\w+\s*=[^=]|S\.\w+\s*=[^=]/.test(t),f+' 写了存档或属性')}
// —— 页面上的字 ——
// 图标格里原来写着一个单字，现在是画，不算；V127 加的人名牌另外查
const text=s=>s.replace(/<em class="who127">[\s\S]*?<\/em>/g,'').replace(/<(div|i|span)\b[^>]*\bclass="[^"]*\bseal\b[^>]*>[^<]*<\/\1>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<i class="i105[^>]*>[\s\S]*?<\/i>/g,'').replace(/<[^>]+>/g,'').replace(/V12[5678]/g,'V').replace(/\s+/g,'');
const pages={标题:'showTitle()',设置:'showSettings(showTitle)',生平:'showLife(showTitle)',名册:'showCodex()',心魔:'showXmPick()',地图:'newRun();showMap()',行囊:'newRun();showMap();UI.innerHTML+=bagHtml()',商队:'newRun();run.crystals=640;showShop()',奇遇:'newRun();showEvent()',打坐:'newRun();showRest()',结算:"newRun();showRunResult('<h2>倒下</h2>','<button>再来</button>')"};
let n=0;for(const [k,code] of Object.entries(pages)){const run=g=>{try{return g('?dock=1').call('(()=>{dialog=(q,next)=>{if(next)next()};'+code+';return UI.innerHTML})()')}catch(e){return 'ERR '+e.message}},x=run(a),y=run(b);if(x.startsWith('ERR')&&y.startsWith('ERR'))continue;assert.equal(text(y),text(x),k+' 的字变了');assert(text(y).length>10,k);n++}
assert(n>=8,'只比到 '+n+' 页');
// —— V127：谁的武功都写清楚 ——
{const L=JSON.parse(b('?stage=test').call(`JSON.stringify(Object.keys(SK).map(k=>{const s=SK[k],h=cardHtml({i:0,rar:3,name:(s.fuse?'合招 · ':'')+s.n,desc:s.d[0],seal:sealHtml(s.ic,s.seal)});return {k,n:s.n,fuse:!!s.fuse,who:Who127.names(k),pics:(h.match(/class="hero107/g)||[]).length,on:Who127.names(k).every(x=>h.includes('<b>'+x+'</b>')),kin:s.fuse?Who127.names(s.fuse.a||FUSE[k]?.a).concat(Who127.names(FUSE[k]?.b)):[]}}))`));
 assert.equal(L.length,29);for(const c of L){assert.equal(c.who.length,c.fuse?2:1,c.n+' 的人数不对 '+c.who);assert.equal(c.pics,c.who.length,c.n+' 的画像不够');assert(c.on,c.n+' 的牌上没写人名')}
 const solo=L.filter(c=>!c.fuse&&c.k!=='wrench');assert.equal(new Set(solo.map(c=>c.who[0])).size,16,'一个人管了两门武功');assert.equal(L.find(c=>c.k==='wrench').who[0],'历飞雨');
 const g=b('?dock=1');const bag=g.call("(()=>{dialog=(q,next)=>{if(next)next()};newRun();for(const k of Object.keys(SK).slice(0,9))run.skills[k]=1;showMap();return bagHtml()})()");for(const c of L.slice(0,9))assert(bag.includes(c.who[0]),'行囊里 '+c.n+' 没写人名');
 console.log('V127 人名：',L.length,'门武功的牌上都有画像和名字，行囊里也有')}
console.log('V126 界面：',Object.keys(names).length,'个图标名、',new Set(Object.values(names)).size,'张图标、',frames.length,'张边框，',o.relic.length,'件遗物都有图；',n,'页文字和 V125 一致')
