// ================= v39：天赋第二版：数量随机、更难破、更狠，新增 50 个 =================
// ---------- 新增 50 个天赋：[id, 档, 名, 敌人效果, 旧键, 破法, p/a, 偷来后效果] ----------
const TAL_NEW=[
 ['n1','C','晶甲','生命越少越硬：每少 10% 生命，受到伤害 -3%',null,null,'p','生命越少受伤越少（最多 -15%）'],
 ['n2','C','余烬','每 4 秒在脚下留一片火，烧 5 秒',null,null,'p','每 3 秒在脚下留一片火，烧身边敌人'],
 ['n3','C','回响','它的弹幕 1 秒后会在原地再打一次',null,null,'p','移速 +10%，闪避 +4%'],
 ['n4','C','狂热','每 8 秒伤害 +6%（最多叠 6 层）',null,null,'p','开战后每 10 秒伤害 +3%（最多 +18%）'],
 ['n5','C','群居','身边每有一个小怪，受到伤害 -3%（最多 -30%）',null,null,'p','身边敌人越多，受伤越少（最多 -15%）'],
 ['n6','C','震地','每 7 秒跺脚，震出一圈冲击（有预警圈）',null,null,'a','震地：伤身边敌人并把它们定住 1 秒'],
 ['n7','C','寄生','你靠近它时，每 2.5 秒让你中毒',null,null,'p','每杀一个敌人回 0.3% 生命'],
 ['n8','C','禁疗','你在它身边 250 内时，任何回血都无效',null,null,'p','打出伤害的 1% 变成生命'],
 ['n9','C','灵能盾','开战自带 20% 生命的护盾',null,null,'p','每场开启时得到 20% 生命的护盾'],
 ['n10','C','吞时','每 12 秒让身边 300 内的你武功停转 1.5 秒',null,null,'p','身边敌人移速变慢'],
 ['n11','B','扇形弹','每 4 秒朝你扇形打出 7 发弹幕',null,null,'a','朝前方扇形斩出 7 道剑气'],
 ['n12','B','回旋刃','每 6.5 秒丢出两把回旋刃，飞出去还会飞回来',null,null,'a','两圈回旋刃绕身飞，割伤沿路敌人'],
 ['n13','B','地裂线','每 7 秒朝你裂开一条直线（有预警）',null,null,'a','朝前方裂地，伤沿线所有敌人'],
 ['n14','B','毒囊','每 8 秒丢 3 个毒囊，落地变成毒池',null,null,'a','往敌人堆里丢 3 个毒池'],
 ['n15','B','冰锥','每 5 秒三连射高速冰锥',null,null,'a','冻住身边 6 个敌人 2 秒'],
 ['n16','B','蜂群','每 8 秒放出 6 只小虫',null,null,'a','身边 4 个小怪倒戈替你打 6 秒'],
 ['n17','B','能量虹吸','每 6.5 秒展开虹吸圈：你在圈里就被吸走生命，它回血',null,null,'a','吸身边 8 个敌人的血给自己'],
 ['n18','B','追踪雷','每 5.5 秒放 2 颗慢速追踪雷',null,null,'a','4 颗追踪雷各找一个敌人炸'],
 ['n19','B','复制体','生命每掉 25%，复制出一个小号的自己',null,null,'a','分出两道影子，各砍附近敌人两刀'],
 ['n20','B','尖刺装甲','你贴着它时每秒掉 1.5% 生命',null,null,'p','身边敌人每秒受到伤害'],
 ['n21','B','闪光弹','每 10 秒扔闪光弹，被闪到 2 秒内移动变慢',null,null,'a','闪光：身边敌人眩晕 1.5 秒'],
 ['n22','B','鼓舞','每 8 秒让身边小怪回满血、伤害 +20%',null,null,'a','回复 10% 生命，8 秒内移速 +20%'],
 ['n23','B','弹幕墙','每 9 秒从你一侧推来一排弹幕墙',null,null,'a','一排剑气墙朝前推过去'],
 ['n24','B','牢笼','每 10 秒在你四周立起一圈光墙，关你 4 秒（冲刺能穿过）',null,null,'a','牢笼：把身边敌人关在一圈里 5 秒，越挤越疼'],
 ['n25','A','连环爆','每 6.5 秒在你身边连炸三次（有预警）',null,null,'a','在敌人堆里连环炸 5 次'],
 ['n26','A','重力井','每 8 秒在你脚下开重力井：变慢、往中间拽',null,null,'a','重力井：吸住、减速并绞伤敌人 4 秒'],
 ['n27','A','镜像弹','每 5 秒前后两面同时朝你射弹幕',null,null,'a','前后两排剑气同时斩出'],
 ['n28','A','旋转激光','每 10 秒扫出一扇激光（有预警线）',null,null,'a','旋转剑光：身边敌人连中三段'],
 ['n29','A','献祭','每 8 秒吃掉身边 2 个小怪，回血并变强',null,null,'a','献祭身边 5 个小怪，每个给你回 3% 生命'],
 ['n30','A','超载','生命第一次低于一半时超载 8 秒，出招快一倍',null,null,'p','生命低于一半时武功出招快 25%'],
 ['n31','A','寒霜新星','每 7 秒蓄力，炸出一圈 20 发冰弹',null,null,'a','冰环：冻住身边小怪 2 秒并重伤'],
 ['n32','A','闪电','每 5.5 秒朝你劈两道闪电（有预警线）',null,null,'a','闪电链：从最近的敌人开始弹 6 次'],
 ['n33','A','不屈','第一次被打倒时以 20% 生命站起来，无敌 2 秒',null,null,'p','每场第一次受到致命伤时留 1 口气，无敌 1.5 秒'],
 ['n34','A','狙击','每 7 秒锁定你 1.4 秒，射出一发重弹（看红线躲）',null,null,'a','狙杀：对最强的敌人造成 6 倍伤害'],
 ['n35','A','浮游炮','两门浮游炮跟着它射你，打掉后 20 秒补上',null,null,'p','两门浮游炮每秒替你射最近的敌人'],
 ['n36','A','腐蚀','你在它身边时受到伤害 +15%',null,null,'p','身边敌人受到伤害 +12%'],
 ['n37','A','双生连心','开战多出一个 35% 生命的双生体；双生体活着时，它受到伤害 -40%',null,null,'a','8 秒内一道分身跟着你出手'],
 ['n38','A','时间减缓','每 12 秒展开时间结界：结界里你变慢、武功也变慢',null,null,'a','时间结界：身边敌人变慢 5 秒'],
 ['n39','S','虚空裂隙','每 14 秒在你身边开 2 道裂隙，10 秒内不断爬出小怪',null,'在裂隙关闭前打掉全部裂隙，累计 2 次：裂隙反噬它','a','在敌人堆里开裂隙，吸住并绞杀 4 秒'],
 ['n40','S','星陨雨','每 16 秒 2.5 秒内砸下 12 颗陨石（有预警）',null,'一整轮陨石一颗都不吃，累计 2 次：陨石砸回它头上','a','12 颗陨石砸进敌人堆'],
 ['n41','S','绝对防御','每 18 秒展开护壁 5 秒，受到伤害 -90%',null,'护壁期间打中它 15 下：护壁碎裂，它眩晕 3 秒','p','每 20 秒有 3 秒受伤 -60%'],
 ['n42','S','灵魂锁链','每 15 秒用锁链锁住你 4 秒，跑远会被拽回并掉血',null,'被锁时冲刺 3 次：挣断锁链，反抽它 6% 生命','a','锁住最强的敌人 5 秒，它受到伤害 +40%'],
 ['n43','S','万箭齐发','每 13 秒蓄力 1.5 秒，朝你扇形射出 30 发',null,'蓄力时打中它 6 下打断，累计 2 次：箭匣炸了','a','万箭：前方大扇形重伤所有敌人'],
 ['n44','S','不死核心','场上有一个核心；核心在，它倒下会以 30% 生命复活',null,'先打碎核心：它不能再复活，自己掉 5% 生命','p','每场第一次倒下时复活，回 30% 生命'],
 ['n45','S','混乱力场','每 15 秒让你的方向颠倒 3 秒',null,'颠倒时仍然打中它 9 下：力场反噬，它眩晕 3 秒','a','混乱：身边 8 个小怪倒戈 6 秒'],
 ['n46','S','分裂增殖','生命每掉 20%，分裂出 2 个会射击的小体',null,'10 秒内清掉一批小体，累计 2 次：它不再分裂，自己掉 6% 生命','a','8 秒内小怪死时爆炸'],
 ['n47','S','太阳耀斑','每 17 秒升起烈日，2.2 秒后全场灼烧；只有它脚下的阴影安全',null,'躲进它脚下的阴影，累计 2 次：耀斑反灼它 8% 生命','a','耀斑：全场敌人受到重伤'],
 ['n48','S','维度折叠','每 12 秒和你对调位置',null,'对调后 2 秒内打中它 8 下，累计 2 次：维度卡死，它眩晕 3 秒','a','和最强的敌人换位，并连砍三刀'],
 ['n49','S','群体意识','场上每有一个小怪，它受到伤害 -1%（最多 -40%）',null,'3 秒内杀 15 个小怪：群体意识断开','p','身边每有一个敌人，伤害 +1%（最多 +25%）'],
 ['n50','S','末日倒计时','每 60 秒引爆一次，炸掉你 45% 生命',null,'一次倒计时内打掉它 30% 生命：倒计时停止','p','每 50 秒自动震出一次大爆炸']];
