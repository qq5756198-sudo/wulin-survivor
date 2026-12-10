// 各种打赢场景调用 winBattle，等计时器走完，记下结果，给整理“打赢一场”时对比用
// 用法：node wincmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const out=[];
 const cases=[['battle',1,{}],['elite',1,{}],['elite',1,{early:1}],['elite',1,{rv:1}],['battle',1,{rv:1}],['battle',1,{rv:1,zh:1}],['battle',2,{}],['elite',2,{rank:2}],['battle',2,{champ:1}],
  ['boss',1,{}],['boss',2,{}],['boss',3,{}],['battle',3,{rv:1}],['elite',3,{nohit:1}],['battle',1,{relics:['v4_lu','cq_hun','cq_li','cq_tian'],tian:1}],['battle',1,{beacon:1,lowhp:1}],['battle',2,{nohit:1,floor:5}]];
 for(const [kind,act,o] of cases){
  const r=await p.evaluate(async([kind,act,o])=>{localStorage.clear();const log=[];window.note=(t)=>log.push('N:'+t);const oc=window.council;window.council=(w,t)=>log.push('C:'+w+':'+t);window.msg=t=>log.push('M:'+t);
   __seed(4);startRun();clearUI();run.boonDone=1;run.cqDone=1;
   if(act===2){run.act=2;run.base=15;NF=10;run.map=genMap();}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
   if(o.rank)run.rank2=o.rank;if(o.relics){run.relics.push(...o.relics);run.cqHunN=3;run.crystals=300;}
   state='map';run.pos={f:o.floor||3,i:0,next:[0]};computeStats();startBattle(kind);for(let i=0;i<60;i++)updateBattle(1/60);
   const b=battle;if(!b)return 'nobattle';
   if(o.rv&&!b.rival){try{rvSpawn&&rvSpawn();}catch(e){}}
   if(o.rv)b.rvDueF=1;if(o.early)b.earlyOk=1;if(o.zh){run.relics.push('rv_zhuihun');}
   if(o.beacon)b.shBeacon=1;if(o.lowhp)run.hp=S.maxHp*.05;if(o.tian)b.cqTian='凶';if(o.nohit){b.lastHurtT=null;b.hpMin=b.hp0;}
   if(o.champ&&b.champ){b.champ.dead=true;}
   if(kind==='boss'&&b.boss){b.boss.hp=0;}
   __seed(7);let err='';try{winBattle();}catch(e){err='ERR '+e.message;}
   const s1=JSON.stringify({won:b.won,st7:b.st7,cr:b.crystals,rvWin:b.rvWin,bz:b.bz&&b.bz.length});
   await new Promise(r=>setTimeout(r,3000));
   window.council=oc;
   return [kind,act,JSON.stringify(o),err,s1,state,(battle===b),b.enemies.filter(e=>!e.dead).length,JSON.stringify({hp:Math.round(run.hp),cr:run.crystals,s2:run.score2,rl:run.rvLeft,en:run.eliteNoHit,ed:run.eliteNoDash,bf:run.bossFast,b7:run.b7win,a2:run.a2win,hun:run.cqHunN,q:run.qp||run.quest||null}),log.join('/')].join(' | ');},[kind,act,o]);
  out.push(r);}
 fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));console.log(out.length,'cases, errs',errs.slice(0,3));await br.close();})();
