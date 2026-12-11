// ================= 主角受伤 =================
// 原来是底稿 + 15 层补丁。有几层会直接把这一下挡掉（反震、看穿、读心、守宫砂、折纸、残影、警觉、护体），
// 挡掉时只跳过更里面的部分，外层的“受伤后”效果照样跑，所以按挡掉的位置分成几段：
//   hurt → hurtA（宿敌遗物、热度）→ hurtB（守宫砂）→ hurtC（第三幕、天赋）→ hurtD（战报、吸血词缀）→ hurtBase（扣血）

function hurt(d){
  // 蛤蟆功五重：攒满气时倒立反震，这一下不受伤（v59）
  {const b=battle,p=player;try{if(b&&p&&L5('hama')&&!(p.inv>0)&&!b.won&&b.v57&&b.v57.gas>=4&&b.time>=(b._v59hm||0)){b._v59hm=b.time+6;b.v57.gas=0;p.inv=.6;
    v57Do('hama',5,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:230*S.area,dmg:90,knock:480,delay:0})));puff(p.x,p.y,26,'#a0ff60',300,3,.6);addNum(p.x,p.y-60,'蛤蟆倒立 · 反震',true);shake(6);sfx('palm');return;}}catch(err){wlErr(err,'hurt.hama');}}
  try{if(v64Block(d))return;}catch(err){wlErr(err,'hurt.v64');}   // 九阳护体、凌波闪避（v64）
  // 故事压力层、只准用扳手、古痕·碑（v58）
  try{d*=v68HurtMul();}catch(_){}if(run&&run.v58pB===gF())d*=1.2;if(battle&&battle.v58wr)d*=.75;if(run&&R('gu_bei')&&battle&&battle._guStill>=1)d*=.8;
  const h57=run?run.hp:0;                                                    // 蛤蟆泄气用（v57）
  const b54=battle,p54=player;try{if(b54&&run&&!b54.won&&!(p54.inv>0)&&R('cq_hun')&&run.cqHunN>0)d*=1.3;}catch(_){}   // 混沌经（v54）
  const h54=run.hp,h53=run.hp;
  hurtA(d);
  try{if(run.hp<h54)v64Hurt(h54-Math.max(0,run.hp));}catch(err){wlErr(err,'hurt.v64b');}
  // —— 受伤后 ——
  try{const b=battle;if(b&&b._pace){const d=h53-run.hp;if(d>0)(b._pace.hurt=b._pace.hurt||[]).push([b.time,d]);}}catch(_){}   // 数值导演（v53）
  try{if(b54&&run.hp<h54){const b=b54,p=p54,t=b.time||0,L=h54-Math.max(0,run.hp);b.cqLastHurt=t;   // 春秋蝉：折翼、反震、刺青（v54）
    if(R('cq_zhe')){b.cqZheT=t+3;p.inv+=.4;}
    if(R('cq_fan')&&L>0){v54Ring(p.x,p.y,220,'rgba(200,230,255,',.35);for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<220)dmgEnemy(o,L*5,o.x-p.x,o.y-p.y,180);}
    if(b.rival&&!b.rival.dead&&R('rv_ciqing'))b.rvCiN=Math.min(10,(b.rvCiN||0)+1);}}catch(_){}
  try{if(battle&&battle.v57&&run.hp<h57-.01){if(battle.v57.gas>=3&&L('hama'))addNum(player.x,player.y-56,'泄气',false);battle.v57.gas=0;}}catch(err){}   // 蛤蟆挨打泄气（v57）
  try{const b=battle;if(run&&b&&R('gu_lian')&&!b._guLian&&run.hp>0&&run.hp<S.maxHp*.3){b._guLian=1;healPct(.25);const p=player;   // 挣断的封印链（v58）
    for(const e of b.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<160){if(!e.big)stun(e,1);const l=Math.hypot(e.x-p.x,e.y-p.y)||1;e.kbx=(e.kbx||0)+(e.x-p.x)/l*500;e.kby=(e.kby||0)+(e.y-p.y)/l*500;}
    b.flashes.push({x:p.x,y:p.y,r:200,col:'#ffe6a0',life:.3,max:.3});shake(10);note('挣断的封印链：锁链断了！','#ffe6a0');}}catch(err){wlErr(err,'hurt.lian');}
}

