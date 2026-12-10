// ================= v51：界面美术大改第三批（镜头拉近、角色统一描边、地面贴花与边缘雾、字号整数倍、去掉手打字距） =================
// ---------- 镜头拉近约 1.3 倍：像素放大倍数按屏幕像素对齐；刷怪距离仍按原来的视野算，难度不变 ----------
function deskPX(p0){const dd=DPR||1,step=dd>=1.5?1/dd:.5;return Math.max(p0,Math.round(p0*1.3/step)*step);}

// ---------- 角色精灵统一 1px 深色外描边 ----------
const OUTLINE_RE=/^(hero_|m_|e_|r_|b_|ch\d|kob|same_|eye_|bst_|mush_|gob_|skel_|bod)/;
function outlineFrame(c){const w=c.width,h=c.height;if(!w||!h)return;const g=c.getContext('2d'),d=g.getImageData(0,0,w,h),a=d.data,M=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++)M[i]=a[i*4+3]>110?1:0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(M[i]||a[i*4+3]>40)continue;
    if((x>0&&M[i-1])||(x<w-1&&M[i+1])||(y>0&&M[i-w])||(y<h-1&&M[i+w])){a[i*4]=10;a[i*4+1]=6;a[i*4+2]=18;a[i*4+3]=235;}}
  g.putImageData(d,0,0);}
{const _ls=loadSprites;loadSprites=function(){return _ls.apply(this,arguments).then(r=>{try{for(const k in SPR){if(!OUTLINE_RE.test(k))continue;const s=SPR[k];if(!s||!s.fr||s._ol)continue;s._ol=1;s.fr.forEach(outlineFrame);s._w=null;}}catch(e){}return r;});};}

