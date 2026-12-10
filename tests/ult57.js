const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={jiuyin:4,zhemei:2};run.level=10;
  state='map';run.pos={f:8,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');clearUI();battle.paused=false;gainSkill('jiuyin');for(let i=0;i<3;i++)updateBattle(1/60);
  return {q:run.v57q,panel:!!UI.querySelector('.panel'),paused:battle.paused,txt:UI.innerText.slice(0,300)};});
console.log(JSON.stringify(r));await p.screenshot({path:'ult57.png'});
await p.waitForTimeout(1000);await p.keyboard.press('Digit2');await p.waitForTimeout(300);
const r2=await p.evaluate(()=>{for(let i=0;i<120;i++)updateBattle(1/60);return {u:run.v57u,paused:battle.paused,panel:!!UI.querySelector('.panel'),st:stTxt('zhemei',2),st0:stTxt('liumai',0)};});
console.log(JSON.stringify(r2));
// 手机按钮
const m=await br.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true});const q=await m.newPage();q.on('pageerror',e=>errs.push(e.message.slice(0,150)));await q.goto('file://'+process.cwd()+'/g.html');await q.waitForTimeout(1500);
await q.evaluate(()=>{TOUCH.dev=true;try{applyMob();mobPX();}catch(_){}localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={zhemei:3,taiji:2};run.level=10;state='map';run.pos={f:8,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');clearUI();battle.paused=false;});
await q.waitForTimeout(1500);await q.evaluate(()=>{for(let i=0;i<300;i++)updateBattle(1/60);});await q.waitForTimeout(800);await q.screenshot({path:'mob57.png'});
console.log('ERR',errs);await br.close();})();
