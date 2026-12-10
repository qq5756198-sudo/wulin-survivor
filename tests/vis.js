const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;for(const r of ['cq_yu','cq_jin'])gainRelic(r);run.skills={dugu:3};state='map';run.pos={f:3,i:0,next:[0]};computeStats();startBattle('battle');clearUI();battle.paused=false;
 battle.cqSouls=[{t:20,a:0,k:0},{t:20,a:3,k:0}];battle.rvLy=[{x:player.x+80,y:player.y+40,r:110,t:20}];});
for(let i=0;i<20;i++){await p.evaluate(()=>{clearUI();battle.paused=false;for(let k=0;k<12;k++){player.inv=9;updateBattle(1/60);}if(battle.time>2&&!battle._d){battle._d=1;player.dashT=.2;}});await p.waitForTimeout(40);}
await p.screenshot({path:'vis54.png'});console.log(errs);await br.close();})();