// ---------- 地面大块贴花（裂缝、焦痕、冰纹、菌毯）和边缘场景雾 ----------
const DECAL_K={core:'vein',flesh:'vein',ice:'ice',snow:'ice',lava:'scorch',scorch:'scorch',obsid:'scorch',moss:'moss',roots:'moss'};
function decalKind(sc){const t=String(sc.tile||'');for(const k in DECAL_K)if(t.includes(k))return DECAL_K[k];if(/#(ff|e0|d0)[0-9a-f]{4}/i.test(sc.ember||'')&&/(ash|dust)/.test(sc.wx||''))return 'scorch';return 'crack';}
function drawDecals(sc){const kind=decalKind(sc),cs=170;LC.save();
  for(let cx=Math.floor((CX-LW/2)/cs)-1;cx<=Math.floor((CX+LW/2)/cs)+1;cx++)for(let cy=Math.floor((CY-LH/2)/cs)-1;cy<=Math.floor((CY+LH/2)/cs)+1;cy++){
    const h=hash(cx*11+5,cy*7-3);if(h>.3)continue;const x0=Math.round(cx*cs+hash(cx,cy+21)*cs*.7-CX+LW/2),y0=Math.round(cy*cs+hash(cx+31,cy)*cs*.7-CY+LH/2);
    if(x0<-90||y0<-90||x0>LW+90||y0>LH+90)continue;
    if(kind==='scorch'||(kind==='crack'&&h<.08)){const r=26+h*60;const gr=LC.createRadialGradient(x0,y0,0,x0,y0,r);gr.addColorStop(0,'rgba(0,0,0,.42)');gr.addColorStop(.6,'rgba(10,4,4,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');
      LC.fillStyle=gr;LC.save();LC.translate(x0,y0);LC.scale(1,.55);LC.translate(-x0,-y0);LC.fillRect(x0-r,y0-r,r*2,r*2);LC.restore();if(kind==='scorch')continue;}
    if(kind==='moss'){LC.fillStyle='rgba(60,140,80,.16)';for(let k=0;k<14;k++){const a=hash(cx+k,cy-k)*6.28,d=hash(cx-k,cy+k*3)*40;LC.fillRect(Math.round(x0+Math.cos(a)*d),Math.round(y0+Math.sin(a)*d*.55),2+Math.round(hash(k,cx)*4),2);}continue;}
    // 裂缝：折线 + 分叉；冰纹用浅色，能量脉络用场景光色
    const col=kind==='ice'?'rgba(220,240,255,.2)':kind==='vein'?(sc.ember||'#ff70c0'):'rgba(0,0,0,.45)',hl=kind==='crack'?'rgba(255,255,255,.07)':null;
    let x=x0,y=y0,ang=h*20;const n=5+Math.floor(hash(cx,cy+2)*6);LC.fillStyle=col;if(kind==='vein')LC.globalAlpha=.35;
    for(let k=0;k<n;k++){ang+=(hash(cx+k*3,cy-k)-.5)*1.4;const L=4+Math.floor(hash(cx-k,cy+k)*7);
      for(let j=0;j<L;j++){x+=Math.cos(ang);y+=Math.sin(ang)*.6;LC.fillRect(Math.round(x),Math.round(y),1,1);if(hl){LC.fillStyle=hl;LC.fillRect(Math.round(x),Math.round(y)+1,1,1);LC.fillStyle=col;}}
      if(hash(cx+k,cy+k*5)<.3){let bx=x,by=y,ba=ang+(hash(k,cy)<.5?1:-1)*.9;for(let j=0;j<5;j++){bx+=Math.cos(ba);by+=Math.sin(ba)*.6;LC.fillRect(Math.round(bx),Math.round(by),1,1);}}}
    LC.globalAlpha=1;}
  LC.restore();}
function edgeFog(){const b=battle;if(!b||state!=='battle')return;const sc=sceneOf(b.floor),c=sc.amb||'#6a5a9a';
  if(!edgeFog.g||edgeFog.k!==c+W+'x'+H){const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),bl=parseInt(c.slice(5,7),16);
    const top=SC.createLinearGradient(0,0,0,H);top.addColorStop(0,`rgba(${r},${g},${bl},.16)`);top.addColorStop(.18,`rgba(${r},${g},${bl},0)`);top.addColorStop(.82,`rgba(${r},${g},${bl},0)`);top.addColorStop(1,`rgba(${r},${g},${bl},.2)`);
    edgeFog.g=top;edgeFog.k=c+W+'x'+H;}
  SC.fillStyle=edgeFog.g;SC.fillRect(0,0,W,H);}

// ---------- 字号：像素字只用 12 的整数倍（12/24/36/48…），手机最小 12 ----------
function snapPx(v){return v<=18?12:Math.round(v/12)*12;}
function snapRules(rules){for(const r of rules){if(r.cssRules&&!r.selectorText)snapRules(r.cssRules);else if(r.style&&r.style.fontSize){const m=/^([\d.]+)px$/.exec(r.style.fontSize);if(m&&+m[1]>0){const v=+m[1],s=snapPx(v);if(s!==v)r.style.setProperty('font-size',s+'px',r.style.getPropertyPriority('font-size'));}}}}
function snapFonts(){for(const ss of document.styleSheets){try{snapRules(ss.cssRules);}catch(e){}}}
// 手打空格的字距（“江 湖 名 册”“第 一 幕”）去掉空格，改用样式字距
const LS_SEL='.sub,.sec,.act,.cn-h,h2,h3,.tag,.lbl,.vn-name i,.legend,.rt-h';
const SPACED_RE=/^\s*([\u4e00-\u9fff·【】][ \u3000]){2,}[\u4e00-\u9fff·【】]\s*$/;
function fixSpaced(root){if(!root||!root.querySelectorAll)return;const els=[...root.querySelectorAll('*')];els.push(root);
  for(const el of els){if(!el.dataset||el.dataset.ls||el.children.length)continue;const t=el.textContent;if(t.length<5||t.length>40)continue;if(SPACED_RE.test(t)){el.dataset.ls=1;el.textContent=t.trim().replace(/[ \u3000]+/g,'');if(!el.style.letterSpacing)el.style.letterSpacing='.2em';}}}
function snapInline(root){if(!root||!root.querySelectorAll)return;for(const el of root.querySelectorAll('[style*="font-size"]')){const m=/^([\d.]+)px$/.exec(el.style.fontSize);if(m&&+m[1]>0){const v=+m[1],s=snapPx(v);if(s!==v)el.style.fontSize=s+'px';}}}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){fixSpaced(n);snapInline(n);}}).observe(document.body,{childList:true,subtree:true});
setTimeout(snapFonts,0);setTimeout(snapFonts,1200);

// ---------- 宿敌插话框挪低一点，不和“新敌人”卡片叠在一起 ----------
{const css=document.createElement('style');css.textContent=`#cn{bottom:84px!important;max-width:400px!important}
@media (max-height:500px){#cn{bottom:10px!important}}
.dlg.vn.v2.nar .txt{font-size:24px}`;document.head.appendChild(css);}

// ---------- 结算/死亡面板：宽屏两栏，不再被缩成一条 ----------
{const css=document.createElement('style');css.textContent=`.panel.wide2{max-width:min(1200px,96vw)!important;width:min(1200px,96vw);columns:2;column-gap:40px;column-fill:balance;}
.panel.wide2>*{break-inside:avoid;}.panel.wide2>.sub,.panel.wide2>h2,.panel.wide2>.row{column-span:all;}
.panel.wide2>p:first-of-type{margin-top:0}`;document.head.appendChild(css);}
new MutationObserver(()=>{const p=UI.querySelector('.panel:not(.wide2)');if(!p||!p.querySelector('#again')||!p.querySelector('#home'))return;p.classList.add('wide2');try{fitPanel(UI.firstElementChild);}catch(e){}}).observe(UI,{childList:true});
