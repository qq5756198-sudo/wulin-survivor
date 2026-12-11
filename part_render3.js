// ============================================================
//  像素精灵工厂：矢量草图 → 阈值 → 调色板吸附 → 描边
// ============================================================
function hex2rgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function pixelize(w,h,draw,pal,outline){
  const c=mk(w+2,h+2),g=c.getContext('2d');g.translate(1,1);draw(g);g.setTransform(1,0,0,1,0,0);
  const id=g.getImageData(0,0,w+2,h+2),d=id.data,P=pal?pal.map(hex2rgb):null;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<110){d[i+3]=0;continue;}d[i+3]=255;
    if(P){let best=0,bd=1e9;for(let k=0;k<P.length;k++){const q=P[k],dd=(q[0]-d[i])**2+(q[1]-d[i+1])**2+(q[2]-d[i+2])**2;if(dd<bd){bd=dd;best=k;}}d[i]=P[best][0];d[i+1]=P[best][1];d[i+2]=P[best][2];}}
  if(outline!==false){const o=hex2rgb(outline||'#08070e'),src=new Uint8ClampedArray(d),W2=w+2,H2=h+2;
    for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4;if(src[i+3])continue;
      if((x>0&&src[i-1])||(x<W2-1&&src[i+7])||(y>0&&src[i-W2*4+3])||(y<H2-1&&src[i+W2*4+3])){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255;}}}
  g.putImageData(id,0,0);return c;
}
function tint(c,col){const t=mk(c.width,c.height),g=t.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,t.width,t.height);return t;}
const lnf=g=>(x1,y1,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();};
function ell(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();}
function blit(g,img,x,y,flip,sq){x=Math.round(x);y=Math.round(y);const w=img.width,h=img.height,hh=Math.max(1,Math.round(h*(sq||1))),yy=y+(h-hh);
  if(flip){g.save();g.translate(x+w,yy);g.scale(-1,1);g.drawImage(img,0,0,w,hh);g.restore();}else g.drawImage(img,x,yy,w,hh);}
function pline(g,x0,y0,x1,y1,w){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);let dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,err=dx+dy,n=0;
  for(;;){g.fillRect(x0,y0,w,w);if((x0===x1&&y0===y1)||n++>200)break;const e2=2*err;if(e2>=dy){err+=dy;x0+=sx;}if(e2<=dx){err+=dx;y0+=sy;}}}

// ---------- 素材精灵（开源像素素材，切帧后内嵌） ----------
const SPR={};
function loadSprites(){
  return Promise.all(Object.entries(SPRITE_DATA).filter(([k])=>k[0]!=='_').map(([k,v])=>new Promise(res=>{const im=new Image();
    im.onload=()=>{const fr=[];for(let i=0;i<v.n;i++){const c=mk(v.fw,v.fh),g=c.getContext('2d');g.drawImage(im,i*v.fw,0,v.fw,v.fh,0,0,v.fw,v.fh);fr.push(c);}
      SPR[k]={...v,img:im,fr,_w:null};res();};
    im.onerror=()=>{console.warn('素材加载失败',k);res();};im.src=v.src;})));
}
function whiteOf(s,i){if(!s._w)s._w=[];return s._w[i]||(s._w[i]=tint(s.fr[i],'#ffffff'));}
function ghostOf(s,i){if(!s._g)s._g=[];return s._g[i]||(s._g[i]=tint(s.fr[i],'#5fb8ff'));}
// 按锚点画一帧：(x,y) 是脚底；sprite 默认朝右，left=true 表示素材本身朝左
function drawSpr(g,s,i,x,y,flip,sc,img){sc=sc||1;i=Math.floor(i)||0;const f=img||s.fr[((i%s.n)+s.n)%s.n],w=s.fw*sc,h=s.fh*sc,ax=s.ax*sc,ay=s.ay*sc;x=Math.round(x);y=Math.round(y);
  if(flip){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(f,-ax,-ay,w,h);g.restore();}else g.drawImage(f,x-ax,y-ay,w,h);}
const HERO_LIGHT='#ffcf96';
// 兼容旧调用
const HERO={dash:[{get ghost(){return ghostOf(SPR.hero_run,3);}}]};const HA={x:24,y:49};
const ES={swarm:{eyeCol:'#ff6060'},shell:{eyeCol:'#ffb060'},spitter:{eyeCol:'#9aff60'},burster:{eyeCol:'#d0ff70'},mantis:{eyeCol:'#ff6060'},boss:{eyeCol:'#ff4040'}};
const BOSS_SACS=[];
// ---------- 场景素材 ----------
const GTILE=(()=>{const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#14182a';g.fillRect(0,0,S,S);
  const stone=(x,y,w,h)=>{for(const ox of [0,-S,S]){const xx=x+ox;g.fillStyle=pick(['#1c1a36','#1e1d3c','#221f44','#1a1832']);g.fillRect(xx+1,y+1,w-2,h-2);
      g.fillStyle='#232a3d';g.fillRect(xx+1,y+1,w-2,1);g.fillRect(xx+1,y+1,1,h-2);g.fillStyle='#10131e';g.fillRect(xx+1,y+h-2,w-2,1);g.fillRect(xx+w-2,y+1,1,h-2);}};
  for(let y=0;y<S;y+=24){let x=(y/24)%2?-14:0;while(x<S){const w=ri(24,42);stone(x,y,w,24);x+=w;}}
  for(let k=0;k<900;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.12)';g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}
  g.fillStyle='#0a0c14';for(let k=0;k<14;k++){let x=ri(0,S),y=ri(0,S);for(let j=0;j<ri(6,16);j++){g.fillRect((x+S)%S,(y+S)%S,1,1);x+=ri(-1,1);y+=ri(0,1)||-1;}}
  for(let k=0;k<16;k++){const x=ri(0,S),y=ri(0,S);for(let j=0;j<ri(6,18);j++){g.fillStyle=pick(['#1c3329','#24413a','#2d5140']);g.fillRect((x+ri(-3,3)+S)%S,(y+ri(-2,2)+S)%S,1,1);}}
  return c;})();
const DECO={
  crystal:pixelize(14,16,g=>{const sh=(x,w,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-w,15);g.lineTo(x,15-h);g.lineTo(x+w,15);g.fill();};sh(4,2.5,9,'#5b3a99');sh(8,3,14,'#7b55c0');sh(11,2,7,'#5b3a99');g.fillStyle='#d8c0ff';g.fillRect(8,3,1,7);g.fillRect(4,8,1,4);},['#5b3a99','#7b55c0','#d8c0ff']),
  plant:pixelize(13,14,g=>{const ln=lnf(g);ln(3,13,2,4,1.2,'#1f4a44');ln(6,13,7,2,1.2,'#24584f');ln(9,13,11,6,1.2,'#1f4a44');ell(g,2,4,1.6,1.6,'#6fffd8');ell(g,7,2,1.8,1.8,'#6fffd8');ell(g,11,6,1.4,1.4,'#6fffd8');},['#1f4a44','#24584f','#6fffd8']),
  rock:pixelize(14,8,g=>{ell(g,7,4.5,6.5,3.5,'#262c3f');ell(g,6,3.5,4.5,2.2,'#343c55');g.fillStyle='#4a5472';g.fillRect(4,2,3,1);},['#262c3f','#343c55','#4a5472']),
  stele:pixelize(11,18,g=>{g.fillStyle='#363b4c';g.fillRect(1,3,9,15);g.fillStyle='#454b60';g.fillRect(1,3,9,1);g.fillRect(1,3,1,15);g.fillStyle='#2a2e3c';g.fillRect(0,1,11,3);
    g.fillStyle='#1a1d28';[[3,6,5,1],[5,5,1,4],[3,9,5,1],[4,12,1,3],[6,12,1,3],[3,14,4,1]].forEach(r=>g.fillRect(...r));},['#363b4c','#454b60','#2a2e3c','#1a1d28']),
  debris:pixelize(20,10,g=>{g.fillStyle='#3a4458';g.beginPath();g.moveTo(0,9);g.lineTo(5,2);g.lineTo(13,4);g.lineTo(19,9);g.fill();g.fillStyle='#5a6478';g.fillRect(5,3,7,1);g.fillStyle='#ff8a3a';g.fillRect(12,5,3,1);g.fillRect(7,7,2,1);g.fillStyle='#2a3040';g.fillRect(2,7,16,2);},['#3a4458','#5a6478','#ff8a3a','#2a3040']),
};
const ICHOR=[0,1,2].map(()=>pixelize(18,12,g=>{for(let i=0;i<9;i++)ell(g,9+rand(-5,5),6+rand(-3,3),rand(1.5,3.5),rand(1,2.2),pick(['#1e1029','#2e1840','#3d2058']));for(let i=0;i<6;i++){g.fillStyle='#2e1840';g.fillRect(ri(0,17),ri(0,11),1,1);}},['#1e1029','#2e1840','#3d2058'],false));
const GEMS={xp:pixelize(5,7,g=>{g.fillStyle='#2aa889';g.beginPath();g.moveTo(2.5,0);g.lineTo(5,3.5);g.lineTo(2.5,7);g.lineTo(0,3.5);g.fill();g.fillStyle='#b8ffe8';g.fillRect(2,1,1,2);},['#2aa889','#b8ffe8']),
  big:pixelize(7,9,g=>{g.fillStyle='#d9a54a';g.beginPath();g.moveTo(3.5,0);g.lineTo(7,4.5);g.lineTo(3.5,9);g.lineTo(0,4.5);g.fill();g.fillStyle='#fff0c0';g.fillRect(3,1,1,3);},['#d9a54a','#fff0c0']),
  cry:pixelize(6,6,g=>{g.fillStyle='#8a5ad8';g.fillRect(1,0,4,6);g.fillRect(0,1,6,4);g.fillStyle='#e8d8ff';g.fillRect(2,1,1,2);},['#8a5ad8','#e8d8ff'])};
const LIGHTS={};
function lightTex(col){if(LIGHTS[col])return LIGHTS[col];const c=mk(64,64),g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);const [r,gg,b]=hex2rgb(col);
  gr.addColorStop(0,`rgba(${r},${gg},${b},1)`);gr.addColorStop(.35,`rgba(${r},${gg},${b},.55)`);gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);g.fillStyle=gr;g.fillRect(0,0,64,64);return LIGHTS[col]=c;}
const SHADOWS={};
function shadowTex(rx){rx=Math.max(2,Math.round(rx));if(SHADOWS[rx])return SHADOWS[rx];const ry=Math.max(1,Math.round(rx*.35)),c=mk(rx*2+1,ry*2+1),g=c.getContext('2d');g.fillStyle='rgba(3,3,10,.5)';
  for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));g.fillRect(rx-w,y+ry,w*2+1,1);}return SHADOWS[rx]=c;}
const GLOWC={};
function isGlow(col){if(col in GLOWC)return GLOWC[col];if(col[0]!=='#'){return GLOWC[col]=true;}const [r,g,b]=hex2rgb(col);return GLOWC[col]=(r*.3+g*.59+b*.11)/255>.33;}
// 背景远山
const MTN=[0,1,2,3].map(l=>{const n=256,a=new Float32Array(n);let amp=1;const oct=[[16,1],[32,.5],[64,.25]];for(let i=0;i<n;i++){let v=0;for(const [p,w] of oct){const k=i/n*p,i0=Math.floor(k),f=k-i0,h0=hash(i0%p,l*31+p),h1=hash((i0+1)%p,l*31+p);v+=(h0+(h1-h0)*(f*f*(3-2*f)))*w;}a[i]=v;}return a;});

// ============================================================
//  世界 → 像素缓冲
// ============================================================
let CX=0,CY=0,AMBIENT='#8088b0';
const w2l=(x,y)=>({x:Math.round(x/WU-CX+LW/2),y:Math.round(y/WU-CY+LH/2)});
function light(x,y,r,col,a){LT.globalAlpha=a==null?1:a;LT.drawImage(lightTex(col),Math.round(x-r),Math.round(y-r),Math.round(r*2),Math.round(r*2));}
function glow(x,y,r,col,a){EC.globalAlpha=a==null?1:a;EC.drawImage(lightTex(col),Math.round(x-r),Math.round(y-r),Math.round(r*2),Math.round(r*2));EC.globalAlpha=1;}
function drawFigureGhost(x,y,fx,col){const g=ctx;g.save();g.setTransform(1,0,0,1,0,0);const sp=SPR.hero_run,p=w2l(x,y+30);drawSpr(g,sp,3,p.x,p.y,fx<0,1,ghostOf(sp,3));g.restore();}
function drawTaperStroke(pts,w0,col){if(pts.length<2)return;const L0=[],R0=[];
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let nx=-(b.y-a.y),ny=b.x-a.x;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const w=w0*(1-i/pts.length)*.5+.3;L0.push([pts[i].x+nx*w,pts[i].y+ny*w]);R0.push([pts[i].x-nx*w,pts[i].y-ny*w]);}
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(L0[0][0],L0[0][1]);for(const q of L0)ctx.lineTo(q[0],q[1]);for(let i=R0.length-1;i>=0;i--)ctx.lineTo(R0[i][0],R0[i][1]);ctx.closePath();ctx.fill();}
// ---------- 主角 ----------
function heroFrame(){const p=player,b=battle;
  if(b.dead){const s=SPR.hero_death;if(b.deadRT==null)b.deadRT=tt;return [s,Math.min(s.n-1,Math.floor((tt-b.deadRT)*4.5))];}
  if(p.hurtT>.05){const s=SPR.hero_hit;return [s,Math.floor(clamp(1-p.hurtT/.25,0,.99)*s.n)];}
  if(p.pose){const ty=p.pose.type;
    if(ty==='palm'||ty==='toad'||ty==='flick'){const s=SPR.hero_a2,k=clamp(p.pose.t/p.pose.dur,0,.999);return [s,Math.min(3,Math.floor(k*5)),1];}
    if(p.pose!==p._lp){p._lp=p.pose;if(ty==='slash'||ty==='wrench'){p._combo=((p._combo??-1)+1)%3;p.pose._ci=p._combo;}else p.pose._ci=1;}
    const ci=p.pose._ci,s=ci===1?SPR.hero_a2:SPR.hero_a1,k=clamp(p.pose.t/p.pose.dur,0,.999);return [s,Math.floor(k*s.n),ci];}
  if(p.dashT>0)return [SPR.hero_jump,1];
  if(Math.hypot(p.vx,p.vy)>25)return [SPR.hero_run,Math.floor(p.phase/(Math.PI*2)*8)%8];
  return [SPR.hero_idle,Math.floor(b.time*9)%8];}
function drawHeroLoBase(){
  const p=player,b=battle,[s,i,ci]=heroFrame(),flip=p.fxT<0;let q=w2l(p.x,p.y+30);
  LC.drawImage(shadowTex(10),q.x-10,q.y-2);
  // 第三段：前冲斩
  if(ci===2&&p.pose){const k=p.pose.t/p.pose.dur;q={x:q.x+Math.round(Math.sin(k*Math.PI)*6*(flip?-1:1)),y:q.y};}
  const blink=p.inv>0&&p.hurtT>-.4&&Math.floor(b.time*20)%2===0;
  const white=p.hurtT>0&&Math.floor(b.time*30)%2;
  if(blink)LC.globalAlpha=.5;
  drawSpr(LC,s,i,q.x,q.y,flip,1,white?redOf(s,i):null);LC.globalAlpha=1;
  p._q=q;p._spr=[s,i,flip,ci];
}
// ---------- 敌人 → 素材动画 ----------
const EVIS={swarm:{w:'eye_fly',h:'eye_hit',d:'eye_death',fly:7,sh:8,col:'#c050e0'},burster:{w:'bst_fly',h:'bst_hit',d:'bst_death',fly:6,sh:7,col:'#9aff50'},
  shell:{w:'mush_run',h:'mush_hit',d:'mush_death',sh:9,col:'#50f0c0'},spitter:{w:'gob_run',h:'gob_hit',d:'gob_death',sh:8,col:'#8aff50'},
  mantis:{w:'skel_walk',h:'skel_hit',d:'skel_death',sh:13,col:'#ff5a8a'},boss:{w:'bod_walk',h:'bod_hit',d:'bod_death',sh:22,col:'#b050ff'}};
function bossPer(e){return e.p3?1.5:e.phase===2?2.1:2.9;}
function enemyFrame(e){const v=EVIS[e.type],t=battle.time;let s=SPR[v.w],i=Math.floor(e.anim*1.6);
  if(e.type==='mantis'){if(e.act==='aim'){s=SPR.skel_shield;i=Math.floor((.7-e.actT)/.7*4);}else if(e.act==='dash'||e.act==='fan'){s=SPR.skel_atk;i=4+Math.floor(t*14)%4;}}
  else if(e.type==='boss'){const P=e.phase===2?'bodr_':'bod_',since=bossPer(e)-e.patT;
    if(e.stun>0){s=SPR[P+'hit'];i=Math.floor(t*6)%3;}
    else if(e.shield){s=SPR.bod_cast;i=Math.floor(t*10)%8;}
    else if(since<.9&&battle.time>3){s=SPR[P+(e.pat===2?'atk':'cast')];i=Math.floor(since/.9*s.n);}
    else if(Math.hypot(e.vx,e.vy)<12){s=SPR[P+'idle'];i=Math.floor(t*8)%8;}
    else{s=SPR[P+'walk'];i=Math.floor(t*9)%8;}}
  else if(e.champ){[s,i]=champFrame(e);}else if(e.type==='spitter'&&e.shootFx>0){s=SPR.gob_atk;i=Math.floor((1-e.shootFx/.5)*8);}
  return [s,clamp(i,0,999)%s.n];}
function drawEnemyLo(e){
  const b=battle,v=EVIS[e.type],[s,i]=enemyFrame(e),sc=((e.type==='boss'&&e.p3)?1.25:1)*(e.sc||1),fl=e.flash>0;
  const bob=v.fly?Math.round(Math.sin(b.time*6+e.x*.05)*1.5)-v.fly:0;
  const q=w2l(e.x,e.y+e.r*.75);
  if(e.type==='boss'){e.face=player.x<e.x?-1:1;}else if(Math.abs(e.vx)>4)e.face=e.vx<0?-1:1;
  const flip=(e.face||1)<0;
  let img=null;if((fl&&(!e.big||Math.floor(b.time*20)%3===0))||(e.type==='burster'&&e.prime>0&&Math.floor(e.prime*16)%2))img=whiteOf(s,i);
  // 从地缝里爬出来
  const age=b.time-(e.born??-9);
  if(age<.5&&e.born>.05){const k=age/.5,h=Math.round(s.fh*sc),rise=Math.round((1-k)*h*(v.fly?.0:1));
    LC.fillStyle='#05030a';LC.fillRect(q.x-v.sh-2,q.y-1,v.sh*2+4,2);LC.fillStyle='#3a1a4a';LC.fillRect(q.x-v.sh,q.y-2,v.sh*2,1);
    LC.save();LC.beginPath();LC.rect(q.x-200,q.y-400,400,400);LC.clip();LC.globalAlpha=v.fly?k:1;drawSpr(LC,s,i,q.x,q.y+bob+rise,flip,sc,img);LC.restore();
    e._q={x:q.x,y:q.y+bob,h:s.fh*sc,flip};return;}
  LC.drawImage(shadowTex(v.sh*sc),Math.round(q.x-v.sh*sc),q.y-2);
  const sq=e.sq>0?1-e.sq*1.6:1;
  if(sq<1){LC.save();LC.translate(q.x,q.y+bob);LC.scale(2-sq,sq);drawSpr(LC,s,i,0,0,flip,sc,img);LC.restore();}
  else drawSpr(LC,s,i,q.x,q.y+bob,flip,sc,img);
  e._q={x:q.x,y:q.y+bob,h:s.fh*sc,top:q.y+bob-s.ay*sc,flip};
}
// ---------- 尸体、碎块、荧光液、火花 ----------
function onKill(e,nd){const b=battle,v=EVIS[e.type];if(!v||!SPR[v.d])return;const q=e._q;
  const dx=e.x-player.x,dy=e.y-player.y,dl=Math.hypot(dx,dy)||1,kv=e.big?60:260;
  (b.corpses||(b.corpses=[])).push({s:SPR[v.d],x:e.x,y:e.y+e.r*.75,vx:dx/dl*kv,vy:dy/dl*kv*.6,t0:b.time,flip:q?q.flip:false,sc:e.sc||1,bob:v.fly?-v.fly:0,rate:e.big?8:13});
  if(b.corpses.length>60)b.corpses.shift();
  fxSpr(e.big?'ring':'smoke',e.x,e.y,e.big?3:1,18);
  // 碎块 + 荧光液
  puff(e.x,e.y-6,e.big?24:6,'#1a0c24',e.big?260:170,e.big?5:3,.55);
  puff(e.x,e.y-6,e.big?20:5,v.col,e.big?240:150,e.big?4:2.4,.5);
  const G=b.goo||(b.goo=[]);G.push({x:e.x,y:e.y+e.r*.6,r:(e.big?26:7)+rand(0,4),col:v.col,t0:b.time,seed:Math.random()*99});if(G.length>90)G.shift();
  // 连斩
  if(nd)return;if(b.time-(b.lastKillT??-9)<1.6)b.streak=(b.streak||0)+1;else b.streak=1;b.lastKillT=b.time;b.streakPop=b.time;
}
function onHit(e,crit){const b=battle;const _lastStop=b._lst??-9,_lastSpark=b._lsp??-9;
  if((e.big||crit)&&b.time-_lastStop>(e.big?.5:.4)&&b.hitstop<=0){b.hitstop=e.big?.05:.04;b._lst=b.time;}
  if(crit)shake(3);
  if(b.time-_lastSpark<.03&&!crit)return;b._lsp=b.time;
  fxSpr(crit?'spark':'cut',e.x+rand(-6,6),e.y-e.r*.4+rand(-6,6),crit?1.5:1,crit?20:24,Math.random()<.5);}
