// ================= v68：宿敌、首领加强（用户 12-11） =================
// 1）宿敌每回合成长加大（伤害、出手、血量区间、新招更快）；天赋每回合既进阶又加一个
// 2）30 个宿敌专属天赋：18 个状态技 + 12 个保命技；你每打败他一次，他下次回来多带 1 个状态技和 1 个保命技
// 3）12 位首领各 2 个专属保命天赋（第一幕 S、第二幕 SS、第三幕 SSS）；另 30 个首领专属天赋随机抽（同样按幕定档）
// 参考：哈迪斯的“死亡抗拒”和首领二阶段、黑魂的护卫/献祭、以撒的分裂、巫妖的魂匣（命匣）、武侠小说的金蝉脱壳/假死/移花接木/回光返照、
//       仙侠的涅槃/续命丹/替死傀儡/血遁。保命都要能应对（先打掉魂匣、清掉小兵、趁假死补刀、打碎茧和卵），不做“每秒掉血上限”那种硬卡。
const V68={};
function v68Reg(id,t,n,d,br){TAL[id]={id,t,n,d,leg:null,br:br||null,k:'p',pd:'—',ns:1};}
function v68A(){try{return A3()?3:A2()?2:1;}catch(_){return 1;}}
function v68K(e){return e&&e._v68k||1;}
function v68T(e,key,cd,first){const k='_v68_'+key;if(e[k]==null)e[k]=first??cd*.5;e[k]-=1/60;if(e[k]<=0){e[k]=cd/v68K(e);return true;}return false;}
function v68Shot(e,g,v,d,col,fx,ex){battle.ebul.push(Object.assign({x:e.x,y:e.y-10,vx:Math.cos(g)*v,vy:Math.sin(g)*v,r:8,dmg:d,life:4,cb:col,v68:fx||null},ex||{}));}
function v68Z(o){return tZone(Object.assign({kind:'nade'},o));}
function v68Name(e){try{return e.rvId?RIVALS[e.rvId].n:(e.b3&&B3[e.b3]?B3[e.b3].short:(e.title||e.name||'强敌').replace(/^.*·\s*/,''));}catch(_){return '强敌';}}
function v68Say(e,t,col){msg(`${v68Name(e)} · ${t}`,2.2,true);try{stampFx(t);}catch(_){}if(col)battle.flashes.push({x:e.x,y:e.y,r:360,col,life:.3,max:.3});}

// ---------- 玩家身上的新状态 ----------
const V68ST={bleed:['流血','#ff4a5a'],burn:['灼烧','#ff8a30'],weak:['散功','#b0a0c0'],mark:['破绽','#ff3a8a'],root:['定身','#c0a060'],blind:['致盲','#806090'],seal:['封穴','#9fe0ff'],curse:['禁疗','#70d040'],
  slow:['迟缓','#80b0ff'],poison:['中毒','#70d040'],freeze:['冰封','#bff0ff'],conf:['迷乱','#d070ff']};
function v68St(k,t){const b=battle,p=player;if(!b||!p||p.inv>0||p.dashT>0||b.won)return false;
  if(['root','freeze','conf','seal'].includes(k)){t=tCtl(t);if(!(t>0))return false;}
  b.v68s=b.v68s||{};const was=(b.v68s[k]||0)>b.time;b.v68s[k]=Math.max(b.v68s[k]||0,b.time+t);
  if(k==='slow')p._slowT=Math.max(p._slowT||0,t);else if(k==='poison')p._poi=Math.max(p._poi||0,t);else if(k==='freeze')p._frz={t,x:p.x,y:p.y};
  else if(k==='conf')b.pConf=Math.max(b.pConf||0,b.time+t);else if(k==='seal')b.pStop=Math.max(b.pStop||0,b.time+t);else if(k==='root')b.v68root={x:p.x,y:p.y};
  if(!was)addNum(p.x,p.y-64,V68ST[k][0],false);return true;}
function v68On(k){const b=battle;return !!(b&&b.v68s&&(b.v68s[k]||0)>b.time);}
function v68Bul(bl){if(bl&&bl.v68){const [k,t]=bl.v68;const b=battle;if(k==='slow'&&b&&!(player.inv>0)){b._v68ice=(b._v68ice||[]).filter(x=>b.time-x<3);b._v68ice.push(b.time);if(b._v68ice.length>=3){b._v68ice=[];v68St('freeze',1);}}v68St(k,t);}}
function v68HurtMul(){return v68On('mark')?1.3:1;}
function v68PlayerDmgK(){return v68On('weak')?.75:1;}
function v68Frame(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;
  // 落地的区域：带状态的
  for(const z of b.tz||[]){if(!z.v68)continue;const inZ=tnInZ(z)&&!(p.dashT>0);
    if(z.land&&!z._v68d){z._v68d=1;if(inZ&&z.warn>0)v68St(z.v68[0],z.v68[1]);}
    if(z.land&&z.v68L&&inZ&&z.life>0)v68St(z.v68[0],.6);}
  if(!b.v68s)return;const mv=Math.hypot(p.vx||0,p.vy||0)>25;
  if(v68On('bleed')&&mv&&(b._v68bl=(b._v68bl||0)-dt)<=0){b._v68bl=.5;hurtRaw(Math.max(1,Math.round(S.maxHp*.006)));}
  if(v68On('burn')&&(b._v68bu=(b._v68bu||0)-dt)<=0){b._v68bu=.5;hurtRaw(Math.max(1,Math.round(S.maxHp*.007)));}
  if(v68On('root')&&b.v68root){if(p.dashT>0){b.v68root={x:p.x,y:p.y};}else{p.x=b.v68root.x;p.y=b.v68root.y;}}else b.v68root=null;
  if(v68On('curse')&&b._v68hp!=null&&run.hp>b._v68hp)run.hp=b._v68hp;b._v68hp=run.hp;}
