// ================= 开打一场 =================
// 原来是底稿 + 13 层补丁。顺序：宿敌跪服检查 → 首领开场白 → 偷天换日充能 → 底稿 → 各层开场效果。
function startBattle(kind){
  // 首领战前宿敌要先跪服：先演跪服，演完才真正开打；后面几层开场效果照旧立刻跑（v48）
  if(kind==='boss'&&run&&rvKneelNeed()){const r=rvKneel(()=>sbCore(kind));sbAfter(kind);return r;}
  sbCore(kind);
  const b=battle;
  try{if(b&&kind!=='boss'&&rvWith(()=>rvDue())){b.rvDueF=1;b.rvWatch=1;const v=rvActPlan(),m=(v.mc&&v.mc[v.id])||0;if(m>=1&&Math.random()<.55)b.rvWgAsk=1;}
    if(b&&R('rv_yuxing'))healPct(.1);}catch(err){wlErr(err,'sb.rv');}
  sbAfter(kind);
}
// 真正开打（底稿和 v23–v43 的开场效果）
function sbCore(kind){
  if(kind==='boss'&&run&&run.act!==2){const k=bPick(1);setArr(BOSS_PRE,BX[k]?BX[k].pre:BOSS_PRE0);}   // 首领开场白（v35）
  run.ultNeed=ultNeed0();                                                                                // 偷天换日充能（v28）
  // —— 底稿 ——
  const f=gF();
  battle={kind,floor:f,time:0,dur:kind==='battle'?38+DF(f)*2.6:1e9,enemies:[],atks:[],ebul:[],gems:[],parts:[],nums:[],decals:[],ghosts:[],lasers:[],
    spawnT:0,skillT:{},skillCd:{},flashes:[],orbAng:0,auraT:0,won:false,wonT:0,paused:false,kills:0,crystals:0,shake:0,hitstop:0,msgs:[],stamp:null,wave:false,slow:1,pendingLv:0,boss:null,elite:null,time0:0};
  player={x:0,y:0,vx:0,vy:0,fx:1,fxT:1,phase:0,inv:1,dashT:0,dashCd:0,dx:1,dy:0,pose:null,ghostT:0,imgT:0,faceLock:0,hurtT:0,needRelease:true,
    rib:[makeRibbon(8,8,5,'#c0392b'),makeRibbon(6,7,4,'#c0392b')],hair:makeRibbon(7,7,4,'#b0302a')};
  for(const rb of [...player.rib,player.hair])for(const p of rb.pts){p.x=p.px=0;p.y=p.py=-5;}
  cam.x=0;cam.y=0;
  dmSync();startV12();slapStart();sceneStory();if(R('hulu'))healPct(.2);if(R('tongxing'))player.inv=3;
  if(run.flags.wanxiang)run.hp=Math.max(1,run.hp-S.maxHp*.08);
  for(const k in run.skills)battle.skillT[k]=.4+Math.random()*.4;
  state='battle';fadeFx('battle');clearUI();
  if(kind==='battle')msg(f===1?SCENES[0].m[0]:pick(sceneOf(f).m),3.2);
  if(kind==='elite'){msg('精英擂台：一只噬星族统领盯上了你',3);battle.time0=0;}
  if(kind==='boss'&&run.act===3){boss3Start();}else if(kind==='boss'&&run.act===2){boss2Start();}
  else if(kind==='boss'){
    battle.paused=true;
    dialog(BOSS_PRE,()=>{battle.paused=false;player.needRelease=true;spawnBoss();msg('首领：虫巢母舰 · 舰魂',3);});
  }
  // —— 开场效果 ——
  if(run.flags.jyScroll&&battle)run.hp=Math.max(1,run.hp-S.maxHp*.05);   // 九阴残卷代价（v23）
  {const b=battle;if(b&&run){                                                              // 奇遇留下的效果（v24）
    if(run.flags.bloodSwap)healPct(.1);if(run.flags.iceGuard)player.inv=Math.max(player.inv,3);
    if(run.flags.puppetBuddy&&kind!=='boss')setTimeout(()=>{if(battle!==b)return;const p=player,e=spawnEnemy('shell',p.x+40,p.y);charm(e,8,1.5);e.puppet=1;note('戏班的傀儡跳出来替你打','#7fe8c4');},1500);}}
  {const b=battle;if(b&&A2()){                                                              // 第二幕（v26）
    b.hpS=run.hp;b.hz=b.hz||[];
    if(kind==='battle')b.dur=Math.min(b.dur,58+(DF(b.floor)-10)*2.4);
    if(run.flags.cageWeld&&kind!=='boss'){b.weld=true;run.flags.cageWeld=0;}
    if((run.rank2||0)>=2&&kind!=='boss')healPct(.10);
    const si=sceneIdx(b.floor),hz=HAZ2[si];if(hz&&kind!=='boss'){b.haz=hz;b.hazT=hz.t*.8;setTimeout(()=>{if(battle===b&&!b.won)note('场景机关：'+hz.n,'#ff9a72');},3800);}}}
  {const b=battle;if(b){b.ult=Math.max(b.ult||0,run.ultSave||0);b.surge=null;}}if(run.ultClock==null)run.ultClock=0;computeStats();   // 偷天换日存量（v28）
  {const b=battle;if(b&&A3()){                                                              // 第三幕场景（v42）
    const si=sceneIdx(b.floor);if(si===27&&kind!=='boss'){const a=rand(0,6.28);b.bh3={x:Math.cos(a)*300,y:Math.sin(a)*220,r:56};}if(si===29&&kind!=='boss')b.edge3={x:0,y:0,R:700};
    if(R('z3_cell'))healPct(.15);b.ph3=[];}}
  try{if(R('q_egg3')&&run)healPct(.10);}catch(e){wlErr(e,'sb.egg');}       // 护身蛋（v43）
}
// 开场后的提示和遗物（v48–v61）。首领战前跪服时也会立刻跑一遍（和原来一样）
function sbAfter(kind){
  try{const b=battle;if(b&&kind==='elite'&&b.kind==='elite'){b.dur=Math.round(60+DF(b.floor)*2.5);
    setTimeout(()=>{if(battle===b)note(`限时 ${b.dur} 秒：打倒精英提前过关，超时它会跑`,'#ffd23c');},1500);}}catch(err){wlErr(err,'sb.elite');}
  try{const b=battle;if(b&&run){                                            // 春秋蝉和宿敌遗物（v54）
    if(run.cqHuang>0){const n=run.cqHuang;run.cqHuang=0;run.level+=n;b.pendingLv=(b.pendingLv||0)+n;note(`黄粱一梦：梦里练了 ${n} 级`,'#ffd890');}
    if(R('cq_tian')){const x=Math.random(),k=x<.3?'大吉':x<.55?'中吉':x<.8?'小吉':'凶';b.cqTian=k;
      if(k==='中吉')run.hp=S.maxHp;if(k==='小吉')run.crystals+=60;
      setTimeout(()=>{if(battle===b)msg(`天机签 · ${k}：${{大吉:'本层伤害 +30%',中吉:'生命回满',小吉:'+60 晶石',凶:'本层小怪更硬，打赢多拿 100 晶石'}[k]}`,3,true);},900);}
    if(b.rvDueF&&R('rv_touzi'))b.rvWgAsk=1;
    if(b.rvDueF&&R('rv_jijiang'))b.rvAt=3;}}catch(err){wlErr(err,'sb.cq');}
  try{const b=battle;if(b&&run){const L=[];if(R('cq_tui'))L.push('蝉蜕');if(R('cq_hua'))L.push('化蝶');if(R('cq_lun')&&!run.cqLun)L.push('轮回印');
    if(L.length)setTimeout(()=>{if(battle===b)note(`保命就绪：${L.join('、')}（倒下时自动触发）`,'#9fffd0');},1600);}}catch(e){wlErr(e,'sb.save');}
  try{const b=battle;if(b&&run){                                            // 故事线压力层和彩蛋（v58）
    if(run.v58pC==='next'&&kind!=='boss'){run.v58pC=gF();b.v58wr=1;setTimeout(()=>{if(battle===b)council('渊衡族书记员','本场，只准用随身器械。');note('只准用扳手：扳手伤害 ×3，受到伤害 -25%','#ffd23c');},900);}
    if(actN()===2&&v58Has(0)&&!run.v58e0){run.v58e0=1;setTimeout(()=>{if(battle===b)dm(['【四阶】上次全天穹直播的那个三阶，又来了','【五阶】就是他？','【禾星】主播还是二丫吗！'],3);},2500);}
    if(actN()===2&&routeK()!==2&&v58Has(2)&&!run.v58e2){run.v58e2=1;setTimeout(()=>{if(battle===b)council('机械族裁判','（朝你微微欠了欠身）……上一次的判决，我们复核过了。');},4000);}
    if(Math.random()<.12){setTimeout(()=>{if(battle===b)dm([pick(V58DM)],1);},6000);}}}catch(err){wlErr(err,'sb.v58');}
  try{st61Touch();}catch(e){wlErr(e,'sb.st');}                              // 每局统计（v61）
}
