
// ===== v13：小提示上移、宝箱发光指引、武功不设上限、20 种场景小怪 =====
const MAXSK=99;
// ---------- 屏幕上方的小提示（替代屏幕中央的大字） ----------
function note(t,col){const b=battle;if(!b)return;const L0=b.notes||(b.notes=[]);L0.push({t,col:col||'#ffe08a',life:2.6});if(L0.length>3)L0.shift();}

// ---------- 20 种场景小怪 ----------
// base：沿用的行为骨架；tr：特性；sc：出现的场景序号（见 SCENES）
const MONS=[
  {k:'m_ember',n:'余烬精',base:'burster',sc:[0,1,4],tr:'firepool',d:'炸开后留下一摊火',col:'#ff8a30'},
  {k:'m_larva',n:'噬星幼虫',base:'swarm',sc:[0,4,13,14],tr:'fast',d:'又小又快，成群扑上来',col:'#c080ff'},
  {k:'m_cyclo',n:'独眼掠食者',base:'shell',sc:[1,5],tr:'dash',d:'盯住你之后会猛地扑过来',col:'#f0a060'},
  {k:'m_spore',n:'孢子跳菇',base:'swarm',sc:[2],tr:'hop',d:'一蹦一蹦地往前跳',col:'#80ffb0'},
  {k:'m_slime',n:'菌浆团',base:'shell',sc:[2,12],tr:'split',d:'打碎后分成两小团',col:'#90ff60'},
  {k:'m_octo',n:'暗河章鱼',base:'spitter',sc:[3],tr:'volley',d:'一次喷三团墨',col:'#60c0ff'},
  {k:'m_eel',n:'盲鳗',base:'swarm',sc:[3,7],tr:'dash',d:'在地上滑行，突然窜出',col:'#60ffe0'},
  {k:'m_racoon',n:'劫货浣熊',base:'swarm',sc:[4,11],tr:'thief',d:'碰到你就偷走晶石然后跑',col:'#ffd070'},
  {k:'m_lizard',n:'赤岩蜥',base:'swarm',sc:[1,5],tr:'zigzag',d:'走之字形，很难瞄准',col:'#ff7040'},
  {k:'m_ram',n:'撞角兽',base:'shell',sc:[5,6],tr:'charge',d:'低头蓄力，然后冲撞',col:'#e08040'},
  {k:'m_mole',n:'掘岩鼹',base:'shell',sc:[6],tr:'burrow',d:'钻进地里，从你脚边冒出来',col:'#c8b890'},
  {k:'m_saur',n:'矿坑蜥人',base:'spitter',sc:[6,9],tr:'armor',d:'披着矿石甲，每次少受 3 点伤害',col:'#a0d060'},
  {k:'m_frost',n:'霜焰灵',base:'spitter',sc:[7,8],tr:'ring',d:'向四周放出一圈冰焰',col:'#80c0ff'},
  {k:'m_wisp',n:'雪魄',base:'swarm',sc:[7,8],tr:'blink',d:'忽隐忽现，会瞬移',col:'#e0f0ff'},
  {k:'m_skull',n:'冰窟颅灵',base:'burster',sc:[8],tr:'shard',d:'炸开时迸出一圈冰碴',col:'#60a0ff'},
  {k:'m_eye',n:'信号眼',base:'spitter',sc:[9,10,14],tr:'sniper',d:'远处狙击，弹速极快',col:'#ff60b0'},
  {k:'m_snake',n:'线缆蛇',base:'swarm',sc:[9,10],tr:'zigzag',d:'蛇行逼近',col:'#90b8e0'},
  {k:'m_spider',n:'机舱蛛',base:'swarm',sc:[10,11,14],tr:'fast',d:'爬得飞快',col:'#ff5050'},
  {k:'m_dragon',n:'根须龙崽',base:'shell',sc:[12,13,14],tr:'regen',d:'不断回血，要集火',col:'#e080e0'},
  {k:'m_shellw',n:'壳根虫',base:'shell',sc:[12,13],tr:'armor',d:'厚壳，每次少受 3 点伤害',col:'#c090d0'},
];
const MONK={};for(const m of MONS){MONK[m.k]=m;EVIS[m.k]={w:m.k+'_run',h:m.k+'_hit',d:m.k+'_death',sh:9,col:m.col,fly:m.tr==='blink'?6:0};}
function skinEnemy(e){const b=battle;if(!b||e.big||e.champ)return;const si=sceneIdx(b.floor),pool=MONS.filter(m=>m.base===e.type&&m.sc.includes(si));
  if(!pool.length||Math.random()>.75)return;const m=pick(pool);e.sk=m.k;e.tr=m.tr;e.tT=rand(1,3);e.ph=rand(0,6.28);
  if(m.tr==='fast'){e.spd*=1.35;e.hp*=.75;e.maxHp*=.75;}
  if(m.tr==='armor')e.armor=3;
  if(m.base==='shell')e.sc=1.15;
  if(m.tr==='charge'){e.hp*=1.3;e.maxHp*=1.3;}
  const seen=run.seenM||(run.seenM={});if(!seen[m.k]){seen[m.k]=1;monIntro(m);}}
