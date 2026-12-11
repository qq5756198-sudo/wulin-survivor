// ================= drawChampFx =================
// 原来是底稿 + 12 层“先调里层再做自己的事”的包裹层，机械合并（core/postmerge.py）。强敌、首领、天赋、武功等的场上特效。
// 底稿改名 drawChampFxBase 留在原处；下面按原来由内到外的顺序依次执行每一层。
function drawChampFx(){
  drawChampFxBase();
  drawChampFx_v23();
  drawChampFx_v26();
  drawChampFx_v35foes();
  drawChampFx_v38talents();
  drawChampFx_v39talents();
  drawChampFx_v41bosskit();
  drawChampFx_v42act3();
  drawChampFx_v54relics();
  drawChampFx_v55power();
  {const o=pemBegin();try{                 // 主角武功的特效画到招式层（v63）
  drawChampFx_v57skills();
  drawChampFx_v59wugong();
  drawChampFx_v59var();
  }finally{pemEnd(o);}}
}
// v23_content.js
function drawChampFx_v23(){const b=battle,t=b.time,e=b.boss;
  if(e&&!e.dead&&e.chg&&e.chg.t<e.chg.warn){const c=e.chg,k=c.t/c.warn,L0=c.v*c.dur;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(c.ang);
    ctx.fillStyle=`rgba(255,50,50,${.12+k*.18+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r*.8,L0,e.r*1.6);ctx.strokeStyle='rgba(255,90,70,.85)';ctx.lineWidth=3;ctx.strokeRect(0,-e.r*.8,L0,e.r*1.6);ctx.restore();}
  for(const z of b.bz||[]){if(z.k!=='tide')continue;const k=Math.min(1,z.t/z.warn);
    if(!z.done){ctx.save();ctx.fillStyle=`rgba(150,40,220,${.10+k*.22+Math.sin(t*24)*.04})`;ctx.beginPath();ctx.ellipse(z.x,z.y,700,700*.6,0,0,7);ctx.fill();
      ctx.fillStyle=`rgba(255,255,255,${.16+Math.sin(t*12)*.06})`;for(const s of z.safe){ctx.beginPath();ctx.ellipse(s.x,s.y,z.r,z.r*.6,0,0,7);ctx.fill();}
      ctx.strokeStyle=`rgba(255,255,255,${.7+Math.sin(t*12)*.25})`;ctx.lineWidth=4;
      for(const s of z.safe){ctx.beginPath();ctx.ellipse(s.x,s.y,z.r,z.r*.6,0,0,7);ctx.stroke();}
      ctx.strokeStyle='rgba(255,80,220,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(player.x,player.y-70,26,-Math.PI/2,-Math.PI/2+k*6.283);ctx.stroke();ctx.restore();}
    else{const a=1-(z.t-z.warn)/.5;ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.fillStyle='rgba(220,90,255,.45)';ctx.beginPath();ctx.ellipse(z.x,z.y,700,420,0,0,7);ctx.fill();ctx.restore();}}}
// v26_content.js
function drawChampFx_v26(){const b=battle;if(!b)return;const t=b.time;
  for(const e of [b.elite,b.boss]){if(!e||e.dead||!e.champ||e===b.champ)continue;
    if(e.act==='wind'&&(e.ab==='charge'||e.ab==='triple'||e.claw)){const a=Math.atan2(e.ay,e.ax);ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);ctx.fillStyle=`rgba(255,60,60,${.12+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.strokeStyle='rgba(255,90,70,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.restore();}
    if(e.act==='wind'&&e.ab==='slam'&&!e.boss2){const k=1-e.actT/CH_WIND.slam;ctx.strokeStyle=`rgba(255,80,80,${.3+k*.5})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+10,60+k*40,(60+k*40)*.55,0,0,7);ctx.stroke();}
    if(e.boss2&&e.warp&&e.warp.t<e.warp.wind){const w=e.warp,a=Math.atan2(w.y1-w.y0,w.x1-w.x0),L0=Math.hypot(w.x1-w.x0,w.y1-w.y0);ctx.save();ctx.translate(w.x0,w.y0);ctx.rotate(a);ctx.fillStyle=`rgba(255,80,40,${.15+Math.sin(t*34)*.06})`;ctx.fillRect(0,-e.r*.8,L0,e.r*1.6);ctx.strokeStyle='rgba(255,150,80,.85)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r*.8,L0,e.r*1.6);ctx.restore();}
    if(e.boss2&&e.kneel){const R0=340;ctx.save();ctx.globalAlpha=.16+Math.sin(t*3)*.04;ctx.fillStyle='#6a1a8a';ctx.beginPath();ctx.ellipse(e.x,e.y,R0,R0*.55,0,0,7);ctx.fill();ctx.globalAlpha=.7;ctx.strokeStyle='#c060ff';ctx.lineWidth=3;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t*40;ctx.stroke();ctx.setLineDash([]);
      for(let i=0;i<10;i++){const a=i/10*6.28+t*.4,rr=R0*(1-((t*.5+i*.1)%1));ctx.globalAlpha=.5;ctx.fillStyle='#e0a0ff';ctx.fillRect(e.x+Math.cos(a)*rr-2,e.y+Math.sin(a)*rr*.55-2,4,4);}ctx.restore();}}
  for(const bl of b.ebul)if(bl.sun){ctx.save();ctx.globalAlpha=.3;ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r*2.2,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#ffe070';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r*.45,0,7);ctx.fill();ctx.restore();}
  // 蓄力圈
  const e=b.boss;if(e&&e.boss2&&e.kneel&&!e.dead){const p=player,k=e.charge;ctx.save();ctx.lineWidth=6;ctx.strokeStyle='rgba(20,10,30,.7)';ctx.beginPath();ctx.arc(p.x,p.y-30,46,0,7);ctx.stroke();
    ctx.strokeStyle=k>=.98?'#ffffff':'#ffd070';ctx.beginPath();ctx.arc(p.x,p.y-30,46,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.stroke();ctx.restore();}}
// v35_foes.js
function drawChampFx_v35foes(){const b=battle;if(!b)return;const t=b.time;
  for(const e of b.enemies){if(e.dead||!e.afx)continue;
    if(e.afx.includes('xing'))for(let i=0;i<2;i++){const g=(e.xgA||0)+i*Math.PI,ox=e.x+Math.cos(g)*130,oy=e.y+Math.sin(g)*95;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#ffb020';ctx.beginPath();ctx.arc(ox,oy,30,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(ox,oy,14,0,7);ctx.fill();ctx.restore();}
    if(e.afx.includes('x_corona')){ctx.save();ctx.globalAlpha=.18+Math.sin(t*8)*.06;ctx.fillStyle='#ff6a10';ctx.beginPath();ctx.ellipse(e.x,e.y,170,170*.6,0,0,7);ctx.fill();ctx.globalAlpha=.6;ctx.strokeStyle='#ffb040';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.lineDashOffset=-t*30;ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.afx.includes('x_wall')&&e.act==='walk'){const a=Math.atan2(player.y-e.y,player.x-e.x);ctx.save();ctx.strokeStyle='rgba(220,220,240,.75)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y,e.r*1.6,a-.8,a+.8);ctx.stroke();ctx.restore();}
    if(e.parry){ctx.save();ctx.globalAlpha=.6+Math.sin(t*14)*.3;ctx.strokeStyle='#ffe0b0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y-e.r,10,0,7);ctx.stroke();ctx.restore();}
    if(e.pullT>0){ctx.save();ctx.strokeStyle='rgba(176,128,255,.6)';ctx.lineWidth=4;ctx.setLineDash([8,8]);ctx.lineDashOffset=t*60;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(player.x,player.y);ctx.stroke();ctx.setLineDash([]);ctx.restore();}}
  const e=b.boss;if(e&&!e.dead){
    if(e.sacN>0){ctx.save();ctx.strokeStyle=`rgba(200,255,60,${.35+Math.sin(t*6)*.15})`;ctx.lineWidth=3;for(const o of b.enemies)if(!o.dead&&o.sac===e){ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(e.x,e.y);ctx.stroke();}ctx.restore();}
    if(e.droneN>0){ctx.save();ctx.globalAlpha=.2+Math.sin(t*5)*.06;ctx.fillStyle='#60a0ff';ctx.beginPath();ctx.ellipse(e.x,e.y-e.r*.6,e.r*2.2,e.r*2.2*.8,0,0,7);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#a0d0ff';ctx.lineWidth=2;ctx.stroke();ctx.restore();}}
  const N=b.nova;if(N){const k=Math.min(1,N.t/N.dur);ctx.save();
    if(!N.done){ctx.globalAlpha=.10+k*.22;ctx.fillStyle='#ff7010';ctx.beginPath();ctx.ellipse(N.x,N.y,900*k,900*k*.6,0,0,7);ctx.fill();
      for(const s of N.safe){ctx.globalAlpha=.35+Math.sin(t*10)*.1;ctx.fillStyle='#2050c0';ctx.beginPath();ctx.ellipse(s.x,s.y,N.r,N.r*.75,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle='#a0d8ff';ctx.lineWidth=4;ctx.stroke();}
      ctx.globalAlpha=1;ctx.strokeStyle='#ffd040';ctx.lineWidth=5;ctx.beginPath();ctx.arc(player.x,player.y-70,26,-Math.PI/2,-Math.PI/2+k*6.283);ctx.stroke();}
    else{ctx.globalAlpha=Math.max(0,1-(N.t-N.dur)/.6);ctx.fillStyle='#fff0c0';ctx.fillRect(player.x-2000,player.y-2000,4000,4000);}
    ctx.restore();}}
// v38_talents.js
function drawChampFx_v38talents(){const b=battle;if(!b)return;const t=b.time,p=player;
  for(const z of b.tz||[]){ctx.save();const k=z.warn>0?Math.min(1,z.t/z.warn):1;
    if(!z.land&&z.warn>0){ctx.globalAlpha=.14+k*.28;ctx.fillStyle=z.col;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*k,z.r*k*.75,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle=z.col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.75,0,0,7);ctx.stroke();}
    else if(z.life>0){const a=Math.min(1,(z.warn+z.life-z.t)/.6);ctx.globalAlpha=(z.kind==='slime'?.28:.32)*a;ctx.fillStyle=z.col;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.75,0,0,7);ctx.fill();}
    ctx.restore();}
  for(const e of b.enemies){if(e.dead)continue;
    if(e.hole){ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#1a0030';ctx.beginPath();ctx.ellipse(e.x,e.y,120,90,0,0,7);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.lineDashOffset=t*80;ctx.beginPath();ctx.ellipse(e.x,e.y,330,250,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.core||e.pillar||e.egg){ctx.save();ctx.strokeStyle=e.core?'#ff5a10':e.pillar?'#9fe0ff':'#d0ff40';ctx.globalAlpha=.6+Math.sin(t*8)*.3;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y,34,26,0,0,7);ctx.stroke();ctx.restore();}
    if(!e.tal)continue;
    if(tHas(e,'s13')){ctx.save();ctx.globalAlpha=.12+Math.sin(t*4)*.04;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.x,e.y,230,230*.75,0,0,7);ctx.fill();ctx.globalAlpha=.7;ctx.strokeStyle='#b070ff';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
    if(tHas(e,'a13')){ctx.save();ctx.globalAlpha=.18;ctx.strokeStyle='#4aa0ff';ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.ellipse(e.x,e.y,210,210*.75,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.horn){ctx.save();ctx.strokeStyle='#b070ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-e.r*2,26,-Math.PI/2,-Math.PI/2+Math.min(1,e.horn.t/1.5)*6.283);ctx.stroke();ctx.restore();}
    if(e.eat){ctx.save();ctx.globalAlpha=.3+Math.sin(t*20)*.1;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*2.4,e.r*1.8,0,0,7);ctx.fill();ctx.restore();}
    if(e.blink&&!e.blink.done){ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.blink.x,e.blink.y,40,30,0,0,7);ctx.fill();ctx.restore();}
    if(e._chg&&e._chg.t<.9){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e._chg.g);ctx.fillStyle='rgba(74,160,255,.18)';ctx.fillRect(0,-e.r,460,e.r*2);ctx.strokeStyle='rgba(74,160,255,.8)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,460,e.r*2);ctx.restore();}}
  if(b.coldT>b.time){ctx.save();ctx.globalAlpha=.10;ctx.fillStyle='#9fe0ff';ctx.fillRect(p.x-2000,p.y-2000,4000,4000);ctx.restore();}
  if(p._frz){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#bff0ff';ctx.lineWidth=4;ctx.strokeRect(p.x-20,p.y-56,40,60);ctx.restore();}
  try{v68Draw();}catch(err){wlErr(err,'v68d');}
  tPlayerDraw();}
// v39_talents.js
function drawChampFx_v39talents(){const b=battle;if(!b)return;const t=b.time,p=player;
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
  if(b.tOn&&run.teq==='n41'&&b.pN41>t){ctx.save();ctx.globalAlpha=.5;ctx.strokeStyle='#d0b0ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(p.x,p.y-20,40,50,0,0,7);ctx.stroke();ctx.restore();}}
// v41_bosskit.js
function drawChampFx_v41bosskit(){const b=battle;if(!b)return;const p=player,t=b.time;
  const s=b.bkSuns;if(s)for(const o of [0,Math.PI]){const x=p.x+Math.cos(s.a+o)*320,y=p.y+Math.sin(s.a+o)*240;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.arc(x,y,46,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.restore();}
  const N=b.bkFmt;if(N){const k=Math.min(1,N.t/N.dur);ctx.save();ctx.globalAlpha=.08+k*.22;ctx.fillStyle='#103040';ctx.fillRect(p.x-2000,p.y-2000,4000,4000);
    for(const q of N.safe){ctx.globalAlpha=.85;ctx.strokeStyle='#60e0ff';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(q.x,q.y,N.r,N.r*.75,0,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.fillStyle='#60e0ff';ctx.fill();}
    ctx.globalAlpha=1;ctx.font=`40px ${FP}`;ctx.textAlign='center';ctx.fillStyle='#bff6ff';ctx.fillText(Math.max(0,N.dur-N.t).toFixed(1),p.x,p.y-90);ctx.restore();}}
// v42_act3.js
function drawChampFx_v42act3(){const b=battle;if(!b||!A3())return;const p=player,t=b.time;ctx.save();
  if(b.bh3){const H=b.bh3;ctx.globalAlpha=.25;ctx.fillStyle='#3a2a10';ctx.beginPath();ctx.arc(H.x,H.y,380,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(H.x,H.y,H.r,0,7);ctx.fill();
    ctx.strokeStyle='#ffd080';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.globalAlpha=.6-i*.15;ctx.beginPath();ctx.ellipse(H.x,H.y,H.r+14+i*10,(H.r+14+i*10)*.4,t*(.6+i*.2),0,7);ctx.stroke();}}
  if(b.edge3){const E=b.edge3;ctx.globalAlpha=.5+.2*Math.sin(t*4);ctx.strokeStyle='#a0a8ff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(E.x,E.y,E.R,0,7);ctx.stroke();}
  if(b.air3&&b.air3.t<b.air3.warn+b.air3.dur){const A=b.air3;ctx.globalAlpha=.7;ctx.strokeStyle='#c0d0ff';ctx.lineWidth=5;for(let i=0;i<3;i++){const x=p.x+Math.cos(A.a)*(60+i*40),y=p.y+Math.sin(A.a)*(60+i*40);ctx.beginPath();ctx.moveTo(x-Math.cos(A.a-.5)*24,y-Math.sin(A.a-.5)*24);ctx.lineTo(x,y);ctx.lineTo(x-Math.cos(A.a+.5)*24,y-Math.sin(A.a+.5)*24);ctx.stroke();}}
  for(const H of b.v3holes||[]){ctx.globalAlpha=.85;ctx.fillStyle='#0a0410';ctx.beginPath();ctx.arc(H.x,H.y,34,0,7);ctx.fill();ctx.strokeStyle='#9070ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(H.x,H.y,40+6*Math.sin(t*8),0,7);ctx.stroke();}
  for(const e of b.enemies){if(e.dead)continue;
    if(e.c3==='exec'){ctx.globalAlpha=.7;ctx.strokeStyle='#d0b070';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(p.x,p.y-20);ctx.stroke();ctx.setLineDash([]);}
    if(e.sh3>0){ctx.globalAlpha=.35+.3*(e.sh3/(e.maxHp*.3));ctx.strokeStyle='#c0b0ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.6,0,7);ctx.stroke();}
    if(e.afuOf&&!e.afuOf.dead){ctx.globalAlpha=.5;ctx.strokeStyle='#a0ff80';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(e.x,e.y-10);ctx.lineTo(e.afuOf.x,e.afuOf.y-30);ctx.stroke();}
    if(e.tr==='juror'){ctx.globalAlpha=.25;ctx.strokeStyle='#b0b0b8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,180,0,7);ctx.stroke();}}
  ctx.restore();try{b3Draw();}catch(err){console.error(err);}}
// v54_relics.js
function drawChampFx_v54relics(){const b=battle;if(!b)return;try{const t=b.time||0;
  for(const s of b.cqShells||[]){ctx.globalAlpha=.85;ctx.fillStyle='#e8c060';ctx.beginPath();ctx.ellipse(s.x,s.y-14,9,15,0,0,6.28);ctx.fill();ctx.globalAlpha=.25+.2*Math.sin(t*20);ctx.strokeStyle='#ffd890';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,260*(s.t/1.2),0,6.28);ctx.stroke();}
  for(const s of b.cqSouls||[]){if(s.x==null)continue;ctx.globalAlpha=.75;ctx.fillStyle='#b0a0ff';ctx.beginPath();ctx.arc(s.x,s.y-20,9+2*Math.sin(t*8+s.a),0,6.28);ctx.fill();ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(s.x,s.y-20,20,0,6.28);ctx.fill();}
  if(R('cq_yu')&&b.cqYuX!=null){ctx.globalAlpha=.95;ctx.fillStyle='#9fffd0';ctx.beginPath();ctx.ellipse(b.cqYuX,b.cqYuY,6,9,0,0,6.28);ctx.fill();ctx.globalAlpha=.5;ctx.fillStyle='#e0fff0';const w=4+3*Math.abs(Math.sin(t*30));ctx.beginPath();ctx.ellipse(b.cqYuX-7,b.cqYuY-3,w,3,-.5,0,6.28);ctx.ellipse(b.cqYuX+7,b.cqYuY-3,w,3,.5,0,6.28);ctx.fill();}
  for(const q of b.cqBeams||[]){ctx.globalAlpha=Math.min(1,q.life*6);ctx.strokeStyle='#9fffd0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.tx,q.ty-14);ctx.stroke();}
  for(const z of b.rvLy||[]){ctx.globalAlpha=.18+.06*Math.sin(t*4);ctx.fillStyle='#ff9a40';ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.72,0,0,6.28);ctx.fill();ctx.globalAlpha=.6;ctx.strokeStyle='#ffb060';ctx.lineWidth=2;ctx.stroke();}
  ctx.globalAlpha=1;}catch(_){ctx.globalAlpha=1;}}
// v55_power.js
function drawChampFx_v55power(){const b=battle;if(!b)return;const t=b.time,p=player,gco=ctx.globalCompositeOperation;try{
  if(b.v55dark>0){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(.55,b.v55dark*.4);ctx.fillStyle='#05000a';ctx.fillRect(p.x-2500,p.y-1800,5000,3600);}
  for(const h of b.v55||[]){const C=V55COL[h.T||4],c0=C[0];ctx.globalCompositeOperation='source-over';
    if(h.k==='met'||h.k==='mark'){if(h.t<0||h.x==null)continue;const T=h.k==='met'?h.land:h.fuse,k=Math.min(1,h.t/T);ctx.globalAlpha=.25;ctx.fillStyle=c0;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*k,h.r*k*.75,0,0,6.28);ctx.fill();
      ctx.globalAlpha=.9;ctx.strokeStyle=c0;ctx.lineWidth=2+(h.T-4);ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.75,0,0,6.28);ctx.stroke();
      if(h.k==='mark'){ctx.beginPath();ctx.moveTo(h.x-24,h.y);ctx.lineTo(h.x+24,h.y);ctx.moveTo(h.x,h.y-18);ctx.lineTo(h.x,h.y+18);ctx.stroke();}
      if(h.k==='met'&&h.T>=5&&k>.4){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(k-.4)*1.2;ctx.fillStyle=c0;const hy=(1-k)*600;ctx.beginPath();ctx.arc(h.x,h.y-hy,10+4*(h.T-4),0,6.28);ctx.fill();
        ctx.globalAlpha=(k-.4)*.6;ctx.fillRect(h.x-3-(h.T-4),h.y-hy-90,6+2*(h.T-4),90);}}
    else if(h.k==='laser'&&h.e){const e=h.e,ux=Math.cos(h.a??h.a0),uy=Math.sin(h.a??h.a0),on=h.t>h.warn;
      if(!on){ctx.globalAlpha=.4+.25*Math.sin(t*30);ctx.strokeStyle=c0;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(e.x+ux*950,e.y-20+uy*950);ctx.stroke();}
      else{ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.8;ctx.strokeStyle=c0;ctx.lineWidth=h.w*1.6;ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(e.x+ux*950,e.y-20+uy*950);ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle='#fff8e0';ctx.lineWidth=h.w*.4;ctx.stroke();}}
    else if(h.k==='vortex'&&h.e){const e=h.e;ctx.globalAlpha=.35;ctx.strokeStyle=h.T>=6?c0:'#b090ff';ctx.lineWidth=3+(h.T-4);for(let i=0;i<3+(h.T-4);i++){const R=((t*(120+30*(h.T-4))+i*90)%320)+40;ctx.beginPath();ctx.ellipse(e.x,e.y,R,R*.75,0,0,6.28);ctx.stroke();}
      ctx.globalAlpha=.25;ctx.fillStyle='#4020a0';ctx.beginPath();ctx.ellipse(e.x,e.y,(e.r||30)+90,((e.r||30)+90)*.75,0,0,6.28);ctx.fill();}
    else if(h.k==='blink'&&h.x!=null&&h.t>=0&&!h.done){const k=Math.min(1,h.t/h.warn);ctx.globalAlpha=.4+.4*k;ctx.strokeStyle=c0;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.75,0,0,6.28);ctx.stroke();
      ctx.globalAlpha=.25*k;ctx.fillStyle=c0;ctx.fill();}
    else if(h.k==='safe'&&!h.done){const k=h.t/h.warn;ctx.globalAlpha=.12+.18*k+.06*Math.sin(t*20);ctx.fillStyle=c0;ctx.fillRect(p.x-2500,p.y-1800,5000,3600);
      for(const z of h.zs){ctx.globalAlpha=.45;ctx.fillStyle='#30e080';ctx.beginPath();ctx.ellipse(z.x,z.y,h.r,h.r*.75,0,0,6.28);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#c0ffd8';ctx.lineWidth=3;ctx.stroke();}}
    else if(h.k==='cross'&&h.x!=null&&h.t>=0&&!h.done){ctx.globalAlpha=.22+.3*(h.t/h.warn);ctx.strokeStyle=c0;ctx.lineWidth=h.wd;for(const a of [h.a,h.a+1.5708]){const ux=Math.cos(a)*1400,uy=Math.sin(a)*1400;ctx.beginPath();ctx.moveTo(h.x-ux,h.y-uy);ctx.lineTo(h.x+ux,h.y+uy);ctx.stroke();}}}
  ctx.globalCompositeOperation='lighter';
  for(const f of b.v55fx||[]){if(!isFinite(f.x+f.y))continue;const k=f.t/f.life,c=f.c;
    if(f.k==='pillar'){ctx.globalAlpha=(1-k)*.9;const g=ctx.createLinearGradient(0,f.y-700,0,f.y);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},1)`);ctx.fillStyle=g;const w=f.w*(1+k*.6);ctx.fillRect(f.x-w/2,f.y-700,w,700);
      ctx.globalAlpha=(1-k)*.6;ctx.fillStyle=`rgb(${c})`;ctx.beginPath();ctx.ellipse(f.x,f.y,w*1.6,w*.7,0,0,6.28);ctx.fill();}
    else if(f.k==='rune'){const a=Math.min(1,f.t*3)*(1-Math.max(0,(k-.75)*4)),R=f.R*(.6+.4*Math.min(1,f.t*2));ctx.globalAlpha=a*.8;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=3;
      ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.72);ctx.rotate(t*.8);ctx.beginPath();ctx.arc(0,0,R,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.82,0,6.28);ctx.stroke();
      const n=f.R>200?8:6;ctx.beginPath();for(let i=0;i<=n;i++){const q=i*2*6.283/n;const x=Math.cos(q)*R*.82,y=Math.sin(q)*R*.82;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
      ctx.rotate(-t*1.6);for(let i=0;i<n*2;i++){const q=i/(n*2)*6.283;ctx.fillStyle=`rgb(${c})`;ctx.fillRect(Math.cos(q)*R*.91-3,Math.sin(q)*R*.91-3,6,6);}ctx.restore();}
    else if(f.k==='ring'){if(f.t<0)continue;ctx.globalAlpha=(1-k)*.7;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=10*(1-k)+2;ctx.beginPath();ctx.ellipse(f.x,f.y,f.R*k,f.R*k*.72,0,0,6.28);ctx.stroke();}
    else if(f.k==='slash'){ctx.globalAlpha=1-k;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=8*(1-k)+2;ctx.beginPath();ctx.moveTo(f.x-Math.cos(f.a)*f.L/2,f.y-Math.sin(f.a)*f.L/2);ctx.lineTo(f.x+Math.cos(f.a)*f.L/2,f.y+Math.sin(f.a)*f.L/2);ctx.stroke();}
    else if(f.k==='xflash'){ctx.globalAlpha=(1-k)*.9;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=f.wd*(1-k*.6);for(const a of [f.a,f.a+1.5708]){const ux=Math.cos(a)*1400,uy=Math.sin(a)*1400;ctx.beginPath();ctx.moveTo(f.x-ux,f.y-uy);ctx.lineTo(f.x+ux,f.y+uy);ctx.stroke();}}}
  ctx.globalCompositeOperation='source-over';
  for(const e of b.enemies){if(e.dead)continue;if(e.v55Gold>0){ctx.globalAlpha=.45+.15*Math.sin(t*12);ctx.strokeStyle='#ffd860';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-(e.r||30)*.6,(e.r||30)*(e.sc||1)+10,0,6.28);ctx.stroke();
      ctx.globalAlpha=1;ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe080';ctx.fillText(`${(e.v55GoldNeed||15)-(e.v55GoldN||0)}`,e.x,e.y-(e.r||30)*2-20);}
    if(e.v55Rage>0){ctx.globalAlpha=.25+.1*Math.sin(t*25);ctx.fillStyle='#ff2a10';ctx.beginPath();ctx.arc(e.x,e.y-(e.r||30)*.5,(e.r||30)*1.4+8,0,6.28);ctx.fill();}}
  }catch(err){}ctx.globalAlpha=1;ctx.globalCompositeOperation=gco;}
