const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const errs=[];
for(const T of [4,5,6,7]){const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
await p.evaluate((T)=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('elite');clearUI();battle.paused=false;for(let k=0;k<220;k++){player.inv=9;updateBattle(1/60);}
  v55Tier=()=>T;const e=battle.elite;e.v55T=99;V55.ta=['laser','测试光束'];V55.tb=['met','测试天坠'];V55.tc=['cross','测试十字'];v55Use(e,'ta');v55Use(e,'tb');v55Use(e,'tc');},T);
for(let i=0;i<14;i++){await p.evaluate(()=>{clearUI();battle.paused=false;for(let k=0;k<5;k++){player.inv=9;run.hp=S.maxHp;updateBattle(1/60);}});await p.waitForTimeout(30);}
await p.screenshot({path:`tier${T}.png`});
// 再跑 6 秒看有没有报错
await p.evaluate(()=>{for(let k=0;k<360;k++){clearUI();battle.paused=false;player.inv=9;run.hp=S.maxHp;updateBattle(1/60);}});await p.close();}
console.log('ERR',errs.slice(0,5));await br.close();})();