// 宿敌遗物：夜视、灵视、影斗、赌约掉血记账（v48）；挨打掉热度（v47）
function hurtA(d){
  const b=battle,p=player;
  try{if(b&&!b.won&&run&&!(p.inv>0)){
    if(b._rvSp&&R('rv_yeshi')){addNum(p.x,p.y-30,'看穿',false);return;}
    if(R('rv_lingshi')&&(b.time||0)>=(b.rvLsT||0)){b.rvLsT=(b.time||0)+15;p.inv=Math.max(p.inv,.3);addNum(p.x,p.y-30,'读心',false);return;}}}catch(_){}
  const h48=run.hp,h47=run.hp;
  hurtB(d);
  try{const b=battle;if(b&&run.hp<h47){b.hurtAny=1;if(!(b.standT>0))b.hype=Math.max(0,(b.hype||0)-5);}}catch(_){}
  try{if(b&&run.hp<h48){const W=b.wg;if(W&&W.k==='hp'&&W.t0!=null&&b.rival&&!b.rival.dead)W.lost=(W.lost||0)+(h48-run.hp);
    if(R('rv_yingdou')&&(b.time||0)>=(b.rvYdT||0)&&run.hp>0){b.rvYdT=(b.time||0)+8;p.inv=Math.max(p.inv,1);}}}catch(_){}
}

// 守宫砂、蝉翼裂纹（v44）
function hurtB(d){
  try{const b=battle,p=player;if(b&&!b.won&&run&&!(p.inv>0)){
    if(R('v4_gong')&&!b.v4Gong){b.v4Gong=1;p.inv=.6;addNum(p.x,p.y-30,'守宫砂',false);return;}
    if(R('v4_dou')&&(b.v4Still||0)>=1)d*=.7;}}catch(_){}   // 旧斗笠：站定 1 秒后受伤 -30%（合并前因为 arguments 传原值一直没生效，12-10 修好）
  const hp0=run.hp;hurtC(d);
  try{const b=battle;if(b&&run.hp<hp0){b.v4HurtT=b.time;
    if(R('cq_lie')&&!b.cqLie&&run.hp>0&&run.hp<S.maxHp*.25){b.cqLie=1;player.inv=Math.max(player.inv,1);b.cqLieT=b.time+6;msg('蝉翼裂纹：伤害翻倍！',2.5,true);}}}catch(_){}
}

