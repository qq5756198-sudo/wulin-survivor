// ================= v50：界面美术大改第二批（地图徽章与长卷、对话立绘、标题、商店卡片、名册、奇遇插画） =================
// ---------- 地图：彩色圆形徽章 ----------
const MAPIC={battle:'crossed-swords',elite:'horned-skull',boss:'crowned-skull',event:'uncertainty',shop:'shop',rest:'campfire',dream:'moon',treasure:'open-treasure-chest',altar:'sword-altar',gamble:'rolling-dices',black:'hood',ambush:'backstab',fogq:'fog'};
const MAPCOL={battle:'#e04a4e',elite:'#ffc040',boss:'#ff2a48',event:'#a070ff',shop:'#3fcf7a',rest:'#5ad0ff',dream:'#ffd860',treasure:'#ff9a30',altar:'#ff70c0',gamble:'#30d0b0',black:'#8a7aff',ambush:'#ff6a3a',fogq:'#7a7596'};
installIcons=function(){const r=document.documentElement.style;for(const k in MAPIC){const c=icCanvas(MAPIC[k],'white');if(c)r.setProperty('--ic-'+k,`url(${c.url})`);}};

{const css=document.createElement('style');css.id='v50css';css.textContent=`
/* 地图节点 */
.node{clip-path:none!important;border-radius:50%;width:72px!important;height:72px!important;background-size:64px 64px!important;
  background-color:color-mix(in srgb,var(--c) 34%,#120e1e)!important;box-shadow:inset 0 0 0 3px var(--c),inset 0 0 0 6px rgba(0,0,0,.55),inset 0 -12px 16px rgba(0,0,0,.45),0 4px 0 #000!important;}
${Object.keys(MAPCOL).map(k=>`.node.${k}{--c:${MAPCOL[k]};}`).join('')}
.node.boss{width:128px!important;height:128px!important;background-size:96px 96px!important;box-shadow:inset 0 0 0 4px var(--c),inset 0 0 0 8px rgba(0,0,0,.55),inset 0 -18px 24px rgba(0,0,0,.45),0 0 28px color-mix(in srgb,var(--c) 55%,transparent),0 5px 0 #000!important;}
.node:not(.avail):not(.cur):not(.done){opacity:.6!important;filter:saturate(.55) brightness(.8)!important;}
.node.avail{opacity:1;filter:none;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px var(--c),inset 0 -12px 16px rgba(0,0,0,.35),0 0 18px var(--c),0 4px 0 #000!important;animation:nodeP 1.1s ease-in-out infinite!important;}
.node.avail::after{display:none;}
@keyframes nodeP{50%{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px var(--c),inset 0 -12px 16px rgba(0,0,0,.35),0 0 30px var(--c),0 4px 0 #000}}
.node.done{opacity:.9!important;filter:grayscale(.75) brightness(.75)!important;box-shadow:inset 0 0 0 3px #c8a040,inset 0 0 0 6px rgba(0,0,0,.6),0 4px 0 #000!important;}
.node.cur{opacity:1!important;filter:none!important;box-shadow:inset 0 0 0 3px #ffd23c,inset 0 0 0 6px #000,0 0 22px rgba(255,210,60,.7),0 4px 0 #000!important;}
.node .lbl{top:calc(100% + 2px);}
.mapinner{z-index:0;max-width:min(640px,calc(100% - 270px))!important;margin-left:250px!important;margin-right:auto!important;}
.mapinner::before{content:"";position:absolute;z-index:-1;left:-46px;right:-46px;top:-60px;bottom:-60px;pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,220,150,.035) 0 2px,transparent 2px 64px),linear-gradient(90deg,rgba(14,10,28,.2),rgba(14,10,28,.78) 12%,rgba(14,10,28,.78) 88%,rgba(14,10,28,.2));
  box-shadow:inset 3px 0 0 #6a5430,inset 6px 0 0 #000,inset -3px 0 0 #6a5430,inset -6px 0 0 #000;}
.floorlbl{color:#8a84a8;}
.mapinner .modb{z-index:1!important;width:26px!important;height:26px!important;line-height:26px!important;font-size:18px!important;border-radius:50%;margin:-4px 0 0 4px;}
.maptitle{z-index:4!important;}
#rtoasts{right:auto!important;left:50%!important;transform:translateX(-50%);bottom:28px!important;align-items:center;}
@media (max-height:500px){
  .mapinner{margin-left:48px!important;max-width:calc(100% - 70px)!important;}
  .mapinner::before{left:-20px;right:-20px;}
  .floorlbl{font-size:0!important;right:calc(100% + 12px)!important;}.floorlbl b{font-size:16px;margin:0;min-width:0;}
  .node{width:56px!important;height:56px!important;background-size:32px 32px!important;}
  .node.boss{width:88px!important;height:88px!important;background-size:64px 64px!important;}
  #rtoasts{bottom:12px!important;}
}
/* 对话：两侧半身立绘 */
.vstage{position:absolute;inset:0;pointer-events:none;}
.vst{position:absolute;bottom:200px;width:min(28vw,330px);aspect-ratio:1;transition:filter .25s,transform .25s;-webkit-mask-image:linear-gradient(#000 72%,transparent);mask-image:linear-gradient(#000 72%,transparent);}
.vst.L{left:max(2vw,calc(50% - 580px));}.vst.R{right:max(2vw,calc(50% - 580px));}
.vst-img{position:absolute;inset:0;background-size:contain;background-repeat:no-repeat;background-position:center bottom;image-rendering:pixelated;}
.vst.R .vst-img{transform:scaleX(-1);}
.vst.on .vst-img{filter:drop-shadow(0 0 16px color-mix(in srgb,var(--vc) 55%,transparent));}
.vst.on{animation:vstIn .28s cubic-bezier(.2,.9,.3,1.2) both;}
.vst.off{filter:brightness(.32) saturate(.35);transform:translateY(14px) scale(.92);}
.vst.mem.on .vst-img{filter:sepia(.75) saturate(1.3) drop-shadow(0 0 16px rgba(255,210,120,.5));}
@keyframes vstIn{from{transform:translateY(18px)}to{transform:none}}
.dlg.vn.v2{bottom:24px;}
.dlg.vn.v2 .vn-box{min-height:150px;}
.dlg.vn.v2.nar{bottom:56px;}
.dlg.vn.v2.nar .vn-box{min-height:0;clip-path:none;box-shadow:none;animation:none;padding:22px 60px;text-align:center;
  background:linear-gradient(90deg,transparent,rgba(0,0,0,.78) 18%,rgba(0,0,0,.78) 82%,transparent);}
.dlg.vn.v2.nar .txt{font-style:normal;min-height:0;color:#f6f0de;text-shadow:0 2px 0 #000;font-size:28px;}
.dlg.vn.v2.nar .nx{color:#c8b88a;}
.dlg.vn.v2.sys{width:min(980px,calc(100% - 32px));}
.dlg.vn.v2.sys .vn-box{clip-path:none;padding-left:118px;background:linear-gradient(180deg,rgba(8,40,64,.9),rgba(3,14,26,.92)),repeating-linear-gradient(0deg,rgba(90,216,255,.08) 0 1px,transparent 1px 4px);background-blend-mode:screen;
  box-shadow:inset 0 0 0 1px rgba(150,240,255,.9),inset 0 0 26px rgba(90,216,255,.35),0 0 24px rgba(90,216,255,.35);}
.dlg.vn.v2.sys .vn-box::before,.dlg.vn.v2.sys .vn-box::after{content:"";position:absolute;width:22px;height:22px;border:3px solid #bff4ff;}
.dlg.vn.v2.sys .vn-box::before{left:-4px;top:-4px;border-right:0;border-bottom:0;}.dlg.vn.v2.sys .vn-box::after{right:-4px;bottom:-4px;border-left:0;border-top:0;}
.dlg.vn.v2.sys .txt{color:#d8fbff;text-shadow:0 0 8px rgba(90,216,255,.6);}
.dlg.vn.v2 .holo-ic{position:absolute;left:28px;top:50%;width:64px;height:64px;margin-top:-32px;z-index:3;background-size:100% 100%;image-rendering:pixelated;filter:drop-shadow(0 0 10px #5ad8ff);animation:pulse 1.4s steps(2) infinite;}
.dlg.vn.v2.sys::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 0,rgba(150,240,255,.12) 50%,transparent 52%);background-size:100% 300%;animation:holoScan 2.6s linear infinite;}
@keyframes holoScan{from{background-position:0 100%}to{background-position:0 -200%}}
@media (max-height:500px){.vst{bottom:172px;width:min(24vw,180px);}.vst.on .vst-img{filter:none!important}.dlg.vn.v2 .vn-box{min-height:96px;}.dlg.vn.v2.nar{bottom:20px;}.dlg.vn.v2.nar .txt{font-size:18px}
  .dlg.vn.v2.sys .vn-box{padding-left:76px}.dlg.vn.v2 .holo-ic{width:48px;height:48px;margin-top:-24px;left:16px}}
/* 标题 */
.title.t2{align-items:flex-start;text-align:left;justify-content:center;padding-left:max(6vw,40px);gap:4px;}
.title.t2 h1{font-size:min(9vw,120px);}
.title.t2 .act{letter-spacing:.12em;color:#ffe2a8;text-shadow:0 0 12px rgba(255,160,60,.45),0 3px 0 #000;margin:0 0 6px 6px;}
.title.t2 .stampbox{margin:4px 0 10px 6px;letter-spacing:.1em;}
.title.t2 .help{display:none;}
.title.t2 .row{flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;width:min(380px,40vw);gap:10px!important;margin-top:6px!important;}
.title.t2 .row .btn{font-size:24px;padding:10px 24px;text-align:left;letter-spacing:.06em;}
.title.t2 .row #go{font-size:44px;padding:14px 28px;letter-spacing:.3em;}
.title.t2 .prog{font-size:24px;color:#a8a2c8;margin:12px 0 0 6px;text-shadow:0 2px 0 #000;}
@media (max-height:500px){.title.t2{padding-left:24px}.title.t2 h1{font-size:min(9vw,64px)}.title.t2 .act{font-size:16px;margin-bottom:2px}.title.t2 .stampbox{display:none}
  .title.t2 .row{display:grid!important;grid-template-columns:1fr 1fr;width:min(460px,56vw);gap:6px!important}.title.t2 .row .btn{font-size:16px;padding:6px 12px}.title.t2 .row #go{grid-column:1/3;font-size:28px;padding:6px 16px}.title.t2 .prog{font-size:14px;margin-top:6px}}
.sethelp{font-size:24px;line-height:2;color:#a8a2c8;margin-top:8px;}
/* 商店：卡片网格 */
.panel.shop.s2{max-width:min(1220px,96vw)!important;width:min(1220px,96vw);}
.panel.shop.s2 .shopgrid{grid-template-columns:300px 1fr!important;}
.panel.shop.s2 .shopgrid>div:last-child{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-content:start;}
.panel.shop.s2 .shopitem{flex-direction:column;align-items:center;text-align:center;gap:8px;padding:16px 12px 14px;position:relative;
  background:linear-gradient(180deg,rgba(30,26,52,.92),rgba(12,10,22,.95));box-shadow:inset 0 0 0 2px var(--rc),inset 0 0 0 4px #000,inset 0 0 26px color-mix(in srgb,var(--rc) 22%,transparent)!important;}
.panel.shop.s2 .shopitem.rar1{--rc:#8a85a6}.panel.shop.s2 .shopitem.rar2{--rc:#4aa8ff}.panel.shop.s2 .shopitem.rar3{--rc:#c08aff}
.panel.shop.s2 .shopitem .info{flex:1;width:100%;}
.panel.shop.s2 .shopitem .ds{font-size:20px;line-height:1.45;}
.panel.shop.s2 .shopitem .price{color:#d8b8ff!important;font-size:24px;}
.panel.shop.s2 .shopitem .btn{width:100%;padding:6px 10px;}
.panel.shop.s2 .shopitem.poor{filter:grayscale(1) brightness(.7)!important;opacity:.6!important;}
.panel.shop.s2 .shopitem.poor .price{color:#a8a2c8!important;}
.panel.shop.s2 .shopitem.sold{opacity:.35;}
.panel.shop.s2 .stall{position:relative;}
.panel.shop.s2 .stall::after{content:"禾星商队";position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);white-space:nowrap;padding:2px 10px;font-family:var(--font-brush);font-size:24px;color:#ffe0a0;
  background:#3a2010;box-shadow:inset 0 0 0 2px #a06a30,0 0 0 2px #000,0 0 14px rgba(255,170,60,.5);text-shadow:0 2px 0 #000;}
.shopkeep{display:flex;gap:12px;align-items:center;margin:4px 0 6px;}
.shopkeep .kf{flex:none;width:96px;height:96px;background-size:contain;background-repeat:no-repeat;background-position:center bottom;image-rendering:pixelated;
  background-color:#14301f;box-shadow:inset 0 0 0 2px #7fe8c4,inset 0 0 0 4px #000;animation:vnBob 2.4s steps(2) infinite;}
.shopkeep .kf.happy{filter:brightness(1.15) saturate(1.2);}.shopkeep .kf.sad{filter:saturate(.5) brightness(.8);}
.shopkeep p{margin:0!important;font-size:22px!important;}
@media (max-height:500px){.panel.shop.s2 .shopgrid{grid-template-columns:200px 1fr!important;}.panel.shop.s2 .stall{display:none}
  .panel.shop.s2 .shopgrid>div:last-child{gap:8px}.panel.shop.s2 .shopitem{padding:8px 6px;gap:4px}.panel.shop.s2 .shopitem .ds{font-size:12px!important;-webkit-line-clamp:3;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
  .panel.shop.s2 .shopitem .nm{font-size:14px!important}.panel.shop.s2 .btn{font-size:14px!important;padding:4px 8px!important}.panel.shop.s2 .shopitem .price{font-size:14px}.panel.shop.s2 .shopitem .seal{width:36px;height:36px}
  .shopkeep .kf{width:56px;height:56px}.shopkeep p{font-size:12px!important}}
/* 名册、传承：整屏压暗模糊，剪影 */
.layer.deep{background:radial-gradient(ellipse at 50% 40%,rgba(14,10,30,.9),rgba(4,3,10,.97))!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}
.cg.lock .cgi.spr{background-color:transparent!important;box-shadow:none!important;filter:brightness(0) drop-shadow(1px 0 0 #7a6ab0) drop-shadow(-1px 0 0 #7a6ab0) drop-shadow(0 1px 0 #7a6ab0) drop-shadow(0 -1px 0 #7a6ab0)!important;opacity:.9;}
.cg.lock .cgi:not(.spr){color:#5a5478;}
/* 奇遇：书卷式文字面板 */
.panel.book p{background:linear-gradient(180deg,rgba(60,44,22,.28),rgba(30,22,12,.28));box-shadow:inset 3px 0 0 #8a6a3a,inset -3px 0 0 #8a6a3a;padding:12px 18px;}
`;document.head.appendChild(css);}