for(const r of TAL_NEW){TAL_RAW.push(r);TAL[r[0]]={id:r[0],t:r[1],n:r[2],d:r[3],leg:r[4],br:r[5],k:r[6],pd:r[7]};}

TBAN.push(['jin','a9'],['n37','jia'],['n9','a9'],['n41','n1'],['n49','n5'],['n33','n44'],['n10','s6']);
// ---------- 数量：第一幕 3–7 个（首领 7），第二幕 5–9 个（首领 9） ----------
tSpec=function(e){const b=battle,a=A2()?2:1,role=tRole(e),x=typeof xm==='function'?xm():0,early=a===1?b.floor<=5:b.floor<=20;
  const lo=a===2?5:3,hi=a===2?9:7;let n=role==='boss'?hi:Math.floor(rand(lo,(early?lo+2:hi)+1));
  if(role!=='boss'&&x===0&&role==='elite')n=Math.max(lo,n-1);n=Math.min(hi,n+Math.floor(x/2));
  const roll=w=>{let r=Math.random();for(const [t,p] of w){if((r-=p)<0)return t;}return w[w.length-1][0];};
  let s;
  if(a===1){if(role==='boss')s=['A','A','B','B','B','C','C'];
    else{s=[role==='rival'?'A':'B'];while(s.length<n)s.push(roll([['C',.45],['B',.45],['A',.10]]));}}
  else{if(role==='boss')s=['S','S','A','A','A','A','B','B','B'];
    else{s=[role==='rival'?'S':'A'];const late=b.floor>=21;while(s.length<n)s.push(roll(late?[['A',.45],['B',.45],['S',.10]]:[['A',.45],['B',.55]]));}}
  return s.slice(0,n).sort((p,q)=>'SABC'.indexOf(p)-'SABC'.indexOf(q));};

// ---------- 新天赋：敌人每帧 ----------
const TN={};
function tnT(e,key,cd,first){cd*=.8;e['_'+key]=(e['_'+key]??(first??cd*.5))-1/60;if(e['_'+key]<=0){e['_'+key]=cd;return true;}return false;}
function tnShot(e,g,v,d,col,ex){battle.ebul.push(Object.assign({x:e.x,y:e.y-10,vx:Math.cos(g)*v,vy:Math.sin(g)*v,r:7,dmg:d,life:4,cb:col},ex||{}));}
function tnSmalls(x,y,R){return battle.enemies.filter(o=>!o.dead&&!o.big&&!o.tOwn&&!(o.charmT>0)&&Math.hypot(o.x-x,o.y-y)<R);}
function tnFace(){const p=player;return Math.atan2(p.vy||0,(p.vx||0)||(p.fxT||p.fx||1));}
function tnInZ(z){const p=player;return Math.hypot(p.x-z.x,(p.y-z.y)/.75)<z.r;}
function tnNear(n,R){const p=player,b=battle;return b.enemies.filter(e=>!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-p.x,e.y-p.y)<(R||520)).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y)).slice(0,n);}
function tnHit(e,k,col){CUR_SK='talent';try{rawDmg(e,tPD()*k,col||'#ffd060');}finally{CUR_SK=null;}}
function tnCone(R,half,k,col){const p=player,g=tnFace();let n=0;for(const e of battle.enemies.slice()){if(e.dead||e.charmT>0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);if(d>R)continue;let a=Math.abs(Math.atan2(dy,dx)-g);if(a>Math.PI)a=6.283-a;if(a<half){tnHit(e,k,col);n++;}}
  for(let i=0;i<7;i++){const gg=g+(i-3)/3*half;puff(p.x+Math.cos(gg)*R*.6,p.y+Math.sin(gg)*R*.6,4,col,120,3,.3);}return n;}
function tnClone(e,hpK,name){const b=battle;if(e.cfg&&e.cfg.ab){const m=mkChampLike({...e.cfg},Math.round(e.maxHp*hpK),e.x+rand(-90,90),e.y+rand(-60,60),{dmg:e.dmg*.55,adm:(e.adm||18)*.55,noChest:true,name,sc:(e.sc||e.cfg.sc||1)*.75,_pw:1,xp:4,tOwn:e,tal:[]});b.enemies.push(m);return m;}
  for(let i=0;i<3;i++){const m=spawnEnemy('shell',e.x+rand(-60,60),e.y+rand(-40,40));m.hp*=3;m.maxHp*=3;m.sc=1.3;m.dmg*=1.3;m.born=b.time;}return null;}

TN.n2={en(e,X){if(tnT(e,'n2',5))tZone({x:e.x,y:e.y+6,r:62,warn:.5,life:5,col:'#ff7a30',dmg:X.D*.3,tick:.5,own:e,kind:'lava'});},
  pu(dt,T){const p=player;if(T('pn2',3))tZone({x:p.x,y:p.y+6,r:64,warn:0,life:4,col:'#ff7a30',ppoi:tPD()*.3,kind:'pfire'});}};
TN.n3={en(e){const b=battle;b.echoQ=b.echoQ||[];for(const bl of b.ebul){if(bl._ec)continue;bl._ec=1;if(!bl.echo&&Math.hypot(bl.x-e.x,bl.y-e.y)<90)b.echoQ.push({t:b.time+1,x:bl.x,y:bl.y,vx:bl.vx,vy:bl.vy,r:bl.r,dmg:bl.dmg,life:bl.life,cb:bl.cb,home:bl.home,echo:1,_ec:1});}},ps(){S.speed*=1.1;S.dodge+=.04;}};
TN.n4={en(e){if(tnT(e,'n4',10)&&(e.n4||0)<6){e.n4=(e.n4||0)+1;e.dmg*=1.06;if(e.adm)e.adm*=1.06;}},pm(m){return m*(1+.03*Math.min(6,Math.floor(battle.time/10)));}};
TN.n6={en(e,X){if(tnT(e,'n6',9))tZone({x:e.x,y:e.y,r:155,warn:1,col:tTier('n6'),dmg:X.D*1.1,own:e,kind:'nade'});},
  pa(){const p=player;for(const o of tnNear(30,230)){tnHit(o,1.4,'#c0c0c8');o.stunT=Math.max(o.stunT||0,o.big?.3:1);}battle.flashes.push({x:p.x,y:p.y,r:230,col:'#c0c0c8',life:.25,max:.25});shake(8);}};
