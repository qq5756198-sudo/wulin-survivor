// ================= 打中敌人 =================
// 原来是底稿 + 23 层补丁（含 v34、v38 用辅助函数包的两层），现在分成 7 段，从外到内依次调用：
//   dmgEnemy 五重变招 → dmgA 太极、古痕 → dmgB 武功特性 → dmgC 各种加成 → dmgGate 替身关口 → dmgD 第三幕防御
//   → dmgTal 敌人天赋 → dmgHit 精英系数 → dmgGuard 金身/韧 → dmgRes 减伤和战报 → dmgSt 状态 → dmgRaw 扣血
// 分段是因为有几处“从中间某一段再打一下”：五重连锁从 dmgA、古痕余火从 dmgB、武功寒劲连锁从 dmgC、熔心从最外层。

// 五重变招（v59）
function dmgEnemy(e,base,kx,ky,knock){
  const b=battle;if(!e||e.dead||!run||!b)return dmgA(e,base,kx,ky,knock);const k=CUR_SK;let m=1;
  try{if(b.v59st&&b.v59st.n>0&&b.time<b.v59st.until)m*=1+.03*b.v59st.n;}catch(_){}
  try{if(b.v64)m*=1+v64Mul();}catch(_){}
  dmgA(e,base*m,kx,ky,knock);if(!k||V59IN||!run.v59b)return;
  try{const v=run.v59b[k];if(!v||(run.skills[k]||0)<5)return;V59IN=1;
   if(v==='burn'){burn(e,6,4);e.v59burn=1;}
   else if(v==='frost'){if(e.frozenT>0&&!e.dead){e.frozenT=0;e.stunT=0;const x=e.x,y=e.y;b.atks.push(A_ring({x,y,R:80*S.area,dmg:34,knock:160,delay:0}));puff(x,y,10,'#bfefff',180,3,.4);}else chill(e,3,1.4);}
   else if(v==='mark'&&e.big&&!e.dead){e.v59m=(e.v59m||0)+1;if(e.v59m>=12){e.v59m=0;const amt=Math.round(e.maxHp*(e===b.boss?.025:.06));e.hp-=amt;e.flash=.2;addNum(e.x,e.y-e.r-10,amt,true);(b.v59fx=b.v59fx||[]).push({k:'ring',x:e.x,y:e.y,t:0,life:.5,R:e.r+40,c:'255,210,80'});shake(4);if(e.hp<=0)killEnemy(e);}}
   else if(v==='chain'&&Math.random()<.2){const o=nearest(e.x,e.y,230,new Set([e]));if(o){dmgA(o,base*.5,0,0,0);(b.v59fx=b.v59fx||[]).push({k:'line',x:e.x,y:e.y,x2:o.x,y2:o.y,t:0,life:.2,c:'255,240,160'});}}
   else if(v==='split'&&Math.random()<.3&&(b._v59sp=(b._v59sp||0)+1)<=14){const a0=rand(0,6.28);for(const da of [0,Math.PI])b.atks.push(A_bolt({x:e.x,y:e.y-8,vx:Math.cos(a0+da)*520,vy:Math.sin(a0+da)*520,r:6,dmg:Math.max(6,base*.4),life:.45,pierce:1,col:V59COL[k]||'#ffe890'}));}
   else if(v==='poison'){if(!e.dead)poison(e,4,4);}
   else if(v==='bleed'){if(!e.dead)bleed(e,1,4,8);}
   else if(v==='stun'){if(!e.dead&&Math.random()<.12)stun(e,.8);}
   else if(v==='fear'){if(!e.dead&&!e.big&&Math.random()<.15)fear(e,2);}
   else if(v==='charm'){if(!e.dead&&!e.big&&Math.random()<.04&&(b._v62ch??-1)<b.time){if(charm(e,4))b._v62ch=b.time+.5;}}
   else if(v==='vamp'){const st=b.v62vp||(b.v62vp={t:0,a:0});if(b.time-st.t>1){st.t=b.time;st.a=0;}if(st.a<.02){st.a+=.003;healPct(.003);}}
   else if(v==='exec'&&!e.dead){if(!e.big){if(e.hp<e.maxHp*.12){e.hp=0;addNum(e.x,e.y-e.r-8,'斩',true);killEnemy(e);}}else if(e.hp<e.maxHp*.3)dmgA(e,base*.4,0,0,0);}
   else if(v==='first'&&!e.dead){const kk='v62f_'+k;if(!e[kk]){e[kk]=1;dmgA(e,base*.8,0,0,0);}}
   else if(v==='pull'&&!e.dead&&!e.big){const p=player,dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy);if(d>60){const m2=Math.min(30,d-50)/d;e.x+=dx*m2;e.y+=dy*m2;}}
   else if(v==='crit'&&!e.dead&&Math.random()<.2){dmgA(e,base*1.5,0,0,0);if(Math.random()<.3)addNum(e.x,e.y-e.r-14,'会心',true);}
   else if(v[0]==='u'&&v[1]==='_')v64Hit(e,base,k,b);
   else if(v==='buff'){const st=b.v59st||(b.v59st={n:0,h:0,until:0});st.h++;if(st.h>=6){st.h=0;if(b.time>st.until)st.n=0;st.n=Math.min(10,st.n+1);if(st.n===10)addNum(player.x,player.y-70,'气势已满',true);}st.until=b.time+4;}
  }catch(err){wlErr(err,'dmg.v59');}finally{V59IN=0;}
}

