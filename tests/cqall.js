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
  hurtRaw0=null;const _h=hurt;hurt=function(d){const h0=run.hp;const r=_h.apply(this,arguments);SIM.taken=(SIM.taken||0)+Math.max(0,h0-run.hp);return r;};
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
 const ids=await p.evaluate(()=>CQ.slice());
 const base=await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;state='map';run.pos={f:4,i:0,next:[0]};computeStats();startBattle('battle');clearUI();battle.paused=false;for(let k=0;k<600;k++){player.inv=9;updateBattle(1/60);}
   const R0=Math.random;Math.random=()=>.5;const e=spawnEnemy('shell',player.x+200,player.y);e.hp=e.maxHp=1e9;let s=0;for(let i=0;i<50;i++){const h=e.hp;dmgEnemy(e,100,0,0,0);s+=h-e.hp;}Math.random=R0;e.dead=true;return s;});
 for(const id of ids){
  const r=await p.evaluate(([id,base])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;const L=[];const _m=msg,_n=note;msg=function(t){L.push(t);return _m.apply(this,arguments);};note=function(t){L.push(t);return _n.apply(this,arguments);};
   run.crystals=400;gainRelic(id);run.skills={dugu:2,xianglong:2};state='map';run.pos={f:4,i:0,next:[0]};computeStats();const mh=S.maxHp,lv0=JSON.stringify(run.skills),rr0=run.rerolls||0;startBattle('battle');clearUI();battle.paused=false;
   let deadAt=null;for(let k=0;k<1800;k++){if(state!=='battle'){deadAt=battle.time;break;}clearUI();battle.paused=false;botStep(1);if(k===900){run.hp=3;}if(k%120===0&&player.dashCd<=0){keys.Space=true;updateBattle(1/60);keys.Space=false;}}
   const R0=Math.random;Math.random=()=>.5;const e=spawnEnemy('shell',player.x+200,player.y);let s=0;if(e){e.hp=e.maxHp=1e9;for(let i=0;i<50;i++){const h=e.hp;dmgEnemy(e,100,0,0,0);s+=h-e.hp;}e.dead=true;}Math.random=R0;
   msg=_m;note=_n;const u=[...new Set(L.filter(x=>!/^【|新敌人|出现|宝箱/.test(x)))].slice(0,5).join(' / ');
   return `dmg×${(s/base).toFixed(2)} maxHp${mh} state:${state} dead@${deadAt} lv:${JSON.stringify(run.skills)!==lv0?'变':'-'} rr+${(run.rerolls||0)-rr0} kills${battle.kills||''} msgs: ${u}`;},[id,base]);
  console.log(id,r.slice(0,260));
 }
 console.log('ERR',errs.slice(0,5));await br.close();})();
