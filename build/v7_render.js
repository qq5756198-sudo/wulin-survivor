
// ===== v7 美术升级 =====
// 世界坐标下画精灵（发光层 / 世界层都按 1 像素格对齐）
function wspr(key,i,x,y,sc,rot,al,flip){const s=SPR[key];if(!s)return;const n=s.n,f=s.fr[((Math.floor(i)%n)+n)%n],w=s.fw*WU*(sc||1),h=s.fh*WU*(sc||1);
  ctx.save();ctx.globalAlpha=al==null?1:al;ctx.translate(Math.round(x/WU)*WU,Math.round(y/WU)*WU);if(rot)ctx.rotate(rot);if(flip)ctx.scale(-1,1);ctx.drawImage(f,-w/2,-h/2,w,h);ctx.restore();}
function redOf(s,i){if(!s._r)s._r=[];return s._r[i]||(s._r[i]=tint(s.fr[i],'#ff5a5a'));}
// 楼层配色：1-3 层夜紫，4-6 层青灰，7-9 层赤红，精英偏血色，首领深紫红
function floorTheme(b){if(b.kind==='boss')return {amb:'#8a6aa0',tint:'rgba(90,10,60,.18)',fog:'#b070ff',ember:'#ff70c0'};
  if(b.kind==='elite')return {amb:'#9a7890',tint:'rgba(120,10,30,.14)',fog:'#ff7a8a',ember:'#ff9a6a'};
  if(b.floor>=7)return {amb:'#a08090',tint:'rgba(110,30,20,.12)',fog:'#ffa080',ember:'#ffb070'};
  if(b.floor>=4)return {amb:'#78a0ac',tint:'rgba(10,70,80,.12)',fog:'#80f0e0',ember:'#a0fff0'};
  return {amb:'#8088b0',tint:'rgba(30,20,80,.10)',fog:'#b0a0ff',ember:'#c8b0ff'};}
// 地面色调 + 首领祭坛法阵
function drawFloorTheme(){const b=battle,th=floorTheme(b);AMBIENT=th.amb;LC.fillStyle=th.tint;LC.fillRect(0,0,LW,LH);
  if(b.kind==='boss'){const q=w2l(0,0),t=b.time;LC.save();LC.translate(q.x,q.y);LC.scale(1,.55);LC.strokeStyle='rgba(150,60,200,.55)';LC.lineWidth=1;
    for(const r of [150,138,96]){LC.beginPath();LC.arc(0,0,r,0,7);LC.stroke();}
    LC.rotate(t*.05);LC.beginPath();for(let i=0;i<=5;i++){const a=i*Math.PI*4/5-Math.PI/2;LC[i?'lineTo':'moveTo'](Math.cos(a)*138,Math.sin(a)*138);}LC.stroke();
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;LC.fillStyle='rgba(200,120,255,.6)';LC.fillRect(Math.round(Math.cos(a)*144)-1,Math.round(Math.sin(a)*144)-1,3,3);}LC.restore();}}
// 雾与飘尘（盖在光照之后，发光层上）
function drawFog(){const b=battle,s=SPR.fx_fog;if(!s)return;const th=floorTheme(b),t=b.time;EC.globalAlpha=.035;
  const ox=((-CX*.5+t*6)%s.fw+s.fw)%s.fw,oy=((-CY*.5+t*2)%s.fh+s.fh)%s.fh;
  EC.globalAlpha=1;
  if(!b._emb)b._emb=Array.from({length:36},()=>({x:Math.random(),y:Math.random(),v:.3+Math.random()*.7,p:Math.random()*6}));
  EC.fillStyle=th.ember;for(const e of b._emb){const x=((e.x*LW-CX*.2+Math.sin(t*.7+e.p)*6)%LW+LW)%LW,y=((e.y*LH-t*8*e.v-CY*.2)%LH+LH)%LH;EC.globalAlpha=.25+.35*Math.abs(Math.sin(t*1.5+e.p));EC.fillRect(Math.round(x),Math.round(y),1,1);}EC.globalAlpha=1;}