// v57_skills.js
function drawChampFx_v57skills(){const b=battle,p=player;if(!b||!b.v57||!p)return;const st=b.v57,t=b.time||0;
  ctx.save();ctx.globalCompositeOperation='source-over';try{
  if(L('xianglong')&&st.still>=1){ctx.globalAlpha=.55+.3*Math.sin(t*10);ctx.strokeStyle='#ffc840';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y+18,34,12,0,0,6.28);ctx.stroke();ctx.globalAlpha=.25;ctx.fillStyle='#ffd870';ctx.beginPath();ctx.ellipse(p.x,p.y+18,34,12,0,0,6.28);ctx.fill();}
  if(L('hama')&&st.gas>1){const g=Math.min(st.gas,8),r=4+g*1.6;ctx.globalAlpha=g>=8?.85+.15*Math.sin(t*14):.55;ctx.fillStyle=g>=8?'#9cff60':'#6ac04a';ctx.beginPath();ctx.arc(p.x+16,p.y-68,r,0,6.28);ctx.fill();ctx.globalAlpha=.8;ctx.fillStyle='#e8ffd8';ctx.beginPath();ctx.arc(p.x+16-r*.35,p.y-68-r*.35,r*.25,0,6.28);ctx.fill();}
  if(L('yunv')&&st.ysx!=null){ctx.globalAlpha=.35;ctx.strokeStyle=L('yunv')>=5?'#e8fbff':'#a8e8ff';ctx.lineWidth=L('yunv')>=5?5:3;ctx.beginPath();ctx.moveTo(p.x,p.y-6);ctx.lineTo(st.ysx,st.ysy);ctx.stroke();
    ctx.globalAlpha=.9;ctx.save();ctx.translate(st.ysx,st.ysy);ctx.rotate(t*6);ctx.fillStyle='#dff6ff';ctx.fillRect(-2,-14,4,28);ctx.fillStyle='#8fd8ff';ctx.fillRect(-6,6,12,3);ctx.restore();}
  if(L('jiuyang')&&st.heat>.3){const k=Math.min(1,st.heat/7);ctx.globalAlpha=.25+.4*k;ctx.strokeStyle=k>.85?'#ffe070':'#ff8a30';ctx.lineWidth=2+4*k;ctx.beginPath();ctx.arc(p.x,p.y-4,26,-1.57,-1.57+6.28*k);ctx.stroke();}
  if(st.lb.length){ctx.globalAlpha=.6;ctx.strokeStyle='#a8f0ff';ctx.lineWidth=2;ctx.beginPath();st.lb.forEach((m,i)=>i?ctx.lineTo(m.x,m.y):ctx.moveTo(m.x,m.y));ctx.stroke();
    for(const m of st.lb){ctx.globalAlpha=.7*(1-(t-m.t)/8);ctx.fillStyle='#c8f8ff';ctx.beginPath();ctx.ellipse(m.x,m.y,9,4,0,0,6.28);ctx.fill();}}
  if(L('zhemei')){ctx.globalAlpha=.9;for(const e of b.enemies){if(e.dead||!(e.fu>0)||e.charmT>0)continue;for(let i=0;i<e.fu;i++){ctx.fillStyle='#e8f6ff';ctx.fillRect(e.x-7+i*6,e.y-(e.r||14)-22,4,9);ctx.fillStyle='#4aa8ff';ctx.fillRect(e.x-7+i*6,e.y-(e.r||14)-19,4,2);}}}
  if(st.bfSpin>t){const R0=100*S.area,a=st.bfA||0;ctx.globalAlpha=.85;ctx.strokeStyle='#8be070';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y-6);ctx.lineTo(p.x+Math.cos(a)*R0,p.y-6+Math.sin(a)*R0*.85);ctx.stroke();
    ctx.globalAlpha=.2;ctx.beginPath();ctx.ellipse(p.x,p.y-6,R0,R0*.85,0,0,6.28);ctx.stroke();}
  if(L('anran')&&run.hp<S.maxHp*.4){ctx.globalAlpha=.25+.1*Math.sin(t*5);ctx.fillStyle='#2a0a3a';ctx.beginPath();ctx.ellipse(p.x,p.y,48,30,0,0,6.28);ctx.fill();}
  for(const f of st.fx){const k=f.t/f.life;if(f.k==='ring'){ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle=`rgba(${f.c},1)`;ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(.3+.7*k),0,6.28);ctx.stroke();}
    else if(f.k==='bagua'){ctx.globalAlpha=(1-k)*.85;ctx.strokeStyle='#a8f0ff';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=8;i++){const a=i/8*6.28+k;const x=f.x+Math.cos(a)*f.R,y=f.y+Math.sin(a)*f.R*.75;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
      ctx.globalAlpha=(1-k)*.18;ctx.fillStyle='#a8f0ff';ctx.fill();ctx.globalAlpha=(1-k)*.8;ctx.beginPath();ctx.arc(f.x,f.y,f.R*.2,0,6.28);ctx.stroke();}}
  }catch(err){}ctx.restore();}
