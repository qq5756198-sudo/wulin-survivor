const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{let d=document.querySelector('.dlg');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 for(const act of [1,2,3])for(const rt of [0,1,2]){
  await p.evaluate(([act,rt])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=rt;run.line={1:rt,2:rt,3:rt};run.bossPick={1:LINES[1][rt].boss,2:LINES[2][rt].boss,3:LINES[3][rt].boss};
    if(act===3){run.act=2;run.base=15;startAct3();}else{run.act=act;run.base=act===2?15:0;NF=act===1?15:10;}},[act,rt]);await dlg();
  await p.evaluate(()=>{clearUI();hurt=()=>{};run.pos={f:NF-1,i:0};computeStats();run.hp=S.maxHp;startBattle('boss');});await dlg();
  await p.evaluate(()=>{for(let k=0;k<200;k++)if(battle&&!battle.paused)updateBattle(1/60);});await dlg();
  const r=await p.evaluate(()=>{const e=battle.boss;if(!e)return 'none';const v=EVIS[e.sk||e.type];const s=SPR[v.w];return [e.name||e.n,e.sk||e.type,v.w,s.fw+'x'+s.fh,'sc',e.sc||1,'r',e.r,'h',e._q&&e._q.h].join(' ');});
  console.log(act,rt,r);await p.screenshot({path:`boss_${act}${rt}.png`});}
 await br.close();})();