// 招式新画法：按 kind 替换原来的矢量绘制
const ART={
  palm(o){const k=o.t/o.life,a=Math.atan2(o.vy,o.vx),sc=Math.max(.7,o.r/18);if(o.dmg===0){o.d();return;}
    for(let j=3;j>=1;j--)wspr('fx_energy',o.t*14-j,o.x-o.vx*.025*j,o.y-o.vy*.025*j,sc*(1-j*.15),a,.1*(1-k));
    wspr('fx_energy',o.t*14,o.x,o.y,sc,a,.6*clamp(1.3-k*1.1,0,1));},
  bolt(o){ctx.strokeStyle='rgba(120,255,210,.5)';ctx.lineWidth=2;if(o.trail.length>1){ctx.beginPath();ctx.moveTo(o.trail[0][0],o.trail[0][1]);for(const q of o.trail)ctx.lineTo(q[0],q[1]);ctx.stroke();}
    wspr('fx_rock',o.t*16,o.x,o.y,o.r>5?1.2:1,Math.atan2(o.vy,o.vx));},
  ring(o){if(o.t<0){const k=-o.t/o.delay;wspr('fx_ring',3-k*3,player.x,player.y+6,1+k*2,0,.8);return;}
    const k=o.t/.45;wspr('fx_ring',k*5,o.x,o.y+6,o.rr/16/WU*1.05,0,1-k*.6);wspr('fx_dust',k*10,o.x,o.y+20,o.rr/30/WU*1.4,0,.8*(1-k));},
  vortex(o){const k=o.t/o.life,al=Math.min(1,o.t*5,(1-k)*4);ctx.save();ctx.globalAlpha=al*.5;ctx.fillStyle='#1a1040';ctx.beginPath();ctx.ellipse(o.x,o.y,o.R*.5,o.R*.4,0,0,7);ctx.fill();ctx.restore();
    for(let i=0;i<3;i++){const a=o.t*5+i*2.09;wspr('fx_spiritw',o.t*10+i,o.x+Math.cos(a)*o.R*.45,o.y+Math.sin(a)*o.R*.36,o.R/48/WU*1.6,a+Math.PI/2,al);}
    wspr('fx_circlep',2+Math.sin(o.t*6),o.x,o.y,o.R/16/WU*1.1,0,al*.6);},
};
function drawAtk(a){const f=ART[a.kind];if(f)f(a);else a.d();}
// 玉女素心剑：真正的小飞剑
function drawOrbs(){const b=battle,p=player;if(!b.orbs)return;for(const o of b.orbs){ctx.strokeStyle='rgba(180,220,255,.2)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(p.x,p.y-6,72*S.area,72*S.area*.85,0,o.a-.5,o.a);ctx.stroke();
  wspr('ico_flysword',0,o.x,o.y,1.3,o.a+Math.PI,1);}}
// 首领护盾：六边形能量罩
function drawShield(e,t){const r=e.r*1.7;ctx.save();ctx.translate(e.x,e.y);ctx.fillStyle=`rgba(80,170,255,${.08+Math.sin(t*6)*.03})`;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.clip();ctx.strokeStyle='rgba(140,215,255,.35)';ctx.lineWidth=2;const hs=22;
  for(let gy=-r;gy<r;gy+=hs*1.5)for(let gx=-r;gx<r;gx+=hs*1.732){const ox=gx+((Math.round(gy/(hs*1.5))&1)?hs*.866:0);const d=Math.hypot(ox,gy)/r;ctx.globalAlpha=.25+.75*d*d*(.6+.4*Math.sin(t*4-d*6));
    ctx.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;ctx.lineTo(ox+Math.cos(a)*hs*.55,gy+Math.sin(a)*hs*.55);}ctx.closePath();ctx.stroke();}
  ctx.restore();ctx.strokeStyle='rgba(170,230,255,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(e.x,e.y,r,0,7);ctx.stroke();}
// 首领魔弹
function drawBossBullets(){const b=battle;for(const bl of b.ebul){if(!bl.boss||bl.own)continue;wspr('pj_boss',b.time*12+bl.x*.1,bl.x,bl.y,.9,Math.atan2(bl.vy,bl.vx)+Math.PI,1);}}
// 精英：脚下血色光环
function drawEliteAura(){const b=battle,e=b.elite;if(!e||e.dead||!e._q)return;const q=e._q,t=b.time;EC.globalAlpha=.6;EC.strokeStyle='#ff3040';EC.lineWidth=1;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,22+Math.sin(t*4)*2,7,0,0,7);EC.stroke();EC.globalAlpha=1;
  if(Math.random()<.4)b.parts.push({x:e.x+rand(-20,20),y:e.y+rand(-6,20),vx:0,vy:-rand(30,70),life:.7,max:.7,size:rand(2,3),col:'#ff4060'});}
// 主角：第三刀大月牙、出掌手上的金光、奔跑扬尘
function drawHeroExtra(){const b=battle,p=player,q=p._q;if(!q||!p._spr)return;const [s,i,flip,ci]=p._spr,dir=flip?-1:1;
  if(p.pose&&ci===2){const k=p.pose.t/p.pose.dur;if(k>.55){const cr=SPR.fx_crescent,fi=k<.8?0:1;EC.save();EC.globalAlpha=1-(k-.55)*1.6;EC.translate(q.x,q.y-34);EC.scale(dir*.9,.9);EC.drawImage(cr.fr[fi],-4,-cr.fh/2);EC.restore();EC.globalAlpha=1;}}
  if(p.pose&&(p.pose.type==='palm'||p.pose.type==='toad')){const k=p.pose.t/p.pose.dur;glow(q.x+dir*12,q.y-28,6+4*Math.sin(k*Math.PI),p.pose.type==='palm'?'#ffc040':'#60ff90',.4*Math.sin(k*Math.PI));}
  const sp=Math.hypot(p.vx,p.vy);if(sp>60&&!p.dashT&&b.time-(p._dt||0)>.26){p._dt=b.time;fxSpr('dust',p.x-dir*6,p.y+28,.5,22);}}
