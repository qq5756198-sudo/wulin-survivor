// ============================================================
//  像素精灵工厂：矢量草图 → 阈值 → 调色板吸附 → 描边
// ============================================================
function hex2rgb(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function pixelize(w,h,draw,pal,outline,rim){
  const c=mk(w+2,h+2),g=c.getContext('2d');g.translate(1,1);draw(g);g.setTransform(1,0,0,1,0,0);
  const id=g.getImageData(0,0,w+2,h+2),d=id.data,P=pal?pal.map(hex2rgb):null;
  for(let i=0;i<d.length;i+=4){if(d[i+3]<110){d[i+3]=0;continue;}d[i+3]=255;
    if(P){let best=0,bd=1e9;for(let k=0;k<P.length;k++){const q=P[k],dd=(q[0]-d[i])**2+(q[1]-d[i+1])**2+(q[2]-d[i+2])**2;if(dd<bd){bd=dd;best=k;}}d[i]=P[best][0];d[i+1]=P[best][1];d[i+2]=P[best][2];}}
  if(outline!==false){const o=hex2rgb(outline||'#08070e'),src=new Uint8ClampedArray(d),W2=w+2,H2=h+2;
    for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4;if(src[i+3])continue;
      if((x>0&&src[i-1])||(x<W2-1&&src[i+7])||(y>0&&src[i-W2*4+3])||(y<H2-1&&src[i+W2*4+3])){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255;}}}
  if(rim){const W2=w+2,src=new Uint8ClampedArray(d);for(let y=1;y<h+2;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4,u=i-W2*4;if(!src[i+3])continue;const o=hex2rgb(outline||'#08070e');const isOut=src[i]===o[0]&&src[i+1]===o[1]&&src[i+2]===o[2];if(isOut)continue;
    const up=src[u+3]===0||(src[u]===o[0]&&src[u+1]===o[1]&&src[u+2]===o[2]);if(up){d[i]=Math.min(255,d[i]*1.5+40);d[i+1]=Math.min(255,d[i+1]*1.5+40);d[i+2]=Math.min(255,d[i+2]*1.5+50);}}}
  g.putImageData(id,0,0);return c;
}
function tint(c,col){const t=mk(c.width,c.height),g=t.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,t.width,t.height);return t;}
const lnf=g=>(x1,y1,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();};
function ell(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();}
function blit(g,img,x,y,flip,sq){x=Math.round(x);y=Math.round(y);const w=img.width,h=img.height,hh=Math.max(1,Math.round(h*(sq||1))),yy=y+(h-hh);
  if(flip){g.save();g.translate(x+w,yy);g.scale(-1,1);g.drawImage(img,0,0,w,hh);g.restore();}else g.drawImage(img,x,yy,w,hh);}
function pline(g,x0,y0,x1,y1,w){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);let dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,err=dx+dy,n=0;
  for(;;){g.fillRect(x0,y0,w,w);if((x0===x1&&y0===y1)||n++>200)break;const e2=2*err;if(e2>=dy){err+=dy;x0+=sx;}if(e2<=dx){err+=dx;y0+=sy;}}}

