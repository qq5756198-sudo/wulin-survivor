// ================= v49：全游戏图标换成统一画风的像素图标 =================
// 图形来自 game-icons.net（CC BY 3.0），运行时在 32×32 上栅格化：两色明暗 + 1px 深色描边 + 顶部高光，按类型配色。
const ICPAL={gold:['#fff4c0','#ffc040','#b06a10'],ink:['#ffd8c8','#ff6a4a','#8a1a20'],jade:['#d8fff0','#4fe0b0','#0e6a50'],alien:['#e8ffd8','#8ee870','#1e6a30'],
  relic:['#f4e4ff','#c08aff','#5a2a90'],cyan:['#d8f8ff','#5ad0ff','#104a78'],white:['#ffffff','#d8d4e8','#6a6488']};
const ICBG={gold:'#4a3010',ink:'#4a1418',jade:'#0e3a30',alien:'#163a18',relic:'#2e1a48',cyan:'#0e2a40',white:'#22202e'};
const ICC={};
function icPal(cls){cls=cls||'';for(const k of ['gold','ink','jade','alien','cyan','white'])if(cls.includes(k))return k;return 'relic';}
function icCanvas(name,pal){const key=name+'|'+pal;if(ICC[key])return ICC[key];const d=ICP[name];if(!d)return null;
  const N=32,src=document.createElement('canvas');src.width=src.height=N;const g=src.getContext('2d');g.setTransform(28/512,0,0,28/512,2,2);g.fillStyle='#fff';
  try{g.fill(new Path2D(d));}catch(_){return null;}
  const a=g.getImageData(0,0,N,N).data,M=new Uint8Array(N*N);for(let i=0;i<N*N;i++)M[i]=a[i*4+3]>=120?1:0;
  const out=document.createElement('canvas');out.width=out.height=N;const o=out.getContext('2d'),im=o.createImageData(N,N),P=(ICPAL[pal]||ICPAL.relic).map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
  const at=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&M[y*N+x];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;let c=null;
    if(M[y*N+x]){if(!at(x,y-1)||!at(x-1,y))c=P[0];else if(!at(x,y+1)||!at(x+1,y))c=P[2];else c=y<N*.45?P[1]:[Math.round(P[1][0]*.82+P[2][0]*.18),Math.round(P[1][1]*.82+P[2][1]*.18),Math.round(P[1][2]*.82+P[2][2]*.18)];}
    else if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)||at(x+1,y+1))c=[14,8,22];
    if(c){im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2];im.data[i+3]=255;}}
  o.putImageData(im,0,0);const r={cv:out,url:out.toDataURL()};ICC[key]=r;return r;}
function icName(glyph){return ICG[glyph]||null;}
for(const k in SK){if(ICK[k]&&SK[k].ic&&!ICG['@'+SK[k].ic])ICG[SK[k].ic]=ICK[k];}
function icBg(pal){const c=ICBG[pal]||ICBG.relic;return `radial-gradient(circle at 50% 38%,${c} 0,#0c0a16 78%)`;}
// 卡片里几个选项共用同一个字（如奇遇“泉”、宝箱“宝”）时，按选项内容换图标
function icKw(text){for(const [re,n] of ICKW)if(new RegExp(re).test(text))return n;return null;}
function icApply(el,name,pal){const r=icCanvas(name,pal);if(!r)return false;el.classList.add('ico');el.style.backgroundImage=`url(${r.url}),${icBg(pal)}`;el.dataset.icn=name;return true;}
function icScan(root){if(!root||!root.querySelectorAll)return;
  root.querySelectorAll('.cards').forEach(cs=>{const ss=[...cs.querySelectorAll('.card .seal:not(.ico):not(.face)')];if(ss.length<2)return;const gl=ss.map(s=>s.textContent.trim());
    if(new Set(gl).size<gl.length)ss.forEach((s,i)=>{const card=s.closest('.card'),nm=(card.querySelector('.name')||{}).textContent||'';const k=icKw(nm);if(k)icApply(s,k,icPal(s.className));});});
  root.querySelectorAll('.seal:not(.ico):not(.face)').forEach(s=>{const n=icName(s.textContent.trim());if(n)icApply(s,n,icPal(s.className));});
  root.querySelectorAll('.chip .s:not(.ico)').forEach(s=>{const n=icName(s.textContent.trim());if(n)icApply(s,n,s.classList.contains('r')?'gold':'relic');});
  root.querySelectorAll('.vn-glyph:not(.ico)').forEach(s=>{const t=s.textContent.trim();const n=icName(t)||(t==='系'?'cyber-eye':null);if(n&&icApply(s,n,s.closest('.sys')?'cyan':'relic'))s.style.color='transparent';});
  root.querySelectorAll('.cgi').forEach(s=>{if(s.dataset.icn||s.style.backgroundImage)return;const n=icName(s.textContent.trim());if(n&&icApply(s,n,'relic'))s.style.color='transparent';});}
{const mo=new MutationObserver(ms=>{for(const m of ms)for(const nd of m.addedNodes)if(nd.nodeType===1)icScan(nd.parentNode||nd);});mo.observe(document.body,{childList:true,subtree:true});}
// 画布上用：武功栏、遗物栏
function icDraw(g,name,x,y,s,pal){const r=name&&icCanvas(name,pal);if(!r)return false;const sz=Math.max(32,Math.floor(s*.78/32)*32)||32,q=Math.min(sz,s);const ps=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
  g.drawImage(r.cv,Math.round(x+(s-q)/2),Math.round(y+(s-q)/2),q,q);g.imageSmoothingEnabled=ps;return true;}
const SEALPAL={gold:'gold',ink:'ink',jade:'jade',alien:'alien'};
