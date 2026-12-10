const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 p.on('console',m=>{if(m.type()==='error')errs.push('C:'+m.text().slice(0,200));});
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async(log)=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{const h=(UI.querySelector('h2')||{}).innerText||'';let d=document.querySelector('.dlg')||document.querySelector('#ui .card,#ui button');if(!d)return null;d.click();return h||'dlg';});if(!t)break;if(log&&t!=='dlg')log.push('<'+t+'>');await p.waitForTimeout(15);}};
 for(const rt of [0,1,2]){
 await p.evaluate(rt=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=rt;run.line={1:rt,2:rt,3:rt};run.bossPick={1:LINES[1][rt].boss,2:LINES[2][rt].boss,3:LINES[3][rt].boss};run.rv=rvPlan();hurt=()=>{};run.qev={1:1,2:1,3:1};},rt);
 const out=[];
 for(const f of [1,2,3,4,5,6,8,9,10,13,14,15,16,17,18,20,24,25,26,27,28,30,33,34,35]){
  if(f===16)await p.evaluate(()=>{clearUI();battle=null;startAct2();});if(f===26)await p.evaluate(()=>{clearUI();battle=null;startAct3();});await dlg();
  const lg=[];
  await p.evaluate(f=>{clearUI();state='map';run.pos={f:f-run.base-1,i:0};computeStats();run.hp=S.maxHp;startBattle(f%5===0?'boss':f%4===0?'elite':'battle');},f);await dlg(lg);
  if(f%5===0){out.push(f+':BOSS'+lg.join(''));await p.evaluate(()=>{battle=null;clearUI();state='map';});continue;}
  let nm='-';for(let s=0;s<40;s++){nm=await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused&&!battle.won)updateBattle(1/60);if(!battle)return "NOB";const e=battle.rival;return e?e.name+'['+(e.tal||[]).length+'|'+(e.cfg.ab.length)+'|'+Math.round(e.maxHp)+'@'+Math.round(battle.time)+']':'-';});await dlg(lg);if(nm!=='-')break;}
  for(let k=0;k<3;k++){await p.evaluate(()=>{for(let k=0;k<60;k++)if(battle&&!battle.paused&&!battle.won)updateBattle(1/60);});await dlg(lg);}
  const wg=await p.evaluate(()=>{if(!battle)return "NOB";const e=battle.rival;const tl=e&&e.tal?e.tal.map(k=>TAL[k].t).join(''):'';if(e&&!e.dead){e.hp=1;dmgEnemy(e,999999,0,0,0);}for(let k=0;k<120;k++)if(battle&&!battle.paused)updateBattle(1/60);return (battle.wg?('W:'+battle.wg.k+'='+battle.wg.ok):'')+' '+tl+(battle.won?' won':' notwon');});await dlg(lg);
  out.push(f+':'+nm+wg+lg.join(''));await p.evaluate(()=>{if(battle)battle.won=true;battle=null;clearUI();state="map";});
  const h=await p.evaluate(()=>{let h='';while(run.rvRelic>0){rvRelicPick(()=>{});h+='|'+[...UI.querySelectorAll('.card .name')].map(x=>x.innerText).join(',');const c=UI.querySelector('.card');if(c)c.click();else clearUI();}return h;});if(h)out.push('['+h+']');
 }
 console.log('RT',rt,out.join('\n'));console.log('relics',await p.evaluate(()=>run.relics.filter(r=>r.startsWith('rv_')).join(',')),await p.evaluate(()=>JSON.stringify({hist:run.rvHist,ally:run.rv.allyId,wins:run.rvWins})));}
 console.log('ERR',errs.slice(0,8));await br.close();})();