function fxSpr(k,x,y,sc,rate,flip){const b=battle;const L=b.sprfx||(b.sprfx=[]);if(L.length>70)L.shift();L.push({s:SPR['fx_'+k],x,y,sc:sc||1,t0:b.time,rate:rate||18,flip:!!flip});}
function drawCorpses(){const b=battle;if(!b.corpses)return;
  b.corpses=b.corpses.filter(c=>{const dt=b.time-c.t0,k=dt*c.rate,n=c.s.n;if(k>n+6)return false;
    const tau=.18,sl=tau*(1-Math.exp(-dt/tau));const q=w2l(c.x+c.vx*sl,c.y+c.vy*sl);
    LC.globalAlpha=k>n?clamp(1-(k-n)/6,0,1):1;drawSpr(LC,c.s,Math.min(n-1,Math.floor(k)),q.x,q.y+c.bob,c.flip,c.sc);LC.globalAlpha=1;return true;});}
function drawGoo(){const b=battle;if(!b.goo)return;
  b.goo=b.goo.filter(g=>{const a=b.time-g.t0;if(a>9)return false;const q=w2l(g.x,g.y),r=Math.round(g.r*Math.min(1,a*6)/WU*1.6),al=Math.min(1,(9-a)/2);
    EC.globalAlpha=al*.55;EC.fillStyle=g.col;for(let k=0;k<5;k++){const ox=Math.round(Math.cos(g.seed+k*1.3)*r*.6),oy=Math.round(Math.sin(g.seed+k*2.1)*r*.25);EC.fillRect(q.x+ox-Math.round(r*.4),q.y+oy-1,Math.max(1,Math.round(r*.8)),2);}
    EC.globalAlpha=al*.25;glow(q.x,q.y,r*1.4,g.col,al*.3);EC.globalAlpha=1;return true;});}
function drawSprFx(){const b=battle;if(!b.sprfx)return;
  b.sprfx=b.sprfx.filter(f=>{const k=Math.floor((b.time-f.t0)*f.rate);if(k>=f.s.n)return false;const q=w2l(f.x,f.y);
    if(f.s===SPR.fx_dust){LC.globalAlpha=.55;drawSpr(LC,f.s,k,q.x,q.y,f.flip,f.sc);LC.globalAlpha=1;}else drawSpr(pemOn()&&PC?PC:EC,f.s,k,q.x,q.y,f.flip,f.sc);return true;});}
// 主角脚下内力光圈、升级金光、精英红标、首领预警
function drawHeroAura(){const b=battle,p=player,q=p._q;if(!q)return;const t=b.time,r=14+Math.sin(t*3)*1.5;
  EC.globalAlpha=.55;EC.strokeStyle='#7ff8ff';EC.lineWidth=1;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,r,r*.35,0,0,7);EC.stroke();
  EC.globalAlpha=.25;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,r+4,(r+4)*.35,0,t*2,t*2+2);EC.stroke();EC.globalAlpha=1;
  if(b._lv==null)b._lv=run.level;if(run.level>b._lv){b._lv=run.level;b.lvT=b.time;fxSpr('ring',p.x,p.y-20,4,14);}
  if(b.lvT!=null&&b.time-b.lvT<1){const k=(b.time-b.lvT);{const c=SPR.fx_circle;if(c){const sz=c.fw*(1+k*3);EC.globalAlpha=1-k;EC.drawImage(c.fr[Math.min(c.n-1,Math.floor(k*c.n))],Math.round(q.x-sz/2),Math.round(q.y-sz*.2),Math.round(sz),Math.round(sz*.4));EC.globalAlpha=1;}}glow(q.x,q.y-26,60*(1-k)+20,'#ffd23c',(1-k)*.9);
    EC.globalAlpha=(1-k)*.8;EC.fillStyle='#ffe08a';EC.fillRect(q.x-6,0,12,q.y);EC.fillStyle='#fff';EC.fillRect(q.x-2,0,4,q.y);EC.globalAlpha=1;}
}
function drawMarkers(){const b=battle,t=b.time;
  if(b.elite&&!b.elite.dead&&b.elite._q){const q=b.elite._q,y=Math.round(q.top-8+Math.sin(t*4)*2);EC.fillStyle='#ff3040';
    EC.beginPath();EC.moveTo(q.x,y+6);EC.lineTo(q.x-4,y);EC.lineTo(q.x+4,y);EC.fill();glow(q.x,y+2,8,'#ff3040',.8);}
  const e=b.boss;if(e&&!e.dead&&e._q&&!e.shield&&e.stun<=0&&e.patT<.85&&(e.pat+1)%3===0){const q=w2l(e.x,e.y),k=1-e.patT/.85;
    EC.globalAlpha=.35+.35*Math.abs(Math.sin(t*20));EC.strokeStyle='#ff3030';EC.lineWidth=2;EC.beginPath();EC.ellipse(q.x,q.y+8,30+k*60,(30+k*60)*.55,0,0,7);EC.stroke();
    EC.globalAlpha=.12;EC.fillStyle='#ff3030';EC.beginPath();EC.ellipse(q.x,q.y+8,30+k*60,(30+k*60)*.55,0,0,7);EC.fill();EC.globalAlpha=1;}
  if(e&&!e.dead&&e.p3&&e._q){glow(e._q.x,e._q.y-50,70,'#ff2020',.35+Math.sin(t*6)*.1);}
}
function drawGemTrails(){for(const g of battle.gems){if(g.fly&&g._px!=null){const a=w2l(g._px,g._py),q=w2l(g.x,g.y);EC.fillStyle=g.k==='cry'?'#c080ff':'#60ffd0';EC.globalAlpha=.7;pline(EC,a.x,a.y,q.x,q.y,1);EC.globalAlpha=1;}g._px=g.x;g._py=g.y;}}
function drawGroundLo(t){
  LC.save();LC.setTransform(1,0,0,1,LW/2-CX,LH/2-CY);LC.fillStyle=LC.createPattern(GTILE,'repeat');LC.fillRect(CX-LW/2,CY-LH/2,LW,LH);
  for(let gx=Math.floor((CX-LW/2)/90)-1;gx<=Math.floor((CX+LW/2)/90)+1;gx++)for(let gy=Math.floor((CY-LH/2)/90)-1;gy<=Math.floor((CY+LH/2)/90)+1;gy++){const h=hash(gx*3+1,gy*5+2);if(h>.55)continue;
    LC.fillStyle=h<.3?'rgba(0,0,8,.16)':h<.45?'rgba(30,70,60,.12)':'rgba(70,50,110,.1)';LC.beginPath();LC.ellipse(gx*90+hash(gx,gy+9)*90,gy*90+hash(gx+4,gy)*90,30+h*60,20+h*40,h*6,0,7);LC.fill();}
  LC.restore();
  const cs=56,out=[];
  for(let cx=Math.floor((CX-LW/2)/cs)-1;cx<=Math.floor((CX+LW/2)/cs)+1;cx++)for(let cy=Math.floor((CY-LH/2)/cs)-1;cy<=Math.floor((CY+LH/2)/cs)+1;cy++){
    const h=hash(cx,cy);if(h>.3)continue;const wx=cx*cs+Math.floor(hash(cx+7,cy-3)*cs),wy=cy*cs+Math.floor(hash(cx-5,cy+11)*cs);
    const type=h<.07?'crystal':h<.12?'plant':h<.22?'rock':h<.25?'stele':h<.27?'debris':null;if(!type)continue;
    const img=DECO[type],x=wx-CX+LW/2,y=wy-CY+LH/2;if(x<-30||y<-30||x>LW+30||y>LH+30)continue;
    LC.drawImage(img,x-(img.width>>1),y-img.height);out.push({type,x,y,h:img.height,seed:cx*7+cy});}
  return out;
}
let dust=null;
function drawDust(t){if(!dust)dust=Array.from({length:70},(_,i)=>({x:Math.random(),y:Math.random(),d:[.35,.6,1.25][i%3],s:Math.random()*6.28}));
  for(const d of dust){const x=((d.x*LW*1.3-CX*d.d+t*4*d.d)%(LW*1.3)+LW*1.3)%(LW*1.3)-LW*.15,y=((d.y*LH*1.3-CY*d.d-t*2)%(LH*1.3)+LH*1.3)%(LH*1.3)-LH*.15;
    EC.globalAlpha=(.25+.25*Math.sin(t*2+d.s))*(d.d>1?1:.6);EC.fillStyle=d.d>1?'#ffd9a0':'#9fb0ff';EC.fillRect(Math.round(x),Math.round(y),d.d>1?2:1,d.d>1?2:1);}EC.globalAlpha=1;}

function drawBattle(){
  const b=battle,p=player,t=b.time;
  const sh=b.shake?b.shake/WU*.6:0;CX=Math.round(cam.x/WU+rand(-sh,sh));CY=Math.round(cam.y/WU+rand(-sh,sh));
  LC.setTransform(1,0,0,1,0,0);LC.globalAlpha=1;LC.globalCompositeOperation='source-over';
  const deco=drawGroundLo(t);drawFloorTheme();
  for(const d of b.decals){const q=w2l(d.x,d.y),s=d.s>1.6?2:1;LC.globalAlpha=Math.min(1,d.life/2);LC.drawImage(d.spr,q.x-9*s,q.y-6*s,18*s,12*s);}LC.globalAlpha=1;
  drawCorpses();drawChest();
  for(const g of b.gems){const img=GEMS[g.k],q=w2l(g.x,g.y);LC.drawImage(img,q.x-(img.width>>1),q.y-(img.height>>1)+Math.round(Math.sin(t*5+g.x)*1));}
  // 角色按 y 排序
  for(const q of b.parts){if(q.ring||isGlow(q.col))continue;const k=q.life/q.max,s=q.size>3?2:1,pp=w2l(q.x,q.y);LC.globalAlpha=Math.min(1,k*1.5);LC.fillStyle=q.col;LC.fillRect(pp.x,pp.y,s,s);}LC.globalAlpha=1;
  // ---- 光照 ----
  LT.setTransform(1,0,0,1,0,0);LT.globalCompositeOperation='source-over';LT.globalAlpha=1;LT.fillStyle=AMBIENT;LT.fillRect(0,0,LW,LH);LT.globalCompositeOperation='lighter';
  const pq=w2l(p.x,p.y);light(pq.x,pq.y-14,100,'#ffcf96',.95);light(pq.x,pq.y-4,26,'#ffffff',.35);
  if(L('jiuyang'))light(pq.x,pq.y,(55+L('jiuyang')*9)*S.area/WU*1.6,'#ff9a3a',.5+Math.sin(t*6)*.08);
  for(const d of deco){sceneLight(d,t);if(d.type==='crystal')light(d.x,d.y-8,36,'#9a6ae0',.7);else if(d.type==='plant')light(d.x,d.y-8,22,'#40e0b8',.5+Math.sin(t*2+d.seed)*.15);else if(d.type==='debris')light(d.x,d.y-4,40,'#ff8a3a',.55+Math.sin(t*13+d.seed)*.12+Math.sin(t*7.3)*.06);}
  {const _l=light;light=(x,y,r,col,al)=>_l(x,y,r,col,(al==null?1:al)*(.4+.6*fxK()));try{
  for(const a of b.atks){if(a.kind==='palm'){const q=w2l(a.x,a.y);light(q.x,q.y,a.r/WU*3.2,'#ffc860',.9);}else if(a.kind==='bolt'){const q=w2l(a.x,a.y);light(q.x,q.y,12,'#60ffc8',.6);}
    else if(a.kind==='ring'&&a.t>0){const q=w2l(a.x,a.y);light(q.x,q.y,a.rr/WU*1.3,'#a0ff90',.5*(1-a.t/.45));}else if(a.kind==='vortex'){const q=w2l(a.x,a.y);light(q.x,q.y,a.R/WU*1.4,'#a0c8ff',.5);}
    else if(a.kind==='slash'){light(pq.x,pq.y,40,a.wr?'#ffb070':'#bfe0ff',.6*(1-a.t/a.life));}}
  }finally{light=_l;}}
  let gc=0;for(const g of b.gems){if(gc++>50)break;const q=w2l(g.x,g.y);light(q.x,q.y,g.k==='big'?20:8,g.k==='cry'?'#a070ff':g.k==='big'?'#ffd070':'#40f0c0',.55);}
  for(const bl of b.ebul){const q=w2l(bl.x,bl.y);light(q.x,q.y,10,bl.own?'#ffffff':'#9aff60',.5);}
  for(const f of b.flashes){const q=w2l(f.x,f.y);light(q.x,q.y,f.r/WU,f.col,f.life/f.max);}
  for(const e of b.enemies){if(e.type==='boss'&&e._q){light(e._q.x,e._q.y-50,110,'#a070ff',.55);light(e._q.x,e._q.y-60,40,'#ff5050',.25+Math.sin(t*3)*.1);}
    else if(e.type==='mantis'){const q=w2l(e.x,e.y);light(q.x,q.y,34,'#c070ff',.4);}}
  for(const l of b.lasers){if(l.t>l.warn){const q=w2l(l.x,l.y);for(let k=0;k<8;k++)light(q.x+Math.cos(l.ang)*k*45,q.y+Math.sin(l.ang)*k*45,40,'#c090ff',.6);}}
  LC.globalCompositeOperation='multiply';LC.drawImage(lit,0,0);LC.globalCompositeOperation='source-over';
  {const list=b.enemies.slice();list.push(null);list.sort((a,c)=>(a?a.y:p.y)-(c?c.y:p.y));
   for(const e of list){if(e===null){drawHeroLo();}else drawEnemyLo(e);}}
  // ---- 发光层 ----
  EC.setTransform(1,0,0,1,0,0);EC.globalCompositeOperation='source-over';EC.globalAlpha=1;EC.clearRect(0,0,LW,LH);EC.globalCompositeOperation='lighter';
  for(const d of deco){sceneGlow(d,t);if(d.type==='crystal'){glow(d.x,d.y-9,7,'#b080ff',.35+Math.sin(t*2+d.seed)*.15);EC.fillStyle='#e8d8ff';EC.globalAlpha=.6;EC.fillRect(d.x+1,d.y-12,1,3);EC.globalAlpha=1;}
    else if(d.type==='plant'){glow(d.x-4,d.y-11,3,'#80ffe0',.8);glow(d.x+1,d.y-13,3.5,'#80ffe0',.8);glow(d.x+5,d.y-9,3,'#80ffe0',.7);}
    else if(d.type==='debris'){for(let k=0;k<4;k++){const ph=(t*1.2+k*.27+d.seed*.13)%1;EC.globalAlpha=1-ph;EC.fillStyle=ph<.4?'#ffd070':'#ff7030';EC.fillRect(Math.round(d.x+2+Math.sin(t*3+k*2)*3+k-2),Math.round(d.y-6-ph*22),1,1);}EC.globalAlpha=1;glow(d.x+3,d.y-4,6,'#ff9a40',.6+Math.sin(t*13+d.seed)*.2);}}
  pemClear();drawGoo();drawSprFx();drawHeroAura();drawMarkers();drawGemTrails();
  {const ps=SPR.pj_mush;for(const bl of b.ebul){if(bl.own||bl.blade||bl.boss||bl.cb)continue;const q=w2l(bl.x,bl.y);drawSpr(EC,ps,Math.floor(t*14+bl.x)%ps.n,q.x,q.y,bl.vx<0,1);}}
  for(const g of b.gems){const q=w2l(g.x,g.y);glow(q.x,q.y,g.k==='big'?7:3,g.k==='cry'?'#b080ff':g.k==='big'?'#ffd070':'#60ffd0',.5);}
  for(const g of b.ghosts){const q=w2l(g.x,g.y+30);EC.globalAlpha=g.life/.25*.55;if(g.mantis){const s=SPR.skel_atk,qq=w2l(g.x,g.y+22);if(!s._pg)s._pg=tint(s.fr[5],'#a050ff');drawSpr(EC,s,5,qq.x,qq.y,g.ang!=null&&Math.cos(g.ang)<0,1,s._pg);}else{const sp=SPR.hero_run;drawSpr(EC,sp,3,q.x,q.y,g.fx<0,1,ghostOf(sp,3));}}EC.globalAlpha=1;
  
  drawDust(t);drawFog();drawEliteAura();drawChampAura();drawChestGlow();drawHeroExtra();
  // 世界坐标下的矢量特效
  EC.setTransform(1/WU,0,0,1/WU,LW/2-CX,LH/2-CY);ctx=EC;
  drawWorldFx();
  ctx=SC;EC.setTransform(1,0,0,1,0,0);
  composite(b.dead);
  drawOverlays();
  drawNumbers();
  drawHUD();
}
// v63：主角招式和打击火花画到单独一层（层内不叠加发亮、不进泛光），最后按“招式光效”设置调淡（用户 12-11 说光污染太重）；敌人的特效不动
let pem=null,PC=null;const FXK={lo:.55,mid:.8,hi:1};
function fxK(){return FXK[SET.fxk||'lo']||.55;}
function pemOn(){return (SET.fxk||'lo')!=='hi';}
function pemClear(){if(!pem){pem=document.createElement('canvas');PC=pem.getContext('2d');}if(pem.width!==LW||pem.height!==LH){pem.width=LW;pem.height=LH;}
  PC.setTransform(1,0,0,1,0,0);PC.globalAlpha=1;PC.globalCompositeOperation='source-over';PC.clearRect(0,0,LW,LH);PC.imageSmoothingEnabled=false;}
