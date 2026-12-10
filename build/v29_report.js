// ================= v29：设置（画质 / 帧数 / 音量）、本局战报 =================
const SET=(()=>{let s={};try{s=JSON.parse(localStorage.getItem('wlxcz_set')||'{}');}catch(_){}
  if(!s.q)s.q=(TOUCH&&TOUCH.dev)?'mid':'high';if(s.fps==null)s.fps=false;if(s.vol==null)s.vol=.8;if(s.mus==null)s.mus=.5;return s;})();
var QUAL=SET.q;
function setSave(){try{localStorage.setItem('wlxcz_set',JSON.stringify(SET));}catch(_){}const ch=QUAL!==SET.q;QUAL=SET.q;if(ch){resize();mobPX();qualDPR();}}
function qualDPR(){if(QUAL==='low'&&DPR>1){DPR=1;cv.width=Math.round(W);cv.height=Math.round(H);vignette=null;}}
addEventListener('resize',()=>qualDPR());setTimeout(qualDPR,0);
const QK={high:1,mid:.6,low:.32},QCAP={high:700,mid:420,low:220},ECAP={high:420,mid:260,low:170};
{const _p=puff;puff=function(x,y,n,col,spd,size,life){const k=QK[QUAL]||1;if(k<1){n=n*k;n=Math.floor(n)+(Math.random()<n%1?1:0);if(!n)return;}
  const P=battle&&battle.parts;if(P&&P.length>QCAP[QUAL])P.splice(0,P.length-QCAP[QUAL]);return _p(x,y,n,col,spd,size,life);};}
// 同屏敌人太多：两只同类小怪合成一只（生命相加，体型略大）
function mergeCrowd(){const b=battle;if(!b||b.won)return;const live=b.enemies.filter(e=>!e.dead&&!e.big&&!e.champ&&!(e.charmT>0)&&e!==b.elite&&e!==b.boss);
  const cap=ECAP[QUAL]||420;if(live.length<=cap)return;let need=Math.min(40,live.length-cap);const p=player;
  live.sort((a,c)=>Math.hypot(c.x-p.x,c.y-p.y)-Math.hypot(a.x-p.x,a.y-p.y));
  const used=new Set();for(const e of live){if(need<=0)break;if(used.has(e))continue;
    let o=null;for(const c of live){if(c===e||used.has(c)||c.type!==e.type)continue;if(Math.abs(c.x-e.x)<120&&Math.abs(c.y-e.y)<120){o=c;break;}}
    if(!o)continue;used.add(e);used.add(o);e.hp+=o.hp;e.maxHp+=o.maxHp;e.xp=(e.xp||0)+(o.xp||0);e.sc=Math.min(1.8,(e.sc||1)*1.12);e.r=Math.min(e.r*1.1,30);e.merged=(e.merged||1)+(o.merged||1);
    o.dead=true;o.hp=0;o._mg=1;need--;}
  b.enemies=b.enemies.filter(e=>!e._mg);}
// 帧数显示
const FPSD=document.createElement('div');FPSD.id='fpsd';document.body.appendChild(FPSD);
{let n=0,t0=performance.now(),last=0;const tick=t=>{n++;if(t-t0>=500){const f=n*1000/(t-t0);FPSD.textContent=`${f.toFixed(0)} FPS · ${QUAL==='high'?'高':QUAL==='mid'?'中':'低'}画质${battle&&battle.enemies?' · 敌 '+battle.enemies.filter(e=>!e.dead).length:''}`;n=0;t0=t;window.__fps=f;}
  FPSD.style.display=SET.fps?'block':'none';requestAnimationFrame(tick);};requestAnimationFrame(tick);}
// 设置面板
function settingsHtml(){const q=SET.q,o=(k,t)=>`<button class="btn ${q===k?'':'ghost'} qb" data-q="${k}">${t}</button>`;
  return `<div class="setp"><div class="sub" style="letter-spacing:.3em">设 置</div>
  <div class="setrow"><span>画质</span>${o('high','高')}${o('mid','中')}${o('low','低')}</div>
  <div class="setnote">低画质：粒子和光晕更少，同屏敌人更早合并。手机卡顿时选「中」或「低」。</div>
  <div class="setrow"><span>帧数显示</span><button class="btn ${SET.fps?'':'ghost'}" id="sfps">${SET.fps?'开':'关'}</button></div>
  <div class="setrow"><span>音效</span><input type="range" id="svol" min="0" max="100" value="${Math.round(SET.vol*100)}"></div>
  <div class="setrow"><span>音乐</span><input type="range" id="smus" min="0" max="100" value="${Math.round(SET.mus*100)}"></div>
  <div class="row" style="margin-top:12px"><button class="btn" id="sback">返回</button></div></div>`;}
function showSettings(back){const el=setUI(`<div class="panel glass" style="max-width:640px">${settingsHtml()}</div>`,'dim');
  el.querySelectorAll('.qb').forEach(b=>b.addEventListener('click',()=>{SET.q=b.dataset.q;setSave();showSettings(back);}));
  el.querySelector('#sfps').addEventListener('click',()=>{SET.fps=!SET.fps;setSave();showSettings(back);});
  el.querySelector('#svol').addEventListener('input',e=>{SET.vol=+e.target.value/100;setSave();if(window.musicVol)musicVol();});
  el.querySelector('#smus').addEventListener('input',e=>{SET.mus=+e.target.value/100;setSave();if(window.musicVol)musicVol();});
  el.querySelector('#sback').addEventListener('click',back);uiKey=e=>{if(e.code==='Escape')back();};}
{const _sp=showPause;showPause=function(){_sp();const row=UI.querySelector('#res')&&UI.querySelector('#res').parentNode;if(row&&!row.querySelector('#set')){
  const b=document.createElement('button');b.className='btn ghost';b.id='set';b.textContent='设置';b.addEventListener('click',()=>showSettings(()=>{showPause();}));row.insertBefore(b,row.querySelector('#quit'));}};}
{const _st=showTitle;showTitle=function(...a){const r=_st.apply(this,a);const row=UI.querySelector('.row');if(row&&!row.querySelector('#set')){
  const b=document.createElement('button');b.className='btn ghost';b.id='set';b.textContent='设置';b.addEventListener('click',()=>showSettings(showTitle));row.appendChild(b);}return r;};}

