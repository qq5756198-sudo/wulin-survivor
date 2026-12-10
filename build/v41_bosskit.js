// ================= v41：一二幕首领招式：两套攻击 · 两个技能 · 绝招（第二幕两个绝技） =================
function bkId(e){return e.bx||(e.boss2?'gesa':'jianhun');}
function bkSay(e,L){council(e.title||e.name,pick(L));}
function bkRing(e,n,v,d,col,o,ex){for(let i=0;i<n;i++){const g=(i+(o||0))/n*6.283;tnShot(e,g,v,d,col,ex);}}
function bkAim(e){return Math.atan2(player.y-e.y,player.x-e.x);}
function bkLaser(x,y,ang,warn,d,w,len){battle.lasers.push({x,y,ang,t:0,warn,fire:.3,len:len||1100,w:w||28,dmg:d,hit:false});}
const BK={
 jianhun:{c:'#c080ff',
  atk:[{n:'舰炮点射',f(e,D){const b=battle;for(let k=0;k<2;k++)setTimeout(()=>{if(battle!==b||e.dead)return;const g=bkAim(e);for(const o of [-.08,0,.08])tnShot(e,g+o,380,D*.5,'#c080ff');},k*380);}},
       {n:'侧舷齐射',f(e,D){const g=bkAim(e);for(const s of [-1,1])for(let i=0;i<7;i++){const gg=g+s*(.5+i*.12);tnShot(e,gg,200+i*12,D*.45,'#e0a0ff');}}}],
  sk:[{n:'拦截网',cd:12,L:['网已经撒好了。三阶的鱼，往哪游？','封锁航道。'],f(e,D){const p=player;for(const o of [-120,120]){bkLaser(p.x-560,p.y+o,0,1.1,D*1.1);bkLaser(p.x+o,p.y-560,Math.PI/2,1.1,D*1.1);}}},
      {n:'舰载虫舱',cd:16,L:['投放虫舱。','（舰魂的腹舱一齐打开）'],f(e,D){const b=battle,p=player;for(let i=0;i<3;i++){const g=rand(0,6.28),r=rand(80,220),x=p.x+Math.cos(g)*r,y=p.y+Math.sin(g)*r;
        tZone({x,y,r:70,warn:1.2,col:'#c080ff',dmg:D*.8,own:e,kind:'nade'});setTimeout(()=>{if(battle!==b||b.won)return;for(let k=0;k<4;k++){const m=spawnEnemy('swarm',x+rand(-30,30),y+rand(-30,30));if(m)m.born=b.time;}},1300);}}}]},
 queen:{c:'#c0ff40',
  atk:[{n:'酸液喷吐',f(e,D){const g=bkAim(e);for(let i=-2;i<=2;i++)tnShot(e,g+i*.22,150,D*.5,'#c0ff40',{r:10,life:3});const p=player;battle.hz.push({k:'pool',x:p.x+rand(-60,60),y:p.y+rand(-40,40),r:44,t:0,grow:.8,life:4,dmg:D*.35,col:'#a0ff30'});}},
       {n:'虫刺雨',f(e,D){const p=player;for(let i=0;i<7;i++){const g=rand(0,6.28),r=i?rand(40,170):0;tZone({x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:44,warn:.8+i*.08,col:'#c0ff40',dmg:D*.75,own:e,kind:'spike'});}}}],
  sk:[{n:'女皇之吻',cd:11,L:['过来，让我尝尝你。','别跑，孩子。'],f(e,D){const g=bkAim(e);bkLaser(e.x,e.y,g,.8,D*1.2,60,560);const b=battle;setTimeout(()=>{if(battle!==b||e.dead)return;for(let i=0;i<8;i++){const x=e.x+Math.cos(g)*i*70,y=e.y+Math.sin(g)*i*70;b.hz.push({k:'pool',x,y,r:34,t:0,grow:.5,life:5,dmg:D*.35,col:'#a0ff30'});}e.x+=Math.cos(g)*520;e.y+=Math.sin(g)*520;shake(10);},900);}},
      {n:'卵囊孵化',cd:18,L:['我的孩子，多得你杀不完。','再生一窝。'],f(e){const b=battle,ss=b.enemies.filter(o=>!o.dead&&o.sac===e);if(!ss.length){bxSacs(e,1);return;}for(const o of ss)for(let k=0;k<2;k++){const m=spawnEnemy('burster',o.x+rand(-30,30),o.y+rand(-30,30));if(m)m.born=b.time;}}}]},
 capt:{c:'#80c0ff',
  atk:[{n:'脉冲步枪',f(e,D){const b=battle;for(let k=0;k<3;k++)setTimeout(()=>{if(battle!==b||e.dead)return;const g=bkAim(e);for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!e.dead)tnShot(e,g,460,D*.4,'#80c0ff',{r:6});},i*60);},k*300);}},
       {n:'扫射',f(e,D){const b=battle,g0=bkAim(e)-.8,s=Math.random()<.5?1:-1;for(let i=0;i<16;i++)setTimeout(()=>{if(battle===b&&!e.dead)tnShot(e,g0+(s>0?i:15-i)*.1,300,D*.45,'#a0d8ff',{r:6});},i*50);}}],
  sk:[{n:'震荡榴弹',cd:11,L:['榴弹出膛。','三阶的，趴下。'],f(e,D){const p=player;for(let i=0;i<3;i++){const g=rand(0,6.28),r=i?rand(80,160):0;tZone({x:p.x+Math.cos(g)*r+p.vx*.3,y:p.y+Math.sin(g)*r+p.vy*.3,r:92,warn:1.2,col:'#80c0ff',dmg:D*1,own:e,kind:'nade'});}}},
      {n:'无人机重组',cd:16,L:['无人机，重组编队。','护盾上线。'],f(e){e.drones=(e.drones||[]).filter(m=>!m.dead);if(e.drones.length<3){const k=3-e.drones.length,old=e.drones;bxDrones(e,k);e.drones=old.concat(e.drones);}for(const m of e.drones)m.shootT=.2;}}]},
 gesa:{c:'#ff6a3a',
  atk:[{n:'赤鳞拳风',f(e,D){const g=bkAim(e);for(let i=-4;i<=4;i++)tnShot(e,g+i*.13,210,D*.45,'#ff6a3a',{r:11,life:3});}},
       {n:'冠军连击',f(e,D){const g=bkAim(e);for(let i=1;i<=4;i++)tZone({x:e.x+Math.cos(g)*i*95,y:e.y+Math.sin(g)*i*95,r:66,warn:.55+i*.12,col:'#ff6a3a',dmg:D*.9,own:e,kind:'nade'});}}],
  sk:[{n:'冠军威压',cd:12,L:['跪下。','冠军面前，没有站着的人。'],f(e,D){const t=tCtl(1.2);if(t>0){player._slowT=Math.max(player._slowT||0,t*1.5);msg('冠军威压！',1.2,true);}bkRing(e,18,170,D*.45,'#ff9a6a',rand(0,1));}},
      {n:'赤鳞突袭',cd:14,L:['你身后。','看不清？那就对了。'],f(e,D){const p=player,b=battle,g=Math.atan2(p.vy||0,(p.vx||1))+Math.PI,x=p.x+Math.cos(g)*110,y=p.y+Math.sin(g)*80;tZone({x,y,r:120,warn:.8,col:'#ff6a3a',dmg:D*1.2,own:e,kind:'nade'});setTimeout(()=>{if(battle===b&&!e.dead){puff(e.x,e.y,16,'#ff6a3a',200,3,.4);e.x=x;e.y=y;shake(10);}},800);}}],
  ult2:{n:'赤鳞王座',L:['这是冠军的王座。你，只配跪在下面。','赤鳞族的荣耀，烧穿你的骨头！'],f(e,D){const b=battle;e.busy=3.6;for(let w=0;w<4;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const o=w*.2;for(let k=0;k<8;k++)bkLaser(e.x,e.y,o+k*Math.PI/4,.9,D*1.1,30,1000);bkRing(e,16,150,D*.4,'#ff9a6a',w*.5);},w*900);}}},
 flame:{c:'#ff7a20',
  atk:[{n:'日珥',f(e,D){const b=battle,o=rand(0,6.28);for(let i=0;i<20;i++)setTimeout(()=>{if(battle===b&&!e.dead){const g=o+i*.55;tnShot(e,g,200,D*.4,'#ffa040');tnShot(e,g+Math.PI,200,D*.4,'#ffa040');}},i*45);}},
       {n:'太阳风',f(e,D){battle.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:0,v:300,R:440,dmg:D*.8,col:'#ff7a20'});bkRing(e,12,180,D*.4,'#ffc060',rand(0,1));}}],
  sk:[{n:'焰之牢笼',cd:12,L:['火是最好的笼子。','动一下，就烧一下。'],f(e,D){const p=player;for(let i=0;i<10;i++){const g=i/10*6.283;tZone({x:p.x+Math.cos(g)*230,y:p.y+Math.sin(g)*175,r:60,warn:1,life:5,col:'#ff5a10',dmg:D*.4,tick:.5,own:e,kind:'lava'});}}},
      {n:'陨日冲锋',cd:15,L:['三连击。你接得住几下？','星焰族，从不走第二条路。'],f(e,D){const b=battle;e.busy=2.4;for(let k=0;k<3;k++)setTimeout(()=>{if(battle!==b||e.dead)return;const g=bkAim(e);bkLaser(e.x,e.y,g,.6,D*1.1,54,520);setTimeout(()=>{if(battle!==b||e.dead)return;for(let i=0;i<6;i++)tZone({x:e.x+Math.cos(g)*i*80,y:e.y+Math.sin(g)*i*80,r:40,warn:0,life:3,col:'#ff5a10',dmg:D*.3,tick:.5,own:e,kind:'lava'});e.x+=Math.cos(g)*480;e.y+=Math.sin(g)*480;shake(8);},650);},k*800);}}],
  ult2:{n:'双子太阳',L:['一个太阳不够，那就两个。','在两颗太阳之间，你连影子都没有。'],f(e,D){const b=battle;e.busy=1;b.bkSuns={t:0,dur:6,a:rand(0,6.28),D,e};note('双子太阳！它们会绕着你转','#ff9a3c');}}},
 zero:{c:'#60e0ff',
  atk:[{n:'预判射击',f(e,D){const p=player,b=battle;for(let k=0;k<4;k++)setTimeout(()=>{if(battle!==b||e.dead)return;const tx=p.x+(p.vx||0)*.55,ty=p.y+(p.vy||0)*.55;tnShot(e,Math.atan2(ty-e.y,tx-e.x),340,D*.45,'#60e0ff',{r:6});},k*120);}},
       {n:'方阵收束',f(e,D){const p=player,b=battle;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])for(let i=-2;i<=2;i++){const x=p.x+dx*420+dy*i*60,y=p.y+dy*320+dx*i*60;b.ebul.push({x,y,vx:-dx*150,vy:-dy*150,r:7,dmg:D*.45,life:4,cb:'#60e0ff'});}}}],
  sk:[{n:'镜像分析',cd:15,L:['生成对照组。','你的对手，现在有三个。'],f(e){for(let i=0;i<2;i++){const m=tnClone(e,.12,'零式 · 镜像');if(m){m.tal=[];m._bkLife=battle.time+12;}}}},
      {n:'数据锁定',cd:12,L:['坐标锁定。','你此刻的位置，已存档。'],f(e,D){const b=battle,x=player.x,y=player.y;b.flashes.push({x,y,r:60,col:'#60e0ff',life:.3,max:.3});for(let i=0;i<5;i++){const g=i/5*6.283+rand(0,.6);bkLaser(x-Math.cos(g)*560,y-Math.sin(g)*560,g,1.5,D*1.0,26,1120);}}}],
  ult2:{n:'格式化',L:['格式化开始。保留区域：三处。','除了我允许的地方，一切归零。'],f(e,D){const b=battle,p=player;e.busy=3.4;const safe=[];for(let i=0;i<3;i++){const a=rand(0,6.28),r=rand(150,280);safe.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r*.75});}
    b.bkFmt={t:0,dur:3.2,safe,r:72,D:Math.round(S.maxHp*.4),e};note('格式化！躲进三个蓝色保留区','#60e0ff');}}}};

