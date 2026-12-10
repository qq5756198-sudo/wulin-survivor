const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();
 for(const [vw,vh,tag] of [[1280,720,'pc'],[844,390,'mb']]){
 const p=await (await br.newContext({viewport:{width:vw,height:vh}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{if(state==='over')return null;let d=document.querySelector('.dlg')||document.querySelector('#ui .card,#ui button');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 for(let k=0;k<3;k++){
  await p.evaluate((k)=>{if(k===0)localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;gainSkill(['dugu','xianglong','tanzhi'][k]);gainRelic('dagou');gainRelic();run.pos={f:3+k*2,i:0};},k);
  await dlg();
  await p.evaluate(()=>{clearUI();computeStats();startBattle('battle');});
  await p.evaluate(()=>{for(let i=0;i<300;i++)if(battle&&!battle.paused)updateBattle(1/60);run.hp=0;try{gameOver();}catch(e){}});
  await p.waitForTimeout(300);
 }
 const info=await p.evaluate(()=>{const S=st61Load();return JSON.stringify({runs:S.runs,best:S.best,sk:Object.keys(S.sk),rl:Object.keys(S.rl).length,recent:S.recent.length,errs:wlErrList().map(r=>r.kind+'|'+r.site+'|'+r.msg+'|'+r.n)});});
 console.log(tag,info);
 await p.waitForTimeout(6000);await p.evaluate(()=>{state='title';CDX_TAB='st';showCodex();});await p.waitForTimeout(400);
 await p.screenshot({path:'st61_'+tag+'.png'});
 await p.evaluate(()=>{wlErr(new TypeError('测试错误 x is undefined'),999);});await p.waitForTimeout(200);
 await p.evaluate(()=>document.getElementById('wlErrDot').click());await p.waitForTimeout(300);
 await p.screenshot({path:'err61_'+tag+'.png'});
 console.log('ERR',errs.slice(0,5));}
 await br.close();})();