// ---- 本局战报 ----
function rep(){if(!run.rep)run.rep={dmg:{},kill:{},max:null,hurt:{},slap:null};return run.rep;}
let REP_SK=null;
{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){if(!e||e.dead)return _d(e,base,kx,ky,knock);const h0=e.hp;const r=_d(e,base,kx,ky,knock);
  const d=Math.max(0,h0-Math.max(0,e.hp));if(d>0&&run){const R0=rep(),k=CUR_SK||'other';R0.dmg[k]=(R0.dmg[k]||0)+d;
    if(!R0.max||d>R0.max.v)R0.max={v:Math.round(d),sk:k,f:gF(),on:e.big?(e.cfg&&e.cfg.n||'强敌'):'小怪'};}
  return r;};}
{const _r=rawDmg;rawDmg=function(e,d,col){if(!e||e.dead||e.charmT>0)return _r(e,d,col);const h0=e.hp;const r=_r(e,d,col);const v=Math.max(0,h0-Math.max(0,e.hp));
  if(v>0&&run){const R0=rep(),k=col==='#7fe8c4'?'puppet':(CUR_SK||'status');R0.dmg[k]=(R0.dmg[k]||0)+v;}return r;};}
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&!e.dead;const r=_k(e,noDrop);if(was&&e.dead&&!noDrop&&run){const R0=rep(),k=CUR_SK||'other';R0.kill[k]=(R0.kill[k]||0)+1;}return r;};}
{const _h=hurt;hurt=function(d){const h0=run.hp;const r=_h(d);const v=h0-run.hp;if(v>0&&battle){const R0=rep(),b=battle;
  const key=`第 ${b.floor} 层 · ${b.kind==='boss'?'首领战':b.kind==='elite'?'精英擂台':(sceneOf(b.floor)||{}).n||'擂台战'}`;R0.hurt[key]=(R0.hurt[key]||0)+v;}return r;};}
{const _s=slapWin;slapWin=function(){const b=battle;if(b&&b.slap&&b.kind!=='boss'&&run){const x=b.slap;const R0=rep();R0.slap={who:x[1],a:x[2],b:x[3],f:gF()};}return _s();};}
const REP_NAME={ally:'宿敌帮手',other:'其他（遗物 / 冲刺 / 爆炸）',status:'状态伤害（流血 / 中毒 / 灼烧）',puppet:'倒戈的小兵'};
function repName(k){return SK[k]?SK[k].n:REP_NAME[k]||k;}
function repIc(k){return SK[k]?SK[k].ic:k==='ally'?'敌':k==='puppet'?'兵':k==='status'?'毒':'杂';}
function reportHtml(full){const R0=rep(),tot=Object.values(R0.dmg).reduce((a,b)=>a+b,0)||1;
  const rows=Object.entries(R0.dmg).sort((a,b)=>b[1]-a[1]).slice(0,full?10:6);
  const fmt=v=>v>=10000?(v/10000).toFixed(1)+' 万':Math.round(v);
  const hurt=Object.entries(R0.hurt).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<div class="rep"><div class="rep-h">本 局 战 报</div>
  ${rows.length?rows.map(([k,v])=>`<div class="rep-r"><span class="rep-ic">${repIc(k)}</span><span class="rep-n">${esc(repName(k))}</span><span class="rep-bar"><i style="width:${(v/rows[0][1]*100).toFixed(1)}%"></i></span><span class="rep-v">${fmt(v)} · ${(v/tot*100).toFixed(0)}%</span><span class="rep-k">斩 ${R0.kill[k]||0}</span></div>`).join(''):'<div class="rep-e">还没出手。</div>'}
  <div class="rep-g">
   <div><small>最高一击</small><b>${R0.max?fmt(R0.max.v):'—'}</b><em>${R0.max?esc(repName(R0.max.sk))+' · 第 '+R0.max.f+' 层 · 打在'+esc(R0.max.on)+'身上':''}</em></div>
   <div><small>挨打最多</small>${hurt.length?hurt.map(([k,v])=>`<em>${esc(k)}：-${Math.round(v)}</em>`).join(''):'<em>一滴血没掉</em>'}</div>
   <div><small>本局最打脸</small>${R0.slap?`<em>第 ${R0.slap.f} 层 · ${esc(R0.slap.who)}</em><em>赛前：“${esc(R0.slap.a)}”</em><em>赛后：“${esc(R0.slap.b)}”</em>`:'<em>还没人敢开口。</em>'}</div>
  </div></div>`;}
{const _r0=runStats0;runStats0=function(){return _r0()+reportHtml(true);};}
{const _bh=bagHtml;bagHtml=function(){return _bh()+reportHtml(false);};}
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.rep={dmg:{},kill:{},max:null,hurt:{},slap:null};return r;};}
{let mt=0;const _ub=updateBattle;updateBattle=function(dt){_ub(dt);mt+=dt;if(mt>.5){mt=0;try{mergeCrowd();}catch(_){}}};}
