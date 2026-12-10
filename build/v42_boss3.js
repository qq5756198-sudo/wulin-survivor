
// ================= v42：第三幕三位首领 · 两套攻击 · 三个技能 · 三个绝技 · 武功破解 =================
const B3={
 lingkong:{n:'虚灵族 · 天骄 · 绫空',short:'绫空',sub:'六阶 · 虚灵族',k:'b3_ling',from:'r_lie',flt:'hue-rotate(220deg) saturate(.6) brightness(1.35)',hp:17000,
  cfg:{k:'b3_ling',n:'绫空',sc:2.2,r:40,spd:120,ab:[],col:'#d8c8ff',sh:20},mem:'zwj',memWho:'张无忌（回忆）',
  pre:[{t:'第七夹层的墙一层一层亮了起来。下一秒，天穹环上所有的光幕，都切到了这里。'},
   {who:'曜衡（主持）',t:'……信号恢复，继续转播。'},{t:'地球直播间安静了七层，然后像决堤一样炸开。'},
   {who:'绫空',t:'看得到又如何。我在四百层维度里叠着，你碰到的每一个我，都是假的……你也只能打到我的影子。'},
   {who:'历飞雨',t:'那正好。影子挨完打，叫本人出来道歉。'},
   {sys:true,who:'系 统',t:'目标：绫空，六阶虚灵族天骄。叠刃、镜域、维度锁。宿主胜率：无法计算。'},
   {who:'历飞雨',t:'算不出来？那就别算了。看着。'}],
  win:[{who:'绫空',t:'你……碰到我了。'},{who:'历飞雨',t:'衣角？我碰的是脸。'},
   {t:'绫空的四百层维度一层一层塌下来。第七夹层的墙碎了，外面是整座天穹环的欢呼。'}],
  memEnd:'乾坤大挪移……那天在光明顶，我们谁也没赢。今天，我赢了。',
  h2:'折不住的三阶',p:'她把地球的比赛折进了第七夹层，把整颗星球的眼睛关在门外。他一层一层打穿，最后连维度锁都被他挪了回去。这一次想起来的，是光明顶。',
  dm:['【虚灵】天骄亲自守层','【六阶】三阶碰不到她的','【赌坊】绫空赔率 1 赔 1.01','【禾星】飞雨哥！我们看得到你了！'],
  dmWin:['【全场】绫空……输了？？','【虚灵】维度塌了！维度塌了！','【赌坊】庄家今天第三次跳楼','【地球】我们看到了！！全看到了！！']},
 tianmo:{n:'育形族 · 神胚 · 第七号',short:'第七号',sub:'六阶 · 育形族作品',k:'b3_tm',from:'e_priest',flt:'hue-rotate(300deg) saturate(1.5) brightness(.9)',hp:17000,
  cfg:{k:'b3_tm',n:'神胚 · 第七号',sc:2.1,r:42,spd:104,ab:[],col:'#ff7090',sh:22},mem:'gj',memWho:'郭靖（回忆）',
  pre:[{who:'蔓陀（光幕）',t:'第七号，起来。原件来了。'},{t:'最大的培养槽里站起来一个人。没有脸，身形和你一模一样。'},
   {who:'神胚 · 第七号',t:'……原……件。'},{who:'蔓陀（光幕）',t:'它看过你的每一场比赛。你会的，它都会。你偷来的，它也偷。'},
   {who:'历飞雨',t:'都会？那它知道我下一招打哪儿吗？我自己都不知道。'},
   {sys:true,who:'系 统',t:'目标：神胚·第七号。用宿主的血样培育，想复刻地球的“上帝”。会仿招、抽取武功、适应异常。'},
   {who:'历飞雨',t:'用我的血做的？那今天，我亲手收回来。'}],
  win:[{who:'神胚 · 第七号',t:'原来……出招，是为了护着谁。'},{who:'历飞雨',t:'下辈子，自己长一张脸。'},
   {t:'培养间的门开了。小石从里面跑出来，一头扑进禾二丫怀里。'},{who:'小石',t:'大哥哥！他们问的我一个字都没说！'}],
  memEnd:'守城的，都是兄弟。……那个孩子，也是。',
  h2:'原件到了',p:'育形族拿他四百年前的血，养出了一个会偷他招式的复制体。复制体偷得走招，偷不走出招的理由。这一次想起来的，是襄阳城头。',
  dm:['【育形】第七号，激活','【六阶】复制体比原件强','【赌坊】第七号赔率 1 赔 1.05','【禾星】小石还在里面！'],
  dmWin:['【全场】复制体……败了？？','【育形】数据库拒绝写入','【赌坊】原件赢了！原件赢了！','【禾星】小石出来了！！']},
 moheng:{n:'渊衡族 · 首席法官 · 墨衡',short:'墨衡',sub:'六阶 · 渊衡族',k:'b3_mh',from:'b_capt',flt:'grayscale(.7) brightness(.55) sepia(.9) hue-rotate(10deg)',hp:18000,
  cfg:{k:'b3_mh',n:'墨衡',sc:2.0,r:50,spd:76,ab:[],col:'#d0b070',sh:26},mem:'dy',memWho:'段誉（回忆）',
  pre:[{who:'墨衡',t:'被告禾星商队，走私噬星虫卵一案，终审。'},
   {who:'墨衡',t:'三阶的辩护人，本庭允许你站着听判。……你也可以选择跪着听。'},
   {who:'历飞雨',t:'跪着听？行啊。我把你打趴下，咱俩平视着说。'},
   {who:'禾二丫（光幕后）',t:'飞雨！别管我了，他是六阶的首席法官……'},
   {sys:true,who:'系 统',t:'目标：墨衡，六阶渊衡族首席法官。黑洞、星链、重力判决。'},
   {who:'历飞雨',t:'二丫，账本收好。今天我帮你，把他的账也算清。'}],
  win:[{who:'墨衡',t:'本庭……撤回判决。'},{who:'历飞雨',t:'不够。当着全场，说她无罪。'},
   {who:'曜衡（主持）',t:'……被告禾星商队，无罪。'},{t:'禾二丫从光幕后面走出来，第一件事是掏出算盘。'},
   {who:'禾二丫',t:'墨衡大人，出庭费、误工费、精神损失费，一共三千晶石。您是现结，还是分期？'}],
  memEnd:'北冥神功……当年追了那书生三天三夜，原来偷到的是这个。',
  h2:'无罪',p:'渊衡族的首席法官说本庭不审三阶，只宣判。他用一记北冥神功吸干了法官的黑洞，让整座法庭当众改了判决。这一次想起来的，是无量山。',
  dm:['【渊衡】首席法官出庭','【六阶】判决书已经写好了','【赌坊】墨衡赔率 1 赔 1.02','【禾星】飞雨……'],
  dmWin:['【全场】法官……被打趴了？？','【渊衡】判决……撤回？？','【赌坊】这案子翻了','【禾星】无罪！！我们无罪！！']}};
