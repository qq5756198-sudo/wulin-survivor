const {chromium}=require('playwright');
const W=+process.argv[2]||1280,H=+process.argv[3]||720,tag=process.argv[4]||'x';
(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:W,height:H},isMobile:W<900,hasTouch:W<900});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const shot=async n=>{await p.waitForTimeout(800);await p.screenshot({path:`u_${tag}_${n}.png`});};
 const dl=async()=>{for(let i=0;i<40;i++){const r=await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d){d.click();return 1;}return 0;});if(!r)break;await p.waitForTimeout(25);}};
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.route=0;run.line={1:0,2:0,3:0};run.rv=rvPlan();run.relics.push('v4_zhen','cq_lou','rv_jiapian');gainSkill('xianglong',true);gainSkill('lingbo',true);hurt=()=>{};
   state='map';run.pos={f:3,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');});
 await dl();await p.evaluate(()=>{for(let k=0;k<70;k++)if(battle&&!battle.paused)updateBattle(1/60);});await shot('b0');
 for(let j=0;j<6;j++){await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused)updateBattle(1/60);});await dl();}
 await shot('b1');
 await p.evaluate(()=>{document.querySelector('.dlg')&&document.querySelector('.dlg').click();clearUI();battle.paused=true;battle.pendingLv=1;openLevelUp();});await shot('lv');
 await p.evaluate(()=>{clearUI();battle=null;state='map';run.pos=null;run.map=genMap();showMap();});await shot('map');
 await p.evaluate(()=>{clearUI();showShop();});await shot('shop');
 await p.evaluate(()=>{clearUI();showScroll(()=>{});});await shot('scroll');
 console.log(errs.slice(0,5));await br.close();})();