// 太极阴阳双倍（v59）、古痕遗物（v58）
function dmgA(e,base,kx,ky,knock){
  if(V59TJ2||(CUR_SK==='taiji'&&battle&&battle._v59y))base*=2;
  if(!e||e.dead||!run||GU_IN)return dmgB(e,base,kx,ky,knock);
  const b=battle;let m=1;const c0=S.crit,cm0=S.critMul;
  try{if(run.v58pB&&run.v58pB===gF())m*=1.25;if(b&&b.v58wr&&CUR_SK==='wrench')m*=3;
   if(R('gu_fu')&&e.big&&!e._guFu){e._guFu=1;m*=3;}
   if(R('gu_ri')&&b&&b.time<20)S.crit+=.2;
   if(R('gu_yue')&&run.hp<S.maxHp*.4){S.crit+=.2;S.critMul+=.5;}
   if(R('gu_qi')&&b&&b.time-(b._guDash||-9)<1)m*=1.3;
   if(R('gu_deng')&&b&&b.time>=7&&b.time<14)m*=1.2;
   if(R('gu_suo')&&e.big&&e.tal&&e.tal.length)m*=1+.03*e.tal.length;
   if(R('gu_bei')&&b&&(b._guStill||0)>=1)m*=1.2;
   if(R('gu_xi')&&e.b3&&B3[e.b3]&&B3[e.b3].b7)m*=1.25;
   if(R('gu_xiao')&&b&&e===b.boss){if(e._guT0==null)e._guT0=b.time;if(b.time-e._guT0<12)m*=1.35;}
   if(R('gu_huo')&&e.big){e._guH=(e._guH||0)+1;if(e._guH%6===0){const bb=base*.6;setTimeout(()=>{if(battle===b&&!e.dead){GU_IN=1;try{dmgB(e,bb,0,0,0);}finally{GU_IN=0;}b.flashes.push({x:e.x,y:e.y,r:46,col:'#ff9040',life:.2,max:.2});}},350);}}
  }catch(err){wlErr(err,'dmg.gu');}
  try{dmgB(e,base*m,kx,ky,knock);}finally{S.crit=c0;S.critMul=cm0;}
}