for(const id in B3){const D=B3[id];D.id=id;rc3(D.k,D.from,D.flt);regV(D.k,D.cfg.sh,D.cfg.col);ELITE2.push({n:D.n,d:'首领 · '+D.sub});}
Object.assign(TTOP,{lingkong:'ss_wd',tianmo:'ss_wx',moheng:'ss_xl'});
{const _bi=bkId;bkId=function(e){if(e&&(e.b3||e.mir3))return 'none';return _bi(e);};}
{const _ca=champAI;champAI=function(e,dt,d,ux,uy){if(e.b3)return b3AI(e,dt,d,ux,uy);if(e.mir3)return b3Mini(e,dt,d,ux,uy);return _ca(e,dt,d,ux,uy);};}
{const _dc=dropChest;dropChest=function(e,boss){if(e&&e.mir3)return;const r=_dc.apply(this,arguments);if(e&&e.b3&&battle&&battle.chest)battle.chest.from=B3[e.b3].cfg.n;return r;};}
{const _v=victory;victory=function(){if(A3())return boss3Win();return _v.apply(this,arguments);};}

function boss3Start(){const b=battle,id=bPick(3)||line3().boss,D=B3[id]||B3.lingkong;b.paused=true;b.hz=b.hz||[];run.boss3Seen=(run.boss3Seen||0)+1;
  if(id==='lingkong')run.foldTorn=true;
  dialog(D.pre,()=>{b.paused=false;player.needRelease=true;const p=spawnPos(380),f=DF(b.floor);
    const hp=Math.round(D.hp*(1+.03*Math.max(0,run.level-40)));
    const e=mkChampLike(D.cfg,hp,p.x,p.y,{b3:D.id,mass:99,dmg:26,adm:34+f*.75,xp:0,name:D.n,title:D.n,sub:D.sub,noChest:false});
    b.enemies.push(e);b.boss=e;b.c3x=player.x;b.c3y=player.y;shake(16);fxSpr('ring',e.x,e.y,4,14);puff(e.x,e.y,40,D.cfg.col,300,5,.7);sfx('boom');
    msg('首领：'+D.n,3);dm(D.dm,4);
    setTimeout(()=>{if(battle===b&&!e.dead){const K=B3K[D.id];note(`首领招式 · 攻击「${K.atk[0].n}」「${K.atk[1].n}」 · 技能「${K.sk.map(s=>s.n).join('」「')}」 · 绝技「${K.ult[0].n}」「${K.ult[1].n}」「${K.fin.n}」`,D.cfg.col);
      setTimeout(()=>{if(battle===b&&!e.dead)note('破法 · '+K.brkHint,TCOL.SS[0]);},2600);}},3400);});}

// ---------- 首领移动 ----------
function b3AI(e,dt,d,ux,uy){const b=battle,p=player;e.act='walk';
  if(e.stun>0){e.stun-=dt;e.vx*=.85;e.vy*=.85;return;}
  if(e.busy>0){e.busy-=dt;e.vx*=.85;e.vy*=.85;return;}
  const T=e.trap3;if(T){e.vx*=.8;e.vy*=.8;const dx=e.x-T.x,dy=e.y-T.y,dd=Math.hypot(dx,dy);if(dd>T.R-30){e.x=T.x+dx/dd*(T.R-30);e.y=T.y+dy/dd*(T.R-30);}return;}
  const want=e.b3==='moheng'?190:280;let tx=ux,ty=uy;if(d<want*.8){tx=-ux;ty=-uy;}else if(d<want*1.25){const s=e.strafe||(e.strafe=Math.random()<.5?1:-1);tx=-uy*s;ty=ux*s;if(Math.random()<dt*.3)e.strafe=-s;}
  const sp=e.spd*(e.hp<e.maxHp*.6?1.15:1)*(e.slowT>0?.7:1);e.vx+=(tx*sp-e.vx)*Math.min(1,dt*4);e.vy+=(ty*sp-e.vy)*Math.min(1,dt*4);}
function b3Mini(e,dt,d,ux,uy){e.act='walk';const s=e.strafe||(e.strafe=Math.random()<.5?1:-1);let tx=-uy*s,ty=ux*s;if(d>360){tx=ux;ty=uy;}else if(d<180){tx=-ux;ty=-uy;}
  const sp=e.spd*.8;e.vx+=(tx*sp-e.vx)*Math.min(1,dt*3);e.vy+=(ty*sp-e.vy)*Math.min(1,dt*3);}

