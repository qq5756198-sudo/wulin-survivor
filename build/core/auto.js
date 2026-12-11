// ================= 机械合并的小函数（core/postmerge.py）=================
// 这些函数原来各有 1–4 层“先调里层再做自己的事”的包裹层；底稿改名 名字Base 留在原处，下面按原顺序依次执行。
// 底稿改名 addNumBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function addNum(x,y,v,crit){
  addNumBase(x,y,v,crit);
  addNum_v47immerse(x,y,v,crit);
}
// v47_immerse.js
function addNum_v47immerse(x,y,v,crit){const b=battle;if(b&&b._tier&&typeof v==='number'){const n=b.nums[b.nums.length-1];if(n)n.tier=b._tier;b._tier=0;}return;}
// 底稿改名 b3DrawBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function b3Draw(){
  b3DrawBase();
  b3Draw_v46boss7();
  b3Draw_v46boss7b();
}
// v46_boss7.js
function b3Draw_v46boss7(){const b=battle,p=player,t=b.time,e=b.boss;ctx.save();
  const W=b.sweep7;if(W&&W.e&&!W.e.dead){for(const o of W.two?[0,Math.PI]:[0]){const g=W.a+o;ctx.globalAlpha=.55+.2*Math.sin(t*20);ctx.strokeStyle=W.col||'#ffb060';ctx.lineWidth=90;ctx.beginPath();
      ctx.moveTo(W.e.x+Math.cos(g)*150,W.e.y+Math.sin(g)*150);ctx.lineTo(W.e.x+Math.cos(g)*1600,W.e.y+Math.sin(g)*1600);ctx.stroke();}
    ctx.globalAlpha=.5;ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.setLineDash([12,10]);ctx.beginPath();ctx.arc(W.e.x,W.e.y,150,0,7);ctx.stroke();ctx.setLineDash([]);}
  const C=b.cage7;if(C){ctx.globalAlpha=.85;ctx.strokeStyle='#c0f0ff';ctx.lineWidth=8;ctx.beginPath();ctx.rect(C.x-C.R,C.y-C.R*.8,C.R*2,C.R*1.6);ctx.stroke();ctx.globalAlpha=.06;ctx.fillStyle='#c0f0ff';ctx.fill();}
  if(e&&!e.dead&&(e.inv7>0||e.rev7>0)){ctx.globalAlpha=.35+.2*Math.sin(t*10);ctx.strokeStyle=e.rev7>0?'#ff4060':'#ffffff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.8,0,7);ctx.stroke();
    ctx.globalAlpha=1;ctx.font=`32px ${FP}`;ctx.textAlign='center';ctx.fillStyle=e.rev7>0?'#ff8090':'#ffffff';ctx.fillText(e.rev7>0?`别打！${e.rev7.toFixed(1)}`:'刀枪不入',e.x,e.y-e.r*2.6);}
  if(b.ban7>0){ctx.globalAlpha=1;ctx.font=`30px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe070';ctx.fillText(`禁令 · 不能冲刺 ${b.ban7.toFixed(1)}`,p.x,p.y-95);}
  if(b.dark7){const D7=b.dark7,k=Math.min(1,D7.t/.6,(D7.dur-D7.t)/.6);ctx.globalAlpha=.9*k;ctx.strokeStyle='#05030a';ctx.lineWidth=3000;ctx.beginPath();ctx.arc(p.x,p.y,D7.R+1500,0,7);ctx.stroke();}
  ctx.restore();}
// v46_boss7.js
function b3Draw_v46boss7b(){const b=battle,t=b.time;ctx.save();for(const e of b.enemies){if(e.dead)continue;
    if(e.subOn){ctx.globalAlpha=.55+.25*Math.sin(t*8);ctx.strokeStyle='#ffe080';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.9,0,7);ctx.stroke();
      ctx.globalAlpha=1;ctx.font=`30px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe080';ctx.fillText(`替身阵 ${Math.max(0,e.subOn.dur-e.subOn.t).toFixed(0)}`,e.x,e.y-e.r*2.7);}
    if(e.sub7){ctx.globalAlpha=.9;ctx.font=`26px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#fff0b0';ctx.fillText('替身',e.x,e.y-e.r*2.2);}}ctx.restore();}
// 底稿改名 boss3StartBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function boss3Start(){
  boss3StartBase();
  boss3Start_v46boss7();
}
// v46_boss7.js
function boss3Start_v46boss7(){try{battle.t6s=battle.time;}catch(_){}return;}
// 底稿改名 cqPickBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function cqPick(after){
  cqPickBase(after);
  cqPick_v47immerse(after);
}
// v47_immerse.js
function cqPick_v47immerse(after){try{const pn=UI.querySelector('.panel');if(pn&&!pn.querySelector('.xn7'))pn.insertAdjacentHTML('beforeend',xnHtml('这 一 世 的 江 湖 悬 念'));}catch(_){}return;}
// 底稿改名 dmSyncBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function dmSync(){
  dmSyncBase();
  dmSync_v26();
  dmSync_v42extra();
}
// v26_content.js
function dmSync_v26(){if(A2()){DM.start=DM2.start[Math.min(2,run.rank2||0)];}}
// v42_extra.js
function dmSync_v42extra(){if(A3())DM.start=DM3.start[Math.min(2,run.rank2||0)];}
// 底稿改名 drawHUDBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawHUD(){
  drawHUDBase();
  drawHUD_v24ui();
  drawHUD_v47immerse();
}
// v24_ui.js
function drawHUD_v24ui(){try{drawHUD24();}catch(e){}}
// v47_immerse.js
function drawHUD_v47immerse(){try{drawHype();}catch(_){}}
// 底稿改名 drawHUD12Base 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawHUD12(){
  drawHUD12Base();
  drawHUD12_v29shrine();
  drawHUD12_v38talents();
}
// v29_shrine.js
function drawHUD12_v29shrine(){try{drawShrHud();}catch(_){}}
// v38_talents.js
function drawHUD12_v38talents(){try{tHud();}catch(err){console.error(err);}}
// 底稿改名 drawNotes2Base 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawNotes2(F,Z){
  drawNotes2Base(F,Z);
  drawNotes2_v52motion(F,Z);
  drawNotes2_v53pace(F,Z);
}
// v52_motion.js
function drawNotes2_v52motion(F,Z){try{drawCutin(F,Z);}catch(e){}return;}
// v53_pace.js
function drawNotes2_v53pace(F,Z){try{paceMon(F,Z);}catch(e){}return;}
// 底稿改名 drawV12GlowBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawV12Glow(){
  drawV12GlowBase();
  drawV12Glow_v29shrine();
}
// v29_shrine.js
function drawV12Glow_v29shrine(){try{drawShrGlow();}catch(_){}}
// 底稿改名 drawV12LoBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawV12Lo(){
  drawV12LoBase();
  drawV12Lo_v29shrine();
  drawV12Lo_v30rival();
}
// v29_shrine.js
function drawV12Lo_v29shrine(){try{drawShrLo();}catch(_){}}
// v30_rival.js
function drawV12Lo_v30rival(){try{rvAllyDraw();}catch(_){}}
// 底稿改名 fitPanelBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function fitPanel(el){
  fitPanelBase(el);
  fitPanel_v27mobile(el);
}
// v27_mobile.js
function fitPanel_v27mobile(el){if(!(TOUCH.dev||mobSmall()))return;const p=el&&el.querySelector&&el.querySelector('.panel');if(!p)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const z=parseFloat(p.style.zoom||'1');
    if(z<.9){p.style.zoom='.9';el.classList.add('scrolly');}}));}
// 底稿改名 fuseGainBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function fuseGain(o){
  fuseGainBase(o);
  fuseGain_v31codex(o);
}
// v31_codex.js
function fuseGain_v31codex(o){if(o.t==='fuse')qInc('fuse');else qInc('dual');qCheck();return;}
// 底稿改名 openChestBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function openChest(){
  openChestBase();
  openChest_v47immerse();
}
// v47_immerse.js
function openChest_v47immerse(){try{const lv=Math.min(4,run._chestTop||1),col=['#ffffff','#ffffff','#5fb8ff','#c080ff','#ffd23c'][lv],nm=['','白','蓝','紫','金'][lv];
  const pn=UI.querySelector('.panel');if(pn){pn.style.transition='none';pn.style.opacity='0';pn.style.transform='scale(.9)';}
  const d=document.createElement('div');d.id='chestlight7';d.innerHTML=`<i style="background:radial-gradient(circle,${col} 0,${col}88 35%,transparent 70%)"></i>`;document.body.appendChild(d);
  const hold=lv>=4?1300:700;if(lv>=4){shake(14);vib([30,30,80]);dm(['【全场】金光！！','【全场】这是什么宝物？？','【赌坊】这箱子我出一万','【禾星】给我看看！给我看看！'],4);}
  if(battle)try{msg(`${nm}光`,1,lv>=4);}catch(_){}
  setTimeout(()=>{d.remove();if(pn){pn.style.transition='opacity .25s, transform .25s';pn.style.opacity='1';pn.style.transform='';}},hold);}catch(err){console.error(err);}return;}
// 底稿改名 rvKneelBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function rvKneel(after){
  rvKneelBase(after);
  rvKneel_v58story(after);
}
// v58_story.js
function rvKneel_v58story(after){try{const t=V58KN[routeK()][run.act||1];const p=UI.querySelector('.panel h2+p');if(t&&p)p.insertAdjacentHTML('afterend',`<p class="sub" style="color:#ffd9a0">${esc(t)}</p>`);}catch(_){}return;}
// 底稿改名 showEvent2Base 留在原处；下面按原来由内到外的顺序依次执行每一层。
function showEvent2(){
  showEvent2Base();
  showEvent2_v31codex();
}
// v31_codex.js
function showEvent2_v31codex(){try{const h=UI.querySelector('h2');const e=EV2.find(x=>h&&x.t===h.textContent);if(e){CDX.seen.ev[e.id]=1;cdxSave();}}catch(_){}return;}
// 底稿改名 showLifeBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function showLife(back){
  showLifeBase(back);
  showLife_v50art2();
}
// v50_art2.js
function showLife_v50art2(){try{deepLayer();}catch(e){}return;}
// 底稿改名 showMetaBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function showMeta(){
  showMetaBase();
  showMeta_v50art2();
}
// v50_art2.js
function showMeta_v50art2(){try{deepLayer();}catch(e){}return;}
// 底稿改名 showPauseBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function showPause(){
  showPauseBase();
  showPause_v29report();
  showPause_v68hud();
}
// v29_report.js
function showPause_v29report(){const row=UI.querySelector('#res')&&UI.querySelector('#res').parentNode;if(row&&!row.querySelector('#set')){
  const b=document.createElement('button');b.className='btn ghost';b.id='set';b.textContent='设置';b.addEventListener('click',()=>showSettings(()=>{showPause();}));row.insertBefore(b,row.querySelector('#quit'));}}
// 底稿改名 showSettingsBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function showSettings(back){
  showSettingsBase(back);
  showSettings_v53pace(back);
}
// v53_pace.js
function showSettings_v53pace(back){try{const fk=UI.querySelector('#sfxk');if(fk)fk.addEventListener('click',()=>{const o=['lo','mid','hi'];SET.fxk=o[(o.indexOf(SET.fxk||'lo')+1)%3];try{setSave();}catch(_){}showSettings(back);});const bt=UI.querySelector('#spmon');if(bt)bt.addEventListener('click',()=>{SET.paceMon=!SET.paceMon;try{setSave();}catch(_){}showSettings(back);});}catch(e){}return;}
// 底稿改名 spawnBossBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function spawnBoss(){
  spawnBossBase();
  spawnBoss_v35foes();
}
// v35_foes.js
function spawnBoss_v35foes(){const b=battle,e0=b.boss;if(!e0)return;const k=bPick(1),D=BX[k];
  if(!D){e0.hp*=1.5;e0.maxHp*=1.5;e0.title='虫巢母舰 · 舰魂';xGive(e0,'x_hive');e0.ultAt=[.35];e0.ultT=26;b.bxOrig=1;dm(['【噬星】舰魂出舰！','【四阶】护航舰都跑了，三阶还留着？','【赌坊】舰魂赔率 1 赔 1.05'],3);return;}
  const hp=e0.maxHp*1.7;e0.dead=true;b.enemies=b.enemies.filter(x=>x!==e0);bxSpawn(D,hp,e0.x,e0.y);}
// 底稿改名 spawnChampBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function spawnChamp(){
  spawnChampBase();
  spawnChamp_v23();
  spawnChamp_v26();
  spawnChamp_v42act3();
  spawnChamp_v48rivals();
}
// v23_content.js
function spawnChamp_v23(){const e=battle.champ;if(e&&!e.afx&&battle.floor>=6&&Math.random()<.6)giveAfx(e,1);}
// v26_content.js
function spawnChamp_v26(){const e=battle&&battle.champ;if(A2()&&e&&!e._a2){e._a2=1;e.hp*=1.4;e.maxHp*=1.4;e.adm*=1.15;}}
// v42_act3.js
function spawnChamp_v42act3(){const e=battle&&battle.champ;if(A3()&&e&&!e._a3){e._a3=1;e.hp*=1.15;e.maxHp*=1.15;e.adm*=1.1;e.c3=e.cfg.c3;
  if(e.c3==='womb')c3Tent(e,4);if(e.c3==='guard'){e.sh3=e.maxHp*.3;e.sh3M=e.sh3;}}}
// v48_rivals.js
function spawnChamp_v48rivals(){const b=battle;if(b&&b.champ&&!b.champ._v48n){b.champ._v48n=1;setTimeout(()=>{if(battle===b)note('打死异种：掉宝箱，还能提前过关','#ffd23c');},1200);}return;}
// 底稿改名 start7Base 留在原处；下面按原来由内到外的顺序依次执行每一层。
function start7(){
  start7Base();
  start7_v53pace();
}
// v53_pace.js
function start7_v53pace(){try{if(battle){battle.no7pace=1;if(battle.boss)battle.boss._paced=1;}}catch(_){}return;}
// 底稿改名 tAfterHitBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function tAfterHit(e,lost){
  tAfterHitBase(e,lost);
  tAfterHit_v39talents(e,lost);
  try{v68AfterHit(e,lost);}catch(err){wlErr(err,'v68ah');}
}
// v39_talents.js
function tAfterHit_v39talents(e,lost){if(lost<=0)return;const b=battle;e._n3=b.time;
  if(e.n41)e.n41.h++;if(b.tOn&&run.teq==='n8')healAmt(Math.min(lost*.01,S.maxHp*.004));if(e.n43)e.n43.h++;if(e.n45&&b.pConf>b.time)e.n45.h++;if(e.n48&&e.n48.sw)e.n48.h++;}
// 底稿改名 tApplyBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function tApply(e,ks){
  tApplyBase(e,ks);
  tApply_v39talents(e,ks);
  try{v68Init(e);}catch(err){wlErr(err,'v68init');}
}
// v39_talents.js
function tApply_v39talents(e,ks){for(const k of ks){const N=TN[k];if(N&&N.init)try{N.init(e);}catch(err){console.error(err);}}}
// 底稿改名 tEnemyUpdBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function tEnemyUpd(e,dt){
  tEnemyUpdBase(e,dt);
  tEnemyUpd_v39talents(e,dt);
}
// v39_talents.js
function tEnemyUpd_v39talents(e,dt){const b=battle,p=player;const X={b,p,D:(e.adm||e.dmg||16)*1.25,dPl:Math.hypot(p.x-e.x,p.y-e.y)};
  for(const k of e.tal){const N=TN[k];if(N&&N.en&&tHas(e,k))N.en(e,X);}}
// 底稿改名 tPersistOnBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function tPersistOn(q){
  tPersistOnBase(q);
  tPersistOn_v39talents(q);
}
// v39_talents.js
function tPersistOn_v39talents(q){const N=TN[q];if(N&&N.on)N.on();}
// 底稿改名 tUpdAllBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function tUpdAll(dt){
  tUpdAllBase(dt);
  tUpdAll_v39talents(dt);
  try{v68Frame2(dt);}catch(err){wlErr(err,'v68f');}
}
// v39_talents.js
function tUpdAll_v39talents(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;
  for(const e of b.enemies){if(e.dead)continue;if(e.rift&&(e._rs=(e._rs||0)-dt)<=0){e._rs=1.5;const m=spawnEnemy('swarm',e.x+rand(-20,20),e.y+rand(-20,20));if(m)m.born=b.time;}}
  for(const z of b.tz||[]){if(!z.land)continue;const inZ=tnInZ(z)&&!(p.dashT>0);
    if(z.kind==='siphon'&&!z._sd){z._sd=1;if(inZ&&z.own&&!z.own.dead){z.own.hp=Math.min(z.own.maxHp,z.own.hp+z.own.maxHp*.03);puff(z.own.x,z.own.y,14,'#5ad070',160,3,.5);}}
    if(z.kind==='flash'&&!z._sd){z._sd=1;if(inZ){const t=tCtl(2);if(t>0)p._slowT=t;}}
    if(z.kind==='met'&&!z._sd){z._sd=1;if(inZ&&z.own&&z.own.n40&&z.own.n40.id===z.bid)z.own.n40.hit=1;}
    if(z.kind==='well'&&inZ&&!(b.tOn&&['mian','b13'].includes(run.teq))){const d=Math.hypot(z.x-p.x,z.y-p.y);if(d>8){p.x+=(z.x-p.x)/d*70*dt;p.y+=(z.y-p.y)/d*70*dt;}}
    if((z.kind==='pwell'||z.kind==='prift'))for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-z.x,o.y-z.y)<z.r*1.6){o.x=lerp(o.x,z.x,dt*2);o.y=lerp(o.y,z.y,dt*2);}}
  if(p._slowT>0){p._slowT-=dt;if(!(p.dashT>0)){p.x-=(p.vx||0)*dt*.4;p.y-=(p.vy||0)*dt*.4;}}
  if(b.pConf>b.time&&!(p.dashT>0)){p.x-=2*(p.vx||0)*dt;p.y-=2*(p.vy||0)*dt;}
  if(b.pTwin>b.time&&(b._tw=(b._tw||0)-dt)<=0){b._tw=.6;const t=tnNear(1,420)[0];if(t)tAoE(t.x,t.y,65,tPD()*1.1,'#4aa0ff');}
  if(b.echoQ&&b.echoQ.length){const due=b.echoQ.filter(q=>b.time>=q.t);if(due.length){b.echoQ=b.echoQ.filter(q=>b.time<q.t);for(const q of due){const o={...q};delete o.t;b.ebul.push(o);}}}
  if(b.cage){const c=b.cage;c.t+=dt;if(c.t>=c.warn+c.dur)b.cage=null;else if(c.t>=c.warn&&!(p.dashT>0)){const d=Math.hypot(p.x-c.x,p.y-c.y);if(d>c.r-14){p.x=c.x+(p.x-c.x)/d*(c.r-14);p.y=c.y+(p.y-c.y)/d*(c.r-14);}}}
  if(b.pcage){const c=b.pcage;c.t+=dt;if(c.t>=c.dur)b.pcage=null;else{for(const o of b.enemies){if(o.dead||o.big)continue;const d=Math.hypot(o.x-c.x,o.y-c.y);if(d<c.r+160&&d>c.r-10){o.x=c.x+(o.x-c.x)/d*(c.r-10);o.y=c.y+(o.y-c.y)/d*(c.r-10);}}
    if((c.k=(c.k||0)-dt)<=0){c.k=.5;const ins=b.enemies.filter(o=>!o.dead&&Math.hypot(o.x-c.x,o.y-c.y)<c.r);for(const o of ins)tnHit(o,.25+.02*Math.min(20,ins.length),'#5ad070');}}}
  if(b.boomQ&&b.boomQ.length){const q=b.boomQ.splice(0,6);for(const o of q)tAoE(o.x,o.y,80,tPD()*.8,'#ff9a3c');}}
// 底稿改名 v57SealBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function v57Seal(e,lv){
  v57SealBase(e,lv);
  v57Seal_v59wugong(e,lv);
}
// v59_wugong.js
function v57Seal_v59wugong(e,lv){try{if(L5('yiyang')){const b=battle;let c=0;for(const o of b.enemies){if(o.dead||o===e||o.charmT>0)continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d>460||c>=12)continue;c++;
      stun(o,1.4);const a=Math.atan2(o.y-e.y,o.x-e.x);v57Do('yiyang',5,()=>b.atks.push(A_beam({x0:e.x,y0:e.y-10,ang:a,len:d,w:5,dmg:18,col:'#ffe890',core:'#fffbe0',life:.25})));}
    if(c)addNum(e.x,e.y-50,'一指乾坤',true);}}catch(err){console.error(err);}return;}