// ---------- 主角历飞雨 ----------
const HC={robe:'#2b4166',robeD:'#1b2a44',robeL:'#5578a8',skin:'#efc9a2',skinD:'#b8876a',hair:'#15131d',hairL:'#3d3756',red:'#d0402f',redD:'#7d1f1a',boot:'#231a16',pant:'#1d2438',pantD:'#121726',white:'#ece4cf',steel:'#dfe8f0',gold:'#e0aa48',wr:'#6a6258',wr2:'#a09686'};
const HPAL=Object.values(HC);
const HA={x:19,y:42};
function heroParams(k,i,n){
  const P={bob:0,lean:0,crouch:0,fla:1,flF:0,wave:0,bl:{hx:-1,fx:-2,fy:0},fl:{hx:1,fx:2,fy:0},ba:[-2,8],fa:[2,8],sword:null,wrench:null};
  const ph=i/n*Math.PI*2,s=Math.sin(ph),c=Math.cos(ph);
  if(k==='idle'){P.bob=i>=n/2?1:0;P.wave=Math.round(s);P.fla=1+(i%3===0?1:0);P.fa=[2,8];P.ba=[-2,8];}
  else if(k==='run'){P.fl={hx:1,fx:Math.round(s*5)+1,fy:Math.max(0,Math.round(c*2.5))};P.bl={hx:-1,fx:Math.round(-s*5)-1,fy:Math.max(0,Math.round(-c*2.5))};
    P.bob=-Math.round(Math.abs(c));P.lean=1;P.fla=3+Math.round(Math.abs(s)*2);P.wave=Math.round(c*1.5);P.fa=[2+Math.round(-s*4),7];P.ba=[-2+Math.round(s*4),7];}
  else if(k==='dash'){P.lean=3;P.bl={hx:-1,fx:-8,fy:2};P.fl={hx:1,fx:5,fy:1};P.fla=6;P.ba=[-8,3];P.fa=[-4,6];P.bob=1;P.wave=-2;}
  else if(k==='palm'){const F=[{l:-1,fa:[-2,3],ba:[-3,7]},{l:2,fa:[12,0],ba:[-8,2]},{l:2,fa:[12,0],ba:[-8,3]},{l:1,fa:[7,4],ba:[-5,6]}][i];
    P.lean=F.l;P.fa=F.fa;P.ba=F.ba;P.fl={hx:1,fx:5,fy:0};P.bl={hx:-1,fx:-5,fy:0};P.fla=i===1?5:2;P.bob=1;}
  else if(k==='slash'||k==='wrench'){const A=[-2.5,-1.5,-.3,.8,1.3][i];P.fa=[Math.round(Math.cos(A)*7)+1,Math.round(Math.sin(A)*7)+1];P[k==='slash'?'sword':'wrench']=A;
    P.lean=[-1,0,2,2,1][i];P.fl={hx:1,fx:4,fy:0};P.bl={hx:-1,fx:-4,fy:0};P.ba=[-6,4];P.fla=[1,2,5,4,3][i];P.bob=i>=2?1:0;}
  else if(k==='flick'){P.fa=[[6,2],[10,0],[7,3]][i];P.lean=1;P.ba=[-4,6];}
  else if(k==='toad'){P.crouch=[3,4,1,0][i];P.fa=[[8,8],[9,9],[8,-6],[5,3]][i];P.ba=[[-5,8],[-6,9],[-8,-6],[-4,6]][i];P.fl={hx:1,fx:5,fy:0};P.bl={hx:-1,fx:-5,fy:0};P.fla=[2,2,6,3][i];}
  else if(k==='hurt'){P.lean=-2;P.fa=[5,-3];P.ba=[-7,-2];P.fla=0;}
  return P;
}
function heroVec(g,P){
  const C=HC,ln=lnf(g),ox=18,fy=41,L=P.lean,hip=fy-12+P.bob+P.crouch,sh=hip-9+Math.round(P.crouch*.3),hy=sh-5;
  const leg=(l,c)=>{const hx=ox+l.hx,fx=ox+l.fx,fyy=fy-l.fy,kx=(hx+fx)/2+1.5,ky=(hip+fyy)/2-1;ln(hx,hip,kx,ky,3.2,c);ln(kx,ky,fx,fyy-1,2.8,c);g.fillStyle=C.boot;g.fillRect(Math.round(fx-1.5),Math.round(fyy-2),4,2);};
  const bax=ox-1+L+P.ba[0],bay=sh+P.ba[1];ln(ox-1+L,sh+1,bax,bay,2.8,C.robeD);g.fillStyle=C.skinD;g.fillRect(Math.round(bax-1),Math.round(bay-1),2,2);
  leg(P.bl,C.pantD);leg(P.fl,C.pant);
  g.fillStyle=C.robe;g.beginPath();g.moveTo(ox-3+L,sh-1);g.lineTo(ox+4+L,sh-1);g.lineTo(ox+5+P.flF,hip+7);g.lineTo(ox-6-P.fla,hip+7+P.wave);g.closePath();g.fill();
  g.fillStyle=C.robeD;g.beginPath();g.moveTo(ox-3+L,sh);g.lineTo(ox-1+L,sh);g.lineTo(ox-2-P.fla*.4,hip+7);g.lineTo(ox-6-P.fla,hip+7+P.wave);g.closePath();g.fill();
  ln(ox+3.5+L,sh+1,ox+4.5+P.flF,hip+6,1,C.robeL);
  ln(ox+L,sh-1,ox+2+L,sh+3,1.2,C.white);
  g.fillStyle=C.red;g.fillRect(Math.round(ox-4+L*.5),hip-2,9,2);g.fillStyle=C.redD;g.fillRect(Math.round(ox-4+L*.5),hip,9,1);
  const hx=ox+1+L;
  g.fillStyle=C.skin;g.beginPath();g.arc(hx,hy,3.3,0,7);g.fill();
  g.fillStyle=C.hair;g.beginPath();g.arc(hx-.6,hy-.8,3.7,Math.PI*.85,Math.PI*2.02);g.fill();g.fillRect(Math.round(hx-4),Math.round(hy-2),3,5);
  g.beginPath();g.arc(hx-1.5,hy-4.6,1.9,0,7);g.fill();
  g.fillStyle=C.hairL;g.fillRect(Math.round(hx-2),Math.round(hy-4),2,1);
  g.fillStyle=C.red;g.fillRect(Math.round(hx-4),Math.round(hy-3),7,1);
  g.fillStyle=C.hair;g.fillRect(Math.round(hx+1.6),Math.round(hy-.4),1,1);
  const fax=ox+1+L+P.fa[0],fay=sh+P.fa[1];
  ln(ox+1+L,sh+1,fax,fay,3,C.robe);ln(ox+1+L,sh,(ox+1+L+fax)/2,(sh+fay)/2,1,C.robeL);
  g.fillStyle=C.skin;g.fillRect(Math.round(fax-1),Math.round(fay-1),2,2);
  if(P.sword!=null){const a=P.sword,cx=Math.cos(a),cy=Math.sin(a);ln(fax-cx*2,fay-cy*2,fax+cx*1.5,fay+cy*1.5,2.2,C.gold);ln(fax+cx*2,fay+cy*2,fax+cx*16,fay+cy*16,1.6,C.steel);}
  if(P.wrench!=null){const a=P.wrench;ln(fax,fay,fax+Math.cos(a)*8,fay+Math.sin(a)*8,2.2,C.wr);g.strokeStyle=C.wr2;g.lineWidth=2;g.beginPath();g.arc(fax+Math.cos(a)*9.5,fay+Math.sin(a)*9.5,2,a+.9,a+5.4);g.stroke();}
}
const HERO={};
(function(){const defs={idle:6,run:8,dash:1,palm:4,slash:5,wrench:5,flick:3,toad:4,hurt:1};
  for(const k in defs){HERO[k]=[];for(let i=0;i<defs[k];i++){const P=heroParams(k,i,defs[k]);const img=pixelize(48,44,g=>heroVec(g,P),HPAL,null,true);HERO[k].push({img,white:tint(img,'#ffffff'),ghost:tint(img,'#5fb8ff')});}}})();