// 武功特性（v57）：打狗挑飞、九阳热度、独孤破招、一阳点穴、寒劲连锁、绝式……
function dmgB(e,base,kx,ky,knock){
  if(e&&!e.dead&&CUR_SK==='bangfa'&&(CUR_LV||0)>=3&&!isBig(e)&&!e.bfUp&&battle&&!(e.charmT>0)&&V57A&&V57A.kind==='slash')e.bfUp=battle.time+.55;
  const b=battle;if(!b||!e||e.dead||e.charmT>0)return dmgC(e,base,kx,ky,knock);
  const k=typeof CUR_SK==='string'?CUR_SK:null,lv=CUR_LV||1;if(!k||k==='chain')return dmgC(e,base,kx,ky,knock);const st=V57S();
  try{
  if(k==='hama'){}
  else if(k==='jiuyang'){base*=1+Math.min(st.heat,7)/(lv>=3?12:18);if(e.frozenT>0){base*=2;e.frozenT=0;e.stunT=0;puff(e.x,e.y-10,6,'#ffb070',120,3,.3);}}
  else if(k==='anran'){const low=1-run.hp/S.maxHp;base*=1+low*.8;}
  else if(k==='xixing')e.xxT=b.time+3;
  else if(k==='zhemei')e.fu=Math.min(3,(e.fu||0)+1);
  else if(k==='dugu'){if(isBig(e)&&e.v57CastT!=null&&b.time-e.v57CastT<2.5&&!e.v57Int)v57Break(e,lv);if(e.bl>=5)base*=1.3;}
  else if(k==='jiuyin'){e.jyT=b.time+4;if(e.bl>=5)base*=1.3;}
  else if(k==='yiyang'&&isBig(e)){const need=lv>=5?5:lv>=3?6:7;e.yyN=(e.yyN||0)+1;if(e.yyN>=need){e.yyN=0;v57Seal(e,lv);}else if(e.yyN>=need-2)addNum(e.x,e.y-(e.r||20)-20,`穴 ${e.yyN}/${need}`,false);}
  else if(k==='tanzhi'&&lv>=5&&e.stunT>0&&!(e.tzSh>b.time)){e.tzSh=b.time+1;const d=base*.5;setTimeout(()=>{if(battle!==b)return;v57Do('tanzhi',lv,()=>{for(let i=0;i<3;i++){const a=rand(0,6.28);b.atks.push(A_bolt({x:e.x,y:e.y,vx:Math.cos(a)*560,vy:Math.sin(a)*560,r:4,dmg:d/lvMul(lv),life:.5,pierce:0,col:'#bfffe8',bn:3}));}});},0);}
  else if(k==='liumai'&&V57A&&V57A.v57brk)vuln(e,.2,4,.5);
  if((k==='xianglong'||k==='anran')&&(b.v57vx||[]).some(o=>o.t<o.life&&Math.hypot(e.x-o.x,e.y-o.y)<o.R+e.r))base*=1.5;
  if((k==='liumai'||k==='tanzhi'||k==='yiyang'||k==='dugu')&&e.frozenT>0&&!(e.v57Sh>b.time)){e.v57Sh=b.time+1.5;const d=base*.8,x=e.x,y=e.y;st.fx.push({k:'ring',x,y,t:0,life:.35,R:80,c:'190,240,255'});puff(x,y-8,10,'#d8f6ff',180,3,.4);
    v57Chain(()=>{for(const o of V57FOES())if(o!==e&&Math.hypot(o.x-x,o.y-y)<80+o.r)dmgC(o,d,o.x-x,o.y-y,90);});}
  // 绝式
  const u=run.v57u&&run.v57u[k];
  if(u){if(u==='ji'&&V57PAS[k])base*=1.25;else if(u==='zhong'){base*=V57PAS[k]?1.35:1.6;if(V57PAS[k])e.slowT=Math.max(e.slowT||0,1);else if(!isBig(e))stun(e,.25);}
    else if(u==='shi'){const t=Math.floor(b.time);if(st.shT!==t){st.shT=t;st.shN=0;}if(st.shN<6){st.shN+=.3;run.hp=Math.min(S.maxHp,run.hp+.3);}}
    else if(u==='po')vuln(e,.15,3,.15);
    else if(u==='lian'&&V57PAS[k]&&Math.random()<.15){dmgC(e,base,kx,ky,knock);if(e.dead)return;}}
  }catch(err){wlErr(err,'dmg.v57');}
  dmgC(e,base,kx,ky,knock);
}

