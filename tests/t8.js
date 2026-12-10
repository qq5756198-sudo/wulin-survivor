const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();for(const [w,h] of [[844,390],[1280,720]]){const p=await (await br.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900})).newPage();
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();run.rv.who={1:'ting'};run.rv.id='ting';
   state='map';run.pos={f:4,i:0};computeStats();startBattle('battle');});for(let i=0;i<40;i++){await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d)d.click();});await p.waitForTimeout(30);}await p.evaluate(()=>{clearUI();battle.paused=false;rvWagerAsk(battle);});
 await p.waitForTimeout(800);await p.screenshot({path:`s_wager_${w}.png`});await p.close();}await br.close();})();
