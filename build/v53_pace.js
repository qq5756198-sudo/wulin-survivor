// ================= v53：节奏导演（按幕内进度的松紧目标带，自动贴住击杀耗时和场上压力；首领/精英按实测输出定血量） =================
// 阶段：起势 → 施压 → 收紧 → 觉醒爆发 → 决战。ratio＝玩家战力÷怪物压迫的目标，ttk＝普通怪击杀耗时目标（秒），alive＝场上普通怪目标数
const PACE=[{u:0,n:'起势',ratio:1.25,ttk:1.30,alive:20},{u:.2,n:'施压',ratio:1.05,ttk:1.00,alive:26},{u:.38,n:'收紧',ratio:.92,ttk:.85,alive:32},{u:.58,n:'觉醒',ratio:1.45,ttk:.45,alive:40},{u:.8,n:'决战',ratio:1.25,ttk:.70,alive:32}];
const PACE_BOSS={n:'首领',ratio:1.10,ttk:.70,alive:18};
function paceOf(b){b=b||battle;if(!b)return PACE[0];if(b.kind==='boss')return PACE_BOSS;const loc=Math.max(1,(b.floor||1)-(run.base||0)),u=NF>1?(loc-1)/(NF-1):0;let ph=PACE[0];for(const q of PACE)if(u>=q.u-1e-6)ph=q;return ph;}
// 可调范围：保住“构筑越强越爽”，只把两头压住
const HPK_MIN=.65,HPK_MAX=1.7,RATEK_MIN=.6,RATEK_MAX=1.7;
function paceNormal(e){return e&&!e.big&&!e.champ&&!e.rvId&&!e.boss2&&e.type!=='boss'&&(!battle||(e!==battle.boss&&e!==battle.elite));}
function paceInit(b){if(b._pace)return;const ph=paceOf(b);run.hpK=run.hpK||1;b._pace={ph,ttk:[],sp:[],kl:[],acc:0,dmgN:0,dmgB:0,bigT:0,one:0,n:0,hist:[]};b.rateK=b.rateK||1;b.dmgK=Math.max(.75,Math.min(1.25,1.1/ph.ratio));}
// 新刷的普通怪：血量乘 hpK，伤害乘 dmgK
{const _sp=spawnEnemy;spawnEnemy=function(){const e=_sp.apply(this,arguments);try{const b=battle;if(e&&b&&paceNormal(e)){paceInit(b);const k=run.hpK||1;e.hp*=k;e.maxHp*=k;e.dmg*=b.dmgK||1;e._ps=b.time;b._pace.sp.push(b.time);}}catch(_){}return e;};}
// 记录输出：普通怪/大怪分开记，用来估“打大怪的实际输出”
{const _dm=dmgEnemy;dmgEnemy=function(e){const h0=e?e.hp:0;const r=_dm.apply(this,arguments);try{const b=battle;if(e&&b&&b._pace){const d=Math.max(0,Math.min(h0,h0-e.hp));if(isFinite(d)&&d>0){if(e._fh==null)e._fh=b.time;if(paceNormal(e))b._pace.dmgN+=d;else b._pace.dmgB+=d;}}}catch(_){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){try{const b=battle;if(e&&!e.dead&&b&&b._pace&&paceNormal(e)){const P=b._pace,t=e._fh==null?0:b.time-e._fh;P.ttk.push([b.time,t]);P.kl.push(b.time);P.n++;if(t<.05)P.one++;}}catch(_){}return _ke.apply(this,arguments);};}
{const _h=hurt;hurt=function(){const h0=run.hp;const r=_h.apply(this,arguments);try{const b=battle;if(b&&b._pace){const d=h0-run.hp;if(d>0)(b._pace.hurt=b._pace.hurt||[]).push([b.time,d]);}}catch(_){}return r;};}
// 刷怪量乘 rateK
// （director 里的 b.spawnT+=dt*rate 已改成乘 b.rateK）
function paceUpdate(dt){const b=battle;if(!b||b.paused||b.won||state!=='battle')return;paceInit(b);const P=b._pace,t=b.time;
  // 大怪在场时累计时间，用来算单体输出
  if(b.enemies.some(e=>!e.dead&&!paceNormal(e)&&Math.hypot(e.x-player.x,e.y-player.y)<520))P.bigT+=dt;
  P.acc+=dt;if(P.acc<2)return;P.acc=0;
  const W=10;P.ttk=P.ttk.filter(x=>t-x[0]<W);P.sp=P.sp.filter(x=>t-x<W);P.kl=P.kl.filter(x=>t-x<W);
  const alive=b.enemies.filter(e=>!e.dead&&paceNormal(e)).length,ph=P.ph;
  // 击杀耗时贴目标：中位数
  if(P.ttk.length>=6&&b.kind!=='boss'){const s=P.ttk.map(x=>x[1]).sort((a,c)=>a-c),med=s[Math.floor(s.length*.4)];const want=ph.ttk;
    let k=Math.pow(want/Math.max(.08,med),.5);k=Math.max(.92,Math.min(1.08,k));run.hpK=Math.max(HPK_MIN,Math.min(HPK_MAX,(run.hpK||1)*k));}
  // 场上压力贴目标：活着的普通怪数量
  if(t>4){const want=ph.alive*(1+.12*((run.act||1)-1));let k=Math.pow(want/Math.max(4,alive),.35);k=Math.max(.85,Math.min(1.18,k));b.rateK=Math.max(RATEK_MIN,Math.min(RATEK_MAX,(b.rateK||1)*k));}
  // 掉血速度贴目标：每 10 秒掉血占生命上限的比例（压迫感）
  P.hurt=(P.hurt||[]).filter(x=>t-x[0]<W);if(t>6){const took=P.hurt.reduce((a,x)=>a+x[1],0)/Math.max(1,S.maxHp),want=.12/(ph.ratio*ph.ratio);
    if(took>want*1.6)b.dmgK=Math.max(.62,(b.dmgK||1)*.92);else if(took<want*.5)b.dmgK=Math.min(1.35,(b.dmgK||1)*1.04);P.took=took;}
  const lam=P.sp.length/W,mu=P.kl.length/W;P.last={alive,lam,mu,rho:mu>0?lam/mu:0,med:P.ttk.length?P.ttk.map(x=>x[1]).sort((a,c)=>a-c)[P.ttk.length>>1]:null,one:P.n?P.one/P.n:0};
  // 单体输出实时估计：大怪在场超过 5 秒就按实测更新，否则按清小怪输出的三到四成兜底
  if(P.bigT>5&&P.dmgB>0){const d=P.dmgB/P.bigT;run.bigDps=run.bigDps?run.bigDps*.7+d*.3:d;P.dmgB=0;P.bigT=0;}
  else if(!run.bigDps&&P.dmgN>0&&t>8)run.bigDps=P.dmgN/t*.35;
  P.hist.push(alive);if(P.hist.length>8)P.hist.shift();}
// 每层结束：更新“打大怪的单体输出”估计（指数平均）
function paceEnd(b){try{const P=b&&b._pace;if(!P)return;if(P.bigT>6&&P.dmgB>0){const d=P.dmgB/P.bigT;run.bigDps=run.bigDps?run.bigDps*.55+d*.45:d;}
  else if(P.dmgN>0&&b.time>10){const d=P.dmgN/b.time*.35;run.bigDps=run.bigDps?Math.max(run.bigDps,run.bigDps*.8+d*.2):d;}}catch(_){}}
{const _eb=endBattle;endBattle=function(){paceEnd(battle);return _eb.apply(this,arguments);};}
// 大怪出场时按实测输出把血量压进目标区间：首领 30–52 秒的量（加上替身阵等机制约 35–68 秒），精英 10–24 秒，场景异种 7–18 秒，宿敌 6–16 秒（越往后越高一点）
function paceBig(e){const b=battle;if(!e||e._paced||!b||!run.bigDps||e.dead)return;if(e.hp<e.maxHp*.999)return;e._paced=1;if(b.no7pace&&e===b.boss)return;
  const d=run.bigDps;let lo,hi;
  if(e===b.boss||e.type==='boss'){lo=30;hi=52;}else if(e===b.elite){lo=10;hi=24;}else if(e.rvId){const m=Math.min(10,e.rvM||1);lo=6+m*.4;hi=16+m*.8;}else if(e.champ){lo=7;hi=18;}else return;
  const h=e.maxHp,H=Math.max(h*.4,Math.min(h*1.6,Math.max(d*lo,Math.min(d*hi,h))));if(Math.abs(H-h)/h<.05)return;const k=H/h;e.hp*=k;e.maxHp*=k;e._paceK=k;}
// 第三幕七阶首领本来就按第一阶段输出定血量，不再二次调整
if(typeof start7==='function'){const _s7=start7;start7=function(){const r=_s7.apply(this,arguments);try{if(battle){battle.no7pace=1;if(battle.boss)battle.boss._paced=1;}}catch(_){}return r;};}
// 防呆：个别宿敌出场时坐标会变成非数（第三幕一条线的宿敌一出场就贴身连打），出现就挪回玩家附近
function paceFixNaN(){const b=battle,p=player;if(!b||!p)return;for(const e of b.enemies){if(e.dead)continue;if(!isFinite(e.x)||!isFinite(e.y)){const a=rand(0,6.28);e.x=p.x+Math.cos(a)*420;e.y=p.y+Math.sin(a)*300;e.vx=0;e.vy=0;e.kbx=0;e.kby=0;}
  if(!isFinite(e.vx)||!isFinite(e.vy)){e.vx=0;e.vy=0;}if(!isFinite(e.kbx)||!isFinite(e.kby)){e.kbx=0;e.kby=0;}}}
{const _ub=updateBattle;updateBattle=function(dt){try{paceFixNaN();}catch(_){}const r=_ub.apply(this,arguments);try{paceUpdate(dt);const b=battle;if(b&&!b.paused)for(const e of b.enemies)if(!e._paced&&!paceNormal(e))paceBig(e);}catch(_){}return r;};}

// ---------- 升级三选一：经脉项每次至少 +12% 的有效增幅（韦伯-费希纳：低于这档基本感觉不到） ----------
Object.assign(STATS,{
  dmg:{n:'力道',ic:'力',d:'伤害 +15%',a:()=>run.stat.dmg+=.15},
  speed:{n:'身法',ic:'身',d:'移速 +12%',a:()=>run.stat.speed+=.12},
  cd:{n:'内息',ic:'息',d:'武功冷却 -12%',a:()=>run.stat.cd+=.12},
  maxhp:{n:'根骨',ic:'骨',d:'生命上限 +25，并回复 25',a:()=>{run.stat.maxhp+=25;run.hp+=25;}},
  area:{n:'罡气',ic:'罡',d:'招式范围 +15%',a:()=>run.stat.area+=.15},
  magnet:{n:'吸纳',ic:'纳',d:'拾取范围 +60%',a:()=>run.stat.magnet+=.60},
  crit:{n:'眼力',ic:'眼',d:'暴击率 +12%',a:()=>run.stat.crit+=.12},
  armor:{n:'金钟罩',ic:'钟',d:'护甲 +2（每次受伤少 2 点）',a:()=>run.stat.armor+=2},
});

// ---------- 数值监控面板（设置里打开，默认关） ----------
function paceMon(F,Z){if(!SET.paceMon)return;const b=battle;if(!b||!b._pace||state!=='battle')return;const P=b._pace,L=P.last||{},ph=P.ph;
  const rows=[`节奏 · ${ph.n}  目标击杀 ${ph.ttk}s`,`击杀耗时 ${L.med==null?'-':L.med.toFixed(2)+'s'} · 秒杀 ${Math.round((L.one||0)*100)}%`,`10 秒 刷 ${Math.round((L.lam||0)*10)} / 杀 ${Math.round((L.mu||0)*10)} · ρ ${(L.rho||0).toFixed(2)}`,
    `场上 ${L.alive??'-'} 只 · 走势 ${(P.hist||[]).join(' ')}`,`怪血 ×${(run.hpK||1).toFixed(2)} · 刷怪 ×${(b.rateK||1).toFixed(2)} · 怪伤 ×${(b.dmgK||1).toFixed(2)}`,`10 秒掉血 ${Math.round((P.took||0)*100)}% · 单体输出 ${Math.round(run.bigDps||0)}`];
  const f=Math.max(12,Math.round(F*.75)),w=Math.max(...rows.map(r=>[...r].reduce((a,c)=>a+(c.charCodeAt(0)>255?f:f*.62),0)))+24*Z,h=(rows.length*f*1.4+12*Z),x=W-w-16*Z,y=H-h-150*Z;SC.fillStyle='rgba(6,5,12,.72)';SC.fillRect(x,y,w,h);
  rows.forEach((s,i)=>txt(s,x+10*Z,y+f*1.2+i*f*1.4,f,i===0?'#ffd890':'#c8f0c8','left'));}
{const _dn=drawNotes2;drawNotes2=function(F,Z){const r=_dn.apply(this,arguments);try{paceMon(F,Z);}catch(e){}return r;};}
{const _s=settingsHtml;settingsHtml=function(){const h=_s.apply(this,arguments);return h.replace('<div class="row" style="margin-top:12px"><button class="btn" id="sback">',`<div class="setrow"><span>数值监控</span><button class="btn ${SET.paceMon?'':'ghost'}" id="spmon">${SET.paceMon?'开':'关'}</button></div><div class="row" style="margin-top:12px"><button class="btn" id="sback">`);};}
{const _ss=showSettings;showSettings=function(back){const r=_ss.apply(this,arguments);try{const bt=UI.querySelector('#spmon');if(bt)bt.addEventListener('click',()=>{SET.paceMon=!SET.paceMon;try{setSave();}catch(_){}showSettings(back);});}catch(e){}return r;};}
