const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const errs=[];
for(const [name,vp,mob] of [['d57',{width:1280,height:720},false],['m57',{width:844,height:390},true]]){
const c=await br.newContext({viewport:vp,hasTouch:mob,isMobile:mob});const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message.slice(0,150)));await q.goto('file://'+process.cwd()+'/g.html');await q.waitForTimeout(1500);
await q.evaluate(mob=>{if(mob){TOUCH.dev=true;try{applyMob();mobPX();}catch(_){}}localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={zhemei:3,taiji:2,yunv:5,lingbo:3,hama:3,jiuyang:3};run.level=10;state='map';run.pos={f:8,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');},mob);
for(let i=0;i<12;i++){await q.waitForTimeout(700);await q.evaluate(()=>{const d=document.querySelector('#ui .layer');if(d)clearUI();if(battle){battle.paused=false;player.inv=2;}});}
await q.keyboard.down('KeyD');await q.waitForTimeout(1500);await q.keyboard.up('KeyD');await q.keyboard.down('KeyS');await q.waitForTimeout(1200);await q.keyboard.up('KeyS');
await q.screenshot({path:name+'.png'});
if(!mob){await q.evaluate(()=>{run.skills.zhemei=4;gainSkill('zhemei');});await q.waitForTimeout(1200);await q.screenshot({path:name+'u.png'});}}
console.log('ERR',errs);await br.close();})();