function pemBegin(){const o=ctx;if(!pemOn()||!PC)return o;PC.setTransform(1/WU,0,0,1/WU,LW/2-CX,LH/2-CY);PC.globalCompositeOperation='source-over';ctx=PC;return o;}
function pemEnd(o){ctx=o;if(PC)PC.setTransform(1,0,0,1,0,0);}
function pemComp(){if(!pemOn()||!pem)return;SC.globalCompositeOperation='lighter';SC.imageSmoothingEnabled=false;SC.globalAlpha=fxK();SC.drawImage(pem,0,0,LW*PX,LH*PX);SC.globalAlpha=1;}
function drawWorldFx(){
  const b=battle,p=player,t=b.time;
  for(const l of b.lasers){const dx=Math.cos(l.ang),dy=Math.sin(l.ang);
    if(l.t<l.warn){ctx.strokeStyle=`rgba(255,70,60,${.3+l.t/l.warn*.5})`;ctx.lineWidth=3;ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(l.x+dx*l.len,l.y+dy*l.len);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=`rgba(255,60,50,${.05+l.t/l.warn*.1})`;ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.ang);ctx.fillRect(0,-l.w/2,l.len,l.w);ctx.restore();}
    else{const k=(l.t-l.warn)/l.fire;ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.ang);ctx.fillStyle=`rgba(170,100,255,${.9*(1-k)})`;ctx.fillRect(0,-l.w/2*(1-k*.5),l.len,l.w*(1-k*.5));ctx.fillStyle=`rgba(255,240,255,${1-k})`;ctx.fillRect(0,-l.w/6,l.len,l.w/3);ctx.restore();}}
  for(const e of b.enemies){
    if(e.type==='mantis'&&e.act==='aim'){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.atan2(e.dashDy,e.dashDx));ctx.fillStyle=`rgba(255,60,60,${.1+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,270,e.r*2);ctx.strokeStyle='rgba(255,80,70,.6)';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.strokeRect(0,-e.r,270,e.r*2);ctx.setLineDash([]);ctx.restore();}
    if(e.type==='burster'&&e.prime>0){ctx.strokeStyle=`rgba(255,90,60,${.4+(1-e.prime/.55)*.5})`;ctx.lineWidth=3;ctx.setLineDash([8,8]);ctx.beginPath();ctx.arc(e.x,e.y,72,0,7);ctx.stroke();ctx.setLineDash([]);}
    if(e.type==='boss'){const r=e.r;if(e.shield){drawShield(e,t);}if(false){const pulse=Math.sin(t*8)*.08;ctx.fillStyle=`rgba(90,180,255,${.1+pulse})`;ctx.strokeStyle=`rgba(140,215,255,${.75+pulse})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,r*1.7,0,7);ctx.fill();ctx.stroke();
        ctx.strokeStyle='rgba(140,215,255,.3)';ctx.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t*.4;ctx.beginPath();ctx.moveTo(e.x+Math.cos(a)*r*1.7,e.y+Math.sin(a)*r*1.7);ctx.lineTo(e.x+Math.cos(a+.5)*r*1.15,e.y+Math.sin(a+.5)*r*1.15);ctx.stroke();}}
      if(e.stun>0){ctx.fillStyle='#ffd070';ctx.font=`40px ${FB}`;ctx.textAlign='center';ctx.fillText('晕',e.x,e.y-r*1.5);}}
  }
  drawOrbs();
  {const o=pemBegin();try{for(const a of b.atks)drawAtk(a);}finally{pemEnd(o);}}drawBossBullets();drawChampFx();   // 主角招式画到单独一层，按“招式光效”设置调淡（v63）
  for(const bl of b.ebul){if(bl.own){ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r+2,0,7);ctx.fill();continue;}
    const a=Math.atan2(bl.vy,bl.vx);ctx.save();ctx.translate(bl.x,bl.y);ctx.rotate(a);
    if(bl.blade){ctx.strokeStyle='rgba(230,200,255,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-4,0,10,-1.2,1.2);ctx.stroke();}
    else if(!SPR.pj_mush){ctx.fillStyle='rgba(160,255,90,.95)';ctx.beginPath();ctx.moveTo(bl.r*2,0);ctx.lineTo(0,-bl.r*.9);ctx.lineTo(-bl.r*1.3,0);ctx.lineTo(0,bl.r*.9);ctx.fill();ctx.fillStyle='rgba(255,255,220,.9)';ctx.beginPath();ctx.arc(0,0,bl.r*.45,0,7);ctx.fill();}
    ctx.restore();}
  for(const q of b.parts){const k=q.life/q.max;if(q.ring){const rr=q.r+(q.R-q.r)*(1-k);ctx.strokeStyle=q.col+(k*.9)+')';ctx.lineWidth=8*k+2;ctx.beginPath();ctx.ellipse(q.x,q.y,rr,rr*.85,0,0,7);ctx.stroke();continue;}
    if(!isGlow(q.col))continue;ctx.globalAlpha=k;ctx.fillStyle=q.col;const s=Math.max(WU,Math.round(q.size*(.5+k*.5)/WU)*WU);ctx.fillRect(Math.round(q.x/WU)*WU,Math.round(q.y/WU)*WU,s,s);}
  ctx.globalAlpha=1;
}
function composite(gray){
  SC.setTransform(DPR,0,0,DPR,0,0);SC.globalCompositeOperation='source-over';SC.globalAlpha=1;SC.imageSmoothingEnabled=false;
  if(gray)SC.filter='grayscale(1) brightness(.8)';
  SC.drawImage(lo,0,0,LW*PX,LH*PX);
  BC.setTransform(1,0,0,1,0,0);BC.globalCompositeOperation='source-over';BC.clearRect(0,0,blm.width,blm.height);BC.imageSmoothingEnabled=true;BC.drawImage(em,0,0,blm.width,blm.height);
  SC.globalCompositeOperation='lighter';SC.imageSmoothingEnabled=true;SC.globalAlpha=.9;SC.drawImage(blm,0,0,blm.width*4*PX,blm.height*4*PX);SC.globalAlpha=.5;SC.drawImage(blm,-PX*2,-PX*2,blm.width*4*PX+PX*4,blm.height*4*PX+PX*4);
  SC.imageSmoothingEnabled=false;SC.globalAlpha=1;SC.drawImage(em,0,0,LW*PX,LH*PX);pemComp();SC.globalCompositeOperation='lighter';
  SC.globalCompositeOperation='source-over';if(gray)SC.filter='none';
  if(!vignette){vignette=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.78);vignette.addColorStop(0,'rgba(5,6,14,0)');vignette.addColorStop(1,'rgba(5,6,14,.6)');}
  SC.fillStyle=vignette;SC.fillRect(0,0,W,H);
}
let vignette=null;addEventListener('resize',()=>{vignette=null;});
function drawNumbers(){
  const b=battle,F=hudF();SC.textAlign='center';SC.lineJoin='round';SC.textBaseline='alphabetic';
  for(const n of b.nums){const k=n.life/.75,q=w2l(n.x,n.y),x=q.x*PX,y=q.y*PX-(1-k)*F*.8;SC.globalAlpha=Math.min(1,k*2.5);
    const pop=k>.82?1.5:1,sz=Math.round((n.crit?F*2:F)*pop/12)*12||12;
    SC.font=`${sz}px ${FP}`;SC.lineWidth=Math.max(4,sz/6);SC.strokeStyle='#05040a';SC.strokeText(n.v,x,y);
    SC.fillStyle=n.hurt?'#ff4d4d':n.crit?'#ff9a2a':'#ffffff';
    if(n.crit){SC.shadowColor='rgba(255,170,40,.9)';SC.shadowBlur=12;}SC.fillText(n.v,x,y);SC.shadowBlur=0;}
  SC.globalAlpha=1;
}
function hudF(){return 12*Math.max(1,Math.round(H/450));}
function txt(t,x,y,size,col,align,stroke){SC.font=`${size}px ${FP}`;SC.textAlign=align||'left';if(stroke!==false){SC.lineJoin='round';SC.lineWidth=Math.max(3,size/6);SC.strokeStyle='#05040a';SC.strokeText(t,x,y);}SC.fillStyle=col;SC.fillText(t,x,y);}
// 死亡细胞式的条：黑框、暗底、亮色填充、顶部高光、白色残影
function hudBar(x,y,w,h,k,c1,c2,ghost,ticks){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);
  SC.fillStyle='#05040a';SC.fillRect(x-3,y-3,w+6,h+6);SC.fillStyle='#3a3550';SC.fillRect(x-1,y-1,w+2,h+2);SC.fillStyle='#160f1c';SC.fillRect(x,y,w,h);
  if(ghost!=null&&ghost>k){SC.fillStyle='#fff3d0';SC.fillRect(x,y,Math.round(w*clamp(ghost,0,1)),h);}
  const fw=Math.round(w*clamp(k,0,1)),g=SC.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2);SC.fillStyle=g;SC.fillRect(x,y,fw,h);
  SC.fillStyle='rgba(255,255,255,.35)';SC.fillRect(x,y,fw,Math.max(2,Math.round(h*.2)));SC.fillStyle='rgba(0,0,0,.25)';SC.fillRect(x,y+h-Math.max(2,Math.round(h*.18)),fw,Math.max(2,Math.round(h*.18)));
  if(ticks){SC.fillStyle='rgba(5,4,10,.55)';for(let i=1;i<ticks;i++)SC.fillRect(x+Math.round(w*i/ticks),y,2,h);}}
function slotBox(x,y,s,col,glowA){x=Math.round(x);y=Math.round(y);s=Math.round(s);SC.fillStyle='#05040a';SC.fillRect(x-3,y-3,s+6,s+6);
  const g=SC.createLinearGradient(0,y,0,y+s);g.addColorStop(0,'#1d1a2b');g.addColorStop(1,'#0c0a14');SC.fillStyle=g;SC.fillRect(x,y,s,s);
  if(glowA){SC.shadowColor=col;SC.shadowBlur=14*glowA;}SC.strokeStyle=col;SC.lineWidth=2;SC.strokeRect(x+1,y+1,s-2,s-2);SC.shadowBlur=0;
  SC.fillStyle=col;const c=Math.max(3,Math.round(s/10));SC.fillRect(x-3,y-3,c,c);SC.fillRect(x+s+3-c,y-3,c,c);SC.fillRect(x-3,y+s+3-c,c,c);SC.fillRect(x+s+3-c,y+s+3-c,c,c);}
const SEALCOL={gold:'#ff7a3c',jade:'#4fe08a',ink:'#b47cff',alien:'#b47cff'};
let PORT=null;
function heroPortrait(){if(PORT||!SPR.hero_idle)return PORT;const s=SPR.hero_idle,c=mk(24,24),g=c.getContext('2d');g.drawImage(s.fr[0],s.ax-12,1,24,24,0,0,24,24);return PORT=c;}
let MOUSE={x:-1,y:-1};addEventListener('pointermove',e=>{MOUSE.x=e.clientX;MOUSE.y=e.clientY;});
// 大招暗场、首领报幕、连斩
function drawOverlays(){const b=battle,p=player;SC.setTransform(DPR,0,0,DPR,0,0);
  if(p.pose&&p.pose.type==='palm'&&p.pose.dur>=.5&&p.pose.t<.4&&p._q){const k=Math.sin(p.pose.t/.4*Math.PI),x=p._q.x*PX,y=(p._q.y-26)*PX;
    const g=SC.createRadialGradient(x,y,40,x,y,Math.max(W,H)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.25,`rgba(3,2,8,${.55*k})`);g.addColorStop(1,`rgba(3,2,8,${.75*k})`);SC.fillStyle=g;SC.fillRect(0,0,W,H);}
  if(b.boss&&b.bossIntro==null)b.bossIntro=tt;
  if(b.bossIntro!=null&&tt-b.bossIntro<2.8){const a=tt-b.bossIntro,k=a<.25?a/.25:a>2.4?(2.8-a)/.4:1,F=hudF(),bh=H*.14*k;
    SC.fillStyle='#000';SC.fillRect(0,0,W,bh);SC.fillRect(0,H-bh,W,bh);
    SC.fillStyle=`rgba(0,0,0,${.5*k})`;SC.fillRect(0,0,W,H);
    SC.globalAlpha=k;SC.textBaseline='middle';txt('首 领',W/2,H*.4,F,'#ff5a5a','center');
    SC.shadowColor='rgba(180,80,255,1)';SC.shadowBlur=30;txt(b.boss.name,W/2,H*.5,Math.round(F*3/12)*12,'#ffffff','center');SC.shadowBlur=0;
    txt('噬星族 · 五阶战力',W/2,H*.6,F,'#b47cff','center');SC.globalAlpha=1;SC.textBaseline='alphabetic';}
  if(!b.paused&&!b.dead&&b.streak>=5&&b.time-b.lastKillT<1.6){const F=hudF(),pop=Math.max(0,1-(b.time-b.streakPop)*6),sz=Math.round(F*(1.5+pop*.5)/12)*12,x=W-24*(F/24),y=H*.42;
    SC.globalAlpha=Math.min(1,(1.6-(b.time-b.lastKillT))*2);SC.shadowColor='rgba(255,120,40,.9)';SC.shadowBlur=16;
    txt(`${b.streak}`,x,y,sz*2,b.streak>=30?'#ff5a3c':b.streak>=15?'#ffb03c':'#ffe08a','right');SC.shadowBlur=0;txt('连 斩',x,y+F*1.2,F,'#ffffff','right');SC.globalAlpha=1;}
}
const HUDHIT=[];
// 战斗中收起/展开遗物栏、招式栏（v68）：返回小牌子另一侧的 x
function hudChip(x,y,t,col,al,k,F,Z){SC.font=`${F}px ${FP}`;const w=SC.measureText(t).width+20*Z,h=F*1.6,x0=al==='right'?x-w:x;
  SC.fillStyle='rgba(5,4,10,.7)';SC.fillRect(x0,y,w,h);SC.strokeStyle=col;SC.lineWidth=2;SC.strokeRect(x0+1,y+1,w-2,h-2);
  txt(t,x0+w/2,y+h/2+F*.36,F,col,'center');HUDHIT.push({k,x:x0,y,w,h});return al==='right'?x0:x0+w;}
