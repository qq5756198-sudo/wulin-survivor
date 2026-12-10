const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const keys=e=>{const o={};for(const k in e){const v=e[k];if(typeof v==='string'||typeof v==='boolean')o[k]=v;}if(e.cfg)o.cfgk=e.cfg.k+'|'+e.cfg.id+'|'+e.cfg.n;return o;};
for(const [kind,f,act] of [['elite',4,1],['boss',14,1],['elite',4,2],['boss',9,2],['elite',4,3],['boss',9,3]]){
 const r=await p.evaluate(([kind,f,act])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;
  if(act===2){run.act=2;run.base=15;NF=10;}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
  state='map';run.pos={f,i:0,next:[0]};computeStats();startBattle(kind);clearUI();battle.paused=false;for(let k=0;k<200;k++){player.inv=9;updateBattle(1/60);}
  const b=battle,e=kind==='boss'?b.boss:b.elite;return e?Object.keys(e).filter(k=>typeof e[k]==='string').map(k=>k+'='+e[k]).join(' ')+' cfg='+(e.cfg&&[e.cfg.k,e.cfg.id,e.cfg.n].join('|'))+' ab='+(e.cfg&&e.cfg.ab):'none';},[kind,f,act]);
 console.log(kind,act,r);}
await br.close();})();
