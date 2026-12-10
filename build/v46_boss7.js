// ================= v46：第三幕真正的首领——七阶（六阶首领倒下后亲自下场）；首领替身阵 =================
const B7MAP=['zhuyin','wanxiang','yaoheng'];
Object.assign(B3,{
 zhuyin:{n:'七阶 · 烛龙族 · 仲裁长 烛阴',short:'烛阴',sub:'七阶 · 烛龙族',k:'b7_zy',from:'r_yan',flt:'hue-rotate(320deg) saturate(1.6) brightness(1.15)',hp:30000,b7:1,
  cfg:{k:'b7_zy',n:'烛阴',sc:2.7,r:48,spd:110,ab:[],col:'#ff6a30',sh:24},
  pre:[{t:'第七夹层彻底塌了。天穹环的灯，一盏一盏灭了下去。'},{t:'黑暗里，有一只眼睛慢慢睁开。'},
   {who:'烛阴',t:'吾睁眼为昼，闭眼为夜。三万年前，吾闭眼七日，地球便黑了七日。'},
   {who:'烛阴',t:'今日让你看得见，是吾给的恩典。现在，吾收回了。'},
   {who:'历飞雨',t:'收回？好。打完这场，你那只眼睛，我也替你收着。'},
   {sys:true,who:'系 统',t:'警告：七阶。仲裁长烛阴。宿主所有数据……对它无效。'}],
  win:[{who:'烛阴',t:'……吾的眼，睁不开了。'},{who:'历飞雨',t:'睁不开就闭着。往后天穹的昼夜，不归你管了。'},{t:'天穹环的灯，一盏一盏亮了回来。这一次，是全场观众自己点的。'}]},
 wanxiang:{n:'七阶 · 无相族 · 收藏家 万相',short:'万相',sub:'七阶 · 无相族',k:'b7_wx',from:'r_ling',flt:'hue-rotate(150deg) saturate(.4) brightness(1.4)',hp:30000,b7:1,
  cfg:{k:'b7_wx',n:'万相',sc:2.6,r:46,spd:118,ab:[],col:'#9ae0ff',sh:24},
  pre:[{t:'培养间的墙向两边退开。后面是一座看不到尽头的展厅，一排一排的玻璃柜里，装着各个文明的“天才”。'},
   {who:'万相',t:'第七号，是我订的货。'},{who:'万相',t:'次品就算了。原件，我亲自来取。你的柜子，我已经擦好了。'},
   {who:'历飞雨',t:'柜子挺干净。正好，装你。'},
   {sys:true,who:'系 统',t:'警告：七阶。收藏家万相。它会收藏宿主的一切：血、招式、影子。'}],
  win:[{who:'万相',t:'不……我的展厅……'},{who:'历飞雨',t:'你的柜子，第一件藏品，是你自己。'},{t:'展厅里所有的玻璃柜，同时裂开了。'}]},
 yaoheng:{n:'七阶 · 曜族 · 大会主持 曜衡',short:'曜衡',sub:'七阶 · 曜族',k:'b7_yh',from:'e_priest',flt:'hue-rotate(20deg) saturate(1.8) brightness(1.5)',hp:30000,b7:1,
  cfg:{k:'b7_yh',n:'曜衡',sc:2.6,r:46,spd:112,ab:[],col:'#ffe070',sh:24},
  pre:[{t:'法庭的穹顶裂开。一道光从天上落下，光里走出来的，是整场大会的主持人。'},
   {who:'曜衡',t:'墨衡是我的人。判决书，是我写的。'},{who:'曜衡',t:'三阶，你一路打上来的规矩，都是我定的。现在我改一条：你，出局。'},
   {who:'历飞雨',t:'主持人亲自下场？好。今天这场，我来主持。'},
   {sys:true,who:'系 统',t:'警告：七阶。大会主持曜衡。规则级权限。'}],
  win:[{who:'曜衡',t:'……规则，是我定的……'},{who:'历飞雨',t:'从今天起，规则多一条：地球，不许看不起。'},{t:'整座天穹环安静了三秒，然后掌声像潮水一样涌上来。'}]}});