function hudToggle(k){if(k==='rel')SET.hideRel=!SET.hideRel;else SET.hideSk=!SET.hideSk;try{setSave();}catch(_){}}
function drawHUD(){
  const b=battle,F=hudF(),Z=F/24;SC.setTransform(DPR,0,0,DPR,0,0);SC.textBaseline='alphabetic';SC.imageSmoothingEnabled=false;
  if(run.hp<S.maxHp*.3){const pulse=.5+.5*Math.sin(b.time*7),gg=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.32,W/2,H/2,Math.max(W,H)*.68);gg.addColorStop(0,'rgba(220,20,40,0)');gg.addColorStop(1,`rgba(220,20,40,${.25+pulse*.3})`);SC.fillStyle=gg;SC.fillRect(0,0,W,H);}
  try{v68BossVig();}catch(_){}
  // 经验条横贯顶部，升级时闪
  const xp=run.xp/xpNeed(run.level),fl=b.lvT!=null&&b.time-b.lvT<.6?1-(b.time-b.lvT)/.6:0;
  SC.fillStyle='#05040a';SC.fillRect(0,0,W,8*Z);SC.fillStyle=fl?`rgb(${47+208*fl},${224+31*fl},${176+79*fl})`:'#2fe0b0';SC.fillRect(0,0,W*(fl?1:xp),5*Z);SC.fillStyle='rgba(47,224,176,.35)';SC.fillRect(0,5*Z,W*xp,3*Z);
  if(fl){SC.fillStyle=`rgba(255,240,180,${fl*.6})`;SC.fillRect(0,0,W,16*Z*fl);}
  // 左上：头像、血条、内力条（所有文字统一 F 号字）
  const x0=16*Z,y0=22*Z,ps=Math.round(64*Z);{const bw1=ps+16*Z+Math.min(300*Z,W*.26)+150*Z,bh1=ps+26*Z;const gp=SC.createLinearGradient(x0-10,0,x0-10+bw1,0);gp.addColorStop(0,'rgba(5,4,10,.72)');gp.addColorStop(.7,'rgba(5,4,10,.45)');gp.addColorStop(1,'rgba(5,4,10,0)');SC.fillStyle=gp;SC.fillRect(x0-10,y0-10,bw1,bh1);SC.fillStyle='#ffd23c';SC.fillRect(x0-10,y0-10,bw1*.55,2);}slotBox(x0,y0,ps,'#d9b25a');
  const pt=heroPortrait();if(pt){SC.drawImage(pt,x0+4,y0+4,ps-8,ps-8);}
  {const bw0=Math.round(ps*.8),bh0=Math.round(F*1.05),bx0=x0+ps/2-bw0/2,by0=y0+ps-bh0*.35;SC.fillStyle='#05040a';SC.fillRect(bx0-2,by0-2,bw0+4,bh0+4);SC.fillStyle='#3a2a08';SC.fillRect(bx0,by0,bw0,bh0);SC.strokeStyle='#ffd23c';SC.lineWidth=2;SC.strokeRect(bx0+1,by0+1,bw0-2,bh0-2);
    txt(`${run.level}重`,x0+ps/2,by0+bh0/2+F*.36,F,'#ffd23c','center');}
  const bx=x0+ps+16*Z,bw=Math.min(300*Z,W*.26);
  if(b.hpGhost==null)b.hpGhost=run.hp;b.hpGhost=b.hpGhost>run.hp?b.hpGhost-(S.maxHp*.5)*(1/60):run.hp;
  const hh=Math.round(30*Z);hudBar(bx,y0,bw,hh,run.hp/S.maxHp,'#ff5a4e','#a8122c',b.hpGhost/S.maxHp,Math.max(1,Math.round(S.maxHp/25)));
  txt(`${Math.ceil(run.hp)} / ${S.maxHp}`,bx+bw/2,y0+hh/2+F*.36,F,'#ffffff','center');
  const dk=clamp(1-player.dashCd/S.dashCd,0,1),dy=y0+hh+14*Z,dh=Math.round(12*Z),dw=Math.round(bw*.62);hudBar(bx,dy,dw,dh,dk,dk>=1?'#7ff8ff':'#3aa0b8','#1a5a74');
  txt(dk>=1?'冲刺就绪':'内力回复中',bx+dw+12*Z,dy+dh/2+F*.36,F,dk>=1?'#7ff8ff':'#6a6680');
  // 顶部正中：层数、倒计时条
  const kindN={battle:'擂台战',elite:'精英擂台',boss:'首领战'}[b.kind]||'';
  txt(`第 ${b.floor} 层 · ${sceneOf(b.floor).n} · ${kindN}`,W/2,y0+F*.8,F,'#ffffff','center');
  if(b.kind==='battle'){const k=clamp(b.time/b.dur,0,1),w=Math.min(320*Z,W*.24),yy=y0+F*1.35;hudBar(W/2-w/2,yy,w,8*Z,k,'#fff1c8','#c8a868');
    txt(b.won?'虫潮退了，去捡晶石':`撑住 ${Math.max(0,Math.ceil(b.dur-b.time))} 秒`,W/2,yy+8*Z+F*1.1,F,b.won?'#7ff8a0':'#d8d4e8','center');}
  // 右上：斩杀、晶石；下面一排遗物栏（空格子也画出来），悬停看说明
  const rx0=W-16*Z;let cx2=rx0;
  txt(`${run.crystals+b.crystals}`,cx2,y0+F*.8,F,'#c9a2ff','right');SC.font=`${F}px ${FP}`;cx2-=SC.measureText(`${run.crystals+b.crystals}`).width+8*Z+F*.8;
  SC.drawImage(GEMS.cry,Math.round(cx2),Math.round(y0+F*.1),Math.round(F*.8),Math.round(F*.8));cx2-=20*Z;
  txt(`斩杀 ${b.kills}`,cx2,y0+F*.8,F,'#d8d4e8','right');
  const rs=Math.round(44*Z),gap=Math.round(8*Z),nSlot=SET.hideRel?0:Math.max(4,run.relics.length),perRow=6;let tip=null;HUDHIT.length=0;
  const ry0=y0+F*1.5;if(SET.hideRel){hudChip(rx0-(TOUCH.dev?64:0),ry0,`遗物 ${run.relics.length} ▸`,'#ffd23c','right','rel',F,Z);}else{const lx=rx0-Math.min(nSlot,perRow)*(rs+gap)-6*Z;txt('遗 物 ▾',lx,ry0+rs/2+F*.36,F,'#ffd23c','right');SC.font=`${F}px ${FP}`;const lw=SC.measureText('遗 物 ▾').width;HUDHIT.push({k:'rel',x:lx-lw-8*Z,y:ry0,w:lw+14*Z,h:rs});}
  for(let i=0;i<nSlot;i++){const col=i%perRow,row=Math.floor(i/perRow),x=rx0-rs-col*(rs+gap)-3,y=ry0+row*(rs+gap);
    const r=run.relics[run.relics.length-1-i];
    if(!r){SC.fillStyle='rgba(5,4,10,.6)';SC.fillRect(x,y,rs,rs);SC.strokeStyle='#2e2944';SC.lineWidth=2;SC.setLineDash([4,4]);SC.strokeRect(x+1,y+1,rs-2,rs-2);SC.setLineDash([]);continue;}
    const fresh=b.time<4&&i===0&&run._newRelic===r;slotBox(x,y,rs,'#ffd23c',fresh?.5+.5*Math.sin(b.time*10):0);
    const ig=SC.createRadialGradient(x+rs/2,y+rs/2,0,x+rs/2,y+rs/2,rs*.6);ig.addColorStop(0,'rgba(255,170,40,.45)');ig.addColorStop(1,'rgba(255,170,40,0)');SC.fillStyle=ig;SC.fillRect(x+2,y+2,rs-4,rs-4);
    {const ic=SPR['ico_'+r];if(ic){const sz=Math.max(18,Math.floor((rs-6)/18)*18);SC.drawImage(ic.fr[0],Math.round(x+(rs-sz)/2),Math.round(y+(rs-sz)/2),sz,sz);}else txt(RELICS[r].ic,x+rs/2,y+rs/2+F*.36,F,'#fff1c0','center');}
    if(MOUSE.x>=x&&MOUSE.x<=x+rs&&MOUSE.y>=y&&MOUSE.y<=y+rs)tip={t:RELICS[r].n,c:'#ffd23c',l:[RELICS[r].d,RELICS[r].lore],x:x+rs,y:y+rs+10,al:'right'};}
  if(b.time>4&&run._newRelic)run._newRelic=null;
  if(b.time<10&&!b.paused){SC.globalAlpha=clamp(10-b.time,0,1);txt('Tab 查看行囊',rx0,ry0+Math.ceil(nSlot/perRow)*(rs+gap)+F*.9,F,'#6b6688','right');SC.globalAlpha=1;}
  // 左下：武功栏，冷却转圈，悬停看说明
  const ks=SET.hideSk?[]:Object.keys(run.skills),ss=Math.round(56*Z);let x=16*Z;const y=H-ss-30*Z;
  if(SET.hideSk){x=hudChip(x,y+ss-F*1.6,`招式 ${Object.keys(run.skills).length} ▸`,'#b47cff','left','sk',F,Z)+12*Z;}
  for(const k of ks){const s=SK[k],lv=run.skills[k],col=SEALCOL[s.seal]||'#b47cff';
    const cd=b.skillCd&&b.skillCd[k],rem=b.skillT[k],ready=!(cd&&rem>0&&cd>.6);
    slotBox(x,y,ss,col,ready?.8:0);
    const ig=SC.createRadialGradient(x+ss/2,y+ss/2,0,x+ss/2,y+ss/2,ss*.6);ig.addColorStop(0,col+'55');ig.addColorStop(1,col+'00');SC.fillStyle=ig;SC.fillRect(x+2,y+2,ss-4,ss-4);
    txt(s.ic,x+ss/2,y+ss/2+F*.62,Math.round(F*1.5/12)*12,'#ffffff','center');
    if(!ready){const f=clamp(rem/cd,0,1),cx=x+ss/2,cy=y+ss/2;SC.save();SC.beginPath();SC.rect(x+2,y+2,ss-4,ss-4);SC.clip();
      SC.fillStyle='rgba(5,4,10,.72)';SC.beginPath();SC.moveTo(cx,cy);SC.arc(cx,cy,ss,-Math.PI/2,-Math.PI/2+f*Math.PI*2);SC.closePath();SC.fill();SC.restore();}
    for(let i=0;i<s.max;i++){SC.fillStyle=i<lv?col:'#2a2638';SC.fillRect(Math.round(x+i*(ss/s.max)+1),Math.round(y+ss+8*Z),Math.round(ss/s.max-3),Math.round(6*Z));}
    if(MOUSE.x>=x&&MOUSE.x<=x+ss&&MOUSE.y>=y&&MOUSE.y<=y+ss)tip={t:`${s.n} · ${lv}重`,c:col,l:[s.d[lv-1]],x:x,y:y-12,al:'left',up:true};
    x+=ss+12*Z;}
  if(!SET.hideSk&&ks.length)x=hudChip(x,y+ss-F*1.6,'◂','#8a7ab0','left','sk',F,Z)+12*Z;
  if(tip)tipBox(tip,F);
  const skillsRight=x;
  // 首领血条：底部正中，宽而醒目
  const big=b.boss||b.elite||(b.champ&&!b.champ.dead?b.champ:null);if(big&&!big.dead){let w=Math.min(760*Z,W*.5),bx2=W/2-w/2,by=H-34*Z;if(bx2<skillsRight+20*Z){by=y-40*Z;}
    txt(big.name+(big.shield?' · 护盾：按空格冲刺撞进去':big.p3?' · 狂化':''),W/2,by-14*Z,F,big.shield?'#9fe4ff':big.p3?'#ff6a5a':'#ffffff','center');
    const c1=big.shield?'#9fe4ff':big.phase===2?'#ff4a5a':'#d070ff',c2=big.shield?'#2a6aa0':big.phase===2?'#8a1020':'#5a1a9a';
    hudBar(bx2,by,w,18*Z,big.hp/big.maxHp,c1,c2,null,10);
    SC.fillStyle=c1;for(const sx of [-1,1]){const cx=W/2+sx*(w/2+14*Z),cy=by+9*Z;SC.beginPath();SC.moveTo(cx,cy-10*Z);SC.lineTo(cx+8*Z,cy);SC.lineTo(cx,cy+10*Z);SC.lineTo(cx-8*Z,cy);SC.fill();}}
  // 消息（首领报幕时不叠字）
  drawSceneBanner(F,Z);const introOn=b.bossIntro!=null&&tt-b.bossIntro<2.8;let my=H*.24;if(!introOn)for(const m of b.msgs){const a=Math.min(1,m.life*2,(m.max-m.life)*4);SC.globalAlpha=a;const sz=m.big?F*1.5:F;
    SC.fillStyle='rgba(5,4,10,.55)';SC.font=`${sz}px ${FP}`;const tw=SC.measureText(m.t).width;SC.fillRect(W/2-tw/2-24*Z,my-sz*1.05,tw+48*Z,sz*1.45);
    SC.shadowColor=m.big?'rgba(255,90,60,.9)':'rgba(255,210,60,.6)';SC.shadowBlur=14;txt(m.t,W/2,my,sz,m.big?'#ff8a6a':'#ffffff','center');SC.shadowBlur=0;my+=sz*1.9;}
  SC.globalAlpha=1;
  if(b.stamp){const st=b.stamp,k=1-st.life/1.4,sc=k<.1?2-k/.1:1,al=st.life<.35?st.life/.35:1,size=Math.round(F*3.5/12)*12;
    SC.save();SC.globalAlpha=al;
    const band=SC.createLinearGradient(0,0,W,0);band.addColorStop(0,'rgba(5,4,10,0)');band.addColorStop(.25,'rgba(5,4,10,.85)');band.addColorStop(.75,'rgba(5,4,10,.85)');band.addColorStop(1,'rgba(5,4,10,0)');
    const by=H*.42,bh=size*1.9*Math.min(1,k*8);SC.fillStyle=band;SC.fillRect(0,by-bh/2,W,bh);
    SC.fillStyle='#ffd23c';SC.fillRect(W*.2,by-bh/2,W*.6,2);SC.fillRect(W*.2,by+bh/2-2,W*.6,2);
    SC.translate(W/2,by);SC.scale(sc,sc);SC.textBaseline='middle';SC.shadowColor='rgba(255,170,40,1)';SC.shadowBlur=30;txt(st.t,0,size*.06,size,'#ffe08a','center');SC.shadowBlur=0;
    SC.restore();SC.textBaseline='alphabetic';}
}
// 菜单背景：星空下的擂台（低分辨率像素渲染，和战斗画面同一套管线）
let _silh=null;
function drawBackdrop(t){
  LC.setTransform(1,0,0,1,0,0);LC.globalCompositeOperation='source-over';LC.globalAlpha=1;
  EC.setTransform(1,0,0,1,0,0);EC.globalCompositeOperation='source-over';EC.clearRect(0,0,LW,LH);EC.globalCompositeOperation='lighter';
  const hz=Math.round(LH*.58);
  const g=LC.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#05040e');g.addColorStop(.6,'#140c2e');g.addColorStop(1,'#2a1448');LC.fillStyle=g;LC.fillRect(0,0,LW,LH);
  // 星云
  glow(LW*.3,LH*.18,LH*.5,'#5a2a9a',.35);glow(LW*.62,LH*.3,LH*.4,'#1a4a8a',.3);
  for(let i=0;i<160;i++){const x=Math.floor(hash(i,3)*LW),y=Math.floor(hash(i,4)*hz),tw=.35+.65*Math.abs(Math.sin(t*(.4+hash(i,5)*2)+i));EC.globalAlpha=tw*(hash(i,8)<.1?1:.6);EC.fillStyle=hash(i,6)<.15?'#ffd9a0':hash(i,6)<.3?'#a0e8ff':'#dfe4ff';EC.fillRect(x,y,hash(i,7)<.06?2:1,1);}EC.globalAlpha=1;
  // 带环的行星
  const px=Math.round(LW*.8),py=Math.round(LH*.2),pr=Math.round(LH*.11);
  LC.fillStyle='#2a1a4a';LC.beginPath();LC.arc(px,py,pr,0,7);LC.fill();
  LC.save();LC.beginPath();LC.arc(px,py,pr,0,7);LC.clip();
  for(let k=0;k<6;k++){LC.fillStyle=['#3a2460','#4a2e70','#3a2460','#58367a','#3a2460','#2e1c50'][k];LC.fillRect(px-pr,py-pr+Math.round(k*pr/3),pr*2,Math.max(1,Math.round(pr/6)));}LC.fillStyle='#120a24';LC.beginPath();LC.arc(px+pr*.45,py+pr*.3,pr*1.05,0,7);LC.fill();LC.restore();
  EC.strokeStyle='#c8a0ff';EC.globalAlpha=.7;EC.lineWidth=1;EC.beginPath();EC.ellipse(px,py,pr*1.8,pr*.32,-.25,Math.PI*.05,Math.PI*1.0);EC.stroke();EC.globalAlpha=1;glow(px-pr*.5,py-pr*.4,pr*1.2,'#b080ff',.25);
  // 远处舰队
  for(let i=0;i<6;i++){const sx=((hash(i,11)*LW*1.4+t*(3+i))%(LW*1.4))-LW*.2,sy=Math.round(LH*(.1+hash(i,12)*.3)),w=6+Math.round(hash(i,13)*14);
    LC.fillStyle='#0a0816';LC.fillRect(Math.round(sx),sy,w,2);LC.fillRect(Math.round(sx+w*.3),sy-1,Math.round(w*.4),1);EC.fillStyle=i%2?'#ff6a5a':'#7ff8ff';EC.fillRect(Math.round(sx+w-1),sy,1,1);}
  // 看台
  for(let r=0;r<3;r++){const y0=hz-18+r*7;LC.fillStyle=['#0e0a1c','#120c22','#160e28'][r];LC.fillRect(0,y0,LW,8);
    for(let x=0;x<LW;x+=3){if(hash(x,r+20)<.45){LC.fillStyle='#08060f';LC.fillRect(x,y0-2-Math.round(hash(x,r)*2),2,3);}if(hash(x,r+40)<.04){EC.globalAlpha=.4+.6*Math.abs(Math.sin(t*3+x));EC.fillStyle=pick(['#ff6a5a','#7ff8ff','#ffd23c','#b47cff']);EC.fillRect(x,y0-3,1,1);}}}
  EC.globalAlpha=1;
  // 擂台
  const cx=LW/2,ay=hz+Math.round(LH*.08),aw=Math.round(LW*.46),ah=Math.round(LH*.13);
  LC.fillStyle='#0c0a18';LC.beginPath();LC.ellipse(cx,ay+10,aw,ah,0,0,7);LC.fill();
  LC.fillStyle='#1c1830';LC.beginPath();LC.ellipse(cx,ay,aw,ah,0,0,7);LC.fill();
  LC.save();LC.beginPath();LC.ellipse(cx,ay,aw,ah,0,0,7);LC.clip();
  for(let k=1;k<6;k++){LC.strokeStyle='#14112a';LC.lineWidth=1;LC.beginPath();LC.ellipse(cx,ay,aw*k/6,ah*k/6,0,0,7);LC.stroke();}
  for(let k=0;k<16;k++){const a=k/16*Math.PI*2;LC.beginPath();LC.moveTo(cx,ay);LC.lineTo(cx+Math.cos(a)*aw,ay+Math.sin(a)*ah);LC.stroke();}
  const lg=LC.createRadialGradient(cx,ay,0,cx,ay,aw);lg.addColorStop(0,'rgba(120,90,200,.25)');lg.addColorStop(1,'rgba(0,0,0,0)');LC.fillStyle=lg;LC.fillRect(cx-aw,ay-ah,aw*2,ah*2);LC.restore();
  EC.strokeStyle='#7ff8ff';EC.globalAlpha=.55+.15*Math.sin(t*2);EC.beginPath();EC.ellipse(cx,ay,aw,ah,0,0,Math.PI);EC.stroke();EC.globalAlpha=.25;EC.beginPath();EC.ellipse(cx,ay,aw,ah,0,Math.PI,Math.PI*2);EC.stroke();EC.globalAlpha=1;
  // 火盆柱
  for(const sx of [-1,1])for(const dz of [0,1]){const x=Math.round(cx+sx*aw*(dz?.98:.7)),y=Math.round(ay+(dz?ah*.1:-ah*.75)),h=dz?34:22;
    LC.fillStyle='#120e20';LC.fillRect(x-3,y-h,6,h);LC.fillStyle='#2a2240';LC.fillRect(x-3,y-h,1,h);LC.fillStyle='#1a1430';LC.fillRect(x-5,y-h-2,10,3);
    for(let k=0;k<6;k++){const ph=(t*1.6+k*.17+x)%1;EC.globalAlpha=1-ph;EC.fillStyle=ph<.4?'#e0a0ff':'#9a50ff';EC.fillRect(Math.round(x-2+Math.sin(t*5+k*2)*2+k%3),Math.round(y-h-3-ph*10),1,1);}EC.globalAlpha=1;glow(x,y-h-4,dz?16:11,'#a060ff',.8);}
  // 主角剪影（侧身），立于擂台
  const hs=SPR.hero_idle;if(hs&&state==='title'){const sc=LH>300?3:2,hx=Math.round(LW*.2),hy=ay+Math.round(ah*.25),i=Math.floor(t*8)%8;
    if(!_silh)_silh={};const sk='s'+i,rk='r'+i;if(!_silh[sk]){_silh[sk]=tint(hs.fr[i],'#06040c');_silh[rk]=tint(hs.fr[i],'#7ff8ff');}
    LC.fillStyle='rgba(0,0,0,.5)';LC.beginPath();LC.ellipse(hx,hy,12*sc,3*sc,0,0,7);LC.fill();
    drawSpr(LC,hs,i,hx+1,hy,true,sc,_silh[rk]);drawSpr(LC,hs,i,hx,hy-1,true,sc,_silh[rk]);drawSpr(LC,hs,i,hx,hy,true,sc);
    // 红围巾仍然是红的
    glow(hx,hy-30*sc,40*sc,'#ff6040',.12);}
  for(let i=0;i<40;i++){const sp=.3+hash(i,7)*.7,ph=(t*.05*sp+hash(i,8))%1,x=Math.round((hash(i,9)*LW*1.2+t*6*sp)%(LW*1.2)-LW*.1),y=Math.round(LH*(1.05-ph*.6));
    EC.globalAlpha=Math.sin(ph*Math.PI)*.8;EC.fillStyle=i%3?'#b47cff':'#7ff8ff';EC.fillRect(x,y,1,1);}EC.globalAlpha=1;
  composite(false);
}
// 地图节点像素图标（12×12）
const ICONS={
 battle:['X..........X','.X........X.','..X......X..','...X....X...','....X..X....','.....XX.....','.....XX.....','....X..X....','.OOX....XOO.','.OO......OO.','O..........O','............'],
 elite:['X..........X','XX..XXXX..XX','.XXXXXXXXXX.','..XXXXXXXX..','..X.XXXX.X..','..X..XX..X..','..XXXXXXXX..','...XX..XX...','...XXXXXX...','....X.X.X...','....XXXXX...','............'],
 dream:['....XXXX....','..XX....XX..','.X..XXXX..X.','.X.X....X.X.','X..X.XX.X..X','X..X.XX.X..X','X..X....X..X','.X..XXXX..X.','.X........X.','..XX....XX..','....XXXX....','............'],
 event:['...XXXXXX...','..XX....XX..','..X......X..','.........X..','........XX..','.......XX...','......XX....','.....XX.....','.....XX.....','............','.....XX.....','.....XX.....'],
 shop:['....XXXX....','.....XX.....','....X..X....','...X....X...','..X..XX..X..','.X..X....X..','.X...XX...X.','.X.....X..X.','.X..X..X..X.','..X..XX..X..','...XXXXXX...','............'],
 rest:['.....X......','....XX......','....X.X..X..','...X..X.XX..','..X...XXX.X.','..X.X..X..X.','..X.XX....X.','...X..X..X..','....XXXXX...','.OOOOOOOOOO.','..O.O..O.O..','............'],
 boss:['X...........','XX........XX','.XXXXXXXXXX.','.XXXXXXXXXX.','XX.XXXXXX.XX','X...XXXX...X','X..X.XX.X..X','XXXXXXXXXXXX','.XXX.XX.XXX.','..X.X..X.X..','..XXXXXXXX..','............'],
};
function iconURL(k,col){const m=ICONS[k],c=mk(12,12),g=c.getContext('2d');for(let y=0;y<12;y++)for(let x=0;x<12;x++){const ch=m[y][x];if(ch==='X'){g.fillStyle=col;g.fillRect(x,y,1,1);}else if(ch==='O'){g.fillStyle='#8a7a9a';g.fillRect(x,y,1,1);}}return c.toDataURL();}
// 立绘
function faceFor(who){if(!who||!SPRITE_DATA._faces)return null;for(const k in SPRITE_DATA._faces)if(who.includes(k))return SPRITE_DATA._faces[k];return null;}
function faceSeal(L0){if(L0.sys)return sealHtml(L0.ic||'系','alien');if(L0.who&&L0.who.includes('历飞雨'))return sealHtml('历','ink');const f=faceFor(L0.who);
  if(f)return `<div class="seal face${L0.mem||(L0.who||'').includes('回忆')?' mem':''}" style="background-image:url(${f})"></div>`;return sealHtml(L0.ic||(L0.who?L0.who[0]:'旁'),'');}
// 卡牌
const COMBOS=[['xianglong','jiuyang','至刚至阳'],['dugu','lingbo','剑走轻灵'],['tanzhi','yunv','漫天花雨'],['hama','qiankun','逆转乾坤']];
function comboOf(k){for(const c of COMBOS)if(c[0]===k||c[1]===k)return c;return null;}
function comboActive(c){return run.skills[c[0]]&&run.skills[c[1]];}
function cardHtml(o){return `<button class="card rar${o.rar}${o.combo?' combo':''}${o.seal?'':' opt'}" data-i="${o.i}" style="--d:${o.i*.07}s">${o.rar===4?'<i class="shine"></i>':''}${o.seal?`<div class="bigic">${o.seal}</div>`:''}<div class="name">${esc(o.name)}</div>${o.tag?`<div class="tag">${esc(o.tag)}</div>`:''}<div class="desc">${esc(o.desc)}</div>${o.combo?`<div class="combotag">组合技 · ${esc(o.combo)}</div>`:''}<div class="key">${o.i+1}</div></button>`;}
// 场景切换：快速黑屏淡入淡出
let _fadeKey='';
function fadeFx(html){const k=String(html).replace(/\s+/g,'').slice(0,48);if(k===_fadeKey)return;_fadeKey=k;
  let f=document.getElementById('fade');if(!f){f=document.createElement('div');f.id='fade';document.body.appendChild(f);}
  f.classList.remove('on');void f.offsetWidth;f.classList.add('on');}
// 奇遇插图：用游戏里的像素素材拼一幅小画

// ===== v5 =====
// 悬停说明框：自动换行，不出屏
function wrapT(t,maxW){const out=[];let line='';for(const ch of String(t)){if(SC.measureText(line+ch).width>maxW&&line){out.push(line);line=ch;}else line+=ch;}if(line)out.push(line);return out;}
function tipBox(tp,F){SC.font=`${F}px ${FP}`;const maxW=Math.min(420*(F/24),W*.4),lines=[];tp.l.forEach((l,j)=>{if(l)lines.push(...wrapT(l,maxW).map(t=>({t,dim:j>0})));});
  const w=Math.max(SC.measureText(tp.t).width,...lines.map(l=>SC.measureText(l.t).width))+32,lh=F*1.4,h=lh*(lines.length+1)+20;
  let x=tp.al==='right'?tp.x-w:tp.x,y=tp.up?tp.y-h:tp.y;x=clamp(x,8,W-w-8);y=clamp(y,8,H-h-8);
  SC.fillStyle='rgba(8,6,16,.97)';SC.fillRect(x,y,w,h);SC.strokeStyle=tp.c;SC.lineWidth=2;SC.strokeRect(x+1,y+1,w-2,h-2);
  txt(tp.t,x+16,y+10+lh*.8,F,tp.c,'left',false);lines.forEach((l,i)=>txt(l.t,x+16,y+10+lh*(i+1.8),F,l.dim?'#8a85a6':'#e6e2f2','left',false));}