TN.n7={en(e,X){if(X.dPl<170&&tnT(e,'n7',3))X.p._poi=Math.max(X.p._poi||0,2.5);}};
TN.n8={en(e,X){if(X.dPl<250&&e._n8h!=null&&run.hp>e._n8h){run.hp=e._n8h;if(tnT(e,'n8w',3))addNum(X.p.x,X.p.y-50,'禁疗',false);}e._n8h=run.hp;}};
TN.n9={init(e){e.jinS=(e.jinS||0)+e.maxHp*.2;},on(){battle.pShield=(battle.pShield||0)+S.maxHp*.2;}};
TN.n10={en(e,X){if(tnT(e,'n10',12)&&X.dPl<300){const t=tCtl(1.5);if(t>0){battle.pStop=battle.time+t;msg('吞时！武功停转',1.2,true);}}},
  pu(dt){const p=player;for(const o of battle.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<220)o.slowT=Math.max(o.slowT||0,.25);}};
TN.n11={en(e,X){if(tnT(e,'n11',5)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=-3;i<=3;i++)tnShot(e,g+i*.18,230,X.D*.5,tTier('n11'));}},pa(){tnCone(340,.55,1.8,'#5ad070');}};
TN.n12={en(e,X){if(tnT(e,'n12',8)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);e.n12=(e.n12||[]).concat([-.35,.35].map(o=>({x:e.x,y:e.y,g:g+o,t:0,hit:0})));}
    if(e.n12){for(const r of e.n12){r.t+=1/60;if(r.t<1.1){r.x+=Math.cos(r.g)*400/60;r.y+=Math.sin(r.g)*400/60;}else{const d=Math.hypot(e.x-r.x,e.y-r.y)||1;r.x+=(e.x-r.x)/d*460/60;r.y+=(e.y-r.y)/d*460/60;if(d<30)r.done=1;}
      if(Math.hypot(X.p.x-r.x,X.p.y-r.y)<30&&!(X.p.dashT>0)&&battle.time-r.hit>.6){r.hit=battle.time;hurt(X.D*.6);}if(r.t>4)r.done=1;}e.n12=e.n12.filter(r=>!r.done);}},
  pa(){const p=player,b=battle;for(let w=0;w<2;w++)setTimeout(()=>{if(battle!==b)return;for(let i=0;i<8;i++){const g=i/8*6.28+w*.4;tAoE(p.x+Math.cos(g)*170,p.y+Math.sin(g)*130,70,tPD()*1.1,'#5ad070');}},w*300);}};
TN.n13={en(e,X){if(tnT(e,'n13',9)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=1;i<=9;i++)tZone({x:e.x+Math.cos(g)*i*70,y:e.y+Math.sin(g)*i*70,r:40,warn:1+i*.06,col:tTier('n13'),dmg:X.D*.9,own:e,kind:'spike'});}},
  pa(){const p=player,g=tnFace(),b=battle;for(let i=1;i<=8;i++)setTimeout(()=>{if(battle===b)tAoE(p.x+Math.cos(g)*i*65,p.y+Math.sin(g)*i*65,62,tPD()*1.6,'#5ad070');},i*50);}};
TN.n14={en(e,X){if(tnT(e,'n14',10))for(let i=0;i<3;i++){const g=rand(0,6.28),r=rand(0,150);tZone({x:X.p.x+Math.cos(g)*r,y:X.p.y+Math.sin(g)*r,r:64,warn:1,life:6,col:'#90e040',dmg:X.D*.25,tick:.5,own:e,kind:'pool'});}},
  pa(){for(let i=0;i<3;i++){const c=i?(tnNear(6)[i*2]||tCluster()):tCluster();tZone({x:c.x,y:c.y,r:80,warn:.3,life:6,col:'#90e040',ppoi:tPD()*.45,kind:'ppool'});}}};
TN.n15={en(e,X){if(tnT(e,'n15',6)){const b=battle;for(let i=0;i<3;i++)setTimeout(()=>{if(battle!==b||e.dead)return;const g=Math.atan2(player.y-e.y,player.x-e.x);tnShot(e,g,430,X.D*.55,'#9fe0ff',{r:6});},i*130);}},
  pa(){for(const o of tnNear(6,420)){o.stunT=Math.max(o.stunT||0,o.big?.5:2);tnHit(o,.8,'#9fe0ff');puff(o.x,o.y,8,'#bff0ff',120,3,.4);}}};
TN.n16={en(e){if(tnT(e,'n16',10))for(let i=0;i<6;i++){const m=spawnEnemy('swarm',e.x+rand(-70,70),e.y+rand(-50,50));if(m)m.born=battle.time;}},
  pa(){for(const o of tnNear(10,420).filter(o=>!o.big).slice(0,4)){try{charm(o,6,1);}catch(_){}}}};
TN.n17={en(e,X){if(tnT(e,'n17',8))tZone({x:e.x,y:e.y,r:280,warn:1.2,col:'#5ad070',dmg:S.maxHp*.05,own:e,kind:'siphon'});},
  pa(){let n=0;for(const o of tnNear(8,360)){tnHit(o,1,'#5ad070');n++;}healAmt(S.maxHp*.012*n);}};
TN.n18={en(e,X){if(tnT(e,'n18',7)){const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(const o of [-.6,.6])tnShot(e,g+o,110,X.D*.8,'#5ad070',{home:1,life:6,r:10});}},
  pa(){const b=battle;tnNear(4).forEach((o,i)=>setTimeout(()=>{if(battle===b&&!o.dead)tAoE(o.x,o.y,75,tPD()*2,'#5ad070');},200+i*120));}};
TN.n19={en(e){const s=Math.floor((1-e.hp/e.maxHp)/.25);if(s>(e.n19||0)){e.n19=s;tnClone(e,.12,'复制体');note('复制体！','#5ad070');}},
  pa(){const b=battle;tnNear(2).forEach((o,i)=>{for(let k=0;k<2;k++)setTimeout(()=>{if(battle===b&&!o.dead){tnHit(o,1.5,'#5ad070');puff(o.x,o.y,10,'#b0ffb0',140,3,.3);}},i*150+k*220);});}};
TN.n20={en(e,X){if(X.dPl<120&&tnT(e,'n20',1.25)){hurtRaw(Math.max(1,Math.round(S.maxHp*.015)));puff(X.p.x,X.p.y,6,'#5ad070',100,2,.3);}},
  pu(dt,T){if(T('pn20',1))for(const o of tnNear(12,150))tnHit(o,.35,'#5ad070');}};
TN.n21={en(e,X){if(tnT(e,'n21',12))tZone({x:X.p.x+X.p.vx*.3,y:X.p.y+X.p.vy*.3,r:95,warn:1,col:'#fff6a0',dmg:X.D*.3,own:e,kind:'flash'});},
  pa(){for(const o of tnNear(30,320))o.stunT=Math.max(o.stunT||0,o.big?.5:1.5);battle.flashes.push({x:player.x,y:player.y,r:320,col:'#fff6a0',life:.3,max:.3});}};
TN.n22={en(e){if(tnT(e,'n22',10)){for(const o of tnSmalls(e.x,e.y,300)){o.hp=o.maxHp;if(!o._n22){o._n22=1;o.dmg*=1.2;}}puff(e.x,e.y,20,'#5ad070',300,3,.5);}},
  pa(){healAmt(S.maxHp*.1);const b=battle;b.pSpdT=b.time+8;computeStats();setTimeout(()=>{if(battle===b)computeStats();},8100);}};
