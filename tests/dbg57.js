const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));p.on('console',m=>{if(m.type()==='error')errs.push('C:'+m.text().slice(0,150));});
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
for(const [k,lv] of [['yiyang',5],['tanzhi',3],['bangfa',3],['bangfa',5],['jiuyin',3],['yunv',3]]){
 const r=await p.evaluate(([k,lv])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={};run.skills[k]=lv;run.level=10;
  state='map';run.pos={f:8,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('elite');clearUI();battle.paused=false;const b=battle;
  const C={};const inc=x=>C[x]=(C[x]||0)+1;
  const _ab=A_bolt;A_bolt=function(o){if(o.bn)inc('bounce'+o.bn);return _ab(o);};const _seal=v57Seal;v57Seal=function(){inc('seal');return _seal.apply(this,arguments);};
  const _de=dmgEnemy;dmgEnemy=function(e){if(CUR_SK===k){inc('hit');if(isBig(e))inc('bigHit');}return _de.apply(this,arguments);};
  const ST=window.setTimeout,Q=[];window.setTimeout=(fn,ms)=>{Q.push([b.time+(ms||0)/1000,fn]);return 0;};
  let spin=0,up=0,pup=0,maxyy=0;
  for(let f=0;f<30*60;f++){if(battle!==b||b.won)break;clearUI();b.paused=false;if(run.hp<S.maxHp*.3)run.hp=S.maxHp;
    const a=f/60*1.3;keys.KeyD=Math.cos(a)>0;keys.KeyA=Math.cos(a)<0;keys.KeyS=Math.sin(a)>0;keys.KeyW=Math.sin(a)<0;
    updateBattle(1/60);for(let qi=Q.length-1;qi>=0;qi--)if(Q[qi][0]<=b.time){const fn=Q[qi][1];Q.splice(qi,1);try{fn();}catch(e){}}
    const st=b.v57||{};if(st.bfSpin>b.time)spin++;up+=b.enemies.filter(e=>e.bfUp).length?1:0;pup=Math.max(pup,b.enemies.filter(e=>!e.dead&&e.jyPup).length);for(const e of b.enemies)maxyy=Math.max(maxyy,e.yyN||0);}
  keys.KeyD=keys.KeyA=keys.KeyS=keys.KeyW=false;window.setTimeout=ST;A_bolt=_ab;v57Seal=_seal;dmgEnemy=_de;
  return {C,spin,up,pup,maxyy,el:b.elite&&{dead:b.elite.dead,tal:b.elite.tal}};},[k,lv]);
 console.log(k,lv,JSON.stringify(r));}
console.log('ERR',errs.slice(0,8));await br.close();})();
