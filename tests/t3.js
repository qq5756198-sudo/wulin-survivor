const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{let d=document.querySelector('.dlg')||document.querySelector('#ui .card,#ui button');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(15);}};
 for(const rt of [0,1,2]){
 await p.evaluate(rt=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=rt;run.line={1:rt,2:rt,3:rt};run.bossPick={1:LINES[1][rt].boss,2:LINES[2][rt].boss,3:LINES[3][rt].boss};run.rv=rvPlan();hurt=()=>{};run.qev={1:1,2:1,3:1};},rt);
 const out=[];
 for(const f of [1,2,3,4,5,6,8,9,10,13,14,16,17,18,20,24,26,27,28,30,33,34]){
  if(f===16)await p.evaluate(()=>{clearUI();battle=null;startAct2();});if(f===26)await p.evaluate(()=>{clearUI();battle=null;startAct3();});await dlg();
  await p.evaluate(f=>{clearUI();state='map';run.pos={f:f-run.base-1,i:0};computeStats();run.hp=S.maxHp;startBattle(f%4===0?'elite':'battle');},f);await dlg();
  let nm='-';for(let s=0;s<6;s++){nm=await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused&&!battle.won)updateBattle(1/60);const e=battle.rival;return e?e.name+'['+(e.tal||[]).length+']':'-';});await dlg();if(nm!=='-')break;}
  await p.evaluate(()=>{const e=battle.rival;if(e&&!e.dead){e.hp=1;dmgEnemy(e,999999,0,0,0);}for(let k=0;k<30;k++)if(!battle.paused)updateBattle(1/60);});await dlg();
  out.push(f+':'+nm);await p.evaluate(()=>{battle.won=true;battle=null;clearUI();state='map';});
  const h=await p.evaluate(()=>{let h='';if(run.rvPending){rvFinal(()=>{});h+=(UI.querySelector('h2')||{}).innerText;UI.querySelector('.card').click();}while(run.rvRelic>0){rvRelicPick(()=>{});h+='|'+(UI.querySelector('h2')||{}).innerText+'('+UI.querySelectorAll('.card').length+')';const c=UI.querySelector('.card');if(c)c.click();else clearUI();}return h;});if(h)out.push('['+h+']');
 }
 console.log('RT',rt,out.join(' '));}
 console.log('ERR',errs.slice(0,5));await br.close();})();
