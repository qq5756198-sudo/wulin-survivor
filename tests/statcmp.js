// 逐件遗物、逐个夺天天赋算一遍主角属性，输出快照，给整理“主角属性”时对比用
// 用法：node statcmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=7;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{const res=[];__seed(7);const snap=()=>JSON.stringify(S,(k,v)=>typeof v==='number'?Math.round(v*1e6)/1e6:v)+'|hp'+run.hp;
  const fresh=()=>{startRun();clearUI();run.boonDone=1;run.cqDone=1;};
  fresh();res.push('base '+snap());
  for(const id of Object.keys(RELICS)){fresh();run.relics.push(id);run.act=2;run.rvWins=5;run.guXue=30;run.guRv=2;run.hp=999;try{computeStats();res.push(id+' '+snap());}catch(e){res.push(id+' ERR '+e.message);}}
  fresh();for(const id of Object.keys(RELICS).filter(r=>r.startsWith('gu_')))run.relics.push(id);computeStats();res.push('allgu '+snap());
  fresh();run.flags.needleCrit=1;run.flags.bigHunt=1;run.xx={d:.2,h:30,s:.1};computeStats();res.push('flags '+snap());
  for(const k of Object.keys(TAL||{})){fresh();startBattle('battle');battle.tOn=true;run.teq=k;battle.surge=1;battle.shSpd=1;battle.pSpdT=battle.time+5;try{computeStats();res.push('t'+k+' '+snap());}catch(e){res.push('t'+k+' ERR '+e.message);}}
  return res;});
 fs.writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length,'snapshots, errs',errs.slice(0,3));await br.close();})();
