const {chromium}=require('playwright');
const W=+process.argv[2]||1280,H=+process.argv[3]||720,tag=process.argv[4]||'x';
(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:W,height:H},isMobile:W<900,hasTouch:W<900});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const shot=async n=>{await p.waitForTimeout(900);await p.screenshot({path:`u_${tag}_${n}.png`});};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.scrollDone=1;run.story={};run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();gainSkill('xianglong',true);gainSkill('jiuyin',true);
   state='map';run.pos={f:3,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');});
 for(let i=0;i<40;i++){await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d)d.click();});await p.waitForTimeout(25);}
 await p.evaluate(()=>{clearUI();run.systemOn=true;battle.paused=true;battle.pendingLv=1;openLevelUp();});for(let i=0;i<60;i++){const c=await p.evaluate(()=>{if(UI.querySelector('.cards'))return 1;const d=document.querySelector('.dlg');if(d)d.click();return 0;});if(c)break;await p.waitForTimeout(60);}await shot('lv');
 await p.evaluate(()=>{clearUI();battle=null;state='map';showEvent();});await shot('event');
 console.log(errs.slice(0,5));await br.close();})();
