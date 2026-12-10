const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const o={};o.rivals=Object.entries(RIVALS).map(([k,c])=>k+':'+c.n+'/'+c.civ+'/a'+c.act+'/'+(c.ab||[]).join(','));
 o.bx=typeof BX!=='undefined'?Object.entries(BX).map(([k,c])=>k+':'+c.n+'/a'+c.act):null;
 o.lines=JSON.stringify(LINES,(k,v)=>['beats','pre','post','mem','QE'].includes(k)?undefined:v).slice(0,3000);
 o.glob=Object.keys(window).filter(k=>/^(EL|ELITE|ELT|BOSS3|B7|EL3|ELITES)/.test(k));
 return o;});
console.log(JSON.stringify(r,null,1));await br.close();})();
