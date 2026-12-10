const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
await p.reload();await p.waitForTimeout(1500);
// 截图：安全区 + 十字斩 + 天坠
await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('elite');clearUI();battle.paused=false;for(let k=0;k<220;k++){player.inv=9;updateBattle(1/60);}
  const e=battle.elite;V55.t1=['safe','x'];V55.t2=['laser','y'];v55Use(e,'t1');v55Use(e,'t2');V55.t3=['met','z'];v55Use(e,'t3');});
for(let i=0;i<14;i++){await p.evaluate(()=>{clearUI();battle.paused=false;for(let k=0;k<5;k++){player.inv=9;updateBattle(1/60);}});await p.waitForTimeout(40);}
await p.screenshot({path:'sk55.png'});console.log('ERR',errs.slice(0,5));await br.close();})();