// ---------- 每帧：攻击、技能 ----------
function bkUpd(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;const e=b.boss;
  // 镜像过期
  for(const o of b.enemies)if(!o.dead&&o._bkLife&&b.time>o._bkLife)killEnemy(o,true);
  bkSuns(dt);bkFmt(dt);
  if(!e||e.dead||e.kneel||!(e.title||e.name))return;const K=BK[bkId(e)];if(!K)return;
  if(!e._bk){e._bk={atk:2,sk:[7,13],ph:0,ai:0};if(A2())e.ultAt=[.66,.33];
    setTimeout(()=>{if(battle===b&&!e.dead)note(`首领招式 · 攻击「${K.atk[0].n}」「${K.atk[1].n}」 · 技能「${K.sk[0].n}」「${K.sk[1].n}」 · ${A2()?'两个绝技':'一个绝招'}`,K.c);},3200);}
  const S0=e._bk,D=(e.adm||e.dmg||20)*(A2()?1.15:1);if(e.busy>0||e.stun>0||e.stunT>0)return;
  if(!S0.ph&&e.hp<e.maxHp*.5){S0.ph=1;msg(`${e.title||e.name} · 换套路：${K.atk[1].n}`,2,true);bkSay(e,['热身结束了。','现在，认真一点。','你逼我换招了，三阶。']);
    if(e.cfg&&e.cfg.ab&&e.cfg.ab.length>2&&!e._abAll){e._abAll=e.cfg.ab;e.cfg={...e.cfg,ab:e._abAll.slice(2)};}}
  if(!S0.ph&&e.cfg&&e.cfg.ab&&e.cfg.ab.length>2&&!e._abAll){e._abAll=e.cfg.ab;e.cfg={...e.cfg,ab:e._abAll.slice(0,2)};}
  S0.atk-=dt;if(S0.atk<=0){S0.atk=A2()?2.6:3.2;S0.ai++;const a=S0.ph?(S0.ai%3===0?K.atk[0]:K.atk[1]):K.atk[0];try{a.f(e,D);}catch(err){console.error(err);}}
  for(let i=0;i<2;i++){S0.sk[i]-=dt;if(S0.sk[i]<=0&&b.time-(b.tqLast||-99)>3){const s=K.sk[i];S0.sk[i]=s.cd*(S0.ph?.85:1);b.tqLast=b.time;
    note(`技能 · ${s.n}`,K.c);bkSay(e,s.L);try{s.f(e,D);}catch(err){console.error(err);}break;}}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{bkUpd(dt);}catch(err){console.error(err);}};}
