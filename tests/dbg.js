const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await br.newPage();await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{startRun();clearUI();dialog([{sys:true,who:'系 统',t:'测试'}],()=>{});return new Promise(r=>setTimeout(()=>{const s=document.querySelector('.dlg');r(s?s.outerHTML.slice(0,600)+' | '+ICG['系']+' '+!!ICP[ICG['系']]:'none');},500));}));
await br.close();})();
