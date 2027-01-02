// V130 · 分阶段加载和战斗绘制优化。
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),client=path.join(root,'dist/client'),here=f=>path.join(__dirname,f);
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'),sha=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
const theme=require('./theme.cjs');
const BASE='wulin-3b05019d8a8c.js';
let js=read(path.join(client,BASE));assert.equal(sha(js),'3b05019d8a8c','V104 基准脚本不对');
const count=(s,a)=>s.split(a).length-1;
// 跨行锚点不挑缩进
const rep=(a,b,n=1)=>{if(a.includes('\n')){const r=new RegExp(a.split(/\n[ \t]*/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\n[ \\t]*'),'g'),c=(js.match(r)||[]).length;assert.equal(c,n,'锚点出现 '+c+' 次：'+a.slice(0,110));js=js.replace(r,()=>b);return}const c=count(js,a);assert.equal(c,n,'锚点出现 '+c+' 次：'+a.slice(0,110));js=js.split(a).join(b)};
const re=(r,b,min=1)=>{let c=0;js=js.replace(r,(...m)=>{c++;return typeof b==='function'?b(...m):b});assert(c>=min,'正则没有命中 '+r)};
const mod=(start,end,text)=>{const i=js.indexOf(start);assert(i>=0&&js.indexOf(start,i+1)<0,start);const j=js.indexOf(end,i);assert(j>0,end);js=js.slice(0,i)+text+js.slice(j+end.length)};
require('./unpack.cjs')(client);
const packs=require('./packs.cjs')(client);
const ctx={rep,re,mod,theme,read,here,packs,get js(){return js},set js(v){js=v}};
// V111 的原分层图和 V104 共用坐标。跳过 V106 的重排与 V109 的曜衡单图拆分，保留后续动作修正。
for(const f of fs.readdirSync(here('patch')).filter(f=>f.endsWith('.cjs')&&!['91-ink106.cjs','94-yao109.cjs'].includes(f)).sort())require(here('patch/'+f))(ctx);
// 新样式统一挂在 #ui 下，保证压得住旧规则
function scope(css){css=css.replace(/\/\*[\s\S]*?\*\//g,'');let o='',i=0;const walk=(end)=>{while(i<css.length){const a=css.slice(i).search(/[{};]/);if(a<0){o+=css.slice(i);i=css.length;return}const ch=css[i+a],sel=css.slice(i,i+a);if(ch==='}'){o+=sel+'}';i+=a+1;return}if(ch===';'){o+=sel+';';i+=a+1;continue}
  i+=a+1;const t=sel.trim();if(/^@(media|supports)/.test(t)){o+=sel+'{';walk();continue}const j=css.indexOf('}',i);if(/^@keyframes/.test(t)){let d=1,k=i;while(d){if(css[k]==='{')d++;else if(css[k]==='}')d--;k++}o+=sel+'{'+css.slice(i,k);i=k;continue}
  o+=(/^@/.test(t)?sel:t.split(/,(?![^(]*\))/).map(x=>{x=x.trim();return /^#ui\b/.test(x)?'#ui'+x:/^(:root|body|html|#[a-z]|b$|strong$|button$|input$|select$|\.btn)/.test(x)?x:'#ui#ui '+x}).join(','))+'{'+css.slice(i,j+1);i=j+1}};walk();return o}
// 页面：旧样式全部过一遍色表，再接新样式
let html=read(here('base/index.html'));
// 预加载和游戏里取图的方式要一致，不然会下载两遍；启动失败时把原因写出来，方便截图
{const r=/<link rel="preload" as="image" href="[^"]+">\n?/g;assert.equal(html.match(r).length,4);let first=true;
 const pre=`<script>(function(){var h=/(^|\\.)githack\\.com$/.test(location.hostname)||/[?&]packs=1/.test(location.search),l=h?${JSON.stringify(['skin','icon','ink0','ink1','ink2','ink3','core','face','moves'].map(k=>'art105/pack/'+packs[k][0]))}:['ink80-0.webp','ink80-1.webp','ink80-2.webp','ink80-3.webp','art105/hero-rig.webp','art105/fx.webp','art105/props.webp','art105/objs.webp','art105/moves110.webp'];l.forEach(function(u){var k=document.createElement('link');k.rel='preload';k.as=h?'script':'image';if(!h&&/^http/.test(location.protocol))k.crossOrigin='anonymous';k.href='./'+u;document.head.appendChild(k)})})()</script>\n`;
 html=html.replace(r,()=>{if(!first)return'';first=false;return pre})}
// 启动页的小头像直接写进网页；进度条说清楚在等什么
html=html.replace('<img src="./feiyu.png" alt="">',()=>'<img src="data:image/webp;base64,'+fs.readFileSync(path.join(client,'icon/boot.webp')).toString('base64')+'" alt="">');
// 浏览器标签、加到手机桌面、分享出去时用的图，都是现在的主角
{const x='<link rel="icon" type="image/png" href="./feiyu.png">';assert.equal(html.split(x).length,2);html=html.replace(x,'<link rel="icon" type="image/png" href="./icon/180.png">\n<link rel="apple-touch-icon" href="./icon/180.png">\n<meta property="og:image" content="./icon/og.jpg">')}
{const a="return {progress(n,total){",b="'正在准备角色 · '+Math.floor(100*n/total)+'%'";for(const x of [a,b])assert.equal(html.split(x).length,2,x);html=html.replace(a,'return {progress(n,total,what){').replace(b,"(what||'正在准备角色')+' · '+Math.floor(100*n/total)+'%'")}
{const x="'游戏启动未完成，请重新加载。');";assert.equal(html.split(x).length,2);html=html.replace(x,"'游戏启动未完成，请重新加载。'+(err?'（'+String(err.message||(err.target&&err.target.src?'主程序没有下载完':'')||err.type||'').slice(0,80)+'）':''));")}
html=html.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g,(m,a,s)=>'<style'+a+'>'+theme.css(s)+'</style>');
const fonts=`@font-face{font-family:WLPix;font-weight:100 500;src:url(./fonts/body.woff2) format('woff2');font-display:swap}@font-face{font-family:WLPix;font-weight:501 900;src:url(./fonts/bold.woff2) format('woff2');font-display:swap}@font-face{font-family:WLHead;src:url(./fonts/song.woff2) format('woff2');font-display:swap}@font-face{font-family:WLKai;src:url(./fonts/kai.woff2) format('woff2');font-display:swap;unicode-range:U+B7,U+2014-2026,U+3000-9FFF,U+FF00-FFEF}`;
html=html.replace('<style>','<style id="base105">'+fonts+theme.root+'</style>\n<style>');
html=html.replace('</head>','<style id="ui105">'+scope(read(here('ui.css'))+'\n'+read(here('ui2.css'))+'\n'+read(here('ui3.css'))+'\n'+read(here('ui4.css'))+'\n'+read(here('ui5.css'))+'\n'+read(here('ui6.css'))+'\n'+read(here('ui7.css'))+'\n'+read(here('ui8.css')))+'</style></head>');
const old=/src="\.\/(wulin-[\da-f]+\.js)"/.exec(html)[1],mods=fs.readdirSync(here('src')).filter(f=>f.endsWith('.js')).sort().map(f=>read(here('src/'+f)));
const moves=require('./moves110.json');assert.equal(moves.length,29);assert.equal(new Set(moves.map(([k])=>k)).size,29);
mods.unshift(read(here('hall107.js')));
html=html.replace('</head>',()=>'<style>'+read(here('hall107.css'))+read(here('launch108.css'))+read(here('sound109.css'))+read(here('ink110.css'))+'</style></head>');
const mark111=fs.readFileSync(here('mark111.webp')).toString('base64');
html=html.replace('</head>',()=>'<style>:root{--title111:url("data:image/webp;base64,'+mark111+'")}'+read(here('lacquer111.css'))+read(here('clarity112.css'))+read(here('choices113.css'))+read(here('elite114.css'))+read(here('prologue115.css'))+read(here('voyage116.css'))+read(here('land117.css'))+read(here('deck118.css'))+read(here('viewport119.css'))+read(here('stage120.css'))+read(here('smooth120.css'))+'</style></head>');
const boot='bootWulin().catch(window.WLStart.fail);';rep(boot,mods.join('\n').replace('/*MOVE_KEYS110*/[]',()=>JSON.stringify(moves.map(([k])=>k)))+'\n'+boot);
rep('window.__wl={version:104,patch:0','window.__wl={version:120,patch:0');rep('<span>V104</span>','<span>V120</span>');rep('武林幸存者　／　V104','武林幸存者　／　V120');rep('JSON.stringify({version:104,at:p.t})','JSON.stringify({version:120,at:p.t})');
// 最后一步：人名、武功、宝物、剧情全部换成不侵权的，漏一个就不让出包
js=require('./words/apply.cjs')(js);
require('./rules112.cjs')(ctx);
require('./rules113.cjs')(ctx);
require('./rules114.cjs')(ctx);
require('./rules115.cjs')(ctx);
require('./rules116.cjs')(ctx);
require('./rules117.cjs')(ctx);
require('./rules118.cjs')(ctx);
require('./rules119.cjs')(ctx);
require('./rules120p1.cjs')(ctx);
js=require('./rules120p2.cjs')(js);
js=require('./rules120p3.cjs')(js,read(here('tales120.js')));
js=require('./rules120p4.cjs')(js,read(here('ferocity120.js')));
html=html.replace('</head>',()=>'<style>'+read(here('duel120.css'))+'</style></head>');
// V126：最后一层皮肤。图标对照表来自 bake/lacquer126，样式每一条都压过旧样式
js=require('./rules126.cjs')(js,read(here('dress126.js')),read(here('hud126.js')));
js=require('./rules127.cjs')(js,read(here('mind127.js')));
js=js.replace('/*ICONS126*/{}',()=>JSON.stringify(require('./skin126/icons.json')));
html=html.replace('</head>',()=>'<style id="skin126">'+require('./skin126/css.cjs')(['base','page','card','menu','trip','fight','late','short','move','who'].map(n=>read(here('skin126/'+n+'.css'))).join('\n'),fs.readdirSync(path.join(client,'art105/ui126')))+'</style></head>');
js=require('./rules128.cjs')(js,read(here('awaken128.js')));
html=html.replace('</head>',()=>'<style id="awake128">'+read(here('awake128.css'))+'</style></head>');
js=require('./rules129.cjs')(js,read(here('duel129.js')));
({js,html}=require('./rules130.cjs')(js,html,read(here('speed130.js')),packs));
new vm.Script(js,{filename:'v130.js'});
const file='wulin-'+sha(js)+'.js';html=html.split(old).join(file).replace('>V104 ·','>V130 ·');
// 保留旧版本入口所需的散列脚本。
fs.writeFileSync(path.join(client,file),js);fs.writeFileSync(path.join(client,'index.html'),html);
console.log(file,(js.length/1e6).toFixed(2)+'MB');
// 网页版四五幕图鉴 foes.html：共用新版人物资源与动作
{let page=read(here('base/foes.html')).replace('</head>','<style>'+read(here('foes.css'))+read(here('court111.css'))+'</style></head>').replaceAll('?v=103','?v=106').replaceAll('?v=104','?v=106').replace('motion.js"','motion.js?v=106"').replace('第四幕 · 第五幕</small>','第四、五幕</small>');
 page=page.replaceAll('?v=106','?v=111').replace('rig103.js"','rig103.js?v=111"').replace('切换单次、单招循环或依次播放','切换单次、单招循环、依次播放或实战节奏');
 page=page.replace('</head>',()=>'<script>'+read(here('motion111.js'))+'</script></head>');
 // 两页共用的黑漆描金样式；在 githack 上边框和字体走图片包
 const frames=fs.readdirSync(path.join(client,'art105/ui126')).filter(f=>f.endsWith('.webp')),book=()=>'<style id="book126">:root{'+frames.map(f=>'--f-'+f.slice(0,-5)+':url(./art105/ui126/'+f+')').join(';')+'}'+read(here('skin126/book.css'))+'</style></head>';
 const art=ks=>'<script>'+read(here('early/art.js')).replace('/*PACKS*/{}',()=>JSON.stringify(Object.fromEntries(Object.entries(packs).filter(([k])=>ks(k)))))+"\nif(Art105.host)for(const k of ['skin','font'])Art105.pack(k).catch(()=>{});"+'</script>';
 page=page.replace('</head>',book).replace('<script src="./foes100/motion.js',()=>art(k=>k.startsWith('foe')||['cast','skin','font'].includes(k))+'<script src="./foes100/motion.js');
 fs.writeFileSync(path.join(client,'foes.html'),page);
 fs.writeFileSync(path.join(client,'portraits.html'),read(here('portraits.html')).replace('PORTRAITS107',packs.por[0]).replace('MOVES110_FILE',packs.moves[0]).replace('/*GALLERY110*/',()=>read(here('gallery110.js')).replace('/*MOVE_DATA110*/[]',()=>JSON.stringify(moves))).replace('/*INK110*/',()=>read(here('ink110.css'))+read(here('lacquer111.css'))).replace('/*HALL_CSS*/',()=>read(here('hall107.css'))).replace('/*HALL_JS*/',()=>read(here('hall107.js'))).replace('</head>',()=>art(k=>k==='skin'||k==='font')+book()));
 for(const f of ['motion.js','paint.js']){const p=path.join(client,'foes100',f);let t=read(p);t=t.replace(/'\.\/foes100\/'\+(key|id)\+'\.png'/g,"'./art105/foes/'+$1+'.webp'");t=t.replaceAll('降龙仿式','游龙仿式');assert(t.includes('./art105/foes/'),f);fs.writeFileSync(p,t)}}