// ---------- 招式表 ----------
function b3Far(){const p=player;return Math.hypot(p.vx||0,p.vy||0)>10?Math.atan2(p.vy,p.vx)+Math.PI:rand(0,6.28);}
function b3Clone(e,hpK,name,life){const m=tnClone(e,hpK,name);if(!m)return null;m.tal=[];m.mir3=1;m.cfg={...m.cfg,ab:[]};m._bkLife=battle.time+life;m.dmg=0;return m;}
function b3OnLine(sx,sy,a,px,py,w){const dx=px-sx,dy=py-sy,t=dx*Math.cos(a)+dy*Math.sin(a);if(t<0)return false;return Math.abs(-dx*Math.sin(a)+dy*Math.cos(a))<w;}
function b3TopSk(ex){const ks=Object.keys(run.skills).filter(k=>k!=='wrench'&&!(ex||[]).includes(k));return ks.sort((x,y)=>run.skills[y]-run.skills[x])[0];}
const B3K={
 lingkong:{brkHint:'维度锁缩到最小以后，贴着边界被弹回 3 次，乾坤大挪移会自己出手，把她反锁在里面（没学过也能借来用一次）',
  atk:[{n:'叠刃',f(e,D){const p=player;e._dr=(e._dr||0)+1;const back=e._dr%3===0,g0=back?b3Far():rand(0,6.28);
      for(let i=0;i<3;i++){const g=back?g0+(i-1)*.32:g0+i*2.09,sx=p.x+Math.cos(g)*430,sy=p.y+Math.sin(g)*330;bkLaser(sx,sy,Math.atan2(p.y-sy,p.x-sx),.85,D*.55,22,860);}
      if(back)msg('叠刃 · 这一轮从背后来！',1.2);}},
       {n:'镜域',f(e,D){const b=battle;e.mirs=(e.mirs||[]).filter(m=>!m.dead);if(e.mirs.length<2&&b.time>(e._mrT||0)){e._mrT=b.time+10;for(let i=e.mirs.length;i<2;i++){const m=b3Clone(e,.035,'绫空 · 镜像（没有影子）',12);if(m)e.mirs.push(m);}}
      const o=rand(0,1);bkRing(e,14,170,D*.42,'#e0d0ff',o);for(const m of e.mirs)bkRing(m,10,150,D*.3,'#a090d0',o+.5);}}],
  sk:[{n:'折空步',cd:9,L:['你身后。','回头？晚了。'],f(e,D){const p=player,b=battle;tZone({x:e.x,y:e.y,r:120,warn:1.0,col:'#c8b0ff',dmg:D*.85,kind:'nade'});
      const g=b3Far();e.x=p.x+Math.cos(g)*120;e.y=p.y+Math.sin(g)*90;puff(e.x,e.y,14,'#c8b0ff',220,3,.4);tZone({x:p.x,y:p.y,r:72,warn:.5,col:'#e0d0ff',dmg:D*.7,kind:'nade'});}},
      {n:'维度切片',cd:14,L:['把空间切成三段。你在哪一段？','切。'],f(e,D){const p=player,b=battle;for(const o of [-125,125])b.lasers.push({x:p.x-760,y:p.y+o,ang:0,t:0,warn:.8,fire:4,len:1520,w:22,dmg:D*.5,hit:false});
      const y0=p.y,x0=p.x;for(let w=0;w<9;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const gap=ri(0,4),s=w%2?1:-1;for(let i=0;i<5;i++){if(i===gap)continue;const y=y0-100+i*50;b.ebul.push({x:x0-s*620,y,vx:s*250,vy:0,r:9,dmg:D*.4,life:5,cb:'#d0c0ff'});}},900+w*380);}},
      {n:'回音',cd:15,L:['你刚才走过的路，再走一遍。','回声。'],f(e,D){const b=battle,path=(b.ph3||[]).slice();for(let j=0;j<path.length;j+=2){const q=path[j];tZone({x:q.x,y:q.y,r:50,warn:.7+j*.05,col:'#a080ff',dmg:D*.5,kind:'nade'});}}}],
  ult:[{n:'千层折',L:['四百层，哪一层是我？','猜。猜错的代价，你付得起吗？'],f(e,D){const b=battle;e.qcz={t:0,dur:9,sw:3,sh:1.5,cl:[]};for(let i=0;i<2;i++){const m=b3Clone(e,.03,'绫空 · 叠层',9.5);if(m){m.x=player.x+rand(-300,300);m.y=player.y+rand(-220,220);e.qcz.cl.push(m);}}
      note('千层折：三个里只有一个是真身，真身身上有一层淡淡的金光','#ffe080');}},
       {n:'维度锁 · 囚',L:['这片空间，现在归我。','往外走一步，就弹你回来一步。'],f(e,D){const b=battle,p=player;b.lock3={x:p.x,y:p.y,R:520,R0:520,min:210,t:0,shrink:4,dur:15,bn:0,D,e};
      note('维度锁：边界在收缩，碰到就被弹回来','#c8b0ff');if(!e._brk)setTimeout(()=>{if(battle===b&&b.lock3)note('破法：边界缩到最小后，贴着它被弹回 3 次','#ffb030');},1800);}}],
  fin:{n:'归墟一刺',L:['……八道裂隙。只有一道是我。','这一刺，四百年前，有人接住过。'],f(e,D){const b=battle,p=player;const cvs=document.querySelectorAll('canvas');cvs.forEach(c=>c.style.filter='grayscale(1) contrast(1.2)');setTimeout(()=>{cvs.forEach(c=>c.style.filter='');},3600);
      const rs=[];for(let i=0;i<8;i++){const g=i/8*6.283+rand(0,.3);rs.push({x:p.x+Math.cos(g)*260,y:p.y+Math.sin(g)*200});}const ri0=ri(0,7);b.gx3={rs,real:ri0,t:0};sfx('hit');
      note('归墟一刺：只有带影子的那道裂隙是真的，听声音，看影子','#ffffff');
      setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const q=rs[ri0],g=Math.atan2(p.y-q.y,p.x-q.x);b.lasers.push({x:q.x,y:q.y,ang:g,t:0,warn:.6,fire:.3,len:1200,w:40,dmg:Math.round(S.maxHp*.4+S.armor),hit:false});sfx('boom');},2000);
      setTimeout(()=>{if(battle===b)b.gx3=null;},3000);}},
  tick(e,dt,D){const b=battle,p=player;
    const Q=e.qcz;if(Q){Q.t+=dt;Q.sw-=dt;Q.sh-=dt;const cl=Q.cl.filter(m=>!m.dead);if(Q.sw<=0&&cl.length){Q.sw=3;const m=pick(cl),x=e.x,y=e.y;e.x=m.x;e.y=m.y;m.x=x;m.y=y;puff(e.x,e.y,10,'#ffe080',160,2,.3);}
      if(Q.sh<=0){Q.sh=1.5;const o=rand(0,1);bkRing(e,10,160,D*.38,'#e0d0ff',o);for(const m of cl)bkRing(m,10,160,D*.38,'#e0d0ff',o);}if(Q.t>Q.dur)e.qcz=null;}
    const Lk=b.lock3;if(Lk){Lk.t+=dt;Lk.R=Lk.R0-(Lk.R0-Lk.min)*Math.min(1,Lk.t/Lk.shrink);const dx=p.x-Lk.x,dy=p.y-Lk.y,d=Math.hypot(dx,dy)||1;
      if(d>Lk.R-16){p.x=Lk.x+dx/d*(Lk.R-60);p.y=Lk.y+dy/d*(Lk.R-60);if(b.time>(Lk.hT||0)){Lk.hT=b.time+.45;hurtRaw(Math.min(Math.round(D*.3),Math.max(0,run.hp-1)));addNum(p.x,p.y-40,'弹！',true);shake(6);
        if(Lk.t>=Lk.shrink){Lk.bn++;if(!e._brk)note(`被弹回 ${Lk.bn} / 3`,'#ffb030');}}}
      if(Lk.bn>=3&&!e._brk){e._brk=1;b.lock3=null;b3Break(e,'乾坤大挪移',`你的${run.skills.qiankun?'':'（借来一用）'}乾坤大挪移一转，把维度锁原样挪回了她身上！`);
        e.x=Lk.x;e.y=Lk.y;e.trap3={x:Lk.x,y:Lk.y,R:Lk.min,t:12};e.dtm=2;e.busy=0;bkSay(e,['……锁，反过来了？','这是……我的锁。']);setTimeout(()=>{if(battle===b)council('历飞雨','你的锁，你自己住。');},1600);}
      else if(Lk.t>Lk.dur)b.lock3=null;}
    if(e.trap3){e.trap3.t-=dt;if(e.trap3.t<=0){e.trap3=null;e.dtm=1;note('绫空挣脱了维度锁','#c8b0ff');}}}},
 tianmo:{brkHint:'它第二次放「伪·偷天换日」蓄力时，按 E（手机按「偷」）把它偷走的东西全拿回来',
  atk:[{n:'仿形',f(e,D){const b=battle,p=player,k=b3TopSk(),g=bkAim(e);if(k&&!e._fx){e._fx=1;note(`第七号在仿你的「${SK[k].n}」，六成威力`,'#ff7090');}
      if(k==='xianglong'||k==='hama'){b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:0,v:300,R:430,dmg:D*.55,col:'#ff7090'});}
      else if(k==='dugu'||k==='liumai'){for(let w=0;w<3;w++)setTimeout(()=>{if(battle===b&&!e.dead){const gg=bkAim(e);for(let i=-2;i<=2;i++)tnShot(e,gg+i*.14,300,D*.4,'#ff90b0');}},w*220);}
      else if(k==='tanzhi'||k==='yiyang'){for(let w=0;w<4;w++)setTimeout(()=>{if(battle===b&&!e.dead)tnShot(e,bkAim(e),460,D*.45,'#ff90b0',{r:6});},w*130);}
      else{bkRing(e,14,170,D*.4,'#ff90b0',rand(0,1));for(let i=-2;i<=2;i++)tnShot(e,g+i*.18,220,D*.4,'#ff90b0');}}},
       {n:'血肉形态',f(e,D){const b=battle,p=player,m=(e._fm=(e._fm||0)+1)%3;
      if(m===0){const g0=bkAim(e)-.9;for(let i=0;i<5;i++)setTimeout(()=>{if(battle===b&&!e.dead)bkLaser(e.x,e.y,g0+i*.45,.6,D*.6,34,560);},i*160);}
      else if(m===1){for(let i=0;i<3;i++){const g=rand(0,6.28),r=rand(40,170);b.hz.push({k:'pool',x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:52,t:0,grow:.8,life:4.5,dmg:D*.35,col:'#ff5080'});}}
      else{for(let i=0;i<5;i++){const g=bkAim(e)+(i-2)*.5;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(g)*140,vy:Math.sin(g)*140,r:8,dmg:D*.45,life:4.5,home:1,cb:'#ff90b0'});}}}}],
  sk:[{n:'抽样',cd:12,L:['抽样。','这一门，借我用用。'],f(e,D){const b=battle,p=player,sx=e.x,sy=e.y,g=bkAim(e);bkLaser(sx,sy,g,.6,D*.5,16,900);
      setTimeout(()=>{if(battle!==b||e.dead||b.won)return;if(!(p.dashT>0)&&b3OnLine(sx,sy,g,p.x,p.y,40)){const k=b3TopSk(e.stolen);if(k){e.stolen=(e.stolen||[]).concat([k]);b.skillT[k]=Math.max(b.skillT[k]||0,8);
        note(`抽样：你的「${SK[k].n}」被抽走了 8 秒`,'#ff7090');addNum(p.x,p.y-50,'被抽样！',true);}}else msg('躲开了针管',1);},650);}},
      {n:'增殖',cd:16,L:['分裂。','我的孩子们，也都会你的招。'],f(e,D){for(let i=0;i<4;i++){const m=b3Clone(e,.025,'神胚 · 幼体',15);if(m){m.sc=(m.sc||1)*.55;m.emb3=1;m.x=e.x+rand(-120,120);m.y=e.y+rand(-90,90);}}}},
      {n:'适应',cd:14,L:['适应完成。','这种毒，对我没用了。'],f(e,D){const ks=['poT','blT','chT','frozenT'],k=ks.sort((x,y)=>(e[y]||0)-(e[x]||0))[0];e.imm3=[k];e.adT=battle.time+15;
      note(`适应：15 秒内免疫你的${{poT:'中毒',blT:'流血',chT:'寒气',frozenT:'冰冻'}[k]}`,'#ff7090');}}],
  ult:[{n:'伪 · 偷天换日',L:['偷……天……换……日。','原件的招，我也会。'],f(e,D){const b=battle;e.fakeN=(e.fakeN||0)+1;e.chan={t:0,dur:4,hp0:e.hp,n:e.fakeN};e.busy=4.3;
      note('它在蓄力：4 秒内打掉它 8% 的血就能打断，不然下一击五倍伤害','#ffd060');
      if(e.fakeN>=2&&!e._brk)setTimeout(()=>{if(battle===b&&e.chan)note('破法：现在按 E（手机按「偷」），把它偷的东西拿回来！','#ffb030');},300);}},
       {n:'万相改造场',L:['万相大人的改造场。好的坏的，都给你。','武学解析……开始改写你。'],f(e,D){battle.wx3={t:0,dur:20,k:0};note('万相改造场：每 5 秒随机改写你一次，有好有坏','#c080ff');}}],
  fin:{n:'第七号 · 失控',L:['原……件……一起……','（第七号的身体开始往四周长）'],f(e,D){const b=battle,p=player;b.flesh3={x:b.c3x??p.x,y:b.c3y??p.y,R0:900,t:0,dur:30,D};note('失控：血肉从四周往里长，30 秒后长满全场，抓紧打','#ff5070');}},
  tick(e,dt,D){const b=battle,p=player;
    if(e.adT&&b.time>e.adT){e.adT=0;e.imm3=null;}
    for(const m of b.enemies)if(!m.dead&&m.emb3&&(m._sh=(m._sh??rand(1,2))-dt)<=0){m._sh=2.2;const g=Math.atan2(p.y-m.y,p.x-m.x);for(const o of [-.15,0,.15])tnShot(m,g+o,230,D*.3,'#ff90b0',{r:6});}
    const C=e.chan;if(C){C.t+=dt;
      if(C.n>=2&&!e._brk&&keys.KeyE){e._brk=1;e.chan=null;e.busy=0;const lost=Math.round(e.maxHp*.15);e.hp-=lost;addNum(e.x,e.y-e.r,lost,true);tStun(e,3);
        for(const k of e.stolen||[])b.skillT[k]=0;e.stolen=[];b3Break(e,'偷天换日','原件到了。它偷走的，全被你偷了回来！');dm(['【全场】原件到了！！','【育形】样本反向采集','【禾星】还给我们！！'],3);
        if(e.hp<=0)killEnemy(e);return;}
      if(e.hp<C.hp0-e.maxHp*.08){e.chan=null;e.busy=0;tStun(e,2);msg('打断了！',1.4,true);bkSay(e,['……断……了。','原件……好疼。']);return;}
      if(C.t>=C.dur){e.chan=null;const g=bkAim(e);b.lasers.push({x:e.x,y:e.y,ang:g,t:0,warn:.45,fire:.3,len:1200,w:60,dmg:Math.min(D*5,Math.round(S.maxHp*.55)),hit:false});shake(14);msg('五倍！',1,true);}}
    const W=b.wx3;if(W){W.t+=dt;if(W.t>=W.k*5){W.k++;const good=Math.random()<.5,r=ri(0,2);b.v3dmg=1;
        if(good){if(r===0){b.v3dmg=1.4;note('改造：伤害 +40%（5 秒）','#7fe8c4');}else if(r===1){healPct(.08);note('改造：回复 8% 生命','#7fe8c4');}else{player.inv=Math.max(player.inv,1.5);note('改造：1.5 秒无敌','#7fe8c4');}}
        else{if(r===0){b.v3dmg=.7;note('改造：伤害 -30%（5 秒）','#ff7090');}else if(r===1){player._slowT=Math.max(player._slowT||0,tCtl(4));note('改造：变慢 4 秒','#ff7090');}else{hurtRaw(Math.min(Math.round(D*.4),Math.max(0,run.hp-1)));note('改造：血肉排异，掉血','#ff7090');}}}
      if(W.t>W.dur){b.wx3=null;b.v3dmg=1;}}
    const F=b.flesh3;if(F){F.t+=dt;F.R=F.R0*Math.max(0,1-F.t/F.dur);if(Math.hypot(p.x-F.x,p.y-F.y)>F.R&&(F.k=(F.k||0)-dt)<=0){F.k=.5;hurt(F.D*.4);}}}},
 moheng:{brkHint:'他第一次放「黑洞·收押」时，站在黑洞边缘那一圈别动 3 秒，北冥神功会把黑洞吸干（没学过也能借来用一次）',
  atk:[{n:'法槌',f(e,D){const b=battle,p=player,x=p.x+(p.vx||0)*.25,y=p.y+(p.vy||0)*.25;tZone({x,y,r:100,warn:.9,col:'#d0b070',dmg:D*.9,kind:'nade'});e.lastHam={x,y};
      setTimeout(()=>{if(battle!==b||e.dead||b.won)return;for(let w=0;w<3;w++)b.hz.push({k:'wave',x,y:y+8,r:0,t:-w*.35,v:250,R:340,dmg:D*.4,col:'#d0b070'});
        tZone({x,y,r:95,warn:0,life:6,slow:.5,col:'#806020',kind:'mark'});},900);}},
       {n:'事件视界',f(e,D){const b=battle;v3Pull(e.x,e.y,2.2,45);for(let i=0;i<20;i++){const g=i/20*6.283,x=e.x+Math.cos(g)*470,y=e.y+Math.sin(g)*360;b.ebul.push({x,y,vx:-Math.cos(g)*115-Math.sin(g)*80,vy:-Math.sin(g)*115+Math.cos(g)*80,r:8,dmg:D*.4,life:3.4,cb:'#d0b070'});}
      setTimeout(()=>{if(battle===b&&!e.dead)bkRing(e,18,200,D*.4,'#ffe0a0',rand(0,1));},2700);}}],
  sk:[{n:'传唤',cd:14,L:['传唤被告辩护人。','到庭。'],f(e,D){battle.chain3={t:0,dur:5,away:0,e,D};note('星链传唤：往反方向跑 3 秒能挣断锁链，他会踉跄 2 秒','#d0b070');}},
      {n:'陪审团',cd:20,L:['陪审团，入席。','有罪，还是无罪？'],f(e,D){const b=battle,p=player,L=[],ng=ri(3,4);for(let i=0;i<6;i++){const g=i/6*6.283,m=spawnEnemy('shell',p.x+Math.cos(g)*260,p.y+Math.sin(g)*200);if(!m)continue;
        m.spd=0;m.hp=m.maxHp=Math.round(e.maxHp*.012);m.sk='m3_xiang';m.tr=null;m.sc=1.5;m.xp=4;m.born=b.time;m.jur3=i<ng?'有罪':'无罪';L.push(m);}
      shuffle(L);b.jury3={t:0,dur:10,L,x:p.x,y:p.y,D,e};note('陪审团：10 秒内砸碎所有举「有罪」的石像，砸错了他会回血','#ffe0a0');}},
      {n:'重力判决',cd:12,L:['判决：加重。','在这里，你的每一步都要三倍的力气。'],f(e,D){const p=player;for(let i=0;i<2;i++){const g=rand(0,6.28),r=i?rand(150,240):rand(0,60);tZone({x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:150,warn:.8,life:6,slow:.5,col:'#d0b070',kind:'gw'});}}}],
  ult:[{n:'黑洞 · 收押',L:['收押。','本庭的黑洞，收得下一颗星。'],f(e,D){const b=battle,p=player;const g=rand(0,6.28);b.hole3={x:p.x+Math.cos(g)*120,y:p.y+Math.sin(g)*90,t:0,dur:8,D,e,still:0,first:!e._h1};e._h1=1;
      for(let i=0;i<8;i++){const a=i/8*6.28,m=spawnEnemy('swarm',p.x+Math.cos(a)*420,p.y+Math.sin(a)*320);if(m)m.born=b.time;}
      note('黑洞收押：被吸进去的怪会给他回血','#d0b070');if(!e._brk)setTimeout(()=>{if(battle===b&&b.hole3&&b.hole3.first)note('破法：站在黑洞边缘那一圈金线上，别动 3 秒','#ffb030');},1500);}},
       {n:'终审',L:['终审判决。','整片擂台，只有一格是你的。'],f(e,D){const b=battle,p=player,L0=e.lastHam||{x:p.x,y:p.y};let best=null,bd=1e9;const cells=[];
      for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=p.x+i*112,y=p.y+j*84,d=Math.hypot(x-L0.x,y-L0.y);cells.push({x,y,o:i+j});if(d<bd){bd=d;best=cells[cells.length-1];}}
      if(bd>150)best=pick(cells);tZone({x:best.x,y:best.y,r:62,warn:1.9,col:'#fff0a0',kind:'mark'});
      for(const c of cells)if(c!==best)tZone({x:c.x,y:c.y,r:66,warn:1.5+(c.o+4)*.05,col:'#d0b070',dmg:D*1.05,kind:'nade'});note('终审：只有他上一锤落下的那一格是安全的（亮金色那格）','#fff0a0');}}],
  fin:{n:'天秤崩塌',L:['天秤……塌了。那就一起塌。','本庭，就是引力。'],f(e,D){const b=battle;e.neut=1;e.dmg*=2;e.sc=(e.sc||1)*1.15;b.scale3={a:0,D,e};note('天秤崩塌：重力翻倍，他身边全是伤害，两颗小黑洞绕着他转','#ffe0a0');}},
  tick(e,dt,D){const b=battle,p=player;
    const C=b.chain3;if(C){C.t+=dt;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;if(!(p.dashT>0)){p.x+=dx/d*120*dt;p.y+=dy/d*120*dt;}
      const away=-((p.vx||0)*dx+(p.vy||0)*dy)/d;if(away>60)C.away+=dt;
      if(C.away>=3){b.chain3=null;tStun(e,2);msg('锁链崩断！墨衡踉跄了',1.6,true);puff(e.x,e.y,20,'#d0b070',220,3,.5);}
      else if(d<95){b.chain3=null;tZone({x:e.x,y:e.y,r:125,warn:.35,col:'#d0b070',dmg:D*1.0,kind:'nade'});}
      else if(C.t>C.dur)b.chain3=null;}
    const J=b.jury3;if(J){J.t+=dt;for(const m of J.L)if(m.dead&&!m._jc){m._jc=1;if(m.jur3==='无罪'){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.04);note('砸错了！无罪的石像碎了，墨衡回血','#ff7a7a');}}
      const left=J.L.filter(m=>!m.dead&&m.jur3==='有罪').length;
      if(!left){b.jury3=null;msg('陪审团：有罪的都碎了',1.4);for(const m of J.L)if(!m.dead)killEnemy(m,true);}
      else if(J.t>=J.dur){b.jury3=null;tZone({x:J.x,y:J.y,r:300,warn:.8,col:'#ffe0a0',dmg:D*1.5,kind:'nade'});msg('陪审团宣判：压！',1.4,true);for(const m of J.L)if(!m.dead)killEnemy(m,true);}}
    const H=b.hole3;if(H){H.t+=dt;const dx=H.x-p.x,dy=H.y-p.y,d=Math.hypot(dx,dy)||1;if(!(p.dashT>0)&&(d>280||d<150)){const v=d<150?110:85;p.x+=dx/d*v*dt;p.y+=dy/d*v*dt;}
      if(d<60&&(H.k=(H.k||0)-dt)<=0){H.k=.5;hurt(H.D*.6);}
      for(const o of b.enemies){if(o.dead||o.big||o===e)continue;const od=Math.hypot(o.x-H.x,o.y-H.y);if(od<620){o.x=lerp(o.x,H.x,dt*.9);o.y=lerp(o.y,H.y,dt*.9);}if(od<40){killEnemy(o,true);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.012);}}
      if(H.first&&!e._brk){const still=Math.hypot(p.vx||0,p.vy||0)<25&&d>=150&&d<=280;H.still=still?H.still+dt:Math.max(0,H.still-dt*2);
        if(H.still>=3){e._brk=1;b.hole3=null;const lost=Math.round(e.maxHp*.15);e.hp-=lost;addNum(e.x,e.y-e.r,lost,true);tStun(e,2);
          b3Break(e,'北冥 · 反哺',`你的${R('beiming')?'':'（借来一用）'}北冥神功把黑洞吸得干干净净，又原样灌回了他身上！`);bkSay(e,['……本庭的黑洞，被吸走了？','这是……什么功法？']);
          setTimeout(()=>{if(battle===b)council('历飞雨','北冥神功。百川归海。你的黑洞，也是川。');},1600);if(e.hp<=0)killEnemy(e);return;}}
      if(H.t>H.dur)b.hole3=null;}
    const Sc=b.scale3;if(Sc){Sc.a+=dt*1.1;if(!(p.dashT>0)){p.x-=(p.vx||0)*dt*.25;p.y-=(p.vy||0)*dt*.25;}
      if(Math.hypot(p.x-e.x,p.y-e.y)<140&&(Sc.k=(Sc.k||0)-dt)<=0){Sc.k=.5;hurt(D*.3);}
      for(const o of [0,Math.PI]){const x=e.x+Math.cos(Sc.a+o)*230,y=e.y+Math.sin(Sc.a+o)*170,dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)||1;if(d<210&&!(p.dashT>0)){p.x+=dx/d*50*dt;p.y+=dy/d*50*dt;}if(d<40&&(Sc['k'+o]=(Sc['k'+o]||0)-dt)<=0){Sc['k'+o]=.5;hurt(D*.45);}}}}}};

