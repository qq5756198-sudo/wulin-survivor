const {chromium}=require('playwright');
const W=+process.argv[2]||1280,H=+process.argv[3]||720,tag=process.argv[4]||'x';
(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:W,height:H},isMobile:W<900,hasTouch:W<900});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const shot=async n=>{await p.waitForTimeout(700);await p.screenshot({path:`u_${tag}_${n}.png`});};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();run.relics.push('v4_zhen','cq_lou','rv_gong'.replace('rv_gong','rv_jiapian'));gainSkill('xianglong',true);gainSkill('lingbo',true);
   state='map';run.pos={f:3,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');});
 for(let i=0;i<40;i++){await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d)d.click();});await p.waitForTimeout(25);}
 await p.evaluate(()=>{for(let k=0;k<200;k++)if(battle&&!battle.paused)updateBattle(1/60);});await shot('battle');
 await p.evaluate(()=>{battle.pendingLv=1;openLevelUp();});await shot('lv');
 await p.evaluate(()=>{clearUI();battle=null;state='map';showEvent();});await shot('event');
 await p.evaluate(()=>{clearUI();showMap();});await shot('map');
 console.log(errs.slice(0,5));await br.close();})();