// ---------- 噬星族 ----------
const EPAL=['#1a1426','#2a1f3d','#3d2c58','#5a4385','#7b62a8','#26323f','#3f5a6a','#6f95a5','#1e2730','#2f5a22','#4f8f2f','#8fd04a','#c8f080','#e070ff','#ff4a4a','#e8dcf8','#3a2450','#6b5a80','#c9c2d8','#2a1838','#4a2c66','#1f1830','#3e2d4a'];
const ES={};
function enemySet(name,w,h,ax,eye,n,draw,eyeCol){const fr=[];for(let i=0;i<n;i++){const img=pixelize(w,h,g=>draw(g,i),EPAL,null,true);fr.push({img,white:tint(img,'#ffffff')});}ES[name]={fr,ax:ax+1,ay:h+1,eye:eye?[eye[0]+1,eye[1]+1]:null,eyeCol:eyeCol||'#f08aff'};}
enemySet('swarm',15,11,7,[12.5,5],4,(g,i)=>{const ln=lnf(g),ph=i/4*Math.PI*2,b=i%2;
  for(let j=0;j<3;j++){const bx=4+j*3,sw=Math.sin(ph+j*2.1)*2;ln(bx,7-b,bx-1+sw,10,1.2,'#1a1426');}
  ell(g,6,6-b,5,3.3,'#2a1f3d');ln(3,4-b,8,3.5-b,1,'#5a4385');ell(g,11.5,6-b,2.6,2.2,'#3d2c58');ln(13,7-b,14.5,8.5-b,1,'#6b5a80');
  ln(12,4-b,14,1+Math.sin(ph)*.6,1,'#3d2c58');
  for(let j=0;j<3;j++){const bx=5+j*3,sw=Math.sin(ph+j*2.1+Math.PI)*2;ln(bx,7-b,bx+sw,10,1.2,'#3d2c58');}
});
enemySet('shell',24,15,12,[21,8],4,(g,i)=>{const ln=lnf(g),ph=i/4*Math.PI*2,b=i%2;
  for(let j=0;j<3;j++){const bx=6+j*5,sw=Math.sin(ph+j*2)*2;ln(bx,10-b,bx-1+sw,14,2,'#1e2730');}
  ell(g,11,7-b,9.5,5.6,'#26323f');ell(g,10,5.5-b,7.5,3.6,'#3f5a6a');
  g.strokeStyle='#26323f';g.lineWidth=1;for(let j=0;j<3;j++){g.beginPath();g.arc(4+j*5,7-b,5,-1.2,1.2);g.stroke();}
  ln(6,3-b,12,2.5-b,1,'#6f95a5');ell(g,20.5,9-b,2.8,2.4,'#1e2730');
  for(let j=0;j<3;j++){const bx=7+j*5,sw=Math.sin(ph+j*2+Math.PI)*2;ln(bx,10-b,bx+sw,14,2,'#3f5a6a');}
},'#ffb060');
enemySet('spitter',17,15,9,[14.5,9],4,(g,i)=>{const ln=lnf(g),ph=i/4*Math.PI*2,b=i%2;
  for(let j=0;j<2;j++){const bx=7+j*4,sw=Math.sin(ph+j*3)*2;ln(bx,12-b,bx+sw,14,1.2,'#1a1426');}
  ell(g,9,10.5-b,5.2,3,'#2a1f3d');
  g.strokeStyle='#3d2c58';g.lineWidth=2.4;g.beginPath();g.moveTo(5,10-b);g.quadraticCurveTo(0,7,3,2.5+Math.sin(ph)*.6);g.stroke();
  ell(g,3,2.5+Math.sin(ph)*.6,2.4,2.4,'#4f8f2f');ell(g,2.5,2+Math.sin(ph)*.6,1,1,'#c8f080');
  ell(g,14,10-b,2.2,2,'#3d2c58');
  for(let j=0;j<2;j++){const bx=8+j*4,sw=Math.sin(ph+j*3+Math.PI)*2;ln(bx,12-b,bx+sw,14,1.2,'#3d2c58');}
});
enemySet('burster',14,13,7,[11.5,7.5],4,(g,i)=>{const ln=lnf(g),ph=i/4*Math.PI*2,b=i%2,s=5+(i===1||i===2?.4:0);
  for(let j=0;j<3;j++){const bx=4+j*3,sw=Math.sin(ph+j*2)*1.5;ln(bx,10,bx+sw,12,1.2,'#1a1426');}
  ell(g,6,6.5-b,s,s*.9,'#2f5a22');ell(g,5.5,6-b,s-1.3,s*.9-1.3,'#4f8f2f');
  ell(g,4,4-b,1.4,1.2,'#8fd04a');ell(g,7.5,7.5-b,1,1,'#8fd04a');g.fillStyle='#c8f080';g.fillRect(3,3-b,1,1);
  ell(g,11.2,8-b,2.3,2,'#2a1f3d');
},'#d0ff70');
enemySet('mantis',38,36,16,[26,9],6,(g,i)=>{const ln=lnf(g),walk=i<4,ph=i/4*Math.PI*2,b=walk?i%2:0;
  for(let j=0;j<4;j++){const bx=6+j*4,sw=walk?Math.sin(ph+j*1.7)*3:j-2;ln(bx,24-b,bx-2+sw,35,1.4,'#2a1838');}
  ell(g,9,24-b,8,4.2,'#2a1838');ln(3,23-b,14,22-b,1.2,'#4a2c66');
  ln(14,23-b,21,13-b,3.6,'#3a2450');
  g.fillStyle='#3a2450';g.beginPath();g.moveTo(21,7-b);g.lineTo(28,8.5-b);g.lineTo(23,13-b);g.closePath();g.fill();
  const arm=i===4?-1.1:i===5?.7:Math.sin(ph)*.25;
  for(const off of [0,1]){const sx=19+off,sy=15-b+off,a1=-.7+arm,ex=sx+Math.cos(a1)*8,ey=sy+Math.sin(a1)*8;ln(sx,sy,ex,ey,2,off?'#c9c2d8':'#6b5a80');
    g.strokeStyle=off?'#e8dcf8':'#c9c2d8';g.lineWidth=1.6;g.beginPath();g.moveTo(ex,ey);g.quadraticCurveTo(ex+Math.cos(a1+.5)*9,ey+Math.sin(a1+.5)*9-4,ex+Math.cos(a1+2)*4+3,ey+Math.sin(a1+2)*4+2);g.stroke();}
  for(let j=0;j<4;j++){const bx=8+j*4,sw=walk?Math.sin(ph+j*1.7+Math.PI)*3:j-1;ln(bx,24-b,bx+sw,35,1.4,'#4a2c66');}
},'#ff6060');
enemySet('boss',130,86,65,[65,41],4,(g,i)=>{const ph=i/4*Math.PI*2;
  for(let t=0;t<7;t++){const bx=24+t*14;let x=bx,y=56;g.fillStyle=t%2?'#2a1f3d':'#1f1830';for(let j=0;j<12;j++){x+=Math.sin(ph+t+j*.5)*1.4;y+=2.4;ell(g,x,y,4-j*.3,3,g.fillStyle);}}
  for(let t=0;t<9;t++){g.fillStyle='#3a2a50';const x=24+t*10;g.beginPath();g.moveTo(x-3,24);g.lineTo(x+1,10+Math.abs(t-4)*2);g.lineTo(x+4,24);g.fill();}
  ell(g,65,40,60,28,'#1f1830');ell(g,65,33,44,17,'#2a2040');
  g.strokeStyle='#3e2d4a';g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.ellipse(65,40,56-Math.abs(k)*7,26,0,Math.PI*1.08+k*.14,Math.PI*1.92+k*.14);g.stroke();}
  g.strokeStyle='#5a4385';g.lineWidth=1;g.beginPath();g.ellipse(65,32,40,14,0,Math.PI*1.15,Math.PI*1.85);g.stroke();
  const pul=i===1||i===2?1:0;for(const [x,y] of [[22,42],[38,52],[92,52],[108,42],[48,26],[82,26]]){ell(g,x,y,5+pul,4.4+pul,'#2f5a22');ell(g,x,y,3.4+pul,3+pul,'#8fd04a');g.fillStyle='#c8f080';g.fillRect(x-1,y-2,1,1);}
  ell(g,65,41,15,10,'#3a2450');ell(g,65,41,12.5,8,'#e8dcf8');
});
const BOSS_SACS=[[22,42],[38,52],[92,52],[108,42],[48,26],[82,26]];