function v68Draw(){const b=battle,p=player;if(!b)return;const t=b.time;
  if(v68On('blind')){ctx.save();const g=ctx.createRadialGradient(p.x,p.y,150,p.x,p.y,420);g.addColorStop(0,'rgba(10,0,20,0)');g.addColorStop(1,'rgba(10,0,20,.92)');ctx.fillStyle=g;ctx.fillRect(p.x-2400,p.y-2400,4800,4800);ctx.restore();}
  if(b.v68s){const on=Object.keys(V68ST).filter(k=>v68On(k)&&!['slow','poison','freeze','conf'].includes(k));if(on.length){ctx.save();ctx.font=`14px ${FP}`;ctx.textAlign='center';let x=p.x-(on.length-1)*22;
    for(const k of on){ctx.fillStyle='rgba(5,4,10,.75)';ctx.fillRect(x-20,p.y-96,40,18);ctx.fillStyle=V68ST[k][1];ctx.fillText(V68ST[k][0],x,p.y-82);x+=44;}ctx.restore();}}
  for(const e of b.enemies){if(e.dead)continue;
    if(e._v68guardT||e._v68coc||e._v68egg||e._v68split){ctx.save();ctx.globalAlpha=.5+Math.sin(t*10)*.2;ctx.strokeStyle='#ffe080';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(e.x,e.y-e.r*.5,e.r*2.2,e.r*1.7,0,0,7);ctx.stroke();ctx.restore();}
    if(e._v68fake){ctx.save();ctx.globalAlpha=.55;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*2,e.r*1.2,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.font=`16px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ff6060';ctx.fillText(`补刀 ${e._v68fake.h}/${e._v68fake.need}`,e.x,e.y-e.r*2.6);ctx.restore();}
    if(e._v68oath){ctx.save();ctx.globalAlpha=.25+Math.sin(t*16)*.1;ctx.fillStyle='#ff3030';ctx.beginPath();ctx.ellipse(e.x,e.y-e.r*.6,e.r*1.8,e.r*1.8,0,0,7);ctx.fill();ctx.restore();}
    if(e._v68leash&&e._v68leash.t>0){ctx.save();ctx.strokeStyle='#9fe0ff';ctx.globalAlpha=.8;ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.restore();}
    if(e._v68pill){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#70ff90';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y-e.r*2.4,20,-1.57,-1.57+6.28*Math.min(1,e._v68pill.h/e._v68pill.need));ctx.stroke();ctx.restore();}}}
// 首领、宿敌受伤倍率：无敌、易伤、假死、吞噬架势
function v68DmgMul(e){const b=battle;if(!b||!e)return 1;let m=1;
  if(e._v68inv>b.time||e._v68guardT||e._v68coc||e._v68egg||e._v68split)return 0;
  if(e._v68fake)return 1e-6;
  if(e._v68vuln>b.time)m*=1.3;if(e._v68stance>b.time)m*=.5;if(e._v68last)m*=.8;return m;}
function v68AfterHit(e,lost){const b=battle;if(!e)return;if(e._v68fake){e._v68fake.h++;if(e._v68fake.h>=e._v68fake.need){e._v68fake=null;v68Die(e,'补刀成功！');}}
  if(e._v68pill){e._v68pill.h++;if(e._v68pill.h>=e._v68pill.need){e._v68pill=null;tStun(e,2);msg('续命丹被打断！',1.6,true);}}
  if(tHas(e,'rx16')){e._v68rh=(e._v68rh||[]).filter(x=>b.time-x<2);e._v68rh.push(b.time);if(e._v68rh.length>=14&&b.time>(e._v68rhT||0)){e._v68rhT=b.time+6;e._v68rh=[];v68Z({x:e.x,y:e.y,r:200,warn:.7,col:'#ff4a5a',dmg:(e.adm||20)*1.1,own:e,v68:['bleed',4]});v68Say(e,'逆鳞','#ff4a5a');}}}
function v68Die(e,line){const b=battle;e._v68fin=1;e._v68inv=0;e._v68guardT=0;e._v68coc=null;e._v68egg=null;e._v68split=null;e.hp=0;if(line)msg(line,2,true);try{killEnemy(e);}catch(err){wlErr(err,'v68die');}}

// ---------- 保命技（按类型实现，宿敌 12 个、首领 24 个各取一种并配参数） ----------
const V68SV={
 shell(e,P){e.hp=e.maxHp*P.r;e._v68inv=battle.time+1.5;const x=e.x,y=e.y;v68Z({x,y,r:170,warn:1.6,col:'#ffd060',dmg:(e.adm||20)*1.6,own:e});puff(x,y,30,'#ffd060',300,4,.6);e.x+=rand(-160,160);e.y+=rand(-120,120);return true;},
 swap(e,P){const L=tnSmalls(e.x,e.y,900);if(!L.length){for(let i=0;i<3;i++){const m=spawnEnemy('shell',e.x+rand(-200,200),e.y+rand(-150,150));m.born=battle.time;}return V68SV.shell(e,{r:P.r*.7});}const m=L.sort((a,c)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(c.x-e.x,c.y-e.y))[0];
   const x=m.x,y=m.y;puff(e.x,e.y,24,'#ffffff',260,3,.5);killEnemy(m,true);e.x=x;e.y=y;e.hp=e.maxHp*P.r;e._v68inv=battle.time+1;addNum(x,y-60,'替死',true);return true;},
 oath(e,P){e.hp=e.maxHp*P.r;e._v68oath={t:P.t||8};e.dmg*=1.5;if(e.adm)e.adm*=1.5;e.spd*=1.2;e._v68inv=battle.time+.8;return true;},
 blink(e,P){const p=player,x=e.x,y=e.y;for(let i=0;i<5;i++)v68Z({x:x+rand(-130,130),y:y+rand(-100,100),r:70,warn:1.1+i*.15,col:'#b070ff',dmg:(e.adm||20)*.9,own:e});
   const g=rand(0,6.28);e.x=p.x+Math.cos(g)*460;e.y=p.y+Math.sin(g)*330;e.hp=e.maxHp*P.r;e._v68inv=battle.time+2;puff(e.x,e.y,26,'#b070ff',260,3,.5);return true;},
 sac(e,P){const L=tnSmalls(e.x,e.y,700).slice(0,P.n||8);if(L.length<2){e.hp=e.maxHp*.1;e._v68inv=battle.time+1;return true;}for(const m of L){puff(m.x,m.y,10,'#ff3030',200,3,.4);killEnemy(m,true);}
   e.hp=e.maxHp*Math.min(.5,Math.max(.1,L.length*P.r));e._v68inv=battle.time+1;addNum(e.x,e.y-70,`吞了 ${L.length} 个`,true);return true;},
 jar(e,P){const J=(e._v68jar||[]).filter(m=>!m.dead);if(!J.length)return false;const m=J[0];killEnemy(m,true);e.hp=e.maxHp*P.r;e._v68inv=battle.time+1.5;battle.flashes.push({x:m.x,y:m.y,r:300,col:'#9fe0ff',life:.3,max:.3});return true;},
 rewind(e,P){const H=e._v68hist||[];const old=H.length?H[0]:e.maxHp*.3;e.hp=Math.max(e.maxHp*.15,Math.min(e.maxHp*P.r,old));e._v68inv=battle.time+1.2;battle.flashes.push({x:e.x,y:e.y,r:1400,col:'#9fe0ff',life:.4,max:.4});return true;},
 guard(e,P){const L=[];for(let i=0;i<(P.n||3);i++){const m=tnClone(e,P.k||.06,'护卫');if(m){m.x=e.x+Math.cos(i/(P.n||3)*6.28)*240;m.y=e.y+Math.sin(i/(P.n||3)*6.28)*170;L.push(m);}}
   if(!L.length)return false;e.hp=Math.max(1,e.maxHp*.02);e._v68guardT=P.t||12;e._v68guard=L;e._v68gr=P.r;note('护卫在场时本体刀枪不入：时限内打光护卫，本体当场倒下','#ffe080');return true;},
 egg(e,P){const m=tMini(e,'shell','m_slime',P.k||.1,2.6,{x:e.x,y:e.y+20,pillar:1});e.hp=Math.max(1,e.maxHp*.02);e._v68egg={m,t:P.t||6};tStun(e,P.t||6);note(`${P.t||6} 秒内打碎它化成的卵，否则会重生`,'#ffe080');return true;},
 fake(e,P){e.hp=e.maxHp*P.r;e._v68fake={t:3,h:0,need:P.need||10};tStun(e,3);addNum(e.x,e.y-60,'倒下了？',true);note('它在装死！3 秒内补刀，打够次数才算真死','#ff6060');return true;},
 split(e,P){const L=[];for(let i=0;i<2;i++){const m=tnClone(e,P.k||.09,'分身');if(m)L.push(m);}if(!L.length)return false;e.hp=e.maxHp*P.r;e._v68split={L,t:10};note('分身在场时本体无敌：10 秒内打光分身','#ffe080');return true;},
 stop(e,P){const t=tCtl(1.2);if(t>0)v68St('root',1.2);e.hp=e.maxHp*P.r;e._v68inv=battle.time+1.4;const p=player;for(let i=0;i<14;i++){const g=i/14*6.28;battle.ebul.push({x:p.x+Math.cos(g)*300,y:p.y+Math.sin(g)*220,vx:-Math.cos(g)*170,vy:-Math.sin(g)*120,r:8,dmg:(e.adm||20)*.6,life:3,cb:'#9fe0ff'});}
   battle.flashes.push({x:p.x,y:p.y,r:1400,col:'#ffffff',life:.4,max:.4});return true;}};
// 阈值触发的保命（不等到倒下）
const V68TH={
 coc(e,P){if(e._v68cu||e.hp>e.maxHp*(P.at||.3))return;e._v68cu=1;const m=tMini(e,'shell','m_frost',P.k||.1,2.6,{x:e.x,y:e.y+20,pillar:1});e._v68coc={m,t:P.t||7,heal:P.h||.25};tStun(e,P.t||7);v68Say(e,P.n,'#ffe080');note(`${P.t||7} 秒内打碎茧：本体会晕住并受伤加重；没打碎它就回血`,'#ffe080');},
 pill(e,P){if(e._v68pu||e.hp>e.maxHp*(P.at||.4))return;e._v68pu=1;e._v68pill={t:4,h:0,need:P.need||16,heal:P.h||.25};v68Say(e,P.n,'#70ff90');note('它在吃续命丹：4 秒内连打它打断','#70ff90');}};
function v68Save(e){const b=battle;if(!b||!e||e._v68fin||e.dead||!e.tal)return false;
  for(const k of e.tal){const D=V68.sv[k];if(!D||!D.ty||!tHas(e,k))continue;e._v68u=e._v68u||{};if(e._v68u[k])continue;
    let ok=false;try{ok=V68SV[D.ty](e,D.P);}catch(err){wlErr(err,'v68sv');}
    if(ok){e._v68u[k]=1;e.tBroke=e.tBroke||{};v68Say(e,TAL[k].n,'#ffe080');shake(12);sfx('boom');return true;}}
  return false;}
// 保命状态每帧
function v68SaveUpd(e,dt){const b=battle;
  if(!e._v68hist||(e._v68hT=(e._v68hT||0)-dt)<=0){e._v68hT=.5;e._v68hist=(e._v68hist||[]);e._v68hist.push(e.hp);if(e._v68hist.length>10)e._v68hist.shift();}
  if(e._v68oath){e._v68oath.t-=dt;e.hp-=e.maxHp*.045*dt;if(e.hp<=0){e._v68oath=null;v68Die(e,'回光散了');return;}if(e._v68oath.t<=0){e._v68oath=null;e.dmg/=1.5;if(e.adm)e.adm/=1.5;e.spd/=1.2;}}
  if(e._v68guardT){e._v68guardT-=dt;const live=e._v68guard.filter(m=>!m.dead);if(!live.length){v68Die(e,'护卫全灭！本体倒下');return;}if(e._v68guardT<=0){e._v68guardT=0;for(const m of live)killEnemy(m,true);e.hp=e.maxHp*e._v68gr;msg('护卫撑住了时间，本体又站起来了',2,true);}}
  if(e._v68egg){const E=e._v68egg;E.t-=dt;if(E.m.dead){e._v68egg=null;v68Die(e,'卵碎了！');return;}if(E.t<=0){killEnemy(E.m,true);e._v68egg=null;e.hp=e.maxHp*.4;e.stunT=0;e.busy=0;v68Say(e,'破卵重生','#ffd060');}}
  if(e._v68fake){e._v68fake.t-=dt;if(e._v68fake.t<=0){e._v68fake=null;const p=player;e.x=p.x+rand(-90,90);e.y=p.y+rand(-70,70);v68Z({x:p.x,y:p.y,r:120,warn:.5,col:'#ff3030',dmg:(e.adm||20)*1.4,own:e});v68Say(e,'诈尸','#ff3030');}}
  if(e._v68split){const S0=e._v68split;S0.t-=dt;const live=S0.L.filter(m=>!m.dead);if(!live.length){e._v68split=null;tStun(e,3);e.hp-=e.maxHp*.06;msg('分身全灭！本体露出破绽',2,true);if(e.hp<=0)v68Die(e);}
    else if(S0.t<=0){for(const m of live)killEnemy(m,true);e._v68split=null;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.12);msg('分身归位，本体回血',2,true);}}
  if(e._v68coc){const C=e._v68coc;C.t-=dt;if(C.m.dead){e._v68coc=null;tStun(e,3);e._v68vuln=b.time+6;msg('茧碎了！6 秒内它受伤 +30%',2,true);}else if(C.t<=0){killEnemy(C.m,true);e._v68coc=null;e.stunT=0;e.busy=0;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*C.heal);msg('破茧而出，回了一大截血',2,true);}}
  if(e._v68pill){const Q=e._v68pill;Q.t-=dt;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*Q.heal/4*dt);if(Q.t<=0)e._v68pill=null;}
  for(const k of e.tal){const D=V68.sv[k];if(D&&D.th&&tHas(e,k))V68TH[D.th](e,D.P);}}

// ---------- 宿敌专属：18 个状态技 ----------
V68.sv={};
const V68RX=[
 ['rx1','血蛭镖','每 6 秒甩出一扇血镖，中了流血 4 秒（走动时掉血）',null,(e,X)=>{if(v68T(e,'rx1',6)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=-2;i<=2;i++)v68Shot(e,g+i*.2,300,X.D*.45,'#ff4a5a',['bleed',4]);}}],
 ['rx2','焚心火','每 8 秒在你脚下点三团火，踩中灼烧 4 秒',null,(e,X)=>{if(v68T(e,'rx2',8))for(let i=0;i<3;i++)v68Z({x:X.p.x+rand(-110,110),y:X.p.y+rand(-80,80),r:80,warn:1,col:'#ff8a30',dmg:X.D*.6,own:e,v68:['burn',4]});}],
 ['rx3','断筋索','每 10 秒朝你甩出一串钩索，中了定身 1.5 秒（能冲刺挣开）',null,(e,X)=>{if(v68T(e,'rx3',10)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=1;i<=8;i++)v68Z({x:e.x+Math.cos(g)*i*70,y:e.y+Math.sin(g)*i*70,r:40,warn:.9+i*.05,col:'#c0a060',dmg:X.D*.5,own:e,kind:'spike',v68:['root',1.5]});}}],
 ['rx4','夺魄铃','每 12 秒摇铃，身边 260 内的人迷乱 2.5 秒（方向颠倒）','铃响前冲出圈外',(e,X)=>{if(v68T(e,'rx4',12))v68Z({x:e.x,y:e.y,r:260,warn:1.2,col:'#d070ff',dmg:X.D*.3,own:e,v68:['conf',2.5]});}],
 ['rx5','封穴指','每 9 秒弹出一道追身指劲，中了封穴 2 秒（武功停转）',null,(e,X)=>{if(v68T(e,'rx5',9)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);v68Shot(e,g,240,X.D*.5,'#9fe0ff',['seal',2],{home:1,life:5});}}],
 ['rx6','蚀骨毒','走过的地方留下毒雾，踩进去中毒',null,(e,X)=>{if(v68T(e,'rx6',1.4))v68Z({x:e.x,y:e.y+6,r:70,warn:0,life:4,col:'#70d040',own:e,kind:'slime',v68:['poison',3],v68L:1});}],
 ['rx7','破绽眼','每 10 秒盯住你 1 秒，没冲刺躲开就露出破绽 5 秒（受伤 +30%）','看到红圈就冲刺',(e,X)=>{if(v68T(e,'rx7',10))v68Z({x:X.p.x,y:X.p.y,r:110,warn:1,col:'#ff3a8a',dmg:X.D*.2,own:e,v68:['mark',5]});}],
 ['rx8','散功掌','每 11 秒一掌拍向你，中了散功 5 秒（伤害 -25%）',null,(e,X)=>{if(v68T(e,'rx8',11)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);v68Z({x:e.x+Math.cos(g)*160,y:e.y+Math.sin(g)*120,r:150,warn:.9,col:'#b0a0c0',dmg:X.D*.9,own:e,v68:['weak',5]});}}],
 ['rx9','寒魄针','每 9 秒放一圈冰针，中了迟缓；3 秒内中三针冻住 1 秒',null,(e,X)=>{if(v68T(e,'rx9',9))for(let i=0;i<14;i++)v68Shot(e,i/14*6.28,220,X.D*.3,'#80b0ff',['slow',2]);}],
 ['rx10','迷沙','每 12 秒扬一把沙，中了致盲 4 秒（只看得见身边）',null,(e,X)=>{if(v68T(e,'rx10',12))v68Z({x:X.p.x,y:X.p.y,r:190,warn:1.1,col:'#806090',dmg:X.D*.3,own:e,v68:['blind',4]});}],
 ['rx11','禁疗咒','它身边 300 内你回不了血',null,(e,X)=>{if(X.dPl<300)v68St('curse',.3);}],
 ['rx12','夺命连环','打中你之后，立刻闪到你背后再补一刀',null,(e,X)=>{if(v68T(e,'rx12',7)){v68Z({x:X.p.x,y:X.p.y,r:90,warn:.8,col:'#ff6040',dmg:X.D*.8,own:e,cb2:1});const b=battle;setTimeout(()=>{if(battle!==b||e.dead)return;const p=player;e.x=p.x-(p.vx||1)*.25;e.y=p.y-(p.vy||0)*.25;v68Z({x:p.x,y:p.y,r:90,warn:.45,col:'#ff6040',dmg:X.D*.8,own:e,v68:['bleed',3]});},900);}}],
 ['rx13','吸功大法','每 10 秒吸你 3% 生命给自己回 5%（离它 280 外吸不到）','拉开距离',(e,X)=>{if(v68T(e,'rx13',10)&&X.dPl<280&&!(X.p.dashT>0)){hurtRaw(Math.max(1,Math.round(S.maxHp*.03)));e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05);addNum(X.p.x,X.p.y-50,'被吸功',false);battle.flashes.push({x:e.x,y:e.y,r:200,col:'#70ff90',life:.25,max:.25});}}],
 ['rx14','影缚','它的影子拖在地上，踩中迟缓并定身 1 秒',null,(e,X)=>{if(v68T(e,'rx14',1.2))v68Z({x:e.x,y:e.y+6,r:56,warn:0,life:5,col:'#303050',own:e,kind:'slime',v68:['slow',1.5],v68L:1});if(v68T(e,'rx14b',9))v68Z({x:X.p.x,y:X.p.y,r:80,warn:.9,col:'#303050',dmg:X.D*.4,own:e,v68:['root',1]});}],
 ['rx15','追魂印','每 14 秒在你身上种印，3 秒后在你所在处炸开（冲刺能甩掉）','印亮时冲刺',(e,X)=>{if(v68T(e,'rx15',14)){const b=battle;b._v68seal={t:b.time+3,e};note('追魂印：3 秒后炸，冲刺甩掉','#ff6060');}}],
 ['rx16','逆鳞','2 秒内挨打 14 下就反震一圈，中了流血',null,null],
 ['rx17','群狼令','每 15 秒叫来 4 头快狼',null,(e,X)=>{if(v68T(e,'rx17',15)){for(let i=0;i<4;i++){const m=spawnEnemy('swarm',e.x+rand(-80,80),e.y+rand(-60,60));m.hp*=3;m.maxHp*=3;m.spd*=1.5;m.dmg*=1.4;m.born=battle.time;}v68Say(e,'群狼令');}}],
 ['rx18','狂血','半血以下伤害 +35%、移速 +25%',null,(e,X)=>{if(!e._v68kx&&e.hp<e.maxHp*.5){e._v68kx=1;e.dmg*=1.35;if(e.adm)e.adm*=1.35;e.spd*=1.25;v68Say(e,'狂血','#ff3030');}}]];
for(const [id,n,d,br,en] of V68RX){v68Reg(id,'S',n,'宿敌专属 · '+d,br);if(en)TN[id]={en};}
// 宿敌专属：12 个保命技
const V68RS=[
 ['rs1','金蝉脱壳','倒下时脱壳逃走，回 35% 生命，留下的空壳会炸','shell',{r:.35},'空壳 1.6 秒后炸，离远点'],
 ['rs2','替死傀儡','倒下时拿身边一个小兵替死，回 30% 生命','swap',{r:.3},'先清光它身边的小兵'],
 ['rs3','回光返照','倒下时回 40% 生命，伤害 +50%，但每秒掉 4.5%，8 秒后散功','oath',{r:.4,t:8},'躲 8 秒，它自己会烧干'],
 ['rs4','遁地','倒下时遁地，在别处钻出来回 25% 生命，原地留下 5 颗雷','blink',{r:.25},'别站在它倒下的地方'],
 ['rs5','护身罡茧','掉到三成生命时结茧 7 秒：本体无敌、茧碎了本体晕住','coc',{n:'护身罡茧',at:.3,k:.08,t:7,h:.25},'7 秒内打碎茧',1],
 ['rs6','续命丹','掉到四成生命时 4 秒内回 25%','pill',{n:'续命丹',at:.4,need:16,h:.25},'4 秒内打它 16 下打断',1],
 ['rs7','血遁','倒下时吞掉身边小兵续命（每个 6%）','sac',{r:.06,n:8},'清掉它身边的小兵'],
 ['rs8','诈死','倒下后装死 3 秒，没补够刀就诈尸扑你，回 30% 生命','fake',{r:.3,need:10},'它倒下后 3 秒内补 10 刀'],
 ['rs9','魂匣','开场在远处埋一个魂匣；倒下时魂匣还在就复活 30%','jar',{r:.3,n:1},'先打碎场上的魂匣'],
 ['rs10','替身符','倒下时化出两个分身，分身在时本体无敌，回 20% 生命','split',{r:.2,k:.07},'10 秒内打光分身，本体会掉血晕住'],
 ['rs11','逆转乾坤','倒下时把生命倒回 5 秒前（最多 45%）','rewind',{r:.45},'一口气打穿它，别给它攒血的空档'],
 ['rs12','亲卫护驾','倒下时叫来 3 个亲卫，亲卫在时本体无敌，12 秒后回 25%','guard',{r:.25,n:3,k:.05,t:12},'12 秒内打光亲卫，本体当场倒下']];
for(const [id,n,d,ty,P,br,th] of V68RS){v68Reg(id,'S',n,'宿敌专属保命 · '+d,br);V68.sv[id]={ty:th?null:ty,th:th?ty:null,P};}
const V68RXS=V68RX.map(r=>r[0]),V68RSS=V68RS.map(r=>r[0]);

// ---------- 首领专属保命：12 位首领 × 2（档位按幕：第一幕 S、第二幕 SS、第三幕和七阶 SSS） ----------
const V68BS={
 jianhun:[['剑冢回魂','开场插下 3 柄残剑；倒下时还有残剑立着就借剑复活 30%','jar',{r:.3,n:3},'先拔掉（打碎）场上的残剑'],['万剑护主','倒下时召 3 道剑影护体，剑影在时无敌','guard',{r:.25,n:3,k:.05,t:12},'12 秒内打光剑影']],
 queen:[['虫茧重生','掉到三成生命时结虫茧 7 秒','coc',{n:'虫茧重生',at:.3,k:.09,t:7,h:.3},'7 秒内打碎虫茧'],['母巢献祭','倒下时吞掉身边虫子续命（每只 6%）','sac',{r:.06,n:10},'清掉她身边的虫子']],
 capt:[['逃生舱','倒下时弹射逃生舱，在别处落地回 30%，原地留雷','blink',{r:.3},'别站在它倒下的地方'],['紧急护盾','倒下时护盾过载回 35%，残壳 1.6 秒后炸','shell',{r:.35},'离开残壳']],
 gesa:[['赤鳞蜕皮','倒下时蜕下一层鳞皮回 35%，鳞皮会炸','shell',{r:.35},'离开蜕下的鳞皮'],['王座替死','倒下时拿一个赤鳞卫替死回 30%','swap',{r:.3},'先清掉身边的赤鳞卫']],
 flame:[['涅槃','倒下时化成火卵 6 秒，卵没碎就重生 40%','egg',{k:.1,t:6},'6 秒内打碎火卵'],['余烬回燃','倒下时回 40% 生命、伤害 +50%，每秒掉 4.5%','oath',{r:.4,t:8},'躲 8 秒']],
 zero:[['备份读档','倒下时把生命读档回 5 秒前（最多 50%）','rewind',{r:.5},'一口气打穿'],['镜像进程','倒下时分出两个镜像，镜像在时本体无敌','split',{r:.25,k:.09},'10 秒内打光镜像']],
 lingkong:[['虚空折返','倒下时折回 5 秒前（最多 50%）','rewind',{r:.5},'一口气打穿'],['天幕护驾','倒下时召 4 名护卫，护卫在时无敌','guard',{r:.3,n:4,k:.05,t:12},'12 秒内打光护卫']],
 tianmo:[['诈死','倒下后装死 3 秒，没补够 12 刀就诈尸回 35%','fake',{r:.35,need:12},'3 秒内补 12 刀'],['血遁','倒下时吞掉身边小兵续命（每个 7%）','sac',{r:.07,n:10},'清掉身边小兵']],
 moheng:[['判决缓刑','开场摆出 3 卷卷宗；倒下时还有卷宗就缓刑复活 30%','jar',{r:.3,n:3},'先烧掉（打碎）卷宗'],['法庭替身','倒下时拿一个陪审替死回 35%','swap',{r:.35},'先清掉身边的小兵']],
 zhuyin:[['闭眼为夜','倒下时闭眼，时间停住 1.2 秒，回 35% 生命','stop',{r:.35},'被定住时只能硬吃，提前留血'],['龙蜕','倒下时蜕下龙皮回 40%，龙皮会炸','shell',{r:.4},'离开龙皮']],
 wanxiang:[['藏品替身','倒下时放出两件藏品替身，替身在时无敌','split',{r:.3,k:.08},'10 秒内打光替身'],['玻璃柜封存','掉到三成生命时把自己封进柜子 7 秒','coc',{n:'玻璃柜封存',at:.3,k:.1,t:7,h:.3},'7 秒内打碎柜子']],
 yaoheng:[['规则改写','倒下时改写规则：生命倒回 5 秒前（最多 50%）','rewind',{r:.5},'一口气打穿'],['光幕续命','掉到四成生命时 4 秒内回 30%','pill',{n:'光幕续命',at:.4,need:20,h:.3},'4 秒内打它 20 下打断',1]]};
const V68TIER={1:'S',2:'SS',3:'SSS'};
for(const id of Object.keys(V68BS))V68BS[id].forEach(([n,d,ty,P,br,th],j)=>{const k=`bs_${id}${j}`,th2=th||['coc','pill'].includes(ty);v68Reg(k,'S',n,'首领专属保命 · '+d,br);V68.sv[k]={ty:th2?null:ty,th:th2?ty:null,P};});

// ---------- 首领专属：30 个，随机抽 ----------
const V68BX=[
 ['天罗地网','每 13 秒在你四周拉出一张网格，网线落下前钻到格子里',(e,X)=>{if(v68T(e,'b1',13)){const p=X.p;for(let i=-2;i<=2;i++){v68Z({x:p.x+i*140,y:p.y,r:46,warn:1.3,col:'#ff5a3c',dmg:X.D*.9,own:e});v68Z({x:p.x,y:p.y+i*105,r:46,warn:1.3,col:'#ff5a3c',dmg:X.D*.9,own:e});}}}],
 ['陨星坠','每 11 秒沿你的走位砸 6 颗陨星',(e,X)=>{if(v68T(e,'b2',11)){const b=battle;for(let i=0;i<6;i++)setTimeout(()=>{if(battle!==b||e.dead)return;const p=player;v68Z({x:p.x+(p.vx||0)*.5,y:p.y+(p.vy||0)*.5,r:85,warn:1,col:'#ff7a30',dmg:X.D*1.1,own:e,v68:['burn',3]});},i*260);}}],
 ['万剑朝宗','每 12 秒在你四周凭空生出 16 柄剑，同时向内刺',(e,X)=>{if(v68T(e,'b3',12)){const p=X.p;for(let i=0;i<16;i++){const g=i/16*6.28;battle.ebul.push({x:p.x+Math.cos(g)*340,y:p.y+Math.sin(g)*250,vx:-Math.cos(g)*190,vy:-Math.sin(g)*140,r:8,dmg:X.D*.5,life:3.2,cb:'#e0e8ff'});}}}],
 ['君临','它身边 340 内你一直迟缓',(e,X)=>{if(X.dPl<340)v68St('slow',.3);}],
 ['镇魂钟','每 14 秒敲钟，身边 380 内的人重伤并封穴 2 秒',(e,X)=>{if(v68T(e,'b5',14)){v68Z({x:e.x,y:e.y,r:380,warn:1.6,col:'#ffd060',dmg:X.D*1.3,own:e,v68:['seal',2]});v68Say(e,'镇魂钟');}}],
 ['血祭','每 16 秒献祭身边小兵，每个回 2% 生命、伤害 +3%',(e,X)=>{if(v68T(e,'b6',16)){const L=tnSmalls(e.x,e.y,420).slice(0,10);if(!L.length)return;for(const m of L){puff(m.x,m.y,8,'#ff3030',160,3,.3);killEnemy(m,true);}e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.02*L.length);e.dmg*=1+.03*L.length;if(e.adm)e.adm*=1+.03*L.length;v68Say(e,'血祭','#ff3030');}}],
 ['王之号令','每 20 秒召 2 名精锐近卫',(e,X)=>{if(v68T(e,'b7',20,8)){for(let i=0;i<2;i++)tnClone(e,.05,'近卫');v68Say(e,'王之号令');}}],
 ['引力坍缩','每 15 秒把你往它身边拽 2.5 秒',(e,X)=>{if(v68T(e,'b8',15))e._v68pull=2.5;if(e._v68pull>0){e._v68pull-=1/60;const p=X.p;if(X.dPl>60&&!(p.dashT>0)&&tCtl(1)>0){p.x+=(e.x-p.x)/X.dPl*170/60;p.y+=(e.y-p.y)/X.dPl*170/60;}}}],
 ['裂地','每 10 秒朝你裂开三道地缝',(e,X)=>{if(v68T(e,'b9',10)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(const o of [-.35,0,.35])for(let i=1;i<=9;i++)v68Z({x:e.x+Math.cos(g+o)*i*72,y:e.y+Math.sin(g+o)*i*72,r:40,warn:.9+i*.06,col:'#c08040',dmg:X.D*.8,own:e,kind:'spike'});}}],
 ['灭世光柱','每 13 秒在你附近落下 4 道光柱',(e,X)=>{if(v68T(e,'b10',13))for(let i=0;i<4;i++){const g=i/4*6.28+rand(0,.8);v68Z({x:X.p.x+Math.cos(g)*120,y:X.p.y+Math.sin(g)*90,r:120,warn:1.5,col:'#fff0a0',dmg:X.D*1.2,own:e});}}],
 ['魂锁','每 16 秒锁住你 5 秒：离它超过 260 就被拽回、掉血；冲刺 2 次挣断',(e,X)=>{if(!e._v68leash&&v68T(e,'b11',16)&&tCtl(1)>0){e._v68leash={t:5,d:0,pd:0};note('魂锁！冲刺 2 次挣断','#9fe0ff');}const L=e._v68leash;if(L){L.t-=1/60;const dash=X.p.dashT>0;if(dash&&!L.pd)L.d++;L.pd=dash;
   if(X.dPl>260){X.p.x+=(e.x-X.p.x)/X.dPl*300/60;X.p.y+=(e.y-X.p.y)/X.dPl*300/60;if((L.hk=(L.hk||0)-1/60)<=0){L.hk=1;hurtRaw(Math.max(1,Math.round(S.maxHp*.025)));}}if(L.d>=2||L.t<=0){if(L.d>=2)msg('魂锁挣断了！',1.4);e._v68leash=null;}}}],
 ['天谴','每 12 秒六道天雷追着你劈',(e,X)=>{if(v68T(e,'b12',12)){const b=battle;for(let i=0;i<6;i++)setTimeout(()=>{if(battle!==b||e.dead)return;const p=player;v68Z({x:p.x,y:p.y,r:70,warn:.6,col:'#a0c0ff',dmg:X.D*.8,own:e,kind:'bolt'});},i*400);}}],
 ['暗影分身','每 18 秒分出 2 道影子，10 秒后散掉',(e,X)=>{if(v68T(e,'b13',18,6)){const b=battle;const L=[0,1].map(()=>tnClone(e,.04,'暗影')).filter(Boolean);setTimeout(()=>{if(battle===b)for(const m of L)if(!m.dead)killEnemy(m,true);},10000);}}],
 ['噬魂','它身边 220 内你每秒掉 1% 生命，它回同样多',(e,X)=>{if(X.dPl<220&&!(X.p.dashT>0)&&v68T(e,'b14',1)){const d=Math.max(1,Math.round(S.maxHp*.01));hurtRaw(d);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.004);}}],
 ['威压','每 12 秒怒吼，300 内的人吓得定住 0.8 秒',(e,X)=>{if(v68T(e,'b15',12)){v68Z({x:e.x,y:e.y,r:300,warn:1,col:'#ff6060',dmg:X.D*.4,own:e,v68:['root',.8]});v68Say(e,'威压');}}],
 ['星爆连环','每 11 秒连放三圈弹幕',(e,X)=>{if(v68T(e,'b16',11)){const b=battle;for(let w=0;w<3;w++)setTimeout(()=>{if(battle!==b||e.dead)return;for(let i=0;i<18;i++)v68Shot(e,i/18*6.28+w*.17,200+w*30,X.D*.4,'#ffb030');},w*350);}}],
 ['毒沼','走过的地方留下大片毒沼',(e,X)=>{if(v68T(e,'b17',1))v68Z({x:e.x,y:e.y+6,r:95,warn:0,life:5,col:'#70d040',own:e,kind:'slime',v68:['poison',3],v68L:1});}],
 ['冰封领域','每 15 秒全场寒潮 6 秒，站着不动 1.5 秒会被冻住',(e,X)=>{if(v68T(e,'b18',15)){battle._v68cold=battle.time+6;note('冰封领域：别站着不动','#bff0ff');}}],
 ['焚天','每 13 秒在你四周落下 10 团火雨',(e,X)=>{if(v68T(e,'b19',13))for(let i=0;i<10;i++)v68Z({x:X.p.x+rand(-300,300),y:X.p.y+rand(-220,220),r:70,warn:1+rand(0,.6),col:'#ff8a30',dmg:X.D*.7,own:e,v68:['burn',3]});}],
 ['时停','每 20 秒停住时间 1 秒，四周的弹幕一起合围',(e,X)=>{if(v68T(e,'b20',20,10)){const p=X.p;if(v68St('root',1)){for(let i=0;i<20;i++){const g=i/20*6.28;battle.ebul.push({x:p.x+Math.cos(g)*320,y:p.y+Math.sin(g)*240,vx:-Math.cos(g)*150,vy:-Math.sin(g)*110,r:8,dmg:X.D*.45,life:3,cb:'#ffffff'});}battle.flashes.push({x:p.x,y:p.y,r:1400,col:'#ffffff',life:.3,max:.3});v68Say(e,'时停');}}}],
 ['卸力架势','每 14 秒摆 2 秒架势：受伤减半，架势结束放一圈冲击（冲刺躲）',(e,X)=>{if(v68T(e,'b21',14)){e._v68stance=battle.time+2;const b=battle;setTimeout(()=>{if(battle!==b||e.dead)return;v68Z({x:e.x,y:e.y,r:320,warn:.5,col:'#ffe080',dmg:X.D*1.3,own:e});},2000);}}],
 ['不灭护盾','每 20 秒罩上一层 10% 生命的护盾',(e,X)=>{if(v68T(e,'b22',20,2)){e.jinS=(e.jinS||0)+e.maxHp*.1;addNum(e.x,e.y-70,'护盾',true);}}],
 ['狂暴倒计时','每 30 秒伤害 +12%（不封顶）',(e,X)=>{if(v68T(e,'b23',30,30)){e.dmg*=1.12;if(e.adm)e.adm*=1.12;v68Say(e,'越打越狂','#ff3030');}}],
 ['追猎','每 9 秒朝你猛冲，沿路留火',(e,X)=>{if(v68T(e,'b24',9)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x),d=Math.min(420,X.dPl);for(let i=1;i<=6;i++)v68Z({x:e.x+Math.cos(g)*d*i/6,y:e.y+Math.sin(g)*d*i/6,r:50,warn:.5,life:3,col:'#ff6030',dmg:X.D*.5,tick:.5,own:e,kind:'lava'});e.x+=Math.cos(g)*d*.8;e.y+=Math.sin(g)*d*.8;}}],
 ['毁灭射线','每 12 秒扫出三道射线',(e,X)=>{if(v68T(e,'b25',12)){const a0=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=-1;i<=1;i++)battle.lasers.push({x:e.x,y:e.y,ang:a0+i*.5,t:0,warn:1.1,fire:.4,len:1100,w:32,dmg:Math.round(X.D*1.2),hit:false});}}],
 ['天幕囚笼','每 17 秒在你四周立一圈墙，墙在 4 秒内碰到就痛',(e,X)=>{if(v68T(e,'b26',17)){const p=X.p,gap=rand(0,6.28);for(let i=0;i<14;i++){const g=i/14*6.28;if(Math.abs(Math.atan2(Math.sin(g-gap),Math.cos(g-gap)))<.5)continue;v68Z({x:p.x+Math.cos(g)*270,y:p.y+Math.sin(g)*200,r:48,warn:.8,life:4,tick:.5,col:'#9fe0ff',dmg:X.D*.5,own:e,kind:'lava'});}note('天幕囚笼：从缺口出去','#9fe0ff');}}],
 ['摄魂','每 18 秒摄魂，400 内的人迷乱 2 秒',(e,X)=>{if(v68T(e,'b27',18))v68Z({x:e.x,y:e.y,r:400,warn:1.3,col:'#d070ff',dmg:X.D*.3,own:e,v68:['conf',2]});}],
 ['破甲','每 8 秒射一发破甲箭，中了露出破绽 6 秒',(e,X)=>{if(v68T(e,'b28',8)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);v68Shot(e,g,380,X.D*.6,'#ff3a8a',['mark',6],{r:10});}}],
 ['弹幕风暴','每 15 秒原地旋转放 3 秒螺旋弹幕',(e,X)=>{if(v68T(e,'b29',15))e._v68sp=3;if(e._v68sp>0){e._v68sp-=1/60;if((e._v68spk=(e._v68spk||0)+1)%5===0){const g=battle.time*4;for(let i=0;i<3;i++)v68Shot(e,g+i*2.09,190,X.D*.35,'#ff70c0');}}}],
 ['不灭意志','掉到 25% 生命后受伤 -20%、移速 +30%，再叫一次近卫',(e,X)=>{if(!e._v68last&&e.hp<e.maxHp*.25){e._v68last=1;e.spd*=1.3;for(let i=0;i<2;i++)tnClone(e,.05,'近卫');v68Say(e,'不灭意志','#ffd060');}}]];
V68.bx=[];
V68BX.forEach(([n,d,en],i)=>{const base=`bx${i+1}`;V68.bx.push(base);for(const a of [1,2,3]){const id=`${base}_${a}`;v68Reg(id,V68TIER[a],n,'首领专属 · '+d,null);TN[id]={en};}});
// 首领保命也按幕定档
function v68BossSaveId(bid,j,a){const k=`bs_${bid}${j}`;if(!TAL[k])return null;const id=`${k}_${a}`;if(!TAL[id]){TAL[id]=Object.assign({},TAL[k],{id,t:V68TIER[a]});V68.sv[id]=V68.sv[k];}return id;}

// ---------- 挂进天赋框架 ----------
function v68BossId(e){const b=battle;if(!b||e!==b.boss)return null;if(e.b3&&V68BS[e.b3])return e.b3;if(e.bx&&V68BS[e.bx])return e.bx;return e.boss2?'gesa':'jianhun';}
function v68PickExtra(e,ks){const b=battle;if(!b||!run)return ks;
  try{const bid=v68BossId(e);
    if(bid){const a=v68A();e._v68k=a===1?1:a===2?1.25:1.5;const n=e.b7?4:a===1?2:3;
      const add=[0,1].map(j=>v68BossSaveId(bid,j,a)).filter(Boolean);
      run.v68bx=run.v68bx||{};const used=new Set(run.v68bx[bid]||[]);let pool=shuffle(V68.bx.filter(x=>!used.has(x)));if(pool.length<n)pool=shuffle(V68.bx.slice());
      const got=pool.slice(0,n);run.v68bx[bid]=[...used,...got].slice(-12);for(const g of got)add.push(`${g}_${a}`);
      return ks.concat(add.filter(k=>!ks.includes(k)));}
    if(e.rival&&e.rvId&&!e.b7){const a=run.act||1,st=run.rvT&&run.rvT[a];if(!st)return ks;const v=rvActPlan()||run.rv,w=(v&&v.wc&&v.wc[e.rvId])||0;
      st.x=st.x||[];st.sv=st.sv||[];const log=[];
      while(st.x.length<w){const pool=shuffle(V68RXS.filter(k=>!st.x.includes(k)));if(!pool.length)break;st.x.push(pool[0]);log.push(`状态技「${TAL[pool[0]].n}」`);}
      while(st.sv.length<w){const pool=shuffle(V68RSS.filter(k=>!st.sv.includes(k)));if(!pool.length)break;st.sv.push(pool[0]);log.push(`保命技「${TAL[pool[0]].n}」`);}
      if(log.length)setTimeout(()=>{try{note(`${RIVALS[e.rvId].n}被你打败过 ${w} 次，这回带着新本事：${log.join('、')}`,'#ff9a72');}catch(_){}},3600);
      return ks.concat(st.x,st.sv).filter((k,i,A)=>A.indexOf(k)===i);}}catch(err){wlErr(err,'v68pick');}
  return ks;}
function v68Init(e){const b=battle;if(!e||!e.tal)return;
  let nS=0;for(const k of e.tal)if((V68.sv[k]||/^bx\d|^rx\d/.test(k))&&['S','SS','SSS'].includes(TAL[k].t))nS++;if(nS){const hm=Math.pow(1/.92,nS);e.hp*=hm;e.maxHp*=hm;} // 抵掉 v38 每个 S 档天赋压 8% 血
  for(const k of e.tal){const D=V68.sv[k];if(D&&D.ty==='jar'){e._v68jar=e._v68jar||[];for(let i=0;i<(D.P.n||1);i++){const g=rand(0,6.28),R=rand(380,520);
    e._v68jar.push(tMini(e,"shell","m_lava",.08,2,{x:e.x+Math.cos(g)*R,y:e.y+Math.sin(g)*R*.7,pillar:1,dmg:0}));}note(`${TAL[k].n}：场上有 ${D.P.n||1} 个要先打碎的东西（蓝圈）`,'#9fe0ff');}}}
function v68EnemyUpd(e,dt){try{v68SaveUpd(e,dt);}catch(err){wlErr(err,'v68sv2');}}
function v68Frame2(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;
  if(b._v68seal&&b.time>=b._v68seal.t){const S0=b._v68seal;b._v68seal=null;if(!S0.e.dead)v68Z({x:p.x,y:p.y,r:120,warn:.35,col:'#ff3030',dmg:(S0.e.adm||20)*1.5,own:S0.e});}
  if(b._v68seal&&p.dashT>0){b._v68seal=null;addNum(p.x,p.y-60,'甩掉了追魂印',false);}
  if(b._v68cold>b.time){const mv=Math.hypot(p.vx||0,p.vy||0)>25||p.dashT>0;b._v68still=mv?0:(b._v68still||0)+dt;if(b._v68still>1.5){b._v68still=0;v68St('freeze',1);}}
  for(const e of b.enemies)if(!e.dead&&e.tal&&e.tal.length)v68EnemyUpd(e,dt);
  v68Frame(dt);}
// 宿敌受伤计数（v68AfterHit 里的逆鳞）

// ---------- 首领压迫感（v68）：没有新的高清首领素材，改在画法上加：体型放大、脚下暗影和升腾黑烟、余烬、半血后红光、全屏边缘随心跳压暗 ----------
function v68BossCol(e){try{if(e.b3&&B3[e.b3]&&B3[e.b3].cfg&&B3[e.b3].cfg.col)return B3[e.b3].cfg.col;if(e.cfg&&e.cfg.col)return e.cfg.col;}catch(_){}const a=v68A();return a===1?'#ff5a3c':a===2?'#ff3a8a':'#b070ff';}
function v68IsBoss(e){const b=battle;return !!(b&&e&&!e.dead&&e===b.boss&&!e.mir3&&!e.sub7);}
function v68BossUnder(e){if(!v68IsBoss(e))return;const b=battle,t=b.time;
  if(!e._v68sc){e._v68sc=1;if(!e.b7&&(e.sc||1)<2.4)e.sc=(e.sc||1)*1.3;}
  const q=w2l(e.x,e.y+e.r*.75),h=(e._q&&e._q.h)||40,w=Math.max(18,h*.75),col=v68BossCol(e),rage=e.hp<e.maxHp*.5;
  LC.save();
  // 脚下的暗影：一圈比身体大得多的黑影，边缘按心跳一胀一缩
  const beat=Math.pow(Math.max(0,Math.sin(t*(rage?7.5:5))),8);
  LC.globalAlpha=.55;LC.fillStyle='#05020a';LC.beginPath();LC.ellipse(q.x,q.y,w*(1.15+beat*.08),w*.42*(1.15+beat*.08),0,0,7);LC.fill();
  LC.globalAlpha=.22+beat*.2;LC.strokeStyle=col;LC.lineWidth=1;LC.beginPath();LC.ellipse(q.x,q.y,w*1.35,w*.5,0,0,7);LC.stroke();
  // 地面裂纹（固定种子，随身体移动）
  LC.globalAlpha=.35;LC.fillStyle=col;for(let i=0;i<7;i++){const g=i/7*6.28+.4,L=w*(1+((i*37)%5)/6);for(let j=4;j<L;j+=2){const xx=Math.round(q.x+Math.cos(g)*j+Math.sin(j*.7+i)*1.5),yy=Math.round(q.y+Math.sin(g)*j*.38);LC.fillRect(xx,yy,1,1);}}
  // 升腾的黑烟和余烬（低分辨率像素）
  const P=e._v68sm||(e._v68sm=[]);if(!b.paused){for(let i=0;i<(rage?3:2);i++)P.push({x:q.x+rand(-w,w),y:q.y-rand(0,4),vy:-rand(10,22),vx:rand(-3,3),t:0,L:rand(.8,1.4),em:Math.random()<.18});
    for(const s of P){s.t+=1/60;s.x+=s.vx/60;s.y+=s.vy/60;}}
  const keep=[];for(const s of P){if(s.t>s.L)continue;keep.push(s);const k=1-s.t/s.L;LC.globalAlpha=(s.em?.9:.45)*k;LC.fillStyle=s.em?col:'#120614';const z=s.em?1:2;LC.fillRect(Math.round(s.x),Math.round(s.y),z,z);}
  e._v68sm=keep.slice(-120);
  LC.restore();}
function v68BossOver(e){if(!v68IsBoss(e)||!e._q)return;const b=battle,q=e._q;if(e.hp>=e.maxHp*.5)return;
  // 半血以后：身上一层一闪一闪的红光轮廓
  const k=.25+.2*Math.sin(b.time*9);LC.save();LC.globalAlpha=k;LC.globalCompositeOperation='lighter';LC.fillStyle='#ff2020';LC.beginPath();LC.ellipse(q.x,q.y-q.h*.45,q.h*.38,q.h*.5,0,0,7);LC.fill();LC.restore();}
function v68BossVig(){const b=battle;if(!b||!b.boss||b.boss.dead||state!=='battle')return;const e=b.boss,t=b.time,rage=e.hp<e.maxHp*.5;
  const beat=Math.pow(Math.max(0,Math.sin(t*(rage?3.7:2.6))),10),col=v68BossCol(e);
  SC.save();const g=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(8,0,6,'+(.45+beat*.18)+')');SC.fillStyle=g;SC.fillRect(0,0,W,H);
  SC.globalAlpha=.10+beat*.16;SC.strokeStyle=col;SC.lineWidth=10*(H/720);SC.strokeRect(0,0,W,H);SC.restore();}
