const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{let d=document.querySelector('.dlg');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:2,i:0,next:[0]};computeStats();hurt=()=>{};startBattle('battle');});await dlg();
 await p.evaluate(()=>{for(let k=0;k<150;k++)if(!battle.paused)updateBattle(1/60);});
 await p.evaluate(()=>{clearUI();battle.pendingLv=0;battle.paused=false;keys['KeyD']=true;});await p.waitForTimeout(2600);await dlg();await p.evaluate(()=>{clearUI();battle.paused=false;player.dashT=.3;});
 for(let k=0;k<6;k++){await p.waitForTimeout(34);}
 const n=await p.evaluate(()=>[state,battle&&battle.paused,player.dashT,(player._ghosts||[]).length]);console.log(n);
 await p.screenshot({path:'mo_dash.png'});
 console.log('ERR',errs);await br.close();})();
