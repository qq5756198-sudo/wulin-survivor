// V104. The ground is the only plane which may lose focus. Never blur a
// character, hit boundary or text. Time comes exclusively from the simulation.
const Force104=(()=>{
 const I=Ink104,A=Tactics104,T=2*Math.PI;
 const {min,max,round,cos,sin,atan2,hypot,abs,PI}=Math;
 const sat=x=>min(1,max(0,x)),lowNow=()=>REDUCED||QUAL==='low'||Perf85.busy;
 const ember=I.style(1),sea=I.style(9),jade=I.style(7),steel=I.style(0),sun=I.style(35),dark=I.style(6),frost=I.style(16),bolt=I.style(10);
 const frames=new WeakMap(),last=new WeakMap();
 let buffer,small;
 function stateFor(b){
  let f=frames.get(b);
  if(!f){f={events:[],at:-4,power:0};frames.set(b,f)}
  return f
 }
 function add(b,x,y,r,p,a,cast=false,major=false){
  if(!isFinite(x+y+r+a))return;
  const f=stateFor(b),t=b.time;
  if(f.events.length>=18)f.events.shift();
  f.events.push({x,y,r,p,a,cast,major,t,life:major?.38:cast?.26:.192});
  if(major&&t-f.at>.32){f.at=t;f.power=min(1,r/80);f.p=p;f.x=x;f.y=y}
 }
 function hit(b,e,n,ours){
  if(!b||!e||!player||!n||b.won||b.dead)return;
  const t=b.time;
  if(t-(last.get(e)??-4)<.113)return;
  last.set(e,t);
  const big=ours||e.duel84||e.rival||e.type==='boss'||e.champ||e===b.elite;
  const crit=big&&n>=(e.maxHp||run?.maxHp||200)*.042;
  const a=ours?-PI/2:atan2(e.y-player.y,e.x-player.x);
  const r=ours?42:crit?72:big?46:24;
  const p=ours?steel:crit||n>65?sun:sea;
  add(b,e.x-(ours?0:cos(a)*(e.r||8)*.42),e.y-(ours?9:big?24:12),r,p,a,false,crit)
 }
 function cue(b,e,ult){
  if(!e||!b||b.won||b.dead||!player)return;
  const a=atan2(player.y-e.y,player.x-e.x);
  add(b,e.x+cos(a)*14,e.y-18+sin(a)*14,ult?82:49,I.style(A.id(e,b)),a,true,!!ult)
 }
 function pressure(b){
  const f=frames.get(b),dt=f?b.time-f.at:10;
  let k=f&&dt>=0&&dt<.56?f.power*(1-dt/.56)**2:0;
  const aim=b.a84?.aim||b.clash87?.cast;
  if(aim)k=max(k,.64*sat(1-(aim.end-b.time)/.76));
  if(b.a98)for(const o of b.a98.signals)if(b.time>=o.start)k=max(k,.8*sat(1-abs(o.end-b.time)/.56));
  if(b.lasers.length)k=max(k,.28);
  return k
 }
 function far(g,b){
  if(b.dead||b.won||b.scene78||!player||REDUCED)return;
  const low=lowNow(),k=pressure(b),focus=w2l(player.x,player.y);
  g.save();
  if(!low&&k>.015){
   const w=max(2,round(LW*.42)),h=max(2,round(LH*.42));
   if(!buffer){buffer=layerCanvas(w,h);small=buffer.getContext('2d')}
   if(buffer.width!==w||buffer.height!==h){buffer.width=w;buffer.height=h}
   if(small){
    small.imageSmoothingEnabled=true;small.drawImage(lo,0,0,w,h);
    g.globalAlpha=.54*k;g.imageSmoothingEnabled=true;g.drawImage(buffer,0,0,LW,LH);g.globalAlpha=1
   }
  }
  if(!low){
   const v=g.createRadialGradient(focus.x,focus.y,0,focus.x,focus.y,max(LW,LH)*.69);
   v.addColorStop(0,'#04051500');v.addColorStop(.23,'#05051b08');v.addColorStop(1,'#08091d');
   g.globalAlpha=.22+.51*k;g.fillStyle=v;g.fillRect(0,0,LW,LH)
  }else if(k>.12){
   g.globalAlpha=.15*k;g.fillStyle='#060720';g.fillRect(0,0,LW,LH)
  }
  g.restore()
 }
 function world(g){
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.translate(LW/2-CX,LH/2-CY);g.scale(1/WU,1/WU);g.lineJoin='round'
 }
 function visible(x,y,r){return abs(x/WU-CX)<LW*.5+r/WU&&abs(y/WU-CY)<LH*.5+r/WU}
 const dst=(a,rad,len)=>({x:a.x+cos(rad)*len,y:a.y+sin(rad)*len});
 const axis=(a,rad,len)=>[dst(a,rad,-len),dst(a,rad,len)];
 function disk(g,h,u,p,t,low,on,inner=0){
  if(!visible(h.x,h.y,h.r*1.35))return;
  if(!on)I.field(g,h.x,h.y,h.r,u,p,t,low,inner);
  else if(!inner)I.impact(g,h.x,h.y,h.r,u,p,low,h.x*.04+1);
  else{
   g.save();g.globalAlpha*=1-sat(u);
   I.field(g,h.x,h.y,h.r,1,p,t,low,inner,false,'',true);g.restore()
  }
 }
 function meteor(g,h,k,p,low){
  if(low||k<.3)return;
  const L=(1-k)*435;
  const x=h.x+L*.38,y=h.y-L;
  I.flare(g,x,y,45,p.c,.84);
  for(let j=-1;j<=1;j++)I.shard(g,x+j*6,y,-1.21,96-29*abs(j),j?4:9,j?p.c:p.h);
  I.disc(g,x,y,12,p.h);I.disc(g,x,y,8,p.d)
 }
 function arena(g,b,t,p,low){
  const s=b.a84,z=b.a98;
  if(z){
   const judgment=(z.white||z.shadow)&&z.signals.find(o=>o.kind!=='circle'&&t>=o.start);
   if(judgment){
    const o=judgment,u=sat((t-o.start)/(o.end-o.start)),v=sat((t-o.end)/.24);
    const r=(z.white?91:74)*(1-.22*u+.6*v);
    g.save();g.translate(s.e.x,s.e.y-26);g.rotate(t*.57);
    g.globalAlpha*=(.32+.49*u)*(1-v);
    I.ring(g,r,p.c,1.9);I.ring(g,r+7,p.h,2.1,.18,4.1);
    for(let j=0;j<12;j++){
     const a=j*PI/6;
     I.shard(g,cos(a)*r,sin(a)*r,a,r*(j%3?.134:.37)*(1+v),j%3?3:6,p.h)
    }
    g.restore();
    if(o.fired)I.impact(g,s.e.x,s.e.y-26,121,v,p,low)
   }
   for(const o of z.signals){
    if(t<o.start)continue;
    const on=o.fired,u=sat(on?(t-o.end)/.24:(t-o.start)/(o.end-o.start));
    if(o.kind==='circle'){
     disk(g,{x:o.to.x,y:o.to.y,r:o.r},u,p,t,low,on);
     if(!on&&(z.white||z.key==='gun'))meteor(g,o.to,u,p,low||z.signals.length>6)
    }else{
     I.beam(g,o.track,o.r+6,u,p,t,low,on);
     if(!on&&o.kind==='dash')I.charge(g,o.from.x,o.from.y-28,64,u,p,t,low)
    }
   }
  }else if(s){
   const a=s.aim||s.beat&&t-s.beat<.28&&s.last;
   if(a){
    const on=!s.aim,u=sat(on?(t-s.beat)/.28:(t-a.at)/(a.end-a.at));
    for(const h of a.haz){
     if(h.r!=null){
      disk(g,h,u,p,t,low,on,h.inner);
      if(!on&&s.i===7)meteor(g,h,u,p,low)
     }else I.beam(g,h.track||[h,dst(h,h.a,h.len)],h.w,u,p,t,low,on)
    }
    if(!on&&a.safe)I.field(g,a.safe.x,a.safe.y,a.safe.r,u,jade,t,low,0,true);
    if(!on)I.charge(g,s.e.x,s.e.y-29,55,u,p,t,low)
   }
  }
  const c=b.clash87;
  if(!c)return;
  const v=c.cast||c.blast&&t-c.blast.t<.25&&c.blast;
  if(!v)return;
  const on=v===c.blast,q=v.z,u=on?(t-v.t)/.25:(t-v.start)/(v.end-v.start);
  if(q.r)disk(g,q,u,p,t,low,on,q.min);
  else for(let j=0;j<q.lines;j++)I.beam(g,axis(q,q.dir+j*PI/q.lines,q.len),q.width,u,p,t,low,on)
 }

 function hazards(g,b,t,p,low){
  for(const l of b.lasers){
   const on=l.t>=l.warn,progress=on?(l.t-l.warn)/l.fire:l.t/max(.001,l.warn);
   I.beam(g,l.track||[l,dst(l,l.ang,l.len)],l.w/2+8,progress,l.id104!=null?I.style(l.id104):p,t,low,on)
  }
  for(const h of b.hz||[]){
   if(h.t<0||!visible(h.x,h.y,h.r+156))continue;
   if(h.k==='pool'){
    g.save();g.globalAlpha*=sat(2*(h.life+h.grow-h.t));
    const ink=h.col==='#80ff50'?jade:h.col==='#50b0ff'?sea:h.col==='#c060ff'?dark:ember;
    I.field(g,h.x,h.y,h.r,h.grow?h.t/h.grow:1,ink,t,low||b.hz.length>24,0,false,'',h.t>=h.grow);g.restore()
   }else if(h.k==='wave'){
    g.save();g.translate(h.x,h.y);
    I.ring(g,h.r,'#ff56393f',36);
    I.ring(g,h.r+17,'#ff9066',2);
    I.ring(g,h.r-17,p.c,2);
    for(let j=0;j<4;j++)I.sickle(g,h.r+9,j*PI/2+t,1.31,min(h.r*.3,18),p);
    if(h.r<104)I.impact(g,0,0,106,h.r/104,p,low);
    g.restore()
   }else if(h.k==='bomb'||h.k==='storm'){
    const u=h.done?(h.t-h.land)/.3:h.t/h.land,f=h.k==='storm'?bolt:ember;
    disk(g,h,u,f,t,low,h.done);
    if(!h.done&&h.k==='bomb'){
     const x=h.sx+(h.x-h.sx)*u,y=h.sy+(h.y-h.sy)*u-sin(u*PI)*160;
     I.flare(g,x,y,30,ember.c);I.disc(g,x,y,11,ember.d);I.glint(g,x,y,11,ember)
    }else if(h.done&&h.k==='storm'&&u<.62)I.jag(g,{x:h.x-59,y:h.y-369},h,bolt,u,32)
   }
  }
  for(const z of b.tz||[]){
   if(z.t<0||!visible(z.x,z.y,z.r+95))continue;
   const friend=z.pdmg||z.ppoi,pal=friend?jade:z.kind==='bolt'?bolt:z.kind==='slime'?jade:z.own?I.style(A.id(z.own,b)):p;
   const u=z.land?(z.t-z.warn)/.25:z.t/max(.001,z.warn);
   g.save();g.translate(z.x,z.y);g.scale(1,.75);
   if(!z.land||z.life>0){
    if(z.land)g.globalAlpha*=sat((z.warn+z.life-z.t)*3);
    I.field(g,0,0,z.r,u,pal,t,low,0,!!friend,z.kind,!!z.land)
   }else I.impact(g,0,0,z.r,u,pal,low);
   g.restore();
   if(z.land&&u<.62&&z.kind==='bolt')I.jag(g,{x:z.x+32,y:z.y-340},z,pal,u,29);
   else if(!z.land&&z.kind==='orbit')meteor(g,z,u,pal,low)
  }
  for(const h of b.v55||[]){
   if(h.t<0)continue;
   const e=h.e;
   if(h.k==='met'||h.k==='mark'||h.k==='blink'){
    if(h.x==null)continue;
    const d=h.land||h.fuse||h.warn;
    const u=h.done?(h.t-d)/.27:h.t/d;
    disk(g,h,u,p,t,low,h.done);
    if(!h.done&&h.k==='met')meteor(g,h,u,ember,low)
   }else if(h.k==='laser'&&e){
    const a=h.a??h.a0,on=h.t>h.warn;
    I.beam(g,[e,dst(e,a,950)],h.w+4,on?.13+.17*sin(h.t*6)**2:h.t/h.warn,p,t,low,on)
   }else if(h.k==='vortex'&&e)I.field(g,e.x,e.y,(e.r||30)+90,1,dark,t,low,0,false,'vortex',true);
   else if(h.k==='spiral'&&e)I.charge(g,e.x,e.y-14,54,.48,p,t,low);
   else if(h.k==='safe'&&!h.done){
    g.fillStyle='#ff462b32';g.fillRect(player.x-2500,player.y-1800,5000,3600);
    for(const z of h.zs)I.field(g,z.x,z.y,h.r,h.t/h.warn,jade,t,low,0,true)
   }else if(h.k==='cross'&&h.x!=null){
    for(const a of [h.a,h.a+1.5708])I.beam(g,axis(h,a,1550),h.wd*.5+4,h.done?(h.t-h.warn)/.2:h.t/h.warn,p,t,low,h.done)
   }else if(h.k==='cagew'){
    // Windows in this ring predict the stationary gaps in the incoming salvo.
    g.save();g.translate(player.x,player.y);g.scale(1,.8);
    for(let i=0;i<h.n;i++)if(abs(i-h.gap)>h.gw){
     const a=i*6.28/h.n;
     I.shard(g,h.R*cos(a),h.R*sin(a),a+PI,14,5,'#ff9965')
    }g.restore()
   }
  }
 }
 function windup(g,e,b,t,low){
  if(e.dead)return;
  const wind=e.act==='wind',aim=e.type==='mantis'&&e.act==='aim',w=e.warp;
  if(e.type==='burster'&&e.prime>0){
   I.field(g,e.x,e.y,82,1-e.prime/.55,ember,t,low);return
  }
  if(!aim&&!wind&&!w&&!e.chan)return;
  const p=I.style(A.id(e,b)),r=e.r||24;
  if(w?.track){
   I.beam(g,w.track,r+16,w.t<w.wind?w.t/w.wind:(w.t-w.wind)/.18,p,t,low,w.t>=w.wind);return
  }
  if(e.chan){
   I.charge(g,e.x,e.y-22,78,e.chan.t/(e.chan.dur||1),p,t,low);return
  }
  const v=aim?.7:e.claw?.45:CH_WIND[e.ab]||.55,u=sat(1-e.actT/v);
  const a=atan2(aim?e.dashDy:e.ay,aim?e.dashDx:e.ax);
  if(isFinite(a)&&(aim||e.ab==='charge'||e.ab==='triple'||e.claw)){
   I.beam(g,[e,dst(e,a,aim?273.6:e.ab==='charge'?320:198)],r+9,u,p,t,low)
  }else if(e.ab==='slam')I.field(g,e.x,e.y+10,95,u,p,t,low);
  I.charge(g,e.x,e.y-r*.48,min(90,1.55*r+9),u,p,t,low)
 }
 function under(g,b){
  if(b.won||b.dead)return;
  g.save();
  try{
   world(g);
   const t=b.time,p=I.style(A.id(A.hero(b),b)),low=lowNow()||b.ebul.length>86;
   hazards(g,b,t,p,low);
   for(const e of b.enemies)windup(g,e,b,t,low);
   arena(g,b,t,p,low)
  }finally{g.restore()}
 }

 // The head is tied to the moving palm hitbox. Paired horns, whiskers, the
 // tapering spine and fin rays are secondary motion, never extra hitboxes.
 function dragon(g,o,p,low){
  const a=atan2(o.vy,o.vx),r=min(32,max(12,o.r||17)),v=min(1,o.t*6);
  g.save();g.translate(o.x,o.y);g.rotate(a);g.scale(r/24,r/24);
  g.lineCap=g.lineJoin='round';
  // Long taper, scaled vertebrae and a moving dorsal flame. Keep the
  // silhouette intact when the dynamic detail budget is low.
  const spine=(u)=>-6-22*sin(u*6.2+o.t*12)*sin(PI*u),L=24+v*142;
  I.flare(g,-6,0,51,p.c,.92);
  for(const side of [-1,1]){
   g.beginPath();g.moveTo(5,-5);
   for(let j=0;j<=18;j++){
    const u=j/18,d=14*(1-u);
    g.lineTo(-12-L*u,spine(u)+side*d)
   }
   for(let j=18;j>=0;j--){
    const u=j/18;
    g.lineTo(-12-L*u,spine(u)+side*.17*(1-u))
   }
   g.closePath();g.fillStyle=side===1?'#ce4a13':'#ffb91b';g.fill();
   g.strokeStyle=side===1?'#ffbf47':'#fff5a3';g.lineWidth=1.65;g.stroke()
  }
  for(let i=0;i<10;i++){
   const f=i*.085,w=1-f,x=-10-L*f,y=spine(f);
   g.beginPath();g.moveTo(x,y-7*w);g.quadraticCurveTo(x-8*w,y-22*w,x-26*w,y-23*w);
   g.quadraticCurveTo(x-16*w,y-18*w,x-18*w,y-4*w);g.fillStyle=i%2?'#fff4a1':'#f97c0e';g.fill();
   if(!low){g.beginPath();g.arc(x,y-3,9*w,-1,1.32);g.strokeStyle='#fff6b8';g.lineWidth=1.45;g.stroke()}
  }
  // Draw a side profile with a forked antler and an articulated lower jaw.
  g.lineWidth=2;g.strokeStyle='#fff4ad';g.fillStyle='#ba4616';
  g.beginPath();g.moveTo(16,-5);g.lineTo(27,11);g.lineTo(26,18);g.lineTo(6,15);
  g.quadraticCurveTo(-5,24,-23,20);g.lineTo(-10,7);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(-6,-9);g.quadraticCurveTo(-38,-23,-47,-45);
  g.lineTo(-29,-32);g.lineTo(-33,-46);g.lineTo(-19,-26);g.lineTo(-12,-25);g.lineTo(-15,-38);g.lineTo(3,-12);
  g.fillStyle='#ffd246';g.fill();g.stroke();
  g.beginPath();g.moveTo(-37,-15);g.lineTo(-13,-13);g.lineTo(-23,-23);
  g.quadraticCurveTo(-6,-24,13,-13);g.quadraticCurveTo(20,-2,27,-9);g.lineTo(32,-12);
  g.quadraticCurveTo(39,-2,31,3);g.lineTo(12,3);g.lineTo(1,9);g.lineTo(-27,9);g.lineTo(-11,1);
  g.lineTo(-33,-1);g.lineTo(-15,-6);g.closePath();g.fillStyle='#f49914';g.fill();g.stroke();
  g.fillStyle='#fffee6';g.beginPath();g.moveTo(17,2);g.lineTo(24,2);g.lineTo(25,11);g.closePath();g.fill();
  g.fillStyle='#491616';g.beginPath();g.moveTo(-9,-16);g.lineTo(13,-9);g.lineTo(5,-4);g.closePath();g.fill();
  I.disc(g,5,-9,2.8,'#ffffec');I.disc(g,30,-5,1.8,'#7d2e11');
  g.beginPath();g.moveTo(28,1);
  g.bezierCurveTo(15,38,-6,33,-30,23);
  g.quadraticCurveTo(-50,8,-74,26+9*sin(o.t*14));g.lineWidth=1.7;g.stroke();
  if(!low)I.glint(g,34,6,10,p);
  g.restore()
 }
 function palm(g,o,k,low){
  const r=o.R;
  if(o.t>=0)I.impact(g,o.x,o.y,r,k,sun,low);
  if(o.t>.145)return;
  const h=sat(-o.t/(o.delay||.35)),u=h*h;
  g.save();g.translate(o.x,o.y-r*1.75*u);
  g.rotate(-.32);g.scale(r/90,r/90);
  g.globalAlpha*=sat(1-o.t/.15)*(.7-.48*h);
  if(!low)I.flare(g,0,0,143,sun.c);
  g.fillStyle='#ffbf3877';g.strokeStyle=sun.h;g.lineWidth=3;
  g.beginPath();g.moveTo(-26,53);g.quadraticCurveTo(-39,19,-59,5);
  g.bezierCurveTo(-90,-23,-69,-40,-40,-14);g.lineTo(-40,-58);
  for(let i=0;i<4;i++){
   const x=-40+19*i,L=[65,81,74,50][i];
   g.lineTo(x,-L);g.bezierCurveTo(x,-L-15,x+15,-L-16,x+15,-L);g.lineTo(x+15,-21)
  }
  g.quadraticCurveTo(37,23,21,54);g.closePath();g.fill();g.stroke();
  I.ring(g,20,sun.h,3);I.glint(g,0,0,19,sun);g.restore()
 }
 function heroes(g,b,t,low){
  const many=low||b.atks.length>18,alpha=fxK();
  if(b.orbs?.length){
   g.save();g.globalAlpha=alpha*.83;g.translate(player.x,player.y-6);g.scale(1,.85);
   for(const o of b.orbs)I.sickle(g,72*S.area,o.a-.76,.74,7,frost);
   g.restore()
  }
  let budget=many?11:26;
  for(const o of b.atks){
   if(!(o.t>=0||o.t<0))continue;
   const x=o.x,y=o.y,v=o.t,k=sat(v/(o.life||.46)),R=o.R||28;
   if(o.kind!=='beam'&&o.kind!=='line'&&o.kind!=='slash'&&x!=null&&y!=null&&!visible(x,y,R+145))continue;
   if(--budget<0)break;
   g.save();g.globalAlpha=alpha;
   switch(o.kind){
    case 'slash':{
     if(v<o.life*.44)break;
     const a=o.ang-o.arc/2,f=sat((v/o.life-.44)/.91),span=o.arc*sat(f*2.37),p=o.wr?ember:frost;
     g.translate(player.x,player.y-6);g.globalAlpha*=1-f*f;
     I.sickle(g,R,a,span,R*.20,p);
     if(!many){
      I.sickle(g,R*.76,a+.11,span*.81,R*.065,p);
      I.sparks(g,0,0,R*1.25,f,p,11,.3,o.ang,o.arc);
      I.glint(g,cos(a+span)*R,sin(a+span)*R,17,p)
     }break
    }
    case 'palm':g.globalAlpha=min(1,alpha*1.17);dragon(g,o,sun,many);break;
    case 'bigpalm':palm(g,o,sat(v/.5),many);break;
    case 'bolt':case 'qi':{
     const q=o.kind==='qi',d=q?.05:.043,a=atan2(o.vy,o.vx),r=o.r||7;
     const p=q?frost:jade;
     g.globalAlpha*=min(1,3*(1-k));
     if(!many){
      const Q=I.path({x:x-o.vx*d*2.5,y:y-o.vy*d*2.5},o,q?7:3,2);
      I.beam(g,Q,r*.7,.42,p,t,true,true,false)
     }
     g.translate(x,y);g.rotate(a);I.shard(g,0,0,PI,4*r,r,p.c);
     I.shard(g,0,0,0,2*r,r*.58,p.h);
     if(q)I.sickle(g,3*r,-1,2,r*.74,p);
     break
    }
    case 'ring':
     if(v>=0)I.impact(g,x,y,R,sat(v/.45),sun,many);
     else I.charge(g,x,y,60,1+v/(o.delay||.3),sun,t,many);
     break;
    case 'vortex':case 'taiji':{
     const darken=o.kind==='vortex',p=darken?dark:sea;
     const r=R*min(1,.31+v*3);
     g.globalAlpha*=.64*min(1,(1-k)*5,v*7);g.translate(x,y);
     g.rotate(t*(darken?-2.1:1.6));
     if(darken){
      I.coil(g,r,t,p,many,true);I.disc(g,0,0,r*.19,'#110d30');I.ring(g,r*.19,p.h,3)
     }else{
      for(let j=0;j<2;j++){
       g.rotate(PI);g.beginPath();g.arc(0,0,r*.66,0,PI);g.arc(-r*.33,0,r*.33,PI,0);g.arc(r*.33,0,r*.33,PI,0,true);
       g.fillStyle=j?'#dcfcff88':'#070d26b0';g.fill();
       I.disc(g,-r*.33,0,r*.07,j?'#070d26':'#ecffff')
      }
     }
     for(let j=0;j<2;j++)I.sickle(g,r,j*PI,2.64,.12*r,p);
     break
    }
    case 'image':
     if(o.boom)I.impact(g,x,y,R,sat((v-.45)/.15),sea,many);
     else if(v>.2)I.charge(g,x,y,45,(v-.2)/.25,sea,t,many);
     break;
    case 'line':
     if(o.e){
      const P=I.path({x:player.x,y:player.y-12},o.e,-24,1);
      I.beam(g,P,6,k,sea,t,many,true,false)
     }break;
    case 'beam':{
     const z={x:o.x2,y:o.y2},a={x:o.x0,y:o.y0};
     I.beam(g,[a,z],o.w||9,k,bolt,t,many,true,false);
     if(!many){
      for(const s of [-1,1]){
       const P=I.path(a,z,s*(o.w||9)*.85,4);
       I.beam(g,P,3,k,jade,t,true,true,false)
      }
     }break
    }
   }
   g.restore()
  }
 }
 function shards(g,b,t,low){
  const f=frames.get(b);
  if(!f)return;
  for(const o of f.events){
   const v=(t-o.t)/o.life;
   if(v<0||v>=1||!visible(o.x,o.y,o.r*1.7))continue;
   const {x,y,r,p,a}=o;
   g.save();g.globalAlpha=(1-v*v)*(o.cast?.79:fxK());
   if(o.cast||o.major){
    g.translate(x,y);I.sickle(g,r*(.42+.63*v),a-1.02+.44*v,1.8,r*.23*(1-v),p);
    if(!low)I.sparks(g,0,0,r*1.48,v,p,12,.23,a,2.44)
   }else{
    if(v<.48)I.shard(g,x,y,a-.55,r*1.2*(1-v),4.8*(1-v),p.h);
    I.sparks(g,x,y,r,v,p,low?3:7,.061,a,2.64)
   }
   if(v<.53&&!low)I.glint(g,o.cast||o.major?0:x,o.cast||o.major?0:y,r*(1-v)*.44,p);
   g.restore()
  }
  if(low)return;
  const v=(t-f.at)/.56;
  if(!(v>0&&v<1&&f.power))return;
  // Large soft, out-of-focus chips cross the peripheral field only.
  g.save();g.globalAlpha=.32*f.power*sin(PI*v);
  for(let j=0;j<6;j++){
   const a=j*2.4+f.x*.019,d=(.24+v*v*.84)*max(LW,LH)*WU;
   const x=f.x+cos(a)*d-(CX*WU-f.x)*.24,y=f.y+sin(a)*d*.62-(CY*WU-f.y)*.24;
   if(!visible(x,y,68)||hypot(x-player.x,y-player.y)<118)continue;
   g.save();g.translate(x,y);g.rotate(a);g.scale(1.6+v,.51);
   I.flare(g,0,0,21+43*v,f.p.c);g.restore()
  }
  g.restore()
 }
 function front(g,b){
  if(b.dead||b.won)return;
  g.save();
  try{
   g.setTransform(DPR*PX,0,0,DPR*PX,0,0);
   world(g);const t=b.time,low=lowNow();
   heroes(g,b,t,low);shards(g,b,t,low);
   // Red-rimmed enemy projectiles stay on top of friendly VFX, even on low.
   let detailed=low?0:b.ebul.length>96?8:42;
   for(const o of b.ebul){
    if(!visible(o.x,o.y,65))continue;
    const q=A.shots.get(o),p=o.own?jade:I.style(q?.id??o.id104??A.id(o.owner||A.hero(b),b));
    I.missile(g,o,q,p,detailed--<=0)
   }
  }finally{g.restore()}
 }
 return {under,front,far,hit,cue}
})();