// ---------- 场景素材 ----------
const GTILE=(()=>{const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#121624';g.fillRect(0,0,S,S);
  const stone=(x,y,w,h)=>{for(const ox of [0,-S,S]){const xx=x+ox;g.fillStyle=pick(['#1b2131','#1e2437','#21283c','#191e2d']);g.fillRect(xx+1,y+1,w-2,h-2);
      g.fillStyle='#2a3349';g.fillRect(xx+1,y+1,w-2,1);g.fillRect(xx+1,y+1,1,h-2);g.fillStyle='#0d1019';g.fillRect(xx+1,y+h-2,w-2,1);g.fillRect(xx+w-2,y+1,1,h-2);}};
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
let CX=0,CY=0,AMBIENT='#7c84ac';
const w2l=(x,y)=>({x:Math.round(x/WU-CX+LW/2),y:Math.round(y/WU-CY+LH/2)});
function light(x,y,r,col,a){LT.globalAlpha=a==null?1:a;LT.drawImage(lightTex(col),Math.round(x-r),Math.round(y-r),Math.round(r*2),Math.round(r*2));}
function glow(x,y,r,col,a){EC.globalAlpha=a==null?1:a;EC.drawImage(lightTex(col),Math.round(x-r),Math.round(y-r),Math.round(r*2),Math.round(r*2));EC.globalAlpha=1;}
function drawFigureGhost(x,y,fx,col){const g=ctx;g.save();g.setTransform(1,0,0,1,0,0);const f=HERO.dash[0].ghost,p=w2l(x,y+30);blit(g,f,p.x-(fx<0?f.width-HA.x:HA.x),p.y-HA.y,fx<0);g.restore();}
function drawTaperStroke(pts,w0,col){if(pts.length<2)return;const L0=[],R0=[];
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let nx=-(b.y-a.y),ny=b.x-a.x;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const w=w0*(1-i/pts.length)*.5+.3;L0.push([pts[i].x+nx*w,pts[i].y+ny*w]);R0.push([pts[i].x-nx*w,pts[i].y-ny*w]);}
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(L0[0][0],L0[0][1]);for(const q of L0)ctx.lineTo(q[0],q[1]);for(let i=R0.length-1;i>=0;i--)ctx.lineTo(R0[i][0],R0[i][1]);ctx.closePath();ctx.fill();}
function heroFrame(){const p=player,b=battle;if(b.dead||p.hurtT>.05)return HERO.hurt[0];
  if(p.pose){const set=HERO[p.pose.type]||HERO.palm,k=clamp(p.pose.t/p.pose.dur,0,.999);return set[Math.floor(k*set.length)];}
  if(p.dashT>0)return HERO.dash[0];
  if(Math.hypot(p.vx,p.vy)>25)return HERO.run[Math.floor(p.phase/(Math.PI*2)*8)%8];
  return HERO.idle[Math.floor(b.time*6)%6];}
function drawRibbonLo(rb,col,col2){const P=rb.pts.map(q=>w2l(q.x,q.y));LC.fillStyle=col2;for(let i=0;i<P.length-1;i++)pline(LC,P[i].x,P[i].y+1,P[i+1].x,P[i+1].y+1,1);
  for(let i=0;i<P.length-1;i++){LC.fillStyle=col;pline(LC,P[i].x,P[i].y,P[i+1].x,P[i+1].y,i<P.length*.5?2:1);}}
function drawHeroLo(){
  const p=player,b=battle,f=heroFrame(),q=w2l(p.x,p.y+30),flip=p.fxT<0;
  LC.drawImage(shadowTex(7),q.x-7,q.y-2);
  drawRibbonLo(p.hair,'#b0302a','#5d1714');drawRibbonLo(p.rib[1],'#c0392b','#6d1b16');drawRibbonLo(p.rib[0],'#d0402f','#7d1f1a');
  const blink=p.inv>0&&p.hurtT>-.4&&Math.floor(b.time*20)%2===0;
  const img=(p.hurtT>0&&Math.floor(b.time*30)%2)?f.white:f.img;
  if(blink)LC.globalAlpha=.5;
  blit(LC,img,q.x-(flip?img.width-HA.x:HA.x),q.y-HA.y,flip);LC.globalAlpha=1;
}
function enemyFrame(e){const s=ES[e.type];let i;
  if(e.type==='mantis')i=e.act==='aim'?4:e.act==='dash'?5:Math.floor(e.anim*1.1)%4;else i=Math.floor(e.anim*1.1)%s.fr.length;
  return s.fr[i];}
function drawEnemyLo(e){
  const s=ES[e.type],fr=enemyFrame(e),fl=e.flash>0,img=fl?fr.white:fr.img;
  const feetY=e.type==='boss'?e.y+e.r*.55:e.y+e.r*.75;const q=w2l(e.x,feetY+(e.type==='boss'?Math.sin(battle.time*1.5)*8:0));
  if(Math.abs(e.vx)>4&&e.type!=='boss')e.face=e.vx<0?-1:1;
  const flip=e.type==='boss'?false:(e.face||1)<0;
  if(e.type!=='boss')LC.drawImage(shadowTex(img.width*.38),Math.round(q.x-img.width*.38),q.y-2);
  else LC.drawImage(shadowTex(52),q.x-52,Math.round(q.y+10));
  const sq=e.sq>0?1-e.sq*1.6:1;
  if(e.type==='burster'&&e.prime>0&&Math.floor(e.prime*16)%2){blit(LC,fr.white,q.x-(flip?img.width-s.ax:s.ax),q.y-s.ay,flip,sq);}
  else blit(LC,img,q.x-(flip?img.width-s.ax:s.ax),q.y-s.ay,flip,sq);
  e._eye=s.eye?{x:q.x+(flip?img.width-s.eye[0]-1:s.eye[0])-(flip?img.width-s.ax:s.ax),y:q.y-s.ay+s.eye[1]+(sq<1?Math.round(img.height*(1-sq)):0)}:null;
  if(e.type==='boss'){const ex=q.x,ey=q.y-s.ay+s.eye[1],dx=player.x-e.x,dy=player.y-e.y,dl=Math.hypot(dx,dy)||1;
    const px=Math.round(ex+dx/dl*5),py=Math.round(ey+dy/dl*3);LC.fillStyle=e.stun>0?'#777':'#7d3fd0';LC.fillRect(px-3,py-3,6,6);LC.fillStyle='#120a18';LC.fillRect(px-1,py-3,2,6);LC.fillStyle='#fff';LC.fillRect(px+1,py-2,1,1);e._q=q;}
}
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
  const deco=drawGroundLo(t);
  for(const d of b.decals){const q=w2l(d.x,d.y),s=d.s>1.6?2:1;LC.globalAlpha=Math.min(1,d.life/2);LC.drawImage(d.spr,q.x-9*s,q.y-6*s,18*s,12*s);}LC.globalAlpha=1;
  for(const g of b.gems){const img=GEMS[g.k],q=w2l(g.x,g.y);LC.drawImage(img,q.x-(img.width>>1),q.y-(img.height>>1)+Math.round(Math.sin(t*5+g.x)*1));}
  // 角色按 y 排序
  const list=b.enemies.slice();list.push(null);list.sort((a,c)=>(a?a.y:p.y)-(c?c.y:p.y));
  for(const e of list){if(e===null){if(!b.dead||Math.floor(t*8)%2)drawHeroLo();}else drawEnemyLo(e);}
  for(const q of b.parts){if(q.ring||isGlow(q.col))continue;const k=q.life/q.max,s=q.size>3?2:1,pp=w2l(q.x,q.y);LC.globalAlpha=Math.min(1,k*1.5);LC.fillStyle=q.col;LC.fillRect(pp.x,pp.y,s,s);}LC.globalAlpha=1;
  // ---- 光照 ----
  LT.setTransform(1,0,0,1,0,0);LT.globalCompositeOperation='source-over';LT.globalAlpha=1;LT.fillStyle=AMBIENT;LT.fillRect(0,0,LW,LH);LT.globalCompositeOperation='lighter';
  const pq=w2l(p.x,p.y);light(pq.x,pq.y-4,84,'#ffcf96',.95);light(pq.x,pq.y-4,26,'#ffffff',.35);
  if(L('jiuyang'))light(pq.x,pq.y,(55+L('jiuyang')*9)*S.area/WU*1.6,'#ff9a3a',.5+Math.sin(t*6)*.08);
  for(const d of deco){if(d.type==='crystal')light(d.x,d.y-8,36,'#9a6ae0',.7);else if(d.type==='plant')light(d.x,d.y-8,22,'#40e0b8',.5+Math.sin(t*2+d.seed)*.15);else if(d.type==='debris')light(d.x,d.y-4,40,'#ff8a3a',.55+Math.sin(t*13+d.seed)*.12+Math.sin(t*7.3)*.06);}
  for(const a of b.atks){if(a.kind==='palm'){const q=w2l(a.x,a.y);light(q.x,q.y,a.r/WU*3.2,'#ffc860',.9);}else if(a.kind==='bolt'){const q=w2l(a.x,a.y);light(q.x,q.y,12,'#60ffc8',.6);}
    else if(a.kind==='ring'&&a.t>0){const q=w2l(a.x,a.y);light(q.x,q.y,a.rr/WU*1.3,'#a0ff90',.5*(1-a.t/.45));}else if(a.kind==='vortex'){const q=w2l(a.x,a.y);light(q.x,q.y,a.R/WU*1.4,'#a0c8ff',.5);}
    else if(a.kind==='slash'){light(pq.x,pq.y,40,a.wr?'#ffb070':'#bfe0ff',.6*(1-a.t/a.life));}}
  let gc=0;for(const g of b.gems){if(gc++>50)break;const q=w2l(g.x,g.y);light(q.x,q.y,g.k==='big'?20:8,g.k==='cry'?'#a070ff':g.k==='big'?'#ffd070':'#40f0c0',.55);}
  for(const bl of b.ebul){const q=w2l(bl.x,bl.y);light(q.x,q.y,10,bl.own?'#ffffff':'#9aff60',.5);}
  for(const f of b.flashes){const q=w2l(f.x,f.y);light(q.x,q.y,f.r/WU,f.col,f.life/f.max);}
  for(const e of b.enemies){if(e.type==='boss'&&e._q){for(const [sx,sy] of BOSS_SACS)light(e._q.x-65+sx,e._q.y-87+sy,18,'#9aff60',.45+Math.sin(t*3+sx)*.15);light(e._q.x,e._q.y-46,90,'#a070ff',.35);}
    else if(e.type==='mantis'){const q=w2l(e.x,e.y);light(q.x,q.y,34,'#c070ff',.4);}}
  for(const l of b.lasers){if(l.t>l.warn){const q=w2l(l.x,l.y);for(let k=0;k<8;k++)light(q.x+Math.cos(l.ang)*k*45,q.y+Math.sin(l.ang)*k*45,40,'#c090ff',.6);}}
  LC.globalCompositeOperation='multiply';LC.drawImage(lit,0,0);LC.globalCompositeOperation='source-over';
  // ---- 发光层 ----
  EC.setTransform(1,0,0,1,0,0);EC.globalCompositeOperation='source-over';EC.globalAlpha=1;EC.clearRect(0,0,LW,LH);EC.globalCompositeOperation='lighter';
  for(const d of deco){if(d.type==='crystal'){glow(d.x,d.y-9,7,'#b080ff',.35+Math.sin(t*2+d.seed)*.15);EC.fillStyle='#e8d8ff';EC.globalAlpha=.6;EC.fillRect(d.x+1,d.y-12,1,3);EC.globalAlpha=1;}
    else if(d.type==='plant'){glow(d.x-4,d.y-11,3,'#80ffe0',.8);glow(d.x+1,d.y-13,3.5,'#80ffe0',.8);glow(d.x+5,d.y-9,3,'#80ffe0',.7);}
    else if(d.type==='debris'){for(let k=0;k<4;k++){const ph=(t*1.2+k*.27+d.seed*.13)%1;EC.globalAlpha=1-ph;EC.fillStyle=ph<.4?'#ffd070':'#ff7030';EC.fillRect(Math.round(d.x+2+Math.sin(t*3+k*2)*3+k-2),Math.round(d.y-6-ph*22),1,1);}EC.globalAlpha=1;glow(d.x+3,d.y-4,6,'#ff9a40',.6+Math.sin(t*13+d.seed)*.2);}}
  for(const e of b.enemies)if(e._eye){const c=ES[e.type].eyeCol;EC.fillStyle=c;EC.fillRect(e._eye.x,e._eye.y,1,1);glow(e._eye.x+.5,e._eye.y+.5,e.big?6:3,c,.7);}
  for(const g of b.gems){const q=w2l(g.x,g.y);glow(q.x,q.y,g.k==='big'?7:3,g.k==='cry'?'#b080ff':g.k==='big'?'#ffd070':'#60ffd0',.5);}
  for(const g of b.ghosts){const q=w2l(g.x,g.y+30);EC.globalAlpha=g.life/.25*.55;if(g.mantis){glow(q.x,q.y-12,10,'#c070ff',g.life/.2*.6);}else{const f=HERO.dash[0].ghost;blit(EC,f,q.x-(g.fx<0?f.width-HA.x:HA.x),q.y-HA.y,g.fx<0);}}EC.globalAlpha=1;
  if(b.boss&&!b.boss.dead&&b.boss._q){const q=b.boss._q;for(const [sx,sy] of BOSS_SACS)glow(q.x-65+sx,q.y-87+sy,5,'#c8ff80',.5+Math.sin(t*3+sx)*.2);}
  drawDust(t);
  // 世界坐标下的矢量特效
  EC.setTransform(1/WU,0,0,1/WU,LW/2-CX,LH/2-CY);ctx=EC;
  drawWorldFx();
  ctx=SC;EC.setTransform(1,0,0,1,0,0);
  composite();
  drawNumbers();
  drawHUD();
}
function drawWorldFx(){
  const b=battle,p=player,t=b.time;
  for(const l of b.lasers){const dx=Math.cos(l.ang),dy=Math.sin(l.ang);
    if(l.t<l.warn){ctx.strokeStyle=`rgba(255,70,60,${.3+l.t/l.warn*.5})`;ctx.lineWidth=3;ctx.setLineDash([12,10]);ctx.beginPath();ctx.moveTo(l.x,l.y);ctx.lineTo(l.x+dx*l.len,l.y+dy*l.len);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=`rgba(255,60,50,${.05+l.t/l.warn*.1})`;ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.ang);ctx.fillRect(0,-l.w/2,l.len,l.w);ctx.restore();}
    else{const k=(l.t-l.warn)/l.fire;ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.ang);ctx.fillStyle=`rgba(170,100,255,${.9*(1-k)})`;ctx.fillRect(0,-l.w/2*(1-k*.5),l.len,l.w*(1-k*.5));ctx.fillStyle=`rgba(255,240,255,${1-k})`;ctx.fillRect(0,-l.w/6,l.len,l.w/3);ctx.restore();}}
  for(const e of b.enemies){
    if(e.type==='mantis'&&e.act==='aim'){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(Math.atan2(e.dashDy,e.dashDx));ctx.fillStyle=`rgba(255,60,60,${.1+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,270,e.r*2);ctx.strokeStyle='rgba(255,80,70,.6)';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.strokeRect(0,-e.r,270,e.r*2);ctx.setLineDash([]);ctx.restore();}
    if(e.type==='burster'&&e.prime>0){ctx.strokeStyle=`rgba(255,90,60,${.4+(1-e.prime/.55)*.5})`;ctx.lineWidth=3;ctx.setLineDash([8,8]);ctx.beginPath();ctx.arc(e.x,e.y,72,0,7);ctx.stroke();ctx.setLineDash([]);}
    if(e.type==='boss'){const r=e.r;if(e.shield){const pulse=Math.sin(t*8)*.08;ctx.fillStyle=`rgba(90,180,255,${.1+pulse})`;ctx.strokeStyle=`rgba(140,215,255,${.75+pulse})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,r*1.7,0,7);ctx.fill();ctx.stroke();
        ctx.strokeStyle='rgba(140,215,255,.3)';ctx.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t*.4;ctx.beginPath();ctx.moveTo(e.x+Math.cos(a)*r*1.7,e.y+Math.sin(a)*r*1.7);ctx.lineTo(e.x+Math.cos(a+.5)*r*1.15,e.y+Math.sin(a+.5)*r*1.15);ctx.stroke();}}
      if(e.stun>0){ctx.fillStyle='#ffd070';ctx.font=`40px ${FB}`;ctx.textAlign='center';ctx.fillText('晕',e.x,e.y-r*1.5);}}
  }
  if(b.orbs)for(const o of b.orbs){ctx.strokeStyle='rgba(180,220,255,.25)';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(p.x,p.y-6,72*S.area,72*S.area*.85,0,o.a-.6,o.a);ctx.stroke();
    ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a+Math.PI/2);ctx.fillStyle='rgba(230,245,255,.95)';ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-8,-3.5);ctx.lineTo(-8,3.5);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd070';ctx.fillRect(-13,-2,6,4);ctx.fillRect(-8,-6,2,12);ctx.restore();}
  for(const a of b.atks)a.d();
  for(const bl of b.ebul){if(bl.own){ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r+2,0,7);ctx.fill();continue;}
    const a=Math.atan2(bl.vy,bl.vx);ctx.save();ctx.translate(bl.x,bl.y);ctx.rotate(a);
    if(bl.blade){ctx.strokeStyle='rgba(230,200,255,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-4,0,10,-1.2,1.2);ctx.stroke();}
    else{ctx.fillStyle='rgba(160,255,90,.95)';ctx.beginPath();ctx.moveTo(bl.r*2,0);ctx.lineTo(0,-bl.r*.9);ctx.lineTo(-bl.r*1.3,0);ctx.lineTo(0,bl.r*.9);ctx.fill();ctx.fillStyle='rgba(255,255,220,.9)';ctx.beginPath();ctx.arc(0,0,bl.r*.45,0,7);ctx.fill();}
    ctx.restore();}
  for(const q of b.parts){const k=q.life/q.max;if(q.ring){const rr=q.r+(q.R-q.r)*(1-k);ctx.strokeStyle=q.col+(k*.9)+')';ctx.lineWidth=8*k+2;ctx.beginPath();ctx.ellipse(q.x,q.y,rr,rr*.85,0,0,7);ctx.stroke();continue;}
    if(!isGlow(q.col))continue;ctx.globalAlpha=k;ctx.fillStyle=q.col;const s=Math.max(WU,Math.round(q.size*(.5+k*.5)/WU)*WU);ctx.fillRect(Math.round(q.x/WU)*WU,Math.round(q.y/WU)*WU,s,s);}
  ctx.globalAlpha=1;
}
function composite(){
  SC.setTransform(DPR,0,0,DPR,0,0);SC.globalCompositeOperation='source-over';SC.globalAlpha=1;SC.imageSmoothingEnabled=false;
  SC.drawImage(lo,0,0,LW*PX,LH*PX);
  BC.setTransform(1,0,0,1,0,0);BC.globalCompositeOperation='source-over';BC.clearRect(0,0,blm.width,blm.height);BC.imageSmoothingEnabled=true;BC.drawImage(em,0,0,blm.width,blm.height);
  SC.globalCompositeOperation='lighter';SC.imageSmoothingEnabled=true;SC.globalAlpha=.9;SC.drawImage(blm,0,0,blm.width*4*PX,blm.height*4*PX);SC.globalAlpha=.5;SC.drawImage(blm,-PX*2,-PX*2,blm.width*4*PX+PX*4,blm.height*4*PX+PX*4);
  SC.imageSmoothingEnabled=false;SC.globalAlpha=1;SC.drawImage(em,0,0,LW*PX,LH*PX);
  SC.globalCompositeOperation='source-over';
  if(!vignette){vignette=SC.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.78);vignette.addColorStop(0,'rgba(5,6,14,0)');vignette.addColorStop(1,'rgba(5,6,14,.6)');}
  SC.fillStyle=vignette;SC.fillRect(0,0,W,H);
}
let vignette=null;addEventListener('resize',()=>{vignette=null;});
function drawNumbers(){
  const b=battle;SC.textAlign='center';SC.lineJoin='round';
  for(const n of b.nums){const k=n.life/.75,q=w2l(n.x,n.y),x=q.x*PX,y=q.y*PX;SC.globalAlpha=Math.min(1,k*2.5);
    const pop=k>.8?1+(k-.8)*2.5:1,sz=Math.round((n.crit?9:n.hurt?8:6.5)*PX*pop);
    const isTxt=typeof n.v==='string'&&!/^-?\d+$/.test(n.v);SC.font=isTxt?`${sz*1.4}px ${FB}`:`${sz}px ${FP}`;
    SC.lineWidth=Math.max(3,PX*1.4);SC.strokeStyle='#07060c';SC.strokeText(n.v,x,y);SC.fillStyle=n.hurt?'#ff5a4a':n.crit?'#ffd25a':'#f4ecd8';SC.fillText(n.v,x,y);}
  SC.globalAlpha=1;
}
function hudBar(x,y,w,h,k,c1,c2,ghost){SC.fillStyle='#07080e';SC.fillRect(x-2,y-2,w+4,h+4);SC.fillStyle='#1a1c2a';SC.fillRect(x,y,w,h);
  if(ghost!=null&&ghost>k){SC.fillStyle='#f4ecd8';SC.fillRect(x,y,w*clamp(ghost,0,1),h);}
  const g=SC.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2);SC.fillStyle=g;SC.fillRect(x,y,w*clamp(k,0,1),h);
  SC.fillStyle='rgba(255,255,255,.25)';SC.fillRect(x,y,w*clamp(k,0,1),Math.max(1,h*.22));SC.strokeStyle='#8a6a2e';SC.lineWidth=1;SC.strokeRect(x-.5,y-.5,w+1,h+1);}