// 各种伤害加成：武功平衡倍率（v56）、赌约、金身（v55）、春秋蝉遗物（v54）、数值导演记账（v53）、宿敌遗物（v48）、站定（v47）
function dmgC(e,base,kx,ky,knock){
  {const k=typeof CUR_SK==='string'?CUR_SK:null;if(k&&SKMUL[k])base*=SKMUL[k];}
  {const b=battle;if(b&&b.rvTzK)base*=1.15;}
  if(e&&e.v55Gold>0&&!e.dead){e.v55GoldN=(e.v55GoldN||0)+1;base*=.1;
    if(e.v55GoldN>=(e.v55GoldNeed||15)){e.v55Gold=0;e.v54Hold=2;e.stunT=Math.max(e.stunT||0,2);msg('金身破了！',1.8,true);shake(10);puff(e.x,e.y,30,'#ffd860',260,4,.6);}}
  // 春秋蝉和宿敌遗物（v54）
  const b=battle,p=player;let m=1;const h0=e?e.hp:0;
  try{if(b&&e&&!e.dead&&run){const t=b.time||0,a=run.act||1,isRv=e===b.rival||!!e.rvId;
    if(R('cq_hun')&&!(run.cqHunN>0))m*=1.25;
    if(R('cq_yong'))m*=a<=1?.8:a===2?1.25:1.5;
    if(R('cq_zui'))m*=b.cqZuiM||1;
    if(R('cq_ri'))m*=t<15?1.45:t<30?1+.45*(30-t)/15:1;
    if(R('cq_wu'))m*=1+Math.min(.48,Math.floor((t-(b.cqLastHurt??0))/5)*.08);
    if(R('cq_gu'))m*=1+Math.min(.4,Math.floor(((run.crystals||0)+(b.crystals||0))/100)*.04);
    if(R('cq_bai')){const d=Math.hypot(e.x-p.x,e.y-p.y);m*=1+Math.min(.4,Math.max(0,(d-100)/100)*.1);}
    if(R('cq_tian')&&b.cqTian==='大吉')m*=1.3;
    if(b.cqHuaT>0)m*=2;
    if(R('cq_zhe')&&b.cqZheT>t)m*=1.35;
    if(isRv&&R('rv_ciqing'))m*=1+Math.min(.5,(b.rvCiN||0)*.05);
    if(R('rv_gepao')&&b.rvGe)m*=1.2;
    if(R('rv_laoyin')&&(b.rvLy||[]).some(z=>z.t>0&&Math.hypot(p.x-z.x,p.y-z.y)<z.r))m*=1.3;
    if(R('cq_xiang')&&!b._cqEcho&&Math.random()<.12)(b.cqEcho=b.cqEcho||[]).push({e,base:base*.8,t:t+.3});}}catch(_){}
  base=base*m;
  const h53=e?e.hp:0;   // 数值导演记账用（v53）
  // 宿敌遗物（v48）
  try{const b=battle;if(b&&e&&!e.dead&&run){const t=b.time||0,isRv=e===b.rival||!!e.rvId;let m=1;
    if(isRv&&e.banSk&&CUR_SK===e.banSk){if(!e._banN||t-e._banN>1){e._banN=t;addNum(e.x,e.y-50,'无效',false);}base=0;}
    else{
    if(isRv&&R('rv_bianzi'))m*=1.2;if(isRv&&R('rv_liehen'))m*=1.1;if(isRv&&R('rv_duanjian'))m*=1+.4*(1-e.hp/e.maxHp);
    if(R('rv_jiaoyin')&&b.rvBorn!=null&&t-b.rvBorn<5)m*=1.4;if(R('rv_xuezhai'))m*=1+Math.min(.3,.02*(run.rvWins||0));
    if(R('rv_yuanheng')&&e.big&&e.hp>e.maxHp*.5)m*=1.25;if(R('rv_kuang')&&b.rvKuangT>t)m*=1.3;
    if(R('rv_suijing')&&b.rival&&!b.rival.dead&&Math.random()<.15)m*=S.critMul;
    if(R('rv_xueguan')&&e.big&&Math.random()<.12&&t-(b.rvXgT||-9)>1){b.rvXgT=t;run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.01);}
    if(R('rv_rongxin')&&!b._rvRx){b.rvRxN=(b.rvRxN||0)+1;if(b.rvRxN>=25){b.rvRxN=0;b._rvRx=1;try{b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:140,life:.4,max:.4,col:'rgba(255,128,48,'});
      for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<140)dmgEnemy(o,tPD()*1.2,o.x-e.x,o.y-e.y,200);}finally{b._rvRx=0;}}}
    base*=m;}}}catch(_){}
  {const b=battle;if(b&&b.standT>0)base*=1.35;}   // 站定蓄势（v47）
  dmgGate(e,base,kx,ky,knock);
  try{const b=battle;if(e&&b&&b._pace){const d=Math.max(0,Math.min(h53,h53-e.hp));if(isFinite(d)&&d>0){if(e._fh==null)e._fh=b.time;if(paceNormal(e))b._pace.dmgN+=d;else b._pace.dmgB+=d;}}}catch(_){}
  try{if(b&&e&&run&&R('rv_qianji')&&!b._rvQj){const rv=b.rival;if(rv&&!rv.dead&&e!==rv&&!v54Big(e)){const d=Math.max(0,h0-(e.hp>0?e.hp:0));if(d>0&&isFinite(d)){b._rvQj=1;try{rawDmg(rv,d*.15,'#d0a0ff');}finally{b._rvQj=0;}}}}}catch(_){}
}

