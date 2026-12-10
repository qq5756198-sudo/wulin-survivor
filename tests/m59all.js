const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext()).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));p.on('console',m=>{if(m.type()==='error')errs.push('C:'+m.text().slice(0,150));});
await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
const VARS=(process.argv[3]||'sig').split(',');const ks=(process.argv[2]||'xianglong,dugu,tanzhi,hama,yunv,qiankun,jiuyang,lingbo,yiyang,liumai,taiji,zhemei,bangfa,jiuyin,xixing,anran').split(',');
for(const k of ks)for(const VAR of VARS)for(const lv of [5]){
 const r=await p.evaluate(([k,lv,VAR])=>{localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.systemOn=true;run.skills={};run.skills[k]=lv;run.level=10;run.v57u={};run.v59b={};if(k.startsWith('F:')){const [a,c]=k.slice(2).split('+');run.skills={};run.skills[a]=3;run.skills[c]=3;const o=fuseOptions()[0];fuseGain(o);run.skills[o.k]=+lv;window.FID=o.k;}const SKID=window.FID||k;run.v59b[SKID]=VAR;
  state='map';run.pos={f:8,i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle('elite');clearUI();battle.paused=false;const b=battle;
  const T=[];const _m=msg,_a=addNum,_n=note;msg=function(s){T.push(String(s));return _m.apply(this,arguments);};addNum=function(x,y,v){if(typeof v==='string')T.push(v);return _a.apply(this,arguments);};note=function(s){T.push(String(s));return _n.apply(this,arguments);};
  const ST=window.setTimeout,Q=[];window.setTimeout=(fn,ms)=>{Q.push([b.time+(ms||0)/1000,fn]);return 0;};
  let kills=0;const P=player;let maxGas=0,maxHeat=0,pup=0,fx=0;
  for(let f=0;f<15*60;f++){if(battle!==b||b.won)break;clearUI();b.paused=false;player.inv=Math.max(player.inv,.0);if(run.hp<S.maxHp*.3&&k!=='anran')run.hp=S.maxHp;if(k==='anran')run.hp=Math.max(S.maxHp*.3,run.hp);
    const a=f/60*1.3;keys.KeyD=Math.cos(a)>0;keys.KeyA=Math.cos(a)<0;keys.KeyS=Math.sin(a)>0;keys.KeyW=Math.sin(a)<0;if(k==='xianglong'&&(f%240)<90){keys.KeyD=keys.KeyA=keys.KeyS=keys.KeyW=false;}
    keys.KeyF=(f%300===0);
    updateBattle(1/60);for(let qi=Q.length-1;qi>=0;qi--)if(Q[qi][0]<=b.time){const fn=Q[qi][1];Q.splice(qi,1);try{fn();}catch(e){T.push('ERRQ '+e.message);}}
    const st=b.v57||{};maxGas=Math.max(maxGas,st.gas||0);maxHeat=Math.max(maxHeat,st.heat||0);pup=Math.max(pup,b.enemies.filter(e=>!e.dead&&e.jyPup&&e.charmT>0).length);fx=Math.max(fx,(st.fx||[]).length);}
  keys.KeyD=keys.KeyA=keys.KeyS=keys.KeyW=keys.KeyF=false;window.setTimeout=ST;msg=_m;addNum=_a;note=_n;
  const cnt={};for(const s of T){const key=s.replace(/[0-9.]+/g,'#').slice(0,22);cnt[key]=(cnt[key]||0)+1;}
  const rd=(run.rep&&run.rep.dmg)||{};return {fid:window.FID||'',fn:window.FID?SK[window.FID].n:'',dmg:JSON.stringify(Object.fromEntries(Object.entries(rd).map(([a,v])=>[a,Math.round(v)]))),t:b.time.toFixed(0),won:!!b.won,hp:Math.round(run.hp),xx:run.xx,gas:maxGas.toFixed(1),heat:maxHeat.toFixed(1),pup,fx,cnt:Object.entries(cnt).filter(([s])=>!/^\d|^#/.test(s)).sort((a,b)=>b[1]-a[1]).filter(([s])=>/烈日|纯阳|蛤蟆|反震|面无|洛神|飞龙|六剑|移魂|吞天|乾坤一掷|一指/.test(s)).map(([s,n])=>s+'×'+n).join(' | ')};},[k,lv,VAR]);
 console.log(k,VAR,r.dmg.slice(0,90),r.cnt.slice(0,60));}
console.log('ERR',errs.slice(0,8));await br.close();})();
