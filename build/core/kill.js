// ================= 打死敌人 =================
// 原来是底稿 + 20 层补丁。分两段：
//   killEnemy：先记下“死前”的样子 → 天赋“不屈/不死核心”可能让它站起来（那就不死，但外层的死后效果照旧跑，和原来一样）→ killCore → 各种死后效果
//   killCore：底稿（掉落、经验、晶石、首领/精英倒下）和较早的死后效果
// 每段的“死后效果”按原来由内到外的顺序执行。

function killEnemy(e,noDrop){
  // —— 死前记录（外层先记）——
  const k59=CUR_SK,was59=e&&e.dead,brn=e&&e.v59burn&&e.buT>0;            // 五重变招（v59）
  const fu=e&&!e.dead?(e.fu||0):0;                                         // 生死符传符（v59）
  const was58=e&&e.dead;                                                   // 古痕遗物（v58）
  const b57=battle,on57=!(!b57||!e||e.dead);                               // 武功特性（v57）
  let k57,lv57,x57,y57,wasPup,big57,xx57,pf57,jyK;
  if(on57){k57=CUR_SK;lv57=CUR_LV||1;x57=e.x;y57=e.y;wasPup=!!e.jyPup;big57=isBig(e);xx57=e.xxT>b57.time;pf57=e.poT>0&&e.buT>0;jyK=e.jyT>b57.time;}
  const b54=battle,was54=e&&e.dead;                                        // 春秋蝉/宿敌遗物（v54）
  try{const b=battle;if(e&&!e.dead&&b&&b._pace&&paceNormal(e)){const P=b._pace,t=e._fh==null?0:b.time-e._fh;P.ttk.push([b.time,t]);P.kl.push(b.time);P.n++;if(t<.05)P.one++;}}catch(_){}  // 数值导演（v53）
  const b48=battle,was48=e&&e.dead;const tg=b48&&e&&!was48&&!noDrop&&!b48.won&&((e===b48.elite&&b48.kind==='elite')||(e===b48.champ&&b48.kind==='battle'));  // 提前过关（v48）
  const was47b=e&&e.dead,was47a=e&&e.dead,was44=e&&e.dead,was42=e&&e.dead;
  // —— 天赋：不死核心 / 不屈（v39）——
  const b39=battle;let up=false;
  try{if(b39&&e&&!e.dead&&!noDrop&&e.tal&&e.hp<=0){
      if(tHas(e,'n44')&&e.n44c&&!e.n44c.dead&&!e.n44u){e.n44u=1;e.hp=e.maxHp*.3;e._n33inv=b39.time+1.5;stampFx('不死核心');msg('它又站起来了！先打碎核心',2,true);up=true;}
      else if(tHas(e,'n33')&&!e.n33u){e.n33u=1;e.hp=e.maxHp*.2;e._n33inv=b39.time+2;msg((e.title||'强敌')+' · 不屈！',2,true);puff(e.x,e.y,30,'#4aa0ff',260,4,.6);up=true;}
      else if(v68Save(e))up=true;}}catch(err){wlErr(err,'kill.v39');}
  if(!up){
    const was39=e&&e.dead;killCore(e,noDrop);
    try{if(b39&&e&&!was39&&!noDrop&&!e.big){
      if(b39.tOn&&run.teq==='n7')healAmt(S.maxHp*.003);
      if(b39.pBoom>b39.time)(b39.boomQ=b39.boomQ||[]).push({x:e.x,y:e.y});
      b39.kq=(b39.kq||[]).filter(t=>b39.time-t<3);b39.kq.push(b39.time);
      for(const o of b39.enemies)if(!o.dead&&tHas(o,'n49')&&b39.kq.length>=Math.ceil(10*tMul(o,'n49')))tBreak(o,'n49','……群体意识断了？');}}catch(err){wlErr(err,'kill.v39b');}
  }
  // —— 死后效果 ——
  // 第三幕：酸池、黑洞、针管、北冥（v42）
  try{const b=battle;if(A3()&&b&&e&&!was42&&!noDrop){
    if(e.tr==='acid')b.hz.push({k:'pool',x:e.x,y:e.y,r:44,t:0,grow:.6,life:3.5,dmg:H3D()*.35,col:'#ff80b0'});
    if(e.tr==='bhole'){const p=player,d=Math.hypot(p.x-e.x,p.y-e.y);if(d<260)v3Pull(e.x,e.y,.45,320);for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<220){o.x=lerp(o.x,e.x,.6);o.y=lerp(o.y,e.y,.6);}
      tZone({x:e.x,y:e.y,r:90,warn:.55,col:'#8060ff',dmg:H3D()*.8,kind:'nade'});}
    if(R('z3_zhenguan')&&(e===b.elite||e.champ||e.rival)){b.zgT=b.time+30;note('第七号的针管：抽到它的天赋精华，30 秒内伤害 +30%','#ff80b0');}
    if(R('beiming')){b.bm3=(b.bm3||0)+1;if(b.bm3%12===0)healPct(.02);}}}catch(_){}
  // 第四幕前的遗物：连杀、吸血、妖火、蝉鸣（v44）
  try{const b=battle;if(b&&e&&!was44&&!noDrop){
    if(R('v4_lian')){(b.v4Lian=b.v4Lian||[]).push(b.time);if(b.v4Lian.length>40)b.v4Lian.shift();}
    const big=e.champ||e===b.elite||e===b.rival||e.rvId||e.big;
    if(big&&R('v4_xx')){run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.1);addNum(player.x,player.y-40,'+血',false);}
    if(big&&R('v4_yao')&&e!==b.boss){b.flashes.push({x:e.x,y:e.y,r:240,col:'#ff9040',life:.3,max:.3});shake(10);sfx('boom');
      for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<240)dmgEnemy(o,90,o.x-e.x,o.y-e.y,300);}
    if(R('cq_ming')){b.cqMing=(b.cqMing||0)+1;run.cqMingN=(run.cqMingN||0)+1;if(run.cqMingN%40===0){msg('蝉鸣',1.5,true);b.flashes.push({x:player.x,y:player.y,r:900,col:'#9fffd0',life:.35,max:.35});
      for(const o of b.enemies)if(!o.dead&&!o.big){o.slowT=3;o.cqSlow=3;dmgEnemy(o,45,0,0,0);}}}}}catch(_){}
  // 天魔录残页掉落（v47）
  try{const b=battle;if(b&&e&&!was47a&&!noDrop&&!e.mir3&&!e.sub7){
    if(e===b.boss&&!(A3()&&e.b3&&!B3[e.b3].b7)){pageDrop();pageDrop();}
    else if((e===b.elite||e.champ||e.rvId)&&Math.random()<.35)pageDrop();}}catch(err){wlErr(err,'kill.page');}
  // 击破演出、连杀音阶、观众热度（v47）
  try{const b=battle;if(b&&e&&!was47b&&!noDrop){
    if(e===b.boss&&!(A3()&&e.b3&&!B3[e.b3].b7))peakEnd(e);
    else if(e===b.boss||e===b.elite||e.champ||e.rvId){b.slow7=Math.max(b.slow7||0,.3);b.flashes.push({x:e.x,y:e.y,r:420,col:'#ffffff',life:.22,max:.22});vib(40);sfx('palm');b.nums.push({x:e.x,y:e.y-e.r-20,v:'击 破',crit:true,life:1.1,tier:3,col:'#ffd23c'});
      puff(e.x,e.y,30,'#ffffff',420,4,.5);run.hypeAdd=(run.hypeAdd||0)+15;}
    else if(!e.mir3&&!e.sub7){const t=b.time;b.kc=(t-(b.kcT||-9)<1.2)?(b.kc||0)+1:1;b.kcT=t;run.hypeAdd=(run.hypeAdd||0)+.35;
      if(AC&&!muted&&t-(b.ksT||-9)>.06){b.ksT=t;const f0=380+Math.min(b.kc,40)*22;tone(f0,f0*1.4,.05,.018,'triangle');}}}}catch(err){wlErr(err,'kill.hype');}
  // 精英或场景异种倒下：看能不能提前过关（v48）
  if(tg)try{rvEarlyCheck(b48);}catch(err){wlErr(err,'kill.early');}
  // 锁魂铃、旧冢、擂鼓（v54）
  try{if(b54&&e&&!was54&&!noDrop){const b=b54;
    if(R('cq_suo')&&e!==b.boss&&(e.champ||e===b.elite||e.rvId||e.big)){(b.cqSouls=b.cqSouls||[]).push({t:20,a:rand(0,6.28),k:0});note('锁魂铃：收了一个魂','#c0b0ff');}
    if(R('cq_zhong')&&e===b.elite&&!b.cqZhong){b.cqZhong=1;setTimeout(()=>{try{const g=gainRelic();if(g)note(`旧冢：挖出「${RELICS[g].n}」`,'#e0c080');}catch(_){}},600);}
    if(R('rv_jigu')&&b.rival&&!b.rival.dead&&!v54Big(e)){b.rvJg=(b.rvJg||0)+1;if(b.rvJg%10===0){const rv=b.rival;rawDmg(rv,rv.maxHp*.04,'#ffd080');addNum(rv.x,rv.y-60,'擂鼓',true);sfx('boom');}}}}catch(_){}
  // 武功特性：弹指跳弹、九阴傀儡、毒火爆、吸星（v57）
  if(on57){const b=b57,k=k57,lv=lv57,x=x57,y=y57;
  try{const st=V57S();
    if(k==='tanzhi'&&V57A&&V57A.kind==='bolt'&&(V57A.bn||0)<3){const t=V57FOES().filter(o=>o!==e&&Math.hypot(o.x-x,o.y-y)<320).sort((p1,p2)=>p1.hp-p2.hp)[0];
      if(t){const a=Math.atan2(t.y-y,t.x-x);b.atks.push(A_bolt({x,y,vx:Math.cos(a)*700,vy:Math.sin(a)*700,r:V57A.r||5,dmg:V57A.dmg,life:.7,pierce:0,col:'#7fffd0',bn:(V57A.bn||0)+1}));}}
    if(wasPup){puff(x,y-8,14,'#c02030',160,3,.5);st.fx.push({k:'ring',x,y,t:0,life:.4,R:90,c:'200,30,50'});const jl=L('jiuyin')||1;for(const o of V57FOES())if(Math.hypot(o.x-x,o.y-y)<90+o.r)bleed(o,3,5*lvMul(jl),9);}
    const jl0=L('jiuyin');if(jyK&&jl0>=3&&!big57&&!e.puppet&&e.dead){const n=b.enemies.filter(o=>!o.dead&&o.jyPup&&o.charmT>0).length;if(n<(jl0>=5?8:3)){raisePuppet(e);e.jyPup=1;}}
    else if(k==='jiuyin'&&lv>=5&&e.puppet&&!e.dead)e.jyPup=1;
    if(pf57){puff(x,y-8,16,'#ff9a30',200,4,.5);st.fx.push({k:'ring',x,y,t:0,life:.4,R:100,c:'255,150,50'});const d=(20+DF(b.floor)*3);v57Chain(()=>{for(const o of V57FOES())if(Math.hypot(o.x-x,o.y-y)<100+o.r)dmgEnemy(o,d,o.x-x,o.y-y,120);});}
    if(L('xixing')&&xx57){run.xx=run.xx||{d:0,h:0,s:0,n:0};const xl=L('xixing'),m=xl>=5?1.5:1;
      if(big57){const r3=Math.floor(rand(0,3));if(r3===0&&run.xx.d<.6){run.xx.d+=.03*m;note(`吸星大法 · 吸走它的力道：伤害 +${Math.round(3*m)}%（本局已 +${Math.round(run.xx.d*100)}%）`,'#b08aff');}
        else if(r3===1||run.xx.d>=.6){run.xx.h+=Math.round(12*m);note(`吸星大法 · 吸走它的气血：生命上限 +${Math.round(12*m)}`,'#b08aff');}else{run.xx.s+=.025*m;note(`吸星大法 · 吸走它的身法：移速 +${(2.5*m).toFixed(1)}%`,'#b08aff');}computeStats();}
      else{run.xx.n++;if(run.xx.n%25===0){run.xx.h+=3;run.xx.d=Math.min(.6,run.xx.d+.005);computeStats();addNum(player.x,player.y-60,'吸星 · 涨了',false);}}}
  }catch(err){wlErr(err,'kill.v57');}}
  // 古痕遗物：血、墓、醉（v58）
  try{if(run&&e&&!was58){const b=battle;
    if(R('gu_xue')&&!noDrop){run.guK=(run.guK||0)+1;if(run.guK%40===0&&(run.guXue||0)<60){run.guXue=(run.guXue||0)+3;computeStats();run.hp=Math.min(S.maxHp,run.hp+3);}}
    if(R('gu_mu')&&b){const s=Math.floor(b.time);if(b._guMuS!==s){b._guMuS=s;b._guMuN=0;}if(b._guMuN<5){b._guMuN++;run.hp=Math.min(S.maxHp,run.hp+1);}}
    if(e.rvId){run.guRv=(run.guRv||0)+1;if(R('gu_zui'))computeStats();}}}catch(err){wlErr(err,'kill.gu');}
  // 生死符五重：死时把符传给旁边两个（v59）
  try{if(fu>0&&L5('zhemei')&&battle){const b=battle,used=new Set([e]);for(let i=0;i<2;i++){const o=nearest(e.x,e.y,320,used);if(!o)break;used.add(o);
      o.fu=Math.min(3,(o.fu||0)+fu);(b.v59fx=b.v59fx||[]).push({k:'line',x:e.x,y:e.y,x2:o.x,y2:o.y,t:0,life:.35,c:'154,255,216'});}}}catch(err){wlErr(err,'kill.fu');}
  // 五重变招：击杀爆环、余烬传火（v59）
  try{const b=battle;if(b&&!was59&&e&&run){
    if(k59&&V5H(k59,'kill')&&(b._v59kc=(b._v59kc||0)+1)<=8){const x=e.x,y=e.y;b.atks.push(A_ring({x,y,R:85*S.area,dmg:30,knock:200,delay:0}));puff(x,y,8,V59COL[k59]||'#ffd23c',200,3,.35);}
    e._v64fu=fu;v64Kill(e,k59,b);
    if(k59&&V5H(k59,'gold')&&Math.random()<.25){run.crystals=(run.crystals||0)+1;if(Math.random()<.4)addNum(e.x,e.y-14,'+1 晶石',false);}
    if(brn){for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<110){burn(o,6,4);o.v59burn=1;}puff(e.x,e.y,8,'#ff8a30',160,3,.4);}}}catch(err){wlErr(err,'kill.v59');}
}