// 绝技：第二幕第二次放的是第二个绝技
{const _u=bxUlt;bxUlt=function(e){const K=BK[bkId(e)];e._ultN=(e._ultN||0)+1;if(A2()&&K&&K.ult2&&e._ultN%2===0){const b=battle;stampFx(K.ult2.n);shake(20);sfx('boom');msg(`绝技 · ${K.ult2.n}！`,2.6,true);bkSay(e,K.ult2.L);
    setTimeout(()=>{if(battle===b)council('历飞雨',pick(['第二招？比第一招还吵。','留着压箱底的，就这？','好，这一招我记下了。']));},2600);
    try{K.ult2.f(e,(e.adm||30)*1.1);}catch(err){console.error(err);}dm(['【全场】第二个绝技！！','【五阶】这下真结束了','【赌坊】追加下注','【禾星】大哥！！'],3);return;}
  return _u(e);};}
// 双子太阳
function bkSuns(dt){const b=battle,p=player,s=b.bkSuns;if(!s)return;s.t+=dt;s.a+=dt*1.1;if(s.t>s.dur||s.e.dead){b.bkSuns=null;return;}
  s.k=(s.k||0)-dt;if(s.k<=0){s.k=.55;for(const o of [0,Math.PI]){const x=p.x+Math.cos(s.a+o)*320,y=p.y+Math.sin(s.a+o)*240,g=Math.atan2(p.y-y,p.x-x);for(const d of [-.25,0,.25])b.ebul.push({x,y,vx:Math.cos(g+d)*190,vy:Math.sin(g+d)*190,r:9,dmg:s.D*.45,life:4,cb:'#ffb040'});}}}