// v59_wugong.js
function drawChampFx_v59wugong(){const b=battle,p=player;if(!b||!b.v59||!p)return;const st=b.v59;try{ctx.save();
  for(const s of st.sun){const k=s.t/s.life,R0=150*S.area,a=Math.min(1,(1-k)*2);const g=ctx.createRadialGradient(s.x,s.y,4,s.x,s.y,R0);g.addColorStop(0,`rgba(255,230,140,${.55*a})`);g.addColorStop(.5,`rgba(255,150,40,${.25*a})`);g.addColorStop(1,'rgba(255,120,20,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,R0,0,6.28);ctx.fill();ctx.fillStyle=`rgba(255,250,210,${.9*a})`;ctx.beginPath();ctx.arc(s.x,s.y-6,14+Math.sin(b.time*8)*2,0,6.28);ctx.fill();}
  if(st.ghost>b.time){ctx.globalAlpha=.35;ctx.fillStyle='#8ad0ff';ctx.beginPath();ctx.arc(p.x,p.y-14,26,0,6.28);ctx.fill();ctx.globalAlpha=1;}
  for(const f of (b.v59fx||[])){const k=f.t/f.life;if(f.k==='line'){ctx.strokeStyle=`rgba(${f.c},${1-k})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,f.y-10);ctx.lineTo(f.x2,f.y2-10);ctx.stroke();}
    else if(f.k==='ring'){ctx.strokeStyle=`rgba(${f.c},${(1-k)*.8})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(.4+k*.6),0,6.28);ctx.stroke();}
    else if(f.k==='yin'){ctx.strokeStyle=`rgba(160,140,255,${(1-k)*.8})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(1-k*.8),0,6.28);ctx.stroke();}}
  ctx.restore();}catch(_){ctx.restore();}}
// v59_var.js
function drawChampFx_v59var(){const b=battle;if(!b||!b.v59)return;const st=b.v59;try{ctx.save();
  for(const o of (st.orbs||[])){ctx.fillStyle=o.c;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(o.x,o.y,9,0,6.28);ctx.fill();ctx.globalAlpha=.3;ctx.beginPath();ctx.arc(o.x,o.y,16,0,6.28);ctx.fill();}
  for(const q of (st.tr||[])){ctx.globalAlpha=.35*(1-q.t/2.5);ctx.fillStyle=V59COL[q.id]||'#ffe890';ctx.beginPath();ctx.ellipse(q.x,q.y+4,26,12,0,0,6.28);ctx.fill();}
  for(const q of (st.tot||[])){const a=Math.min(1,(6-q.t)*2);ctx.globalAlpha=.85*a;ctx.fillStyle='#2a2238';ctx.fillRect(q.x-12,q.y-58,24,58);ctx.strokeStyle=V59COL[q.id]||'#ffd23c';ctx.lineWidth=3;ctx.strokeRect(q.x-12,q.y-58,24,58);
    ctx.fillStyle=V59COL[q.id]||'#ffd23c';ctx.beginPath();ctx.arc(q.x,q.y-66,9+Math.sin(b.time*6),0,6.28);ctx.fill();}
  for(const d of (st.drg||[])){const P=d.path||[];ctx.globalAlpha=.9;for(let i=0;i<P.length;i++){const w=4+i*1.6;ctx.fillStyle=i===P.length-1?'#fff2c0':(V59COL[d.id]||'#ffb040');ctx.beginPath();ctx.arc(P[i][0],P[i][1],w,0,6.28);ctx.fill();}}
  if(b.v59st&&b.v59st.n>0&&b.time<b.v59st.until){const p=player;ctx.globalAlpha=.25+.05*b.v59st.n;ctx.strokeStyle='#ff6a3c';ctx.lineWidth=2+b.v59st.n*.4;ctx.beginPath();ctx.arc(p.x,p.y-12,30+b.v59st.n,0,6.28);ctx.stroke();}
  ctx.restore();}catch(_){ctx.restore();}}
