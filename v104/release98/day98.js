// 白昼 · The imperial sun, the master of the clock, and the broken god.
// Local space is measured in hundredths of the collision radius.
const DayArt98=(()=>{
 const {PI,sin,cos}=Math,TAU=2*PI;
 function draw(g,x,y,r,time=0,phase=1,action='idle',face=1,flash=0){
  if(!(r>0))return;
  const t=time,clock=phase===2,dusk=phase>=3,cast=action==='cast',rush=action==='dash',
   hurt=action==='hurt',down=action==='down',blink=Math.max(0,Math.min(1,flash)),
   wave=sin(t*2.8),wind=rush?1:cast?.45:.16,breath=wave*(dusk?2:3.5),
   ink='#130f1b',iron='#372231',gold=dusk?'#ed9351':'#ffd374',
   hot=dusk?'#ff5728':clock?'#d0adff':'#7af4ef',lit='#fff3bd',
   silk=dusk?'#38303f':clock?'#d7d3f2':'#fff2d0',
   shade=dusk?'#1f1b2a':clock?'#87759f':'#bba38f',
   low=dusk?'#742c23':'#8b4924',ember=dusk?'#ff632d':'#f6c26b',
   pose=down?1:hurt?.44:0;
  g.save();
  try{
   g.translate(x,y+(down?.24*r:0));g.scale((face<0?-1:1)*r/100,r/100);
   g.globalCompositeOperation='source-over';g.lineCap='round';g.lineJoin='round';
   if(g.setLineDash)g.setLineDash([]);
   if(down)g.globalAlpha*=.69;
   const fill=c=>{g.fillStyle=c;g.fill()};
   const stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
   function path(ps,c,e,w=2.6){
    g.beginPath();g.moveTo(ps[0],ps[1]);
    for(let i=2;i<ps.length;){
     const a=ps[i++];
     if(typeof a==='number')g.lineTo(a,ps[i++]);
     else if(a.length===4)g.quadraticCurveTo(...a);
     else g.bezierCurveTo(...a)
    }
    if(c){g.closePath();fill(c)}
    if(e)stroke(e,w)
   }
   const line=(ps,c,w=1.9)=>path(ps,0,c,w);
   function circle(X,Y,R,c,e,w=2){
    g.beginPath();g.arc(X,Y,R,0,TAU);if(c)fill(c);if(e)stroke(e,w)
   }
   function arc(R,a,b,c,w){
    g.beginPath();g.arc(0,0,R,a,b);stroke(c,w)
   }
   function gem(X,Y,W,H,c,e=gold,w=2){
    path([X,Y-H,X+W,Y,X,Y+H,X-W,Y],c,e,w)
   }
   function glow(X,Y,R,c){
    const z=g.createRadialGradient(X,Y,0,X,Y,R);
    z.addColorStop(0,c);z.addColorStop(1,'rgba(0,0,0,0)');circle(X,Y,R,z)
   }
   function gradient(a,b,c,d,A,B,C){
    const q=g.createLinearGradient(a,b,c,d);q.addColorStop(0,A);q.addColorStop(.47,B);q.addColorStop(1,C);return q
   }
   const metal=gradient(-43,-64,57,31,low,lit,low),
    cloth=gradient(-42,21,23,94,silk,shade,silk),
    breast=gradient(0,-52,6,26,dusk?'#67454a':'#fff7d8',dusk?'#291f2e':silk,dusk?ink:shade);
   // Behind the crown the dial turns independently of the fighter.
   if(!down){
    g.save();g.translate(-5-wind*8,-40+breath*.45);g.rotate(t*(clock?-.34:.12));
    if(dusk){
     for(let a=0;a<5;a++){
      const start=a*TAU/5+t*.19,rr=82+6*sin(a+t*2.5);
      arc(rr,start,start+.54,'#381621',6);arc(rr,start,start+.51,'#da623b',2.4);
      arc(rr+7,start+.2,start+.43,'#ffbd6355',1.5);
      gem(rr*cos(start),rr*sin(start),2,6,'#ffce75',low,1)
     }
    }else{
     glow(0,0,124,clock?'#a662ffa3':'#ffc6449a');
     circle(0,0,78,clock?'#312244c8':'#3e2417bb',ink,4);
     for(let j=0;j<14;j++){
      g.rotate(TAU/14);
      const h=(j%2?94:107)+3*sin(2*t+j);
      path([-7,-77,0,-h,7,-77,0,-83],j%2?low:gold,ink,1.5);
     }
     circle(0,0,81,0,gold,2);circle(0,0,74,0,lit,1.4);
     circle(0,0,66,0,clock?'#dfc6ff':'#ec9b3a',2.5);
     g.beginPath();
     for(let j=0;j<56;j++){
      const a=j*TAU/56,ax=cos(a),ay=sin(a),v=j%4===0?60:68;
      g.moveTo(v*ax,v*ay);g.lineTo(73*ax,73*ay)
     }
     stroke(clock?'#e9d5ff':'#ffc75b',1.55);
     if(clock){
      g.save();g.rotate(-t*1.43);
      for(let j=0;j<12;j++){
       g.rotate(TAU/12);
       path([-3,-80,-2,-90,2,-90,3,-80],gold,ink,1.5)
      }
      circle(0,0,93,0,'#c07df6',1.6);
      for(let j=0;j<2;j++){
       g.rotate(j?2.8+t*.45:0);
       path([-3,18,0,-91,4,18],lit,'#7b4797',1.3)
      }
      g.restore()
     }
     for(let j=0;j<7;j++){
      g.rotate(TAU/7);
      arc(85,.07,.69,'#ffd880a8',1.8);
      gem(0,-82,8,12,ink,gold,2);gem(0,-82,4.8,7.6,cast?lit:hot,0)
     }
    }
    g.restore()
   }
   if(down)g.rotate(-.92);else g.rotate(rush?.29:hurt?-.24:.018*wave);
   g.translate(-15*pose,breath+pose*7);
   // Silk streamers, silver hair and mantle. Their free ends lag behind a dash.
   for(const side of [-1,1]){
    const flow=-wind*side*65+sin(3*t+side)*13,yy=105+wave*8-wind*29;
    g.save();g.scale(side,1);
    path([10,-48,40,-54,[73,-21,51,24,83+flow,yy],50+flow,yy-14,62+flow,yy+11,8,80],
     dusk?'#35151d':'#372135',ink,3.5);
    path([19,-69,[43,-59,19,-28,68,-12],[83,4,85+flow,34,92+flow,26],
      [83+flow,49,71,5,53,4],[10,-10,22,-41,9,-46]],
      dusk?'#8d7069':'#ebe3d7',ink,2);
    line([21,-60,[47,-24,58,-39,73,-12],[84,6,98+flow,11,106+flow,0]],silk,2.2);
    path([33,-35,[96,-10,60,48,106+flow,yy-49],[88+flow,yy-26,73,48,58,23],24,-13],
      dusk?'#b73d28':'#ae482a',ink,2.4);
    line([40,-27,[83,1,69,50,100+flow,yy-46]],gold,2.1);
    g.restore()
   }
   // Split train, boots, layered cross-collar and sash.
   for(const side of [-1,1]){
    const off=-wind*side*44+9*sin(3*t+side),J=side>0?0:13,fy=(rush?95:124)-J;
    g.save();g.scale(side,1);
    path([3,23,32,27,32+off,fy-14,47+off,fy-5,45+off,fy+2,13+off,fy+2,10+off,fy-18],ink,ink,3);
    line([15+off,fy,44+off,fy-1],gold,2.6);
    const end=dusk?[68+off,fy-30,49+off,fy-40,54+off,fy-19,33+off,fy-36,26+off,fy-24]:
     [69+off,fy-5,49+off,fy-11,33+off,fy-7,24+off,fy-17];
    path([1,16,29,14,[36,44,37+off,fy-47,...end.slice(0,2)],...end.slice(2),5,64],cloth,ink,4);
    path([19,28,28,30,43+off,fy-20,31+off,fy-31],shade,0);
    line([31,20,[42,76,60+off,fy-14],38+off,fy-20],gold,2.5);
    path([7,17,23,21,25+off*.6,fy-34,10+off*.55,fy-7,0,fy-19,0,20],dusk?'#561e23':iron,ink,3);
    g.restore()
   }
   const tail=-wind*32+7*wave;
   path([-13,25,15,25,16+tail,85,tail,111,tail-14,90],'#812a21',gold,2.6);
   gem(tail*.7,70,7,20,low,lit,1.6);
   path([-24,-54,27,-54,52,-32,28,19,21,29,-23,29,-34,7,-52,-35],breast,ink,4);
   path([-30,-52,-15,-59,25,4,15,18],metal,ink,2.5);
   path([14,-55,35,-49,-15,18,-27,11],ink,low,2);
   line([31,-48,-19,14],gold,3);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    path([12,12,35,-25,48,-32,31,11,36,27,15,34],dusk?iron:metal,ink,2.5);
    line([16,16,35,-9,24,16],lit,1.6);
    g.restore()
   }
   path([-33,11,0,17,32,11,29,27,0,33,-30,26],iron,ink,3);
   line([-29,15,0,21,30,15],gold,2);
   gem(0,23,14,14,metal,ink,2.7);gem(0,23,7,9,hot,low,2);
   if(dusk){
    line([-19,-35,-26,-15,-16,-19,-19,2],ember,2.4);
    line([29,-24,17,-15,21,-12,10,6],gold,2.6)
   }
   // Two jointed sleeves with floating shoulder plates.
   function arm(side){
    const front=side===1,throwing=front&&(cast||rush),
     X=down?46:throwing?(rush?112:94):front?(dusk?59:72):68,
     Y=down?49:throwing?(rush?-47:-75):front?(dusk?-23:-13):dusk?5:17,
     ex=throwing?66:53,ey=throwing?(rush?-29:-26):4;
    g.save();g.scale(side,1);g.translate(0,3*side*wave);
    path([31,-42,55,-37,ex+14,ey,ex-13,ey+15,25,-13],dusk?iron:shade,ink,3);
    if(!dusk){
     const drift=-side*wind*32;
     path([ex-16,ey,ex+2,ey+4,X+7,Y-3,[X+19,Y+31,X+drift+12,Y+61],X+drift-8,Y+51,ex-14,ey+42],
      silk,ink,3.4);
     path([ex-13,ey+2,X+drift+9,Y+57,ex-9,ey+40],shade,0);
     line([X+7,Y+5,[X+10,Y+30,X+drift+8,Y+54],ex-7,ey+27],low,3.8);
     line([X+6,Y+5,[X+9,Y+31,X+drift+7,Y+53]],gold,1.8)
    }
    path([24,-39,38,-60,62,-52,76,-61,68,-39,56,-27,38,-30],ink,ink,4);
    path([26,-44,38,-56,61,-47,73,-56,64,-37,47,-31],dusk?iron:metal,gold,2.2);
    path([37,-40,52,-40,65,-45,54,-32,43,-29],low,gold,1.8);
    gem(46,-44,6,7,hot,ink,2.1);
    g.save();g.translate(ex,ey);g.rotate(Math.atan2(Y-ey,X-ex));
    const len=Math.hypot(X-ex,Y-ey);
    path([-3,-9,len-6,-12,len-4,10,-3,9],iron,ink,3);
    line([2,-5,len-4,-7],gold,2.7);
    line([len-11,-11,len-10,10],dusk?ember:lit,4);g.restore();
    g.translate(X,Y);
    if(dusk){
     glow(0,0,35,'#ff4917ee');
     for(let j=0;j<5;j++){
      const u=(j-2)*6,top=-21-7*sin(12*t+j*3)-4*cos(7*t+j*5);
      path([u-6,2,[u-8,-9,u+3,-12,u-4,top],[u+7,-7,u+8,-5,u+5,6]],
       j%2?'#f99230':'#ee4020',0)
     }
    }
    g.rotate(throwing?.45:0);
    if(cast&&front&&!dusk){
     circle(0,0,11,ink,gold,2.5);
     for(let j=-1;j<3;j++)line([j*4-1,0,j*6,-18+j*j*1.5],lit,3.2);
     glow(-1,-24,28,'#fffabae5');gem(0,-26,5,9,'#fff',hot,2)
    }else{
     path([-11,-7,-3,-13,9,-10,13,-1,8,11,-6,10,-12,2],dusk?'#8f3026':'#613723',ink,3);
     for(let j=-1;j<2;j++)line([j*6-3,-7,j*6+1,4],dusk?lit:gold,3);
     line([-9,-1,3,5,0,9],dusk?'#ff8f36':lit,3.4)
    }
    g.restore()
   }
   arm(-1);arm(1);
   // A shadowed face inside the white mane, split crown, long silver whiskers.
   g.save();g.translate(4,-71+pose*10+wave);g.rotate(-.04-pose*.21);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    path([9,-18,26,-22,[34,-4,23,23,35,43],23,35,26,49,10,28],dusk?'#928083':'#dfd6c9',ink,2.8);
    line([23,-8,[16,14,30,29]],silk,2.3);g.restore()
   }
   path([-21,-16,19,-17,21,5,16,20,5,30,-11,23,-19,11],ink,low,2.3);
   path([-17,11,-9,15,2,12,14,15,19,11,16,27,[11,39,-3,54,-10,58],-6,38,-15,45,-12,27],silk,ink,2.7);
   path([-13,21,-2,29,-4,48,9,23,3,39,16,21,1,17],shade,0);
   path([-14,22,[0,9,16,21],3,17,-5,18],ink,0);
   line([2,1,6,11,2,12],gold,1.6);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);g.translate(2*side,0);
    path([2,-2,20,-10,16,-4,6,2],lit,0);
    path([3,3,17,-1,10,6,5,6],dusk?'#ff8b39':hot,0);line([6,4,12,2],'#fffbe0',2.2);
    path([18,-15,20,-37,32,-25,44,-41,36,-16,23,-9],metal,ink,2.6);
    line([21,-15,31,-19,39,-32],lit,2);g.restore()
   }
   path([-24,-14,-30,-27,-14,-24,-17,-47,-7,-38,1,dusk?-49:-67,11,-37,17,-47,16,-24,32,-28,22,-14,0,-7],metal,ink,3);
   path([-13,-34,0,-18,14,-34,10,-15,0,-7,-13,-16],ink,gold,2);
   gem(0,-22,7,13,hot,ink,2.3);line([0,-31,0,-22],lit,2);
   if(dusk)line([16,-29,9,-19,13,-15,7,-7],ember,2.7);
   g.restore();
   if(blink>0){g.globalAlpha*=blink*.64;glow(0,-8,95,'#fffada');circle(1,-6,17*blink,'#fff7cc')}
  }finally{g.restore()}
 }
 return {draw}
})();
