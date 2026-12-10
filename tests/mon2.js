const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g2.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;state='map';run.pos=null;computeStats();startBattle('battle');battle.paused=false;});
await p.evaluate(()=>{showSettings&&showSettings();});await p.waitForTimeout(400);
const has=await p.evaluate(()=>!!document.querySelector('#spmon'));await p.screenshot({path:'mon_set.png'});
await p.evaluate(()=>{document.querySelector('#spmon')&&document.querySelector('#spmon').click();clearUI();battle.paused=false;});
for(let i=0;i<30;i++){await p.evaluate(()=>{for(let k=0;k<30;k++){player.inv=9;updateBattle(1/60);}});await p.waitForTimeout(60);}
await p.screenshot({path:'mon_on.png'});console.log('toggle',has,'SET',await p.evaluate(()=>SET.paceMon),errs.slice(0,3));await br.close();})();
