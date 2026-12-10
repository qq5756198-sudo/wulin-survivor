// ================= 开一局新游戏 =================
// 原来是底稿 + v26–v61 共 12 层补丁。标“随机数占位”的几行算出的结果后面会被覆盖，
// 只为让随机数序列和旧版一样、方便对比测试，全部整理完后统一删掉。
function newRun(){
  // 每局统计：上一局没打完就开了新局，按“中途结束”记一笔（v61）
  try{const old=JSON.parse(localStorage.getItem(ST61C)||'null');if(old&&!old.done&&(old.f||0)>=1)st61Finish(old,old.act3?'clear':'quit');localStorage.removeItem(ST61C);}catch(e){wlErr(e,'run.st61');}
  NF=15;
  run={map:genMap(),pos:null,hp:100,maxHpBase:100,level:1,xp:0,crystals:25,skills:{wrench:1},relics:[],
    stat:{dmg:0,cd:0,speed:0,area:0,magnet:0,maxhp:0,armor:0,crit:0},dmgBonus:0,flags:{},dreams:[],systemOn:false,
    kills:0,stolen:[],floorsDone:0,start:Date.now()};run.scenes=sceneOrder();applyMetaStart();
  computeStats();run.hp=S.maxHp;
  run.act=1;run.base=0;
  run.rep={dmg:{},kill:{},max:null,hurt:{},slap:null};                         // 战报（v29）
  run.xm=XM_PICK||0;if(xm()>=6)run.crystals=Math.max(0,run.crystals-30);       // 心魔难度（v29）
  pick(['jianhun','queen','capt']);pick(['gesa','flame','zero']);               // 随机数占位（v35 旧的首领抽签）
  ri(0,2);ri(0,2);                                                              // 随机数占位（v37 旧的每幕故事线）
  run.tbag=[];run.teq=null;run.tch=0;run.tStealQ=[];                           // 夺天（v38）
  ri(0,2);                                                                      // 随机数占位（v42 旧的第三幕故事线）
  // 贯穿三幕的路线（v43）；三条没打通完时，优先抽没打通的
  let k=ri(0,2);
  try{const done=qCleared(),left=[0,1,2].filter(x=>!done.includes(x));if(left.length&&left.length<3&&!left.includes(k))k=pick(left);}catch(e){wlErr(e,'run.route');}
  run.route=k;run.line={1:k,2:k,3:k};
  run.bossPick={1:LINES[1][k].boss,2:LINES[2][k].boss,3:LINES[3][k].boss};
  run.rv=rvPlan();run.elBag={};
  run._v58a1=0;run._v58a2=0;                                                    // 压力层（v58）
  try{run.st61={t0:Date.now(),f:0,sk:{},rl:{}};for(const s of Object.keys(run.skills||{}))if(SK[s]&&s!=='wrench')run.st61.sk[s]=SK[s].n;}catch(e){wlErr(e,'run.st61b');}
}