for(const id of B7MAP){const D=B3[id];D.id=id;rc3(D.k,D.from,D.flt);regV(D.k,D.cfg.sh,D.cfg.col);ELITE2.push({n:D.n,d:'第三幕终极首领 · '+D.sub});}

// ---------- 招式 ----------
function b7Beam(x,y,g,warn,D,w,len){bkLaser(x,y,g,warn,D,w,len);}
Object.assign(B3K,{
 zhuyin:{brkHint:'七阶没有破法。只能硬扛：看准每一招的预警，活下来，打到底',
  atk:[{n:'烛火',f(e,D){const g=bkAim(e);for(let i=-3;i<=3;i++)tnShot(e,g+i*.16,280,D*.5,'#ff8040',{r:10});}},
       {n:'龙息',f(e,D){const b=battle,g0=bkAim(e)-1.1;for(let i=0;i<6;i++)setTimeout(()=>{if(battle===b&&!e.dead)b7Beam(e.x,e.y,g0+i*.44,.55,D*.7,40,900);},i*140);}}],
  sk:[{n:'闭目',cd:13,L:['吾闭眼了。','黑夜里，你连自己的手都看不见。'],f(e,D){const b=battle;b.dark7={t:0,dur:6,R:200};for(let w=0;w<5;w++)setTimeout(()=>{if(battle===b&&!e.dead)bkRing(e,18,200,D*.45,'#ff6020',w*.3);},800+w*900);}},
      {n:'烛龙摆尾',cd:11,L:['尾。','退下。'],f(e,D){const b=battle,p=player;b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:0,v:380,R:620,dmg:D*.75,col:'#ff6a30'});
        for(let i=0;i<4;i++){const g=rand(0,6.28);tZone({x:p.x+Math.cos(g)*rand(60,200),y:p.y+Math.sin(g)*rand(40,150),r:90,warn:1,col:'#ff8040',dmg:D*.8,kind:'nade'});}}},
      {n:'昼夜分界',cd:15,L:['昼在左，夜在右。','选一边站。两边都会死。'],f(e,D){const b=battle,p=player,side=Math.random()<.5?-1:1;
        for(let i=0;i<9;i++)b.hz.push({k:'pool',x:p.x+side*(120+ (i%3)*150),y:p.y-200+Math.floor(i/3)*200,r:90,t:0,grow:.9,life:5,dmg:D*.4,col:'#ff5010'});
        for(let w=0;w<6;w++)setTimeout(()=>{if(battle===b&&!e.dead){for(let i=0;i<6;i++)b.ebul.push({x:p.x-side*700,y:p.y-250+i*100,vx:side*300,vy:0,r:10,dmg:D*.45,life:5,cb:'#ffd0a0'});}},400+w*500);}}],
  ult:[{n:'长夜',L:['长夜，开始。','三万年前，地球也这样黑过。'],f(e,D){const b=battle;b.dark7={t:0,dur:10,R:170};e.ghost7=10;
        for(let w=0;w<9;w++)setTimeout(()=>{if(battle===b&&!e.dead){bkRing(e,22,180,D*.45,'#ff5020',w*.25);if(w%3===2)for(let i=0;i<3;i++)b.ebul.push({x:e.x,y:e.y-20,vx:rand(-120,120),vy:rand(-120,120),r:9,dmg:D*.5,life:5,home:1,cb:'#ffb070'});}},600+w*1000);}},
       {n:'烛照九阴',L:['九根烛，九道光。','站在哪里，都是阴。'],f(e,D){const p=player,cx=p.x,cy=p.y,ord=shuffle([0,1,2,3,4,5,6,7,8]),safe=ord[8];
        note('烛照九阴：九根光柱依次落下，最后亮起的那一格是空的','#ff8040');
        ord.slice(0,8).forEach((k,j)=>{const x=cx+((k%3)-1)*190,y=cy+(Math.floor(k/3)-1)*150;tZone({x,y,r:105,warn:1.1+j*.45,col:'#ff6020',dmg:D*1.1,kind:'nade'});});}}],
  fin:{n:'开眼',L:['吾……睁眼了。','直视吾者，皆为灰烬。'],f(e,D){const b=battle;document.querySelectorAll('canvas').forEach(c=>c.style.filter='sepia(1) saturate(3) hue-rotate(-20deg)');setTimeout(()=>document.querySelectorAll('canvas').forEach(c=>c.style.filter=''),6400);
        b.sweep7={e,a:bkAim(e)+2.6,t:0,dur:6,spd:1.15,D};e.busy=6.2;note('开眼：光束绕着它转一整圈。贴到它身边（光束够不着脚下），或者一直跑在光束前面','#ffffff');}},
  tick(e,dt,D){}},
 wanxiang:{brkHint:'七阶没有破法。它会收走你的血和招式，躲开每一道扫描线，别被装进柜子',
  atk:[{n:'万相针',f(e,D){const b=battle;for(let i=0;i<6;i++){const g=bkAim(e)+(i-2.5)*.35;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(g)*170,vy:Math.sin(g)*170,r:7,dmg:D*.4,life:5,home:1,cb:'#9ae0ff'});}}},
       {n:'藏品展',f(e,D){const b=battle;e.cl7=(e.cl7||[]).filter(m=>!m.dead);if(e.cl7.length<3&&b.time>(e._c7||0)){e._c7=b.time+9;const nm=['藏品 · 绫空的影子','藏品 · 第七号的残躯','藏品 · 墨衡的法袍'];
          for(let i=e.cl7.length;i<3;i++){const m=b3Clone(e,.03,nm[i],14);if(m)e.cl7.push(m);}}
        const o=rand(0,1);bkRing(e,12,190,D*.4,'#9ae0ff',o);for(const m of e.cl7)if(!m.dead)bkRing(m,8,170,D*.35,'#c0f0ff',o+.5);}}],
  sk:[{n:'收藏',cd:12,L:['收藏。','你的血，颜色很好看。'],f(e,D){const b=battle,p=player,sx=e.x,sy=e.y,g=bkAim(e);for(const o of [-.25,0,.25])b7Beam(sx,sy,g+o,.7,D*.4,18,1000);
        setTimeout(()=>{if(battle!==b||e.dead||b.won)return;if(!(p.dashT>0)&&[-.25,0,.25].some(o=>b3OnLine(sx,sy,g+o,p.x,p.y,40))){const n=Math.round(S.maxHp*.15);hurtRaw(Math.min(n,Math.max(0,run.hp-1)));e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.03);
          msg('被收藏了一管血！',1.6,true);addNum(e.x,e.y-e.r,'+藏品',true);}},800);}},
      {n:'变相',cd:11,L:['现在，我是你。','你的样子，我也收藏了。'],f(e,D){const b=battle,p=player;for(let i=0;i<3;i++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const g=rand(0,6.28),x=p.x+Math.cos(g)*90,y=p.y+Math.sin(g)*70;
          tZone({x,y,r:110,warn:.6,col:'#c0f0ff',dmg:D*.9,kind:'nade'});setTimeout(()=>{if(battle===b&&!e.dead){e.x=x;e.y=y;puff(x,y,16,'#9ae0ff',240,3,.4);}},600);},i*900);}},
      {n:'标本框',cd:16,L:['进柜子吧。','别动。动了，标本就不完整了。'],f(e,D){const b=battle,p=player;b.cage7={x:p.x,y:p.y,R:380,R0:380,min:150,t:0,dur:7,D};
        for(let w=0;w<4;w++)setTimeout(()=>{if(battle===b&&!e.dead&&b.cage7)bkRing({x:b.cage7.x,y:b.cage7.y+10},16,150,D*.35,'#c0f0ff',w*.3);},1500+w*1300);}}],
  ult:[{n:'万相归一',L:['场上的一切，都是我的藏品。','包括你射出去的东西。'],f(e,D){const b=battle;for(const x of b.ebul){x.home=1;x.life=Math.max(x.life||0,4);}
        for(let w=0;w<6;w++)setTimeout(()=>{if(battle===b&&!e.dead){bkRing(e,20,160,D*.4,'#9ae0ff',w*.2);for(const x of b.ebul)x.home=1;}},w*700);}},
       {n:'复刻',L:['绫空、第七号、墨衡……','都是我的藏品。一起上。'],f(e,D){const b=battle,nm=['复刻 · 绫空','复刻 · 第七号','复刻 · 墨衡'];
        for(let i=0;i<3;i++){const m=b3Clone(e,.05,nm[i],16);if(m){m.x=player.x+Math.cos(i*2.1)*320;m.y=player.y+Math.sin(i*2.1)*240;(e.cl7=e.cl7||[]).push(m);}}
        for(let w=0;w<5;w++)setTimeout(()=>{if(battle!==b||e.dead)return;for(const m of e.cl7||[])if(!m.dead){const g=bkAim(m);for(let i=-1;i<=1;i++)tnShot(m,g+i*.2,260,D*.4,'#c0f0ff');}},1000+w*1400);}}],
  fin:{n:'收藏终章',L:['最后一件藏品。','你。'],f(e,D){const b=battle;document.querySelectorAll('canvas').forEach(c=>c.style.filter='grayscale(1) brightness(1.2)');setTimeout(()=>document.querySelectorAll('canvas').forEach(c=>c.style.filter=''),6500);
        e.busy=6.2;e.inv7=6;for(let w=0;w<30;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const a=w*.37;for(let i=0;i<4;i++){const g=a+i*1.5708;tnShot(e,g,230,D*.45,'#ffffff',{r:9});}},w*200);
        note('收藏终章：6 秒内它刀枪不入，弹幕绕着它转，跟着空隙走','#ffffff');}},
  tick(e,dt,D){const b=battle,p=player,C=b.cage7;if(C){C.t+=dt;C.R=C.R0-(C.R0-C.min)*Math.min(1,C.t/4);const dx=p.x-C.x,dy=p.y-C.y,d=Math.hypot(dx,dy)||1;
    if(d>C.R-14){p.x=C.x+dx/d*(C.R-40);p.y=C.y+dy/d*(C.R-40);if(b.time>(C.hT||0)){C.hT=b.time+.5;hurtRaw(Math.min(Math.round(C.D*.35),Math.max(0,run.hp-1)));addNum(p.x,p.y-40,'柜壁',true);}}
    if(C.t>C.dur)b.cage7=null;}}},
 yaoheng:{brkHint:'七阶没有破法。看清规则：「禁令」时不能冲刺，「改判」蓄力时打够伤害打断它，「规则改写」时别打它',
  atk:[{n:'光幕',f(e,D){const p=player;for(let i=0;i<4;i++){const g=i*1.5708+rand(-.2,.2),sx=p.x+Math.cos(g)*520,sy=p.y+Math.sin(g)*380;b7Beam(sx,sy,Math.atan2(p.y-sy,p.x-sx),.8,D*.6,26,1000);}}},
       {n:'审判之光',f(e,D){const b=battle;bkRing(e,16,200,D*.45,'#ffe070',rand(0,1));for(let i=0;i<3;i++){const g=rand(0,6.28);b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(g)*150,vy:Math.sin(g)*150,r:9,dmg:D*.5,life:5,home:1,cb:'#fff0a0'});}}}],
  sk:[{n:'禁令',cd:13,L:['禁令：三阶，不许跑。','规则就是规则。'],f(e,D){const b=battle,p=player;b.ban7=5;msg('禁令：5 秒内不能冲刺！',2,true);
        for(let i=0;i<5;i++)tZone({x:p.x+rand(-220,220),y:p.y+rand(-160,160),r:85,warn:1+i*.5,col:'#ffe070',dmg:D*.75,kind:'nade'});}},
      {n:'改判',cd:15,L:['改判。','刚才那几下，不算。'],f(e,D){e.chan={t:0,dur:3.2,hp0:e.hp,y7:1};e.busy=3.4;note('改判：3 秒内打掉它 3% 生命打断，不然它回 8% 血','#ffe070');}},
      {n:'积分清零',cd:16,L:['积分清零。','从头来过吧，三阶。'],f(e,D){const b=battle,p=player;p.x=e.x+rand(-60,60);p.y=e.y+200;puff(p.x,p.y,20,'#ffe070',200,3,.5);
        for(let i=0;i<8;i++)b7Beam(p.x,p.y,i*.785,.9,D*.55,24,700);}}],
  ult:[{n:'天穹审判',L:['天穹之下，皆是被告。','宣判。'],f(e,D){const b=battle,p=player;for(let w=0;w<3;w++)setTimeout(()=>{if(battle!==b||e.dead)return;const sx=ri(0,3),sy=ri(0,2);
          for(let i=0;i<4;i++)for(let j=0;j<3;j++){if(i===sx&&j===sy)continue;tZone({x:p.x+(i-1.5)*170,y:p.y+(j-1)*150,r:88,warn:1.2,col:'#ffe070',dmg:D*.9,kind:'nade'});}},w*1700);
        note('天穹审判：每一轮只空一格，找没有光的那格','#ffe070');}},
       {n:'规则改写',L:['规则改写：从现在起，伤害即治疗。','打我啊，三阶。'],f(e,D){const b=battle;e.rev7=7;msg('规则改写：7 秒内打它会给它回血！',2.6,true);
        for(let w=0;w<6;w++)setTimeout(()=>{if(battle===b&&!e.dead)bkRing(e,16,210,D*.4,'#fff0a0',w*.3);},500+w*1000);}}],
  fin:{n:'光照之处',L:['光照之处，皆为秩序。','跪下。'],f(e,D){const b=battle;document.querySelectorAll('canvas').forEach(c=>c.style.filter='brightness(1.6) contrast(1.3)');setTimeout(()=>document.querySelectorAll('canvas').forEach(c=>c.style.filter=''),6500);
        e.busy=6.2;e.inv7=6;b.sweep7={e,a:rand(0,6.28),t:0,dur:6,spd:.9,D,two:1,col:'#fff0a0'};for(let w=0;w<10;w++)setTimeout(()=>{if(battle===b&&!e.dead)bkRing(e,12,180,D*.4,'#ffe070',w*.4);},w*600);
        note('光照之处：两道光束绕着它转，6 秒内它刀枪不入','#ffffff');}},
  tick(e,dt,D){const b=battle;const C=e.chan;if(C&&C.y7){C.t+=dt;if(e.hp<C.hp0-e.maxHp*.03){e.chan=null;e.busy=0;tStun(e,2);msg('打断了改判！',1.6,true);bkSay(e,['……驳回？','你敢驳回我的判决？']);}
      else if(C.t>=C.dur){e.chan=null;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.08);msg('改判生效：曜衡回复 8% 生命',1.8,true);addNum(e.x,e.y-e.r,'+8%',true);}}
    if(b.ban7>0){b.ban7-=dt;player.dashCd=Math.max(player.dashCd,.3);}}}});

