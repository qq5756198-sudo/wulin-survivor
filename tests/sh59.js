const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();for(const [w,h,tag] of [[1280,720,'pc'],[844,390,'mb']]){const p=await (await br.newContext({viewport:{width:w,height:h},hasTouch:tag==='mb'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={wrench:1,dugu:4,zhemei:3,xianglong:4};run.pos={f:3,i:0};computeStats();startBattle('battle');clearUI();battle.paused=false;
   });
 for(let i=0;i<40;i++){const t=await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d){d.click();return 1;}return 0;});if(!t)break;await p.waitForTimeout(30);}
 await p.evaluate(()=>{clearUI();const _r=Math.random;Math.random=()=>0.3;try{battle.pendingLv=1;openLevelUp();}finally{Math.random=_r;}});
 await p.waitForTimeout(700);await p.screenshot({path:`fu59_${tag}.png`});
 await p.evaluate(()=>{clearUI();run.skills.tanzhi=5;v57UltPanel('tanzhi');});await p.waitForTimeout(700);await p.screenshot({path:`bz59_${tag}.png`});console.log(tag,errs);}
 await br.close();})();