function drawHUD(){
  const b=battle,U=clamp(H/760,.8,1.6);SC.setTransform(DPR,0,0,DPR,0,0);SC.textBaseline='alphabetic';
  if(run.hp<S.maxHp*.3){SC.fillStyle=`rgba(200,30,30,${.1+Math.sin(b.time*5)*.05})`;SC.fillRect(0,0,W,H);}
  // 经验条
  const xp=run.xp/xpNeed(run.level);SC.fillStyle='#07080e';SC.fillRect(0,0,W,5*U);SC.fillStyle='#2fd8a8';SC.fillRect(0,0,W*xp,4*U);SC.fillStyle='rgba(47,216,168,.25)';SC.fillRect(0,4*U,W*xp,4*U);
  // 头像与血条
  const x0=16*U,y0=18*U,ps=50*U;
  SC.fillStyle='#07080e';SC.fillRect(x0-2,y0-2,ps+4,ps+4);SC.fillStyle='#c0392b';SC.fillRect(x0,y0,ps,ps);SC.strokeStyle='rgba(246,236,214,.55)';SC.lineWidth=2;SC.strokeRect(x0+4,y0+4,ps-8,ps-8);
  SC.fillStyle='#f6ecd6';SC.font=`${Math.round(34*U)}px ${FB}`;SC.textAlign='center';SC.fillText('历',x0+ps/2,y0+ps*.72);
  SC.textAlign='left';const bx=x0+ps+12*U,bw=Math.min(250*U,W*.36);
  SC.font=`${Math.round(20*U)}px ${FB}`;SC.fillStyle='#ece2c8';SC.fillText('历飞雨',bx,y0+15*U);SC.fillStyle='#d9a54a';SC.fillText(`第 ${run.level} 重`,bx+70*U,y0+15*U);
  if(b.hpGhost==null)b.hpGhost=run.hp;b.hpGhost=b.hpGhost>run.hp?b.hpGhost-(S.maxHp*.5)*(1/60):run.hp;
  hudBar(bx,y0+22*U,bw,13*U,run.hp/S.maxHp,'#ff6a50','#9a1f18',b.hpGhost/S.maxHp);
  SC.font=`${Math.round(9*U)}px ${FP}`;SC.fillStyle='#fff';SC.fillText(`${Math.ceil(run.hp)}/${S.maxHp}`,bx+6*U,y0+32.5*U);
  const dk=clamp(1-player.dashCd/S.dashCd,0,1);hudBar(bx,y0+42*U,bw*.45,5*U,dk,dk>=1?'#6fffd8':'#3fae8a','#1f6a54');
  SC.font=`${Math.round(13*U)}px ${FB}`;SC.fillStyle=dk>=1?'#9fffe0':'#77748a';SC.fillText(dk>=1?'冲刺 · 空格':'冲刺',bx+bw*.45+8*U,y0+48*U);
  // 右上
  SC.textAlign='right';SC.font=`${Math.round(22*U)}px ${FB}`;SC.fillStyle='#ece2c8';SC.fillText(`第一幕 · 第 ${b.floor} 层`,W-16*U,y0+16*U);
  SC.drawImage(GEMS.cry,W-16*U-90*U,y0+26*U,14*U,14*U);SC.font=`${Math.round(13*U)}px ${FP}`;SC.fillStyle='#c8a8ff';SC.fillText(`${run.crystals+b.crystals}`,W-16*U,y0+39*U);
  SC.fillStyle='#9a96aa';SC.font=`${Math.round(15*U)}px ${FB}`;SC.fillText(`斩杀 ${b.kills}`,W-16*U,y0+62*U);
  // 进度 / 首领血条
  SC.textAlign='center';
  if(b.kind==='battle'){const k=clamp(b.time/b.dur,0,1),w=Math.min(320*U,W*.36);hudBar(W/2-w/2,20*U,w,7*U,k,'#ece2c8','#a9a08a');SC.font=`${Math.round(15*U)}px ${FB}`;SC.fillStyle='#ece2c8';SC.fillText(b.won?'虫潮退了':`撑到虫潮退去 · ${Math.max(0,Math.ceil(b.dur-b.time))} 息`,W/2,46*U);}
  const big=b.boss||b.elite;if(big&&!big.dead){const w=Math.min(560*U,W*.5),y=Math.max(78*U,H*.09);SC.font=`${Math.round(22*U)}px ${FB}`;SC.fillStyle='#ece2c8';SC.fillText(big.name+(big.shield?' · 四阶护盾':''),W/2,y-10*U);
    hudBar(W/2-w/2,y,w,12*U,big.hp/big.maxHp,big.shield?'#8fd8ff':'#c27bff',big.shield?'#2a6a9a':'#5a2a9a');}
  // 武功栏
  const ks=Object.keys(run.skills),ss=42*U;let x=16*U;const y=H-ss-22*U;
  for(const k of ks){const s=SK[k],lv=run.skills[k],col={gold:'#d9a54a',jade:'#3fae8a',ink:'#6a7ab0'}[s.seal]||'#6a7ab0';
    SC.fillStyle='#07080e';SC.fillRect(x-2,y-2,ss+4,ss+4);SC.fillStyle='#141623';SC.fillRect(x,y,ss,ss);SC.strokeStyle=col;SC.lineWidth=2;SC.strokeRect(x+1,y+1,ss-2,ss-2);
    SC.fillStyle='#f6ecd6';SC.font=`${Math.round(27*U)}px ${FB}`;SC.fillText(s.ic,x+ss/2,y+ss*.74);
    const cd=b.skillCd&&b.skillCd[k],rem=b.skillT[k];if(cd&&rem>0&&cd>.6){SC.fillStyle='rgba(5,6,12,.6)';SC.fillRect(x+2,y+2,ss-4,(ss-4)*clamp(rem/cd,0,1));}
    for(let i=0;i<s.max;i++){SC.fillStyle=i<lv?col:'#2a2c3e';SC.fillRect(x+2*U+i*8*U,y+ss+5*U,6*U,4*U);}
    x+=ss+8*U;}
  x+=8*U;for(const r of run.relics){if(x>W-40*U)break;SC.fillStyle='#07080e';SC.beginPath();SC.arc(x+13*U,y+ss/2,14*U,0,7);SC.fill();SC.fillStyle='#c0392b';SC.beginPath();SC.arc(x+13*U,y+ss/2,12*U,0,7);SC.fill();SC.fillStyle='#f6ecd6';SC.font=`${Math.round(15*U)}px ${FB}`;SC.fillText(RELICS[r].ic,x+13*U,y+ss/2+5*U);x+=30*U;}
  // 消息
  let my=H*.25;for(const m of b.msgs){const a=Math.min(1,m.life*2,(m.max-m.life)*4);SC.globalAlpha=a;SC.font=`${Math.round((m.big?36:28)*U)}px ${FB}`;SC.lineWidth=6;SC.strokeStyle='#07080e';SC.strokeText(m.t,W/2,my);SC.fillStyle=m.big?'#ff8a6a':'#ece2c8';SC.shadowColor=m.big?'rgba(255,90,60,.8)':'rgba(217,165,74,.6)';SC.shadowBlur=16;SC.fillText(m.t,W/2,my);SC.shadowBlur=0;my+=44*U;}
  SC.globalAlpha=1;
  if(b.stamp){const st=b.stamp,k=1-st.life/1.4,sc=k<.12?2.2-k/.12*1.2:1,al=st.life<.35?st.life/.35:1,n=st.t.length,size=(n>2?66:n>1?80:110)*U;
    SC.save();SC.globalAlpha=al;SC.translate(W/2,H*.42);SC.rotate(-.08);SC.scale(sc,sc);
    const bw=n>2?size*2.1:size*n*.95+30*U,bh=n>2?size*2.1:size+30*U;SC.shadowColor='rgba(255,70,50,.8)';SC.shadowBlur=40;SC.fillStyle='rgba(192,57,43,.95)';SC.fillRect(-bw/2,-bh/2,bw,bh);SC.shadowBlur=0;
    SC.strokeStyle='rgba(246,236,214,.7)';SC.lineWidth=4;SC.strokeRect(-bw/2+8,-bh/2+8,bw-16,bh-16);
    SC.fillStyle='#f6ecd6';SC.font=`${size}px ${FB}`;SC.textBaseline='middle';
    if(n>2){SC.fillText(st.t.slice(0,2),0,-size*.48);SC.fillText(st.t.slice(2),0,size*.52);}else SC.fillText(st.t,0,4);
    SC.restore();SC.textBaseline='alphabetic';}
}
// 菜单背景：夜色远山、宝塔、明月、飞火
function drawBackdrop(t){
  LC.setTransform(1,0,0,1,0,0);LC.globalCompositeOperation='source-over';LC.globalAlpha=1;
  const hz=LH*.62,g=LC.createLinearGradient(0,0,0,LH);g.addColorStop(0,'#090b18');g.addColorStop(.45,'#171833');g.addColorStop(.7,'#3a2742');g.addColorStop(1,'#120f1c');LC.fillStyle=g;LC.fillRect(0,0,LW,LH);
  EC.setTransform(1,0,0,1,0,0);EC.globalCompositeOperation='source-over';EC.clearRect(0,0,LW,LH);EC.globalCompositeOperation='lighter';
  for(let i=0;i<90;i++){const x=Math.floor(hash(i,3)*LW),y=Math.floor(hash(i,4)*hz*.9),tw=.4+.6*Math.abs(Math.sin(t*(.5+hash(i,5)*2)+i));EC.globalAlpha=tw*.8;EC.fillStyle=hash(i,6)<.2?'#ffd9a0':'#cfd8ff';EC.fillRect(x,y,1,1);}EC.globalAlpha=1;
  const mx=Math.round(LW*.74),my=Math.round(LH*.25),mr=Math.round(LH*.1);
  glow(mx,my,mr*3.2,'#8a80c0',.35);LC.fillStyle='#e9dfc4';LC.beginPath();LC.arc(mx,my,mr,0,7);LC.fill();LC.fillStyle='#cfc4a6';[[-.3,-.2,.22],[.25,.15,.16],[-.05,.35,.12]].forEach(([a,b,r])=>{LC.beginPath();LC.arc(mx+a*mr,my+b*mr,r*mr,0,7);LC.fill();});
  glow(mx,my,mr*1.3,'#fff4d8',.35);
  const cols=['#24243f','#1b1a31','#131223','#0a0912'],fogc=['rgba(120,110,170,.16)','rgba(110,90,140,.14)','rgba(90,70,110,.12)'];
  MTN.forEach((m,l)=>{const base=LH*(.6+l*.09),amp=LH*(.22-l*.035),sp=2+l*5,off=t*sp;LC.fillStyle=cols[l];LC.beginPath();LC.moveTo(0,LH);
    for(let x=0;x<=LW;x+=1){const u=((x+off)/(LW*1.2))*m.length,i0=Math.floor(u),f=u-i0,v=m[((i0%m.length)+m.length)%m.length]*(1-f)+m[((i0+1)%m.length+m.length)%m.length]*f;LC.lineTo(x,Math.round(base-v*amp));}
    LC.lineTo(LW,LH);LC.fill();
    if(l===1){const px=((LW*.32-off)%(LW*1.4)+LW*1.4)%(LW*1.4)-LW*.2,u=((px+off)/(LW*1.2))*m.length,v=m[((Math.floor(u)%m.length)+m.length)%m.length],py=Math.round(base-v*amp);
      LC.fillStyle=cols[l];for(let k=0;k<5;k++){const w=12-k*2,yy=py-6-k*6;LC.fillRect(Math.round(px-w/2),yy,w,6);LC.fillRect(Math.round(px-w/2-2),yy,w+4,1);}LC.fillRect(Math.round(px),py-38,1,6);
      EC.fillStyle='#ffc870';for(let k=0;k<4;k++)if(Math.sin(t*2+k)>-.3){EC.fillRect(Math.round(px-1+(k%2)*2),py-9-k*6,1,1);}glow(px,py-18,10,'#ffb050',.25);}
    if(l===3){for(let k=0;k<10;k++){const tx=((k*LW*.13-off*1.0)%(LW*1.3)+LW*1.3)%(LW*1.3)-LW*.15,u=((tx+off)/(LW*1.2))*m.length,v=m[((Math.floor(u)%m.length)+m.length)%m.length],ty=Math.round(base-v*amp)+2,hh=10+hash(k,9)*12;
      LC.fillStyle=cols[3];LC.fillRect(Math.round(tx),ty-hh,1,hh);for(let j=0;j<6;j++){const w=Math.round(j*.9+hash(k,j)),yy=Math.round(ty-hh+j*2);LC.fillRect(Math.round(tx-w),yy,w*2+1,2);}}}
    if(l<3){const fg=LC.createLinearGradient(0,base-amp*.2,0,base+LH*.08);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.6,fogc[l]);fg.addColorStop(1,'rgba(0,0,0,0)');LC.fillStyle=fg;LC.fillRect(0,base-amp*.2,LW,amp*.2+LH*.08);}
  });
  for(let i=0;i<46;i++){const sp=.3+hash(i,7)*.7,ph=(t*.05*sp+hash(i,8))%1,x=Math.round((hash(i,9)*LW*1.2+t*8*sp)%(LW*1.2)-LW*.1+Math.sin(t+i)*4),y=Math.round(LH*(1.05-ph*1.1));
    EC.globalAlpha=Math.sin(ph*Math.PI)*.9;EC.fillStyle=i%3?'#ff6a3a':'#ffc070';EC.fillRect(x,y,i%5?1:2,1);}
  EC.globalAlpha=1;
  composite();
}
