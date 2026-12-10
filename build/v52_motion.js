// ================= v52：主角发带飘动、冲刺残影、小体型首领放大、首领绝招切入演出 =================
// ---------- 发带：每帧从主角精灵里找发带结（暗红像素），挂一条有惯性的飘带 ----------
const SCARF_C=[[214,36,58],[140,14,44]];
function scarfKnots(s){if(!s||s._knot)return;s._knot=[];for(let i=0;i<s.n;i++){const f=s.fr[i],w=f.width,h=f.height,a=f.getContext('2d').getImageData(0,0,w,h).data;let best=null;
  for(let y=0;y<h*.42;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(a[k+3]<200)continue;const r=a[k],g=a[k+1],bl=a[k+2];
    const d0=Math.abs(r-140)+Math.abs(g-14)+Math.abs(bl-44),d1=Math.abs(r-214)+Math.abs(g-36)+Math.abs(bl-58);if(Math.min(d0,d1)>40)continue;
    if(!best||x<best.x||(x===best.x&&d0<d1))best={x,y};}
  s._knot[i]=best;}}
{const _ls=loadSprites;loadSprites=function(){return _ls.apply(this,arguments).then(r=>{try{for(const k of ['hero_idle','hero_run','hero_a1','hero_a2','hero_hit','hero_jump'])scarfKnots(SPR[k]);}catch(e){}return r;});};}
const SCARF_N=8,SCARF_L=2.2;
function scarfStep(p,rx,ry,flip,dt){let S=p._scarf;if(!S||Math.abs(S[0].x-rx)>40||Math.abs(S[0].y-ry)>40){S=p._scarf=Array.from({length:SCARF_N},(_,i)=>({x:rx+(flip?i:-i)*SCARF_L,y:ry+i*.3,px:rx+(flip?i:-i)*SCARF_L,py:ry+i*.3}));}
  const t=battle?battle.time:tt,back=flip?1:-1,sp=Math.hypot(p.vx||0,p.vy||0);
  S[0].x=rx;S[0].y=ry;S[0].px=rx;S[0].py=ry;
  for(let i=1;i<SCARF_N;i++){const q=S[i],vx=(q.x-q.px)*.86,vy=(q.y-q.py)*.86;q.px=q.x;q.py=q.y;
    const wind=(.10+Math.min(.25,sp/900))*back,flut=Math.sin(t*9-i*.9)*.16*(1+Math.min(1.5,sp/250));
    q.x+=vx+wind;q.y+=vy+.07+flut;}
  for(let it=0;it<3;it++)for(let i=1;i<SCARF_N;i++){const a=S[i-1],q=S[i],dx=q.x-a.x,dy=q.y-a.y,d=Math.hypot(dx,dy)||1,k=(d-SCARF_L)/d;
    if(i===1){q.x-=dx*k;q.y-=dy*k;}else{a.x+=dx*k*.5;a.y+=dy*k*.5;q.x-=dx*k*.5;q.y-=dy*k*.5;}}
  S[0].x=rx;S[0].y=ry;return S;}
function scarfDraw(S){const g=LC;
  for(let pass=0;pass<2;pass++)for(let i=1;i<S.length;i++){const a=S[i-1],q=S[i],th=i<4?2:1,n=Math.max(1,Math.ceil(Math.hypot(q.x-a.x,q.y-a.y)));
    for(let s=0;s<=n;s++){const x=Math.round(a.x+(q.x-a.x)*s/n),y=Math.round(a.y+(q.y-a.y)*s/n);
      if(pass===0){g.fillStyle='#0a0612';g.fillRect(x-1,y-1,th+2,th+2);}else{g.fillStyle=i%3===2?'#8c0e2c':'#d6243a';g.fillRect(x,y,th,th);if(th>1){g.fillStyle='#ff6a6a';g.fillRect(x,y,1,1);}}}}}
// 冲刺残影
function ghostsDraw(p,dt){const G=p._ghosts||(p._ghosts=[]);for(const g of G)g.life-=dt;while(G.length&&G[0].life<=0)G.shift();
  for(const g of G){LC.globalAlpha=Math.max(0,g.life/.28)*.55;drawSpr(LC,g.s,g.i,g.x,g.y,g.flip,1,g.img);}LC.globalAlpha=1;}
