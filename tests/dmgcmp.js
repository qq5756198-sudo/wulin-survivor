// 随机组合遗物、武功、变招、敌人状态，反复打敌人，记下结果，给整理“打中敌人”时对比用
// 用法：node dmgcmp.js 游戏.html 输出.json [局数]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const RELICS=['cq_bai','cq_gu','cq_hun','cq_lie','cq_lou','cq_ri','cq_tian','cq_wu','cq_xiang','cq_yong','cq_zhe','cq_zui','gu_bei','gu_deng','gu_fu','gu_huo','gu_qi','gu_ri','gu_suo','gu_xi','gu_xiao','gu_yue','hanyu','r_daoqiao','rv_bianzi','rv_ciqing','rv_duanjian','rv_gepao','rv_jiaoyin','rv_kuang','rv_laoyin','rv_liehen','rv_qianji','rv_rongxin','rv_suijing','rv_xueguan','rv_xuezhai','rv_yuanheng','tongren','v4_duan','v4_jiu','v4_kai','v4_lian','v4_mi','v4_tiao','hulu'];
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:960,height:540}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let s=3;window.__seed=n=>{s=n;};Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647;};});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(1500);
 const N=+(process.argv[4]||120);const out=[];
 for(let c=0;c<N;c++){
  const r=await p.evaluate(([c,RELICS])=>{const log=[];window.note=t=>log.push('N:'+t);window.council=(w,t)=>log.push('C');window.msg=t=>log.push('M:'+t);window.dm=()=>{};
   const ST=window.setTimeout;let rs=c*7919+13;const rnd=()=>{rs=(rs*48271)%2147483647;return rs/2147483647;};const pk=a=>a[Math.floor(rnd()*a.length)];
   localStorage.clear();__seed(100+c);startRun();clearUI();run.boonDone=1;run.cqDone=1;const act=1+c%3;
   if(act===2){run.act=2;run.base=15;NF=10;run.map=genMap();}if(act===3){run.act=2;run.base=15;startAct3();clearUI();}
   const SKL=SKILL_POOL.concat(['wrench','bangfa','zhemei','anran','xixing','jiuyin']).filter((k,i,a)=>a.indexOf(k)===i);for(let i=0;i<4;i++){const k=pk(SKL);run.skills[k]=1+Math.floor(rnd()*5);}
   run.v59b={};const VV=['burn','frost','mark','chain','split','buff','sig'];for(const k in run.skills)if(rnd()<.6)run.v59b[k]=pk(VV);
   run.v57u={};for(const k in run.skills)if(rnd()<.4)run.v57u[k]=pk(['ji','zhong','shi','po','lian']);
   for(let i=0;i<10;i++)run.relics.push(pk(RELICS));run.cqHunN=rnd()<.5?2:0;run.crystals=Math.floor(rnd()*600);run.rvWins=Math.floor(rnd()*5);
   if(rnd()<.3)run.v58pB=gF();
   run.pos={f:2+Math.floor(rnd()*8),i:0,next:[0]};computeStats();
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
   window.V57A=rnd()<.5?{kind:'slash',v57brk:rnd()<.5}:null;
   const res=[];
   for(let h=0;h<60;h++){const al=b.enemies.filter(e=>!e.dead);if(!al.length)break;const e=pk(al);CUR_SK=rnd()<.15?null:pk(Object.keys(run.skills).concat(['chain','talent']));CUR_LV=CUR_SK?(run.skills[CUR_SK]||1):0;
     __seed(1000+c*100+h);try{dmgEnemy(e,5+rnd()*40,rnd()-.5,rnd()-.5,rnd()<.5?120:0);}catch(er){log.push('DE '+er.message);}
     res.push(Math.round(e.hp*1e6)/1e6+(e.dead?'D':''));}
   tm.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [d,i,f] of tm.slice(0,200))try{f();}catch(er){log.push('T '+er.message);}
   window.setTimeout=ST;CUR_SK=null;
   const es=b.enemies.map(e=>[Math.round(e.hp*1e6)/1e6,e.dead?1:0,e.slowT,e.bl,e.fu,e.yyN,e.xxT,e.jyT,e.v59m,e.v59burn,e.sh3,e.gi,e._guH,e.bfUp,e.mh&&JSON.stringify(e.mh),e.v55GoldN,e.stunT,e.frozenT].join(','));
   const R0=rep();
   return [c,act,kind,res.join(' '),es.join(';'),Math.round(run.hp*1e6),run.crystals,JSON.stringify(R0.dmg),JSON.stringify(R0.max),b.atks.length,b.parts.length,b.kills,(b.cqEcho||[]).length,JSON.stringify(b.v59st),b.rvRxN,b._pace&&JSON.stringify(b._pace),b.lastSk,log.join('/')].join(' | ');},[c,RELICS]);
  out.push(r);}
 fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));console.log(out.length,'cases, errs',errs.slice(0,3));await br.close();})();
