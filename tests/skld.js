const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const ks=['xianglong','dugu','tanzhi','hama','yunv','qiankun','jiuyang','lingbo','yiyang','liumai','taiji','zhemei','bangfa','jiuyin','xixing','anran'];
const out={};
for(const k of ks){const row=[];for(const lv of [1,2,3,4,5]){
 const r=await p.evaluate(([k,lv])=>{const res=[];for(const mode of ['crowd','single']){localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={};run.skills[k]=lv;run.level=10;
  state='map';run.pos={f:6,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('battle');clearUI();battle.paused=false;const b=battle;b.champDone=true;b.rvAt=9999;b.dur=9999;director=()=>{};
  try{paceUpdate=()=>{};paceBig=()=>{};v55Upd=()=>{};}catch(_){}
  for(const e of b.enemies)e.dead=true;b.enemies=[];
  const P=player;P.x=0;P.y=0;const all=[];
  if(mode==='crowd')for(let i=0;i<36;i++){const a=i*2.4,r=70+(i%6)*45;const e=spawnEnemy('swarm',Math.cos(a)*r,Math.sin(a)*r*.75);e.spd=0;e.dmg=0;all.push(e);}
  else{const d=spawnEnemy('shell',170,0);d.big=true;d.r=34;d.spd=0;d.dmg=0;all.push(d);}
  const pos=all.map(e=>[e.x,e.y]);let tot=0;const T=20;const ST=window.setTimeout,Q=[];window.setTimeout=(fn,ms)=>{Q.push([b.time+(ms||0)/1000,fn]);return 0;};
  for(let f=0;f<T*60;f++){clearUI();b.paused=false;player.inv=9;run.hp=S.maxHp;P.x=0;P.y=0;P.vx=P.vy=0;
    all.forEach((e,i)=>{e.dead=false;if(b.enemies.indexOf(e)<0)b.enemies.push(e);e.x=pos[i][0];e.y=pos[i][1];e.vx=e.vy=0;e.kbx=e.kby=0;e.hp=e.maxHp=1e9;e.charmT=0;e.spd=0;});b.ebul=[];
    if(f%90===0)keys.Space=true;updateBattle(1/60);keys.Space=false;for(let qi=Q.length-1;qi>=0;qi--)if(Q[qi][0]<=b.time){const fn=Q[qi][1];Q.splice(qi,1);try{fn();}catch(_){}}
    for(const e of all){const x=1e9-e.hp;if(isFinite(x)&&x>0)tot+=x;}}
  window.setTimeout=ST;res.push(Math.round(tot/T));}return res;},[k,lv]);
 row.push(r);}
 out[k]=row;console.log(k.padEnd(10),row.map(r=>`${String(r[0]).padStart(5)}/${String(r[1]).padStart(4)}`).join('  '));}
require('fs').writeFileSync('sklc.json',JSON.stringify(out));console.log('ERR',errs.slice(0,4));await br.close();})();