// 第三幕：折纸、残影、引力井（v42）；敌人天赋和主角装备的天赋（v39、v38）
function hurtC(d){
  {const b=battle,p=player;if(!(!A3()||!b||p.inv>0||b.won)){
    if(R('z3_zhezhi')&&b.time>=(b.zz3||0)){b.zz3=b.time+20;addNum(p.x,p.y-30,'折',false);p.inv=.5;puff(p.x,p.y,10,'#e0e0ff',160,2,.4);return;}
    if(R('z3_yijiao')&&Math.random()<.2){addNum(p.x,p.y-30,'影',false);p.inv=.3;return;}
    if((b.tz||[]).some(z=>z.kind==='gw'&&z.land&&Math.hypot(p.x-z.x,(p.y-z.y)/.75)<z.r))d*=1.25;}}
  {const b=battle,p=player;try{if(b&&p&&run&&!b.won){
    if(b.enemies.some(e=>!e.dead&&tHas(e,'n36')&&Math.hypot(e.x-p.x,e.y-p.y)<300))d*=1.15;
    if(b.tOn){const q=run.teq;
      if(q==='n41'&&b.pN41>b.time)d*=.4;
      if(q==='n1')d*=1-.15*(1-run.hp/S.maxHp);
      if(q==='n5'){let n=0;for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<200)n++;d*=1-.015*Math.min(10,n);}
      if(q==='n33'&&!b.n33u&&d>=run.hp&&p.inv<=0){b.n33u=1;d=Math.max(0,run.hp-1);p.inv=1.5;stampFx('不屈');}
      if(q==='n44'&&!b.n44u&&d>=run.hp&&p.inv<=0){b.n44u=1;d=0;healAmt(S.maxHp*.3);p.inv=1.5;stampFx('不死核心');}}}}catch(_){}}
  const b=battle,p=player;try{if(b&&p&&run){let m=1;
    if(run.hp<S.maxHp*.3&&b.enemies.some(e=>!e.dead&&tHas(e,'a15')&&Math.hypot(e.x-p.x,e.y-p.y)<260))m*=1.5;
    if(b.enemies.some(e=>!e.dead&&tHas(e,'c14')&&Math.hypot(e.x-p.x,e.y-p.y)<200)&&Math.random()<.1)m*=2;
    if(b.tOn){const q=run.teq;if(q==='jia')m*=.8;if(q==='c8')m*=.9;if(q==='c15'||q==='c16')m*=.92;if(q==='a14')m*=.9;
      if(q==='c19'&&!b.c19used&&p.inv<=0){b.c19used=1;addNum(p.x,p.y-40,'警觉',false);p.inv=.5;return;}
      if(q==='ren')d=Math.min(d,S.maxHp*.15);}
    if(b.pShield>0&&p.inv<=0){const s=Math.min(b.pShield,d*m);b.pShield-=s;d=d-s/m;if(d<=0.5){p.inv=.4;addNum(p.x,p.y-40,'护体',false);return;}}
    d*=m;
    for(const e of b.enemies)if(!e.dead&&tHas(e,'s15')&&Math.hypot(e.x-p.x,e.y-p.y)<600){const dd=d*.3;setTimeout(()=>{if(battle===b&&!b.won&&run.hp>1)hurtRaw(Math.min(dd,run.hp-1));},3000);break;}}}catch(_){}
  const h0=run.hp;hurtD(d);try{if(battle&&run.hp<h0){b.lastHit=battle.time;tOnHurt(h0-run.hp);}}catch(_){}
}

// 受伤闪屏（v24）、战报记账（v29）、吸血词缀回血（v34）
function hurtD(d){
  const h29=run.hp,b24=battle,h24=run.hp;
  hurtBase(d);
  if(b24&&run.hp<h24){b24.hurtFx=b24.time;}
  {const v=h29-run.hp;if(v>0&&battle){const R0=rep(),b=battle;
    const key=`第 ${b.floor} 层 · ${b.kind==='boss'?'首领战':b.kind==='elite'?'精英擂台':(sceneOf(b.floor)||{}).n||'擂台战'}`;R0.hurt[key]=(R0.hurt[key]||0)+v;}}
  {const b=battle;if(b&&player)for(const e of b.enemies)
    if(!e.dead&&e.afx&&e.afx.includes('xi')&&Math.hypot(e.x-player.x,e.y-player.y)<e.r*(e.sc||1)+90){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.03);puff(e.x,e.y,6,'#ff4060',120,2,.3);}}
}

// 扣血（底稿）
function hurtBase(d){
  const p=player;if(p.inv>0||battle.won){if(p.dashT>0&&!battle.won)perfectDodge();return;}
  if(Math.random()<S.dodge){addNum(p.x,p.y-30,'闪',false);p.inv=.25;return;}
  d=Math.max(1,Math.round((d-S.armor)*(battle.morph?.5:1)));run.hp-=d;p.inv=.7;battle.lastHurtT=battle.time;p.hurtT=.25;shake(6);sfx('hurt');
  battle.nums.push({x:p.x,y:p.y-34,v:'-'+d,crit:false,hurt:true,life:.8});
  puff(p.x,p.y-8,8,'#b3362b',120,2.5,.4);
  if(S.thorns)for(const e of battle.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<70)dmgEnemy(e,S.thorns,e.x-p.x,e.y-p.y,120);
  if(run.hp<=0&&nitaiSave())return;
  if(run.hp<=0){run.hp=0;gameOver();}
}
