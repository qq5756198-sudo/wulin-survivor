const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true});const p=await ctx.newPage();
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(2500);
 await p.evaluate(()=>{startRun();clearUI();dialog([{who:'禾二丫',t:'x'}],()=>{});});await p.waitForTimeout(600);await p.screenshot({path:'dd.png'});
 await p.evaluate(()=>{document.querySelector('.vst').style.filter='none'});await p.waitForTimeout(300);await p.screenshot({path:'dd2.png'});
 await br.close();})();
