const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;gainRelic('rv_fenzang');run.rvLast={id:Object.keys(RIVALS)[0],act:1};rvRelicPick(()=>{});const n=document.querySelectorAll('#ui .card').length;clearUI();
 const a=v54Rv3Pool();run.relics=run.relics.filter(x=>x!=='rv_fenzang');const b2=v54Rv3Pool();
 // 开局春秋蝉三选一
 run.cqDone=false;run.relics=[];cqPick(()=>{});const c=[...document.querySelectorAll('#ui .card')].map(x=>x.textContent.slice(0,20));return {four:n,a3:a,a3n:b2,cq:c};});
console.log(JSON.stringify(r),errs);await p.waitForTimeout(1200);await p.screenshot({path:'cq_pick.png'});await br.close();})();