// 七阶共用：光束旋转、黑夜、无敌、改写
function b7Upd(dt){const b=battle,p=player;if(!b)return;const e=b.boss;
  if(b.dark7){b.dark7.t+=dt;if(b.dark7.t>b.dark7.dur)b.dark7=null;}
  if(e&&e.inv7>0)e.inv7-=dt;if(e&&e.rev7>0)e.rev7-=dt;if(e&&e.ghost7>0)e.ghost7-=dt;
  const W=b.sweep7;if(W){W.t+=dt;W.a+=W.spd*dt;const E=W.e;if(!E||E.dead||W.t>W.dur){b.sweep7=null;return;}
    const d=Math.hypot(p.x-E.x,p.y-E.y);if(d>150&&!(p.dashT>0)){for(const o of W.two?[0,Math.PI]:[0]){if(b3OnLine(E.x,E.y,W.a+o,p.x,p.y,46)&&b.time>(W.hT||0)){W.hT=b.time+.35;hurt(W.D*(W.two?.9:1.6));}}}}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{const b=battle;if(b&&!b.paused&&!b.won)b7Upd(dt);b7HpFix();}catch(err){console.error(err);}};}
{const _bd=b3Draw;b3Draw=function(){_bd();const b=battle,p=player,t=b.time,e=b.boss;ctx.save();
  const W=b.sweep7;if(W&&W.e&&!W.e.dead){for(const o of W.two?[0,Math.PI]:[0]){const g=W.a+o;ctx.globalAlpha=.55+.2*Math.sin(t*20);ctx.strokeStyle=W.col||'#ffb060';ctx.lineWidth=90;ctx.beginPath();
      ctx.moveTo(W.e.x+Math.cos(g)*150,W.e.y+Math.sin(g)*150);ctx.lineTo(W.e.x+Math.cos(g)*1600,W.e.y+Math.sin(g)*1600);ctx.stroke();}
    ctx.globalAlpha=.5;ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.setLineDash([12,10]);ctx.beginPath();ctx.arc(W.e.x,W.e.y,150,0,7);ctx.stroke();ctx.setLineDash([]);}
  const C=b.cage7;if(C){ctx.globalAlpha=.85;ctx.strokeStyle='#c0f0ff';ctx.lineWidth=8;ctx.beginPath();ctx.rect(C.x-C.R,C.y-C.R*.8,C.R*2,C.R*1.6);ctx.stroke();ctx.globalAlpha=.06;ctx.fillStyle='#c0f0ff';ctx.fill();}
  if(e&&!e.dead&&(e.inv7>0||e.rev7>0)){ctx.globalAlpha=.35+.2*Math.sin(t*10);ctx.strokeStyle=e.rev7>0?'#ff4060':'#ffffff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.8,0,7);ctx.stroke();
    ctx.globalAlpha=1;ctx.font=`32px ${FP}`;ctx.textAlign='center';ctx.fillStyle=e.rev7>0?'#ff8090':'#ffffff';ctx.fillText(e.rev7>0?`别打！${e.rev7.toFixed(1)}`:'刀枪不入',e.x,e.y-e.r*2.6);}
  if(b.ban7>0){ctx.globalAlpha=1;ctx.font=`30px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe070';ctx.fillText(`禁令 · 不能冲刺 ${b.ban7.toFixed(1)}`,p.x,p.y-95);}
  if(b.dark7){const D7=b.dark7,k=Math.min(1,D7.t/.6,(D7.dur-D7.t)/.6);ctx.globalAlpha=.9*k;ctx.strokeStyle='#05030a';ctx.lineWidth=3000;ctx.beginPath();ctx.arc(p.x,p.y,D7.R+1500,0,7);ctx.stroke();}
  ctx.restore();};}
{const _dl=drawEnemyLo;drawEnemyLo=function(e,...a){if(e&&e.ghost7>0&&battle&&battle.dark7){ctx.save();ctx.globalAlpha=.12;const r=_dl.call(this,e,...a);ctx.restore();return r;}return _dl.call(this,e,...a);};}

// ---------- 第二阶段：六阶倒下，七阶下场 ----------
{const _w=winBattle;winBattle=function(){const b=battle;if(b&&!b.won&&A3()&&b.kind==='boss'&&!b.st7&&b.boss&&b.boss.b3&&!B3[b.boss.b3].b7){b.st7=1;try{start7();}catch(err){console.error(err);return _w.apply(this,arguments);}return;}return _w.apply(this,arguments);};}
{const _dc=dropChest;dropChest=function(e,boss){if(A3()&&e&&e.b3&&B3[e.b3]&&!B3[e.b3].b7)return;return _dc.apply(this,arguments);};}
function start7(){const b=battle,e0=b.boss,id=B7MAP[routeK()]||'yaoheng',D=B3[id];b.t7a=b.t7a||0;const dur=Math.max(20,b.time-(b.t6s||0)),dps=(e0?e0.maxHp:30000)/dur;b.dps6=dps;
  b.hz=[];b.ebul=[];b.lasers=[];b.lock3=null;b.hole3=null;b.scale3=null;b.chain3=null;b.jury3=null;b.flesh3=null;b.gx3=null;b.tz=[];
  for(const o of b.enemies)if(!o.dead&&o!==e0)killEnemy(o,true);b.paused=true;
  setTimeout(()=>{if(battle!==b)return;dialog(D.pre,()=>{if(battle!==b)return;b.paused=false;player.needRelease=true;const p=spawnPos(380),f=DF(b.floor);
    const e=mkChampLike(D.cfg,D.hp,p.x,p.y,{b3:id,b7:1,mass:999,dmg:34,adm:(34+f*.75)*1.3,xp:0,name:D.n,title:D.n,sub:D.sub,noChest:false});
    b.enemies.push(e);b.boss=e;b.t7s=b.time;shake(22);fxSpr('ring',e.x,e.y,5,14);puff(e.x,e.y,60,D.cfg.col,360,6,.8);sfx('boom');msg('七阶 · '+D.short+' 亲自下场',3.4,true);
    dm(['【全场】七阶下场了？？','【六阶】天穹环三百年没见过七阶出手','【赌坊】停盘！停盘！','【地球】飞雨！！'],4);
    setTimeout(()=>{if(battle===b&&!e.dead){const K=B3K[id];note(`七阶招式 · 攻击「${K.atk[0].n}」「${K.atk[1].n}」 · 技能「${K.sk.map(s=>s.n).join('」「')}」 · 绝技「${K.ult[0].n}」「${K.ult[1].n}」「${K.fin.n}」`,D.cfg.col);
      setTimeout(()=>{if(battle===b&&!e.dead)note(K.brkHint,'#ffb030');},2600);}},3400);});},900);}
// 七阶血量按你打六阶时的输出来定
function b7HpFix(){const b=battle;if(!b)return;const e=b.boss;if(!e||!e.b7||!e._pw||e._hp7)return;e._hp7=1;
  const want=Math.round(Math.max(e.maxHp,(b.dps6||0)*70));const k=want/e.maxHp;e.maxHp=want;e.hp=Math.round(e.hp*k);}
{const _bs=boss3Start;boss3Start=function(){const r=_bs.apply(this,arguments);try{battle.t6s=battle.time;}catch(_){}return r;};}
{const _ts=tSpec;tSpec=function(e){if(e&&e.b7)return ['S','S','S','S','S','S','S','S','A','A'];return _ts(e);};}
{const _tt=tTopId;tTopId=function(e){if(e&&e.b7)return null;return _tt(e);};}
// 打赢七阶：先放它的台词，再走原来的结局
{const _bw=boss3Win;boss3Win=function(){const b=battle,e=b&&b.boss;if(e&&e.b7&&!b._w7){b._w7=1;state='story';b.paused=true;const D=B3[e.b3];return dialog(D.win,()=>_bw.apply(this,arguments));}return _bw.apply(this,arguments);};}

// ---------- 替身阵：首领每掉一段血，就躲进替身里；先打掉替身才能继续伤它本体（多出来的伤害不会溢出） ----------
function subGates(e){const b=battle;if(!b||!e||e.mir3||e.sub7)return null;if(e.b7)return [.8,.6,.4,.2];if(e===b.boss)return [.66,.33];return null;}
function subStart(e){const b=battle,n=e.b7?4:3,D=e.adm||30,nm=e.b7?'替身 · '+B3[e.b3].short:'替身';e.subOn={t:0,dur:14,L:[]};e.busy=Math.max(e.busy||0,.6);
  for(let i=0;i<n;i++){let m=null;try{m=e.b3?b3Clone(e,e.b7?.035:.03,nm,30):tnClone(e.cfg&&e.cfg.ab&&e.cfg.ab.length?e:Object.assign({},e,{cfg:{...(e.cfg||{k:e.sk||'e_shade',n:nm,sc:1.6,r:30,spd:100,col:'#ffe080'}),ab:['triple','charge']}}),.03,nm);}catch(err){console.error(err);}if(!m)continue;m.sub7=1;m.tal=[];m._bkLife=null;m.dmg=0;m.noChest=true;
    const g=i/n*6.283+rand(0,.5);m.x=e.x+Math.cos(g)*260;m.y=e.y+Math.sin(g)*190;e.subOn.L.push(m);puff(m.x,m.y,14,'#ffe080',200,3,.4);}
  shake(12);sfx('boom');msg(`${e.b3?B3[e.b3].short:(e.title||'首领')} · 替身阵！先打掉替身`,2.6,true);
  bkSay(e,e.b7?['你打到的，只是我的替身之一。','找吧。找到我之前，你会先死。']:['替身。','你以为你打中的，是我？']);
  note('替身阵：本体刀枪不入，每 3 秒和一个替身换位。打掉全部替身，本体会被震晕；14 秒内没打完，剩下的替身会自爆，本体回血','#ffe080');}
function subUpd(dt){const b=battle;if(!b)return;for(const e of b.enemies){const S0=e.subOn;if(!S0||e.dead)continue;S0.t+=dt;const live=S0.L.filter(m=>!m.dead);
    if(!live.length){e.subOn=null;tStun(e,3);msg('替身全灭！本体露出破绽',2.2,true);b.flashes.push({x:e.x,y:e.y,r:400,col:'#ffe080',life:.3,max:.3});continue;}
    S0.sw=(S0.sw??3)-dt;if(S0.sw<=0){S0.sw=3;const m=pick(live),x=e.x,y=e.y;e.x=m.x;e.y=m.y;m.x=x;m.y=y;puff(e.x,e.y,10,'#ffe080',160,2,.3);}
    S0.sh=(S0.sh??1.6)-dt;if(S0.sh<=0){S0.sh=2.2;for(const m of live)bkRing(m,8,170,(e.adm||30)*.3,'#ffe080',rand(0,1));}
    if(S0.t>S0.dur){for(const m of live){b.flashes.push({x:m.x,y:m.y,r:200,col:'#ff9040',life:.3,max:.3});if(Math.hypot(player.x-m.x,player.y-m.y)<220)hurt((e.adm||30)*.8);killEnemy(m,true);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.03);}
      msg(`替身自爆！本体回复 ${live.length*3}% 生命`,2.2,true);e.subOn=null;}}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{const b=battle;if(b&&!b.paused&&!b.won)subUpd(dt);}catch(err){console.error(err);}};}
{const _bd=b3Draw;b3Draw=function(){_bd();const b=battle,t=b.time;ctx.save();for(const e of b.enemies){if(e.dead)continue;
    if(e.subOn){ctx.globalAlpha=.55+.25*Math.sin(t*8);ctx.strokeStyle='#ffe080';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.9,0,7);ctx.stroke();
      ctx.globalAlpha=1;ctx.font=`30px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#ffe080';ctx.fillText(`替身阵 ${Math.max(0,e.subOn.dur-e.subOn.t).toFixed(0)}`,e.x,e.y-e.r*2.7);}
    if(e.sub7){ctx.globalAlpha=.9;ctx.font=`26px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#fff0b0';ctx.fillText('替身',e.x,e.y-e.r*2.2);}}ctx.restore();};}
// 本体：替身阵中免伤；七阶的无敌和“规则改写”
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){if(!e||e.dead)return _de.call(this,e,base,...rest);const G=subGates(e);if(!G&&!e.b7)return _de.call(this,e,base,...rest);
  if(e.inv7>0||e.subOn){if(Math.random()<.3)addNum(e.x,e.y-e.r,e.subOn?'替身':'无效',false);return;}
  const hp0=e.hp,BIG=1e9;e.hp+=BIG;_de.call(this,e,base,...rest);if(e.dead)return;const lost=Math.max(0,hp0+BIG-e.hp);
  if(e.rev7>0){e.hp=Math.min(e.maxHp,hp0+lost*.5);if(Math.random()<.2)addNum(e.x,e.y-e.r,'+回血',true);return;}
  e.hp=hp0-lost;e.gi=e.gi||0;
  if(G&&e.gi<G.length&&e.hp<=e.maxHp*G[e.gi]){e.hp=Math.max(1,Math.round(e.maxHp*G[e.gi]));e.gi++;subStart(e);return;}
  if(e.hp<=0){e.hp=0;killEnemy(e);}};}