// ---------- 对话：记录左右两侧最近的说话人 ----------
// 立绘去底：从四边把和角落同色的底色抠掉（有的头像带深色方底）
const FACECUT={};
function faceCut(src){if(FACECUT[src]!==undefined)return FACECUT[src]||src;FACECUT[src]=null;const im=new Image();im.onload=()=>{try{const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);
  const d=g.getImageData(0,0,w,h),a=d.data,bg=[a[0],a[1],a[2]],seen=new Uint8Array(w*h),st=[];
  const ok=i=>a[i*4+3]<24||Math.abs(a[i*4]-bg[0])+Math.abs(a[i*4+1]-bg[1])+Math.abs(a[i*4+2]-bg[2])<34;
  for(let x=0;x<w;x++){st.push(x,(h-1)*w+x);}for(let y=0;y<h;y++){st.push(y*w,y*w+w-1);}
  while(st.length){const i=st.pop();if(seen[i]||!ok(i))continue;seen[i]=1;a[i*4+3]=0;const x=i%w,y=(i/w)|0;if(x>0)st.push(i-1);if(x<w-1)st.push(i+1);if(y>0)st.push(i-w);if(y<h-1)st.push(i+w);}
  g.putImageData(d,0,0);FACECUT[src]=c.toDataURL();document.querySelectorAll('.vst-img').forEach(e=>{if(e.dataset.src===src)e.style.backgroundImage=`url(${FACECUT[src]})`;});}catch(e){FACECUT[src]=src;}};im.src=src;return src;}
