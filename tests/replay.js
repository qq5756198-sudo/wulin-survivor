// 对比测试（整理代码的安全网）：固定随机数、虚拟时钟，让机器人按固定剧本打三幕，
// 每 1 秒记一次状态指纹。同一份代码跑两次必须完全一样；合并补丁后的代码也必须和合并前一样。
// 用法：node replay.js 游戏.html 输出.json [种子]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const FILE=path.resolve(process.argv[2]||'g.html'),OUT=process.argv[3]||'replay.json',SEED=+(process.argv[4]||1);
const T0=Date.now();(async()=>{const br=await chromium.launch();const ctx=await br.newContext({viewport:{width:960,height:540}});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.addInitScript((seed)=>{
  // 固定随机数
  let s=seed>>>0||1;Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
  // 虚拟时钟和计时器：页面里的时间只在测试推进时才走
  let T=0;const B=1765000000000;window.__VT={now:()=>T};
  performance.now=()=>T;Date.now=()=>B+Math.floor(T);
  const _D=Date;window.Date=class extends _D{constructor(...a){if(a.length)super(...a);else super(B+Math.floor(T));}static now(){return B+Math.floor(T);}};
  let id=1;const Q=new Map();
  window.setTimeout=(f,ms,...a)=>{const k=id++;Q.set(k,{f,a,t:T+Math.max(0,+ms||0),rep:0});return k;};
  window.setInterval=(f,ms,...a)=>{const k=id++;const m=Math.max(1,+ms||0);Q.set(k,{f,a,t:T+m,rep:m});return k;};
  window.clearTimeout=window.clearInterval=k=>{Q.delete(k);};
  let R=[];window.requestAnimationFrame=f=>{R.push(f);return R.length;};window.cancelAnimationFrame=()=>{};
  window.__VT.step=(ms)=>{T+=ms;
    for(let guard=0;guard<500;guard++){let best=null,bk=0;for(const [k,q] of Q)if(q.t<=T&&(!best||q.t<best.t||(q.t===best.t&&k<bk))){best=q;bk=k;}
      if(!best)break;if(best.rep)best.t+=best.rep;else Q.delete(bk);if(typeof best.f==='function')try{best.f(...best.a);}catch(e){console.error(e);}}
    const fs0=R;R=[];for(const f of fs0)try{f(T);}catch(e){console.error(e);}};
 },SEED);
 await p.goto('file://'+FILE);
 // 页面加载要等字体和精灵（真实异步），之后一切都靠虚拟时钟
 for(let i=0;i<60;i++){const ok=await p.evaluate(()=>typeof showTitle==='function'&&typeof startRun==='function'&&!document.getElementById('boot'));if(ok)break;await p.evaluate(()=>__VT.step(50));await p.waitForTimeout(50);}
 const plan=[[1,['battle','battle','elite','battle','boss']],[2,['battle','elite','battle','boss']],[3,['battle','elite','boss']]];
 const fp=[];
 await p.evaluate(()=>{
  window.__FP=()=>{const b=battle,P=typeof player!=='undefined'?player:null,r=x=>Math.round(x*10)/10;
    let n=0,hp=0;if(b)for(const e of b.enemies)if(!e.dead){n++;hp+=isFinite(e.hp)?e.hp:0;}
    return [state,run?run.act:0,run&&run.pos?gF():0,b?b.kind:'',b?r(b.time):0,run?r(run.hp):0,P?r(P.x):0,P?r(P.y):0,n,Math.round(hp),run?run.crystals:0,run?run.kills:0,run?run.level:0,
      run?Object.entries(run.skills).map(([k,v])=>k+v).sort().join(','):'',run?run.relics.length:0,b?(b.won?1:0):0,__DEATHS].join('|');};
  window.__DEATHS=0;const _go=gameOver;window.__GO=_go;gameOver=function(){__DEATHS++;run.hp=Math.round(S.maxHp*.5);if(battle){battle.dead=false;}};
  window.__UI=()=>{if(state==='over'||state==='title')return 0;const d=document.querySelector('.dlg');if(d){d.click();return 1;}
    const cs=[...document.querySelectorAll('#ui .card:not(.dis)')];if(cs.length){cs[0].click();return 1;}
    const bt=[...document.querySelectorAll('#ui button')].filter(x=>!/放下|离开|返回|不接|跳过/.test(x.textContent));if(bt.length&&state!=='battle'){bt[0].click();return 1;}
    if(battle&&battle.paused&&state==='battle'&&bt.length){bt[0].click();return 1;}return 0;};
  window.__Bot=()=>{const b=battle,P=player;if(!b||state!=='battle'||b.paused||b.won){TOUCH.on=false;return;}
    let vx=0,vy=0;for(const e of b.enemies){if(e.dead)continue;const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)+1;const rr=(e.r||20)+(e.big||e===b.boss?90:40);if(d<rr){const w=2/(d*d);vx+=dx*w;vy+=dy*w;}}
    for(const q of b.ebul||[]){const dx=P.x-q.x,dy=P.y-q.y,d=Math.hypot(dx,dy)+1;if(d<150){const w=2/(d*d);vx+=dx*w;vy+=dy*w;}}
    let mx=0,my=0;const l=Math.hypot(vx,vy);if(l>1e-6){mx=vx/l;my=vy/l;}else{const a=b.time*.7;mx=Math.cos(a);my=Math.sin(a);}
    const cd=Math.hypot(P.x,P.y);if(cd>700){mx-=P.x/cd;my-=P.y/cd;}
    TOUCH.on=true;TOUCH.mx=mx;TOUCH.my=my;};
 });
 const step=async(n)=>p.evaluate((n)=>{const out=[];for(let i=0;i<n;i++){__UI();__Bot();__VT.step(1000/60);if(i%60===59)out.push(__FP());}return out;},n);
 await p.evaluate(()=>{localStorage.clear();startRun();});
 fp.push(...await step(600));
 await p.evaluate(()=>{run.boonDone=1;run.cqDone=1;run.systemOn=true;run.route=1;run.line={1:1,2:1,3:1};for(const k of ['xianglong','dugu','tanzhi'])gainSkill(k);});
 for(const [act,floors] of plan){
  if(act===2)await p.evaluate(()=>{clearUI();run.act=2;run.base=15;NF=10;});
  if(act===3)await p.evaluate(()=>{clearUI();run.act=2;run.base=15;startAct3();});
  fp.push(...await step(300));
  for(let i=0;i<floors.length;i++){const kind=floors[i];
   await p.evaluate(([i,kind])=>{clearUI();state='map';run.pos={f:Math.max(0,(kind==='boss'?NF-1:i*2+1)-1),i:0,next:[0]};computeStats();run.hp=S.maxHp;startBattle(kind);},[i,kind]);
   const K=+(process.env.RP_K||1);const lim=Math.round((kind==='boss'?90:kind==='elite'?50:30)*K);
   for(let s=0;s<lim;s+=5){fp.push(...await step(300));if(await p.evaluate(()=>state!=='battle'||!battle||battle.won))break;}
   fp.push(...await step(300));
   await p.evaluate(()=>{if(state==='over'){run.hp=S.maxHp;}});
  }}
 const crypto=require('crypto');const h=crypto.createHash('sha1').update(fp.join('\n')).digest('hex').slice(0,12);
 fs.writeFileSync(OUT,JSON.stringify({hash:h,n:fp.length,errs,fp}));
 console.log('hash',h,'frames(sec)',fp.length,'errs',errs.length,errs.slice(0,3));
 console.log('last',fp[fp.length-1],'wall',((Date.now()-T0)/1000).toFixed(0)+'s');await br.close();})();