// 剑招判定：和角色挥刀画面的刀光范围一致（刀光往身前横扫约 170 个世界单位）
const BLADE_R=170;
function bladeHit(e){const p=player,f=p.fxT<0?-1:1,fx=(e.x-p.x)*f,fy=e.y-p.y;return fx>-14-e.r&&fx<BLADE_R+e.r&&fy>-92-e.r&&fy<34+e.r;}
// 获得遗物提示
function relicToast(id){const R0=RELICS[id];if(!R0)return;run._newRelic=id;let box=document.getElementById('rtoasts');if(!box){box=document.createElement('div');box.id='rtoasts';document.body.appendChild(box);}
  const d=document.createElement('div');d.className='rtoast';d.innerHTML=`${relicSeal(id)}<div><div class="rt-h">获 得 遗 物</div><div class="rt-n">${esc(R0.n)}</div><div class="rt-d">${esc(R0.d)}</div></div>`;
  box.appendChild(d);setTimeout(()=>d.classList.add('out'),3600);setTimeout(()=>d.remove(),4000);}
// 武功、遗物的完整列表（地图侧栏、行囊共用）
function skillRows(){return Object.entries(run.skills).map(([k,v])=>{const s=SK[k];return `<div class="irow"><div class="seal ${s.seal}">${esc(s.ic)}</div><div class="ib"><div class="in"><span>${esc(s.n)}</span><span class="pips">${Array.from({length:s.max},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span></div><div class="id">${esc(s.d[v-1])}</div></div></div>`;}).join('');}
function relicRows(){return run.relics.length?run.relics.map(k=>{const r=RELICS[k];return `<div class="irow relic">${relicSeal(k)}<div class="ib"><div class="in">${esc(r.n)}</div><div class="id">${esc(r.d)}</div></div></div>`;}).join(''):`<div class="empty">还没有遗物。打赢精英擂台、在江湖旧梦或商队里能拿到。</div>`;}
function flagLines(){return `${run.flags.fan?'<div class="flagline">岩甲族粉丝团 · 商队八折</div>':''}${run.flags.wanxiang?'<div class="flagline">万相改造 · 伤害 +40%</div>':''}${S.combos?`<div class="flagline" style="color:var(--orange)">组合技 ${S.combos} 套 · 伤害 +${S.combos*12}%</div>`:''}`;}
function sideHtml(){
  return `<h3>历飞雨</h3><div class="stat3"><div><span>生命</span><b>${Math.ceil(run.hp)}/${S.maxHp}</b></div><div><span>境界</span><b>${run.level}重</b></div><div><span>晶石</span><b class="cry">${run.crystals}</b></div><div><span>斩杀</span><b>${run.kills}</b></div></div>${flagLines()}
  <div class="sec">武 功<em>${Object.keys(run.skills).length} / 6</em></div>${skillRows()}
  <div class="sec">遗 物<em>${run.relics.length} 件</em></div>${relicRows()}
  ${run.stolen.length?`<div class="sec">偷 来 的 本 事</div>${run.stolen.map(s=>`<div class="irow"><div class="seal alien">偷</div><div class="ib"><div class="id" style="color:var(--text)">${esc(s)}</div></div></div>`).join('')}`:''}
  <div class="sec">图 例</div><div class="legend2">${['battle','elite','dream','event','shop','rest','boss'].map(t=>`<div><i style="background-image:var(--ic-${t})"></i>${NT[t].n}</div>`).join('')}</div>`;}
function bagHtml(){return `<div class="sub" style="letter-spacing:.3em">行 囊 · 暂 停</div><h2>历飞雨</h2>
  <div class="stat3" style="grid-template-columns:repeat(4,1fr)"><div><span>生命</span><b>${Math.ceil(run.hp)}/${S.maxHp}</b></div><div><span>境界</span><b>${run.level}重</b></div><div><span>晶石</span><b class="cry">${run.crystals+(battle?battle.crystals:0)}</b></div><div><span>斩杀</span><b>${run.kills}</b></div></div>${flagLines()}
  <div class="bagcols"><div><div class="sec">武 功<em>${Object.keys(run.skills).length} / 6</em></div>${skillRows()}</div><div><div class="sec">遗 物<em>${run.relics.length} 件</em></div>${relicRows()}</div></div>`;}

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
  if(p.pose&&ci===2){const k=p.pose.t/p.pose.dur;if(k>.55){const cr=SPR.fx_crescent,fi=k<.8?0:1;EC.save();EC.globalAlpha=1-(k-.55)*1.6;EC.translate(q.x,q.y-34);EC.scale(dir*.9,.9);if(!cr._g)cr._g=cr.fr.map(f=>tint(f,'#ffc860'));EC.globalAlpha*=.55;EC.drawImage(cr._g[fi],-4,-cr.fh/2);EC.restore();EC.globalAlpha=1;}}
  if(p.pose&&(p.pose.type==='palm'||p.pose.type==='toad')){const k=p.pose.t/p.pose.dur;glow(q.x+dir*12,q.y-28,6+4*Math.sin(k*Math.PI),p.pose.type==='palm'?'#ffc040':'#60ff90',.4*Math.sin(k*Math.PI));}
  const sp=Math.hypot(p.vx,p.vy);if(sp>60&&!p.dashT&&b.time-(p._dt||0)>.26){p._dt=b.time;fxSpr('dust',p.x-dir*6,p.y+28,.5,22);}}

// 物品图标（遗物、商品）：Ninja Adventure 像素道具，统一描边配色
function icoSrc(k){const s=SPRITE_DATA['ico_'+k];return s?s.src:null;}
function icoSeal(k,cls,fb){const u=icoSrc(k);return u?`<div class="seal ico ${cls||''}" style="background-image:url(${u}),radial-gradient(circle at 50% 40%,var(--icbg,#4a3410) 0,#110e1e 75%)"></div>`:sealHtml(fb||'?',cls);}
function relicSeal(k){return icoSeal(k,'gold',RELICS[k]&&RELICS[k].ic);}

// ===== v8 十个场景：第一幕从迫降点一路打进虫巢母舰 =====
// ---- 地面：每个场景一张无缝 192 像素地砖 ----
const TILES2={};
function sceneTile(kind){if(TILES2[kind])return TILES2[kind];const S=192,c=mk(S,S),g=c.getContext('2d');
  const W9=f=>{for(const ox of [-S,0,S])for(const oy of [-S,0,S])f(ox,oy);};
  const px=(x,y,col)=>{g.fillStyle=col;g.fillRect(((Math.round(x)%S)+S)%S,((Math.round(y)%S)+S)%S,1,1);};
  const blob=(x,y,rx,ry,col)=>W9((ox,oy)=>{g.fillStyle=col;g.beginPath();g.ellipse(x+ox,y+oy,rx,ry,0,0,7);g.fill();});
  const walk=(x,y,n,col,dir)=>{let a=dir==null?rand(0,6.28):dir;for(let j=0;j<n;j++){px(x,y,col);a+=rand(-.6,.6);x+=Math.cos(a);y+=Math.sin(a);}return [x,y];};
  const speck=(n,cols)=>{for(let k=0;k<n;k++)px(ri(0,S-1),ri(0,S-1),pick(cols));};
  const plate=(x,y,w,h,base,hi,lo,riv)=>W9((ox,oy)=>{const X=x+ox,Y=y+oy;g.fillStyle=base;g.fillRect(X+1,Y+1,w-2,h-2);g.fillStyle=hi;g.fillRect(X+1,Y+1,w-2,1);g.fillRect(X+1,Y+1,1,h-2);
    g.fillStyle=lo;g.fillRect(X+1,Y+h-2,w-2,1);g.fillRect(X+w-2,Y+1,1,h-2);if(riv){g.fillStyle=riv;for(const [a,b] of [[3,3],[w-4,3],[3,h-4],[w-4,h-4]])g.fillRect(X+a,Y+b,1,1);}});
  const K={
    scorch(){g.fillStyle='#1c1714';g.fillRect(0,0,S,S);for(let k=0;k<26;k++)blob(ri(0,S),ri(0,S),rand(6,22),rand(4,14),pick(['#231c17','#16110f','#201814']));
      for(let k=0;k<7;k++){const w=ri(16,34),h=ri(10,22);plate(ri(0,S),ri(0,S),w,h,pick(['#26262c','#2a2a30','#222228']),'#3a3a44','#121216','#4a4a54');}
      for(let k=0;k<12;k++)blob(ri(0,S),ri(0,S),rand(8,18),rand(5,10),'rgba(0,0,0,.28)');speck(500,['#2a221c','#100c0a','#141010']);speck(26,['#6a3014','#8a4a1a']);},
    earth(){g.fillStyle='#221b1f';g.fillRect(0,0,S,S);for(let k=0;k<22;k++)blob(ri(0,S),ri(0,S),rand(10,26),rand(6,16),pick(['#271f23','#1d171b','#2a2024']));
      for(let k=0;k<16;k++){let [x,y]=walk(ri(0,S),ri(0,S),ri(14,40),'#0e0a0d');if(Math.random()<.6)walk(x,y,ri(6,16),'#0e0a0d');}
      for(let k=0;k<6;k++)blob(ri(0,S),ri(0,S),rand(5,12),rand(3,7),'#2a1a34');speck(600,['#2e2428','#151014','#1a1418']);},
    moss(){g.fillStyle='#0f1b1b';g.fillRect(0,0,S,S);for(let k=0;k<30;k++)blob(ri(0,S),ri(0,S),rand(8,22),rand(5,14),pick(['#132422','#0c1616','#152a26']));
      for(let k=0;k<70;k++){const x=ri(0,S),y=ri(0,S);for(let j=0;j<ri(4,10);j++){const xx=x+ri(-4,4),yy=y+ri(-3,3);px(xx,yy,pick(['#1a3830','#22463a','#1a3028']));if(Math.random()<.4)px(xx,yy-1,'#2a5444');}}
      speck(40,['#2a6a60','#3a7a6a']);speck(300,['#0a1212']);},
    camp(){g.fillStyle='#241c17';g.fillRect(0,0,S,S);for(let k=0;k<24;k++)blob(ri(0,S),ri(0,S),rand(8,24),rand(5,12),pick(['#2a2119','#1f1813','#2c231b']));
      for(const ty of [64,82,140,158]){g.fillStyle='#19130f';g.fillRect(0,ty,S,5);g.fillStyle='#30261d';g.fillRect(0,ty-1,S,1);for(let x=0;x<S;x+=ri(3,6))px(x,ty+ri(0,4),'#120e0b');}
      speck(60,['#3e3228','#4a3c2c']);for(let k=0;k<40;k++){const x=ri(0,S),y=ri(0,S);px(x,y,'#5a4626');px(x+1,y+(Math.random()<.5?1:-1),'#4a3a20');}speck(500,['#1a140f','#2e2419']);},
    rock(){g.fillStyle='#14131b';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=32){let x=ri(-20,0);while(x<S){const w=ri(26,52),h=ri(26,32);plate(x,y+ri(0,3),w,h,pick(['#201e29','#23212d','#1c1a24','#262330']),'#302d3c','#0e0d14');x+=w;}}
      for(let k=0;k<10;k++)walk(ri(0,S),ri(0,S),ri(8,20),'#0c0b10');speck(500,['#2a2834','#0e0d14']);speck(16,['#6a4a2a','#8a6a3a']);},
    snow(){g.fillStyle='#55657e';g.fillRect(0,0,S,S);for(let k=0;k<26;k++)blob(ri(0,S),ri(0,S),rand(12,30),rand(6,14),pick(['#5f7090','#677a98','#4c5a72']));
      for(let k=0;k<14;k++){const x=ri(0,S),y=ri(0,S),r=rand(10,24);blob(x,y+2,r,r*.35,'#47546c');blob(x,y,r,r*.35,'#7084a2');}
      for(let k=0;k<8;k++){let x=ri(0,S),y=ri(0,S);for(let j=0;j<6;j++){px(x,y,'#45526a');px(x+2,y+1,'#45526a');x+=5;y+=ri(-1,1);}}speck(260,['#8aa0c0','#a8c0e0','#4a5870']);},
    grate(){g.fillStyle='#12181c';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=48)for(let x=0;x<S;x+=48){const t=Math.random();plate(x,y,48,48,t<.5?'#1a2228':'#161e24','#26323a','#0a0e10','#3a4a56');
        if(t<.35){g.fillStyle='#0c1114';for(let k=6;k<42;k+=4)g.fillRect(x+6,y+k,36,2);}else if(t<.5){g.fillStyle='#3a3010';for(let k=0;k<40;k+=8){g.fillRect(x+4+k,y+40,4,4);}}}
      for(let k=0;k<10;k++)blob(ri(0,S),ri(0,S),rand(4,12),rand(3,7),'rgba(70,30,10,.35)');speck(300,['#202a30','#0a0e10']);},
    pad(){g.fillStyle='#171b23';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=96)for(let x=0;x<S;x+=96)plate(x,y,96,96,pick(['#1a1f28','#1c212b']),'#262c38','#0c0e14','#343c4a');
      g.fillStyle='#4a3e14';for(let x=0;x<S;x+=16)g.fillRect(x,46,10,3);g.fillRect(140,0,3,S);for(let k=0;k<4;k++){g.fillRect(20+k*6,120+k*6,8,2);g.fillRect(52-k*6,120+k*6,8,2);}
      for(let k=0;k<8;k++)blob(ri(0,S),ri(0,S),rand(6,16),rand(4,9),'rgba(0,0,0,.3)');speck(400,['#20252e','#0e1016']);},
    flesh(){g.fillStyle='#2a1018';g.fillRect(0,0,S,S);for(let k=0;k<36;k++)blob(ri(0,S),ri(0,S),rand(8,22),rand(5,14),pick(['#331420','#220c13','#2e121b']));
      for(let k=0;k<12;k++){let [x,y]=walk(ri(0,S),ri(0,S),ri(20,50),'#4a1a2a');walk(x,y,ri(8,20),'#4a1a2a');}
      for(let k=0;k<40;k++){const x=ri(0,S),y=ri(0,S);blob(x,y,2.5,2,'#3c1624');px(x-1,y-1,'#5a2234');}speck(300,['#3a1422','#18080e']);},
    core(){g.fillStyle='#180e22';g.fillRect(0,0,S,S);const hs=16;for(let gy=0,r=0;gy<S;gy+=hs*1.5,r++)for(let gx=-hs;gx<S+hs;gx+=hs*1.732){const cx=gx+(r&1?hs*.866:0);
        W9((ox,oy)=>{g.fillStyle=pick(['#1e1229','#22142e','#1a0f24']);g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;g.lineTo(cx+ox+Math.cos(a)*hs*.9,gy+oy+Math.sin(a)*hs*.9);}g.fill();});}
      for(let k=0;k<10;k++){let [x,y]=walk(ri(0,S),ri(0,S),ri(20,46),'#3a1a52');}speck(60,['#5a2a7a']);speck(300,['#120a18','#2a1a38']);},
    cave(){g.fillStyle='#10151c';g.fillRect(0,0,S,S);for(let k=0;k<30;k++)blob(ri(0,S),ri(0,S),rand(8,24),rand(5,14),pick(['#151c25','#0c1118','#18202a']));
      for(let k=0;k<12;k++)walk(ri(0,S),ri(0,S),ri(10,26),'#080b10');for(let k=0;k<9;k++){const x=ri(0,S),y=ri(0,S),r=rand(6,14);blob(x,y,r,r*.45,'#14304a');blob(x-1,y-1,r*.7,r*.3,'#1e4a6a');px(x-r*.4,y-1,'#6ac0f0');}
      speck(400,['#1c2430','#080b10']);},
    canyon(){g.fillStyle='#3a2018';g.fillRect(0,0,S,S);for(let y=0;y<S;y+=ri(6,14)){g.fillStyle=pick(['#43251b','#361d15','#4a2a1e','#3e2219']);g.fillRect(0,y,S,ri(3,9));}
      for(let k=0;k<20;k++)blob(ri(0,S),ri(0,S),rand(8,20),rand(4,10),pick(['rgba(0,0,0,.15)','rgba(120,60,30,.12)']));for(let k=0;k<10;k++)walk(ri(0,S),ri(0,S),ri(10,30),'#24120c');speck(500,['#52301f','#2a160f','#5a3a24']);},
    icecave(){g.fillStyle='#16243a';g.fillRect(0,0,S,S);for(let k=0;k<26;k++)blob(ri(0,S),ri(0,S),rand(10,26),rand(6,14),pick(['#1a2c46','#12203a','#1e3452']));
      for(let k=0;k<16;k++){let [x,y]=walk(ri(0,S),ri(0,S),ri(14,36),'#5a8ac0');walk(x,y,ri(5,12),'#3a6a9a');}speck(200,['#8ac0f0','#2a4060','#0e1828']);},
    roots(){g.fillStyle='#22161a';g.fillRect(0,0,S,S);for(let k=0;k<26;k++)blob(ri(0,S),ri(0,S),rand(10,24),rand(6,14),pick(['#2a1a20','#1c1014','#2e1c1c']));
      for(let k=0;k<18;k++){let [x,y]=walk(ri(0,S),ri(0,S),ri(24,60),'#3e1a2a');walk(x,y,ri(10,24),'#4a2032');}for(let k=0;k<16;k++)walk(ri(0,S),ri(0,S),ri(8,18),'#120a0c');speck(400,['#34202a','#140c10']);},
  };(K[kind]||K.rock)();return TILES2[kind]=c;}
