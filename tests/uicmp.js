// 在几种存档状态、电脑/手机下打开某个画面，记下画面 HTML，给整理界面函数时对比用
// 用法：node uicmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const out=[];const errs=[];
 for(const mob of [false,true]){
  const p=await (await br.newContext(mob?{viewport:{width:844,height:390},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}})).newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
  await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const res=[];const clean=h=>h.replace(/data:image[^"')]+/g,'IMG');
   const states=[{},{wlxcz_best:{wins:2,floor:15}},{wlxcz_best:{wins:3,act2:1,floor:25}},{wlxcz_best:{wins:3,act2:1,act3:1,floor:35}},{wlxcz_best:{floor:7}}];
   for(const st of states){localStorage.clear();for(const k in st)localStorage.setItem(k,JSON.stringify(st[k]));
     for(const sv of [0,1]){if(sv){localStorage.setItem('wlxcz_act2','{"x":1}');localStorage.setItem('wlxcz_act3','{"x":1}');}
       __seed(3);showTitle();res.push('title '+JSON.stringify(st)+' '+state+' '+clean(UI.innerHTML));}}
   return res;});
  out.push(...r.map(x=>(mob?'M ':'D ')+x));await p.close();}
 fs.writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length,'screens, errs',errs.slice(0,3));await br.close();})();
