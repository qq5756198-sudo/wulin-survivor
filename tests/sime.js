// 自动跑图测数：node sim.js ACT RUNS SEED [label]
const {chromium}=require('playwright');
const ACT=+process.argv[2]||1,RUNS=+process.argv[3]||2,SEED=+process.argv[4]||1,LABEL=process.argv[5]||'x';
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 await p.evaluate(()=>{
  window.SIM={};
  const _sp=spawnEnemy;spawnEnemy=function(){const e=_sp.apply(this,arguments);if(e&&battle){e._sp=battle.time;SIM.sp=(SIM.sp||0)+1;}return e;};
  const _dm=dmgEnemy;dmgEnemy=function(e){const h0=e&&e.hp;const r=_dm.apply(this,arguments);try{if(e&&battle){if(e._fh==null)e._fh=battle.time;const d=Math.max(0,Math.min(h0,h0-(e.hp)));SIM.dmg=(SIM.dmg||0)+(isFinite(d)?d:0);if(e===battle.boss)SIM.bdmg=(SIM.bdmg||0)+(isFinite(d)?d:0);}}catch(_){}return r;};
  const _ke=killEnemy;killEnemy=function(e){try{if(e&&!e.dead&&battle){const nb=!e.big&&!e.champ&&!e.rvId&&e!==battle.boss&&e!==battle.elite;if(nb&&e._fh!=null){(SIM.ttk=SIM.ttk||[]).push(battle.time-e._fh);(SIM.life=SIM.life||[]).push(battle.time-(e._sp||0));}if(nb)SIM.kn=(SIM.kn||0)+1;
     if(e===battle.boss)SIM.bossT=battle.time-(SIM.bossT0||0);if(e===battle.elite)SIM.eliteT=battle.time-(e._sp??0);}}catch(_){}return _ke.apply(this,arguments);};
  hurtRaw0=null;const _h=hurt;hurt=function(d){const h0=run.hp;const r=_h.apply(this,arguments);SIM.taken=(SIM.taken||0)+Math.max(0,h0-run.hp);return r;};gameOver=function(){SIM.deaths=(SIM.deaths||0)+1;run.hp=Math.round(S.maxHp*.5);if(battle)battle.dead=false;};
  window.botStep=function(n){const b=battle,P=player;for(let k=0;k<n;k++){if(!b||b!==battle||b.paused||state!=='battle'||b.won)return;
    let vx=0,vy=0,dz=0;for(const e of b.enemies){if(e.dead)continue;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)+1;if(e.big||e.champ||e.rvId||e===b.boss){const rr=(e.r||40)+70;if(d<rr){const w=3/(d*d);vx+=dx*w;vy+=dy*w;}else if(d>rr+30){const a=e===b.boss||e===b.elite?.03:.012;vx-=dx/d*a;vy-=dy/d*a;}if(d<(e.r||40)+40)dz+=2;}else if(d<240){const w=1/(d*d);vx+=dx*w;vy+=dy*w;if(d<(e.r||15)+50)dz+=1;}}
    for(const q of b.ebul){const dx=P.x-q.x,dy=P.y-q.y,d=Math.hypot(dx,dy)+1;if(d<170){const w=2.5/(d*d);vx+=dx*w;vy+=dy*w;if(d<60)dz+=2;}}
    const l=Math.hypot(vx,vy);let mx=0,my=0;if(l>1e-5){mx=vx/l;my=vy/l;const c=.86,s=.5;const tx=mx*c-my*s,ty=mx*s+my*c;mx=tx;my=ty;}
    else{let g=null,gd=1e9;for(const q of b.gems){const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<gd){gd=d;g=q;}}if(g&&gd>20){mx=(g.x-P.x)/gd;my=(g.y-P.y)/gd;}}
    const cd=Math.hypot(P.x,P.y);if(cd>900){mx-=P.x/cd*.6;my-=P.y/cd*.6;}if(b.edge3){const E=b.edge3,ex=P.x-E.x,ey=P.y-E.y,ed=Math.hypot(ex,ey)||1;if(ed>E.R-170){const w=Math.min(1.5,(ed-E.R+170)/80);mx-=ex/ed*w;my-=ey/ed*w;}}if(b.bh3){const H=b.bh3,hx=P.x-H.x,hy=P.y-H.y,hd=Math.hypot(hx,hy)||1;if(hd<H.r+140){mx+=hx/hd;my+=hy/hd;}}{const l2=Math.hypot(mx,my);if(l2>1){mx/=l2;my/=l2;}}
    TOUCH.on=!!(mx||my);TOUCH.mx=mx;TOUCH.my=my;keys.Space=dz>=3&&P.dashCd<=0;
    updateBattle(1/60);keys.Space=false;}};
 });
 const ui=async()=>{for(let i=0;i<60;i++){const r=await p.evaluate(()=>{const d=document.querySelector('.dlg');if(d){d.click();return 'd';}
    const cs=[...document.querySelectorAll('#ui .card:not(.dis)')];if(cs.length){cs[Math.floor(Math.random()*cs.length)].click();return 'c';}
    const bt=[...document.querySelectorAll('#ui button')].filter(x=>!/放下|离开|返回|不接|跳过/.test(x.textContent));if(bt.length){bt[0].click();return 'b';}
    if(battle&&battle.paused&&state==='battle'){battle.paused=false;}return null;});if(!r)break;await p.waitForTimeout(r==='c'?320:25);}};
 const out=[];
 for(let run_=0;run_<RUNS;run_++){
  await p.evaluate(([act,seed])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;const rt=seed%3;run.route=rt;run.line={1:rt,2:rt,3:rt};},[ACT,SEED+run_]);await ui();
  for(const A of (ACT===9?[1,2,3]:[ACT])){
  if(A===2)await p.evaluate(()=>{clearUI();run.act=2;run.base=15;NF=10;});if(A===3)await p.evaluate(()=>{clearUI();run.act=2;run.base=15;startAct3();});await ui();
  const nf=await p.evaluate(()=>NF);
  for(let f=1;f<=nf;f++){
   const kind=f===nf?'boss':(f%4===0?'elite':'battle');
   await p.evaluate(([f,kind])=>{try{if(battle)paceEnd(battle);}catch(_){}clearUI();SIM={};state='map';run.pos={f:f-2<0?0:f-2,i:0,next:[0]};if(f===1)run.pos=null;computeStats();startBattle(kind);SIM.bossT0=0;SIM.hp0=run.hp;SIM.maxHp=S.maxHp;},[f,kind]);
   let guard=0;
   while(guard++<400){await ui();const st=await p.evaluate(()=>{if(state!=='battle'||!battle)return 'end';if(battle.won)return 'won';botStep(240);
      const b=battle;if(b.boss&&SIM.bossT0===0&&!SIM.b0){SIM.b0=1;SIM.bossT0=b.time;}return b.time>(b.kind==='boss'?400:220)?'tout':'go';});if(st!=='go')break;}
   const m=await p.evaluate(([f,kind])=>{const b=battle;const t=SIM.ttk||[],s=[...t].sort((a,c)=>a-c),q=x=>s.length?s[Math.min(s.length-1,Math.floor(s.length*x))]:null;
     return {act:run.act,f,kind,bossHp:b&&b.boss?Math.round(b.boss.maxHp):null,T:b?+b.time.toFixed(1):null,lv:run.level,sk:Object.entries(run.skills).map(([k,v])=>k+v).join(','),n:s.length,ttk50:q(.5),ttk90:q(.9),one:s.length?s.filter(x=>x<.05).length/s.length:null,
       sp:SIM.sp||0,kn:SIM.kn||0,dps:b?Math.round((SIM.dmg||0)/Math.max(1,b.time)):0,taken:Math.round(SIM.taken||0),maxHp:SIM.maxHp,deaths:SIM.deaths||0,bossT:SIM.bossT||null,bdps:b&&b.boss?Math.round((SIM.bdmg||0)/Math.max(1,b.time-(SIM.bossT0||0))):null,bigDps:Math.round(run.bigDps||0),hpK:+(run.hpK||1).toFixed(2),eliteT:SIM.eliteT||null,won:!!(b&&b.won)};},[f,kind]);
   out.push(Object.assign({run:run_},m));console.log(JSON.stringify(Object.assign({run:run_},m)));
   await ui();
  }}}
 require('fs').writeFileSync(`sim_${LABEL}_a${ACT}_s${SEED}.json`,JSON.stringify(out));
 console.log('ERR',errs.slice(0,5));console.log('WLERR',await p.evaluate(()=>JSON.stringify(wlErrList().map(r=>[r.kind,r.site,r.msg.slice(0,100),r.n,r.where,r.at.slice(0,160)]))));await br.close();})();