TN.n23={en(e,X){if(tnT(e,'n23',11)){const g=rand(0,6.28),ox=X.p.x+Math.cos(g)*400,oy=X.p.y+Math.sin(g)*400,dg=g+Math.PI;
    for(let i=-4;i<=4;i++){const px=ox+Math.cos(g+Math.PI/2)*i*48,py=oy+Math.sin(g+Math.PI/2)*i*48;battle.ebul.push({x:px,y:py,vx:Math.cos(dg)*170,vy:Math.sin(dg)*170,r:8,dmg:X.D*.5,life:5,cb:tTier('n23')});}}},
  pa(){const p=player,g=tnFace(),b=battle;for(let s=0;s<4;s++)setTimeout(()=>{if(battle!==b)return;for(let i=-2;i<=2;i++){const d=80+s*90;tAoE(p.x+Math.cos(g)*d+Math.cos(g+1.57)*i*60,p.y+Math.sin(g)*d+Math.sin(g+1.57)*i*60,55,tPD()*1.1,'#5ad070');}},s*120);}};
TN.n24={en(e,X){const b=battle;if(tnT(e,'n24',12)){b.cage={x:X.p.x,y:X.p.y,r:210,t:0,warn:.9,dur:4,col:'#5ad070'};note('牢笼！冲刺能穿出去','#5ad070');}},
  pa(){const p=player;battle.pcage={x:p.x,y:p.y,r:230,t:0,dur:5};}};
TN.n25={en(e,X){if(tnT(e,'n25',8))for(let i=0;i<3;i++){const g=rand(0,6.28),r=rand(20,110);tZone({x:X.p.x+Math.cos(g)*r,y:X.p.y+Math.sin(g)*r,r:82,warn:1+i*.35,col:tTier('n25'),dmg:X.D*.9,own:e,kind:'nade'});}},
  pa(){const b=battle;for(let i=0;i<5;i++)setTimeout(()=>{if(battle!==b)return;const c=tCluster();tAoE(c.x,c.y,105,tPD()*1.8,'#4aa0ff',true);},i*200);}};
TN.n26={en(e,X){if(tnT(e,'n26',10))tZone({x:X.p.x,y:X.p.y,r:125,warn:.7,life:3.5,col:'#7a5aff',slow:.6,own:e,kind:'well'});},
  pa(){const c=tCluster();tZone({x:c.x,y:c.y,r:160,warn:0,life:4,col:'#7a5aff',pslow:1,ppoi:tPD()*.35,kind:'pwell'});}};
TN.n27={en(e,X){if(tnT(e,'n27',6)){const p=X.p,g=Math.atan2(p.y-e.y,p.x-e.x),bx=p.x+Math.cos(g)*360,by=p.y+Math.sin(g)*360;
    for(let i=-1.5;i<=1.5;i++){tnShot(e,g+i*.12,190,X.D*.5,tTier('n27'));battle.ebul.push({x:bx,y:by,vx:Math.cos(g+Math.PI+i*.12)*190,vy:Math.sin(g+Math.PI+i*.12)*190,r:7,dmg:X.D*.5,life:4,cb:tTier('n27')});}puff(bx,by,12,'#4aa0ff',160,3,.4);}},
  pa(){const p=player,g=tnFace();for(const s of [1,-1])for(let i=1;i<=5;i++)tAoE(p.x+Math.cos(g)*i*70*s,p.y+Math.sin(g)*i*70*s,60,tPD()*1.4,'#4aa0ff');}};
TN.n28={en(e,X){if(tnT(e,'n28',12)){const b=battle,g0=Math.atan2(X.p.y-e.y,X.p.x-e.x)-.9,dir=1;for(let i=0;i<6;i++)setTimeout(()=>{if(battle!==b||e.dead)return;b.lasers.push({x:e.x,y:e.y,ang:g0+i*.36*dir,t:0,warn:.9,fire:.3,len:720,w:26,dmg:X.D*1.0,hit:false});},i*200);}},
  pa(){const p=player,b=battle;for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b)tAoE(p.x,p.y,270,tPD()*1.2,'#4aa0ff',true);},i*250);}};
TN.n29={en(e){if(tnT(e,'n29',10)){const ms=tnSmalls(e.x,e.y,320).slice(0,2);for(const o of ms){killEnemy(o,true);puff(o.x,o.y,10,'#ff5050',160,3,.4);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05);e.dmg*=1.05;if(e.adm)e.adm*=1.05;}}},
  pa(){const ms=tnSmalls(player.x,player.y,320).slice(0,5);for(const o of ms){o.hp=1;tnHit(o,1,'#4aa0ff');healAmt(S.maxHp*.03);}}};
TN.n30={en(e,X){if(!e.n30&&e.hp<e.maxHp*.5){e.n30=battle.time+8;msg((e.title||'强敌')+'超载了！',1.5,true);}if(e.n30>battle.time){if(e.actT!=null)e.actT-=1/60;if(e.patT!=null)e.patT-=1/60;}}};
TN.n31={en(e,X){if(tnT(e,'n31',9)){const b=battle;puff(e.x,e.y,24,'#9fe0ff',260,3,.8);setTimeout(()=>{if(battle!==b||e.dead)return;for(let i=0;i<20;i++){const g=i/20*6.28;tnShot(e,g,125,X.D*.45,'#9fe0ff',{r:8,life:6});}},800);}},
  pa(){for(const o of tnSmalls(player.x,player.y,300)){o.stunT=Math.max(o.stunT||0,2);tnHit(o,1.2,'#9fe0ff');}for(const o of tnNear(4,300))if(o.big)tnHit(o,1.2,'#9fe0ff');battle.flashes.push({x:player.x,y:player.y,r:300,col:'#9fe0ff',life:.3,max:.3});}};
TN.n32={en(e,X){if(tnT(e,'n32',7)){const b=battle;const z=()=>{if(battle!==b||e.dead)return;b.lasers.push({x:e.x,y:e.y,ang:Math.atan2(player.y-e.y,player.x-e.x),t:0,warn:.6,fire:.2,len:820,w:34,dmg:X.D*.8,hit:false});};z();setTimeout(z,750);}},
  pa(){let cur=tnNear(1)[0];const seen=new Set();const b=battle;for(let i=0;i<6&&cur;i++){const c=cur;seen.add(c);setTimeout(()=>{if(battle===b&&!c.dead){tnHit(c,1.6,'#9fd8ff');b.flashes.push({x:c.x,y:c.y,r:50,col:'#9fd8ff',life:.15,max:.15});}},i*90);
    cur=b.enemies.filter(o=>!o.dead&&!seen.has(o)&&!(o.charmT>0)&&Math.hypot(o.x-c.x,o.y-c.y)<280).sort((p,q)=>Math.hypot(p.x-c.x,p.y-c.y)-Math.hypot(q.x-c.x,q.y-c.y))[0];}}};
TN.n34={en(e,X){if(tnT(e,'n34',9))battle.lasers.push({x:e.x,y:e.y,ang:Math.atan2(X.p.y-e.y,X.p.x-e.x),t:0,warn:1.4,fire:.15,len:1400,w:16,dmg:X.D*2.2,hit:false});},
  pa(){const b=battle,t=b.enemies.filter(o=>!o.dead&&o.big&&!(o.charmT>0))[0]||tnNear(1)[0];if(t){tnHit(t,6,'#ff5050');b.flashes.push({x:t.x,y:t.y,r:80,col:'#ff5050',life:.25,max:.25});shake(8);}}};
