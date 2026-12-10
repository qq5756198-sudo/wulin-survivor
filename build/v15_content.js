// ================= v15：怪物加血、文明绝技、嗜血变身 =================
// ---- 全体怪物生命 +30% ----
function hp15(){const b=battle;for(const e of b.enemies){if(e._h15||e.dead)continue;e._h15=1;if(e.child)continue;e.hp*=1.3;e.maxHp*=1.3;}}

// ---- 场景异种和精英：所属文明的专属绝技 ----
const CIV={ // 场景序号 -> [文明, 绝技]
  ch1:['噬星族','熔核坍缩'],ch2:['噬星族','虫潮吞天'],ch3:['菌语族','孢语迷心'],ch10:['暗河蜥族','暗潮漩涡'],ch4:['噬星虫匪','轨道轰炸'],
  ch11:['赤岩游骑','万箭齐发'],ch5:['岩甲族','岩甲共振'],ch6:['霜裔族','极寒领域'],ch12:['霜裔族','冰封千里'],ch7:['四阶舰队','电磁脉冲'],
  ch13:['四阶舰队','轨道激光'],ch8:['赤鳞族','赤鳞拔刀斩'],ch14:['母舰根须','根须缠绕'],ch9:['噬星族','虫后之卵'],mantis:['噬星族','虫潮吞天|虫后之卵']};
const CIVD={熔核坍缩:'把你往它身边吸，然后炸开两圈火浪',虫潮吞天:'虫群从四面八方围上来',孢语迷心:'踩进孢子雾会让你方向颠倒 3 秒',暗潮漩涡:'脚下生出漩涡，把你往中心拽',
  轨道轰炸:'三排货舱从天上砸下来',万箭齐发:'大片箭雨，只有一块空地',岩甲共振:'披上岩壳几乎不掉血，同时震出三圈石浪',极寒领域:'寒气笼罩，你的移速减半 4 秒',
  冰封千里:'一圈冰锥从远处向你合拢',电磁脉冲:'你的武功停摆 2.5 秒',轨道激光:'三道激光扫过来',赤鳞拔刀斩:'瞬移到你身后连斩三刀',根须缠绕:'根须追着你钻出地面，被缠住会定身',虫后之卵:'产下四颗卵，4 秒内不打碎就孵出爆虫'};