const _ghostTint={};function ghostImg(s,i){const k=s.k+'|'+i;if(!_ghostTint[k])_ghostTint[k]=tint(s.fr[i],'#7ff8ff');return _ghostTint[k];}
{const _dh=drawHeroLo;let lastT=0;drawHeroLo=function(){const p=player,b=battle;try{if(p&&b&&!b.dead){const now=b.time,dt=Math.min(.05,Math.max(0,now-lastT));lastT=now;
    const [s,i]=heroFrame(),flip=p.fxT<0,q=w2l(p.x,p.y+30);if(!s.k)for(const k in SPR)if(SPR[k]===s){s.k=k;break;}
    if(p.dashT>0&&(!p._gT||now-p._gT>.035)){p._gT=now;(p._ghosts||(p._ghosts=[])).push({s,i,x:q.x,y:q.y,flip,img:ghostImg(s,Math.floor(i)%s.n),life:.28});}
    ghostsDraw(p,dt);
    const kn=s._knot&&s._knot[Math.floor(i)%s.n];if(kn){const rx=flip?q.x+s.ax-kn.x-1:q.x-s.ax+kn.x,ry=q.y-s.ay+kn.y+1;scarfDraw(scarfStep(p,rx,ry,flip,dt));}}}catch(e){}
  return _dh.apply(this,arguments);};}

// ---------- 体型偏小的首领放大（只放大画面，判定不变） ----------
const BOSS_MINSC={boss:1.6,b_zero:3.4};
{const _de=drawEnemyLo;drawEnemyLo=function(e){try{if(e&&!e._scFix&&battle&&e===battle.boss){e._scFix=1;const k=e.sk||e.type,m=BOSS_MINSC[k];if(m)e.sc=Math.max(e.sc||1,m);}}catch(_){}return _de.apply(this,arguments);};}

// ---------- 首领绝招：横幅切入演出（压暗 + 斜切横条 + 招式名） ----------
{const _m=msg;msg=function(t,d,big){try{const s=String(t),m=/^(绝招|绝技) · (.+?)！?$/.exec(s);if(big&&battle&&m){const e=battle.boss,v=e&&EVIS[e.sk||e.type];
  battle.cutin={t:0,k:m[1],n:m[2],who:e?(e.name||'').split(' · ').slice(-1)[0]:'',col:(v&&v.col)||'#ff4d5a',spr:e&&v?SPR[v.w]:null};battle.hitstop=Math.max(battle.hitstop||0,.12);return;}}catch(_){}return _m.apply(this,arguments);};}
function drawCutin(F,Z){const b=battle;const on=!!(b&&b.cutin);document.body.classList.toggle('cutin',on);if(!on)return;const c=b.cutin;c.t+=1/60;const T=1.7;if(c.t>T){b.cutin=null;return;}
  const k=c.t,inK=Math.min(1,k/.18),outK=k>T-.3?(T-k)/.3:1,a=Math.min(inK,outK);
  SC.save();SC.globalAlpha=.45*a;SC.fillStyle='#000';SC.fillRect(0,0,W,H);
  const y=H*.34,h=Math.round(150*Z),sl=40*Z,x0=(1-inK)*W*.6;SC.globalAlpha=a;
  SC.beginPath();SC.moveTo(x0-sl,y);SC.lineTo(W+sl,y);SC.lineTo(W,y+h);SC.lineTo(x0-sl*2,y+h);SC.closePath();
  const gr=SC.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(20,8,20,.95)');gr.addColorStop(1,'rgba(6,4,10,.95)');SC.fillStyle=gr;SC.fill();
  SC.fillStyle=c.col;SC.fillRect(0,y,W,3*Z);SC.fillRect(0,y+h-3*Z,W,3*Z);
  // 速度线
  SC.globalAlpha=a*.35;SC.fillStyle=c.col;for(let i=0;i<14;i++){const ly=y+8*Z+((i*37)%(h-16*Z)),lx=((i*173+k*2600)%(W+400))-200;SC.fillRect(W-lx,ly,120*Z+(i%3)*60*Z,2*Z);}SC.globalAlpha=a;
  // 首领立像
  if(c.spr){const s=c.spr,sc=Math.max(1,Math.floor(h*1.5/s.fh)),fx=W*.2+(1-inK)*W*.3;SC.imageSmoothingEnabled=false;SC.save();SC.beginPath();SC.rect(0,y,W,h);SC.clip();
    SC.drawImage(s.fr[Math.floor(k*10)%s.n],Math.round(fx-s.fw*sc/2),Math.round(y+h-s.fh*sc+10*Z),s.fw*sc,s.fh*sc);SC.restore();}
  txt(c.k==='绝技'?'首领绝技':'首领绝招',W*.42,y+40*Z,F,'#ffd8a0','left');
  const big=Math.round(F*2.5/12)*12;SC.shadowColor=c.col;SC.shadowBlur=18;txt(c.n,W*.42,y+h-36*Z,big,'#ffffff','left');SC.shadowBlur=0;
  SC.restore();}
{const _dn=drawNotes2;drawNotes2=function(F,Z){const r=_dn.apply(this,arguments);try{drawCutin(F,Z);}catch(e){}return r;};}

{const css=document.createElement('style');css.textContent='body.cutin #ni,body.cutin #cn,body.cutin #dm{opacity:0!important;transition:opacity .15s}';document.head.appendChild(css);}
{const css=document.createElement('style');css.textContent='body:has(.vnlayer) #cn,body:has(.vnlayer) #ni{display:none!important}';document.head.appendChild(css);}