TN.n35={init(e){e.n35=[];e.n35T=0;},en(e){const b=battle;e.n35=(e.n35||[]).filter(m=>!m.dead);if(!e.n35.length){e.n35T=(e.n35T||0)-1/60;if(e.n35T<=0){e.n35T=20;for(let i=0;i<2;i++)e.n35.push(tMini(e,'spitter','m_eye',.03,1.2,{fl:i}));}}
    e.n35.forEach(m=>{const g=b.time*1.4+m.fl*3.14;m.x=e.x+Math.cos(g)*110;m.y=e.y-40+Math.sin(g)*50;m.vx=m.vy=0;});},
  pu(dt,T){if(T('pn35',1))for(const o of tnNear(2,420))tnHit(o,.6,'#4aa0ff');}};
TN.n37={init(e){e.n37=tnClone(e,.35,'双生体');},pa(){battle.pTwin=battle.time+8;}};
TN.n38={en(e,X){if(tnT(e,'n38',15))tZone({x:e.x,y:e.y,r:300,warn:.8,life:5,col:'#c0b0ff',slow:.4,own:e,kind:'time'});},
  pa(){for(const o of tnNear(40,420))o.slowT=Math.max(o.slowT||0,5);battle.flashes.push({x:player.x,y:player.y,r:420,col:'#c0b0ff',life:.3,max:.3});}};
// S 档
TN.n39={en(e,X){const b=battle;if(tQ(e,'n39',14)){e.n39=[];for(const s of [-1,1]){const g=rand(0,6.28);e.n39.push(tMini(e,'spitter','m_eye',.05,2,{x:X.p.x+Math.cos(g)*240*s,y:X.p.y+Math.sin(g)*180*s,rift:b.time+10,shootT:999,dmg:0}));}note('虚空裂隙！在它关上前打掉','#b070ff');}
    if(e.n39&&e.n39.length){if(e.n39.every(m=>m.dead)){e.n39=null;e.n39ok=(e.n39ok||0)+1;if(e.n39ok>=Math.ceil(1.3*tMul(e,'n39'))){tBreak(e,'n39','裂隙……反噬了？');e.hp-=e.maxHp*.06;}else msg('裂隙关上了一次',1.2);}
      else if(b.time>e.n39[0].rift){for(const m of e.n39)if(!m.dead)killEnemy(m,true);e.n39=null;e.tFail.n39=(e.tFail.n39||0)+1;}}},
  pa(){const c=tCluster();tZone({x:c.x,y:c.y,r:150,warn:0,life:4,col:'#b070ff',pslow:1,ppoi:tPD()*.7,kind:'prift'});}};
TN.n40={en(e,X){const b=battle;if(tQ(e,'n40',16)){const id=b.time;e.n40={id,hit:0};for(let i=0;i<12;i++)setTimeout(()=>{if(battle!==b||e.dead)return;const g=rand(0,6.28),r=rand(0,170);tZone({x:player.x+Math.cos(g)*r+player.vx*.3,y:player.y+Math.sin(g)*r+player.vy*.3,r:70,warn:1.1,col:tTier('n40'),dmg:X.D*.85,own:e,kind:'met',bid:id});},i*210);
      setTimeout(()=>{if(battle!==b||e.dead||!e.n40||e.n40.id!==id)return;if(!e.n40.hit){e.n40ok=(e.n40ok||0)+1;if(e.n40ok>=Math.ceil(1.3*tMul(e,'n40'))){tBreak(e,'n40','陨石……砸我？');for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!e.dead){e.hp-=e.maxHp*.03;b.flashes.push({x:e.x,y:e.y,r:90,col:'#b070ff',life:.2,max:.2});}},i*200);}else msg('一颗都没吃！',1.2);}else e.tFail.n40=(e.tFail.n40||0)+1;e.n40=null;},4200);note('星陨雨！一颗都别吃','#b070ff');}},
  pa(){const b=battle;for(let i=0;i<12;i++)setTimeout(()=>{if(battle!==b)return;const t=tnNear(10)[i%10]||tCluster();tZone({x:t.x+rand(-30,30),y:t.y+rand(-30,30),r:75,warn:.5,col:'#b070ff',pdmg:tPD()*1.6,kind:'pmet'});},i*160);}};
TN.n41={en(e){const b=battle;if(!e.n41&&tQ(e,'n41',18)){e.n41={t:0,h:0};note('绝对防御！护壁期间连打它','#b070ff');}
    if(e.n41){e.n41.t+=1/60;if(e.n41.h>=Math.ceil(10*tMul(e,'n41'))){e.n41=null;tBreak(e,'n41','护壁……碎了？');tStun(e,3);}else if(e.n41.t>5){e.n41=null;e.tFail.n41=(e.tFail.n41||0)+1;}}},
  pu(dt,T){if(T('pn41',20))battle.pN41=battle.time+3;}};
TN.n42={en(e,X){const b=battle;if(!e.n42&&tQ(e,'n42',15)){const t=tCtl(4);if(t>0){e.n42={t,d:0,pd:0};note('灵魂锁链！冲刺 3 次挣断','#b070ff');}}
    if(e.n42){const c=e.n42;c.t-=1/60;const dash=X.p.dashT>0;if(dash&&!c.pd)c.d++;c.pd=dash;
      if(X.dPl>300){X.p.x+=(e.x-X.p.x)/X.dPl*320/60;X.p.y+=(e.y-X.p.y)/X.dPl*320/60;if((c.hk=(c.hk||0)-1/60)<=0){c.hk=1;hurtRaw(Math.max(1,Math.round(S.maxHp*.03)));}}
      if(c.d>=Math.ceil(2*tMul(e,'n42'))){e.n42=null;tBreak(e,'n42','锁链……断了？');e.hp-=e.maxHp*.06;tStun(e,2);}else if(c.t<=0){e.n42=null;e.tFail.n42=(e.tFail.n42||0)+1;}}},
  pa(){const b=battle,t=b.enemies.filter(o=>!o.dead&&o.big&&!(o.charmT>0))[0]||tnNear(1)[0];if(t){t._lockT=b.time+5;t.stunT=Math.max(t.stunT||0,1);note('锁住了！5 秒内它受到伤害 +40%','#b070ff');}}};
TN.n43={en(e,X){const b=battle;if(!e.n43&&tQ(e,'n43',13)){e.n43={t:0,h:0};note('万箭蓄力！打它打断','#b070ff');}
    if(e.n43){const c=e.n43;c.t+=1/60;if(c.h>=Math.ceil(4*tMul(e,'n43'))){e.n43=null;tStun(e,1.5);e.n43n=(e.n43n||0)+1;msg('打断了万箭！',1.2);if(e.n43n>=2)tBreak(e,'n43','箭匣……炸了？');}
      else if(c.t>=1.5){e.n43=null;e.tFail.n43=(e.tFail.n43||0)+1;const g=Math.atan2(X.p.y-e.y,X.p.x-e.x);for(let i=0;i<30;i++)tnShot(e,g+(i/29-.5)*1.8,240+(i%3)*30,X.D*.45,tTier('n43'),{r:6});shake(8);}}},
  pa(){tnCone(460,.65,2.4,'#b070ff');}};
TN.n44={init(e){const g=rand(0,6.28);e.n44c=tMini(e,'shell','m_lava',.12,2.2,{x:e.x+Math.cos(g)*380,y:e.y+Math.sin(g)*280,n44c:1,core:0,dmg:0});note('场上有一个不死核心，先打碎它','#b070ff');},
  en(e){if(e.n44c&&e.n44c.dead&&!e.tBroke.n44){e.n44c=null;tBreak(e,'n44','核心……碎了？');e.hp-=e.maxHp*.05;}}};
