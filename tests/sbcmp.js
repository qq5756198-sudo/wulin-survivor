// 各种情况下开打一场，记下战场和存档状态，给整理“开打一场”时对比用
// 用法：node sbcmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{const res=[];const log=[];window.note=t=>log.push('N:'+t);window.council=(w,t)=>log.push('C:'+w+':'+t);window.msg=t=>log.push('M:'+t);window.dm=(a)=>log.push('D:'+JSON.stringify(a));
  const ST=window.setTimeout;
  const cases=[];
  for(const act of [1,2,3])for(const kind of ['battle','elite','boss'])for(const fl of [2,5,9])cases.push([act,kind,fl,{}]);
  const ex=[{flags:{jyScroll:1,bloodSwap:1,iceGuard:1,puppetBuddy:1,wanxiang:1}},{flags:{cageWeld:1},rank2:2},{relics:['hulu','tongxing','q_egg3','z3_cell','rv_yuxing','cq_tian','cq_tui','cq_hua','cq_lun','rv_touzi','rv_jijiang']},{cqHuang:3},{v58pC:'next'},{ultSave:40,ultClock:null},{rvKneel:1}];
  for(const act of [1,2,3])for(const kind of ['battle','elite','boss'])for(const o of ex)cases.push([act,kind,4,o]);
  for(const [act,kind,fl,o] of cases){log.length=0;localStorage.clear();
    __seed(4);startRun();clearUI();run.boonDone=1;run.cqDone=1;
    if(act===2){run.act=2;run.base=15;NF=10;run.map=genMap();}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
    if(o.flags)Object.assign(run.flags,o.flags);if(o.relics)run.relics.push(...o.relics);for(const k of ['rank2','cqHuang','v58pC','ultSave'])if(k in o)run[k]=o[k];if('ultClock' in o)run.ultClock=o.ultClock;
    if(o.rvKneel){const v=rvActPlan();if(v&&v.who){const a=run.act||1;const id=v.who[a]||Object.keys(RIVALS)[0];v.who[a]=id;v.wc=v.wc||{};v.wc[id]=3;run.rvKn={};}else log.push('NOPLAN');}
    run.pos={f:fl,i:0,next:[0]};computeStats();battle=null;
    const tm=[];window.setTimeout=(f,d)=>{tm.push([d||0,tm.length,f]);return 0;};
    __seed(11+fl);let err='';try{startBattle(kind);}catch(e){err='ERR '+e.message;}
    tm.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const nT=tm.length;for(const [d,i,f] of tm.slice())try{f();}catch(e){log.push('TERR '+e.message);}
    window.setTimeout=ST;
    const b=battle||{};const pick=o=>{const r={};for(const k of Object.keys(o).sort()){const v=o[k];if(typeof v==='function')continue;if(Array.isArray(v))r[k]=v.length;else if(v&&typeof v==='object')r[k]=Object.keys(v).length;else r[k]=typeof v==='number'?Math.round(v*1000)/1000:v;}return r;};
    res.push([act,kind,fl,JSON.stringify(o),err,state,nT,JSON.stringify(pick(b)),JSON.stringify(b.skillT),JSON.stringify({hp:Math.round(run.hp*100)/100,lv:run.level,cr:run.crystals,un:run.ultNeed,uc:run.ultClock,f:run.flags,pc:run.v58pC,e0:run.v58e0,inv:player&&player.inv,pre:typeof BOSS_PRE!=='undefined'&&BOSS_PRE[0]}),log.join('/'),(UI.innerHTML||'')+(o.rvKneel?'|KN'+JSON.stringify(run.rvKn)+(typeof rvKneelNeed==='function'?rvKneelNeed():''):'').replace(/data:image[^"')]+/g,'IMG').slice(0,400)].join(' | '));}
  return res;});
 fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));console.log(out.length,'cases, errs',errs.slice(0,3));await br.close();})();