function monIntro(m){let c=document.getElementById('ni');if(c)c.remove();c=document.createElement('div');c.id='ni';const s=SPRITE_DATA[m.k+'_run'];
  c.innerHTML=`<div class="ni-ic" style="background-image:url(${s?s.src:''});background-size:${s?s.n*100:100}% 100%"></div><div><div class="ni-h">新 敌 人</div><div class="ni-n">${m.n}</div><div class="ni-d">${m.d}</div></div>`;
  const u=document.getElementById('ui');if(u)u.parentNode.insertBefore(c,u);else document.body.appendChild(c);setTimeout(()=>c.classList.add('out'),3800);setTimeout(()=>c.remove(),4400);}
function traitShot(e,a){const b=battle;
  if(e.tr==='volley')for(const da of [-.28,.28])b.ebul.push({x:e.x,y:e.y,vx:Math.cos(a+da)*190,vy:Math.sin(a+da)*190,r:5,dmg:e.dmg,life:3.5});
  else if(e.tr==='ring'){for(let i=0;i<7;i++){const aa=a+i*Math.PI*2/7;b.ebul.push({x:e.x,y:e.y,vx:Math.cos(aa)*150,vy:Math.sin(aa)*150,r:5,dmg:e.dmg,life:3});}}
  else if(e.tr==='sniper'){const bl=b.ebul[b.ebul.length-1];if(bl){bl.vx*=2.3;bl.vy*=2.3;}}}
function updTraits(dt){const b=battle,p=player;
  for(const e of b.enemies){if(e.dead||!e.tr)continue;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;e.tT-=dt;
    if((e.tr==='dash'||e.tr==='charge')&&e.tT<=0&&d<320){if(!e.wind){e.wind=.45;}}
    if(e.wind>0){e.wind-=dt;e.vx*=.8;e.vy*=.8;if(e.wind<=0){e.wind=0;const v=e.tr==='charge'?820:560;e.kbx=ux*v;e.kby=uy*v;e.tT=rand(2.5,4);puff(e.x,e.y+8,6,'#8a7a5a',90,2.5,.3);}}
    if(e.tr==='hop'&&e.tT<=0){e.tT=.8;e.kbx=ux*280;e.kby=uy*280;e.sq=.12;}
    if(e.tr==='zigzag'){const s=Math.sin(b.time*6+e.ph)*260*dt;e.x+=-uy*s;e.y+=ux*s;}
    if(e.tr==='regen'&&e.hp<e.maxHp)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05*dt);
    if(e.tr==='burrow'&&e.tT<=0){e.tT=rand(4,6);if(d>130){puff(e.x,e.y+6,12,'#6a5a40',140,3,.4);const a=rand(0,6.28),r=rand(90,130);e.x=p.x+Math.cos(a)*r;e.y=p.y+Math.sin(a)*r;e.born=b.time;puff(e.x,e.y+6,12,'#6a5a40',140,3,.4);}}
    if(e.tr==='blink'&&e.tT<=0){e.tT=rand(2.5,4);puff(e.x,e.y,8,'#e0f0ff',100,2,.35);const a=Math.atan2(dy,dx)+rand(-1.2,1.2);e.x+=Math.cos(a)*90;e.y+=Math.sin(a)*90;puff(e.x,e.y,8,'#e0f0ff',100,2,.35);}
    if(e.tr==='thief'){if(e.flee>0){e.flee-=dt;e.kbx=-ux*240;e.kby=-uy*240;}else if(d<e.r+14){const n=Math.min(3,b.crystals);if(n>0){b.crystals-=n;addNum(p.x,p.y-40,`-${n} 晶`,false);}e.flee=2.5;}}}
  // 余烬火池
  if(b.pools13){b.pools13=b.pools13.filter(q=>{q.t+=dt;if(q.t>.4&&Math.hypot(p.x-q.x,(p.y-q.y)*1.4)<q.r){q.hit-=dt;if(q.hit<=0){q.hit=.6;hurt(q.dmg);}}return q.t<q.life;});}}