function civOf(e){const c=CIV[e.champ?e.cfg.k:e.type];return c?{civ:c[0],sk:pick(c[1].split('|'))}:null;}
function updCiv(dt){const b=battle,p=player;
  for(const e of b.enemies){if(e.dead||!(e.champ||e===b.elite))continue;
    if(e.cvNext==null){e.cvNext=b.time+4;}
    if(!e.cvCast&&b.time>e.cvNext){const c=civOf(e);if(!c)continue;e.cvCast={...c,t:0,wind:1.1};e.cvShow=b.time+2.2;e.cvLbl=`${c.civ}绝技 · ${c.sk}`;sfx('boom');
      if(!run.cvSeen)run.cvSeen={};if(!run.cvSeen[c.sk]){run.cvSeen[c.sk]=1;note(`${c.civ}绝技「${c.sk}」：${CIVD[c.sk]}`,'#ff9a72');}civWind(e,c.sk);}
    if(e.cvCast){const c=e.cvCast;c.t+=dt;e.vx*=.8;e.vy*=.8;if(c.t>=c.wind){e.cvCast=null;e.cvNext=b.time+(e.rage?7:10);civExec(e,c.sk);}}}
  // 持续效果
  b.cv=(b.cv||[]).filter(z=>{z.t+=dt;const d=Math.hypot(p.x-z.x,(p.y-z.y));
    if(z.k==='pull'){if(z.t<z.dur){const l=d||1;p.x+=(z.x-p.x)/l*130*dt;p.y+=(z.y-p.y)/l*130*dt;}else if(!z.done){z.done=true;for(let w=0;w<2;w++)b.hz.push({k:'wave',x:z.x,y:z.y,r:0,t:-w*.35,v:300,R:420,dmg:z.dmg,col:'#ff8a3a'});shake(12);sfx('boom');}return z.t<z.dur+.2;}
    if(z.k==='spore'){if(z.t>=z.land&&!z.done){z.done=true;puff(z.x,z.y,30,'#c080ff',200,4,.6);if(d<z.r){b.confT=b.time+3;note('孢子入脑：方向颠倒 3 秒','#c080ff');hurt(Math.round(z.dmg*.5));}}return z.t<z.land+.4;}
    if(z.k==='vortex'){if(z.t>.6&&z.t<z.dur){const l=d||1;if(d<z.r){p.x+=(z.x-p.x)/l*95*dt;p.y+=(z.y-p.y)/l*95*dt;}if(d<44&&(z.hit=(z.hit||0)-dt)<=0){z.hit=.5;hurt(Math.round(z.dmg*.6));}}return z.t<z.dur;}
    if(z.k==='frost'){if(z.t<z.dur&&d<z.r)b.slowT15=b.time+.2;return z.t<z.dur;}
    if(z.k==='root'){if(z.t>=z.land&&!z.done){z.done=true;puff(z.x,z.y,16,'#8a5a3a',220,3,.5);fxSpr('dust',z.x,z.y+10,1.6,20);if(d<z.r){b.rootT=b.time+1.2;b.rootX=p.x;b.rootY=p.y;hurt(Math.round(z.dmg*.7));}}return z.t<z.land+.4;}
    if(z.k==='egg'){const e=z.e;if(e.dead)return false;if(z.t>=4){e.dead=true;b.enemies=b.enemies.filter(o=>o!==e);puff(e.x,e.y,20,'#a0ff50',220,3,.5);for(let i=0;i<3;i++){const m=spawnEnemy('burster',e.x+rand(-20,20),e.y+rand(-20,20));m.born=b.time;}return false;}return true;}
    if(z.k==='slash'){if(z.t>=z.at&&!z.done){z.done=true;const e=z.e;if(e.dead)return false;const a=rand(0,6.28);puff(e.x,e.y,12,'#ff5040',200,3,.4);e.x=p.x-Math.cos(a)*130;e.y=p.y-Math.sin(a)*130;
      e.act='exec';e.ab='charge';e.actT=.32;e.ax=p.x-e.x;e.ay=p.y-e.y;puff(e.x,e.y,12,'#ff5040',200,3,.4);fxSpr('claw',e.x,e.y-10,1.6,22,false);sfx('dash');}return !z.done;}
    if(z.k==='safe')return z.t<z.dur;
    if(z.k==='armor'){if(z.t>=z.dur){z.e.armor=z.old;return false;}return true;}
    return false;});
  if(b.rootT>b.time){p.x=b.rootX;p.y=b.rootY;}
  else if(b.slowT15>b.time){p.x-=p.vx*dt*.5;p.y-=p.vy*dt*.5;}
  if(b.confT>b.time){p.x-=p.vx*dt*2;p.y-=p.vy*dt*2;}}
