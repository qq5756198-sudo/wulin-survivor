// ================= 学武功、拿遗物 =================
// 原来 gainSkill 是底稿 + 3 层补丁，gainRelic 是底稿 + 8 层补丁（其中 4 层各自重写过一遍随机抽遗物，只有最后一层生效）。
function gainSkill(id,silent){
  const isNew=!run.skills[id];
  if(run.skills[id]){if(run.skills[id]<SK[id].max)run.skills[id]++;}
  else run.skills[id]=1;
  computeStats();
  if(battle&&!silent)battle.skillT[id]=0;
  const lv=run.skills[id];
  // 剑类武功第一次出现时的一句旁白（v19）
  if(isNew&&['dugu','yunv','liumai'].includes(id)){const t=`他下意识握紧扳手，${SK[id].n}从扳手上走了出来。`;if(battle)setTimeout(()=>note(t,'#ffd0a0'),300);}
  // 练到五重：排进“变招三选一”的队列（v57/v59）
  try{if(lv>=5&&SK[id]&&SK[id].max>=5&&id!=='wrench'){run.v57u=run.v57u||{};if(!run.v57u[id]){run.v57q=run.v57q||[];if(!run.v57q.includes(id))run.v57q.push(id);}}}catch(e){wlErr(e,'gain.v57');}
  // 每局统计（v61）
  try{const c=st61Cur();if(c&&id&&run.skills[id]&&!c.sk[id]&&SK[id])c.sk[id]=SK[id].n;st61Touch();}catch(e){wlErr(e,'gain.st61');}
  return lv;
}
// 普通遗物池：不含已有的、没解锁的、北冥、春秋蝉（只在开局给）、宿敌遗物（只从宿敌掉）、路线信物，第三幕遗物只在第三幕出现
function relicPool(){return Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&r!=='beiming'&&!(typeof CQ!=='undefined'&&CQ.includes(r))&&!RVR.includes(r)&&!(typeof QALL!=='undefined'&&QALL.includes(r))&&(A3()||!RELICS3.includes(r)));}
function gainRelic(id){
  const n0=guN();let g;
  if(!id&&run){const pool=relicPool();if(pool.length)id=pick(pool);else{run.crystals+=60;g=null;}}
  if(g!==null){
    if(R(id)){run.crystals+=50;g=null;}
    else{run.relics.push(id);computeStats();relicToast(id);g=id;}
    if(g==='cq_ji')cqJi();
  }
  try{if(g==='cq_hun')run.cqHunN=3;if(g==='cq_huang')run.cqHuang=4;if(g==='cq_yong'||g==='cq_hua'||g==='cq_zhong')computeStats();}catch(e){wlErr(e,'gain.v54');}
  // 古痕集齐 5 / 10 件时的共鸣提示（v58）
  try{const n=guN();
    if(n>n0&&(n===5||n===10))setTimeout(()=>{const t=n===5?'古痕共鸣（5 件）：伤害 +10%。……有一个人，曾经从这里一路打上去。':'古痕共鸣（10 件）：伤害再 +15%。……他打穿的，不止一层。';
      if(state==='battle'&&battle&&!battle.paused)note(t,'#ffe6a0');else toast(t);},900);}catch(e){wlErr(e,'gain.v58');}
  try{const c=st61Cur();if(c&&g&&RELICS[g])c.rl[g]=RELICS[g].n;st61Touch();}catch(e){wlErr(e,'gain.st61r');}
  return g;
}
