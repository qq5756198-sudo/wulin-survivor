// ================= v30：宿敌 =================
const RIVALS={
 chixiao:{n:'赤霄',civ:'六阶 · 星焰族',k:'ch21',col:'#ff6a3a',sc:2.2,r:28,spd:120,ab:['blink','charge','triple','blink'],
   d:'星焰族的剑道天才，号称“六阶同辈无敌手”',
   hi:['三阶的？听说你在海选里挺能跳。今天我来教你，什么叫阶。','又见面了。上次是我大意。这次，你的剑路我全看过了。','你那套%SK%，我已经拆了一百遍。','最后一次。输给你？星焰族的史书里不会有这一页。'],
   lose:['……你的剑比我快？不可能，是场地问题。','我只是在热身。你别得意。','你……到底在三阶藏了多少年？','……我输了。但我不服。'],
   mode:['乱入','偷袭','抢怪']},
 mujia:{n:'穆迦',civ:'五阶 · 岩甲族',k:'ch22',col:'#c8a070',sc:2.3,r:34,spd:80,ab:['slam','charge','ring','slam'],
   d:'岩甲族的重装斗士，一身甲能扛住恒星炮',
   hi:['你就是那个三阶的？我的甲，你连道印子都留不下。','上次是甲没穿好。这次是新甲。','你的%SK%打不穿我。我专门为它换了甲。','我把全族最硬的甲都穿来了。来。'],
   lose:['甲……裂了？这甲扛过恒星炮！','这次也是甲的问题。','你的手是什么做的……','……甲碎了。人还站着。我认，这一场。'],
   mode:['乱入','抢怪','乱入']},
 yisela:{n:'伊瑟拉',civ:'六阶 · 光翼族',k:'ch16',col:'#c9a8ff',sc:2.1,r:28,spd:96,ab:['orbs','ring','summon','orbs'],
   d:'光翼族的星术师，最看不起“靠肉体打架的低等文明”',
   hi:['肉体凡胎，也配站在光幕底下？','又是你。真吵。这次我带了更大的星阵。','你只会%SK%吧？我连反制都写好了。','好吧。我承认你有点意思。所以这次我认真了。'],
   lose:['……星阵被打散了？这不符合计算。','计算有误差。下次修正。','你的武功……没有公式。','……我收回“凡胎”这两个字。只收回这两个。'],
   mode:['偷袭','乱入','抢怪']}};
for(const k in RIVALS){const c=RIVALS[k];if(!EVIS[c.k])EVIS[c.k]={w:c.k+'_run',h:c.k+'_hit',d:c.k+'_death',sh:14,col:c.col,fly:0};}
const HERO_RV=['口气不小。打完再说。','你那叫阶？我那叫一辈子。','拆了一百遍？那你应该知道，我还有一百零一种。','不服？好，下次接着打。我历飞雨从不怕人记仇。'];
function rvPlan(){const a1=shuffle([3,4,5,6,7,8,9,10,11,12,13]).slice(0,2).sort((x,y)=>x-y),a2=shuffle([17,18,19,20,21,22,23]).slice(0,2).sort((x,y)=>x-y);
  return {id:pick(Object.keys(RIVALS)),fl:[...a1,...a2],n:0,done:false,ally:false};}
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.rv=rvPlan();return r;};}
function rvTopSkill(){const R0=run.rep;if(!R0)return null;const e=Object.entries(R0.dmg).filter(([k])=>SK[k]&&k!=='wrench').sort((a,b)=>b[1]-a[1])[0];return e?e[0]:null;}
function rvDue(){const v=run&&run.rv;if(!v||v.done||v.ally&&v.n>=4)return false;const b=battle;if(!b||b.kind==='boss')return false;const f=gF();return v.n<v.fl.length&&f>=v.fl[v.n];}
function rvSpawn(){const b=battle,v=run.rv,c=RIVALS[v.id],p=player,i=v.n,f=DF(b.floor);const last=i>=3||(run.act!==2&&i>=1&&gF()>=13&&false);
  const mode=c.mode[i%c.mode.length],a=rand(0,6.28),d=mode==='偷袭'?160:460;
  const hp=Math.round(950*(1+.22*f)*(1+.25*i)*(A2()?1.2:1));
  const e=mkChampLike({...c,n:c.n},hp,p.x+Math.cos(a)*d,p.y+Math.sin(a)*d*.7,{dmg:14+f*1.7,adm:16+f*2.2,noChest:true,rival:1,name:`宿敌 · ${c.n}`});
  const top=i>=1?rvTopSkill():null;if(top){e.resist=top;}
  b.enemies.push(e);b.rival=e;v.cur=i;fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);shake(8);
  const line=c.hi[Math.min(i,3)].replace('%SK%',top?SK[top].n:'招式');
  msg(`宿敌${mode}：${c.civ} · ${c.n}`,3,true);council(`${c.n}（${c.civ}）`,line);
  setTimeout(()=>{if(battle===b)council('历飞雨',HERO_RV[Math.min(i,3)]);},2600);
  if(top)setTimeout(()=>{if(battle===b)note(`${c.n}针对你的${SK[top].n}换了打法：这门武功打他只有一半伤害`,'#ff9a72');},1200);
  if(mode==='偷袭'){hurt(Math.round(8+f*1.5));addNum(p.x,p.y-40,'偷袭！',true);}
  if(mode==='抢怪')e.steal=6;
  dm(['【全场】宿敌来了！','【赌坊】这场重新开盘','【禾星】大哥小心！','【星焰】让他见识一下六阶'],3);}
