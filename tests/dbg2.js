const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true})).newPage();await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{startRun();clearUI();showShop();const it=document.querySelector('.shopitem');return it.outerHTML.slice(0,700)+'\n'+[...it.querySelectorAll('*')].map(e=>e.className+':'+getComputedStyle(e).fontSize).join(' ')+' zoom:'+getComputedStyle(document.querySelector('.layer')).zoom+' '+getComputedStyle(document.querySelector('.panel')).transform;}));
await br.close();})();
