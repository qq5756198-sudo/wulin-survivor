const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const errs=[];const c=await br.newContext({viewport:{width:1280,height:720}});const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message.slice(0,150)));await q.goto('file://'+process.cwd()+'/g.html');await q.waitForTimeout(1500);
await q.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={zhemei:4};run.level=10;state='map';run.pos={f:4,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');});
for(let i=0;i<14;i++){await q.waitForTimeout(600);await q.evaluate(()=>{const d=document.querySelector('#ui .layer');if(d)clearUI();if(battle){battle.paused=false;player.inv=2;}});}
await q.screenshot({path:'tint57.png'});console.log(await q.evaluate(()=>battle.enemies.filter(e=>!e.dead&&e.charmT>0).length));
console.log('ERR',errs);await br.close();})();
