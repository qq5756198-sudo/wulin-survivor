// Analytic combat artwork. Work in world units. The same immutable polyline
// is sampled by steering, collision, the live renderer and the codex preview.
const Ink104=(()=>{
 const {cos,sin,hypot,abs,min,max,atan2,PI,floor,ceil,pow}=Math,T=2*PI;
 const sat=n=>min(1,max(0,n)),hot='#fff9dd',danger='#ff765a',sky='#80ffde';
 const table=[
  ['steel','d93b34','ff8860','ffe7bc','snap'],
  ['bolt','3b3fc5','709aff','c9ffff','fork'],
  ['tide','0f559c','23d6eb','c8fffa','weave'],
  ['fire','d62813','ff7930','ffec87','hook'],
  ['frost','375ac4','69dcff','e7ffff','fork'],
  ['chain','652583','c462f4','fff1c1','hook'],
  ['void','43139c','9971ff','ffbcfb','spiral'],
  ['jade','0d7869','48e8b3','dbffd9','weave'],
  ['rock','a04022','ed9b47','fff1c4','snap'],
  ['sun','dc621c','ffc343','fffbd2','fork'],
  ['shade','75134f','fc52bb','ffdcff','hook'],
  ['cannon','cc2824','ff723e','fff1b0','snap']
 ].map(([k,d,c,h,flight])=>({k,d:'#'+d,c:'#'+c,h:'#'+h,flight}));
 const families=[
 // I-III common, mutant, elite, nemesis and boss silhouettes
  10,3,8,7,3,10,6,7,7,2,1,0,3,8,8,0,4,4,4,1,1,1,7,7,0,2,1,7,8,2,3,0,3,9,4,9,10,7,6,6,10,0,7,10,7,4,5,8,6,10,
  3,6,7,2,0,0,8,4,4,1,11,0,7,10,9,7,3,11,4,5,9,11,10,6,1,7,5,0,8,7,9,
  0,0,1,11,7,10,8,10,7,8,6,11,3,11,11,3,9,0,6,4,6,10,8,10,6,5,6,
  0,1,2,0,3,5,7,11,10,6,8,7,2,4,10,7,6,0,
  1,0,7,11,3,4,6,10,5,3,4,9,
 // IV / V
  0,5,9,7,2,1,6,3,8,11,9,5,6,6,11,0,9,10,
  3,5,3,7,2,4,6,3,8,11,0,5,6,6,1,9,11,7,5,11,0,4,3,7,8,10,7
 ];
 const style=id=>table[families[id]??0];
 function path(a,b,amp=0,waves=1){
  const dx=b.x-a.x,dy=b.y-a.y,L=hypot(dx,dy)||1,n=amp?min(46,max(14,ceil(L/34))):1,P=[];
  for(let i=0;i<=n;i++){
   const u=i/n,r=amp*sin(PI*u*waves)/L;
   P.push({x:a.x+dx*u-dy*r,y:a.y+dy*u+dx*r})
  }
  return P
 }
 function at(P,v){
  const z=sat(v)*(P.length-1),i=min(P.length-2,floor(z)),u=z-i,a=P[i],b=P[i+1];
  return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}
 }
 function inside(P,p,r){
  for(let i=1;i<P.length;i++){
   const a=P[i-1],b=P[i],x=p.x-a.x,y=p.y-a.y,dx=b.x-a.x,dy=b.y-a.y;
   const k=sat((x*dx+y*dy)/(dx*dx+dy*dy||1));
   if((x-k*dx)**2+(y-k*dy)**2<=r*r)return true
  }
  return false
 }
 function line(g,x,y,X,Y,c,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function disc(g,x,y,r,c){
  if(!(r>0))return;
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill()
 }
 function ring(g,r,c,w=2,a=0,b=T){
  if(!(r>0))return;
  g.beginPath();g.arc(0,0,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function flare(g,x,y,r,c,strength=1){
  if(!(r>.1))return;
  const grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,c+'cc');grad.addColorStop(.24,c+'6e');grad.addColorStop(1,c+'00');
  const a=g.globalAlpha;g.globalAlpha*=strength;g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=a
 }
 function shard(g,x,y,ang,L,w,c){
  const a=cos(ang),b=sin(ang),u=a*L,v=b*L;
  g.fillStyle=c;g.beginPath();g.moveTo(x+u,y+v);g.lineTo(x-b*w,y+a*w);
  g.lineTo(x-u*.43,y-v*.43);g.lineTo(x+b*w,y-a*w);g.closePath();g.fill()
 }
 function stroke(g,P,c,w){
  g.beginPath();g.moveTo(P[0].x,P[0].y);
  for(let i=1;i<P.length;i++)g.lineTo(P[i].x,P[i].y);
  g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 function glint(g,x,y,r,p){
  flare(g,x,y,r*1.8,p.c,.7);shard(g,x,y,0,r,1.8,p.h);shard(g,x,y,PI,r,1.8,p.h);
  shard(g,x,y,-PI/2,r*.66,2,hot);disc(g,x,y,2.6,hot)
 }
 // An asymmetric edge, a hollow belly and a filament that lingers past the point.
 function sickle(g,r,a,span,w,p){
  if(r<2||span<=.002)return;
  const n=20;g.beginPath();g.arc(0,0,r,a,a+span);
  for(let j=n;j>=0;j--){
   const u=j/n,b=a+u*span,v=r-w*sin(PI*u)*(.55+.76*u);
   g.lineTo(cos(b)*v,sin(b)*v)
  }
  g.closePath();g.fillStyle=p.c+'ab';g.fill();
  ring(g,r,p.h,max(1.7,w*.17),a+.14*span,a+span);
  ring(g,r+w*.24,p.c+'99',1.45,a-.15*span,a+.74*span);
  ring(g,r-w*.4,hot,max(1,w*.1),a+.6*span,a+.84*span)
 }
 function sparks(g,x,y,r,u,p,count=9,seed=0,angle=0,spread=T){
  const k=g.globalAlpha;g.globalAlpha*=sat(1-u*u);
  for(let j=0;j<count;j++){
   const a=angle+spread*((j*.61803399+seed)%1-.5),v=.53+.44*sin(j*77.31+seed);
   const d=r*(.15+v*.86)*(1-(1-u)**3);
   shard(g,x+cos(a)*d,y+sin(a)*d+u*u*r*.24,a+.55*u,(3+v*r*.18)*(1-u)+1,(1+v*2.5)*(1-u*.65),j%3?p.c:p.h)
  }g.globalAlpha=k
 }
 function jag(g,a,b,p,u,scale){
  const dx=b.x-a.x,dy=b.y-a.y,len=hypot(dx,dy)||1,pts=[a];
  for(let j=1;j<13;j++){
   const v=j/13,r=sin(j*37.62+floor(u*18)*5)*scale*sin(PI*v);
   pts.push({x:a.x+dx*v-r*dy/len,y:a.y+dy*v+r*dx/len})
  }
  pts.push(b);stroke(g,pts,p.c+'80',8);stroke(g,pts,p.h,2.7)
 }
 // Pressure crest, ground fracture and ejected chips. No shake or fullscreen flash.
 function impact(g,x,y,r,u,p,low=false,seed=.1){
  if(u<0||u>=1||r<=0)return;
  g.save();g.translate(x,y);
  const k=1-(1-u)**3,R=r*(.15+.85*k),rock=p.k==='rock',sun=p.k==='sun',wet=p.k==='tide';
  g.globalAlpha*=1-u*u;
  if(!low){
   flare(g,0,0,r*(1.17-u*.4),p.c,.74*(1-u));
   for(let j=0;j<(rock?10:6);j++){
    const a=j*2.399+seed,l=R*(.66+.38*cos(j*8));
    g.save();g.rotate(a);g.beginPath();g.moveTo(R*.1,0);g.lineTo(l*.46,-5);g.lineTo(l*.6,3);g.lineTo(l,0);
    g.lineWidth=rock?5:2;g.strokeStyle=p.d+'ca';g.stroke();g.lineWidth=1.4;g.strokeStyle=p.h;g.stroke();
    if(rock||sun)shard(g,l,0,0,r*(.13+.12*cos(j))*(1-u),rock?8:3,p.c);
    g.restore()
   }
  }
  ring(g,R,p.c+'66',2+12*(1-u));ring(g,R,p.h,1.5+2*(1-u));
  if(!low){
   sickle(g,R*.84,u*2+seed,2.45,6+R*.09,p);
   sickle(g,R*.87,PI+u*2+seed,1.75,5+R*.065,p);
   if(wet)ring(g,R*.67,'#bdfcffae',3);
   sparks(g,0,0,r*1.27,u,p,rock?15:10,seed)
  }
  if(u<.35){
   g.globalAlpha*=1-u/.35;disc(g,0,0,R*.39,p.h+'bc');
   shard(g,0,0,-PI/2,r*(sun?1.85:.86),r*.13,p.h);
   shard(g,0,0,0,r*.81,r*.047,hot);shard(g,0,0,PI,r*.81,r*.047,hot)
  }
  g.restore()
 }
 function coil(g,r,t,p,low,reverse=false){
  if(r<=0)return;
  const n=low?2:3;
  for(let j=0;j<n;j++){
   const a=j*T/n+t*(reverse?-2.3:2.3);g.beginPath();
   for(let k=0;k<=19;k++){
    const v=k/19,l=r*(.08+.94*v),b=a+v*3;
    if(k)g.lineTo(l*cos(b),l*sin(b));else g.moveTo(l*cos(b),l*sin(b))
   }
   g.lineWidth=low?3:5;g.strokeStyle=p.c+'96';g.stroke();g.lineWidth=1.5;g.strokeStyle=p.h+'a8';g.stroke()
  }
 }
 // Negative space in an annulus is a real refuge. Never draw a filled
 // orange warning over it. Timers close inward and the outside edge stays put.
 function field(g,x,y,r,k,p,t,low,inner=0,safe=false,kind='',active=false){
  if(!(r>1))return;
  k=sat(k);const c=safe?sky:danger;
  g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,T);
  if(inner>0){g.moveTo(inner,0);g.arc(0,0,inner,0,T,true)}
  g.fillStyle=safe?'#1bde9b3e':active?p.d+'4d':'#de251b32';g.fill();
  ring(g,r,c,2.5);
  if(inner){ring(g,inner,sky,3);disc(g,0,0,inner,'#3af7c21a')}
  const alpha=g.globalAlpha;
  if(!low&&r>25){
   g.globalAlpha*=.52+.33*k;
   const n=r>75?12:6;
   for(let j=0;j<n;j++){
    const a=j*T/n+.2*sin(t*.7);
    const l=r-(j%3?2:5);
    shard(g,l*cos(a),l*sin(a),a+PI,j%3?6:11,j%3?1.4:3,c)
   }
   if(!inner&&!safe){
    if(kind==='vortex'||p.k==='void'&&r<174)coil(g,r*.84,t,p,low,true);
    else if(p.k==='chain'){
     for(let j=0;j<8;j++){
      const a=j*PI/4+t*.67;g.save();g.rotate(a);g.beginPath();g.ellipse(.73*r,0,r*.078,r*.19,0,0,T);g.strokeStyle=p.c;g.lineWidth=2.4;g.stroke();g.restore()
     }
    }else{
     const a=t*.8;
     for(let j=0;j<3;j++)ring(g,r*.76,p.c,2,a+j*T/3,a+j*T/3+1.34)
    }
   }
   g.globalAlpha=alpha
  }
  if(active){
   ring(g,r*.88,p.c,3.6,t,t+4.3);
   if(!inner&&!safe&&!low&&r<190)for(let i=0;i<6;i++){
    const a=i*2.4+t*.5,v=(t*.73+i*.36)%1;
    shard(g,r*.66*cos(a),r*.6*sin(a)-r*v*.36,-PI/2,2+6*v,1.7,p.h+'bd')
   }
  }else{
   ring(g,r*.98,safe?'#d5fff4':hot,3,-PI/2,-PI/2+T*k);
   if(!inner&&!safe){
    ring(g,max(2,r*(1-.91*k)),p.h+'99',1.8);
    if(k>.64&&!low)flare(g,0,0,min(70,r*.72),p.c,(k-.64)*1.6)
   }
  }
  g.restore()
 }
 function gate(g,x,y,a,r,p,k){
  g.save();g.translate(x,y);g.rotate(a);g.scale(.47,1);g.rotate(k*2);
  ring(g,r,p.c+'b8',3);ring(g,r*.81,p.h,1.8,0,4.4);
  for(let j=0;j<6;j++){g.rotate(PI/3);shard(g,r,0,0,r*.26,2.8,p.h)}
  g.restore()
 }

 // The dark lip is outside the tell. The filled stroke covers the swept
 // collision capsule. Offset seams are painted on the inside of that stroke.
 function seam(g,P,w,c,l){
  g.beginPath();
  for(let i=0;i<P.length;i++){
   const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],d=hypot(b.x-a.x,b.y-a.y)||1;
   const x=P[i].x-(b.y-a.y)*w/d,y=P[i].y+(b.x-a.x)*w/d;
   if(i)g.lineTo(x,y);else g.moveTo(x,y)
  }
  g.lineWidth=l;g.strokeStyle=c;g.stroke()
 }
 function beam(g,P,r,u,p,t,low,fire=false,enemy=true){
  if(!P||P.length<2||!(r>0))return;
  const a=P[0],b=P.at(-1),angle=atan2(P[1].y-a.y,P[1].x-a.x);
  r=max(2,r);u=sat(u);g.save();g.lineJoin='round';g.lineCap='round';
  const L=hypot(b.x-a.x,b.y-a.y);
  if(!fire){
   const q=at(P,u);
   stroke(g,P,'#510d1c52',2*r);stroke(g,P,'#ff443635',2*r);
   for(let s of [-1,1])seam(g,P,(r-1)*s,danger,2.35);
   if(!low){
    g.setLineDash([8,10]);g.lineDashOffset=-t*43;
    stroke(g,P,'#ffd4ad9f',1.75);g.setLineDash([]);
    const n=min(21,ceil(L/66));
    for(let i=0;i<n;i++){
     const v=(i+.5)/n,h=at(P,v),f=at(P,v+.01),ang=atan2(f.y-h.y,f.x-h.x);
     g.save();g.translate(h.x,h.y);g.rotate(ang);
     if(p.k==='chain'){
      g.strokeStyle=v<u?p.h:p.c;g.lineWidth=2.6;g.beginPath();g.ellipse(0,0,13,i%2?8:4,0,0,T);g.stroke()
     }else{
      const h=min(8,r*.41);
      for(let j of [-1,1])line(g,-h,h*j,h,0,v<=u?p.h:'#ff9261cc',2.3)
     }g.restore()
    }
   }
   const head=P.slice(0,floor(u*(P.length-1))+1);head.push(q);
   stroke(g,head,p.c+'8d',min(9,r*.56));stroke(g,head,hot,2.2);
   if(!low)glint(g,q.x,q.y,min(22,r*.9),p);
   gate(g,a.x,a.y,angle,r*(.77+.32*u),p,u);
   g.translate(b.x,b.y);ring(g,r-1,danger,2.5,angle-PI*.5,angle+PI*.5)
  }else{
   const k=1-u*u;
   g.globalAlpha*=k;stroke(g,P,p.d+'59',2*r);
   stroke(g,P,p.c+'8a',r*(.82+.7*(1-u)));stroke(g,P,p.h+'bf',r*(.21+.54*(1-u)));
   stroke(g,P,hot,max(1.9,r*.31*(1-u)));
   if(enemy){
    for(const s of [-1,1])seam(g,P,s*(r-1),danger+'be',2);
    if(low){
     for(let i=0;i<7;i++){
      const v=(i+u*.88)/7,q=at(P,v),f=at(P,v+.01);
      shard(g,q.x,q.y,atan2(f.y-q.y,f.x-q.x),r*1.41,3.2,p.h)
     }
    }
   }
   if(!low){
    const n=min(18,ceil(L/57));
    for(let i=0;i<n;i++){
     const v=(i+u*.87)/n,q=at(P,v),d=at(P,v+.012);
     const a=atan2(d.y-q.y,d.x-q.x),h=r*sin(2.46*i+u*3.4);
     shard(g,q.x-h*sin(a),q.y+h*cos(a),a,15+r*.68,1.9+1.6*cos(i*19),i%2?p.h:p.c);
     if(p.k==='bolt'||p.k==='frost'||p.k==='sun')jag(g,q,at(P,v+1/n),p,u,r*.41)
    }
    gate(g,a.x,a.y,angle,r*1.27,p,u);
    flare(g,a.x,a.y,r*2,p.c);
    sparks(g,b.x,b.y,2.4*r,u,p,12,.25,angle,PI*1.46)
   }
   glint(g,b.x,b.y,r*1.3,p)
  }
  g.restore()
 }
 function missile(g,o,q,p,low){
  const x=o.x,y=o.y,r=max(3,o.r||5),angle=atan2(o.vy,o.vx),u=q?.age||0;
  const P=q?.path;
  if(P?.length>1&&low){
   const a=P[max(0,P.length-3)];line(g,a.x,a.y,x,y,p.c+'66',r*.8)
  }
  if(P?.length>1&&!low){
   const k=g.globalAlpha;
   for(let j=1;j<=P.length;j++){
    const v=j/P.length,a=P[j-1],b=j===P.length?o:P[j];
    g.globalAlpha=k*(.11+v*.47);
    line(g,a.x,a.y,b.x,b.y,p.c,max(1,1.26*r*v))
   }
   g.globalAlpha=k
  }
  g.save();g.translate(x,y);g.rotate(angle);
  if(!low)flare(g,0,0,r*2.85,p.c,.74);
  if(p.k==='void'||p.k==='shade'||p.k==='sun'||o.home||o.sun){
   disc(g,0,0,r+1.8,p.d);ring(g,r+1,p.c,2.5);disc(g,0,0,r*.68,p.k==='void'?'#29073d':p.h);
   if(!low)for(let j=0;j<2;j++){
    const a=j*PI+u*4.6;ring(g,r*1.43,p.h,1.6,a,a+1.88)
   }
  }else if(o.blade||p.k==='steel'||p.k==='tide'){
   if(!low)sickle(g,1.65*r,-1.12,2.24,r*.89,p);
   else ring(g,r*1.3,p.c,3,-1.27,1.27);
   shard(g,0,0,PI,r*2.25,r*.72,p.h)
  }else if(p.k==='fire'||p.k==='cannon'){
   shard(g,0,0,PI,3.3*r,r,p.c);disc(g,0,0,r,p.c);disc(g,1,0,r*.65,hot);
   if(!low)for(let s of [-1,1])shard(g,-r*.57,s*r*.5,PI-s*.21,r*(1.75+.62*cos(u*21+s)),r*.33,p.h)
  }else{
   shard(g,0,0,PI,r*2.6,r+1.6,p.c);shard(g,0,0,0,r*1.45,r*.7,p.h);
   if(!low)shard(g,0,0,PI,r*2,r*.4,p.h)
  }
  if(!o.own&&!o.friendly)ring(g,r+1.3,'#ff7756',1.85,-1.68,1.68);
  g.restore()
 }
 function charge(g,x,y,r,k,p,t,low){
  if(!(k>0)||r<1)return;
  k=sat(k);g.save();g.translate(x,y);
  const v=r*(1-.69*k);
  if(!low){
   flare(g,0,0,r*(.42+.58*k),p.c,.18+.62*k);
   for(let i=0;i<11;i++){
    const f=1-((i*.381+k*1.17)%1),a=i*2.4+t*1.5,d=r*(.15+1.12*f);
    shard(g,d*cos(a),d*sin(a),a+PI,2+f*r*.27,1.1+1.5*(1-f),i%3?p.c:p.h)
   }
  }
  for(let j=0;j<2;j++)sickle(g,v,t*3+j*PI,1.74,4+v*.079,p);
  glint(g,0,0,r*(.06+.27*k*k),p);g.restore()
 }
 function demo(g,id,x,y,size,t,opt){
  if(!(opt.wind||opt.cast))return;
  const s=size/275,p=style(id+138),w=opt.wind,c=opt.cast;
  g.save();g.translate(x,y);g.scale(s*(opt.flip?-1:1),s);
  if(w)charge(g,48,9,76,w,p,t,false);
  if(c){
   const u=1-c;
   if(opt.action%3===1)impact(g,100,55,99,u,p,false);
   else if(opt.action%3===2){
    g.translate(46,25);g.globalAlpha=c;
    sickle(g,129,-2.1+1.3*u,2.85,29,p);
    sparks(g,0,0,202,u,p,17,.3,0,2.4)
   }else{
    const P=path({x:42,y:17},{x:226,y:-16},-39,2);
    beam(g,P,23,u,p,t,false,true,false)
   }
  }
  g.restore()
 }
 return {style,path,at,inside,beam,missile,field,charge,coil,glint,impact,sparks,sickle,ring,shard,jag,flare,disc,demo}
})();