function killCore(e,noDrop){
  // —— 死前记录 ——
  const was38=e&&e.dead,was37=e&&e.dead;
  const alive32=e&&!e.dead,alive31=e&&!e.dead,alive29=e&&!e.dead;
  const b24=battle,big24=e&&!e.dead&&!noDrop&&(e===b24.elite||e.champ||e===b24.boss);
  const on23=!(!e||e.dead);let b23,fire23,big23;if(on23){b23=battle;fire23=e.fireSp&&e.buT>0;big23=isBig(e);}
  const st22=e&&!e.dead&&!e.charmT&&(e.poSp||e.ssfSp||e.buHeal)&&!CUR_SK;   // 毒/符/火状态击杀（v22）
  // —— 底稿 ——
  killBase(e,noDrop);
  // —— 死后效果 ——
  if(st22)onStKill(e,null,0);
  if(on23&&!noDrop&&b23){const b=b23;                                         // 潮汐计数、火种蔓延、炼尸（v23）
    if(e.tide&&b.tide&&e.tide===b.tide.id)b.tide.dead++;
    if(fire23){const ns=b.enemies.filter(o=>o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<140).slice(0,2);
      for(const o of ns){burn(o,e.buP||3,2);b.atks.push(A_line({e:o,col:'#ff9a30',w:2,life:.25}));}}
    if(R('lianshi')&&!big23){b.lsN=(b.lsN||0)+1;if(b.lsN>=20&&!e.puppet){b.lsN=0;raisePuppet(e);}}}
  if(big24&&b24){b24.slowT=.7;b24.whiteFx=b24.time;}                         // 强敌倒下慢动作（v24）
  if(alive29&&e.dead&&!noDrop&&run){const R0=rep(),k=CUR_SK||'other';R0.kill[k]=(R0.kill[k]||0)+1;}   // 战报（v29）
  if(alive31&&e.dead&&!noDrop&&battle){lifeInc('kills');if(battle.surge)qInc('sk');if(e===battle.elite)qInc('elite');}   // 名册（v31）
  if(alive32&&e.dead&&AC&&!muted&&audioBus()){const n=performance.now();if(n-_kt>70){_kt=n;const t=AC.currentTime;osc('square',520,260,t,.06,.015,SFXG);if(e.big){osc('sine',90,30,t,.8,.15,SFXG);nz(t,.7,.12,'lowpass',800,100,SFXG);}}}   // 击杀音效（v32）
  try{if(e&&!was37&&e.afx&&e.afx.includes('x_bomb')&&battle){const b=battle;      // 自爆词缀（v37）
    for(let i=0;i<8;i++){const g=i/8*6.28;b.hz.push({k:'bomb',sx:e.x,sy:e.y-30,x:e.x+Math.cos(g)*130,y:e.y+Math.sin(g)*130*.75,r:50,t:-.1,land:.9,dmg:(e.adm||16)*.8});}}}catch(_){}
  try{const b=battle;if(e&&!was38&&b){                                          // 天赋：金子、晶石、卵、夺天（v38）
    if(e.gold)for(let i=0;i<4;i++)b.gems.push({x:e.x+rand(-20,20),y:e.y+rand(-20,20),v:Math.ceil(e.gold*2/4),k:'xp',fly:false,vx:0,vy:0});
    if(tHas(e,'c20'))b.crystals+=Math.round(20+DF(b.floor)*3);
    if(e.egg&&!noDrop&&b.time<e.egg&&e.tOwn&&!e.tOwn.dead){const o=e.tOwn;o.hp-=o.maxHp*.02;o.flash=.2;addNum(o.x,o.y-o.r,Math.round(o.maxHp*.02),true);}
    if(!noDrop&&!e.big){for(const o of b.enemies)if(!o.dead&&tHas(o,'a16')&&(o.a16n||0)<10){o.a16n=(o.a16n||0)+1;o.dmg*=1.03;if(o.adm)o.adm*=1.03;}
      if(b.inFog)for(const o of b.enemies)if(!o.dead&&tHas(o,'s2')){o.s2n=(o.s2n||0)+1;if(o.s2n>=Math.ceil(10*tMul(o,'s2'))){tBreak(o,'s2','毒雾……反过来了？');o.poT=Math.max(o.poT||0,5);o.fogRev=5;}}
      run.tch=(run.tch||0)+1;if(b.tOn&&run.teq==='a16')b.a16=(b.a16||0)+1;}
    if(b.tOn&&run.teq==='c20'&&!noDrop&&Math.random()<.3)b.crystals+=1;
    if(e.tal&&e.tal.length&&!noDrop&&(e===b.elite||e===b.boss)){const ids=e.tal.filter(k=>!(run.tbag||[]).includes(k)&&TAL[k]&&TAL[k].t!=='X'&&!TAL[k].ns);if(ids.length){run.tStealQ=run.tStealQ||[];run.tStealQ.push({from:e.title||e.name||'强敌',ids:shuffle(ids).slice(0,3)});
        setTimeout(()=>note('「夺天」：打完这场，可以从它身上偷一个天赋','#ffe08a'),1500);}}}}catch(err){wlErr(err,'kill.tal');}
}