function rvUpd(dt){const b=battle;if(!b||b.won)return;if(!b.rival&&!b.rvChecked&&b.time>6){b.rvChecked=1;if(rvDue())rvSpawn();}
  const e=b.rival;if(e&&e.steal>0&&!e.dead){e.steal-=dt;if((e.stA=(e.stA||0)-dt)<=0){e.stA=.5;for(const o of b.enemies)if(o!==e&&!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<160){rawDmg(o,30+DF(b.floor)*4,'#ff9a72');}}
    if(e.steal<=0)note(`${RIVALS[run.rv.id].n}：抢够了，该你了。`,'#ff9a72');}
  if(e&&e.dead&&!b.rvWin){b.rvWin=1;rvDefeat(e);}
  rvAllyUpd(dt);}
function rvDefeat(e){const b=battle,v=run.rv,c=RIVALS[v.id],i=v.cur;v.n++;
  council(`${c.n}（${c.civ}）`,c.lose[Math.min(i,3)]);b.crystals=(b.crystals||0)+40+i*20;healPct(.2);note(`击败宿敌 ${c.n}：+${40+i*20} 晶石（结算时到手），回复 20% 生命`,'#ffd23c');
  run.rvBeat=(run.rvBeat||0)+1;dm(['【全场】宿敌又输了！','【赌坊】庄家哭了','【禾星】大哥威武！'],3);
  if(v.n>=v.fl.length||i>=3){v.done=true;run.rvPending=1;note(`${c.n}被打服了。这场打完，决定怎么处置他。`,'#ffd23c');}}
function rvFinal(after){const v=run.rv,c=RIVALS[v.id];run.rvPending=0;
  const el=setUI(`<div class="panel" style="max-width:860px"><div class="sub" style="letter-spacing:.3em">宿 敌 · 打 服</div><h2>${c.n}跪在擂台上</h2>
   <p>${c.civ}的${c.n}，四次都输给了你。全场的光幕都对准了这里，等你怎么处置他。</p>
   <div class="cards">${cardHtml({i:0,rar:4,seal:sealHtml('收','gold'),name:'收他当帮手',tag:'以后每场战斗他替你打',desc:`${c.n}从此跟着你：每场战斗都会出现在你身边，自动攻击敌人。`})}
   ${cardHtml({i:1,rar:3,seal:sealHtml('辱','jade'),name:'当众羞辱',tag:'换一笔大奖励',desc:'让他当着全场说一遍“地球是三阶里最强的”。得 150 晶石、一件随机遗物和一大波弹幕。'})}</div></div>`,'dim');
  bindCards(el,i=>{clearUI();if(i===0){v.ally=true;setTimeout(()=>council(c.n,'……行。跟着你，至少不会无聊。'),300);note(`${c.n}成了你的帮手`,'#7fe8c4');}
    else{run.crystals+=150;if(run.q)run.q.shame=1;try{const pool=Object.keys(RELICS).filter(r=>!run.relics.includes(r));if(pool.length)gainRelic(pick(pool));}catch(_){}
      setTimeout(()=>council(c.n,'……地球……是三阶里……最强的。'),300);}
    after();});}
{const _sm=showMap;showMap=function(...a){if(run&&run.rvPending&&state!=='over'){rvFinal(()=>showMap(...a));return;}return _sm.apply(this,a);};}
// 帮手：跟在身边，每 0.9 秒在敌人身上砍一刀
function rvAllyUpd(dt){const b=battle,v=run&&run.rv;if(!b||!v||!v.ally||b.won)return;const p=player;
  const A=b.ally||(b.ally={x:p.x-60,y:p.y+20,cd:1,fx:1,an:0});const c=RIVALS[v.id];
  const t=nearest(A.x,A.y,320);const tx=t?t.x:p.x-50,ty=t?t.y:p.y+20,dx=tx-A.x,dy=ty-A.y,d=Math.hypot(dx,dy)||1;
  if(Math.hypot(A.x-p.x,A.y-p.y)>380){A.x=p.x-40;A.y=p.y+20;}
  if(d>40){A.x+=dx/d*Math.min(d,240*dt);A.y+=dy/d*Math.min(d,240*dt);A.fx=dx>0?1:-1;A.an+=dt*8;}
  A.cd-=dt;if(t&&d<90&&A.cd<=0){A.cd=.9;const f=DF(b.floor);b.atks.push(A_image({x:t.x,y:t.y,fx:A.fx,R:70,dmg:(30+f*6),sk:'ally'}));puff(t.x,t.y,6,c.col,140,3,.3);}}
function rvAllyDraw(){const b=battle,v=run&&run.rv;if(!b||!b.ally||!v||!v.ally)return;const A=b.ally,s=SPR[RIVALS[v.id].k+'_run'];if(!s)return;const q=w2l(A.x,A.y);
  LC.drawImage(shadowTex(9),q.x-9,q.y-2);drawSpr(LC,s,Math.floor(A.an)%s.n,q.x,q.y,A.fx<0,.8);}
{const _l=drawV12Lo;drawV12Lo=function(){_l();try{rvAllyDraw();}catch(_){}};}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{rvUpd(dt);}catch(e){console.error(e);}};}
{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){if(e&&e.resist&&CUR_SK===e.resist)base*=.5;return _d(e,base,kx,ky,knock);};}
// 精英战里宿敌被打倒不触发精英胜利；普通战照常
