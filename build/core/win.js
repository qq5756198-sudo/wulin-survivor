// ================= 打赢一场 =================
// 原来是底稿 + 12 层补丁。前半段是“先处理再判胜”的检查，后半段是赢了之后的各种奖励和反应，都按原来的先后顺序。
function winBattle(){
  const b=battle;
  try{if(b&&!b.won&&run){const e=b.rival;if(e&&!e.dead&&b.kind!=='boss'&&R('rv_zhuihun'))run.rvLeft={id:e.rvId,pct:Math.max(.3,e.hp/e.maxHp)};}}catch(e){wlErr(e,'win.zhuihun');}  // 追魂令（v54）
  const was=b&&b.won;
  // 精英层：限时没到、宿敌还没打倒，就不能提前过关（v48）
  if(b&&!b.won&&b.kind==='elite'&&!b.earlyOk&&b.dur&&b.time<b.dur&&b.rvDueF&&!b.rvBeat)return;
  // 时间到了宿敌还站着：他走人，没有战利品（v48）
  try{if(b&&!b.won&&b.kind!=='boss'&&run){const e=b.rival;
    if(e&&!e.dead&&!b.rvWin){const c=RIVALS[e.rvId]||{n:'宿敌'};b.rvWin=1;e.dead=true;e.hp=0;puff(e.x,e.y,30,'#aaa',260,4,.6);
      council(c.n,pick(['时间到了。这层算你运气好。','今天先到这儿。下一层，再算！','别走！……算了，下一层我等你。']));note(`${c.n}没打完就走了，这次没有宿敌战利品`,'#ff9a72');if(b.wg)rvWagerFail(b,'时间到了');}}}catch(e){wlErr(e,'win.rvleave');}
  // 第三幕六阶首领倒下：七阶亲自下场，这一场还没完（v46）
  if(b&&!b.won&&A3()&&b.kind==='boss'&&!b.st7&&b.boss&&b.boss.b3&&!B3[b.boss.b3].b7){b.st7=1;try{start7();return;}catch(e){wlErr(e,'win.start7');}}
  if(b&&!b.won&&b.shBeacon)b.crystals=(b.crystals||0)+60;          // 神坛信标（v29）
  if(b){b.bz=[];if(b.boss)b.boss.chg=null;}                          // 清掉危险区和蓄力（v23）
  // —— 判胜（底稿）——
  if(b.won)return;b.won=true;b.wonT=0;slapWin();stampFx('胜');if(b.champ&&!b.champ.dead)msg(`${b.champ.cfg.n}逃走了，宝箱没拿到`,2.8);b.hz=[];
  for(const e of b.enemies)if(!e.dead)setTimeout(()=>{if(battle===b)killEnemy(e,true);},rand(0,600));
  b.ebul=[];b.lasers=[];
  // —— 赢了之后 ——
  // 观众和主持人的反应（v19）
  if(b.kind!=='boss'){
    const delay=b.slap?2400:500;let who=null,t=null;
    const mids=b.morphIds||[];
    if(mids.length&&(b.kind==='elite'||(b.champ&&b.champ.dead))){[who,t]=MORPH_REACT[mids[mids.length-1]]||[];}
    else if(b.hp0!=null&&b.hpMin>=b.hp0-.5&&b.floor>=2){who=HOST19;t=pick(['三阶选手，零损伤。记录员，再核对一遍。','……零损伤。这一场的数据，单独存档。','一滴血都没掉？谁给他评的三阶？']);}
    else if(b.lowSeen&&b.cbSeen){who='禾二丫';t=pick(['吓死我了！下次别让我看这种！','我刚才连遗书都想好了……你就不能打得轻松点？']);}
    if(who)setTimeout(()=>council(who,t),delay);
    if(b.kind==='elite'&&Math.random()<.5)setTimeout(()=>{if(battle===b)note('光幕闪了一下。','#f0e6ff');},900);
  }
  // 第二幕海选积分（v26）
  if(A2()&&b.kind!=='boss'){
    let n=b.kind==='elite'?15:8,why=[];if(b.hpS!=null&&run.hp>=b.hpS-S.maxHp*.12){n+=4;why.push('几乎没受伤');}if(b.champ&&b.champ.dead){n+=5;why.push('打死异种');}
    run.score2=(run.score2||0)+n;setTimeout(()=>{if(battle===b)note(`海选积分 +${n}${why.length?'（'+why.join('、')+'）':''}`,'#ffd070');},900);
    if((run.rank2||0)>=2)b.crystals=Math.round(b.crystals*1.2)+6;
    dm(DM2.win,2);}
  // 名册悬赏（v31）
  if(b.lastHurtT==null)qInc('nohit');if(run.hp<S.maxHp*.1)qInc('lowwin');
  if(b.shr)qInc('shr',b.shr.filter(o=>o.done).length);setTimeout(qCheck,400);
  try{if(R('v4_lu'))run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.08);}catch(e){wlErr(e,'win.lu');}   // 鹿角（v44）
  // 江湖悬念的进度（v47）
  try{if(b.kind==='elite'){if(!b.hurtAny)run.eliteNoHit=1;if(!b.dashUsed)run.eliteNoDash=1;}
    if(b.kind==='boss'&&b.time<180)run.bossFast=1;if(b.kind==='boss'&&b.boss&&b.boss.b7)run.b7win=b.boss.b3;if(b.kind==='boss'&&run.act===2)run.a2win=1;xnCheck();}catch(e){wlErr(e,'win.xn');}
  // 春秋蝉遗物（v54）
  try{if(run){
    if(run.cqHunN>0&&R('cq_hun')){run.cqHunN--;note(run.cqHunN?`混沌经：还要熬 ${run.cqHunN} 场`:'混沌经：经脉通了，伤害永久 +25%','#c0a0ff');}
    if(R('cq_li')){const g=Math.min(60,Math.round((run.crystals||0)*.1));if(g>0){run.crystals+=g;note(`利钱袋：利息 +${g} 晶石`,'#ffd23c');}}
    if(R('cq_tian')&&b.cqTian==='凶'){run.crystals+=100;note('天机签·凶：熬过去了，+100 晶石','#ffd23c');}}}catch(e){wlErr(e,'win.cq');}
}
