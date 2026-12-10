// 固定随机数开 200 局，记下每局开局时的 run（去掉时间），给整理“开局”时对比用
// 用法：node runcmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=11;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};Date.now=()=>1765000000000;});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const out=await p.evaluate(()=>{const res=[];__seed(11);for(const id of [...Array(99999).keys()].slice(0,1)){}
  for(let i=0;i<200;i++){if(i===80){const b=JSON.parse(localStorage.getItem('wlxcz_best')||'{}');b.routes=[0];localStorage.setItem('wlxcz_best',JSON.stringify(b));}
    if(i===140){const b=JSON.parse(localStorage.getItem('wlxcz_best')||'{}');b.routes=[0,2];localStorage.setItem('wlxcz_best',JSON.stringify(b));}
    newRun();const r=Object.assign({},run);delete r.st61;res.push(JSON.stringify(r)+'|NF'+NF+'|S'+JSON.stringify(S));}
  return res;});
 fs.writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length,'runs, errs',errs.slice(0,3));await br.close();})();