// ---- 程序画的场景道具 ----
const D2={
  hull:pixelize(36,20,g=>{g.fillStyle='#3a3c48';g.beginPath();g.moveTo(0,19);g.lineTo(4,8);g.lineTo(16,3);g.lineTo(30,6);g.lineTo(35,19);g.fill();g.fillStyle='#565a6a';g.fillRect(6,8,20,2);g.fillRect(16,4,10,1);
    g.fillStyle='#242630';g.fillRect(3,15,30,4);g.fillStyle='#ff8a3a';g.fillRect(20,11,6,1);g.fillRect(9,13,4,1);g.fillRect(27,14,3,1);g.fillStyle='#ffd070';g.fillRect(22,11,2,1);
    g.fillStyle='#1a1c24';for(let x=8;x<30;x+=6)g.fillRect(x,10,1,5);},['#3a3c48','#565a6a','#242630','#ff8a3a','#ffd070','#1a1c24']),
  crate2:pixelize(14,12,g=>{g.fillStyle='#4a4a56';g.fillRect(0,2,14,10);g.fillStyle='#5e5e6c';g.fillRect(0,2,14,2);g.fillStyle='#2e2e38';g.fillRect(2,6,10,1);g.fillRect(2,9,10,1);g.fillStyle='#c8a040';g.fillRect(5,4,4,1);},['#4a4a56','#5e5e6c','#2e2e38','#c8a040']),
  goo:pixelize(22,9,g=>{ell(g,11,5,10,3.5,'#3a1a5a');ell(g,9,4.5,6,2.2,'#5a2a8a');g.fillStyle='#b080ff';g.fillRect(6,3,2,1);g.fillRect(14,5,1,1);},['#3a1a5a','#5a2a8a','#b080ff']),
  ggoo:pixelize(22,9,g=>{ell(g,11,5,10,3.5,'#1a4a1a');ell(g,9,4.5,6,2.2,'#2a7a2a');g.fillStyle='#a0ff70';g.fillRect(6,3,2,1);g.fillRect(14,5,1,1);},['#1a4a1a','#2a7a2a','#a0ff70']),
  mushT:pixelize(18,24,g=>{g.fillStyle='#8a9a9a';g.fillRect(7,10,4,14);g.fillStyle='#a8b8b4';g.fillRect(7,10,1,14);ell(g,9,9,9,6,'#1a6a6a');ell(g,9,7,8,4.5,'#2a9a90');
    g.fillStyle='#9affe8';[[4,6],[10,4],[13,8],[7,9]].forEach(([x,y])=>g.fillRect(x,y,2,1));g.fillStyle='#104a4a';g.fillRect(1,12,16,1);},['#8a9a9a','#a8b8b4','#1a6a6a','#2a9a90','#9affe8','#104a4a']),
  mushP:pixelize(14,18,g=>{g.fillStyle='#8a8090';g.fillRect(6,8,3,10);ell(g,7,7,7,5,'#6a2a6a');ell(g,7,5.5,6,3.5,'#a04aa0');g.fillStyle='#ffb0f0';[[3,5],[8,3],[10,6]].forEach(([x,y])=>g.fillRect(x,y,1,1));},['#8a8090','#6a2a6a','#a04aa0','#ffb0f0']),
  mushS:pixelize(10,8,g=>{g.fillStyle='#8a9a9a';g.fillRect(2,4,2,4);g.fillRect(7,5,1,3);ell(g,3,3,3,2,'#2a9a90');ell(g,7.5,4.5,2,1.5,'#2a9a90');g.fillStyle='#9affe8';g.fillRect(2,2,1,1);},['#8a9a9a','#2a9a90','#9affe8']),
  fire:pixelize(16,8,g=>{ell(g,8,6,7,2,'#2a2420');g.fillStyle='#5a3a20';g.fillRect(2,4,12,2);g.fillStyle='#7a5030';g.fillRect(4,3,8,2);g.fillStyle='#ff9a3a';g.fillRect(6,2,4,2);g.fillStyle='#4a4a50';[[0,5],[14,5],[3,7],[11,7]].forEach(([x,y])=>g.fillRect(x,y,2,1));},['#2a2420','#5a3a20','#7a5030','#ff9a3a','#4a4a50']),
  lantern:pixelize(8,22,g=>{g.fillStyle='#3a2a1a';g.fillRect(3,4,2,18);g.fillRect(1,3,6,1);g.fillStyle='#ffb050';g.fillRect(1,5,6,5);g.fillStyle='#ffe0a0';g.fillRect(3,6,2,3);g.fillStyle='#8a3020';g.fillRect(1,4,6,1);g.fillRect(1,10,6,1);},['#3a2a1a','#ffb050','#ffe0a0','#8a3020']),
  ice:pixelize(16,22,g=>{const sp=(x,w,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-w,21);g.lineTo(x,21-h);g.lineTo(x+w,21);g.fill();};sp(4,3,10,'#4a7aa8');sp(9,3.5,20,'#7ab0d8');sp(13,2.5,12,'#4a7aa8');
    g.fillStyle='#e0f4ff';g.fillRect(9,4,1,10);g.fillRect(4,13,1,5);g.fillRect(13,12,1,5);},['#4a7aa8','#7ab0d8','#e0f4ff']),
  frozen:pixelize(22,12,g=>{ell(g,11,7,10,4.5,'#6a8ab0');ell(g,11,6,8,3,'#8ab0d0');g.fillStyle='#3a2a4a';g.fillRect(7,5,8,3);g.fillRect(5,7,2,1);g.fillRect(15,7,2,1);g.fillStyle='#ff6060';g.fillRect(13,5,1,1);g.fillStyle='#e0f4ff';g.fillRect(6,4,3,1);},['#6a8ab0','#8ab0d0','#3a2a4a','#ff6060','#e0f4ff']),
  mast:pixelize(14,44,g=>{g.strokeStyle='#4a5260';g.lineWidth=1.2;g.beginPath();g.moveTo(2,43);g.lineTo(7,4);g.lineTo(12,43);g.stroke();for(let y=10;y<43;y+=7){g.beginPath();g.moveTo(7-(y-4)*.13,y);g.lineTo(7+(y+7-4)*.13,y+7);g.stroke();}
    g.fillStyle='#6a7480';g.fillRect(6,2,3,4);g.fillStyle='#ff4040';g.fillRect(7,0,1,2);g.fillStyle='#3a4250';g.fillRect(0,42,14,2);},['#4a5260','#6a7480','#ff4040','#3a4250']),
  dish:pixelize(22,18,g=>{g.fillStyle='#3a4250';g.fillRect(10,10,3,8);g.fillRect(6,16,11,2);ell(g,11,8,9,4,'#5a6474');ell(g,11,7,7,2.5,'#7a8494');g.fillStyle='#2a3240';g.fillRect(4,8,1,3);g.fillStyle='#60ffd0';g.fillRect(11,6,1,1);},['#3a4250','#5a6474','#7a8494','#2a3240','#60ffd0']),
  cont:pixelize(38,22,g=>{g.fillStyle='#6a3428';g.fillRect(0,4,38,18);g.fillStyle='#8a4a38';g.fillRect(0,4,38,3);g.fillStyle='#4a2420';for(let x=3;x<38;x+=4)g.fillRect(x,8,1,13);g.fillStyle='#d8c080';g.fillRect(4,10,8,3);g.fillStyle='#2a1410';g.fillRect(0,20,38,2);},['#6a3428','#8a4a38','#4a2420','#d8c080','#2a1410']),
  contB:pixelize(38,22,g=>{g.fillStyle='#284a6a';g.fillRect(0,4,38,18);g.fillStyle='#3a6a8a';g.fillRect(0,4,38,3);g.fillStyle='#1a3048';for(let x=3;x<38;x+=4)g.fillRect(x,8,1,13);g.fillStyle='#e0e0e0';g.fillRect(26,10,8,3);g.fillStyle='#101c28';g.fillRect(0,20,38,2);},['#284a6a','#3a6a8a','#1a3048','#e0e0e0','#101c28']),
  lamp:pixelize(6,5,g=>{g.fillStyle='#3a3e48';g.fillRect(0,2,6,3);g.fillStyle='#ffe070';g.fillRect(2,0,2,2);},['#3a3e48','#ffe070']),
  pod:pixelize(16,16,g=>{ell(g,8,9,7,6.5,'#5a1a30');ell(g,7,8,5,4.5,'#7a2a44');ell(g,8,8,2.5,2.5,'#9aff60');g.fillStyle='#e0ffb0';g.fillRect(7,7,1,1);g.fillStyle='#3a0c1c';g.fillRect(2,14,12,2);},['#5a1a30','#7a2a44','#9aff60','#e0ffb0','#3a0c1c']),
  egg:pixelize(12,18,g=>{ell(g,6,10,5.5,7.5,'#3a6a2a');ell(g,5,9,4,5.5,'#5a9a3a');g.fillStyle='#c8ff80';g.fillRect(4,6,1,3);g.fillStyle='#2a4a1a';g.fillRect(3,12,6,1);g.fillRect(6,4,1,10);},['#3a6a2a','#5a9a3a','#c8ff80','#2a4a1a']),
  eggP:pixelize(12,18,g=>{ell(g,6,10,5.5,7.5,'#4a2a6a');ell(g,5,9,4,5.5,'#7a4aa0');g.fillStyle='#e0b0ff';g.fillRect(4,6,1,3);g.fillStyle='#2a1a40';g.fillRect(3,12,6,1);g.fillRect(6,4,1,10);},['#4a2a6a','#7a4aa0','#e0b0ff','#2a1a40']),
  tendril:pixelize(12,28,g=>{const ln=lnf(g);ln(6,27,4,18,4,'#5a1a30');ln(4,18,7,9,3,'#6a2238');ln(7,9,5,2,2,'#7a2a44');g.fillStyle='#9a3a54';g.fillRect(4,16,1,3);g.fillRect(6,8,1,2);},['#5a1a30','#6a2238','#7a2a44','#9a3a54']),
  hpillar:pixelize(18,38,g=>{g.fillStyle='#2a1a3a';g.fillRect(3,4,12,34);g.fillStyle='#3a2450';g.fillRect(3,4,3,34);g.fillStyle='#4a3060';for(let y=8;y<36;y+=7)g.fillRect(3,y,12,2);ell(g,9,4,7,3,'#3a2450');
    g.fillStyle='#c070ff';g.fillRect(8,14,2,10);g.fillStyle='#f0d0ff';g.fillRect(8,17,2,3);g.fillStyle='#1a1028';g.fillRect(1,36,16,2);},['#2a1a3a','#3a2450','#4a3060','#c070ff','#f0d0ff','#1a1028']),
  rib:pixelize(30,22,g=>{const ln=lnf(g);ln(2,21,6,6,3,'#4a3a5a');ln(6,6,15,2,3,'#5a4a6a');ln(15,2,24,6,3,'#5a4a6a');ln(24,6,28,21,3,'#4a3a5a');g.fillStyle='#7a6a8a';g.fillRect(12,2,6,1);},['#4a3a5a','#5a4a6a','#7a6a8a']),
};
function shipSpr(stripe,broken){return pixelize(96,40,g=>{g.fillStyle='#454a58';g.beginPath();g.moveTo(2,24);g.quadraticCurveTo(10,8,30,9);g.lineTo(broken?80:90,10);g.lineTo(broken?86:94,22);g.lineTo(broken?78:90,34);g.lineTo(14,34);g.quadraticCurveTo(3,32,2,24);g.fill();
  g.fillStyle='#646a7c';g.fillRect(14,11,62,3);g.fillStyle='#2e323e';g.fillRect(12,30,70,4);g.fillStyle=stripe;g.fillRect(10,22,70,3);
  g.fillStyle='#7ad0ff';for(let x=20;x<70;x+=8)g.fillRect(x,16,4,3);g.fillStyle='#3a404c';g.beginPath();g.moveTo(40,10);g.lineTo(52,1);g.lineTo(58,1);g.lineTo(56,10);g.fill();
  g.fillStyle='#2a2e38';g.fillRect(24,34,6,4);g.fillRect(62,34,6,4);
  if(broken){g.fillStyle='#14161c';g.beginPath();g.moveTo(80,10);g.lineTo(76,16);g.lineTo(82,20);g.lineTo(75,26);g.lineTo(80,34);g.lineTo(90,34);g.lineTo(86,22);g.fill();g.fillStyle='#ff8a3a';g.fillRect(79,18,3,2);g.fillRect(78,27,4,2);g.fillStyle='#ffd070';g.fillRect(80,18,1,1);
    g.fillStyle='#2e323e';[[66,12],[50,26],[30,14]].forEach(([x,y])=>g.fillRect(x,y,5,2));}
  },['#454a58','#646a7c','#2e323e',stripe,'#7ad0ff','#3a404c','#2a2e38','#14161c','#ff8a3a','#ffd070']);}
D2.wreck=shipSpr('#a83a30',true);D2.wreck2=shipSpr('#3a6aa8',false);
Object.assign(D2,{
  stalag:pixelize(12,24,g=>{g.fillStyle='#2a3444';g.beginPath();g.moveTo(1,23);g.lineTo(6,1);g.lineTo(11,23);g.fill();g.fillStyle='#3e4a5e';g.fillRect(5,4,1,16);g.fillStyle='#1a2230';g.fillRect(0,21,12,3);g.fillStyle='#6ac0f0';g.fillRect(6,9,1,1);},['#2a3444','#3e4a5e','#1a2230','#6ac0f0']),
  wpool:pixelize(28,10,g=>{ell(g,14,5,13,4.5,'#0e2a44');ell(g,13,4.5,10,3,'#1a4a72');g.fillStyle='#8ad8ff';g.fillRect(7,3,4,1);g.fillRect(17,5,3,1);g.fillStyle='#08141e';g.fillRect(2,8,24,1);},['#0e2a44','#1a4a72','#8ad8ff','#08141e']),
  cart:pixelize(36,22,g=>{g.fillStyle='#5a3a22';g.fillRect(2,10,30,6);g.fillStyle='#7a5232';g.fillRect(2,10,30,2);g.fillStyle='#c8b080';g.beginPath();g.moveTo(4,10);g.quadraticCurveTo(14,0,30,6);g.lineTo(30,10);g.fill();g.fillStyle='#a08a60';g.fillRect(8,6,16,1);
    ell(g,9,17,4,4,'#3a2414');ell(g,9,17,2,2,'#5a3a22');g.fillStyle='#3a2414';g.fillRect(24,16,8,3);g.fillStyle='#4a2c18';g.fillRect(28,12,2,8);},['#5a3a22','#7a5232','#c8b080','#a08a60','#3a2414','#4a2c18']),
  icepil:pixelize(14,36,g=>{g.fillStyle='#3a6a9a';g.fillRect(3,2,8,34);g.fillStyle='#6aa8d8';g.fillRect(4,2,3,34);g.fillStyle='#c8ecff';g.fillRect(5,4,1,26);ell(g,7,3,5,2.5,'#8ac8f0');g.fillStyle='#24486a';g.fillRect(1,33,12,3);},['#3a6a9a','#6aa8d8','#c8ecff','#8ac8f0','#24486a']),
  coffin:pixelize(34,18,g=>{g.fillStyle='#4a7aaa';g.fillRect(1,4,32,13);g.fillStyle='#8ac0e8';g.fillRect(1,4,32,3);g.fillRect(1,4,2,13);g.fillStyle='#1a2a40';g.fillRect(6,9,22,4);ell(g,8,11,3,2.5,'#1a2a40');g.fillStyle='#c8ecff';g.fillRect(20,6,6,1);g.fillRect(4,14,3,1);g.fillStyle='#2a4a6a';g.fillRect(0,16,34,2);},['#4a7aaa','#8ac0e8','#1a2a40','#c8ecff','#2a4a6a']),
});
// 道具定义：图、光、发光动画
const PROP={stalag:{i:'stalag'},wpool:{i:'wpool',L:['#50b0ff',26,.5],G:'bub',gc:'#8ad8ff'},cart:{i:'cart'},icepil:{i:'icepil',L:['#80c8ff',34,.55],G:'glint',gc:'#c8ecff',gy:24},coffin:{i:'coffin',L:['#80c8ff',50,.7],G:'pulse',gc:'#a8e0ff',gy:10},wreck:{i:'wreck',L:['#ff8a3a',60,.7,1],G:'wreckfire'},wreck2:{i:'wreck2',L:['#7ad0ff',40,.35],G:'win'},hull:{i:'hull',L:['#ff8a3a',44,.6,1],G:'fire'},crate2:{i:'crate2'},debris:{i:'debris',old:1},crystal:{i:'crystal',old:1},plant:{i:'plant',old:1},rock:{i:'rock',old:1},stele:{i:'stele',old:1},
  goo:{i:'goo',L:['#9a50e0',22,.5],G:'bub',gc:'#c090ff'},ggoo:{i:'ggoo',L:['#70e040',22,.5],G:'bub',gc:'#b0ff80'},
  mushT:{i:'mushT',L:['#40e0c8',40,.65],G:'cap',gc:'#80fff0',gy:18},mushP:{i:'mushP',L:['#e060e0',30,.55],G:'cap',gc:'#ff90f0',gy:13},mushS:{i:'mushS',L:['#40e0c8',14,.4]},
  fire:{i:'fire',L:['#ffa040',70,.85,1],G:'camp'},lantern:{i:'lantern',L:['#ffb050',34,.6,.4],G:'lamp',gc:'#ffc060',gy:15},
  ice:{i:'ice',L:['#80c8ff',30,.5],G:'glint',gc:'#c8ecff',gy:14},frozen:{i:'frozen',L:['#80c8ff',18,.35]},
  mast:{i:'mast',L:['#ff4040',22,.4],G:'blink',gc:'#ff4040',gy:43},dish:{i:'dish',G:'blink',gc:'#60ffd0',gy:12},
  cont:{i:'cont'},contB:{i:'contB'},lamp:{i:'lamp',L:['#ffe070',24,.6],G:'blink',gc:'#ffe070',gy:4},
  pod:{i:'pod',L:['#9aff60',26,.55],G:'pulse',gc:'#b0ff70',gy:8},egg:{i:'egg',L:['#9aff60',22,.45],G:'pulse',gc:'#c8ff80',gy:9},eggP:{i:'eggP',L:['#c070ff',22,.5],G:'pulse',gc:'#e0a0ff',gy:9},
  tendril:{i:'tendril'},hpillar:{i:'hpillar',L:['#c070ff',40,.6],G:'pulse',gc:'#d090ff',gy:19},rib:{i:'rib'},
  ore1:{i:'pr_ore1',L:['#ffb060',20,.4]},ore2:{i:'pr_ore2',L:['#60c0ff',20,.4]},ore3:{i:'pr_ore3',L:['#ff70c0',20,.4]},
};
function propImg(k){const d=PROP[k]||{i:'pr_'+k};if(d.i.startsWith('pr_')){const s=SPR[d.i];return s?s.fr[0]:null;}return D2[d.i]||DECO[d.i];}
// 十五个场景（第 1–15 层）
const SCENES=[
 {n:'迫降残骸带',d:'飞船被截击后迫降的地方，残骸还在烧',tile:'scorch',amb:'#a08880',tint:'rgba(90,30,10,.10)',ember:'#ffa060',wx:'ash',blot:['rgba(0,0,0,.2)','rgba(60,20,0,.12)'],
  lm:[['wreck',-120,-30],['fire',-60,-24],['fire',-168,-20],['crate2',-34,-12],['crate2',-26,-4],['hull',100,64],['debris',70,-62],['debris',-140,60]],
  small:[['hull',3],['debris',4],['crate2',3],['pebbles',2],['rock',2]],big:[['deadtree',1],['boulder_g',1]],
  m:['飞船迫降，虫群涌来。活下去。','护住迫降的飞船，撑到虫潮退去','虫群在啃货舱，把它们打回去']},
 {n:'焦土荒原',d:'噬星族啃过的大地，连草根都不剩',tile:'earth',amb:'#9c8ca2',tint:'rgba(60,20,60,.10)',ember:'#d0a0ff',wx:'dust',blot:['rgba(0,0,0,.18)','rgba(60,20,80,.12)'],
  lm:[['rib',120,-24,2],['skull',92,-14,2],['bone',150,-8],['bone',70,10],['goo',-90,54,1.6],['deadgrove',-140,-30],['deadtree',-60,-60]],
  small:[['bone',3],['skull',2],['goo',3],['stump',2],['rock',2]],big:[['deadtree',2],['deadgrove',1],['boulder_b',1]],
  m:['穿过焦土，找到禾星商队的车辙','这片地被虫子啃空了，别停下','清出一条路，让代表团跟上']},
 {n:'菌语林',d:'二阶菌语族的蘑菇森林，蘑菇在小声喊救命',tile:'moss',amb:'#7496a2',tint:'rgba(0,60,60,.10)',ember:'#80fff0',wx:'spore',blot:['rgba(0,0,0,.2)','rgba(20,80,70,.12)'],
  lm:[['mushT',-110,-14,2.2],['mushT',-70,-40,1.5],['mushP',-150,-30,1.6],['mushS',-58,-10,1.6],['mushT',120,64,1.7],['mushP',96,44,1.2],['mushS',140,80,1.4]],
  small:[['mushS',4],['plant',3],['mstump',1],['mushP',2]],big:[['mushT',3],['mushP',1]],
  m:['菌语族在喊救命，虫子在啃它们','护住发光的蘑菇，它们在给代表团指路','孢子里藏着虫卵，一个都别放过']},
 {n:'地下暗河',d:'菌语林底下的暗河，水里有东西在动',tile:'cave',amb:'#6a84a8',tint:'rgba(10,40,90,.10)',ember:'#8ad0ff',wx:'drip',blot:['rgba(0,0,0,.22)','rgba(20,60,110,.12)'],
  lm:[['wpool',-110,-20,2.2],['stalag',-150,-40,1.6],['stalag',-70,-50,1.2],['wpool',120,60,1.6],['stalag',140,30,1.4],['mushS',-40,-30,1.4]],
  small:[['stalag',3],['wpool',2],['pebbles',2],['mushS',1],['rock',2]],big:[['rocks_g',1],['stalag',2],['tallrock',1]],
  m:['顺着暗河走，代表团就在下游','水里的东西盯上你了','别掉进水里，那下面不是鱼']},
 {n:'禾星商队营地',d:'禾二丫的商队在这里扎营过夜',tile:'camp',amb:'#a8907e',tint:'rgba(80,40,10,.08)',ember:'#ffc070',wx:'firefly',blot:['rgba(0,0,0,.16)','rgba(80,50,20,.1)'],
  lm:[['tent',-56,-72],['tent',60,-76],['hut',0,-96],['fire',0,-52,1.4],['lantern',-30,-46],['lantern',34,-46],['barrel',84,-52],['barrel',94,-46],['sacks',-84,-46],['crate',100,-36],['crate',-100,-30]],
  small:[['barrel',3],['crate',3],['sacks',2],['lantern',2],['pebbles',1]],big:[['tent',2],['hut',1],['fire',2]],
  m:['守住营地的篝火','禾二丫在收摊，帮她挡住虫潮','货车不能丢，那是禾星人的全部家当']},
 {n:'赤岩峡谷',d:'禾星商队要穿过的峡谷，路边翻着一辆货车',tile:'canyon',amb:'#b48e7e',tint:'rgba(120,40,10,.10)',ember:'#ffb080',wx:'dust',blot:['rgba(0,0,0,.18)','rgba(120,50,20,.12)'],
  lm:[['cart',-110,-30,1.6],['crate',-60,-24],['barrel',-150,-14],['sacks',-80,-6],['boulder_b',120,-50],['deadtree',140,60]],
  small:[['bone',2],['skull',1],['pebbles',2],['rock',2],['stump',1]],big:[['boulder_b',2],['rocks_b',2],['deadtree',1],['cart',1]],
  m:['把禾星商队护送到峡谷另一头','峡谷两边的石头后面有东西','翻掉的货车还能救回来一些']},
 {n:'岩甲旧矿',d:'一阶岩甲族废弃的矿坑，石缝里嵌着晶石',tile:'rock',amb:'#8e8eb0',tint:'rgba(40,30,70,.10)',ember:'#ffc080',wx:'motes',blot:['rgba(0,0,0,.22)','rgba(80,60,20,.08)'],
  lm:[['arch',-112,-30,1.5],['ore1',-78,-18,1.5],['ore2',-148,-14,1.5],['tallrock',-170,-44],['crystal',-60,-30,1.5],['boulder_g',124,56],['crystal',104,-40,1.6],['ore3',130,-30,1.3]],
  small:[['ore1',2],['ore2',2],['ore3',1],['crystal',3],['pebbles',2]],big:[['boulder_g',1],['rocks_g',1],['tallrock',1],['boulder_b',1]],
  m:['岩甲族的老矿道，石头里还嵌着晶石','虫子从矿道深处爬出来了','顺手挖点晶石，禾二丫会收']},
 {n:'冰封雪原',d:'这里的冷，历飞雨好像在哪儿见过',tile:'snow',amb:'#aabcdc',tint:'rgba(40,80,140,.10)',ember:'#ffffff',wx:'snow',blot:['rgba(40,60,100,.12)','rgba(255,255,255,.06)'],
  lm:[['snowgrove',-130,-40,1.2],['ice',-70,-18,2.2],['ice',-48,-8,1.5],['ice',112,44,2],['frozen',80,64,1.6],['snowpine',150,-30],['snowrock',-100,60]],
  small:[['ice',3],['frozen',2],['snowrock',2]],big:[['snowpine',2],['snowgrove',1]],
  m:['这种冷，他好像在哪儿见过','冰下冻着虫子，别让它们醒过来','踩着雪往前走，信号塔就在山那头']},
 {n:'雪山冰洞',d:'和他沉睡了几百年的那个冰洞一模一样',tile:'icecave',amb:'#8aa0cc',tint:'rgba(40,80,160,.12)',ember:'#c8ecff',wx:'motes',blot:['rgba(0,0,0,.2)','rgba(80,140,220,.1)'],
  lm:[['coffin',0,-70,1.4],['icepil',-70,-60,1.5],['icepil',70,-60,1.5],['ice',-120,-20,1.8],['ice',120,-24,1.8],['frozen',-60,60,1.5]],
  small:[['ice',3],['frozen',1],['snowrock',2],['icepil',1]],big:[['icepil',2],['snowgrove',1]],
  m:['冰壁里好像映着另一个人的影子','这里太安静了，像有人在等他','他记得这种冷，冷到骨头里']},
 {n:'信号塔废墟',d:'旧时代的信号塔，修好它地球就能看到直播',tile:'grate',amb:'#7e98ac',tint:'rgba(0,50,70,.10)',ember:'#80f0ff',wx:'rain',blot:['rgba(0,0,0,.2)','rgba(20,60,80,.1)'],
  lm:[['mast',-100,-20,2.2],['dish',-56,-14,1.6],['ruin',-156,-20],['statue',96,-44],['pillar',128,52],['debris',64,72],['crate2',-70,40]],
  small:[['debris',3],['crate2',2],['dish',1],['pillar',1]],big:[['mast',2],['ruin',1],['statue',1],['arch',1]],
  m:['修好信号塔，让地球看到直播','给地球直播间来点好看的','守住天线，信号马上就通']},
 {n:'护航舰坠落点',d:'一艘没跑掉的四阶护航舰，栽在了这里',tile:'scorch',amb:'#8a94b0',tint:'rgba(20,40,100,.10)',ember:'#ffb070',wx:'ash',blot:['rgba(0,0,0,.2)','rgba(30,50,90,.1)'],
  lm:[['wreck2',-110,-36,1.5],['fire',-40,-30],['fire',-170,-20],['contB',110,-50],['debris',90,40],['hull',-70,60]],
  small:[['debris',3],['crate2',2],['hull',2],['pebbles',1]],big:[['wreck2',1],['contB',1],['boulder_g',1]],
  m:['四阶的船也会掉下来','跑得最快的，摔得也最狠','舰里的东西还能用，先把虫子清了']},
 {n:'星港停机坪',d:'四阶护航舰队停过的港口，他们已经先跑了',tile:'pad',amb:'#8e9cba',tint:'rgba(20,30,70,.08)',ember:'#ffe070',wx:'steam',blot:['rgba(0,0,0,.18)','rgba(30,40,80,.08)'],
  lm:[['wreck2',-110,-36],['cont',96,-56],['contB',100,-34],['cont',140,-44],['lamp',-70,10],['lamp',-70,50],['lamp',70,10],['lamp',70,50],['lamp',0,70]],
  small:[['lamp',4],['crate2',3],['barrel',1]],big:[['cont',2],['contB',2],['hull',1]],
  m:['护航舰队先跑了，停机坪只剩我们','清空停机坪，让飞船起飞','集装箱里有补给，守住它们']},
 {n:'母舰根须地',d:'母舰往地下扎的根，越往里越像活物',tile:'roots',amb:'#9a7484',tint:'rgba(80,20,50,.10)',ember:'#d090ff',wx:'spore2',blot:['rgba(0,0,0,.2)','rgba(80,20,60,.12)'],
  lm:[['tendril',-100,-30,2],['tendril',-140,-10,1.6],['egg',-70,-20,1.4],['tendril',120,50,1.8],['ggoo',90,-40,1.5],['rib',-20,70,1.4]],
  small:[['tendril',2],['egg',2],['ggoo',2],['bone',1],['stump',1]],big:[['tendril',2],['deadgrove',1],['rib',1]],
  m:['顺着根须往上走，就是母舰','根须在动，它知道你来了','这些根在吸这颗星球的养分']},
 {n:'虫巢外壁',d:'母舰的外壁在呼吸，往里走就是虫巢',tile:'flesh',amb:'#a27486',tint:'rgba(80,10,30,.10)',ember:'#b0ff70',wx:'spore2',blot:['rgba(0,0,0,.2)','rgba(80,0,30,.12)'],
  lm:[['tendril',-96,-26,2.2],['tendril',-62,-40,1.6],['pod',-128,-8,2],['pod',104,54,2],['tendril',128,44,1.6],['egg',72,-52,1.6],['egg',88,-46,1.2],['ggoo',-40,60,1.5]],
  small:[['egg',3],['ggoo',3],['bone',1],['pod',2]],big:[['tendril',2],['pod',2],['rib',1]],
  m:['虫巢的外壁在呼吸，往里走','卵囊在一起一伏，趁它们没孵出来打穿','离母舰核心不远了']},
 {n:'母舰核心',d:'噬星族虫巢母舰的心脏',tile:'core',amb:'#9a7ab0',tint:'rgba(90,10,60,.14)',ember:'#ff70c0',wx:'rise',blot:['rgba(0,0,0,.22)','rgba(90,20,120,.12)'],
  lm:Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2+.39;return ['hpillar',Math.round(Math.cos(a)*190),Math.round(Math.sin(a)*110)+20,1.4,
];}),
  small:[['eggP',3],['goo',2],['tendril',1]],big:[['hpillar',2],['rib',1]],
  m:['母舰的心跳越来越响','打穿虫巢母舰']},
];
function sceneOf(f){return SCENES[((Math.max(1,f||1)-1)%SCENES.length+SCENES.length)%SCENES.length];}
function wpickH(list,h){let tot=0;for(const [,w] of list)tot+=w;let r=h*tot;for(const [k,w] of list){if((r-=w)<0)return k;}return list[0][0];}
// 地面 + 道具（覆盖旧版）
function drawGroundLo(t){const sc=sceneOf(battle.floor);
  LC.save();LC.setTransform(1,0,0,1,LW/2-CX,LH/2-CY);LC.fillStyle=LC.createPattern(sceneTile(sc.tile),'repeat');LC.fillRect(CX-LW/2,CY-LH/2,LW,LH);
  for(let gx=Math.floor((CX-LW/2)/90)-1;gx<=Math.floor((CX+LW/2)/90)+1;gx++)for(let gy=Math.floor((CY-LH/2)/90)-1;gy<=Math.floor((CY+LH/2)/90)+1;gy++){const h=hash(gx*3+1,gy*5+2);if(h>.5)continue;
    LC.fillStyle=h<.3?sc.blot[0]:sc.blot[1];LC.beginPath();LC.ellipse(gx*90+hash(gx,gy+9)*90,gy*90+hash(gx+4,gy)*90,30+h*60,20+h*40,h*6,0,7);LC.fill();}
  LC.restore();const out=[];
  const put=(type,wx,wy,seed,flip,s)=>{const img=propImg(type);if(!img)return;s=s||1;const w=Math.round(img.width*s),h=Math.round(img.height*s),x=Math.round(wx-CX+LW/2),y=Math.round(wy-CY+LH/2);if(x<-w||y<-10||x>LW+w||y>LH+h+10)return;
    if(flip){LC.save();LC.translate(x,0);LC.scale(-1,1);LC.drawImage(img,-(w>>1),y-h,w,h);LC.restore();}else LC.drawImage(img,x-(w>>1),y-h,w,h);out.push({type,x,y,w,h,s,seed,def:PROP[type]});};
  for(const [k,lx,ly,s] of sc.lm||[])put(k,lx,ly,lx*3+ly,false,s);
  for(const [cs,list,thr,salt] of [[52,sc.small,.3,0],[130,sc.big,.55,77]]){
    for(let cx=Math.floor((CX-LW/2)/cs)-1;cx<=Math.floor((CX+LW/2)/cs)+1;cx++)for(let cy=Math.floor((CY-LH/2)/cs)-1;cy<=Math.floor((CY+LH/2)/cs)+2;cy++){
      const h=hash(cx+salt,cy-salt);if(h>thr)continue;if(Math.abs(cx*cs)<(salt?260:190)&&Math.abs(cy*cs)<(salt?170:110))continue;
      put(wpickH(list,h/thr),cx*cs+Math.floor(hash(cx+7+salt,cy-3)*cs*.8),cy*cs+Math.floor(hash(cx-5,cy+11+salt)*cs*.8),cx*7+cy,hash(cx,cy+salt+3)<.5);}}
  return out;}
