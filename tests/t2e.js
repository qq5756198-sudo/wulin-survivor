const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const dlg=async()=>{for(let i=0;i<150;i++){const t=await p.evaluate(()=>{if(state==='over')return null;let d=document.querySelector('.dlg')||document.querySelector('#ui .card,#ui button');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 for(const [act,rt] of [[1,0],[2,1],[3,2]]){
  await p.evaluate(([act,rt])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=rt;run.line={1:rt,2:rt,3:rt};run.bossPick={1:LINES[1][rt].boss,2:LINES[2][rt].boss,3:LINES[3][rt].boss};
    run.level=40;for(const k of ['xianglong','dugu'])run.skills[k]=6;if(act===3){run.act=2;run.base=15;startAct3();}else{run.act=act;run.base=act===2?15:0;NF=act===1?15:10;}},[act,rt]);await dlg();
  await p.evaluate(()=>{clearUI();hurt=()=>{};run.pos={f:NF-1,i:0};computeStats();run.hp=S.maxHp;startBattle('boss');});
  for(let s=0;s<120;s++){await dlg();const r=await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused&&!battle.won){const b=battle,e=b.boss;if(e&&!e.dead&&k%5===0){dmgEnemy(e,4000,0,0,0);if(e.subOn)for(const m of e.subOn.L)if(!m.dead)dmgEnemy(m,4000,0,0,0);}updateBattle(1/60);}return battle.won||state==='over';});if(r)break;}
  for(let k=0;k<40;k++){await p.evaluate(()=>{if(state==='battle'&&battle){const c=battle.chest;if(c&&!c.opened){player.x=c.x;player.y=c.y;}for(let i=0;i<60;i++)if(!battle.paused)updateBattle(1/60);}});await dlg();if(await p.evaluate(()=>state==='over'))break;await p.waitForTimeout(50);}
  console.log(act,await p.evaluate(()=>state+' pg='+Object.keys(CDX.pg||{}).length+' | '+((UI.querySelector('.news7')||{}).innerText||'-').replace(/\n/g,' ').slice(0,140)));}
 console.log('ERR',errs);console.log('WLERR',await p.evaluate(()=>JSON.stringify(wlErrList().map(r=>[r.kind,r.site,r.msg.slice(0,90),r.n,r.at.slice(0,120)]))));await br.close();})();