// 七阶首领的替身关口（v46）：血量到关口就锁住、换替身上场
function dmgGate(e,base,kx,ky,knock){
  if(!e||e.dead)return dmgD(e,base,kx,ky,knock);const G=subGates(e);if(!G&&!e.b7)return dmgD(e,base,kx,ky,knock);
  if(e.inv7>0||e.subOn){if(Math.random()<.3)addNum(e.x,e.y-e.r,e.subOn?'替身':'无效',false);return;}
  const hp0=e.hp,BIG=1e9;e.hp+=BIG;dmgD(e,base,kx,ky,knock);if(e.dead)return;const lost=Math.max(0,hp0+BIG-e.hp);
  if(e.rev7>0){e.hp=Math.min(e.maxHp,hp0+lost*.5);if(Math.random()<.2)addNum(e.x,e.y-e.r,'+回血',true);return;}
  e.hp=hp0-lost;e.gi=e.gi||0;
  if(G&&e.gi<G.length&&e.hp<=e.maxHp*G[e.gi]){e.hp=Math.max(1,Math.round(e.maxHp*G[e.gi]));e.gi++;subStart(e);return;}
  if(e.hp<=0){e.hp=0;killEnemy(e);}
}

// 第四幕前的遗物加成（v44）和第三幕敌人的防御（v42：虚化、免伤、镜像、护盾、石碑、分裂）
function dmgD(e,base,kx,ky,knock){
  try{const b=battle,p=player;if(b&&e&&!e.dead&&run){let m=1;const t=b.time||0;
    if(R('cq_lou'))m*=1+Math.min(.30,Math.floor(t/20)*.06);
    if(R('cq_lie')&&b.cqLieT>t)m*=2;
    if(R('v4_jiu')&&run.hp<S.maxHp*.5)m*=1.2;
    if(R('v4_lian')&&b.v4Lian)m*=1+Math.min(.25,b.v4Lian.filter(x=>x>t-3).length*.01);
    if(R('v4_kai')&&e.hp>e.maxHp*.8)m*=1.3;
    if(R('v4_duan')&&e.hp<e.maxHp*.25)m*=1.35;
    if(R('v4_mi')&&b.v4DashT>t-1)m*=1.25;
    if(R('v4_tiao')&&b.v4HurtT>t-3&&Math.random()<.3)m*=S.critMul;
    base*=m;}}catch(_){}
  const b=battle;if(!A3()||!e||e.dead||!b)return dmgTal(e,base,kx,ky,knock);
  if(e.tr==='phase'&&e.phased){if(Math.random()<.12)addNum(e.x,e.y-e.r,'虚',false);return;}
  if(e.fImm>b.time){if(Math.random()<.1)addNum(e.x,e.y-e.r,'免',false);return;}
  let m=(b.v3dmg||1)*(b.zgT>b.time?1.3:1);
  if(e.jur>0)m*=.7;
  if(e.m3==='mirr'&&CUR_SK){e.mh=e.mh||{};const h=e.mh[CUR_SK]=(e.mh[CUR_SK]||0)+1;m*=Math.max(.6,1-.08*Math.floor(h/25));}
  if(e.c3==='womb'&&e.tents&&e.tents.some(t=>!t.dead))m*=.3;
  if(e.stl>b.time)m*=.5;if(e.tuiDR>b.time)m*=.6;if(e.dtm)m*=e.dtm;
  if(!e.big){for(const o of b.enemies)if(o.m3==='stele'&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<260){m*=.7;break;}}
  const sh=e.sh3>0,h0=e.hp;if(sh)m*=.2;
  dmgTal(e,base*m,kx,ky,knock);
  if(sh){e.sh3=Math.max(0,e.sh3-(h0-e.hp)*5);if(e.sh3<=0){msg('护盾碎了！',1.2);puff(e.x,e.y,20,'#c0b0ff',240,3,.5);}}
  if(e.c3==='beam'&&!e.dead&&!(e.stl>b.time))e.stl=b.time+1.2;
  if(e.tr==='dsplit'&&!e.dead&&!e.spl){e.spl=1;for(let i=0;i<2;i++){const c=spawnEnemy('swarm',e.x+rand(-18,18),e.y+rand(-14,14));if(c){c.sk='m3_die';c.tr='dsplit';c.spl=1;c.sc=.8;c.hp=c.maxHp=Math.max(1,e.hp*.5);c.xp=1;c.born=-9;}}killEnemy(e,true);}
  if(CUR_SK&&CUR_SK!=='talent')b.lastSk=CUR_SK;
}

