const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();const ids=['gu_fu','gu_deng','gu_mo'];const el=setUI(`<div class="panel"><h2>测试</h2><div class="cards">${ids.map((r,i)=>cardHtml({i,rar:3,seal:sealHtml(RELICS[r].ic,'gold'),name:RELICS[r].n,desc:RELICS[r].d+'　'+RELICS[r].lore})).join('')}</div></div>`,'dim');});
 await p.waitForTimeout(600);await p.screenshot({path:'gu58.png'});await br.close();})();
