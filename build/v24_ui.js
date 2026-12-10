// ================= v24：去掉收拾行囊 + 30 处界面与动作优化 =================
// 开局只选前世残卷，不再有“收拾行囊”
showBoon=function(){if(run&&!run.scrollDone){run.scrollDone=1;return showScroll(()=>showMap());}return showMap();};

// ---- 界面：面板自适应、数字和状态词高亮、重数进度点、数字滚动 ----
const KW_COL={'流血':'#ff5a5a','中毒':'#8aff4a','毒':'#8aff4a','灼烧':'#ffa040','火':'#ffa040','寒气':'#9ae8ff','冰冻':'#9ae8ff','冻住':'#9ae8ff','眩晕':'#ffe060','定身':'#ffe060','点穴':'#ffe060','破甲':'#ff80c0','迷乱':'#c8a0ff','恐惧':'#a0a0ff','操控':'#7fe8c4','傀儡':'#7fe8c4','暴击':'#ff9a2a','连锁':'#ff60d0'};
const KW_RE=new RegExp('(流血|中毒|灼烧|寒气|冰冻|冻住|眩晕|定身|点穴|破甲|迷乱|恐惧|操控|傀儡|暴击|连锁)','g');
const NUM_RE=/([+\-－]?\d+(?:\.\d+)?\s?(?:%|重|秒|层|件|发|晶石|生命)?)/g;
function hiText(s){return s.split(/(<[^>]+>)/).map(p=>p.startsWith('<')?p:p.replace(NUM_RE,m=>/\d/.test(m)?`<b class="hn">${m}</b>`:m).replace(KW_RE,m=>`<b class="hk" style="color:${KW_COL[m]}">${m}</b>`)).join('');}
function polishUI(el){if(!el)return;
  el.querySelectorAll('.card .desc,.shopitem .ds,.irow .id').forEach(d=>{if(d.dataset.hi)return;d.dataset.hi=1;d.innerHTML=hiText(d.innerHTML);});
  el.querySelectorAll('.card .tag').forEach(t=>{const m=t.textContent.match(/(\d)重\s*→\s*(\d)重/);if(!m||t.dataset.pp)return;t.dataset.pp=1;const a=+m[1],b2=+m[2],mx=Math.max(5,b2);
    const d=document.createElement('div');d.className='pips';d.innerHTML=Array.from({length:mx},(_,i)=>`<i class="${i<a?'on':i<b2?'nx':''}"></i>`).join('');t.after(d);});
  el.querySelectorAll('.panel p b').forEach(b=>{const v=+b.textContent;if(!(v>0)||b.dataset.cu)return;b.dataset.cu=1;const t0=performance.now();
    const st=()=>{const k=Math.min(1,(performance.now()-t0)/600);b.textContent=Math.round(v*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st);};b.textContent='0';requestAnimationFrame(st);});
  fitPanel(el);}
function fitPanel(el){const p=el&&el.querySelector('.panel');if(!p)return;p.style.zoom='';p.style.maxHeight='none';p.style.overflow='visible';requestAnimationFrame(()=>{const h=Math.max(p.offsetHeight,p.scrollHeight),w=p.offsetWidth,k=Math.min(1,(innerHeight*.96)/h,(innerWidth*.98)/w);if(k<1)p.style.zoom=k.toFixed(3);});}
{const _s=setUI;setUI=function(html,cls){const el=_s(html,cls);try{polishUI(el);}catch(e){}return el;};}
addEventListener('resize',()=>{try{fitPanel(UI.firstElementChild);}catch(e){}});

// ---- 选卡反馈：选中的放大闪光，其余下沉淡出，0.28 秒后生效 ----
{const _bc=bindCards;bindCards=function(root,h){let done=false;
  return _bc(root,i=>{if(done)return;const cards=[...root.querySelectorAll('[data-i]')],c=cards.find(x=>+x.dataset.i===i);
    if(!c||c.classList.contains('dis')){return h(i);}
    done=true;root.classList.add('picking');c.classList.add('picked');tone(520,1040,.12,.06,'triangle');
    setTimeout(()=>{done=false;h(i);},280);});};}

// ---- 悬停轻点音 ----
let _hovT=0;addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('.card,.btn,.node.avail,.shopitem button');if(!t||t===window._lastHov)return;window._lastHov=t;
  const n=performance.now();if(n-_hovT<60)return;_hovT=n;tone(880,1200,.04,.025,'square');});

