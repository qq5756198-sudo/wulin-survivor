const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const ks=['xianglong','dugu','tanzhi','hama','yunv','qiankun','jiuyang','lingbo','yiyang','liumai','taiji','zhemei','bangfa','jiuyin','xixing','anran'];
const out={};
for(const k of ks){const row=[];for(const lv of [1,2,3,4,5]){
 const r=await p.evaluate(([k,lv])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={};run.skills[k]=lv;run.level=10;
  state='map';run.pos={f:6,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');clearUI();battle.paused=false;const b=battle;b.champDone=true;b.rvAt=9999;b.dur=9999;director=()=>{};
  try{paceUpdate=()=>{};paceBig=()=>{};v55Upd=()=>{};}catch(_){}
  for(const e of b.enemies)e.dead=true;b.enemies=b.enemies.filter(e=>!e.dead);
  const P=player;P.x=0;P.y=0;const mobs=[];
  for(let i=0;i<36;i++){const a=i*2.4,r=70+ (i%6)*45;const e=spawnEnemy('swarm',Math.cos(a)*r,Math.sin(a)*r*.75);e.hp=e.maxHp=1e9;e.spd=0;e.dmg=0;e.mob=1;mobs.push(e);}
  const d=spawnEnemy('shell',260,0);d.big=true;d.hp=d.maxHp=1e9;d.spd=0;d.dmg=0;d.r=34;d.dummy=1;
  const pos=mobs.map(e=>[e.x,e.y]);
  let dN=0,dB=0,hitN=new Set();const _d2=dmgEnemy;dmgEnemy=function(e,...a){const h=e.hp;const r=_d2.call(this,e,...a);const x=Math.max(0,h-e.hp);if(isFinite(x)){if(e.dummy)dB+=x;else{dN+=x;hitN.add(e);}}return r;};
  const _r2=rawDmg;rawDmg=function(e,...a){const h=e.hp;const r=_r2.call(this,e,...a);const x=Math.max(0,h-e.hp);if(isFinite(x)){if(e.dummy)dB+=x;else dN+=x;}return r;};
  const T=20;for(let f=0;f<T*60;f++){clearUI();b.paused=false;player.inv=9;run.hp=S.maxHp;P.x=0;P.y=0;P.vx=P.vy=0;mobs.forEach((e,i)=>{e.x=pos[i][0];e.y=pos[i][1];e.vx=e.vy=0;e.kbx=e.kby=0;e.hp=1e9;e.charmT=0;});d.x=260;d.y=0;d.hp=1e9;b.ebul=[];updateBattle(1/60);}
  dmgEnemy=_d2;rawDmg=_r2;return [Math.round(dN/T),Math.round(dB/T)];},[k,lv]);
 row.push(r);}
 out[k]=row;console.log(k.padEnd(10),row.map(r=>`${String(r[0]).padStart(5)}/${String(r[1]).padStart(4)}`).join('  '));}
require('fs').writeFileSync('sklc.json',JSON.stringify(out));console.log('ERR',errs.slice(0,4));await br.close();})();