TN.n45={en(e,X){const b=battle;if(!e.n45&&tQ(e,'n45',15)){const t=tCtl(3);if(t>0){b.pConf=b.time+t;e.n45={t,h:0};note('混乱力场！方向颠倒了','#b070ff');}}
    if(e.n45){const c=e.n45;c.t-=1/60;if(c.h>=Math.ceil(6*tMul(e,'n45'))){e.n45=null;b.pConf=0;tBreak(e,'n45','力场……反噬了？');tStun(e,3);}else if(c.t<=0){e.n45=null;e.tFail.n45=(e.tFail.n45||0)+1;}}},
  pa(){for(const o of tnNear(16,420).filter(o=>!o.big).slice(0,8)){try{charm(o,6,1.2);}catch(_){}}}};
TN.n46={en(e){const b=battle;const s=Math.floor((1-e.hp/e.maxHp)/.2);if(s>(e.n46s||0)&&!e.tBroke.n46){e.n46s=s;const ms=[];for(let i=0;i<2;i++)ms.push(tMini(e,'spitter','m_slime',.04,1.4,{x:e.x+rand(-70,70),y:e.y+rand(-50,50),spd:60}));for(const m of ms){m.spd=70;m.shootT=rand(1,2);}e.n46b={t:b.time,ms};note('分裂增殖！10 秒内清掉小体','#b070ff');}
    if(e.n46b){if(e.n46b.ms.every(m=>m.dead)){e.n46b=null;e.n46ok=(e.n46ok||0)+1;if(e.n46ok>=Math.ceil(1.3*tMul(e,'n46'))){tBreak(e,'n46','……不分了？');e.hp-=e.maxHp*.06;}}else if(b.time-e.n46b.t>10){e.n46b=null;e.tFail.n46=(e.tFail.n46||0)+1;}}},
  pa(){battle.pBoom=battle.time+8;}};
TN.n47={en(e,X){const b=battle;if(!e.n47&&tQ(e,'n47',17)){e.n47={t:0};note('太阳耀斑！躲进它脚下的阴影','#b070ff');}
    if(e.n47){const c=e.n47;c.t+=1/60;if(c.t>=2.2){e.n47=null;b.flashes.push({x:X.p.x,y:X.p.y,r:1400,col:'#ffd060',life:.35,max:.35});shake(12);
      if(Math.hypot(X.p.x-e.x,(X.p.y-e.y)/.75)<150){e.n47ok=(e.n47ok||0)+1;if(e.n47ok>=Math.ceil(1.3*tMul(e,'n47'))){tBreak(e,'n47','耀斑……烧到我了？');e.hp-=e.maxHp*.08;}else msg('躲进阴影了！',1.2);}
      else{if(!(X.p.dashT>0))hurtRaw(Math.round(S.maxHp*.22));e.tFail.n47=(e.tFail.n47||0)+1;}}}},
  pa(){for(const o of battle.enemies.slice())if(!o.dead&&!(o.charmT>0)&&Math.hypot(o.x-player.x,o.y-player.y)<760)tnHit(o,1.8,'#ffd060');battle.flashes.push({x:player.x,y:player.y,r:1200,col:'#ffd060',life:.3,max:.3});shake(10);}};
TN.n48={en(e,X){const b=battle;if(!e.n48&&tQ(e,'n48',12)){e.n48={t:0,h:0,sw:0};}
    if(e.n48){const c=e.n48;c.t+=1/60;if(!c.sw&&c.t>=.8){c.sw=1;if(tCtl(1)>0){const x=X.p.x,y=X.p.y;puff(x,y,18,'#b070ff',220,3,.5);puff(e.x,e.y,18,'#b070ff',220,3,.5);X.p.x=e.x;X.p.y=e.y;e.x=x;e.y=y;X.p.inv=Math.max(X.p.inv||0,.3);msg('维度折叠！',1);}else{e.n48=null;return;}c.t2=0;}
      if(c.sw){c.t2+=1/60;if(c.h>=Math.ceil(5.4*tMul(e,'n48'))){e.n48=null;e.n48n=(e.n48n||0)+1;msg('打中了！',1);if(e.n48n>=2){tBreak(e,'n48','维度……卡住了？');tStun(e,3);}}else if(c.t2>2){e.n48=null;e.tFail.n48=(e.tFail.n48||0)+.5;}}}},
  pa(){const b=battle,p=player,t=b.enemies.filter(o=>!o.dead&&o.big&&!(o.charmT>0))[0];if(t){const x=p.x,y=p.y;p.x=t.x;p.y=t.y;t.x=x;t.y=y;p.inv=Math.max(p.inv||0,.4);for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!t.dead)tnHit(t,1.6,'#b070ff');},i*140);}else{const c=tCluster();p.x=c.x;p.y=c.y;tAoE(c.x,c.y,140,tPD()*1.8,'#b070ff',true);}}};
TN.n49={pm(m){const p=player;let n=0;for(const o of battle.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<250)n++;return m*(1+Math.min(.25,.01*n));}};
TN.n50={init(e){e.n50=battle.time+60;e.n50h=e.hp;},en(e,X){const b=battle;if(e.tBroke.n50)return;if(e.n50h-e.hp>=e.maxHp*.2*tMul(e,'n50')){tBreak(e,'n50','倒计时……停了？');return;}
    if(b.time>=e.n50){e.n50=b.time+60;e.n50h=e.hp;e.tFail.n50=(e.tFail.n50||0)+1;b.flashes.push({x:X.p.x,y:X.p.y,r:1400,col:'#ff3a3a',life:.4,max:.4});shake(16);hurtRaw(Math.min(Math.round(S.maxHp*.45),Math.max(0,run.hp-1)));msg('末日倒计时 · 引爆！',2,true);}
    else if(e.n50-b.time<10&&!e.n50w){e.n50w=1;note('末日倒计时还剩 10 秒！','#ff3a3a');}if(e.n50-b.time>=10)e.n50w=0;},
  pu(dt,T){if(T('pn50',50,50)){const p=player;tAoE(p.x,p.y,380,tPD()*4,'#b070ff',true);shake(10);}}};

// ---------- 挂进 v38 的框架 ----------
{const _ta=tApply;tApply=function(e,ks){_ta(e,ks);for(const k of ks){const N=TN[k];if(N&&N.init)try{N.init(e);}catch(err){console.error(err);}}};}
{const _te=tEnemyUpd;tEnemyUpd=function(e,dt){_te(e,dt);const b=battle,p=player;const X={b,p,D:(e.adm||e.dmg||16)*1.25,dPl:Math.hypot(p.x-e.x,p.y-e.y)};
  for(const k of e.tal){const N=TN[k];if(N&&N.en&&tHas(e,k))N.en(e,X);}};}
// 敌人受伤倍率
{const _dm=tDmgMul;tDmgMul=function(e){let m=_dm(e);if(m===0)return 0;const b=battle,p=player;
  if(e._n33inv>b.time)return 0;
  if(tHas(e,'n1'))m*=1-.03*Math.min(10,Math.floor((1-e.hp/e.maxHp)*10));
  if(tHas(e,'n5'))m*=1-.03*Math.min(10,tnSmalls(e.x,e.y,260).length);
  if(e.n41)m*=.1;
  if(tHas(e,'n49')){let n=0;for(const o of b.enemies)if(!o.dead&&!o.big)n++;m*=1-Math.min(.4,.01*n);}
  if(e._lockT>b.time)m*=1.4;
  if(tHas(e,'n37')&&e.n37&&!e.n37.dead)m*=.6;
  if(b.tOn&&run.teq==='n36'&&Math.hypot(p.x-e.x,p.y-e.y)<260)m*=1.12;
  return m;};}
{const _ah=tAfterHit;tAfterHit=function(e,lost){_ah(e,lost);if(lost<=0)return;const b=battle;e._n3=b.time;
  if(e.n41)e.n41.h++;if(b.tOn&&run.teq==='n8')healAmt(Math.min(lost*.01,S.maxHp*.004));if(e.n43)e.n43.h++;if(e.n45&&b.pConf>b.time)e.n45.h++;if(e.n48&&e.n48.sw)e.n48.h++;};}