function v13Kill(e,noDrop){const b=battle;if(!b||!e.tr||noDrop)return;
  if(e.tr==='split'&&!e.child)for(let i=0;i<2;i++){const c=spawnEnemy('swarm',e.x+rand(-14,14),e.y+rand(-14,14));c.sk='m_slime';c.sc=.65;c.child=true;c.hp=c.maxHp=e.maxHp*.25;c.born=-9;}
  if(e.tr==='firepool')(b.pools13||(b.pools13=[])).push({x:e.x,y:e.y,r:46,t:0,life:4,dmg:Math.round(e.dmg*.5),hit:0});
  if(e.tr==='shard')for(let i=0;i<8;i++){const a=i*Math.PI/4;b.ebul.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:4,dmg:Math.round(e.dmg*.5),life:1.4});}}
function drawPools13(){const b=battle;if(!b.pools13)return;for(const q of b.pools13){const a=Math.min(1,q.t*3,(q.life-q.t)*2),c=w2l(q.x,q.y);
  glow(c.x,c.y,q.r/WU*.9,'#ff6a20',.45*a);EC.globalAlpha=.5*a;EC.fillStyle='#ffb040';for(let i=0;i<3;i++){const x=c.x+Math.round(Math.sin(b.time*7+i*2.1)*q.r/WU*.5),y=c.y+Math.round(Math.cos(b.time*5+i)*q.r/WU*.25)-Math.round((b.time*20+i*5)%8);EC.fillRect(x,y,1,2);}EC.globalAlpha=1;}}

// ---------- 宝箱：光柱、强发光、画面外指引 ----------
function drawChestBeam(){const b=battle,c=b.chest;if(!c||c.opened||!c._q)return;const q=c._q,t=b.time,pl=.75+.25*Math.sin(t*4);
  const g=EC.createLinearGradient(0,q.y-120,0,q.y);g.addColorStop(0,'rgba(255,220,120,0)');g.addColorStop(1,`rgba(255,220,120,${.55*pl})`);EC.fillStyle=g;EC.fillRect(q.x-5,q.y-120,10,118);
  EC.fillStyle=`rgba(255,250,220,${.8*pl})`;EC.fillRect(q.x-1,q.y-110,2,108);
  glow(q.x,q.y-6,26+Math.sin(t*4)*5,'#ffd070',.85);glow(q.x,q.y-8,10,'#fff6d0',.9);
  EC.strokeStyle=`rgba(255,224,138,${.6*pl})`;EC.lineWidth=1;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,14+Math.sin(t*4)*2,5,0,0,7);EC.stroke();
  if(Math.random()<.6)b.parts.push({x:c.x+rand(-20,20),y:c.y+rand(-6,10),vx:rand(-10,10),vy:-rand(60,120),life:.8,max:.8,size:2,col:Math.random()<.5?'#ffe08a':'#ffffff'});}
function edgeArrow(wx,wy,label,col){const q=w2l(wx,wy),x=q.x*PX,y=q.y*PX,m=60;if(x>m&&x<W-m&&y>m&&y<H-m)return;
  const cx=W/2,cy=H/2,a=Math.atan2(y-cy,x-cx),k=Math.min((W/2-m)/Math.abs(Math.cos(a)||1e-3),(H/2-m)/Math.abs(Math.sin(a)||1e-3)),ax=cx+Math.cos(a)*k,ay=cy+Math.sin(a)*k,F=hudF();
  SC.save();SC.translate(ax,ay);SC.rotate(a);SC.fillStyle=col;SC.globalAlpha=.75+.25*Math.sin(battle.time*8);SC.beginPath();SC.moveTo(22,0);SC.lineTo(-8,-14);SC.lineTo(-2,0);SC.lineTo(-8,14);SC.closePath();SC.fill();SC.restore();
  txt(label,ax-Math.cos(a)*34,ay-Math.sin(a)*34+F*.35,F,col,'center');}
function drawHUD13(){const b=battle;if(!b||state!=='battle')return;const F=hudF(),Z=F/24;
  if(b.chest&&!b.chest.opened)edgeArrow(b.chest.x,b.chest.y,'宝箱','#ffd23c');
  if(b.sup&&!b.sup.got)edgeArrow(b.sup.x,b.sup.y,'补给','#7fe8c4');
  for(const e of b.enemies)if(e.wind>0&&e._q){const x=e._q.x*PX,y=e._q.top*PX-6*Z;txt('!',x,y,F*1.4,'#ff4a3c','center');}
  if(b.notes){b.notes=b.notes.filter(n=>{n.life-=1/60;return n.life>0;});b.notes.forEach((n,i)=>{SC.globalAlpha=Math.min(1,n.life*2);txt(n.t,W/2,(b.bounty?150:120)*Z+i*30*Z,F,n.col,'center');});SC.globalAlpha=1;}}
