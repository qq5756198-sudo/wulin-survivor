const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
for(const id of ['cq_tui','cq_lun','cq_hua']){
const r=await p.evaluate((id)=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;gainRelic(id);state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('battle');clearUI();battle.paused=false;
 for(let k=0;k<400;k++){player.inv=9;updateBattle(1/60);}player.inv=0;run.hp=10;let go=0;const _g=gameOver;window.gameOver=function(){go++;};
 const out=[];try{hurt(500);}catch(e){out.push('E '+e.message);}out.push('hp '+run.hp+' state '+state+' go '+go+' cqTui '+battle.cqTui);
 // 第二次（每场一次）
 for(let k=0;k<200;k++)updateBattle(1/60);player.inv=0;run.hp=10;try{hurt(500);}catch(e){}out.push('2nd hp '+run.hp+' go '+go);
 gameOver=_g;return out.join(' | ');},id);console.log(id,r);}
console.log(errs);await br.close();})();
