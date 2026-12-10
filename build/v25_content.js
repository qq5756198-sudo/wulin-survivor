// ================= v25：开局“收拾行囊”十选三 =================
const BOON10=[
  {ic:'晶',n:'只带晶石',d:'获得 90 晶石',a:()=>{run.crystals+=90;return '口袋沉甸甸的。';}},
  {ic:'偶',n:'傀儡帮手',d:'每场战斗开局，一只傀儡替你打 8 秒',a:()=>{run.flags.puppetBuddy=1;return '禾二丫塞给你一只旧傀儡：“它听话，不吃饭。”';}},
  {ic:'书',n:'随机一本功法',d:'随机觉醒一门武功（第 1 重）',a:()=>newSkillMsg('翻开舱底的旧书，')},
  {ic:'遗',n:'舱底的怪东西',d:'获得一件随机外星遗物',a:()=>{const g=gainAlien();return g?`你得到了 ${RELICS[g].n}。`:'只剩 60 晶石。';}},
  {ic:'骨',n:'雪山里冻出来的筋骨',d:'生命上限 +25',a:()=>{run.maxHpBase+=25;computeStats();run.hp=S.maxHp;return '骨头咯咯作响。';}},
  {ic:'私',n:'团长的私房钱',d:'获得 160 晶石，但生命上限 -15',a:()=>{run.crystals+=160;run.maxHpBase-=15;computeStats();run.hp=Math.min(run.hp,S.maxHp);return '团长：“省着点花。”';}},
  {ic:'悟',n:'一夜没睡',d:'多 2 次重新推演，另得 40 晶石',a:()=>{run.rerolls=(run.rerolls||0)+2;run.crystals+=40;return '你把记忆里的招式翻来覆去想了一夜。';}},
  {ic:'丸',n:'一瓶九花玉露丸',d:'每场战斗开局回复 10% 生命',a:()=>{run.flags.bloodSwap=1;return '药香很淡，够用一路。';}},
  {ic:'扳',n:'磨一磨扳手',d:'扳手 +1 重',a:()=>{const lv=gainSkill('wrench',true);return `扳手到了第 ${lv} 重。`;}},
  {ic:'冰',n:'冰洞里带出的冰',d:'每场战斗开局 3 秒无敌，移速 +5%',a:()=>{run.flags.iceGuard=1;run.stat.speed+=.05;return '那块冰一直不化，放在胸口很安心。';}},
];
showBoon=function(){
  if(run&&!run.scrollDone){run.scrollDone=1;return showScroll(()=>showBoon());}
  if(run&&!run.packDone){run.packDone=1;const opts=shuffle(BOON10.slice()).slice(0,3);state='story';
    const el=setUI(`<div class="panel book"><div class="sub" style="letter-spacing:.3em">迫 降 之 后</div><h2>收拾行囊</h2><p>飞船残骸还在冒烟。出发之前，你只来得及带上一样东西。</p>
      <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:3,seal:sealHtml(o.ic,'gold'),name:o.n,desc:o.d})).join('')}</div></div>`,'dim');
    bindCards(el,i=>{opts[i].a();computeStats();showMap();});return;}
  return showMap();};

// ---- 防卡死看门狗：界面空着、战斗不结束时自动接上下一步 ----
let _wdIdle=0;
setInterval(()=>{try{
  const empty=!UI.children.length&&!document.querySelector('.dlg');const b=battle;
  if(state==='battle'&&b&&!b.ended){
    if(b.paused&&empty){_wdIdle++;if(_wdIdle>=2){_wdIdle=0;console.warn('watchdog: resume');b.paused=false;player.needRelease=true;if(b.pendingLv>0)openLevelUp();}return;}
    if(!b.paused&&b.pendingLv>0&&empty){_wdIdle++;if(_wdIdle>=2){_wdIdle=0;console.warn('watchdog: levelup');openLevelUp();}return;}
    if(b.won&&b.wonT>9&&!b.paused&&empty){console.warn('watchdog: end battle');if(b.chest&&!b.chest.opened){openChest();return;}b.pendingLv=0;b.gems=[];b.ended=true;endBattle();return;}
    _wdIdle=0;return;}
  if(['map','reward','event','story'].includes(state)&&empty&&!(b&&state==='story')){_wdIdle++;if(_wdIdle>=3){_wdIdle=0;console.warn('watchdog: map');battle=null;showMap();}return;}
  _wdIdle=0;}catch(e){console.warn('watchdog',e);}},1000);