function b3Break(e,name,txt){const b=battle;stampFx(name);shake(22);b.hitstop=.25;sfx('boom');msg(`武功破解 · ${name}！`,3,true);note(txt,'#ffd060');b.flashes.push({x:e.x,y:e.y,r:600,col:'#ffe080',life:.4,max:.4});
  dm(['【全场】破了！！','【六阶】这不可能','【赌坊】盘口反转','【地球】这才是我们的人！'],4);}
function b3Big(e,u,D){const b=battle;b.bigT=b.time;b.tqLast=b.time;stampFx(u.n);shake(18);sfx('boom');msg(`绝技 · ${u.n}！`,2.6,true);bkSay(e,u.L);e.busy=Math.max(e.busy||0,1.2);
  b.flashes.push({x:e.x,y:e.y,r:500,col:B3[e.b3].cfg.col,life:.35,max:.35});
  setTimeout(()=>{if(battle===b&&!e.dead&&!b.won)try{u.f(e,D);}catch(err){console.error(err);}},1200);
  setTimeout(()=>{if(battle===b)council('历飞雨',pick(['就这？','六阶的绝技，比海选的吵一点。','好，这一招我记下了。','来，再大点声。','花样不少。可惜，打不中。']));},3000);
  dm(['【全场】绝技！！','【六阶】三阶该结束了','【赌坊】追加下注','【禾星】飞雨哥！！'],3);}
