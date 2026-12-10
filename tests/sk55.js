const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
// 每种机制在一场精英战里直接放一次，看伤害和报错
const mechs=['met','cage','laser','vortex','spiral','mark','blink','gold','safe','cross','rage','guard'];
for(const m of mechs){const r=await p.evaluate((m)=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('elite');clearUI();battle.paused=false;
  for(let k=0;k<220;k++){player.inv=9;updateBattle(1/60);}player.inv=0;const e=battle.elite;if(!e)return 'noelite';const key='el:'+e.cfg.id;V55['test:'+m]=[m,'测'+m];run.hp=S.maxHp;const hp0=run.hp;
  v55Use(e,'test:'+m);let hits=0;const _h=hurt;for(let k=0;k<300;k++){clearUI();battle.paused=false;updateBattle(1/60);}
  const r=`hp ${hp0}->${Math.round(run.hp)} haz${(battle.v55||[]).length} gold${e.v55Gold>0} rage${e.v55Rage>0} key=${key} auto=${e.v55K}`;return r;},m);console.log(m,r);}
// 每个首领/宿敌/精英的键都能对上表
const miss=await p.evaluate(()=>{const need=[];for(const a of [1,2,3])for(const L of LINES[a]){need.push('bs:'+L.boss);for(const x of L.el)need.push('el:'+x);for(const x of L.rv)need.push('rv:'+x);}for(const x of B7MAP)need.push('bs:'+x);return need.filter(k=>!V55[k]);});
console.log('missing',miss);
// 截图：安全区 + 十字斩 + 天坠
await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('elite');clearUI();battle.paused=false;for(let k=0;k<220;k++){player.inv=9;updateBattle(1/60);}
  const e=battle.elite;V55.t1=['safe','x'];V55.t2=['laser','y'];v55Use(e,'t1');v55Use(e,'t2');});
for(let i=0;i<14;i++){await p.evaluate(()=>{clearUI();battle.paused=false;for(let k=0;k<5;k++){player.inv=9;updateBattle(1/60);}});await p.waitForTimeout(40);}
await p.screenshot({path:'sk55.png'});console.log('ERR',errs.slice(0,5));await br.close();})();