function sceneLight(d,t){const f=d.def;if(!f||!f.L)return;const [c,r,a,fl]=f.L;light(d.x,d.y-Math.min(d.h*.5,20),r,c,a+(fl?Math.sin(t*13+d.seed)*.1*fl+Math.sin(t*7.3+d.seed)*.06*fl:Math.sin(t*2+d.seed)*.08));}
function sceneGlow(d,t){const f=d.def;if(!f||!f.G)return;const gy=f.gy?f.gy*(d.s||1):d.h*.5,c=f.gc;
  switch(f.G){
  case 'fire':for(let k=0;k<5;k++){const ph=(t*1.3+k*.21+d.seed*.13)%1;EC.globalAlpha=1-ph;EC.fillStyle=ph<.4?'#ffd070':'#ff7030';EC.fillRect(Math.round(d.x+4+Math.sin(t*3+k*2)*4+k-2),Math.round(d.y-9-ph*26),1,1);}EC.globalAlpha=1;glow(d.x+5,d.y-8,8,'#ff9a40',.55+Math.sin(t*13+d.seed)*.15);break;
  case 'camp':for(let k=0;k<9;k++){const ph=(t*1.8+k*.11+d.seed*.1)%1;EC.globalAlpha=(1-ph)*.9;EC.fillStyle=ph<.3?'#fff0b0':ph<.6?'#ffb040':'#ff5020';const w=ph<.3?2:1;EC.fillRect(Math.round(d.x-3+(k%5)*1.6+Math.sin(t*5+k)*1.5),Math.round(d.y-5-ph*16),w,w);}
    EC.globalAlpha=1;glow(d.x,d.y-6,12+Math.sin(t*17)*1.5,'#ff9a40',.8);break;
  case 'cap':glow(d.x,d.y-gy,9,c,.35+Math.sin(t*2+d.seed)*.15);break;
  case 'lamp':glow(d.x,d.y-gy,6,c,.6+Math.sin(t*9+d.seed)*.1);break;
  case 'glint':{const ph=(t*.5+d.seed*.37)%1;if(ph<.15){EC.globalAlpha=1-ph/.15;EC.fillStyle='#ffffff';EC.fillRect(Math.round(d.x),Math.round(d.y-gy-2),1,5);EC.fillRect(Math.round(d.x-2),Math.round(d.y-gy),5,1);EC.globalAlpha=1;}glow(d.x,d.y-gy,6,c,.25);break;}
  case 'wreckfire':for(let k=0;k<10;k++){const ph=(t*1.1+k*.1+d.seed*.13)%1;EC.globalAlpha=(1-ph)*.9;EC.fillStyle=ph<.35?'#ffd070':'#ff6020';EC.fillRect(Math.round(d.x+d.w*.32+Math.sin(t*2.5+k*1.7)*4*d.s),Math.round(d.y-d.h*.5-ph*36),1,1);}EC.globalAlpha=1;glow(d.x+d.w*.33,d.y-d.h*.4,12*d.s,'#ff8a3a',.6+Math.sin(t*13)*.15);break;
  case 'win':glow(d.x,d.y-d.h*.55,10,'#7ad0ff',.15);break;
  case 'blink':if(Math.sin(t*4+d.seed)>.2)glow(d.x,d.y-gy,5,c,.9);break;
  case 'pulse':glow(d.x,d.y-gy,6+Math.sin(t*3+d.seed)*2,c,.45+Math.sin(t*3+d.seed)*.25);break;
  case 'bub':{const ph=(t*.8+d.seed*.29)%1;if(ph<.5){EC.globalAlpha=1-ph*2;EC.fillStyle=c;EC.fillRect(Math.round(d.x-4+(d.seed%7)),Math.round(d.y-4-ph*4),1,1);EC.globalAlpha=1;}glow(d.x,d.y-4,6,c,.2);break;}
  }}
// 楼层配色改成跟场景走
function floorTheme(b){const s=sceneOf(b.floor);if(b.kind==='elite')return {amb:s.amb,tint:'rgba(120,10,30,.12)',ember:'#ff8a8a'};return {amb:s.amb,tint:s.tint,ember:s.ember};}
// 天气（覆盖旧的雾）
const WX={ash:{n:70,col:'#b0a8a0',a:.35,vx:-6,vy:14,sz:1,emb:1},dust:{n:50,col:'#c8a890',a:.18,vx:-90,vy:4,len:5},spore:{n:60,col:'#80fff0',a:.6,vx:2,vy:-8,sz:1,sway:6,gl:1},
  firefly:{n:22,col:'#ffe080',a:.9,vx:0,vy:0,sz:1,sway:14,gl:1,blink:1},motes:{n:60,col:'#d0c0a0',a:.3,vx:0,vy:6,sz:1,sway:3},snow:{n:110,col:'#ffffff',a:.75,vx:-8,vy:22,sz:2,sway:8},
  drip:{n:40,col:'#8ad0ff',a:.35,vx:0,vy:120,len:3},rain:{n:90,col:'#a8d0ff',a:.28,vx:-30,vy:160,len:6},steam:{n:40,col:'#d8e0f0',a:.12,vx:4,vy:-10,sz:2,sway:4},spore2:{n:60,col:'#b0ff70',a:.55,vx:1,vy:-10,sz:1,sway:5,gl:1},
  rise:{n:60,col:'#e080ff',a:.6,vx:0,vy:-18,sz:1,sway:4,gl:1}};
function drawFog(){const b=battle,t=b.time,sc=sceneOf(b.floor),w=WX[sc.wx];if(!w)return;
  if(!b._wx||b._wxk!==sc.wx){b._wxk=sc.wx;b._wx=Array.from({length:w.n},()=>({x:Math.random(),y:Math.random(),v:.5+Math.random()*.8,p:Math.random()*6.28,d:Math.random()<.3?1.4:1}));}
  for(const e of b._wx){const x=((e.x*LW-CX*.3*e.d+t*w.vx*e.v+Math.sin(t*.8+e.p)*(w.sway||0))%LW+LW)%LW,y=((e.y*LH-CY*.3*e.d+t*w.vy*e.v)%LH+LH)%LH;
    let a=w.a*(w.blink?Math.max(0,Math.sin(t*2+e.p)):1);if(a<=0)continue;EC.globalAlpha=a;EC.fillStyle=w.col;
    if(w.len){const L=w.len*e.d,ang=Math.atan2(w.vy,w.vx);for(let k=0;k<L;k++)EC.fillRect(Math.round(x-Math.cos(ang)*k),Math.round(y-Math.sin(ang)*k),1,1);}
    else{const s=w.sz>1&&e.d>1?2:1;EC.fillRect(Math.round(x),Math.round(y),s,s);}
    if(w.gl&&e.d>1)glow(x,y,3,w.col,a*.5);}
  EC.globalAlpha=1;
  if(w.emb){if(!b._emb)b._emb=Array.from({length:30},()=>({x:Math.random(),y:Math.random(),v:.3+Math.random()*.7,p:Math.random()*6}));EC.fillStyle=sc.ember;
    for(const e of b._emb){const x=((e.x*LW-CX*.2+Math.sin(t*.7+e.p)*6)%LW+LW)%LW,y=((e.y*LH-t*14*e.v-CY*.2)%LH+LH)%LH;EC.globalAlpha=.3+.4*Math.abs(Math.sin(t*1.5+e.p));EC.fillRect(Math.round(x),Math.round(y),1,1);}EC.globalAlpha=1;}}
// 进场时的场景名
function drawSceneBanner(F,Z){const b=battle;if(!b||b.kind==='boss'||b.time>3.6)return;const sc=sceneOf(b.floor),k=b.time,a=Math.min(1,k*2.5,(3.6-k)*1.6);if(a<=0)return;
  const y=H*.36,w=Math.min(W*.5,620*Z);SC.save();SC.globalAlpha=a;
  const gr=SC.createLinearGradient(W/2-w/2,0,W/2+w/2,0);gr.addColorStop(0,'rgba(8,6,16,0)');gr.addColorStop(.2,'rgba(8,6,16,.72)');gr.addColorStop(.8,'rgba(8,6,16,.72)');gr.addColorStop(1,'rgba(8,6,16,0)');
  SC.fillStyle=gr;SC.fillRect(W/2-w/2,y-F*2,w,F*4.6);SC.fillStyle='#ffd23c';SC.fillRect(W/2-w*.3,y-F*2,w*.6,2);SC.fillRect(W/2-w*.3,y+F*2.6-2,w*.6,2);
  txt(`第 ${b.floor} 层${b.kind==='elite'?' · 精英擂台':''}`,W/2,y-F*.3,F,'#bdb6d4','center');txt(sc.n,W/2,y+F*1.8,F*2,'#ffe08a','center');
  SC.restore();SC.globalAlpha=1;}