// 击杀：不屈、不死核心、寄生（玩家）、小怪爆炸、群体意识
{const _k=killEnemy;killEnemy=function(e,noDrop){const b=battle;try{if(b&&e&&!e.dead&&!noDrop&&e.tal&&e.hp<=0){
      if(tHas(e,'n44')&&e.n44c&&!e.n44c.dead&&!e.n44u){e.n44u=1;e.hp=e.maxHp*.3;e._n33inv=b.time+1.5;stampFx('不死核心');msg('它又站起来了！先打碎核心',2,true);return;}
      if(tHas(e,'n33')&&!e.n33u){e.n33u=1;e.hp=e.maxHp*.2;e._n33inv=b.time+2;msg((e.title||'强敌')+' · 不屈！',2,true);puff(e.x,e.y,30,'#4aa0ff',260,4,.6);return;}}}catch(err){console.error(err);}
  const was=e&&e.dead;const r=_k.apply(this,arguments);try{if(!b||!e||was||noDrop||e.big)return r;
    if(b.tOn&&run.teq==='n7')healAmt(S.maxHp*.003);
    if(b.pBoom>b.time)(b.boomQ=b.boomQ||[]).push({x:e.x,y:e.y});
    b.kq=(b.kq||[]).filter(t=>b.time-t<3);b.kq.push(b.time);
    for(const o of b.enemies)if(!o.dead&&tHas(o,'n49')&&b.kq.length>=Math.ceil(10*tMul(o,'n49')))tBreak(o,'n49','……群体意识断了？');}catch(err){console.error(err);}return r;};}
// 敌人打你：腐蚀、绝对防御（玩家）、不屈/不死核心（玩家）
{const _h=hurt;hurt=function(d){const b=battle,p=player;try{if(b&&p&&run&&!b.won){
    if(b.enemies.some(e=>!e.dead&&tHas(e,'n36')&&Math.hypot(e.x-p.x,e.y-p.y)<300))d*=1.15;
    if(b.tOn){const q=run.teq;
      if(q==='n41'&&b.pN41>b.time)d*=.4;
      if(q==='n1')d*=1-.15*(1-run.hp/S.maxHp);
      if(q==='n5'){let n=0;for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<200)n++;d*=1-.015*Math.min(10,n);}
      if(q==='n33'&&!b.n33u&&d>=run.hp&&p.inv<=0){b.n33u=1;d=Math.max(0,run.hp-1);p.inv=1.5;stampFx('不屈');}
      if(q==='n44'&&!b.n44u&&d>=run.hp&&p.inv<=0){b.n44u=1;d=0;healAmt(S.maxHp*.3);p.inv=1.5;stampFx('不死核心');}}}}catch(_){}
  return _h.call(this,d);};}
// 玩家：持续型数值、伤害、出招速度
{const _c=computeStats;computeStats=function(){const r=_c.apply(this,arguments);const b=battle;if(!b||!run||!S)return r;
  if(b.tOn){const N=TN[run.teq];if(N&&N.ps)N.ps();}
  if(b.pSpdT>b.time)S.speed*=1.2;return r;};}
{const _d=dmgMulV12;dmgMulV12=function(){let m=_d.apply(this,arguments);const b=battle;if(b&&b.tOn&&run){const N=TN[run.teq];if(N&&N.pm)m=N.pm(m);}return m;};}
{const _us=updateSkills;updateSkills=function(dt){const b=battle,p=player;let k=1;
  if(b&&b.tOn&&run.teq==='n30'&&run.hp<S.maxHp*.5)k*=1.25;
  if(b&&(b.tz||[]).some(z=>z.kind==='time'&&z.land&&tnInZ(z)))k*=.7;
  if(b&&b.pStop>b.time)k=0;
  return _us(dt*k);};}
{const _po=tPersistOn;tPersistOn=function(q){_po(q);const N=TN[q];if(N&&N.on)N.on();};}
{const _pu=tPlayerUpd;tPlayerUpd=function(dt){_pu(dt);const b=battle;if(!b.tOn)return;const N=TN[run.teq];if(!N||!N.pu)return;b.tpT=b.tpT||{};
  const T=(k,cd,first)=>{b.tpT[k]=(b.tpT[k]??(first??0))-dt;if(b.tpT[k]<=0){b.tpT[k]=cd;return true;}return false;};N.pu(dt,T);};}
{const _ac=tActive;tActive=function(q){const N=TN[q];if(N&&N.pa)return N.pa();return _ac(q);};}

// ---------- 每帧：裂隙出怪、虹吸、重力井、闪光、混乱、双生、小怪爆炸 ----------
{const _ua=tUpdAll;tUpdAll=function(dt){_ua(dt);const b=battle,p=player;if(!b||b.won||b.paused)return;
  for(const e of b.enemies){if(e.dead)continue;if(e.rift&&(e._rs=(e._rs||0)-dt)<=0){e._rs=1.5;const m=spawnEnemy('swarm',e.x+rand(-20,20),e.y+rand(-20,20));if(m)m.born=b.time;}}
  for(const z of b.tz||[]){if(!z.land)continue;const inZ=tnInZ(z)&&!(p.dashT>0);
    if(z.kind==='siphon'&&!z._sd){z._sd=1;if(inZ&&z.own&&!z.own.dead){z.own.hp=Math.min(z.own.maxHp,z.own.hp+z.own.maxHp*.03);puff(z.own.x,z.own.y,14,'#5ad070',160,3,.5);}}
    if(z.kind==='flash'&&!z._sd){z._sd=1;if(inZ){const t=tCtl(2);if(t>0)p._slowT=t;}}
    if(z.kind==='met'&&!z._sd){z._sd=1;if(inZ&&z.own&&z.own.n40&&z.own.n40.id===z.bid)z.own.n40.hit=1;}
    if(z.kind==='well'&&inZ&&!(b.tOn&&['mian','b13'].includes(run.teq))){const d=Math.hypot(z.x-p.x,z.y-p.y);if(d>8){p.x+=(z.x-p.x)/d*70*dt;p.y+=(z.y-p.y)/d*70*dt;}}
    if((z.kind==='pwell'||z.kind==='prift'))for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-z.x,o.y-z.y)<z.r*1.6){o.x=lerp(o.x,z.x,dt*2);o.y=lerp(o.y,z.y,dt*2);}}
  if(p._slowT>0){p._slowT-=dt;if(!(p.dashT>0)){p.x-=(p.vx||0)*dt*.4;p.y-=(p.vy||0)*dt*.4;}}
  if(b.pConf>b.time&&!(p.dashT>0)){p.x-=2*(p.vx||0)*dt;p.y-=2*(p.vy||0)*dt;}
  if(b.pTwin>b.time&&(b._tw=(b._tw||0)-dt)<=0){b._tw=.6;const t=tnNear(1,420)[0];if(t)tAoE(t.x,t.y,65,tPD()*1.1,'#4aa0ff');}
  if(b.echoQ&&b.echoQ.length){const due=b.echoQ.filter(q=>b.time>=q.t);if(due.length){b.echoQ=b.echoQ.filter(q=>b.time<q.t);for(const q of due){const o={...q};delete o.t;b.ebul.push(o);}}}
  if(b.cage){const c=b.cage;c.t+=dt;if(c.t>=c.warn+c.dur)b.cage=null;else if(c.t>=c.warn&&!(p.dashT>0)){const d=Math.hypot(p.x-c.x,p.y-c.y);if(d>c.r-14){p.x=c.x+(p.x-c.x)/d*(c.r-14);p.y=c.y+(p.y-c.y)/d*(c.r-14);}}}
  if(b.pcage){const c=b.pcage;c.t+=dt;if(c.t>=c.dur)b.pcage=null;else{for(const o of b.enemies){if(o.dead||o.big)continue;const d=Math.hypot(o.x-c.x,o.y-c.y);if(d<c.r+160&&d>c.r-10){o.x=c.x+(o.x-c.x)/d*(c.r-10);o.y=c.y+(o.y-c.y)/d*(c.r-10);}}
    if((c.k=(c.k||0)-dt)<=0){c.k=.5;const ins=b.enemies.filter(o=>!o.dead&&Math.hypot(o.x-c.x,o.y-c.y)<c.r);for(const o of ins)tnHit(o,.25+.02*Math.min(20,ins.length),'#5ad070');}}}
  if(b.boomQ&&b.boomQ.length){const q=b.boomQ.splice(0,6);for(const o of q)tAoE(o.x,o.y,80,tPD()*.8,'#ff9a3c');}};}

