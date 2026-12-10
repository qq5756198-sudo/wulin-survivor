const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();const p=await (await br.newContext({viewport:{width:1280,height:720}})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const o={};localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;
  run.route=0;run.bossPick={1:'jianhun',2:'gesa',3:'lingkong'};
  const a1=[{t:'x'},{sys:true,t:'记忆碎片解封。'},{mem:true,who:'乔峰（回忆）',t:'m'},{who:'历飞雨',t:'放心。从我手里出去的掌法，从来没丢过脸。'},{who:'历飞雨',t:'搬货的。……顺便，把那个万星大会也搬了。走吧。'}];
  o.a1A=v58Post(a1.slice()).map(l=>l.t).join('/');run._v58a1=0;run.route=1;run.bossPick[1]='queen';o.a1B=v58Post(a1.slice()).map(l=>(l.who||'')+l.t).join('/').slice(0,300);
  // pA
  run.act=2;run.base=15;run.pos={f:2,i:0};run.score2=0;v58Fx('pA');addScore(10);o.pA=run.score2;
  // pages
  CDX.pg={};run.act=1;for(let i=0;i<30;i++)pageDrop();o.pg1=Object.keys(CDX.pg).map(Number).sort((a,b)=>a-b).join(',');
  run.act=3;for(let i=0;i<40;i++)pageDrop();o.pg3=Object.keys(CDX.pg).length;
  CDX_TAB='tm';showCodex();o.codex=[...UI.querySelectorAll('.pg7 > div')].filter(d=>/卷/.test(d.textContent)).map(d=>d.textContent).join(' | ');clearUI();
  // gu relics
  o.gu=GUK.length+' '+GUK.map(k=>RELICS[k].ic).join('');
  return o;});
 console.log(JSON.stringify(r,null,1));
 // 战斗：全古痕 + 只准扳手
 const r2=await p.evaluate(()=>{const o={};localStorage.clear();startRun();clearUI();run.boonDone=1;run.cqDone=1;run.act=3;run.base=25;run.route=2;run.level=20;
   run.skills.xianglong=4;run.skills.dugu=3;for(const k of GUK)gainRelic(k);computeStats();o.dmg=S.dmg.toFixed(2);o.armor=S.armor;
   run.v58pC='next';run.pos={f:3,i:0};startBattle('battle');const b=battle;b.paused=false;clearUI();
   let maxSk=0,fired={};const _fs=fireSkill;fireSkill=function(id){fired[id]=1;return _fs.apply(this,arguments);};
   for(let i=0;i<60*45;i++){if(battle!==b||b.won)break;if(b.paused){b.paused=false;clearUI();}if(b.pendingLv>0)b.pendingLv=0;updateBattle(1/60);}
   o.fired=Object.keys(fired).join(',');o.skills=Object.keys(run.skills).join(',');o.wr=b.v58wr;o.hp=Math.round(run.hp)+'/'+S.maxHp;o.kills=b.kills;o.ebul=b.ebul.length;
   return o;});
 console.log(JSON.stringify(r2));
 console.log('ERR',errs);await br.close();})();