// 底稿：掉落、经验、晶石、精英/首领倒下就判胜
function killBase(e,noDrop){
  if(e.dead)return;e.dead=true;const b=battle;onKill(e,noDrop);relicOnKill(e,noDrop);v12Kill(e,noDrop);v13Kill(e,noDrop);v15Kill(e,noDrop);
  if(!noDrop){b.kills++;run.kills++;}
  const big=e.big?2.4:e.r/12;b.flashes.push({x:e.x,y:e.y,r:e.big?260:70,col:'#c08aff',life:.18,max:.18});
  b.decals.push({x:e.x,y:e.y,s:big*rand(.7,1.1),a:rand(0,6.28),life:7,spr:pick(ICHOR)});if(b.decals.length>160)b.decals.shift();
  puff(e.x,e.y,e.big?40:7,'#21162b',e.big?260:140,e.big?6:3.2,.5);
  puff(e.x,e.y,e.big?16:3,'#7a52b3',e.big?200:110,2,.4);
  if(noDrop)return;
  if(e.champ){dropChest(e,false);note(`击败${e.cfg.n}！`);shake(16);b.hitstop=.14;sfx('boom');}
  if(e===b.boss)dropChest(e,true);
  if(e.type==='burster'&&!e.exploded)explodeBurster(e,true);
  if(e.xp)b.gems.push({x:e.x,y:e.y,v:e.xp,k:e.xp>=20?'big':'xp',fly:false,vx:0,vy:0});
  if(Math.random()<(e.big?1:(b.mod==='kuang'?.21:.07)))b.gems.push({x:e.x+rand(-8,8),y:e.y+rand(-8,8),v:e.big?25:ri(1,3),k:'cry',fly:false,vx:0,vy:0});
  if(e===b.elite){shake(14);b.hitstop=.12;sfx('boom');if(b.kind==='elite')winBattle();}
  if(e===b.boss){shake(22);b.hitstop=.2;sfx('boom');for(let i=0;i<5;i++)setTimeout(()=>{if(battle===b){puff(e.x+rand(-60,60),e.y+rand(-50,50),30,'#21162b',300,6,.7);shake(10);}},i*160);winBattle();}
}