function vnStage(stg,on){return ['L','R'].map(s=>stg[s]?`<div class="vst ${s} ${on===s?'on':'off'}${stg[s].mem?' mem':''}" style="--vc:${stg[s].col}"><div class="vst-img" data-src="${stg[s].face}" style="background-image:url(${faceCut(stg[s].face)})"></div></div>`:'').join('');}
setTimeout(()=>{try{const F=SPRITE_DATA._faces2||{};for(const k in F)faceCut(F[k]);}catch(e){}},500);
function vnHolo(wrap){const h=wrap.querySelector('.holo-ic');if(!h)return;const c=icCanvas('third-eye','cyan');if(c)h.style.backgroundImage=`url(${c.url})`;}

// ---------- 标题 ----------
const TAGLINE='三阶文明？那是你们没见过地球。';
{const _t=showTitle;showTitle=function(){const r=_t.apply(this,arguments);try{const t=UI.querySelector('.title');if(t){t.classList.add('t2');const a=t.querySelector('.act');
  const old=a?a.textContent.replace(/\s+/g,''):'';if(a)a.textContent=TAGLINE;
  const b=bestGet();const p=[];if(old&&old!=='第一幕·启程')p.push(old);if(!p.length&&b.wins)p.push(`已通关第一幕 ${b.wins} 次`);else if(!p.length&&b.floor)p.push(`最远打到第 ${b.floor} 层`);
  if(p.length){const d=document.createElement('div');d.className='prog';d.textContent=p.join(' · ');t.appendChild(d);}
  const go=t.querySelector('#go');if(go)go.textContent='启程';}}catch(e){}return r;};}
{const _s=settingsHtml;settingsHtml=function(){const h=_s.apply(this,arguments);if(TOUCH.dev)return h;
  const help=`<div class="sub" style="margin-top:14px">操作</div><div class="sethelp"><span class="kbd">WASD</span> 或方向键走位 · <span class="kbd">空格</span> 冲刺闪避 · <span class="kbd">E</span> 偷天换日 · <span class="kbd">Q</span> 夺天<br><span class="kbd">Esc</span>/<span class="kbd">Tab</span> 暂停与行囊 · <span class="kbd">M</span> 静音 · 选项可按数字键 · 武功自动出招</div>`;
  return h.replace('<div class="row" style="margin-top:12px"><button class="btn" id="sback">',help+'<div class="row" style="margin-top:12px"><button class="btn" id="sback">');};}

