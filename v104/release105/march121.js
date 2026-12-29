// 五幕正篇。只把已结算的进度写入 run。子弹、标记和判定窗口随本场销毁。
const March121=(()=>{
 'use strict';
 const {min,max,round,cos,sin,hypot,PI}=Math;
 const gold='#ffd782',jade='#74f2d0',blue='#9ccaff',red='#ffae7d';
 const pt=p=>({x:p.x,y:p.y}),dist=(p,q)=>hypot(p.x-q.x,p.y-q.y);
 const live=e=>e&&!e.dead&&e.hp>0&&!e.puppet&&!e.shade114&&!e.actor88&&!e.drill112&&!(e.charmT>0);
 const prime=(b,e)=>e.big||e.champ||e.duel84||b.boss===e||b.elite===e||b.rival===e;
 const usable=b=>b?.m121&&!b.dead&&!b.won&&!b.paused&&!b.v58wr&&!b.a84?.unseal&&!b.a84?.down;
 const names=['抢回原片','砸开牢锁','接通航标'];
 const jobs=['留在金圈里录下原片','冲刺穿过青锁','依次碰到两个蓝色航标'];
 const aid=['看台齐声倒数，偷天换日 +30','小石替你挡下弹雨，护身 2 秒','黑匣子反锁炮口，炮火打回首领'];
 const memo=()=>run.m121||(run.m121={});
 const qkey=()=>TOUCH.dev?'夺':'Q';
 function enter(b){
  if(!b||b.echo121||echoTrial121||demo116||landDemo117||b.team83||b.trial88||b.ambush||run?.pos?.type==='ambush'||b.twin||run?.weaver90||!Elite114.modern())return;
  const a=run.act;
  if(a<4&&!b.open78&&(!run.pos?.done||routeK()==null))return;
  const m=b.m121={a,r:routeK(),first:!!b.open78,goal:null,age:0,n:0,count:0,round:0,wait:1.5,flash:null,phase:b.a98?.phase};
  if(a===1&&!m.first){
   m.final=b.kind==='boss';
   m.support=m.final&&(run.m121?.proof||0)>=2;
   // 每场最多一个场地目标。保留原来的试炼、事件和悬赏。
   m.seek=!m.final&&(b.kind==='elite'||b.floor%2===0||(run.m121?.proof||0)<2);
  }
  if(a===2){
   m.duel=b.kind==='boss';
   // 最多三场积分附加赛，避免随层数冲淡排名门槛。决赛用已赢到的旗。
   m.done=m.duel||(run.m121?.flags||0)>=3;
   m.stand=m.duel?min(3,run.m121?.flags||0):0
  }
  if(a===5){
   m.g=Array.isArray(run.a98?.pacts121)?run.a98.pacts121.slice():[];
   if(m.g[0]===2)charge(b,24);
   if(m.g[2]===2)player.inv=max(player.inv||0,2.4);
  }
 }
 function charge(b,n){b.ult=min(run.ultNeed||100,(b.ult||0)+n)}
 function sweep(b,o,r){b.ebul=b.ebul.filter(e=>e.own||dist(o,e)>r)}
 function hit(b,e,d,c){
  if(!live(e)||b.won||b.dead||b.a84?.down||b.a84?.unseal)return false;
  const before=e.hp,k=CUR_SK;
  try{CUR_SK='talent';rawDmg(e,max(1,round(d*(e.shield?.15:1))),c)}finally{CUR_SK=k}
  return e.hp<before||e.dead
 }
 function pulse(b,o,c=gold,r=56){
  b.m121.flash={...pt(o),c,r,t:b.time};
  puff(o.x,o.y,10,c,122,2,.32);sfx('palm')
 }
 function near(p,len=117){
  const a=Math.atan2(-p.y,-p.x),k=hypot(p.x,p.y)>200?a:(p.dx||p.dy?Math.atan2(p.dy,p.dx):0);
  return {x:p.x+len*cos(k),y:p.y+len*sin(k)}
 }
 function pass(b,m,o){
  m.goal=null;m.n=1;m.seek=false;charge(b,10);sweep(b,o,148);pulse(b,o,jade,114)
 }
 function cut(b,p,q){
  const m=b.m121,o=m.goal,through=(e,w)=>Craft121.segment(e,p,q,w);
  if(m.first&&b.first81?.wave===2&&!m.n&&live(b.open78)&&through(b.open78,19)){
   const e=b.open78;
   m.n=1;b.echo97=true;e.stunT=max(e.stunT||0,.55);
   sweep(b,e,165);pulse(b,e);hit(b,e,e.maxHp*.10,gold)
  }else if(m.a===1&&m.r===1&&o&&through(o,14))pass(b,m,o);
  else if(m.a===4&&m.open>b.time&&through(b.a84.e,19))counter(b)
 }
 function dash(b,p){
  if(!usable(b))return;
  const m=b.m121;m.from=pt(p);
  if(m.a===2&&!m.done&&m.bank&&m.goal&&b.time<=m.bank&&dist(m.goal,p)<=m.goal.r){
   m.bank=0;m.risk=b.time+5;m.points=0;m.age=0;
   m.goal={x:p.x+p.ddx*188,y:p.y+p.ddy*188,r:72};
  }
  if(m.g?.[0]===1&&!m.dash){m.dash=true;p.inv=max(p.inv,.78)}
  if(m.g?.[3]===2&&!(m.wind>b.time)){m.wind=b.time+7;sweep(b,p,185);pulse(b,p,jade,153)}
 }
 function cast(b,q){
  if(!usable(b))return;
  const m=b.m121;
  if(m.a===4&&m.open>b.time)counter(b);
  if(m.a!==5||!usable(b))return;
  if(m.g[1]===2&&!m.quick){m.quick=true;b.ready114=max(b.time,b.ready114-4)}
  // 心魔只学第一招的起手方向。伤害判定和预警共用原来的轨迹，换阶段时作废。
  const z=b.a98;
  if(z.shadow&&!z.frozen&&!z.copy121&&!(m.copied>b.time)){
   const u=q.o||player,a=Number.isFinite(q.a)?q.a:0;
   z.copy121={a,origin:pt(u),due:b.time+.48,phase:z.phase};
   m.copied=b.time+7
  }
 }
 function close(b){
  if(!usable(b))return;
  const m=b.m121;
  if(m.a===4&&m.open>b.time)counter(b);
  if(m.g?.[5]===2&&!m.returned&&run.hp<S.maxHp&&!b.a98.white){
   m.returned=true;healPct(.09);pulse(b,player,jade)
  }
 }
 function dodge(b){
  if(!usable(b))return;
  const m=b.m121;
  if(m.a===2&&m.stand>0&&!(m.rest>b.time)){
   m.stand--;m.n++;m.rest=b.time+2;charge(b,10);sweep(b,player,184);pulse(b,player,jade,160)
  }
  if(m.g?.[2]===0&&!m.focus){m.focus=true;charge(b,18)}
  if(m.g?.[4]===2&&!(m.last>b.time)){m.last=b.time+5;player.dashCd=0;pulse(b,player,jade)}
 }
 function first(b,m,p,dt){
  if(m.first)return;
  if(m.support&&!m.n&&live(b.boss)&&b.boss.hp<=b.boss.maxHp*.60){
   m.n=1;pulse(b,p,jade,170);
   if(m.r===0)charge(b,30);
   if(m.r===1){sweep(b,p,430);p.inv=max(p.inv,2)}
   if(m.r===2)hit(b,b.boss,min(tPD()*4,b.boss.maxHp*.065),blue);
   return
  }
  if(!m.seek||b.time<m.wait||b.time>23){m.goal=null;return}
  if(!m.goal)m.goal={...near(p),r:[77,32,49][m.r]};
  const o=m.goal;
  if(dist(p,o)>o.r)return;
  if(m.r===0){m.age+=dt;if(m.age>=1.65)pass(b,m,o)}
  if(m.r===2){
   if(!m.count){m.count++;pulse(b,o,blue);m.goal={x:o.x-143,y:o.y+67,r:49}}
   else pass(b,m,o)
  }
 }
 function second(b,m,p,dt){
  // 两分可守，向外冲刺押上这两分。走开不等于接受挑战。
  const t=b.time;
  if(m.done||t<m.wait)return;
  if(!m.goal)m.goal={...near(p),r:82};
  const o=m.goal;
  if(m.bank&&t>m.bank||m.risk&&t>m.risk||!m.bank&&!m.risk&&t>17){m.done=true;m.goal=null;return}
  if(m.bank||dist(p,o)>o.r)return;
  m.age+=dt;
  if(m.age>=(m.risk?1.65:1.25)){
   if(!m.risk){m.points=2;m.bank=t+2.5;pulse(b,o,jade,80)}
   else{m.points=5;m.done=true;m.goal=null;pulse(b,o);charge(b,12)}
  }
 }
 function third(b,m,p){
  const t=b.time;
  if(b.st7&&!m.seven){
   m.seven=true;m.goal=null;m.round=0;m.wait=t+3.2
  }
  if(!m.goal){
   if(t<m.wait||m.round>=(m.seven?2:3))return;
   m.goal={...pt(p),r:117,t};m.round++;return
  }
  const o=m.goal;
  if(t-o.t<1.55)return;
  m.wait=t+8;m.goal=null;
  if(dist(o,p)<o.r)return;
  const list=b.enemies.filter(e=>live(e)&&dist(e,o)<=o.r+min(38,e.r||0)).sort((a,e)=>Number(prime(b,e))-Number(prime(b,a))).slice(0,8);
  pulse(b,o,blue,o.r);sweep(b,o,o.r);
  if(!list.length)return;
  m.n++;charge(b,8);
  for(const e of list)hit(b,e,prime(b,e)?min(tPD()*2.3,e.maxHp*.032):tPD()*1.7,blue)
 }
 function window4(b){
  if(!usable(b)||b.a98||b.m121.a!==4)return;
  const m=b.m121;
  if(!(m.open>b.time)&&!(m.rest>b.time))m.open=b.time+2.35
 }
 function counter(b){
  const s=b.a84,m=b.m121,e=s.e;
  if(!live(e)||s.echo.length||s.down||s.unseal||!(m.open>b.time))return;
  m.open=0;m.rest=b.time+1.2;
  if(hit(b,e,min(e.maxHp*.03,tPD()*3),gold)){
   m.n++;pulse(b,e);s.flash.push({a:pt(player),z:pt(e),col:gold,t:b.time,w:4});
   if(b.ready114>b.time)b.ready114=max(b.time,b.ready114-1.5)
  }
 }
 // 各人的回礼只在末幕有效。白昼决战中途不提供治疗。
 const gifts=[
  [['拆船锤','伤害 +14%'],['舱门作盾','生命上限 +22，首次冲刺护身至少 0.78 秒'],['点火','每战入场时偷天换日 +24，护甲 +1']],
  [['改膛','伤害 +9%，招式范围 +10%'],['船板甲','生命上限 +20，护甲 +2'],['抢先手','每战首次精英技少等 4 秒，伤害 +6%']],
  [['反诘','伤害 +9%，每战首次完美闪避充能 +18'],['当庭担保','生命上限 +32，回复 25% 生命'],['先走一步','移速 +6%，每战开场护身至少 2.4 秒']],
  [['断镣','伤害 +10%，暴击率 +3%'],['背靠背','护甲 +3，生命上限 +15'],['一起跑','冲刺时扫开身边飞弹，间隔 7 秒。生命上限 +15']],
  [['无名拳谱','暴击率 +5%，伤害 +8%'],['记住名字','生命上限 +38，护甲 +1'],['错步','完美闪避重置冲刺，间隔 5 秒。移速 +4%']],
  [['万舰齐发','伤害 +12%，招式范围 +8%'],['避风港','生命上限 +25，护甲 +2'],['船医随行','护甲 +2。每战首次带伤收招回复 9%，白昼战除外']],
  [['先问一拳','伤害 +15%，暴击率 +2%'],['撑到天亮','生命上限 +35，护甲 +2'],['不坐神座','每战生命首次低于 30% 时清近弹并护身 1.6 秒。伤害 +6%']]
 ];
 const stat=[
  [[14],[0,22],[0,0,1]],[[9,0,0,0,10],[0,20,2],[6]],
  [[9],[0,32],[0,0,0,0,0,6]],[[10,0,0,3],[0,15,3],[0,15]],
  [[8,0,0,5],[0,38,1],[0,0,0,0,0,4]],[[12,0,0,0,8],[0,25,2],[0,0,2]],
  [[15,0,0,2],[0,35,2],[6]]
 ];
 function rewards(opts,i){
  if(!Elite114.modern()||!gifts[i]||landDemo117||run.weaver90)return;
  const a=run.a98;
  for(const [k,[name,d]] of gifts[i].entries())opts[k]=[name,d,()=>{
   const slots=a.pacts121||(a.pacts121=[]);if(slots[i]!=null)return;
   slots[i]=k;
   const [power=0,hp=0,armor=0,crit=0,area=0,speed=0]=stat[i][k],s=run.stat;
   s.dmg+=power/100;s.maxhp+=hp;s.armor+=armor;s.crit+=crit/100;s.area+=area/100;s.speed+=speed/100;
   run.hp+=hp;
   if(i===2&&k===1){computeStats();healPct(.25)}
  }]
 }
 function adjacent(i,j){return Number.isInteger(i)&&[1,6].includes(Math.abs(i-j))}
 function sun(b,o){
  if(!usable(b))return;
  const m=b.m121;
  if(adjacent(m.sun,o.n)){
   m.count++;sweep(b,player,215);player.inv=max(player.inv,1.08);pulse(b,player,jade,130)
  }
  m.sun=o.n
 }
 function fifth(b,m,p){
  const z=b.a98;if(!z||z.frozen)return;
  if(m.phase!==z.phase){m.phase=z.phase;m.copied=0}
  if(m.g[6]===2&&!m.stood&&run.hp>0&&run.hp<S.maxHp*.30){
   m.stood=true;sweep(b,p,230);p.inv=max(p.inv,1.6);pulse(b,p,gold,160)
  }
  if(z.count>m.count&&!z.white){
   const gained=z.count-m.count;m.count=z.count;
   // 每次真正拆掉的机关为后续交锋提供充能，不能反复触发。
   charge(b,6*gained)
  }
 }
 function imitate(b,warn){
  const z=b.a98,c=z.copy121;
  if(!c||c.due>b.time)return;
  if(c.phase!==z.phase){z.copy121=null;return}
  if(z.signals.some(s=>!s.fired&&s.end>b.time))return;
  const a=c.a,u=c.origin,dx=cos(a),dy=sin(a);
  const o={x:u.x-dx*240,y:u.y-dy*240},to={x:u.x+dx*325,y:u.y+dy*325};
  warn(b,o,to,31,b.a84.e.adm*.86,1.1,'line');
  const sig=z.signals.at(-1);
  sig.track=Ink104.path(o,to,15,2);
  z.copy121=null;z.next=max(z.next,b.time+1.55)
 }
 function step(b,dt){
  if(!usable(b))return;
  const m=b.m121,p=player;
  if(m.from){
   cut(b,m.from,p);m.from=p.dashT>0?pt(p):null;
   if(!usable(b))return
  }
  if(m.a===1)first(b,m,p,dt);
  if(m.a===2)second(b,m,p,dt);
  if(m.a===3)third(b,m,p);
  if(m.a===5)fifth(b,m,p)
 }
 function won(b){
  const m=b?.m121;
  if(!m||!b.won||b.dead||m.paid||b.v58wr)return;
  m.paid=true;
  const r=memo(),str=s=>{m.receipt=s};
  if(m.first&&m.n){run.rerolls=(run.rerolls||0)+1;str('一掌接一掌 · 击破裂锋掌印，换一批 +1')}
  if(m.first&&m.n)r.palm=true;
  if(m.a===1&&!m.first&&m.n){
   if(m.final){str(aid[m.r]);r.aid=true;return}
   r.proof=(r.proof||0)+1;
   const free=r.proof===1;
   if(free)run.rerolls=(run.rerolls||0)+1;else run.crystals+=15;
   str(names[m.r]+' · '+(free?'换一批 +1':'晶石 +15')+(r.proof===2?' · 首领战援手已就位':''))
  }
  if(m.a===2&&m.duel&&m.n)str('看台举旗 '+m.n+' 次 · 完美闪避清弹，每次额外充能 +10');
  if(m.a===2&&m.points){
   const before=run.score2||0;addScore(m.points,'争擂');
   r.flags=(r.flags||0)+1;r.points=(r.points||0)+(run.score2||0)-before;
   str((m.points>2?'连夺两旗':'守住一旗')+' · 海选积分 +'+((run.score2||0)-before))
  }
  if(m.a===2&&!m.points&&m.risk)str('第二面旗没守住，本场夺旗得 0 分');
  if(m.a===3&&m.n){
   r.cannons=(r.cannons||0)+m.n;
   str('裁决炮反打 '+m.n+' 次 · 每次命中充能 +8')
  }
  if(m.a===5&&m.count&&b.a98?.white)r.suns=m.count;
  if(m.a===4&&m.n){
   r.counters=(r.counters||0)+m.n;
   str('抓住破绽 '+m.n+' 次 · '+b.a84.c.n)
  }
 }
 function receipt(b){return b?.m121?.receipt?'<div class="proof121">'+esc(b.m121.receipt)+'</div>':''}
 function advice(a,r){
  if(a===1){
   if(r==null)return '裂锋胸前有一道掌印，冲刺穿过去，胜后多一次换牌。';
   return jobs[r]+'，过关才算数。已完成 '+(run.m121?.proof||0)+' 场，满 2 场，首领六成血时有人帮你。'
  }
  if(a===2){
   const n=run.m121?.flags||0;
   return (n<3?'守旗得 2 分。圈内冲刺押上 2 分，5 秒内守住新旗得 5 分，失手得 0 分。胜后结算。':'')+'已夺旗 '+n+'/3，决赛每面旗让一次完美闪避清弹，额外充能 10。'
  }
  if(a===3)return '裁决炮瞄准你脚下。把敌人引入蓝圈，自己在开炮前出去。命中伤敌并充能 8，每战最多三炮，七阶登场后再来两炮。';
  if(a===4)return '拆掉对手的关键招式，金环亮起时用精英技出手、收招，或冲刺穿过对手，追加一击并减冷却 1.5 秒。';
  if(a===5)return '拆掉炮台、锁链或拿回金页，充能 +6。相邻夺日能扫开身边飞弹。心魔记得你的出手方向。';
  return ''
 }
 function info(b){
  if(!b?.m121)return '';
  const m=b.m121,items=m.g?.map((k,i)=>gifts[i]?.[k]?.[0]).filter(Boolean).join(' · ');
  return '<div class="proof121">'+esc(advice(m.a,m.r))+(items?'<small>'+esc(items)+'</small>':'')+'</div>'
 }
 function side(){
  if(!run||run.act>3||!Elite114.modern()||run.weaver90||demo116||landDemo117||echoTrial121)return '';
  return '<div class="proof121">'+esc(advice(run.act,routeK()))+'</div>'
 }
 function tip(id){
  if(!Elite114.modern()||landDemo117||run.weaver90)return '';
  if(id<9)return [' 躲枪后贴近',' 躲开锁圈',' 反弹后',' 拾页后',' 避开龙息',' 连躲三枪',' 引他打空',' 点锁后',' 破替身后'][id]+'，见金环冲穿或用精英技追击。';
  const k=Chapter98.current();
  return k==='white'?' 连取相邻两日，清弹护身。':k==='shadow'?' 他会沿你的精英技方向还手。':['gun','court','archive','cages'].includes(k)?' 每处充能 +6。':''
 }
 function label(b){
  const m=b.m121;if(!usable(b))return '';
  if(m.first&&b.first81?.wave===2&&!m.n&&live(b.open78))return '冲穿掌印 · 换牌 +1';
  if(m.a===2&&m.stand>0&&b.time<5)return '完美闪避 · 援旗 ×'+m.stand;
  if(m.a===4&&m.open>b.time&&!b.a84.echo.length)return Elite114.equip()?'冲穿或用'+qkey()+' 追击':'冲穿金环追击';
  if(!m.goal)return '';
  if(m.a===1)return ['留在金圈 · 录下原片','冲刺穿锁','碰航标 '+m.count+'/2'][m.r];
  if(m.a===2){
   if(m.risk)return '守旗得 5 · '+max(0,Math.ceil(m.risk-b.time))+'秒';
   if(m.bank)return '等拿 2 分 · 冲刺争 5';
   return '入圈守旗 · 2 分'
  }
  if(m.a===3)return '引敌入圈 · 自己闪开';
  return ''
 }

 // 保留已到手的合招。换牌时优先补上没见过的牌，不把上一手原样退回。
 function choices(out){
  const b=battle;
  if(!b?.m121||b.trial88)return out;
  const skills=run.skills,can=skillCount()<MAXSK,level=run.level-(b.pendingLv||1)+1,seen=b.hand121?.level===level?b.hand121.keys:[];
  const key=o=>o.t+':'+o.k,skill=o=>o.t==='up'||o.t==='new';
  const have=o=>out.some(u=>key(u)===key(o)),fresh=o=>!seen.includes(key(o));
  const opts=[];
  for(const k of Object.keys(skills))if(SK[k]&&skills[k]<SK[k].max)opts.push({k,t:'up'});
  if(can)for(const k of SKILL_POOL)if(!skills[k])opts.push({k,t:'new'});
  const stats=Object.keys(STATS).map(k=>({k,t:'stat'})),all=[...opts,...stats];
  const need=o=>{
   const [mate,id]=v62Mate(o.k)||[];
   if(!mate||skills[id]||!skills[mate]||skills[o.k]>=5)return 0;
   return min(5,skills[mate])+(skills[o.k]||0)+(o.t==='new'?3:0)
  };
  const best=list=>list.slice().sort((x,y)=>Number(fresh(y))-Number(fresh(x))||need(y)-need(x))[0];
  function insert(o){
   if(!o||have(o))return;
   if(out.length<3){out.push(o);return}
   const i=out.findIndex(u=>u.t==='stat');
   const j=i<0?out.findIndex(u=>u.t!=='fuse'):i;
   if(j>=0)out[j]=o
  }
  if(!out.some(skill))insert(best(opts));
  if(level%3===0&&!out.some(o=>skill(o)&&need(o)))insert(best(opts.filter(need)));
  while(out.length<3){const z=all.filter(o=>!have(o));if(!z.length)break;out.push(pick(z))}
  if(seen.length&&out.every(o=>!fresh(o))){
   const to=best(opts.filter(o=>fresh(o)&&!have(o)))||stats.find(o=>fresh(o)&&!have(o));
   if(to&&(skill(to)||out.some(o=>o.t==='stat')||out.filter(skill).length>1))insert(to)
  }
  b.hand121={level,keys:out.map(key)};return out
 }
 function fit(o){
  if(!battle?.m121||!['up','new'].includes(o.t))return '';
  const [mate,id]=v62Mate(o.k)||[],s=run.skills;
  if(!mate||!s[mate]||s[id]||s[o.k]>=5)return '';
  const left=9-(s[o.k]||0)-min(5,s[mate]);
  return '\n'+FUSE[id].n+' · '+(left?'合招还差 '+left+' 重':'下次可合招')
 }
 function draw(g,b){
  const m=b.m121;
  if(!m||b.won||b.dead)return;
  const p=player,o=m.goal,t=b.time,f=m.flash,k=b.a98;
  const crack=m.first&&!m.n&&b.first81?.wave===2&&live(b.open78);
  const open=m.a===4&&m.open>t&&!b.a84.down&&!b.a84.unseal&&!b.a84.echo.length;
  if(!o&&!open&&!crack&&!(k?.sky&&m.sun!=null)&&!(f&&t-f.t<.36))return;
  const u=w2l(0,0);
  g.save();
  try{
   g.translate(u.x,u.y);g.scale(1/WU,1/WU);g.lineCap='round';g.lineJoin='round';
   function arc(v,r,c,d=1,from=-PI/2,w=3){
    g.beginPath();g.arc(v.x,v.y,r,from,from+2*PI*max(0,min(1,d)));
    g.strokeStyle='#18131f';g.lineWidth=w+2;g.stroke();g.lineWidth=w;g.strokeStyle=c;g.stroke()
   }
   function line(a,c,w=3){
    g.beginPath();g.moveTo(...a[0]);for(let i=1;i<a.length;i++)g.lineTo(...a[i]);
    g.strokeStyle='#18131f';g.lineWidth=w+2;g.stroke();g.lineWidth=w;g.strokeStyle=c;g.stroke()
   }
   if(o){
    const {x,y,r}=o;
    const c=m.a===3?blue:m.a===2?(m.risk?red:m.bank?jade:gold):[gold,jade,blue][m.r];
    const v=m.a===3?(t-o.t)/1.55:m.a===2?(m.bank?(m.bank-t)/2.5:m.age/(m.risk?1.65:1.25)):m.age/1.65;
    g.globalAlpha=.62;arc(o,r,c,1,0,2);g.globalAlpha=1;
    if(v>0)arc(o,r+4,c,v,-PI/2,5);
    if(m.a===3){
     for(let i=0;i<4;i++){
      const a=i*PI/2,h=r-14;
      line([[x+h*cos(a),y+h*sin(a)],[x+(r+6)*cos(a),y+(r+6)*sin(a)]],c)
     }
     arc(o,8,c,1,0,2)
    }else if(m.a===2){
     line([[x-7,y+13],[x-7,y-19],[x+15,y-12],[x-7,y-4]],c,4);
     if(m.risk)arc(o,r+11,red,(m.risk-t)/5,-PI/2,2)
    }else if(m.r===1){
     arc({x,y:y-5},9,c,.5,PI);line([[x-13,y-4],[x-13,y+11],[x+13,y+11],[x+13,y-4],[x-13,y-4]],c)
    }else if(!m.r){
     arc(o,13,c);arc(o,4,red,1,0,6)
    }else line([[x,y-16],[x+12,y],[x,y+16],[x-12,y],[x,y-16]],c,4);
    // 视口外用角色身旁的小箭头指引，避免给手机边缘加按钮。
    if(m.a!==3&&(Math.abs(x-p.x)>VW*.43||Math.abs(y-p.y)>VH*.4)){
     const a=Math.atan2(y-p.y,x-p.x);
     const arr=(d,r)=>[p.x+r*cos(a+d),p.y+r*sin(a+d)];
     line([arr(-.15,51),arr(0,62),arr(.15,51)],c)
    }
   }
   if(crack||open){
    const e=open?b.a84.e:b.open78,r=(e.r||32)+11;
    for(let i=0;i<2;i++)arc(e,r,gold,.34,PI*(i+.16),4);
    if(open)arc(e,r+6,jade,(m.open-t)/2.35,-PI/2,2)
   }
   if(k?.sky&&m.sun!=null)for(const sun of k.suns)if(!sun.got&&adjacent(m.sun,sun.n))arc(sun,sun.r+4,jade,.72,PI*.78,3);
   if(f&&t-f.t<.36){
    const v=max(0,(t-f.t)/.36);g.globalAlpha=1-v;arc(f,max(1,f.r*(.48+.52*v)),f.c,1,0,4)
   }
  }finally{g.restore()}
 }
 function summary(b){
  const r=run?.m121||{};if(!run||run.weaver90||(!run.m121&&!b?.m121))return '';
  const marks=[r.palm&&'掌印已破',r.proof&&names[routeK()]+' ×'+r.proof,r.points&&'夺旗 +'+r.points+' 分',r.cannons&&'反打 '+r.cannons+' 炮',r.counters&&'金环追击 '+r.counters+' 次'].filter(Boolean);
  let note='';
  if(b?.dead&&b.m121){
   const m=b.m121;
   if(m.a===1&&m.first&&b.first81?.wave===2&&!m.n)note='等裂锋的红线快要收住，冲刺穿过他胸口的掌印。';
   if(m.a===1&&!m.first&&m.final&&!m.support)note=jobs[m.r]+'，在两场擂台做到就能带人来帮忙。';
   if(m.a===2&&m.risk&&!m.points)note='下次拿到第一面旗，先走出圈再冲刺，也能保住 2 分。';
   if(m.a===3&&m.round&&!m.n)note='炮口只认落点。让敌人追进蓝圈，等外圈快合上再闪走。';
   if(m.a===4&&!m.n)note='破招后，金环只亮两秒多。留一次冲刺穿过去。'
  }else if(b?.m121?.a===1&&b.m121.support&&b.m121.n)note=aid[routeK()];
  else if(b?.m121?.duel&&b.m121.n)note=b.m121.receipt;
  if(!marks.length&&!note)return '';
  return '<div class="proof121">'+esc(marks.join('　·　'))+(note?'<small>'+esc(note)+'</small>':'')+'</div>'
 }
 function echo(key,rows){
  const r=run?.m121;if(!r)return rows;
  // 前几幕中确实出过手的人才会在万舰海重逢。结尾留给历飞雨。
  if(key==='rise'&&r.aid){
   const response=[
    '旁白|一颗摔坏的转播球飞到他面前。画面里，几万只手同时推上了引擎杆。',
    '小石|我够不到踏板。没事，他们给我搬了个箱子。',
    '禾二丫|这回是咱们发的航标。你看，一艘都没走错。'
   ][routeK()];
   if(response)return [...rows.slice(0,1),response,...rows.slice(1)]
  }
  if(key==='mirror'&&r.counters>0)return [...rows.slice(0,1),'心魔|你连岳无疆那帮人的破绽都找得出来。你猜，我知不知道你的？',...rows.slice(1)];
  return rows
 }
 function trial(stage,kit){
  const r=run,n=Number(stage),third=n===3;
  r.level=third?21:12;r.systemOn=true;r.floorsDone=third?25:15;
  r.skills={wrench:2,xianglong:third?4:3,dugu:third?4:2,jiuyang:2,lingbo:1};
  if(third)r.skills.liumai=3;
  r.forms114={known:[0,1,2],eq:0,lab:true};
  Object.assign(r.stat,{dmg:(third?.42:.22)+kit*.1,armor:(third?5:2)+kit,maxhp:(third?88:45)+kit*24,cd:.08*kit,crit:.05});
  r.a1win=1;r.packDone=r.scrollDone=true;
  // 直达 26 层先试炮。造物园委托仍会在后续节点出现。
  if(third)r.seats77={floor:26};
  r.bossPick={1:LINES[1][0].boss,2:LINES[2][0].boss,3:LINES[3][0].boss};
  r.scenes.push(15,16,17,18,19,20,21,22,23,24);
  return third?startAct3():startAct2()
 }
 function brief(){
  if(!Elite114.modern()||run.weaver90)return '';
  return run.act===2?' 旗圈里站稳拿两分，冲出去追第二面旗，赢了拿五分，输了白忙。':' 裁决炮盯上你了。把他们引进蓝圈，自己先撤。'
 }
 function preview(k,f,fallback){
  if(!run||!Elite114.modern()||run.weaver90||landDemo117||demo116||echoTrial121||routeK()==null)return fallback;
  const a=run.act,r=run.m121||{},boss=k==='boss',elite=k==='elite';
  let goal='';
  if(a===1){
   if(boss)return r.proof>=2?['原片接通。六成血时，看台助你充能 30。','小石在场。六成血时，他会替你挡弹护身。','航标已接通。六成血时，舰炮会反打首领。'][routeK()]:'首领战。打赢后保留武功、遗物，回满生命。';
   if(elite||f%2===0||(r.proof||0)<2)goal=jobs[routeK()]+'。'+(r.proof?'胜后多拿 15 晶石。':'胜后多换一次牌。')
  }
  if(a===2){
   if(boss)return r.flags?'援旗 ×'+r.flags+'，完美闪避清弹并额外充能 10。':'海选决赛。打赢就拿到正赛席位。';
   if((r.flags||0)<3)goal='守旗拿 2 分，圈内冲刺争 5 分。'
  }
  if(a===3){
   if(boss)return '六阶倒下，七阶接战。把敌人留在蓝圈里，自己闪开。';
   goal='引敌入蓝圈，自己出圈，让裁决炮打他们。'
  }
  const win=elite?'击败精英可学招。':'撑到结束或击败异种。';
  return goal?win+goal:elite?'击败精英可学招。宿敌和首领不掉招式。':fallback
 }
 return {preview,brief,summary,echo,trial,enter,step,cast,dash,dodge,close,window4,sun,imitate,rewards,won,receipt,info,side,tip,label,choices,fit,draw}
})();