// 敌人天赋（v38）：天赋减伤/免伤，打完记“受击”类天赋
function dmgTal(e,base,kx,ky,knock){
  if(!e||e.dead)return dmgHit(e,base,kx,ky,knock);const m=tDmgMul(e);if(m===0)return;const h0=e.hp;
  dmgHit(e,base*m,kx,ky,knock);tAfterHit(e,h0-e.hp);
}
// 精英/首领的伤害系数（v35）
function dmgHit(e,base,kx,ky,knock){
  const m=v35Mul(e);if(m===0)return;dmgGuard(e,base*m,kx,ky,knock);
}
// 金身（先扣护盾值）和韧（每次最多掉 2.5% 血）（v34）
function dmgGuard(e,base,kx,ky,knock){
  if(!e||e.dead||!e.afx||!(e.jinS>0||e.afx.includes('ren')))return dmgRes(e,base,kx,ky,knock);
  const h0=e.hp,BIG=1e9;e.hp+=BIG;dmgRes(e,base,kx,ky,knock);if(e.dead)return;
  let loss=h0+BIG-e.hp;if(e.jinS>0){const s=Math.min(e.jinS,loss);e.jinS-=s;loss-=s;if(e.jinS<=0)puff(e.x,e.y,10,'#ffd860',180,2,.3);}
  if(e.afx.includes('ren'))loss=Math.min(loss,e.maxHp*.025);
  e.hp=h0-loss;if(e.hp<=0)killEnemy(e);
}
// 刀鞘（v31）、宿敌抗性（v30）、战报记账（v29）、铁甲和寒玉（v23）
function dmgRes(e,base,kx,ky,knock){
  if(e&&run&&R('r_daoqiao')&&isBig(e))base*=1.25;
  if(e&&e.resist&&CUR_SK===e.resist)base*=.5;
  if(!e||e.dead)return;
  const h0=e.hp;
  let m=1;if(e.afx&&e.afx.includes('tie')&&!(e.vulnT>0))m*=.5;if(R('tongren')&&e.stunT>0)m*=1.25;
  const fz=e.frozenT>0;
  dmgSt(e,base*m,kx,ky,knock);
  if(fz&&R('hanyu')&&!e.dead&&!e._shat){e._shat=1;setTimeout(()=>{if(e)e._shat=0;},400);const b=battle;
    b.parts.push({ring:true,x:e.x,y:e.y,r:8,R:80,life:.3,max:.3,col:'rgba(170,230,255,'});puff(e.x,e.y,10,'#bfefff',200,3,.35);
    for(const o of b.enemies)if(o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<80){rawDmg(o,(8+DF(b.floor)*1.5)*S.dmg,'#bfefff');if(!o.dead)o.slowT=Math.max(o.slowT||0,1.5);}}
  const d=Math.max(0,h0-Math.max(0,e.hp));if(d>0&&run){const R0=rep(),k=CUR_SK||'other';R0.dmg[k]=(R0.dmg[k]||0)+d;
    if(!R0.max||d>R0.max.v)R0.max={v:Math.round(d),sk:k,f:gF(),on:e.big?(e.cfg&&e.cfg.n||'强敌'):'小怪'};}
}