// ---------- 商店 ----------
{const _sh=showShop;showShop=function(){const r=_sh.apply(this,arguments);try{shopDeco();}catch(e){}return r;};}
function shopDeco(){const pn=UI.querySelector('.panel.shop');if(!pn)return;pn.classList.add('s2');const left=pn.querySelector('.shopgrid>div:first-child');if(!left||left.querySelector('.shopkeep'))return;
  const face=SPRITE_DATA._faces2&&SPRITE_DATA._faces2['禾二丫'];const p=left.querySelector('p.sub');if(!face||!p)return;
  const poor=[...pn.querySelectorAll('.shopitem')].every(s=>s.classList.contains('poor')||s.classList.contains('sold'));const rich=run&&run.crystals>=300;
  const k=document.createElement('div');k.className='shopkeep';k.innerHTML=`<div class="kf ${poor?'sad':rich?'happy':''}" style="background-image:url(${face})"></div>`;p.parentNode.insertBefore(k,p);k.appendChild(p);}
// 买东西会重绘：用观察者补上装饰
new MutationObserver(()=>{const pn=UI.querySelector('.panel.shop:not(.s2)');if(pn)try{shopDeco();}catch(e){}}).observe(UI,{childList:true});

// ---------- 名册、传承、生平：整屏压暗，标题跟页签走 ----------
function deepLayer(){const l=UI.querySelector('.layer');if(l)l.classList.add('deep');}
{const _c=showCodex;showCodex=function(){const r=_c.apply(this,arguments);try{deepLayer();const h=UI.querySelector('.cdxp h2'),on=UI.querySelector('.cdxt .ct:not(.ghost)');
  if(h&&on&&CDX_TAB!=='q'){const all=UI.querySelectorAll('.cdxp .cg').length,lk=UI.querySelectorAll('.cdxp .cg.lock').length;h.textContent=`${on.textContent.trim()} ${all-lk} / ${all}`;}}catch(e){}return r;};}
{const _m=showMeta;showMeta=function(){const r=_m.apply(this,arguments);try{deepLayer();}catch(e){}return r;};}
{const _l=showLife;showLife=function(){const r=_l.apply(this,arguments);try{deepLayer();}catch(e){}return r;};}

