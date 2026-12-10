const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const errs=[];
 for(const [w,h] of [[1280,720],[844,390]]){
 const p=await (await br.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900})).newPage();
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();run.qev={1:1,2:1,3:1};run.relics.push('v4_zhen','v4_tie');hurt=()=>{};
   run.rv.who={1:'ting'};run.rv.mc={ting:2};run.rv.wc={ting:2};});
 await p.evaluate(()=>{clearUI();state='map';run.pos={f:4,i:0};computeStats();run.hp=S.maxHp;startBattle('battle');battle.rvWgAsk=1;});
 for(let i=0;i<60;i++){await p.evaluate(()=>{for(let k=0;k<10;k++)if(battle&&!battle.paused)updateBattle(1/60);});const t=await p.evaluate(()=>{if(UI.innerText.includes('战书'))return 1;const d=document.querySelector('.dlg');if(d)d.click();return 0;});if(t)break;await p.waitForTimeout(20);}
 await p.screenshot({path:`s_wager_${w}.png`});
 await p.waitForTimeout(700);await p.evaluate(()=>UI.querySelector('.card').click());await p.waitForTimeout(500);
 console.log(await p.evaluate(()=>JSON.stringify({wg:battle.wg,due:battle.rvDueF,ui:UI.innerText.slice(0,40)})));const r=await p.evaluate(()=>{const b=battle;for(let k=0;k<60*130;k++){if(b.paused){clearUI();b.paused=false;}updateBattle(1/60);if(b.won)break;}return {wg:b.wg,won:b.won,t:Math.round(b.time),dur:Math.round(b.dur),hold:b.rvHold,rel:run.relics.join(','),rv:b.rival&&b.rival.dead};});
 console.log(w,JSON.stringify(r));await p.screenshot({path:`s_after_${w}.png`});
 // kneel panel
 await p.evaluate(()=>{battle=null;clearUI();state='map';run.rv.wc={ting:4};run.rvKn={};startBattle('boss');});await p.waitForTimeout(300);await p.screenshot({path:`s_kneel_${w}.png`});
 await p.waitForTimeout(700);await p.evaluate(()=>UI.querySelector('.card').click());await p.waitForTimeout(500);await p.waitForTimeout(200);
 console.log('after kneel',await p.evaluate(()=>JSON.stringify({ally:run.rv.allyId,hist:run.rvHist,bat:!!battle&&battle.kind})));
 // relic pick panel
 await p.evaluate(()=>{battle=null;clearUI();run.rvLast={id:'ting',act:1};run.rvRelic=1;rvRelicPick(()=>{});});await p.waitForTimeout(400);await p.screenshot({path:`s_rvrelic_${w}.png`});
 await p.close();}
 console.log(errs.slice(0,5));await br.close();})();
