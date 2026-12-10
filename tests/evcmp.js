// 奇遇、升级三选一、对话、开局、商店、休息、图鉴：固定随机数打开画面，记下画面 HTML 和 run，给整理这几个函数时对比用
// 用法：node evcmp.js 游戏.html 输出.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const br=await chromium.launch();const out=[];const errs=[];
 for(const mob of [false,true]){
  const p=await (await br.newContext(mob?{viewport:{width:844,height:390},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}})).newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};Date.now=()=>1700000000000;});
  await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const res=[];const clean=h=>h.replace(/data:image[^"')]+/g,'IMG');
   const RJ=()=>{try{return JSON.stringify(run,(k,v)=>k==='start'?0:v).slice(0,4000);}catch(e){return 'X';}};
   for(let c=0;c<24;c++){localStorage.clear();__seed(50+c);let e1='';
     try{startRun();}catch(e){e1=e.message;}res.push('start '+c+' '+e1+' '+state+' '+clean(UI.innerHTML).slice(0,3000)+' '+RJ());
     clearUI();run.boonDone=1;run.cqDone=1;const act=1+c%3;
     if(act===2){run.act=2;run.base=15;NF=10;run.map=genMap();}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
     run.pos={f:2+c%7,i:0,next:[0]};state='map';
     for(const k of SKILL_POOL.slice(0,c%5))run.skills[k]=1+c%5;computeStats();
     for(let j=0;j<3;j++){__seed(900+c*7+j);let er='';try{showEvent();}catch(e){er=e.message;}res.push('ev '+c+' '+j+' '+er+' '+state+' '+clean(UI.innerHTML).slice(0,4000)+' '+RJ());clearUI();}
     __seed(300+c);startBattle('battle');for(let i=0;i<10;i++)updateBattle(1/60);
     __seed(400+c);let er='';try{openLevelUp();}catch(e){er=e.message;}res.push('lv '+c+' '+er+' '+state+' '+clean(UI.innerHTML).slice(0,4000)+' '+RJ());clearUI();
     __seed(500+c);try{const lc=levelChoices();res.push('lc '+c+' '+JSON.stringify(lc));}catch(e){res.push('lc ERR '+e.message);}
     for(const [nm,f] of [['shop',showShop],['rest',showRest],['codex',showCodex]]){state='map';run.crystals=100+c*40;__seed(700+c);let er='';try{f();}catch(e){er=e.message;}res.push(nm+' '+c+' '+er+' '+state+' '+(typeof MUZ!=='undefined'?MUZ.scr:'NA')+' '+clean(UI.innerHTML).slice(0,5000)+' '+RJ());clearUI();}
     battle=null;__seed(600+c);er='';try{dialog([{who:'历飞雨',t:'测试一句'},{who:'禾二丫',t:'第二句'}],()=>{});}catch(e){er=e.message;}res.push('dlg '+c+' '+er+' '+clean(UI.innerHTML).slice(0,3000));clearUI();
   }
   return res;});
  out.push(...r.map(x=>(mob?'M ':'D ')+x));await p.close();}
 fs.writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length,'screens, errs',errs.slice(0,3));await br.close();})();
