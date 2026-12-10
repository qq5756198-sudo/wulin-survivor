const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const run1=(kind,mode)=>p.evaluate(([kind,mode])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();hurt=()=>{};run.relics.push('v4_zhen','v4_tie');
   clearUI();state='map';run.pos={f:4,i:0};computeStats();run.hp=S.maxHp;startBattle(kind);const b=battle;b.rvWgAsk=0;b.wg={k:'fast',T:40};const log=[];
   for(let k=0;k<60*200;k++){if(b.paused||b.pendingLv){b.pendingLv=0;run.xp=0;clearUI();b.paused=false;}updateBattle(1/60);
     if(b.rival&&!log.length)log.push('rival@'+b.time.toFixed(1));
     if(mode==='both'&&b.rival&&!b.rival.dead&&b.time>(b.rvBorn||0)+1){b.rival.hp=1;dmgEnemy(b.rival,1e7,0,0,0);log.push('rvkill@'+b.time.toFixed(1));}
     if(mode==='kill'||mode==='both'){const t=kind==='elite'?b.elite:b.champ;if(t&&!t.dead&&b.time>(kind==='elite'?5:t.born+1)){t.hp=1;dmgEnemy(t,1e7,0,0,0);log.push('kill@'+b.time.toFixed(1));}}
     if(b.won){log.push('won@'+b.time.toFixed(1)+'/'+b.dur+' early='+b.earlyWin+' fled='+b.eliteFled+' rvdead='+(b.rival&&b.rival.dead)+' wg='+b.wg.ok+' cr='+Math.round(b.crystals)+' rel='+run.relics.join(','));break;}}
   return kind+'/'+mode+': '+log.join(' | ');},[kind,mode]);
 for(const [k,m] of [['battle','kill'],['battle','both'],['elite','kill'],['elite','both']])console.log(await run1(k,m));
 console.log(errs.slice(0,5));await br.close();})();
