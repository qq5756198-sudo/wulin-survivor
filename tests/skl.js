const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>Object.entries(SK).map(([k,s])=>`${k}|${s.n}|max${s.max}|${(s.d||s.desc||'').toString().slice(0,60)}|st:${s.st||''}`).join('\n'));
console.log(r);await br.close();})();