// ---------- 奇遇插画：按类型画背景，NPC 站进场景 ----------
const EVTH=[['spring',/温泉|泉|浴|热水|蒸汽/],['ice',/冰|雪|冻|寒/],['caravan',/商队|禾星|禾二丫|集市|摊|货|交易|卖/],['gamble',/赌|骰|下注|押|荷官|筹码|彩/],
  ['altar',/祭|坛|教团|信徒|光幕|神|庙|供|佛|碑/],['arena',/擂台|观众|后台|直播|解说|主持|选手|赛|海选|评委|看台/],['ruins',/遗迹|废墟|残骸|古|坠毁|旧|墓|化石|矿/],['fleet',/舰|船|舱|护航|舰队|飞船|跃迁|港/]];
function evFind(id){for(const L of [typeof EVENTS!=='undefined'?EVENTS:[],typeof EV2!=='undefined'?EV2:[],typeof EV3!=='undefined'?EV3:[]]){const e=L.find(x=>x.id===id);if(e)return e;}return null;}
const EVTH_ID={treasure:'ruins',altar:'altar',gamble:'gamble',black:'caravan',ambush:'ruins',egg:'ruins',warship:'fleet',sig2:'fleet',sig1:'ruins',sig3:'altar',seer:'altar',spring:'spring',tea:'caravan',duel:'arena',miner:'ruins',refugee:'fleet',fleet:'fleet',stone:'ruins',yanjia:'arena',wanxiang:'altar',pod:'fleet',mushroom:'ruins'};
function evTheme(id){if(EVTH_ID[id])return EVTH_ID[id];const e=evFind(id);if(!e)return /^q\d/.test(id)?'arena':'space';const s=(e.t||'')+(e.text||'');for(const [k,re] of EVTH)if(re.test(s))return k;return 'space';}
function evBg(g,W0,H0,th,seed){const R=i=>hash(i,seed);const sky=(a,b)=>{const gr=g.createLinearGradient(0,0,0,H0);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W0,H0);};
  const stars=(n,c)=>{for(let i=0;i<n;i++){g.fillStyle=c||(R(i)<.2?'#ffd9a0':'#cfd8ff');g.globalAlpha=.3+R(i+9)*.7;g.fillRect(Math.floor(R(i+1)*W0),Math.floor(R(i+3)*H0*.6),1,1);}g.globalAlpha=1;};
  const ground=(a,b)=>{g.fillStyle=a;g.fillRect(0,H0-14,W0,14);g.fillStyle=b;g.fillRect(0,H0-14,W0,1);};
  const glowC=(x,y,r,c,al)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=al;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1;};
  const sil=(c,base,amp,step)=>{g.fillStyle=c;for(let x=0;x<W0;x+=step){const h=base+Math.floor(R(x+77)*amp);g.fillRect(x,H0-14-h,step,h);}};
  if(th==='spring'){sky('#1a1030','#3a2040');stars(30);glowC(W0*.7,H0*.7,70,'rgba(120,220,255,.6)',.6);sil('#1c1428',10,18,6);
    g.fillStyle='#3ab0c8';g.beginPath();g.ellipse(W0*.7,H0-14,60,8,0,0,Math.PI*2);g.fill();g.fillStyle='#8ae8f8';g.fillRect(W0*.7-40,H0-16,80,1);
    for(let i=0;i<14;i++){g.fillStyle='rgba(230,240,255,.18)';g.fillRect(Math.floor(W0*.6+R(i+30)*90),Math.floor(H0*.25+R(i+40)*50),3+Math.floor(R(i)*4),2);}ground('#141022','#3a2a50');}
  else if(th==='ice'){sky('#0a1830','#1a3a5a');stars(40,'#e0f4ff');glowC(W0*.5,H0*.3,90,'rgba(150,220,255,.5)',.4);
    for(let i=0;i<9;i++){const x=Math.floor(R(i+5)*W0),h=20+Math.floor(R(i+6)*40);g.fillStyle=i%2?'#a8d8f0':'#6aa8d0';g.beginPath();g.moveTo(x-8,H0-14);g.lineTo(x,H0-14-h);g.lineTo(x+8,H0-14);g.fill();g.fillStyle='#e8f8ff';g.fillRect(x,H0-14-h+2,1,h*.5);}ground('#d8ecf8','#ffffff');}
  else if(th==='caravan'){sky('#2a1028','#7a3a28');glowC(W0*.5,H0,120,'rgba(255,150,60,.6)',.6);stars(15);sil('#1e1020',6,10,10);
    for(let i=0;i<3;i++){const x=40+i*110;g.fillStyle='#3a2018';g.fillRect(x,H0-40,46,26);g.fillStyle='#8a4a28';g.beginPath();g.moveTo(x-6,H0-40);g.lineTo(x+23,H0-58);g.lineTo(x+52,H0-40);g.fill();g.fillStyle='#ffc060';g.fillRect(x+20,H0-34,6,6);glowC(x+23,H0-31,18,'rgba(255,190,90,.8)',.7);}
    for(let i=0;i<8;i++){g.fillStyle=['#ff6060','#ffd060','#60e0a0'][i%3];g.fillRect(20+i*40,18+(i%2)*3,3,4);}g.fillStyle='#5a3a2a';g.fillRect(0,19,W0,1);ground('#2a1810','#6a4028');}
  else if(th==='gamble'){sky('#12061e','#2a0a2a');for(let i=0;i<6;i++){const x=Math.floor(R(i+3)*W0);glowC(x,20+Math.floor(R(i+4)*30),30,['rgba(255,60,140,.7)','rgba(60,220,255,.7)','rgba(255,210,60,.7)'][i%3],.5);}
    sil('#0c0414',14,24,8);for(let i=0;i<5;i++){g.fillStyle=['#ff3c8c','#3cdcff','#ffd23c'][i%3];g.fillRect(14+i*66,26,30,3);g.fillRect(14+i*66,26,3,10);}
    g.fillStyle='#1e6a3a';g.fillRect(W0*.55,H0-30,90,16);g.fillStyle='#ffd23c';g.fillRect(W0*.55,H0-30,90,1);g.fillStyle='#fff';g.fillRect(W0*.6,H0-36,6,6);g.fillRect(W0*.66,H0-35,6,6);ground('#14060e','#4a1a3a');}
  else if(th==='altar'){sky('#0e0820','#2a1240');stars(40);g.fillStyle='rgba(255,240,200,.08)';g.beginPath();g.moveTo(W0*.62,0);g.lineTo(W0*.86,0);g.lineTo(W0*.96,H0-14);g.lineTo(W0*.52,H0-14);g.fill();
    for(const x of [W0*.5,W0*.98]){g.fillStyle='#2a1c40';g.fillRect(x-7,H0-74,14,60);g.fillStyle='#4a3468';g.fillRect(x-7,H0-74,2,60);g.fillRect(x-10,H0-78,20,4);}
    g.fillStyle='#3a2a58';g.fillRect(W0*.66,H0-24,60,10);g.fillStyle='#ffd890';g.fillRect(W0*.66,H0-24,60,1);glowC(W0*.74,H0*.35,50,'rgba(255,220,150,.6)',.5);ground('#140c22','#4a3468');}
  else if(th==='arena'){sky('#0a0818','#1a1430');for(let r=0;r<3;r++)for(let x=0;x<W0;x+=4){g.fillStyle=R(x+r*99)<.5?'#2a2244':'#3a3060';g.fillRect(x,22+r*9,3,4);if(R(x*3+r)<.06){g.fillStyle='#ffd23c';g.fillRect(x,21+r*9,2,2);}}
    g.fillStyle='#120e22';g.fillRect(0,50,W0,4);for(const x of [W0*.25,W0*.75]){g.fillStyle='rgba(180,220,255,.1)';g.beginPath();g.moveTo(x-6,0);g.lineTo(x+6,0);g.lineTo(x+50,H0-14);g.lineTo(x-50,H0-14);g.fill();}
    g.fillStyle='#7ff8ff';g.fillRect(0,H0-15,W0,1);ground('#1a1630','#7ff8ff');}
  else if(th==='ruins'){sky('#0a0c18','#1e2a28');stars(30);glowC(W0*.75,H0*.6,70,'rgba(120,255,160,.5)',.45);
    for(let i=0;i<5;i++){const x=20+i*70+Math.floor(R(i)*20),h=24+Math.floor(R(i+2)*36);g.fillStyle='#1a2420';g.fillRect(x,H0-14-h,16,h);g.fillStyle='#2e403a';g.fillRect(x,H0-14-h,3,h);g.fillStyle='#1a2420';g.fillRect(x-2+Math.floor(R(i+8)*6),H0-18-h,12,4);
      if(R(i+4)<.6){g.fillStyle='#6aff9a';g.fillRect(x+6,H0-8-h,4,2);}}ground('#101814','#2e403a');}
  else if(th==='fleet'){sky('#060a14','#101a2a');stars(50);for(let i=0;i<4;i++){const x=W0*.2+i*70,y=14+(i%2)*10;g.fillStyle='#1a2236';g.fillRect(x,y,40,6);g.fillRect(x+10,y-3,16,3);g.fillStyle='#ff6a5a';g.fillRect(x+38,y+2,2,2);glowC(x-2,y+3,8,'rgba(120,200,255,.8)',.8);}
    g.fillStyle='#1c2438';g.fillRect(0,H0-34,W0,20);g.fillStyle='#2e3a56';for(let x=0;x<W0;x+=30)g.fillRect(x,H0-34,1,20);g.fillStyle='#5ad0ff';g.fillRect(0,H0-34,W0,1);ground('#121826','#5a6a8a');}
  else{const gr=g.createLinearGradient(0,0,0,H0);gr.addColorStop(0,'#0a0618');gr.addColorStop(1,'#24123c');g.fillStyle=gr;g.fillRect(0,0,W0,H0);stars(60);glowC(W0*.8,H0*.4,60,'rgba(180,124,255,.5)',.5);ground('#120c20','#2a1a44');}}
