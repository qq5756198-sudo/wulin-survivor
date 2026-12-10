// 随机战场状态下跑几帧，每隔一段画一帧，记下画面哈希，给整理绘制函数时对比用
// 用法：node drawcmp.js 游戏.html 输出.json [局数]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const RELICS=['gu_bei','gu_deng','gu_hao','gu_mo','gu_lei','cq_lou','cq_zhe','hulu','v4_lian','cq_ming','rv_jigu','cq_suo','cq_xiang','cq_zui','cq_ri','cq_wu'];
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:960,height:540}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let __t=1000;performance.now=()=>__t;window.__tick=d=>{__t+=d;};Date.now=()=>1765000000000+__t;let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
 await p.addInitScript('window.__FR='+(+process.env.FR||240));await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const N=+(process.argv[4]||120);const out=[];
 for(let c0=-1;c0<N;c0++){const c=Math.max(0,c0);
  const r=await p.evaluate(([c,RELICS])=>{const log=[];window.note=t=>log.push('N:'+t);window.council=(w,t)=>log.push('C');window.msg=t=>log.push('M:'+t);window.dm=()=>{};
   const ST=window.setTimeout;let rs=c*7919+13;const rnd=()=>{rs=(rs*48271)%2147483647;return rs/2147483647;};const pk=a=>a[Math.floor(rnd()*a.length)];
   localStorage.clear();__seed(100+c);startRun();clearUI();run.boonDone=1;run.cqDone=1;const act=1+c%3;
   if(act===2){run.act=2;run.base=15;NF=10;run.map=genMap();}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
   const SKL=SKILL_POOL.concat(['wrench','bangfa','zhemei','anran','xixing','jiuyin']).filter((k,i,a)=>a.indexOf(k)===i);for(let i=0;i<4;i++){const k=pk(SKL);run.skills[k]=rnd()<.5?5:1+Math.floor(rnd()*5);}
   run.v59b={};const VV=['burn','frost','mark','chain','split','buff','sig','dash','orbit','trail','totem','dragon','sig','sig'];for(const k in run.skills)if(rnd()<.6)run.v59b[k]=pk(VV);
   run.v57u={};for(const k in run.skills)if(rnd()<.4)run.v57u[k]=pk(['ji','zhong','shi','po','lian']);
   for(let i=0;i<10;i++)run.relics.push(pk(RELICS));run.cqHunN=rnd()<.5?2:0;run.crystals=Math.floor(rnd()*600);run.rvWins=Math.floor(rnd()*5);
   if(rnd()<.3)run.v58pB=gF();
   run.pos={f:pk([2,3,4,5,6,8,9]),i:0,next:[0]};computeStats();
   const tm=[];window.setTimeout=(f,d)=>{tm.push([d||0,tm.length,f]);return 0;};
   const kind=pk(['battle','battle','elite','boss']);try{startBattle(kind);}catch(e){log.push('SBERR '+e.message);}
   const b=battle;b.paused=false;try{if(kind==='boss'&&b.paused===false&&!b.boss&&typeof spawnBoss==='function'&&act===1)spawnBoss();}catch(e){}
   for(let i=0;i<20;i++)try{updateBattle(1/60);}catch(e){log.push('UB '+e.message);}
   for(let i=0;i<8;i++){try{spawnEnemy(pk(['swarm','shell','swarm']),rnd()*300-150,rnd()*300-150);}catch(e){}}
   b.time=rnd()*60;b.standT=rnd()<.2?1:0;b.rvTzK=rnd()<.2?1:0;b.cqTian=pk(['大吉','凶',null]);b.cqHuaT=rnd()<.1?1:0;b._guStill=rnd()<.3?2:0;b.v58wr=rnd()<.2?1:0;
   if(rnd()<.3){b.v59st={n:3,h:2,until:b.time+3};}b._v59y=rnd()<.3;b.zgT=rnd()<.3?b.time+2:0;b.v3dmg=rnd()<.3?1.2:undefined;
   for(const e of b.enemies){if(rnd()<.25)e.frozenT=1,e.frzV=rnd()<.5;if(rnd()<.25)e.stunT=1,e.pxV=rnd()<.5?.3:0;if(rnd()<.2)e.vulnT=1,e.vulnS=.3;if(rnd()<.2){e.bl=5+Math.floor(rnd()*3);e.blT=2;e.blP=3;}
     if(rnd()<.08)e.charmT=2;if(rnd()<.1)e.afx=['tie'];if(rnd()<.1)e.resist=pk(Object.keys(run.skills));if(rnd()<.1){e.rvId='x';e.banSk=pk(Object.keys(run.skills));}
     if(rnd()<.1){e.v55Gold=1;e.v55GoldN=13;}if(act===3){if(rnd()<.1)e.sh3=50;if(rnd()<.1){e.tr=pk(['phase','dsplit']);e.phased=rnd()<.5;}if(rnd()<.1)e.fImm=b.time+1;if(rnd()<.1)e.jur=1;if(rnd()<.1)e.m3=pk(['mirr','stele']);if(rnd()<.1)e.c3='beam';if(rnd()<.1)e.stl=b.time+1;}
     if(rnd()<.15){e.tal=[];for(let j=0;j<4;j++)e.tal.push(pk(Object.keys(TAL)));if(rnd()<.2)e.c19=1;}if(rnd()<.1){e.afx=(e.afx||[]).concat(['ren']);}if(rnd()<.1){e.afx=e.afx||[];e.jinS=40;}if(rnd()<.1)e.armor=.7;if(rnd()<.05)e.shield=1;if(rnd()<.1)e.big=true;}
   if(b.boss&&rnd()<.5){b.boss.inv7=rnd()<.3?1:0;b.boss.rev7=rnd()<.3?1:0;}
   window.V57A=null;window.gameOver=()=>log.push('GAMEOVER');window.endBattle=()=>log.push('END');const _an=window.addNum;window.addNum=function(x,y,v){if(typeof v==='string')log.push('A:'+v);return _an.apply(this,arguments);};
   const res=[];b.slow7=rnd()<.2?.5:0;b.slowT=rnd()<.2?.4:0;b.cqFreeze=rnd()<.2?1:0;if(rnd()<.2)b.v58wr=1;b.paused=false;if(b.boss&&rnd()<.5)b.boss.bx=pk(['zero','x']);
   const keysS=['KeyD','KeyW','Space','KeyA','KeyS'];
   for(let f=0;f<(window.__FR||240);f++){for(const k of keysS)keys[k]=false;if(f%30<20)keys[keysS[Math.floor(f/30)%5]]=true;if(f%47===0)keys.Space=true;
     __seed(1000+c*1000+f);try{updateBattle(1/60);}catch(er){log.push('UB '+er.message);}if(state!=='battle')break;
     if(f%40===39){__tick(16);__seed(7);try{drawBattle();}catch(er){log.push('R '+er.message);}const cv=ctx.canvas;const dd=ctx.getImageData(0,0,cv.width,cv.height).data;let h1=0,h2=0;for(let i=0;i<dd.length;i+=4){h1=(h1*31+dd[i]+dd[i+1]*7+dd[i+2]*13)|0;}res.push('P'+f+':'+cv.width+'x'+cv.height+':'+h1);}
     if(f%20===0){const al=b.enemies.filter(e=>!e.dead);res.push([f,Math.round(player.x*1e3),Math.round(player.y*1e3),Math.round(run.hp*1e3),al.length,Math.round(al.reduce((a,e)=>a+e.hp+e.x+e.y,0)*1e3),b.atks.length,b.ebul.length,b.gems.length,b.crystals,b.kills,Math.round(b.time*1e4),S.knock,Object.keys(run.skills).join('.')].join(','));}}
   tm.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [d,i,f] of tm.slice(0,200))try{f();}catch(er){log.push('T '+er.message);}
   window.setTimeout=ST;CUR_SK=null;
   const es=b.enemies.map(e=>[e.x,e.y,e.slowT,e.v59cf,e.fear,e._guMo,e.tBroke&&JSON.stringify(e.tBroke),Math.round(e.hp*1e6)/1e6,e.dead?1:0,e.slowT,e.bl,e.fu,e.yyN,e.xxT,e.jyT,e.v59m,e.v59burn,e.sh3,e.gi,e._guH,e.bfUp,e.mh&&JSON.stringify(e.mh),e.v55GoldN,e.stunT,e.frozenT].join(','));
   const R0=rep();
   const pick=o=>{const r={};for(const k of Object.keys(o).sort()){const v=o[k];if(typeof v==='function'||k==='bossIntro')continue;if(Array.isArray(v))r[k]=v.length;else if(v&&typeof v==='object')r[k]=Object.keys(v).length;else r[k]=typeof v==='number'?Math.round(v*1e6)/1e6:v;}return r;};
   return [c,act,kind,state,JSON.stringify(pick(b)),JSON.stringify(pick(player)),JSON.stringify(V59S&&pick(V59S())),JSON.stringify({u:run.ultClock,us:run.ultSave,dn:run.dashN,cm:run.crMax,ha:run.hypeAdd,sk:run.skills}),res.join(' '),es.join(';'),Math.round(run.hp*1e6),run.crystals,JSON.stringify(R0.dmg),JSON.stringify(R0.max),b.atks.length,b.parts.length,b.kills,(b.cqEcho||[]).length,JSON.stringify(b.v59st),b.rvRxN,b._pace&&JSON.stringify(b._pace),b.lastSk,log.join('/')].join(' | ');},[c,RELICS]);
  if(c0>=0)out.push(r);}
 fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));console.log(out.length,'cases, errs',errs.slice(0,3));await br.close();})();