function civWind(e,sk){const b=battle,p=player,D=e.adm||e.dmg||16;b.cv=b.cv||[];b.hz=b.hz||[];
  if(sk==='孢语迷心')b.cv.push({k:'spore',x:p.x,y:p.y,r:110,t:0,land:1.3,dmg:D});
  if(sk==='根须缠绕')for(let i=0;i<5;i++)b.cv.push({k:'root',x:p.x+p.vx*.25*i,y:p.y+p.vy*.25*i,r:46,t:-i*.3,land:.9,dmg:D});
  if(sk==='轨道激光'){const a0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=-1;i<=1;i++)b.lasers.push({x:e.x,y:e.y,ang:a0+i*.5,t:0,warn:1.2,fire:.4,len:1100,w:30,dmg:Math.round(D*1.4),hit:false});}
  if(sk==='轨道轰炸'){const a=Math.atan2(p.vy||1,p.vx||0),nx=-Math.sin(a),ny=Math.cos(a);for(let r=-1;r<=1;r++)for(let i=-3;i<=3;i++)b.hz.push({k:'bomb',sx:e.x,sy:e.y-200,x:p.x+nx*i*70+Math.cos(a)*r*120,y:p.y+ny*i*70+Math.sin(a)*r*120,r:52,t:-(r+1)*.25,land:1.3,dmg:D});}
  if(sk==='万箭齐发'){const sa=rand(0,6.28),sx=p.x+Math.cos(sa)*130,sy=p.y+Math.sin(sa)*130;for(let i=0;i<34;i++){const a=rand(0,6.28),r=Math.sqrt(Math.random())*280,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(Math.hypot(x-sx,y-sy)<90)continue;b.hz.push({k:'bomb',sx:x,sy:y-260,x,y,r:40,t:-rand(0,.5),land:1.3,dmg:Math.round(D*.7)});}
    b.cv.push({k:'safe',x:sx,y:sy,r:90,t:0,dur:2});}
}
function civExec(e,sk){const b=battle,p=player,D=e.adm||e.dmg||16;b.cv=b.cv||[];b.hz=b.hz||[];shake(8);
  switch(sk){
  case '熔核坍缩':b.cv.push({k:'pull',x:e.x,y:e.y,t:0,dur:1.4,dmg:D});break;
  case '虫潮吞天':for(let i=0;i<16;i++){const a=i/16*6.28,m=spawnEnemy('swarm',p.x+Math.cos(a)*330,p.y+Math.sin(a)*330);m.spd*=1.5;m.born=b.time;}break;
  case '暗潮漩涡':b.cv.push({k:'vortex',x:p.x,y:p.y,r:200,t:0,dur:4.5,dmg:D});break;
  case '岩甲共振':b.cv.push({k:'armor',e,old:e.armor,t:0,dur:2.6});e.armor=.12;for(let w=0;w<3;w++)b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:-w*.5,v:260,R:460,dmg:D,col:'#c8c0e0'});sfx('boom');break;
  case '极寒领域':b.cv.push({k:'frost',x:e.x,y:e.y,r:320,t:0,dur:4});for(let i=-3;i<=3;i++){const a=Math.atan2(p.y-e.y,p.x-e.x)+i*.15;b.ebul.push({x:e.x,y:e.y-14,vx:Math.cos(a)*300,vy:Math.sin(a)*300,r:7,dmg:Math.round(D*.6),life:2.6,cb:'#bfefff'});}break;
  case '冰封千里':for(let i=0;i<26;i++){const a=i/26*6.28,x=p.x+Math.cos(a)*360,y=p.y+Math.sin(a)*360;b.ebul.push({x,y,vx:-Math.cos(a)*160,vy:-Math.sin(a)*160,r:7,dmg:Math.round(D*.7),life:2.6,cb:'#bfe8ff'});}break;
  case '电磁脉冲':b.empT=b.time+2.5;b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:700,life:.5,max:.5,col:'rgba(96,255,240,'});note('武功被电磁脉冲压住了 2.5 秒','#60fff0');sfx('boom');break;
  case '赤鳞拔刀斩':for(let i=0;i<3;i++)b.cv.push({k:'slash',e,t:-i*.55,at:0});break;
  case '虫后之卵':for(let i=0;i<4;i++){const a=i/4*6.28+.4,m=spawnEnemy('shell',e.x+Math.cos(a)*90,e.y+Math.sin(a)*90);m.spd=0;m.hp=m.maxHp=60+DF(b.floor)*14;m.egg=true;m.xp=1;m._h15=1;m.sc=1.3;b.cv.push({k:'egg',e:m,x:m.x,y:m.y,t:0});}break;
  }}