// 武功状态（v22）：易伤、冰冻、破剑式、弹指必暴，打完挂上流血/中毒等
function dmgSt(e,base,kx,ky,knock){
  if(!e||e.dead||e.charmT>0)return;
  const sk=CUR_SK,lv=CUR_LV;let m=1;
  if(e.vulnT>0)m*=1+e.vulnS;if(e.frozenT>0&&e.frzV)m*=1.5;if(e.stunT>0&&e.pxV)m*=1+e.pxV;
  if(sk==='dugu'&&lv>=5&&e.bl>=5&&e.blT>0){const d=e.bl*e.blP*S.dmg*3;e.bl=0;e.blT=0;addNum(e.x,e.y-e.r-16,'破剑式',true);rawDmg(e,d,'#ff6a5a');if(e.dead){onStKill(e,sk,lv);return;}}
  const c0=S.crit;if(sk==='tanzhi'&&lv>=5&&e.stunT>0)S.crit=1;
  try{dmgRaw(e,base*m,kx,ky,knock);}finally{S.crit=c0;}
  if(!sk)return;
  if(e.dead){onStKill(e,sk,lv);return;}
  applySt(e,sk,lv);
}

// 扣血（底稿）
function dmgRaw(e,base,kx,ky,knock){
  if(e.dead)return;
  let d=base*LVM*S.dmg*dmgMulV12();const crit=critV12()||Math.random()<S.crit;if(crit)d*=S.critMul;
  if(e.big)d*=S.bossMul;if(e.armor)d*=e.armor;if(e.shield)d*=.15;
  d=Math.max(1,Math.round(d*rand(.9,1.1)));
  e.hp-=d;e.flash=.09;e.sq=.1;onHit(e,crit);if(Math.random()<.6)puff(e.x,e.y-4,2,'#fff2c0',160,3,.15);
  if(knock&&!e.big){const l=Math.hypot(kx,ky)||1;e.kbx+=kx/l*knock*S.knock/e.mass;e.kby+=ky/l*knock*S.knock/e.mass;}
  if(S.slow)e.slowT=1.6;
  addNum(e.x,e.y-e.r,d,crit);sfx('hit');
  if(Math.random()<.5)puff(e.x,e.y,2,'#2a1d33',90,2.5,.35);
  if(e.hp<=0)killEnemy(e);
}
