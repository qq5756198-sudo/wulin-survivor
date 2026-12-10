const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();hurt=()=>{};
   clearUI();state='map';run.pos={f:4,i:0};computeStats();run.hp=S.maxHp;startBattle('battle');const b=battle;const log=[];run.relics.push('v4_zhen','v4_tie');b.wg={k:'fast',T:40};b.rvWgAsk=0;
   for(let k=0;k<60*130;k++){if(b.paused||b.pendingLv){b.pendingLv=0;run.xp=0;clearUI();b.paused=false;}updateBattle(1/60);if(b.rival&&!log.length)log.push('spawn@'+b.time.toFixed(1)+' st='+state);if(b.won){log.push('won@'+b.time.toFixed(1)+' hold='+b.rvHold+' st='+state+' rvdead='+(b.rival&&b.rival.dead)+' rvWin='+b.rvWin+' wg='+JSON.stringify(b.wg)+' rel='+run.relics.join(',')+' cr='+run.crystals);break;}}
   log.push('slow='+b.slow+' hs='+b.hitstop+' pl='+b.pendingLv+' ui='+UI.innerText.slice(0,30)+' slow7='+b.slow7+' fr='+b.cqFreeze);log.push('end t='+b.time.toFixed(1)+' st='+state+' hold='+b.rvHold+' won='+b.won+' wg='+JSON.stringify(b.wg)+' rel='+run.relics.join(','));return log.join(' | ')+' wb:'+winBattle.toString().includes('rvHold');}));
 await br.close();})();
