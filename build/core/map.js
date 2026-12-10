// ================= 回到地图 =================
// 原来是底稿 + 11 层补丁。回地图之前要先处理的事（开局春秋蝉三选一、路线奇遇、夺天、宿敌战利品……）
// 按原来的先后顺序排在这里，处理完一件就先去那件事，回来再走一遍 showMap。
function showMap(...a){
  MUZ.scr=null;MUZ.won=false;                                          // 配乐：离开商店/篝火（v60）
  for(const id of ['dm','ni','cn'])document.getElementById(id)?.remove(); // 收起战斗里的浮动提示（v49）
  let r;
  if(run&&run.boonDone&&!run.cqDone&&state!=='over'){run.cqDone=true;r=cqPick(()=>showMap(...a));}   // 春秋蝉遗物三选一（v44）
  else{
    let ev=false;
    try{if(run&&state!=='over'&&run.boonDone){const n=actN();if(QEV[n]&&!(run.qev&&run.qev[n])&&run.pos&&gF()>=QFL[n]){state='map';ev=true;r=showQEv();}}}catch(e){wlErr(e,'map.qev');}  // 路线必遇奇遇（v43）
    if(!ev){
      v3Rank();                                                          // 第三幕排名（v42）
      if(run&&run.tStealQ&&run.tStealQ.length&&state!=='over')tStealPick(()=>showMap(...a));   // 夺天：打赢后偷天赋（v38）
      else{r=mapPre(a);try{tMapBtn();}catch(e){wlErr(e,'map.tbtn');}}
    }
  }
  // 手机：地图侧栏抽屉按钮（v49）
  try{const mp=UI.querySelector('.map');if(mp&&!mp.querySelector('#sidebtn')){const bt=document.createElement('div');bt.id='sidebtn';bt.textContent='行囊 ▸';
    bt.onclick=e=>{e.stopPropagation();mp.classList.toggle('sideopen');bt.textContent=mp.classList.contains('sideopen')?'收起 ◂':'行囊 ▸';};mp.appendChild(bt);}}catch(e){wlErr(e,'map.side');}
  return r;
}
function mapPre(a){
  if(run&&run.rvRelic>0&&state!=='over'){rvRelicPick(()=>showMap(...a));return;}            // 宿敌战利品（v37）
  if(run&&run._shopC!=null){qInc('spend',Math.max(0,run._shopC-run.crystals));run._shopC=null;}  // 悬赏：商店花费（v31）
  qCheck();seenSync();
  if(run&&run.rvPending&&state!=='over'){rvFinal(()=>showMap(...a));return;}                 // 宿敌收尾（v30）
  NT.boss.n=run&&run.act===3?'正赛主擂台':A2()?'海选决赛':'虫巢母舰';                          // 首领节点名（v26、v42）
  if(A2()&&run&&!run.boonDone)run.boonDone=true;
  if(A2()&&state!=='story'){const rk=rankOf(run.score2||0);if(rk>(run.rank2||0)){run.rank2=rk;state='story';clearUI();return dialog(RANK_UP[rk],()=>{state='map';showMap();});}}
  // （v19 的“商队被扣”剧情在 v36 已经关掉，这里不再保留）
  return mapBase();
}
