// ================= v49：界面规范（战斗分区、卡牌模板、面板遮罩、手机） =================
{const css=`
/* 弹幕：左侧窄栏，最多 3 条，带底板和阵营色 */
#dm{position:fixed;left:16px;right:auto;top:var(--dmtop,168px);width:min(460px,36vw);height:auto;overflow:visible;display:flex;flex-direction:column;gap:6px;pointer-events:none;z-index:5}
#dm span{position:static!important;left:auto!important;top:auto!important;animation:dm2 3.8s ease forwards!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;
  font-size:24px;line-height:1.25;padding:3px 12px 3px 10px;background:linear-gradient(90deg,rgba(8,6,16,.8),rgba(8,6,16,.35));border-left:3px solid currentColor;text-shadow:2px 2px 0 #000;color:#e8e2f6}
#dm span b{font-weight:400;margin-right:4px}
@keyframes dm2{0%{opacity:0;transform:translateX(-14px)}8%{opacity:1;transform:none}86%{opacity:1}100%{opacity:0;transform:translateX(-8px)}}
/* 面板打开：浮动提示全部藏起，背景压暗 */
body.uiopen #dm,body.uiopen #ni,body.uiopen #cn,body.uiopen #rtq{opacity:0!important;visibility:hidden!important;transition:none!important}
.layer.dim{background:radial-gradient(ellipse at center,rgba(6,4,14,.72),rgba(2,1,6,.9))!important;backdrop-filter:blur(2px)}
/* 新敌人卡：右侧通知位 */
#ni{left:auto!important;right:20px!important;top:44%!important;bottom:auto!important;transform:none!important}
/* 卡牌模板：图标区 → 名称 → 一行类型 → 效果 → 组合技小徽章 */
.card{justify-content:flex-start}
.card .bigic{position:relative;padding:6px 0 2px}
.card .bigic::before{content:"";position:absolute;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-50%);background:radial-gradient(circle,color-mix(in srgb,var(--rc) 34%,transparent),transparent 62%);pointer-events:none}
.card .tag{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;opacity:.95}
.card .desc{line-height:1.4}
.card .combotag{background:none!important;color:var(--orange)!important;box-shadow:inset 0 0 0 1px var(--orange)!important;padding:2px 8px!important;margin-top:auto;font-size:24px!important;line-height:1.3!important;max-width:100%}
.card.combo::after{content:"合"!important;background:var(--orange);color:#1a1206}
.vn-glyph.ico{color:transparent!important;background-repeat:no-repeat!important;background-position:center!important;background-size:64% 64%,100% 100%!important;image-rendering:pixelated;width:100%;height:100%;display:block}
.seal.ico{image-rendering:pixelated;background-size:66% 66%,100% 100%!important}
.chip .s.ico{background-size:84% 84%,100% 100%!important;color:transparent!important}
.cg .cgi[data-icn]{background-size:80% 80%,100% 100%!important;background-position:center!important}
/* 开局残卷：宽面板 5×2 */
.panel.scrollp{max-width:min(1280px,96vw)!important;width:100%}
.panel.scrollp .cards{grid-template-columns:repeat(5,minmax(0,1fr))!important}
.panel.scrollp .card .desc{font-size:20px!important}
/* 手机 */
@media (max-height:500px){
  #dm{top:var(--dmtopm,96px);width:38vw;gap:3px}#dm span{font-size:13px;padding:1px 8px}
  .layer>.panel{max-height:calc(100dvh - 10px);overflow-y:auto;overscroll-behavior:contain}
  .lvbtns{position:sticky;bottom:-14px;z-index:3;background:linear-gradient(180deg,rgba(16,12,28,0),#100c1c 35%);padding:10px 0 6px!important;margin-top:6px!important}
  .lvbtns .btn{font-size:14px!important;padding:6px 12px!important}
  .card .desc{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
  .card .combotag{font-size:12px!important}
  .shopitem .ds{font-size:14px!important;line-height:1.35!important}.shopitem .nm{font-size:18px!important}
  .panel.scrollp .cards{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:6px!important}.panel.scrollp .card .desc{font-size:12px!important;-webkit-line-clamp:3}.panel.scrollp .card .name{font-size:15px!important}
  .panel.scrollp .card .bigic .seal{width:40px!important;height:40px!important}
  #ni{top:47%!important;right:10px!important}
  /* 地图：侧栏变抽屉 */
  .map{grid-template-columns:1fr!important;grid-template-rows:1fr!important}
  .map .side{position:fixed!important;right:0;top:0;bottom:0;width:min(360px,46vw);max-height:none!important;z-index:20;transform:translateX(102%);transition:transform .25s ease;box-shadow:-6px 0 24px rgba(0,0,0,.6),inset 2px 0 0 var(--line)!important}
  .map.sideopen .side{transform:none}
  #sidebtn{display:flex!important}
}
#sidebtn{display:none;position:fixed;right:10px;top:10px;z-index:21;align-items:center;gap:6px;padding:6px 12px;font-size:15px;color:#ffd23c;background:rgba(12,9,20,.92);box-shadow:inset 0 0 0 2px #ffd23c,0 0 0 2px #000;font-family:WLPix,monospace;cursor:pointer}
.map.sideopen~#sidebtn,.map.sideopen #sidebtn{color:#fff}
`;const st=document.createElement('style');st.id='v49css';st.textContent=css;document.head.appendChild(st);}

