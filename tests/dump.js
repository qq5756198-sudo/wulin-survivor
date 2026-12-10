const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await br.newPage();await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const d=await p.evaluate(()=>({SK:Object.fromEntries(Object.entries(SK).map(([k,v])=>[k,[v.n,v.ic,v.seal,v.type||v.t||'']])),RE:Object.fromEntries(Object.entries(RELICS).map(([k,v])=>[k,[v.n,v.ic,!!SPRITE_DATA['ico_'+k]]]))}));
require('fs').writeFileSync('dump.json',JSON.stringify(d,null,0));console.log(Object.keys(d.SK).length,Object.keys(d.RE).length);await br.close();})();