// ---------- 画面 ----------
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;const t=b.time,p=player;
  for(const e of b.enemies){if(e.dead)continue;
    if(e.rift){ctx.save();ctx.globalAlpha=.55+Math.sin(t*10)*.2;ctx.strokeStyle='#b070ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(e.x,e.y,22,48,0,0,7);ctx.stroke();ctx.restore();}
    if(e.n44c&&!e.n44c.dead){const c=e.n44c;ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle='#b070ff';ctx.setLineDash([8,10]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(c.x,c.y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=.7+Math.sin(t*6)*.2;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(c.x,c.y,40,30,0,0,7);ctx.stroke();ctx.restore();}
    if(!e.tal)continue;
    if(e.n12)for(const r of e.n12){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(t*18);ctx.fillStyle='#b8ffc8';ctx.fillRect(-16,-3,32,6);ctx.fillRect(-3,-16,6,32);ctx.restore();}
    if(e.n41){ctx.save();ctx.globalAlpha=.4+Math.sin(t*12)*.15;ctx.strokeStyle='#d0b0ff';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(e.x,e.y-e.r,e.r*2.2+10,e.r*2+10,0,0,7);ctx.stroke();ctx.restore();}
    if(e.n42){ctx.save();ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.setLineDash([12,6]);ctx.lineDashOffset=-t*60;ctx.beginPath();ctx.moveTo(e.x,e.y-e.r);ctx.lineTo(p.x,p.y-20);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(e.x,e.y,300,225,0,0,7);ctx.stroke();ctx.restore();}
    if(e.n43){ctx.save();ctx.globalAlpha=.25+e.n43.t/1.5*.4;ctx.fillStyle='#b070ff';const g=Math.atan2(p.y-e.y,p.x-e.x);ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,520,g-.9,g+.9);ctx.closePath();ctx.fill();ctx.restore();}
    if(e.n47){const k=e.n47.t/2.2;ctx.save();ctx.globalAlpha=.10+k*.25;ctx.fillStyle='#ffb020';ctx.fillRect(p.x-2000,p.y-2000,4000,4000);ctx.globalAlpha=.75;ctx.fillStyle='#120a20';ctx.beginPath();ctx.ellipse(e.x,e.y,150,112,0,0,7);ctx.fill();ctx.strokeStyle='#ffd060';ctx.lineWidth=3;ctx.stroke();ctx.restore();}
    if(e.n48&&!e.n48.sw){ctx.save();ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.globalAlpha=.8;for(const q of [e,p]){ctx.beginPath();ctx.ellipse(q.x,q.y,50*(1-e.n48.t/.8)+20,(50*(1-e.n48.t/.8)+20)*.75,0,0,7);ctx.stroke();}ctx.restore();}
    if(e.n30>t){ctx.save();ctx.globalAlpha=.25+Math.sin(t*20)*.1;ctx.fillStyle='#ff3030';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*2,e.r*1.5,0,0,7);ctx.fill();ctx.restore();}
    if(tHas(e,'n50')&&e.n50-t<15){ctx.save();ctx.font=`32px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ff3a3a';ctx.strokeStyle='#000';ctx.lineWidth=4;const s=Math.ceil(e.n50-t)+'';ctx.strokeText(s,e.x,e.y-e.r*2.6-30);ctx.fillText(s,e.x,e.y-e.r*2.6-30);ctx.restore();}}
  for(const c of [b.cage,b.pcage]){if(!c)continue;ctx.save();const on=c===b.pcage||c.t>=c.warn;ctx.globalAlpha=on?.8:.35+.3*Math.sin(t*20);ctx.strokeStyle='#5ad070';ctx.lineWidth=on?6:3;ctx.setLineDash(on?[]:[10,8]);ctx.beginPath();ctx.ellipse(c.x,c.y,c.r,c.r,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
  if(b.pConf>t){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y-60,14,0,5);ctx.stroke();ctx.restore();}
  if(b.tOn&&run.teq==='n41'&&b.pN41>t){ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle='#d0b0ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(p.x,p.y-20,40,50,0,0,7);ctx.stroke();ctx.restore();}};}

// ---------- 方框：放不下就换行 ----------
tBoxes=function(e,cx,y,F,Z){const ks=e.tal||[];if(!ks.length)return;const fs=Math.round(F*(ks.length>6?.8:.9));SC.font=`${fs}px ${FP}`;const pad=7*Z,h=fs*1.5,gap=6*Z,maxW=Math.min(W-40*Z,1180*Z);
  const ws=ks.map(k=>SC.measureText(TAL[k].t+' '+TAL[k].n).width+pad*2);const rows=[[]];let cw=0;
  ks.forEach((k,i)=>{if(cw+ws[i]>maxW&&rows[rows.length-1].length){rows.push([]);cw=0;}rows[rows.length-1].push(i);cw+=ws[i]+gap;});
  const t=battle.time;rows.forEach((row,ri)=>{const yy=y-(rows.length-1-ri)*(h+gap);const tot=row.reduce((a,i)=>a+ws[i],0)+gap*(row.length-1);let x=cx-tot/2;
    for(const i of row){const k=ks[i],T=TAL[k],[c1,c2]=TCOL[T.t],brk=e.tBroke&&e.tBroke[k],w=ws[i];
      SC.fillStyle=brk?'rgba(30,30,34,.85)':c2;SC.fillRect(x,yy,w,h);SC.strokeStyle=brk?'#55555c':c1;SC.lineWidth=2;SC.strokeRect(x+1,yy+1,w-2,h-2);
      if(!brk&&(T.t==='S'||T.t==='SS'||T.t==='SSS')){SC.save();SC.globalAlpha=.25+Math.sin(t*4+i)*.15;SC.shadowColor=c1;SC.shadowBlur=12;SC.strokeRect(x+1,yy+1,w-2,h-2);SC.restore();}
      txt(T.t+' '+T.n,x+w/2,yy+h*.72,fs,brk?'#6a6a72':c1,'center');
      if(brk){SC.strokeStyle='#8a8a90';SC.lineWidth=1.5;SC.beginPath();SC.moveTo(x+w*.2,yy);SC.lineTo(x+w*.45,yy+h*.55);SC.lineTo(x+w*.35,yy+h);SC.moveTo(x+w*.45,yy+h*.55);SC.lineTo(x+w*.8,yy+h*.3);SC.stroke();}
      T_BOX.push({x,y:yy,w,h,k,e});x+=w+gap;}});};