// ---------- 弹幕：左侧一栏，最多 3 条 ----------
const DMCOL=[['赤鳞','#ff6a5a'],['岩甲','#d8b888'],['禾星','#7fe8c4'],['赌坊','#ffd23c'],['噬星','#b8ff60'],['菌语','#d0a0ff'],['全场','#ffffff'],['看台','#ffffff'],['星焰','#ff9a4a'],['光翼','#c9a8ff'],['机械','#a0d8ff'],['四阶','#ff8aa0'],['五阶','#ff8aa0'],['六阶','#ff8aa0'],['议会','#ffe08a']];
dm=function(pool,n){if(!pool||!pool.length)return;let box=document.getElementById('dm');if(!box){box=document.createElement('div');box.id='dm';const u=document.getElementById('ui');document.body.insertBefore(box,u);}
  shuffle(pool.slice()).slice(0,n||2).forEach((t,i)=>setTimeout(()=>{const s=document.createElement('span');const m=/^【([^】]+)】(.*)$/.exec(t);let col='#e8e2f6';
    if(m){const c=DMCOL.find(([k])=>m[1].includes(k));if(c)col=c[1];s.innerHTML=`<b>【${esc(m[1])}】</b>`;s.appendChild(document.createTextNode(m[2]));}else s.textContent=t;
    s.style.color=col;box.appendChild(s);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>s.remove(),3900);},i*650));};

// ---------- 面板打开时：body.uiopen ----------
{const ui=document.getElementById('ui');const upd=()=>{const on=!!ui.querySelector('.layer.dim .panel,.layer.dim .cards');document.body.classList.toggle('uiopen',on);};
  new MutationObserver(upd).observe(ui,{childList:true,subtree:false});}
// 让图标扫描也看文字节点变化（对话头像等）
{const mo=new MutationObserver(ms=>{for(const m of ms){const t=m.target;if(t&&t.nodeType===1){if(t.matches&&t.matches('.seal:not(.ico):not(.face)')){const n=icName(t.textContent.trim());if(n)icApply(t,n,icPal(t.className));}}}});
  mo.observe(document.body,{childList:true,subtree:true,characterData:false});}

// ---------- 右侧通知：最多 2 条，自动换行 ----------
function wrapT(t,maxW){const out=[];let line='';for(const ch of t){const w=SC.measureText(line+ch).width;if(w>maxW&&line){out.push(line);line=ch;}else line+=ch;}if(line)out.push(line);return out;}
function drawNotes2(F,Z){const b=battle;if(!b||!b.notes)return;b.notes=b.notes.filter(n=>{n.life-=1/60;return n.life>0;});if(b.time<2.2&&b.kind!=='boss')return;
  const L=b.notes.slice(-2),maxW=Math.round(Math.min(W*.34,540*Z)),rows=Math.ceil(Math.max(4,run.relics.length)/6);let y=TOUCH.dev?88:Math.round(22*Z+F*1.5+rows*52*Z+F*1.6);
  SC.font=`${F}px ${FP}`;SC.textBaseline='alphabetic';
  for(const n of L){const lines=wrapT(n.t,maxW).slice(0,3),lw=Math.max(...lines.map(l=>SC.measureText(l).width)),h=Math.round(lines.length*F*1.3+F*.55),x1=W-14*Z,x0=Math.round(x1-lw-24*Z);
    SC.globalAlpha=Math.min(1,n.life*2,(n.max||9)-n.life>0?1:1);SC.fillStyle='rgba(8,6,16,.78)';SC.fillRect(x0,y,x1-x0,h);SC.fillStyle=n.col;SC.fillRect(x1-3*Z,y,3*Z,h);
    lines.forEach((l,i)=>txt(l,x1-12*Z,y+F*1.12+i*F*1.3,F,n.col,'right'));y+=h+6*Z;}
  SC.globalAlpha=1;}
// 通知多活一会儿（同屏只显示最新两条）
{const _n=note;note=function(t,col){const r=_n.apply(this,arguments);const b=battle;if(b&&b.notes&&b.notes.length){const x=b.notes[b.notes.length-1];if(x.t===t){x.life=Math.max(x.life,3.6);}}return r;};}
// 开场：场景名先出，其他大字等它淡出再说
{const _m=msg;msg=function(t,dur,big){const b=battle;_m.apply(this,arguments);try{if(b&&b.kind!=='boss'&&b.time<2.2){const m=b.msgs[b.msgs.length-1];m.life+=2.2-b.time;m.max+=2.2-b.time;}}catch(_){}};}

// ---------- 地图：手机上侧栏变抽屉 ----------
{const _sm=showMap;showMap=function(...a){for(const id of ['dm','ni','cn'])document.getElementById(id)?.remove();const r=_sm.apply(this,a);try{const mp=UI.querySelector('.map');if(mp&&!mp.querySelector('#sidebtn')){const bt=document.createElement('div');bt.id='sidebtn';bt.textContent='行囊 ▸';
  bt.onclick=e=>{e.stopPropagation();mp.classList.toggle('sideopen');bt.textContent=mp.classList.contains('sideopen')?'收起 ◂':'行囊 ▸';};mp.appendChild(bt);}}catch(_){}return r;};}