// 电磁脉冲：武功停摆
{const _us=updateSkills;updateSkills=function(dt){const b=battle;if(b&&b.empT>b.time)return;return _us(dt);};}
function drawCiv(){const b=battle,t=b.time;if(!b.cv)return;
  for(const z of b.cv){const c=w2l(z.x,z.y),R=(z.r||40)/WU;
    const ring=(col,a,rr)=>{EC.strokeStyle=col;EC.globalAlpha=a;EC.lineWidth=1;EC.beginPath();EC.ellipse(c.x+.5,c.y+.5,rr,rr*.55,0,0,7);EC.stroke();EC.globalAlpha=1;};
    if(z.k==='spore'||z.k==='root'){if(z.t<0)continue;const k=Math.min(1,z.t/z.land);glow(c.x,c.y,R,z.k==='spore'?'#c080ff':'#8a5a3a',.35);ring(z.k==='spore'?'#e0b0ff':'#c89060',.9,R);ring(z.k==='spore'?'#e0b0ff':'#c89060',.7,R*k);}
    if(z.k==='vortex'){glow(c.x,c.y,R,'#3080ff',.35);for(let i=0;i<3;i++)ring('#80c0ff',.6,R*((t*.8+i/3)%1));}
    if(z.k==='frost'){glow(c.x,c.y,R,'#a0e0ff',.22);ring('#d0f0ff',.6,R);}
    if(z.k==='pull'){glow(c.x,c.y,60/WU,'#ff8a3a',.7);for(let i=0;i<3;i++)ring('#ffb070',.7,(1-((t*1.5+i/3)%1))*300/WU);}
    if(z.k==='safe'&&z.t<z.dur){ring('#7fe8c4',.9,R);glow(c.x,c.y,R,'#7fe8c4',.18);}
    if(z.k==='egg'){const k=z.t/4;glow(c.x,c.y-6,(14+k*10)/WU*2,'#a0ff50',.35+.3*Math.sin(t*(6+k*14)));}}
  if(b.empT>t){const q=w2l(player.x,player.y);glow(q.x,q.y-10,22,'#60fff0',.4+.3*Math.random());}
  if(b.rootT>t){const q=w2l(player.x,player.y);ring0(q,'#c89060');}}
function ring0(q,col){EC.strokeStyle=col;EC.lineWidth=1;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,10,4,0,0,7);EC.stroke();}

// ---- 嗜血变身：随机化身一位高手 5 秒 ----
const MORPH={xianglong:['乔峰','#ffc040','降龙十八掌 · 亢龙有悔'],dugu:['令狐冲','#8ad0ff','独孤九剑 · 破尽万法'],tanzhi:['黄药师','#7fffd0','弹指神通 · 漫天星雨'],hama:['欧阳锋','#a0ff60','蛤蟆功 · 逆转经脉'],
  yunv:['小龙女','#e8f4ff','玉女素心剑 · 万剑归宗'],qiankun:['张无忌','#c0a0ff','乾坤大挪移 · 第七层'],jiuyang:['觉远大师','#ff9a3c','九阳神功 · 金刚不坏'],lingbo:['无崖子','#9affe0','凌波微步 · 逍遥游'],
  yiyang:['一灯大师','#ffd860','一阳指 · 先天功'],liumai:['段誉','#9affe0','六脉神剑 · 六脉齐发'],taiji:['张三丰','#e8e0ff','太极拳 · 四两拨千斤'],zhemei:['虚竹','#96ffd2','天山折梅手 · 生死符'],
  bangfa:['洪七公','#78dc6e','打狗棒法 · 天下无狗'],jiuyin:['梅超风','#c080ff','九阴白骨爪 · 摧心掌'],xixing:['任我行','#9a6aff','吸星大法 · 吸尽八荒'],anran:['杨过','#ffb070','黯然销魂掌 · 魂断']};
function ultFire(){const b=battle,p=player;b.ult=0;const id=pick(Object.keys(MORPH)),m=MORPH[id];
  b.morph={id,t:0,dur:5,fire:0,n:m[0],col:m[1],move:m[2]};stampFx(m[0]);shake(18);b.hitstop=.25;sfx('boom');p.inv=Math.max(p.inv,.6);
  b.flashes.push({x:p.x,y:p.y,r:900,col:m[1],life:.4,max:.4});b.parts.push({ring:true,x:p.x,y:p.y,r:20,R:620,life:.6,max:.6,col:hexA(m[1])});
  for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-p.x,e.y-p.y)<260)dmgEnemy(e,60+DF(b.floor)*10,e.x-p.x,e.y-p.y,500);
  note(`嗜血变身 · 化身${m[0]}：${m[2]}`,m[1]);dm(['【议长席】……这是谁？','【赤鳞】他变成另一个人了！','【五阶】能量读数爆表','【禾星】大哥又换人了！',`【全场】${m[0]}！${m[0]}！`],4);
  if(!run.ultSeen){run.ultSeen=true;council('白昼议长','……那不是他。那是地球几百年前的人。查。');}}
