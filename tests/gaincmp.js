// 固定随机数反复拿遗物、学武功，记下结果，给整理“拿遗物、学武功”时对比用
// 用法：node gaincmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=5;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};Date.now=()=>1765000000000;});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{const res=[];__seed(5);const toasts=[];window.toast=t=>toasts.push(t);window.note=t=>toasts.push(t);window.relicToast=id=>toasts.push('R'+id);
  const snap=tag=>res.push(tag+'|'+run.relics.join(',')+'|cr'+run.crystals+'|'+JSON.stringify(run.skills)+'|q'+JSON.stringify(run.v57q||[])+'|'+(run.cqHunN||0)+','+(run.cqHuang||0)+'|hp'+run.hp+'|S'+Math.round(S.maxHp)+'|st'+JSON.stringify(run.st61&&{sk:run.st61.sk,rl:run.st61.rl}));
  for(let k=0;k<6;k++){startRun();clearUI();run.act=1+k%3;
    for(let i=0;i<60;i++){const r=gainRelic();res.push('g'+i+'='+r);}snap('a'+k);
    for(const id of ['cq_hun','cq_huang','cq_yong','cq_ji','dagou','dagou','gu_fu'])res.push(id+'='+gainRelic(id));snap('b'+k);
    for(const id of ['dugu','dugu','dugu','dugu','dugu','yunv','xianglong','wrench','wrench','wrench','wrench','wrench','liumai'])res.push(id+'='+gainSkill(id));snap('c'+k);}
  res.push('T'+toasts.join('/'));return res;});
 await p.waitForTimeout(1500);
 fs.writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length,'lines, errs',errs.slice(0,3));await br.close();})();