function b3Upd(dt){const b=battle,e=b.boss;if(!e||e.dead||!e.b3||b.won)return;const K=B3K[e.b3],D=e.adm||40;
  const S0=e._b3||(e._b3={atk:2.5,sk:[6,10,14],ph:0,ult:26,un:0,fin:0,ai:0});
  try{K.tick(e,dt,D);}catch(err){console.error(err);}if(e.dead)return;
  if(e.busy>0||e.stun>0||e.trap3)return;
  if(!S0.ph&&e.hp<e.maxHp*.6){S0.ph=1;msg(`${B3[e.b3].short} · 换套路：${K.atk[1].n}`,2,true);bkSay(e,['热身结束了。','现在，认真一点。','你逼我换招了，三阶。']);}
  if(!S0.fin&&e.hp<e.maxHp*.25&&b.time-(b.bigT||-99)>5){S0.fin=1;b3Big(e,K.fin,D);return;}
  S0.atk-=dt;if(S0.atk<=0){S0.atk=S0.ph?2.2:2.6;S0.ai++;const a=S0.ph?(S0.ai%4===0?K.atk[0]:K.atk[1]):K.atk[0];try{a.f(e,D);}catch(err){console.error(err);}}
  S0.ult-=dt;const thr=[.82,.48];
  if(b.time-(b.bigT||-99)>6&&(S0.ult<=0||(S0.un<2&&e.hp<e.maxHp*thr[S0.un]))){S0.ult=24;const u=K.ult[S0.un%2];S0.un++;b3Big(e,u,D);return;}
  if(b.time-(b.bigT||-99)<2.5)return;
  for(let i=0;i<3;i++){S0.sk[i]-=dt;if(S0.sk[i]<=0&&b.time-(b.tqLast||-99)>3){const s=K.sk[i];S0.sk[i]=s.cd*(S0.ph?.85:1);b.tqLast=b.time;
    note(`技能 · ${s.n}`,B3[e.b3].cfg.col);bkSay(e,s.L);try{s.f(e,D);}catch(err){console.error(err);}break;}}}
