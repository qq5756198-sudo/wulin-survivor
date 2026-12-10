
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
