const {chromium}=require('playwright');
(async()=>{const br=await chromium.launch();for(const [w,h,m] of [[1280,720,false],[844,390,true]]){const p=await (await br.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m})).newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(1,3).join('|')));p.on('console',x=>{if(x.type()==='error')errs.push(x.text().slice(0,300))});
 await p.goto('file://'+process.cwd()+'/g.html');await p.waitForTimeout(1500);const W=w;
 const notes=[];await p.exposeFunction('__n',t=>notes.push(t));await p.evaluate(()=>{const _n=note;note=function(t){window.__n(String(t));return _n.apply(this,arguments);};const _m=msg;msg=function(t){window.__n('MSG '+t);return _m.apply(this,arguments);};});
 const dlg=async()=>{for(let i=0;i<60;i++){const t=await p.evaluate(()=>{const d=document.querySelector('.dlg');if(!d)return null;d.click();return 1;});if(!t)break;await p.waitForTimeout(20);}};
 // 开局三选一 + 悬念
 await p.evaluate(()=>{localStorage.clear();startRun();clearUI();run.boonDone=true;state='map';showMap();});await p.waitForTimeout(700);
 console.log(W,'CQ',await p.evaluate(()=>(UI.querySelector('.xn7')||{}).innerText));await p.screenshot({path:`s_cq_${W}.png`});
 await p.evaluate(()=>UI.querySelector('.card').click());await p.waitForTimeout(400);
 // 战斗：气氛条 + 精英击杀
 await p.evaluate(()=>{clearUI();run.skills.xianglong=4;run.skills.dugu=4;run.pos={f:3,i:0};computeStats();run.hp=S.maxHp;startBattle('elite');});await dlg();
 for(let s=0;s<14;s++){await p.evaluate(()=>{for(let k=0;k<120;k++)if(battle&&!battle.paused&&!battle.won&&state==='battle'){const b=battle;run.hp=S.maxHp;run.hypeAdd=(run.hypeAdd||0)+.6;if(b.elite&&!b.elite.dead&&k%10===0)dmgEnemy(b.elite,400,0,0,0);updateBattle(1/60);}});await dlg();
  await p.evaluate(()=>{const c=UI.querySelector('#ui .card');if(c&&state==='battle')c.click();});if(s===6)await p.screenshot({path:`s_battle_${W}.png`});}
 console.log(W,'BATTLE',await p.evaluate(()=>JSON.stringify({hype:Math.round(battle.hype||0),stand:run.standN,won:battle.won,pg:Object.keys(CDX.pg||{}).length,chest:!!battle.chest})));
 // 宝箱
 await p.evaluate(()=>{const b=battle;b.chest={x:player.x,y:player.y,t:0,opened:false,boss:false,from:'测试'};openChest();});await p.waitForTimeout(300);await p.screenshot({path:`s_chest_${W}.png`});await p.waitForTimeout(1500);
 console.log(W,'CHEST',await p.evaluate(()=>run.chestN+' top '+run._chestTop+' '+[...UI.querySelectorAll('.card')].map(c=>c.innerText.split('\n')[0]).join(',')));
 // 死亡
 await p.evaluate(()=>{clearUI();run.pos={f:5,i:0};computeStats();run.hp=S.maxHp;startBattle('elite');});await dlg();
 await p.evaluate(()=>{for(let k=0;k<200;k++)if(!battle.paused)updateBattle(1/60);player.inv=0;run.relics=[];computeStats();run.hp=1;S.dodge=0;hurt(999);});await p.waitForTimeout(500);await p.screenshot({path:`s_rewind_${W}.png`});await p.waitForTimeout(2300);
 console.log(W,'DEATH',await p.evaluate(()=>((UI.querySelector('.hint7')||{}).innerText||'-')+' || '+((UI.querySelector('.news7')||{}).innerText||'-').replace(/\n/g,' ')+' || '+((UI.querySelectorAll('.xn7')[0]||{}).innerText||'-').replace(/\n/g,' ')));
 await p.screenshot({path:`s_over_${W}.png`,fullPage:true});
 // 名册
 await p.evaluate(()=>{showTitle();CDX_TAB='tm';showCodex();});await p.waitForTimeout(300);await p.screenshot({path:`s_codex_${W}.png`});
 console.log(W,'CODEX',await p.evaluate(()=>(UI.querySelector('.pg7')||{}).innerText.slice(0,120)+' | '+(UI.querySelector('.nm7')||{}).innerText));
 // 升级卡发光
 await p.evaluate(()=>{clearUI();run.pos={f:2,i:0};startBattle('battle');});await dlg();await p.evaluate(()=>{run.systemOn=true;battle.pendingLv=1;openLevelUp();});await p.waitForTimeout(200);
 console.log(W,'LV near',await p.evaluate(()=>UI.querySelectorAll('.near7').length+'/'+UI.querySelectorAll('.card').length));
 console.log(W,'NOTES',[...new Set(notes)].filter(t=>/残页|起立|悬念|击破|光/.test(t)).join(' || ').slice(0,500));
 console.log(W,'ERR',errs);}
 await br.close();})();