// ---- 奇遇插图：右侧画奇遇图标和星云光晕 ----
{const _pi=paintIllus;paintIllus=function(cv,id){_pi(cv,id);try{const ev=EVENTS.find(e=>e.id===id);if(!ev||!cv)return;const g=cv.getContext('2d'),W0=cv.width,H0=cv.height;
  const gr=g.createRadialGradient(W0*.82,H0*.45,4,W0*.82,H0*.45,H0*.8);gr.addColorStop(0,'rgba(180,124,255,.55)');gr.addColorStop(.5,'rgba(120,60,200,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.fillRect(0,0,W0,H0);g.font=`${Math.round(H0*.42)}px WLPix,monospace`;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='rgba(20,8,40,.9)';g.fillText(ev.ic,W0*.82+2,H0*.45+2);g.fillStyle='#e8d8ff';g.fillText(ev.ic,W0*.82,H0*.45);
  g.strokeStyle='rgba(232,216,255,.5)';g.lineWidth=1;g.strokeRect(W0*.82-H0*.3,H0*.45-H0*.3,H0*.6,H0*.6);}catch(e){}};}

// ---- 地图：当前位置挂主角头像（CSS），可走连线流动（CSS） ----

// ---- 战斗：受伤红闪、慢动作、升级光柱、冲刺就绪光圈、跑动扬尘、晶石 +n、心跳声 ----
{const _h=hurt;hurt=function(d){const b=battle,h0=run.hp;_h(d);if(b&&run.hp<h0){b.hurtFx=b.time;}};}
{const _k=killEnemy;killEnemy=function(e,noDrop){const b=battle,big=e&&!e.dead&&!noDrop&&(e===b.elite||e.champ||e===b.boss);_k(e,noDrop);if(big&&b){b.slowT=.7;b.whiteFx=b.time;}};}
{const _ub=updateBattle;updateBattle=function(dt){const b=battle;if(b&&b.slowT>0){b.slowT-=dt;dt*=.3;}
  const p=player,lv0=run.level,dc0=p.dashCd;_ub(dt);if(!battle||battle!==b)return;
  if(run.level>lv0)b.pillarT=b.time;
  if(dc0>0&&p.dashCd<=0&&!b.won)b.dashRdy=b.time;
  const sp=Math.hypot(p.vx||0,p.vy||0);if(sp>60&&!b.won){b.dustA=(b.dustA||0)+dt;if(b.dustA>.09){b.dustA=0;b.parts.push({x:p.x+rand(-6,6),y:p.y+rand(2,8),vx:-p.vx*.15+rand(-15,15),vy:-rand(10,30),life:.4,max:.4,size:rand(2,3.5),col:'#6a5a78'});}}
  const cr=run.crystals+b.crystals;if(b.crPrev!=null&&cr>b.crPrev){(b.crPop=b.crPop||[]).push({v:cr-b.crPrev,t:b.time});if(b.crPop.length>4)b.crPop.shift();}b.crPrev=cr;
  if(run.hp<S.maxHp*.3&&!b.won){b.hbA=(b.hbA||0)+dt;if(b.hbA>.95){b.hbA=0;tone(70,45,.16,.09,'sine');setTimeout(()=>tone(65,40,.12,.06,'sine'),170);}}};}
{const _dh=drawHUD;drawHUD=function(){_dh();try{drawHUD24();}catch(e){}};}
const AFX_COL={tie:'#c8c0e0',regen:'#60ff90',kuang:'#ff5a4a',zhao:'#b070ff',ji:'#7ff8ff',fen:'#ffb040'};
function scr(wx,wy){const q=w2l(wx,wy);return {x:q.x*PX,y:q.y*PX};}
function drawHUD24(){const b=battle,p=player;if(!b||state!=='battle')return;const F=hudF(),Z=F/24;SC.setTransform(DPR,0,0,DPR,0,0);
  // 受伤红闪
  if(b.hurtFx!=null&&b.time-b.hurtFx<.35){const k=1-(b.time-b.hurtFx)/.35,g=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);
    g.addColorStop(0,'rgba(255,30,40,0)');g.addColorStop(1,`rgba(255,30,40,${.45*k})`);SC.fillStyle=g;SC.fillRect(0,0,W,H);}
  // 击杀大怪白闪
  if(b.whiteFx!=null&&b.time-b.whiteFx<.25){SC.fillStyle=`rgba(255,255,255,${.35*(1-(b.time-b.whiteFx)/.25)})`;SC.fillRect(0,0,W,H);}
  const ps=scr(p.x,p.y);
  // 升级光柱
  if(b.pillarT!=null&&b.time-b.pillarT<.9){const k=1-(b.time-b.pillarT)/.9,w=60*Z*(0.6+k*.6),g=SC.createLinearGradient(ps.x-w/2,0,ps.x+w/2,0);
    g.addColorStop(0,'rgba(255,210,60,0)');g.addColorStop(.5,`rgba(255,236,150,${.55*k})`);g.addColorStop(1,'rgba(255,210,60,0)');SC.fillStyle=g;SC.fillRect(ps.x-w/2,0,w,ps.y);
    SC.globalAlpha=k;txt('突 破',ps.x,ps.y-90*Z-(1-k)*30*Z,Math.round(F*1.5/12)*12,'#ffe08a','center');SC.globalAlpha=1;}
  // 冲刺就绪光圈
  if(b.dashRdy!=null&&b.time-b.dashRdy<.4){const k=(b.time-b.dashRdy)/.4;SC.strokeStyle=`rgba(127,248,255,${1-k})`;SC.lineWidth=3*Z;SC.beginPath();SC.ellipse(ps.x,ps.y+4*Z,(20+k*40)*Z,(8+k*16)*Z,0,0,7);SC.stroke();}
  // 屏幕外的大怪：边缘箭头
  for(const e of [b.elite,b.champ,b.boss])if(e&&!e.dead)edgeArrow(e.x,e.y,e===b.boss?'首领':e.champ?'异种':'精英','#ff5a5a');
  // 精英词缀：头顶彩色标签
  for(const e of b.enemies){if(e.dead||!e.afx)continue;const q=scr(e.x,e.y-e.r*(e.sc||1)*2.2-30);let w=0;const fs=Math.round(F*.75);SC.font=`${fs}px ${FP}`;
    const items=e.afx.map(k=>{const t=AFX[k].n,tw=SC.measureText(t).width+12*Z;w+=tw+6*Z;return [k,t,tw];});let x=q.x-w/2;
    for(const [k,t,tw] of items){SC.fillStyle='rgba(5,4,10,.8)';SC.fillRect(x,q.y-fs,tw,fs*1.35);SC.strokeStyle=AFX_COL[k];SC.lineWidth=2;SC.strokeRect(x+1,q.y-fs+1,tw-2,fs*1.35-2);
      txt(t,x+tw/2,q.y+fs*.18,fs,AFX_COL[k],'center');x+=tw+6*Z;}}
  // 大虫潮进度
  const T=b.tide;if(T&&!T.done){const el=b.time-T.t0,k=Math.min(1,T.dead/(T.n*.85)),w=Math.min(300*Z,W*.26),y=170*Z,x=24*Z;
    txt(`大虫潮 · 剩 ${Math.max(0,Math.ceil(16-el))} 秒`,x,y-8*Z,F,'#ffe08a','left');hudBar(x,y,w,12*Z,k,'#ffe08a','#c87a20');txt(`清场 ${Math.min(T.dead,Math.ceil(T.n*.85))} / ${Math.ceil(T.n*.85)}`,x,y+12*Z+F*1.05,F,'#d8d4e8','left');}
  // 首领：潮汐倒计时、血条阶段线
  for(const z of b.bz||[])if(z.k==='tide'&&!z.done){const n=Math.ceil(z.warn-z.t);txt(`${n}`,ps.x,ps.y-110*Z,Math.round(F*2/12)*12,'#ff80e0','center');}
  const bo=b.boss;if(bo&&!bo.dead){const w=Math.min(760*Z,W*.5),bx2=W/2-w/2;const ss=Math.round(56*Z),skR=16*Z+Object.keys(run.skills).length*(ss+12*Z);let by=H-34*Z;if(bx2<skR+20*Z)by=H-ss-30*Z-40*Z;
    SC.fillStyle='#ffe08a';for(const f of [.5,.3]){SC.fillRect(Math.round(bx2+w*f)-1,Math.round(by-4*Z),3,Math.round(26*Z));}}
  // 晶石 +n
  if(b.crPop)for(const c of b.crPop){const a=b.time-c.t;if(a>1.1)continue;SC.globalAlpha=1-a/1.1;txt(`+${c.v}`,W-16*Z,22*Z+F*2.1+a*20*Z+F*(Math.ceil(Math.max(4,run.relics.length)/6))*2.2,F,'#c9a2ff','right');SC.globalAlpha=1;}}