function b3Draw(){const b=battle,p=player,t=b.time;ctx.save();
  const Lk=b.lock3;if(Lk){ctx.globalAlpha=.75;ctx.strokeStyle=Lk.t>=Lk.shrink?'#ffb030':'#c8b0ff';ctx.lineWidth=7;ctx.setLineDash([18,10]);ctx.lineDashOffset=-t*40;ctx.beginPath();ctx.arc(Lk.x,Lk.y,Lk.R,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.globalAlpha=.08;ctx.fillStyle='#c8b0ff';ctx.fill();}
  const e=b.boss;if(e&&!e.dead&&e.trap3){const T=e.trap3;ctx.globalAlpha=.8;ctx.strokeStyle='#ffe080';ctx.lineWidth=6;ctx.beginPath();ctx.arc(T.x,T.y,T.R,0,7);ctx.stroke();}
  if(e&&!e.dead&&e.qcz){ctx.globalAlpha=.35+.15*Math.sin(t*6);ctx.strokeStyle='#ffe080';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*1.4,e.r*.6,0,0,7);ctx.stroke();}
  if(b.gx3){for(let i=0;i<b.gx3.rs.length;i++){const q=b.gx3.rs[i];if(i===b.gx3.real){ctx.globalAlpha=.7;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(q.x,q.y+34,30,9,0,0,7);ctx.fill();}
      ctx.globalAlpha=.9;ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(q.x,q.y-40);ctx.lineTo(q.x+6,q.y);ctx.lineTo(q.x-4,q.y+30);ctx.stroke();}}
  if(e&&!e.dead&&e.chan){const k=e.chan.t/e.chan.dur;ctx.globalAlpha=.4+.4*k;ctx.fillStyle='#ffd060';ctx.beginPath();ctx.arc(e.x,e.y-30,e.r*(1.2+k*.6),0,7);ctx.fill();
    ctx.globalAlpha=1;ctx.font=`40px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#fff0b0';ctx.fillText(Math.max(0,e.chan.dur-e.chan.t).toFixed(1),e.x,e.y-e.r*2.4);}
  const F=b.flesh3;if(F){ctx.globalAlpha=.35;ctx.strokeStyle='#a01838';ctx.lineWidth=1400;ctx.beginPath();ctx.arc(F.x,F.y,F.R+700,0,7);ctx.stroke();ctx.globalAlpha=.8;ctx.strokeStyle='#ff5070';ctx.lineWidth=6;ctx.beginPath();ctx.arc(F.x,F.y,Math.max(1,F.R),0,7);ctx.stroke();}
  const C=b.chain3;if(C&&C.e&&!C.e.dead){ctx.globalAlpha=.85;ctx.strokeStyle='#ffe0a0';ctx.lineWidth=5;ctx.setLineDash([14,8]);ctx.beginPath();ctx.moveTo(C.e.x,C.e.y-30);ctx.lineTo(p.x,p.y-20);ctx.stroke();ctx.setLineDash([]);
    ctx.globalAlpha=1;ctx.font=`32px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe0a0';ctx.fillText(`挣脱 ${Math.min(3,C.away).toFixed(1)} / 3`,p.x,p.y-90);}
  const J=b.jury3;if(J){ctx.font=`30px ${FP}`;ctx.textAlign='center';for(const m of J.L)if(!m.dead){ctx.globalAlpha=1;ctx.fillStyle=m.jur3==='有罪'?'#ff6a5a':'#9ae0ff';ctx.fillText(m.jur3,m.x,m.y-70);}
    ctx.fillStyle='#ffe0a0';ctx.fillText(`陪审团 ${Math.max(0,J.dur-J.t).toFixed(1)}`,p.x,p.y-110);}
  const H=b.hole3;if(H){ctx.globalAlpha=.2;ctx.fillStyle='#3a2a10';ctx.beginPath();ctx.arc(H.x,H.y,620,0,7);ctx.fill();ctx.globalAlpha=.95;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(H.x,H.y,62,0,7);ctx.fill();
    ctx.strokeStyle='#ffd080';ctx.lineWidth=3;ctx.globalAlpha=.8;ctx.beginPath();ctx.ellipse(H.x,H.y,90,34,t*.9,0,7);ctx.stroke();
    if(H.first&&e&&!e._brk){ctx.globalAlpha=.6+.3*Math.sin(t*5);ctx.strokeStyle='#ffe080';ctx.lineWidth=4;ctx.setLineDash([10,10]);ctx.beginPath();ctx.arc(H.x,H.y,150,0,7);ctx.stroke();ctx.beginPath();ctx.arc(H.x,H.y,280,0,7);ctx.stroke();ctx.setLineDash([]);
      if(H.still>0){ctx.globalAlpha=1;ctx.font=`32px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe080';ctx.fillText(`北冥 ${Math.min(3,H.still).toFixed(1)} / 3`,p.x,p.y-90);}}}
  const Sc=b.scale3;if(Sc&&Sc.e&&!Sc.e.dead){const E=Sc.e;ctx.globalAlpha=.25+.1*Math.sin(t*8);ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(E.x,E.y-20,140,0,7);ctx.fill();
    for(const o of [0,Math.PI]){const x=E.x+Math.cos(Sc.a+o)*230,y=E.y+Math.sin(Sc.a+o)*170;ctx.globalAlpha=.95;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,30,0,7);ctx.fill();ctx.strokeStyle='#ffd080';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,38,0,7);ctx.stroke();}}
  ctx.restore();}
