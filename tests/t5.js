const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,4).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{let d=document.querySelector('.dlg')||document.querySelector('#ui .card,#ui button');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(15);}};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();hurt=()=>{};run.qev={1:1,2:1,3:1};});
 await p.evaluate(()=>{clearUI();battle=null;startAct3();});await dlg();
 for(const f of [26,27,28]){
 await p.evaluate(f=>{clearUI();state='map';run.pos={f:f-run.base-1,i:0};computeStats();run.hp=S.maxHp;startBattle('battle');},f);await dlg();
 for(let s=0;s<40;s++){const r=await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused&&!battle.won)updateBattle(1/60);return !!battle.rival;});await dlg();if(r)break;}
 const r=await p.evaluate(()=>{const b=battle,e=b.rival;const o={tal:e.tal.join(','),hp:e.hp};e.hp=1;dmgEnemy(e,999999,0,0,0);o.after=[e.hp,e.dead];for(let k=0;k<60;k++)if(!b.paused)updateBattle(1/60);o.after2=[e.hp,e.dead,b.rvWin,run.rvRelic,!!run.rv3,b.paused];o.ui=(UI.innerText||'').slice(0,80);return o;});
 console.log(f,JSON.stringify(r));await p.evaluate(()=>{if(battle)battle.won=true;battle=null;clearUI();state='map';run.rvRelic=0;});}
 console.log(errs.slice(0,4));await br.close();})();
