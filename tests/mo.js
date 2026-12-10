const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{let d=document.querySelector('.dlg');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:2,i:0,next:[0]};computeStats();hurt=()=>{};startBattle('battle');});await dlg();
 await p.evaluate(()=>{for(let k=0;k<60;k++)if(!battle.paused){keys['KeyD']=true;updateBattle(1/60);}});await p.waitForTimeout(300);await p.screenshot({path:'mo_run.png',clip:{x:440,y:200,width:400,height:300}});
 console.log(await p.evaluate(()=>[SPR.hero_run._knot.map(k=>k&&k.x+','+k.y).join(' '),SPR.hero_idle._knot.map(k=>k&&k.x+','+k.y).join(' ')].join(' | ')));
 await p.evaluate(()=>{player.dashT=.25;for(let k=0;k<8;k++){player.x+=10;player.dashT=.25;updateBattle(1/60);}});await p.waitForTimeout(100);await p.screenshot({path:'mo_dash.png',clip:{x:440,y:200,width:400,height:300}});
 await p.evaluate(()=>{keys['KeyD']=false;for(let k=0;k<40;k++)updateBattle(1/60);});await p.waitForTimeout(300);await p.screenshot({path:'mo_idle.png',clip:{x:440,y:200,width:400,height:300}});
 // 首领绝招
 await p.evaluate(()=>{clearUI();battle=null;run.pos={f:14,i:0};startBattle('boss');});await dlg();
 await p.evaluate(()=>{for(let k=0;k<200;k++)if(battle&&!battle.paused)updateBattle(1/60);});await dlg();
 await p.evaluate(()=>{msg('绝招 · 母巢风暴！',2.6,true);});await p.waitForTimeout(500);await p.screenshot({path:'mo_cut.png'});
 console.log('ERR',errs);await br.close();})();