const EV_NPC=['m_cyclo','m_octo','m_lizard','m_frost','m_owl','m_kappa','m_axo','m_moth','m_racoon','m_mole','m_lamp','m_eel'];
paintIllus=function(cv,id){if(!cv)return;id=String(id||'x');const g=cv.getContext('2d'),W0=cv.width,H0=cv.height;g.imageSmoothingEnabled=false;
  const th=evTheme(id);evBg(g,W0,H0,th,id.length*7+id.charCodeAt(0));
  const put=(k,i,x,flip,sc)=>{const s=SPR[k];if(s)drawSpr(g,s,i,x,H0-12,flip,sc||1);};const hero=x=>put('hero_idle',0,x,false);
  if(id==='yanjia'){hero(40);put('skel_walk',0,150,true);put('gob_run',2,190,true);}
  else if(id==='wanxiang'){hero(50);put('eye_fly',1,160,true,2);}
  else if(id==='pod'){hero(50);put('pj_bomb',0,150,false,1.5);}
  else if(id==='mushroom'){hero(50);put('mush_run',0,160,true,1.5);}
  else if(id==='fleet'){hero(120);}
  else if(id==='stone'){hero(60);g.fillStyle='#3a2a50';g.beginPath();g.ellipse(160,H0-14,22,10,0,Math.PI,0);g.fill();g.fillStyle='#ff9a3a';g.fillRect(158,H0-40,3,22);g.fillStyle='#dfe8f0';g.fillRect(159,H0-46,1,8);}
  else if(!illusX(id,g,W0,H0,put,hero)){hero(W0*.3);const ev=evFind(id);let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;
    const npc=th==='caravan'?null:EV_NPC[h%EV_NPC.length];if(npc&&SPR[npc+'_run'])put(npc+'_run',0,W0*.72,true,1.3);
    else if(th==='caravan'){const f=SPRITE_DATA._faces2&&SPRITE_DATA._faces2['禾二丫'];put('m_racoon_run',0,W0*.72,true,1.2);}
    if(ev&&ev.ic){const ic=icCanvas(ICG[ev.ic]||'dice-target','gold');if(ic){g.globalAlpha=.95;g.drawImage(ic.cv,Math.round(W0*.72+18),Math.round(H0*.18),24,24);g.globalAlpha=1;}}}
  // 暗角
  const vg=g.createRadialGradient(W0/2,H0/2,H0*.4,W0/2,H0/2,W0*.6);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,W0,H0);};