function hexA(h){const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},`;}
function updMorph(dt){const b=battle,p=player,M=b.morph;if(!M)return;M.t+=dt;if(M.t>=M.dur||b.won){b.morph=null;note('变身结束','#a8a2c0');return;}
  M.fire-=dt;if(Math.random()<.5)b.ghosts.push({x:p.x,y:p.y,fx:p.fx,life:.25});
  if(Math.random()<.7)b.parts.push({x:p.x+rand(-26,26),y:p.y+rand(-10,20),vx:rand(-20,20),vy:-rand(60,140),life:.7,max:.7,size:rand(2,3.5),col:Math.random()<.6?M.col:'#ffffff'});
  if((M.pulse=(M.pulse||0)-dt)<=0){M.pulse=.5;b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:160,life:.4,max:.4,col:hexA(M.col)});}
  if(M.fire>0)return;const id=M.id,W2=2.6;
  if(id==='yunv'){M.fire=.22;M.a=(M.a||0)+.35;for(let i=0;i<8;i++){const a=M.a+i/8*6.28;withLvm(W2,()=>b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:7,dmg:30,life:.7,pierce:3,col:'#e8f4ff'})));}sfx('slash');return;}
  if(id==='jiuyang'){M.fire=.4;withLvm(W2,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:230*S.area,dmg:46,knock:380,delay:.05})));run.hp=Math.min(S.maxHp,run.hp+2);return;}
  if(id==='lingbo'){M.fire=.12;const e=nearest(p.x,p.y,420);const x=e?e.x:p.x+rand(-120,120),y=e?e.y:p.y+rand(-90,90);withLvm(W2,()=>b.atks.push(A_image({x,y,fx:p.fx,R:70*S.area,dmg:34})));return;}
  if(id==='taiji'){M.fire=.45;withLvm(W2*1.6,()=>taijiPulse0(5));return;}
  const cd=withLvm(lvMul(5)*W2,()=>fireSkill0(id,5));M.fire=Math.max(.12,(cd||1)*.22);}
function v15Kill(e,noDrop){const b=battle;if(b&&b.morph&&!noDrop){run.hp=Math.min(S.maxHp,run.hp+1);if(Math.random()<.3)addNum(player.x,player.y-44,'+1',false);}}
function drawMorphGlow(){const b=battle,M=b&&b.morph;if(!M)return;const q=w2l(player.x,player.y),k=1-Math.max(0,M.t-M.dur+.6)/.6;
  glow(q.x,q.y-12,(46+Math.sin(b.time*10)*6)*k,M.col,.75*k);glow(q.x,q.y-12,16*k,'#ffffff',.6*k);}
function drawHUD15(){const b=battle;if(!b||state!=='battle')return;const F=hudF(),Z=F/24;
  for(const e of b.enemies)if(!e.dead&&e.cvShow>b.time&&e._q){const x=e._q.x*PX,y=e._q.top*PX-14*Z,a=Math.min(1,(e.cvShow-b.time)*2);SC.globalAlpha=a;txt(e.cvLbl,x,y,F,'#ff9a72','center');SC.globalAlpha=1;}
  const M=b.morph;if(M){const g=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,hexA(M.col)+'.28)');SC.fillStyle=g;SC.fillRect(0,0,W,H);
    const q=w2l(player.x,player.y);txt(`${M.n} · ${Math.max(0,M.dur-M.t).toFixed(1)}`,q.x*PX,(q.y-62)*PX,F,M.col,'center');}}

function updV15(dt){hp15();updCiv(dt);updMorph(dt);}