// ===== v9 场景特殊怪物 + 宝箱 =====
const CHAMPS={
 1:{k:'ch1',n:'熔铁傀儡',d:'残骸里的废铁被虫液粘成了人形，浑身冒火',sc:1.9,r:32,spd:72,ab:['charge','pools'],col:'#ff8a3a',pool:'fire',sh:14},
 2:{k:'ch2',n:'噬地巨眼',d:'啃光这片土地的就是它',sc:3.4,r:38,spd:62,ab:['ring','summon'],col:'#c070ff',fly:16,minion:'swarm',sh:12},
 3:{k:'ch3',n:'腐菌母株',d:'被虫卵寄生的菌语族长老',sc:3.2,r:38,spd:46,ab:['pools','summon'],col:'#80ff60',pool:'spore',minion:'shell',sh:13},
 4:{k:'ch10',n:'暗河蜥人',d:'暗河里的蜥人，被虫液泡成了怪物',sc:1.7,r:30,spd:88,ab:['charge','pools'],col:'#50c0ff',pool:'water',sh:14},
 5:{k:'ch4',n:'劫货虫匪头目',d:'专抢禾星商队的货',sc:3.0,r:34,spd:86,ab:['bombs','charge'],col:'#ffc040',sh:13},
 6:{k:'ch11',n:'峡谷游骑',d:'躲在石头后面放冷箭的游骑',sc:2.6,r:26,spd:90,ab:['spears','bombs'],col:'#ffa050',bc:'#ffc080',keep:240,sh:11},
 7:{k:'ch5',n:'堕化岩甲卫',d:'被虫子占了身子的岩甲族矿工头，皮硬得像石头',sc:1.7,r:38,spd:52,ab:['slam','charge'],col:'#c8c0e0',armor:.6,sh:18},
 8:{k:'ch6',n:'霜裔猎手',d:'冰原上的猎人，枪尖带着寒气',sc:1.9,r:30,spd:96,ab:['spears','blink'],col:'#8ad8ff',bc:'#bfefff',keep:230,sh:12},
 9:{k:'ch12',n:'冰洞尸将',d:'冻在冰洞里的古代战士，被虫子唤醒了',sc:2.0,r:32,spd:55,ab:['slam','summon'],col:'#bfe8ff',armor:.75,minion:'swarm',sh:15},
 10:{k:'ch7',n:'雷蚀机兵',d:'信号塔的电都被它吸走了',sc:1.75,r:34,spd:82,ab:['storm','triple'],col:'#60fff0',sh:15},
 11:{k:'ch13',n:'失控护航机甲',d:'四阶护航舰上的机甲，驾驶员已经不在了',sc:2.6,r:30,spd:70,ab:['ring','charge'],col:'#60c8ff',sh:13},
 12:{k:'ch8',n:'赤鳞佣兵',d:'四阶赤鳞族的逃兵，收了虫族的钱',sc:1.8,r:30,spd:106,ab:['triple','spears'],col:'#ff5040',bc:'#ff8a6a',sh:12},
 13:{k:'ch14',n:'根须傀儡',d:'被母舰根须穿透的尸体，还在走',sc:1.7,r:30,spd:90,ab:['pools','triple'],col:'#c060ff',pool:'acid',sh:14},
 14:{k:'ch9',n:'孵巢祭司',d:'虫巢的守卫，靠卵囊源源不断地造兵',sc:1.9,r:30,spd:60,ab:['orbs','summon'],col:'#a0ff50',minion:'burster',keep:210,sh:12},
};
for(const f in CHAMPS){const c=CHAMPS[f];EVIS[c.k]={w:c.k+'_run',h:c.k+'_hit',d:c.k+'_death',sh:c.sh,col:c.col,fly:c.fly||0};}
const CH_WIND={charge:.75,triple:.5,pools:.6,ring:.6,summon:.8,bombs:.45,slam:.85,spears:.55,blink:.35,storm:.35,orbs:.6};
function spawnChamp(){const b=battle,c=CHAMPS[b.floor];if(!c)return;const p=spawnPos(300),f=DF(b.floor),hp0=Math.round((600+(b.floor-1)*92)/10)*10;
  const e={type:c.k,champ:true,cfg:c,big:true,x:p.x,y:p.y,vx:0,vy:0,kbx:0,kby:0,r:c.r,hp:hp0,maxHp:hp0,spd:c.spd,dmg:14+f*2,adm:16+f*2,xp:25,mass:20,anim:0,flash:0,slowT:0,ang:0,
    act:'walk',actT:2.2,abi:0,sc:c.sc,armor:c.armor,born:b.time,orbCd:0,auraCd:0,dead:false,name:`${c.n} · 场景异种`};
  b.enemies.push(e);b.champ=e;b.hz=b.hz||[];shake(12);sfx('boom');fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);
  msg(`${c.n}出现了！打死它会掉宝箱`,3.4,true);}
function champFrame(e){const c=e.cfg,t=battle.time;let s=SPR[c.k+'_run'],i=Math.floor(e.anim*1.6);
  if(e.act==='wind'){s=SPR[c.k+'_atk'];i=Math.floor((1-e.actT/CH_WIND[e.ab])*s.n*.5);}
  else if(e.act==='exec'){s=SPR[c.k+'_atk'];i=Math.floor(s.n*.5+t*14)%s.n;}
  return [s,clamp(i,0,999)%s.n];}
function champAI(e,dt,d,ux,uy){const b=battle,c=e.cfg,p=player,rage=e.hp<e.maxHp*.4;
  if(rage&&!e.rage){e.rage=true;msg(`${c.n}发狂了！`,2,true);shake(10);}
  const sp=e.spd*(rage?1.25:1);e.actT-=dt;
  if(e.act==='walk'){let tx=ux,ty=uy;if(c.keep){if(d<c.keep*.8){tx=-ux;ty=-uy;}else if(d<c.keep*1.15){tx=-uy;ty=ux;}}
    e.vx+=(tx*sp-e.vx)*Math.min(1,dt*4);e.vy+=(ty*sp-e.vy)*Math.min(1,dt*4);
    if(e.actT<=0){e.ab=c.ab[e.abi++%c.ab.length];e.act='wind';e.actT=CH_WIND[e.ab];e.ax=ux;e.ay=uy;e.cnt=3;champPrep(e);}}
  else if(e.act==='wind'){e.vx*=.85;e.vy*=.85;if(e.ab==='charge'||e.ab==='triple'){e.ax=lerp(e.ax,ux,.08);e.ay=lerp(e.ay,uy,.08);}
    if(e.actT<=0)champExec(e,ux,uy);}
  else if(e.act==='exec'){
    if(e.ab==='charge'||e.ab==='triple'){const l=Math.hypot(e.ax,e.ay)||1,v=e.ab==='charge'?640:760;e.vx=e.ax/l*v;e.vy=e.ay/l*v;
      puff(e.x,e.y,2,c.col,60,3,.3);
      if(c.pool==='fire'&&(e._tr=(e._tr||0)-dt)<=0){e._tr=.07;b.hz.push({k:'pool',x:e.x,y:e.y+8,r:24,t:.6,grow:.6,life:2.4,dmg:e.adm*.6,col:'#ff7a2a'});}}
    else{e.vx*=.8;e.vy*=.8;}
    if(e.actT<=0){if(e.ab==='triple'&&--e.cnt>0){e.act='wind';e.actT=.3;e.ax=ux;e.ay=uy;return;}e.act='walk';e.actT=rand(1.5,2.3)*(rage?.7:1);}}
}
function champPrep(e){const b=battle,p=player,c=e.cfg;
  if(e.ab==='bombs'){for(let i=0;i<4+(e.rage?2:0);i++){const a=rand(0,6.28),r=i?rand(50,130):0;b.hz.push({k:'bomb',sx:e.x,sy:e.y-30,x:p.x+Math.cos(a)*r+p.vx*.5,y:p.y+Math.sin(a)*r+p.vy*.5,r:58,t:-i*.12,land:1.15,dmg:e.adm});}}
  if(e.ab==='storm'){const n=e.rage?8:6;for(let i=0;i<n;i++){const a=rand(0,6.28),r=i?rand(60,170):0;b.hz.push({k:'storm',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:46,t:-i*.11,land:1.0,dmg:e.adm});}}
  if(e.ab==='blink'){puff(e.x,e.y,20,c.col,200,3,.4);}}
function champExec(e,ux,uy){const b=battle,p=player,c=e.cfg,a0=Math.atan2(uy,ux);e.act='exec';e.actT=.35;
  switch(e.ab){
  case 'charge':e.actT=.5;sfx('dash');break;
  case 'triple':e.actT=.26;sfx('dash');break;
  case 'pools':{const col={spore:'#80ff50',water:'#50b0ff',acid:'#c060ff'}[c.pool]||'#ff7a2a';for(let i=0;i<(e.rage?5:3);i++){const a=rand(0,6.28),r=i?rand(70,150):0;b.hz.push({k:'pool',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:50,t:0,grow:.8,life:4,dmg:e.adm*.8,col});}break;}
  case 'ring':{const n=e.rage?24:18;for(let w=0;w<2;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;for(let i=0;i<n;i++){const a=(i+w*.5)/n*Math.PI*2;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(a)*175,vy:Math.sin(a)*175,r:6,dmg:e.adm*.8,life:4.5,boss:true});}},w*380);break;}
  case 'summon':{const n=5+Math.floor(DF(b.floor)/2);for(let i=0;i<n;i++){const a=i/n*6.28;const m=spawnEnemy(c.minion||'swarm',e.x+Math.cos(a)*e.r*1.5,e.y+Math.sin(a)*e.r*1.5);m.born=b.time;}puff(e.x,e.y,24,c.col,220,4,.5);e.actT=.5;break;}
  case 'slam':{shake(14);sfx('boom');fxSpr('dust',e.x,e.y+20,2.4,18);for(let w=0;w<(e.rage?3:2);w++)b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:-w*.45,v:270,R:440,dmg:e.adm,col:c.col});e.actT=.5;break;}
  case 'spears':{for(let w=0;w<(e.rage?3:2);w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const a1=Math.atan2(player.y-e.y,player.x-e.x);for(let i=-2;i<=2;i++){const a=a1+i*.2;b.ebul.push({x:e.x,y:e.y-14,vx:Math.cos(a)*330,vy:Math.sin(a)*330,r:7,dmg:e.adm*.7,life:2.6,cb:c.bc||c.col});}},w*300);break;}
  case 'blink':{const a=rand(0,6.28);e.x=p.x+Math.cos(a)*170;e.y=p.y+Math.sin(a)*170;e.vx=e.vy=0;puff(e.x,e.y,20,c.col,200,3,.4);fxSpr('smoke',e.x,e.y,1.6,18);e.act='walk';e.actT=.35;e.abi=0;break;}
  case 'storm':e.actT=.6;break;
  case 'orbs':{for(let i=0;i<(e.rage?7:5);i++){const a=a0+(i-2)*.5;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:8,dmg:e.adm*.7,life:5,home:1,cb:c.col});}e.actT=.5;break;}
  }}
function updChampFx(dt){const b=battle,p=player;
  if(b.kind==='battle'&&!b.champDone&&!b.won&&b.time>Math.max(8,b.dur*.22)){b.champDone=true;spawnChamp();}
  for(const bl of b.ebul)if(bl.home){const a=Math.atan2(p.y-bl.y,p.x-bl.x),cur=Math.atan2(bl.vy,bl.vx);let da=Math.atan2(Math.sin(a-cur),Math.cos(a-cur));const na=cur+clamp(da,-1.6*dt,1.6*dt),v=Math.hypot(bl.vx,bl.vy);bl.vx=Math.cos(na)*v;bl.vy=Math.sin(na)*v;}
  if(b.hz&&b.hz.length){b.hz=b.hz.filter(h=>{h.t+=dt;if(b.won)return false;const dd=Math.hypot(p.x-h.x,p.y-h.y);
    if(h.k==='pool'){if(h.t>h.grow&&dd<h.r)hurt(Math.round(h.dmg));if(Math.random()<.15)b.parts.push({x:h.x+rand(-h.r,h.r)*.7,y:h.y+rand(-h.r,h.r)*.4,vx:0,vy:-rand(20,50),life:.6,max:.6,size:2,col:h.col});return h.t<h.grow+h.life;}
    if(h.k==='bomb'||h.k==='storm'){if(h.t>=h.land&&!h.done){h.done=true;if(dd<h.r)hurt(Math.round(h.dmg));shake(h.k==='bomb'?7:5);
        if(h.k==='bomb'){fxSpr('boom',h.x,h.y,1.8,22);puff(h.x,h.y,14,'#ffb040',220,3,.4);}else{fxSpr('thunder',h.x,h.y-30,2.2,20);puff(h.x,h.y,10,'#a0fff8',200,2.5,.35);}sfx('boom');}
      return h.t<h.land+.3;}
    if(h.k==='wave'){if(h.t<0)return true;h.r=h.t*h.v;if(!h.hit&&Math.abs(dd-h.r)<18){h.hit=true;hurt(Math.round(h.dmg));}return h.r<h.R;}
    return false;});}
  // 宝箱
  const c=b.chest;if(c&&!c.opened){c.t+=dt;if(c.t>.6&&(Math.hypot(p.x-c.x,p.y-c.y)<40||(b.won&&b.wonT>1.4)))openChest();}
}
function dropChest(e,boss){const b=battle;b.chest={x:e.x,y:e.y+e.r*.6,t:0,opened:false,boss,from:boss?'虫巢母舰':e.cfg.n};
  setTimeout(()=>{if(battle===b&&!b.won)msg('宝箱掉出来了！走过去打开',2.6);},700);}
function chestRewards(boss){const f=DF(battle.floor),out=[];const cr=ri(30,50)+f*8+(boss?60:0);run.crystals+=cr;out.push({seal:sealHtml('晶','alien'),name:`晶石 × ${cr}`,desc:'噬星族体内结出来的晶石，禾二丫最爱收这个',rar:1});
  const pool=[['heal',3],['stat',2],['book',3],['relic',boss?99:2]];const got=new Set();
  for(let n=0;n<(boss?3:2);n++){const left=pool.filter(([k])=>!got.has(k));const k=wpick(left,Math.random());got.add(k);
    if(k==='heal'){const h=Math.round(S.maxHp*.4);run.hp=Math.min(S.maxHp,run.hp+h);out.push({seal:icoSeal('shop_pill','jade','丸'),name:'九花玉露丸',desc:`回复 ${h} 点生命`,rar:2});}
    else if(k==='stat'){const sk=pick(Object.keys(STATS)),s=STATS[sk];s.a();computeStats();out.push({seal:sealHtml(s.ic,''),name:`${s.n}丹`,desc:`服下后 ${s.d}`,rar:2});}
    else if(k==='book'){const un=SKILL_POOL.filter(x=>!run.skills[x]),up=Object.keys(run.skills).filter(x=>x!=='wrench'&&run.skills[x]<SK[x].max);
      if(un.length&&skillCount()<6){const x=pick(un);gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍 · ${SK[x].n}`,desc:`想起来了：${SK[x].n}（${SK[x].k}）`,rar:3});}
      else if(up.length){const x=pick(up),lv=gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍残页 · ${SK[x].n}`,desc:`${SK[x].n} 通到了第 ${lv} 重`,rar:3});}
      else{run.crystals+=60;out.push({seal:sealHtml('晶','alien'),name:'晶石 × 60',desc:'武功都已大成，秘籍换成了晶石',rar:1});}}
    else{const r=gainRelic();if(r)out.push({seal:relicSeal(r),name:RELICS[r].n,desc:RELICS[r].d,rar:4});else out.push({seal:sealHtml('晶','alien'),name:'晶石 × 60',desc:'遗物都收齐了，换成了晶石',rar:1});}}
  computeStats();return out;}
function openChest(){const b=battle,c=b.chest;c.opened=true;c.openT=b.time;b.paused=true;sfx('lv');shake(6);puff(c.x,c.y-10,30,'#ffd070',240,3,.6);
  const items=chestRewards(c.boss);
  const el=setUI(`<div class="panel chestp"><div class="sub" style="letter-spacing:.3em">宝 箱</div><h2>${esc(c.from)}留下的宝箱</h2>
    <div class="cards">${items.map((o,i)=>cardHtml({i,rar:o.rar,seal:o.seal,name:o.name,desc:o.desc})).join('')}</div>
    <div class="row" style="margin-top:18px"><button class="btn" id="ok">收下</button></div></div>`,'dim');
  let done=false;const go=()=>{if(done)return;done=true;resume();};el.querySelector('#ok').addEventListener('click',go);el.querySelectorAll('.card').forEach(c=>c.addEventListener('click',go));uiKey=e=>{if(e.code==='Enter'||e.code==='Space')go();};setTimeout(()=>el.querySelector('#ok').focus(),30);}
// ---- 画面 ----
function drawChest(){const b=battle,c=b.chest,s=SPR.chest;if(!c||!s)return;const q=w2l(c.x,c.y),bob=c.opened?0:Math.round(Math.abs(Math.sin(b.time*3))*-2);
  const drop=c.t<.4?Math.round((1-c.t/.4)*30):0;LC.drawImage(shadowTex(9),q.x-9,q.y-2);drawSpr(LC,s,c.opened?1:0,q.x,q.y+bob-drop,false,1);c._q={x:q.x,y:q.y+bob-drop};}
function drawChestGlow(){const b=battle,c=b.chest;if(!c||!c._q)return;const q=c._q,t=b.time;
  if(!c.opened){glow(q.x,q.y-8,14+Math.sin(t*4)*3,'#ffd070',.55);if(Math.random()<.3)b.parts.push({x:c.x+rand(-14,14),y:c.y+rand(-10,6),vx:0,vy:-rand(30,60),life:.6,max:.6,size:2,col:'#ffe08a'});
    EC.fillStyle='#ffe08a';const y=Math.round(q.y-34+Math.sin(t*5)*2);EC.fillRect(q.x-1,y,3,1);EC.fillRect(q.x,y+1,1,2);}
  else if(t-c.openT<1.2)glow(q.x,q.y-10,30*(1-(t-c.openT)/1.2),'#fff0b0',.8);}
function drawChampAura(){const b=battle,e=b.champ;if(!e||e.dead||!e._q)return;const q=e._q,t=b.time,c=e.cfg;EC.globalAlpha=.55+Math.sin(t*5)*.15;EC.strokeStyle=c.col;EC.lineWidth=1;
  EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,c.sh*1.8+Math.sin(t*4)*2,c.sh*.6,0,0,7);EC.stroke();EC.globalAlpha=1;
  if(Math.random()<.5)b.parts.push({x:e.x+rand(-24,24),y:e.y+rand(-10,24),vx:0,vy:-rand(30,80),life:.7,max:.7,size:rand(2,3),col:c.col});
  if(e.rage)glow(q.x,q.y-20,20,c.col,.25+Math.sin(t*10)*.1);
  const y=Math.round((q.top||q.y-50)-10+Math.sin(t*4)*2);EC.fillStyle=c.col;EC.fillRect(q.x-2,y,5,1);EC.fillRect(q.x-1,y+1,3,1);EC.fillRect(q.x,y+2,1,1);}
// 在世界层（发光、加法混合）画招式预警、地面危险区、弹幕
function drawChampFx(){const b=battle,t=b.time;const e=b.champ;
  if(e&&!e.dead&&e.act==='wind'&&(e.ab==='charge'||e.ab==='triple')){const a=Math.atan2(e.ay,e.ax);ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);ctx.fillStyle=`rgba(255,60,60,${.12+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.strokeStyle='rgba(255,90,70,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.restore();}
  if(e&&!e.dead&&e.act==='wind'&&e.ab==='slam'){const k=1-e.actT/CH_WIND.slam;ctx.strokeStyle=`rgba(255,80,80,${.3+k*.5})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+10,60+k*40,(60+k*40)*.55,0,0,7);ctx.stroke();}
  for(const h of b.hz||[]){
    if(h.k==='pool'){const g=Math.min(1,h.t/h.grow),fade=Math.min(1,(h.grow+h.life-h.t)*2);ctx.globalAlpha=fade;
      if(h.t<h.grow){ctx.strokeStyle='rgba(255,70,70,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.fillStyle='rgba(255,60,60,.12)';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*g,h.r*.55*g,0,0,7);ctx.fill();}
      else{ctx.fillStyle=h.col;ctx.globalAlpha=fade*(.22+Math.sin(t*6+h.x)*.05);ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.fill();ctx.globalAlpha=fade*.7;ctx.strokeStyle=h.col;ctx.lineWidth=2;ctx.stroke();}
      ctx.globalAlpha=1;}
    else if(h.k==='bomb'||h.k==='storm'){if(h.t<0)continue;const k=Math.min(1,h.t/h.land),col=h.k==='bomb'?'255,140,60':'120,255,240';
      if(!h.done){ctx.strokeStyle=`rgba(${col},${.5+Math.sin(t*20)*.2})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.fillStyle=`rgba(${col},.15)`;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*k,h.r*.55*k,0,0,7);ctx.fill();
        if(h.k==='bomb'){const bx=lerp(h.sx,h.x,k),by=lerp(h.sy,h.y,k)-Math.sin(k*Math.PI)*160;wspr('pj_bomb',t*12,bx,by,1.4,t*8,1);}}
      else if(h.k==='storm'){const a=1-(h.t-h.land)/.3;ctx.strokeStyle=`rgba(200,255,250,${a})`;ctx.lineWidth=5;ctx.beginPath();let x=h.x,y=h.y-420;ctx.moveTo(x,y);while(y<h.y){y+=40;x=h.x+rand(-14,14);ctx.lineTo(x,Math.min(y,h.y));}ctx.stroke();}}
    else if(h.k==='wave'&&h.t>=0){const a=1-h.r/h.R;ctx.strokeStyle=h.col;ctx.globalAlpha=a;ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.globalAlpha=1;}}
  for(const bl of b.ebul){if(!bl.cb)continue;const a=Math.atan2(bl.vy,bl.vx);ctx.save();ctx.translate(bl.x,bl.y);ctx.rotate(a);ctx.fillStyle=bl.cb;ctx.globalAlpha=.35;ctx.beginPath();ctx.ellipse(-6,0,bl.home?14:20,bl.home?9:6,0,0,7);ctx.fill();
    ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(0,0,bl.home?6:9,bl.home?6:3,0,0,7);ctx.fill();ctx.restore();}}