// 格式化
function bkFmt(dt){const b=battle,p=player,N=b.bkFmt;if(!N)return;N.t+=dt;if(N.t>=N.dur&&!N.done){N.done=1;const inS=N.safe.some(s=>Math.hypot(p.x-s.x,(p.y-s.y)/.75)<N.r);
    b.flashes.push({x:p.x,y:p.y,r:1400,col:'#60e0ff',life:.4,max:.4});shake(18);if(!inS&&!(p.dashT>0)){hurtRaw(Math.min(N.D,Math.max(0,run.hp-1)));msg('被格式化了！',1.5,true);}else msg('躲过格式化！',1.5);}
  if(N.t>N.dur+.6)b.bkFmt=null;}
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;const p=player,t=b.time;
  const s=b.bkSuns;if(s)for(const o of [0,Math.PI]){const x=p.x+Math.cos(s.a+o)*320,y=p.y+Math.sin(s.a+o)*240;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.arc(x,y,46,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.restore();}
  const N=b.bkFmt;if(N){const k=Math.min(1,N.t/N.dur);ctx.save();ctx.globalAlpha=.08+k*.22;ctx.fillStyle='#103040';ctx.fillRect(p.x-2000,p.y-2000,4000,4000);
    for(const q of N.safe){ctx.globalAlpha=.85;ctx.strokeStyle='#60e0ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(q.x,q.y,N.r,N.r*.75,0,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.fillStyle='#60e0ff';ctx.fill();}
    ctx.globalAlpha=1;ctx.font=`40px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#bff6ff';ctx.fillText(Math.max(0,N.dur-N.t).toFixed(1),p.x,p.y-90);ctx.restore();}};}
