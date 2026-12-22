// Fight controllers use the original physics, damage, gear, touch, co-op and talent pipelines.
Object.assign(Chapter98,(()=>{
 const {cos,sin,min,max,hypot,ceil,round,abs}=Math;
 const tau=Math.PI*2,gold='#ffdc76',cyan='#76ffeb';
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const point=(a,r=1,c={x:0,y:0})=>({x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r});
 const toward=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 function init(b){
  const key=Chapter98.current(),[art,name,story,tip,i,base,power]=Chapter98.tasks[key];
  const white=key==='white',shadow=key==='shadow';
  const z=b.a98={key,white,shadow,phase:1,seq:0,next:1.3,adds:1.4,objs:[],signals:[],stolen:0,count:0,braced:0,rewind:0,trail:[],since:0,shots:2,lock:0};
  const c={...Act84.cfg[i],n:name,scene:name,tip,hi:white?gold:shadow?'#cfa8ff':Act84.cfg[i].hi,lo:white?'#53233f':Act84.cfg[i].lo,tal:[]};
  const s=b.a84={i,c,gift:-1,team:[],flash:[],aim:null,echo:[],beat:0,rest:0,combo:0,waves:0,next:1e8,turn:0,books:0,locks:0,cores:0};
  b.hz=[];b.rvChecked=1;b.no7pace=true;b._cs=1;b.champDone=1;
  const hp=round(base*(1+.075*xm())*(b.twin?1.46:1)),D=round(power*(1+.037*xm()));
  const src={k:'a84_'+i,n:name,id:'hero84_'+i,col:c.hi,r:white?45:shadow?29:35,spd:103,sc:1.5,ab:['slam']};
  const e=s.e=mkChampLike(src,hp,min(215,VW*.28),-22,{duel84:1,_b16:1,_h15:1,_xm:1,mass:999,dmg:D,adm:D,noChest:true,title:name,name,_pw:1,_paced:1,xp:0,actT:3});
  b.enemies.push(e);
  if(b.kind==='boss')b.boss=e;else b.elite=e;
  tApply(e,[]);if(b.twin)e.tw90=1.46;
  // Every damage path (including execute and max-HP effects) must respect each stage.
  let life=hp;
  if(white||shadow)z.lock=ceil(hp*.68);
  if(key==='hold')z.lock=hp;
  if(['cages','court','archive','gun'].includes(key))z.lock=ceil(hp*.35);
  Object.defineProperty(e,'hp',{enumerable:true,configurable:true,get(){return life},set(v){
   if(!Number.isFinite(v))return;
   if(e.dead){life=0;return}
   let out=v;
   if(white&&v<life){
    const blocked=z.sky&&z.stolen<7;
    const resist=z.phase===3?.77:blocked?.54:1;
    out=life-min((life-v)*resist,e.maxHp*.034)
   }
   life=clamp(out,z.lock,e.maxHp)
  }});
  if(key==='gun'){
   for(let n=0;n<4;n++){
    const x=n%2?238:-238,y=n<2?-138:138;
    const gun=spawnEnemy('shell',x,y);
    Object.assign(gun,{tr:null,sk:'m3_jing',sc:1.48,spd:0,mass:99999,dmg:19,xp:0,hp:2450,maxHp:2450,anchor98:{x,y}});
    z.objs.push(gun)
   }
  }
  if(['cages','court','archive'].includes(key))for(let n=0;n<3;n++){
   const a=-Math.PI/2+n*tau/3;
   z.objs.push({x:cos(a)*246,y:sin(a)*163,r:key==='archive'?55:65})
  }
  if(key==='convoy'||key==='guards')Act84.addAlly(s,'帝无咎',null,-112,32);
  if(key==='guards')Act84.addAlly(s,'岳无疆',null,-88,-52);
  if(key==='hold'){e.x=0;e.y=-190}
  if(white||shadow){
   z.suns=Array.from({length:7},(_,n)=>{const a=-Math.PI/2+n*tau/7;return {x:cos(a)*242,y:sin(a)*155,r:66,n}});
   z.echoes=Object.keys(run.skills).filter(k=>run.skills[k]>=3);
   run.tch=max(100,run.tch||0)
  }
  computeStats();sfx('dash')
 }
 function protect(b,e){
  return e===b.a84.e&&!e.dead&&b.a98.lock>0
 }
 function move(e,dt,d,ux,uy){
  const b=battle,z=b.a98,t=b.time,s=b.a84;
  e.kbx=e.kby=0;
  if(z.frozen||z.key==='hold'||t<s.rest||e.stun>0||e.stunT>0){
   e.vx=e.vy=0;if(e.stun>0)e.stun-=dt;return
  }
  const close=z.phase===3||z.key==='guards'||z.shadow;
  const v=clamp((d-(close?68:167))*1.75,-90,close?334:227),sway=sin(t*1.82)*82;
  e.vx=ux*v-uy*sway;e.vy=uy*v+ux*sway
 }
 function stage(b){
  const z=b.a98,s=b.a84,e=s.e;
  if((!z.white&&!z.shadow)||z.phase>=3||e.hp>z.lock+.01||z.sky||z.frozen)return false;
  z.phase++;z.seq=0;z.trail=[];b.lasers=[];b.ebul=[];z.signals=[];z.dash=null;
  z.lock=z.phase===2?ceil(e.maxHp*.34):0;
  z.frozen=true;b.paused=true;player.inv=1.25;
  const go=()=>{
   if(battle!==b||b.dead||b.won)return;
   clearUI();state='battle';b.paused=false;z.frozen=false;
   z.since=b.time;z.next=b.time+1.15;z.rewind=b.time+8.5;
   s.rest=b.time+.6;
   player.inv=1.5;player.needRelease=true;
   z.sky=z.white&&z.phase===2;
   if(z.white){
    s.c.hi=z.phase===3?'#dda7ff':'#a9e7ff';s.c.lo=z.phase===3?'#15122d':'#172a55';
    e.x=0;e.y=-100;e.stun=0;
   }
   puff(e.x,e.y,22,s.c.hi,250,4,.6);sfx('lv')
  };
  TOUCH.reset?.();
  if(z.white)Chapter98.talk(z.phase===2?'rewind':'night',go,true);
  else {e.x=clamp(-player.x,-265,265);e.y=clamp(-player.y,-164,164);go()}
  return true
 }
 function steal(b){
  const z=b.a98,s=b.a84,o=z.near;
  if(!z.sky||b.paused||b.dead||b.won||!o||o.got||dist(o,player)>o.r+12)return;
  o.got=true;z.stolen++;z.near=null;
  s.flash.push({a:o,z:player,col:gold,t:b.time,w:4});
  puff(o.x,o.y,25,cyan,200,4,.52);sfx('palm');player.inv=max(.68,player.inv);
  s.e.hp-=s.e.maxHp*.055;
  if(z.stolen===7){z.sky=false;s.rest=b.time+1.4;z.signals=[];b.ebul=[];z.next=b.time+1.55}
 }
 function objectives(b,dt){
  const z=b.a98,s=b.a84,e=s.e,t=b.time,p=player;
  if(z.key==='hold'){
   if(dist(p,{x:0,y:0})<160)z.braced+=dt;
   z.lock=ceil(e.maxHp*max(0,1-z.braced/12));e.hp=z.lock;
   if(!z.lock){killEnemy(e);return}
  }
  if(z.sky){
   const left=z.suns.filter(o=>!o.got);
   z.near=left.find(o=>dist(o,p)<=o.r);
   s.goal=left.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0];
   if(t>z.rewind){
    z.rewind=t+8.5;
    const inc=e.maxHp*.045*left.length/7;
    e.hp=max(e.hp,min(e.maxHp*.68,e.hp+inc));
    for(const o of left)s.flash.push({a:o,z:{x:e.x,y:e.y},t,col:cyan,w:3});
    sfx('lv')
   }
  }else s.goal=null;
  if(!z.objs.length)return;
  const gun=z.key==='gun',page=z.key==='archive';
  if(p.dashT>0)z.dashEnd=t+.095;
  for(const o of z.objs){
   if(o.dead||o.got)continue;
   if(gun){o.x=o.anchor98.x;o.y=o.anchor98.y;o.vx=o.vy=0;continue}
   if(dist(o,p)>o.r||(!page&&!(z.dashEnd>t)))continue;
   o.got=true;sfx('lv');puff(o.x,o.y,27,gold,208,3,.64);
   if(z.key==='cages')Act84.addAlly(s,'获救者',null,o.x,o.y);
   s.flash.push({a:o,z:{x:e.x,y:e.y},col:gold,t,w:3.5});
   e.hp-=e.maxHp*.073
  }
  const left=z.objs.filter(o=>!o.dead&&!o.got).sort((a,b)=>dist(a,p)-dist(b,p));
  z.count=z.objs.length-left.length;
  if(!left.length){z.lock=0;s.goal=null}
  else {
   const o=left[0];s.goal={x:o.x,y:o.y,r:gun?48:o.r,kind:page?'page':'lock'};
   if(gun&&t>z.shots){z.shots=t+2.4;for(const m of left)fan(b,m,toward(m,p),1,.14,170,22)}
  }
 }
 function fan(b,o,a,n,spread,v,d){
  for(let i=0;i<n;i++){
   const r=a+(i-(n-1)/2)*spread;
   b.ebul.push({x:o.x,y:o.y-7,vx:cos(r)*v,vy:sin(r)*v,life:4.25,r:6,dmg:round(d),col:'#ff9f63',owner:b.a84.e})
  }
 }
 function warn(b,from,to,r,d,delay,kind='circle',wait=0){
  const start=b.time+wait;
  b.a98.signals.push({from:{x:from.x,y:from.y},to:{x:to.x,y:to.y},r,d:round(d),start,end:start+delay,kind})
 }
 function line(b,a,w,d,sec,dash=false){
  const e=b.a84.e,p=player;
  let from=e,to=point(a,dash?min(dist(e,p)+115,585):930,e);
  if(!dash){from=point(a+Math.PI,855,e)}
  warn(b,from,to,w,d,sec,dash?'dash':'line');
  if(dash)b.a84.rest=b.time+sec+.16
 }
 function casts(b){
  const z=b.a98,s=b.a84,e=s.e,p=player,t=b.time,D=e.dmg;
  const n=z.seq++,a=toward(e,p),w=z.white,f=z.phase;
  s.beat=t;
  if(w&&f===3){
   if(n%4<2){
    line(b,a,36,D*1.18,n%4===0?.61:.49,true);
    z.next=t+(n%4===0?.88:1.48)
   }else if(n%4===2){
    warn(b,e,p,122,D*1.25,.91);
    for(let j=0;j<6;j++){
     const o=point(j*tau/6+.4,226,p);warn(b,e,o,68,D,.94,'circle',.24)
    }
    z.next=t+1.65
   }else{
    fan(b,e,a,9,.207,276,D*.67);z.next=t+1.32
   }
  }else if(w){
   const slow=f===2;
   if(n%4===0){
    const spokes=slow?2:3;
    for(let j=0;j<spokes;j++)line(b,a+j*Math.PI/spokes,slow?19:23,D,1.1);
   }else if(n%4===1){
    const pool=z.suns.filter(o=>!o.got);
    if(!pool.length)pool.push(e);
    for(const o of pool)fan(b,o,toward(o,p),1,.14,slow?152:186,D*.58)
   }else if(n%4===2){
    for(let j=-2;j<=2;j++){const o=point(a+Math.PI/2,j*104,p);warn(b,e,o,72,D,.92,'circle',Math.abs(j)*.11)}
   }else{
    fan(b,e,a,slow?6:9,.25,203,D*.67);
    if(!slow)warn(b,e,e,110,D,.78)
   }
   z.next=t+(slow?2.35:1.77)
  }else if(z.shadow){
   const copy=z.echoes[n%max(z.echoes.length,1)];
   if(n%3===0){
    const o=z.trail[0]||p;warn(b,e,o,116,D,.79);
    if(f>1)warn(b,e,p,86,D,.77,'circle',.24)
   }else if(['liumai','dugu','xianglong'].includes(copy)){
    const count=copy==='dugu'?9:copy==='xianglong'?5:7;
    fan(b,e,a,count,.2,237,D*.8);
    if(f===3)line(b,a,30,D,.59,true)
   }else if(copy==='taiji'||copy==='jiuyang')warn(b,e,e,196,D,1);
   else line(b,a,32,D,.65,true);
   z.next=t+2.05-f*.23
  }else{
   switch(z.key){
    case 'gun': line(b,a,34,D,1.05);break;
    case 'court': case 'cages':
     if(n%2){line(b,a,32,D,.86,true);break}
     warn(b,e,p,99,D,.96);
     for(let j=0;j<5;j++)warn(b,e,point(a+j*tau/5,185,p),57,D,.94,'circle',.25);
     break;
    case 'archive':
     for(let j=-1;j<=1;j++)line(b,a+j*.63,19,D,1.12);
     break;
    case 'hold':
     warn(b,e,p,76,D,.9);if(n%2)line(b,a+.62,25,D,1.13);break;
    case 'convoy':
     line(b,a,32,D,.88);line(b,a+Math.PI*.5,32,D,.88);
     fan(b,e,a,5,.32,176,D*.6);break;
    case 'guards':
     if(n%3!==2)line(b,a,33,D,.66,true);
     else{fan(b,e,a,11,.246,245,D*.7);warn(b,e,p,100,D,.87)}
   }
   z.next=t+(z.key==='guards'?(n%3?1.76:1.05):z.key==='hold'?1.39:2.09)
  }
 }
 function strike(b,o){
  const z=b.a98,e=b.a84.e,p=player;
  const a=o.from,c=o.to,dx=c.x-a.x,dy=c.y-a.y;
  const m=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
  const hit=o.kind==='circle'?dist(c,p)<o.r:Math.hypot(p.x-a.x-m*dx,p.y-a.y-m*dy)<o.r+6;
  if(o.kind==='dash'){
   z.dash={x:e.x,y:e.y,at:b.time};
   e.x=clamp(c.x,-340,340);e.y=clamp(c.y,-209,209);
   puff(e.x,e.y,12,gold,182,3,.39)
  }
  if(hit)hurt(o.d,'area',e,e.name,'留意落点，冲刺穿过红光。')
 }
 function tick(b,dt){
  if(b.won||b.dead||b.paused)return;
  const z=b.a98,s=b.a84,e=s.e,p=player,t=b.time;
  p.x=clamp(p.x,-365,365);p.y=clamp(p.y,-220,220);
  e.x=clamp(e.x,-331,331);e.y=clamp(e.y,-202,202);
  s.flash=s.flash.filter(o=>t-o.t<.34);
  if(stage(b))return;
  objectives(b,dt);
  if(b.won||b.dead)return;
  if(z.shadow){z.trail.push({x:p.x,y:p.y,t});while(z.trail.length&&z.trail[0].t<t-.84)z.trail.shift()}
  if(R('arena84_4')&&t>=(s.volley||8)){
   s.volley=t+8;s.flash.push({a:{x:e.x-VW*.5,y:e.y-VH*.3},z:{x:e.x,y:e.y},t,col:cyan,w:4});
   rawDmg(e,e.maxHp*.04,cyan);puff(e.x,e.y,18,cyan,225,4,.5);
   if(b.won||b.dead)return
  }
  if(s.team.length)Act84.aid(b,dt);
  if(b.won||b.dead)return;
  if(!z.white&&!z.shadow&&t>z.adds){
   z.adds=t+(z.key==='hold'?1.9:2.75);
   if(b.enemies.length<11)for(let j=0;j<(z.key==='guards'?3:2);j++)Act84.mob(b)
  }
  if(t>z.next&&t>=s.rest)casts(b);
  for(const o of z.signals)if(!o.fired&&t>=o.end){
   o.fired=true;strike(b,o);if(b.dead||b.won)return
  }
  z.signals=z.signals.filter(o=>t<o.end+.24)
 }
 function ground(b){
  const z=b.a98,t=b.time,g=LC,center=w2l(0,0);
  if(b.won)return;
  g.save();g.translate(center.x,center.y);g.scale(1/WU,1/WU);
  const ring=(o,r,col,fill,width=3,k=1)=>{
   g.beginPath();g.arc(o.x,o.y,r,-Math.PI/2,-Math.PI/2+tau*k);
   if(fill){g.fillStyle=fill;g.fill()}
   if(col){g.strokeStyle=col;g.lineWidth=width;g.stroke()}
  };
  const bar=(a,c,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.stroke()};
  g.strokeStyle=b.a84.c.hi+'70';g.lineWidth=3;g.strokeRect(-371,-226,742,452);
  if(z.key==='hold'){
   ring({x:0,y:0},160,cyan,'#65fcdc19');ring({x:0,y:0},154,gold,null,8,z.braced/12)
  }
  for(const o of z.objs)if(!o.got&&!o.dead){
   const r=o.anchor98?42:47;
   ring(o,r,gold,'#ffac3925',3);
   if(o.anchor98){ring(o,r+6,cyan,null,5,clamp(o.hp/o.maxHp,0,1));continue}
   g.save();g.translate(o.x,o.y);g.fillStyle=gold;g.strokeStyle=gold;g.lineWidth=5;
   if(z.key==='archive'){g.rotate(-.32);g.fillRect(-12,-17,24,34);g.fillStyle='#6e3729';for(let i=-1;i<2;i++)g.fillRect(-8,i*8-1,16,2)}
   else{g.beginPath();g.arc(0,-6,11,Math.PI,tau);g.stroke();g.fillRect(-16,-7,32,23);g.fillStyle='#472037';g.fillRect(-2,-1,4,11)}
   g.restore()
  }
  if(z.white&&z.phase<3){
   for(const o of z.suns){
    if(o.got){ring(o,13,'#82c3e281','#060c24');continue}
    const lit=z.near===o;
    const k=1.5*sin(4*t+o.n);
    if(z.sky)ring(o,lit?64:51+k,lit?cyan:'#ffcd6277',lit?'#7bffcf36':'#ffda7214',lit?5:2);
    g.save();g.translate(o.x,o.y);g.rotate(t*.45+o.n);
    for(let n=0;n<12;n++){g.rotate(tau/12);bar({x:0,y:21},{x:0,y:31+k+(n%3===0?9:0)},3,gold)}
    g.restore();ring(o,18,lit?cyan:'#ff9950','#fff4b8',5);
    ring(o,28+k,null,'#ffd05738');
   }
  }
  for(const o of z.signals){
   if(t<o.start)continue;
   const k=clamp((t-o.start)/(o.end-o.start),0,1),a=o.from,c=o.to;
   const fill=o.fired?'#ffdfacbb':'#ff383b48',edge=o.fired?'#fff4ba':'#ff6945';
   if(o.kind==='circle'){
    ring(c,o.r,edge,fill,4);ring(c,o.r*k,'#ffe38b',null,3)
   }else{
    g.lineCap='round';bar(a,c,o.r*2,fill);bar(a,c,3,edge);bar(a,{x:a.x+(c.x-a.x)*k,y:a.y+(c.y-a.y)*k},4,'#fff2ae');
    if(o.kind==='dash')ring(c,16,edge,fill)
   }
  }
  if(z.dash&&t-z.dash.at<.18){
   g.globalAlpha=1-(t-z.dash.at)/.18;bar(z.dash,b.a84.e,29,'#ffd68a99');bar(z.dash,b.a84.e,6,'#fff7ed')
  }
  g.restore()
 }
 function actor(b,e){
  const z=b.a98;
  if(e!==b.a84.e||(!z.white&&!z.shadow))return false;
  const p=w2l(e.x,e.y),t=b.time,q=e._q={x:p.x,y:p.y+20,h:102,top:p.y-85,flip:player.x<e.x};
  LC.save();
  if(z.white){
   const act=z.dash&&t-z.dash.at<.27?'dash':z.signals.some(o=>!o.fired)?'cast':e.flash>0?'hurt':'idle';
   const radius=clamp(LH*.174,31,43);
   DayArt98.draw(LC,p.x,p.y-radius*.48,radius,t,z.phase,act,q.flip?-1:1,clamp(e.flash*5,0,1))
  }else{
   const sp=SPR.hero_idle;
   LC.fillStyle='#bb87ff55';LC.beginPath();LC.ellipse(p.x,p.y,29,10,0,0,tau);LC.fill();
   if(sp){
    LC.filter='hue-rotate(238deg) brightness(.83)';
    drawSpr(LC,sp,Math.floor(t*8)%sp.n,p.x,p.y+10,q.flip,1.24);LC.filter='none'
   }
   for(let i=0;i<z.phase;i++){const o=point(t+i*tau/z.phase,27,{x:p.x,y:p.y-22});LC.beginPath();LC.arc(o.x,o.y,3,0,tau);LC.fillStyle='#daadff';LC.fill()}
  }
  LC.restore();return true
 }
 function status(b){
  const z=b.a98;
  if(z.white)return z.sky?(z.near?(TOUCH.dev?'点「偷」':'按 E'):'靠近太阳')+'　'+z.stolen+'/7':['','七日同天','回溯已破','白昼 · 近战'][z.phase];
  if(z.key==='hold')return '托城　'+min(12,Math.floor(z.braced))+' / 12 秒';
  if(z.shadow)return '心魔　'+z.phase+' / 3';
  if(z.lock)return ({gun:'炮台',archive:'拾取金页',court:'冲刺破锁',cages:'冲刺破锁'})[z.key]+'　'+z.count+' / '+z.objs.length;
  return '击败'+b.a84.c.n
 }
 function hud(b,g){
  if(b.won||b.dead)return;
  const z=b.a98,s=b.bars89;
  if(!s)return;
  const {x0,width,T,h}=s;
  g.save();g.globalAlpha=1;
  if(z.white||z.shadow)for(const k of [.34,.68]){g.fillStyle='#fff6b8';g.fillRect(x0+width*k,T-1,2,h+2)}
  const size=W>690?15:13,y=T+h+19;
  g.font='bold '+size+'px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='right';
  g.lineWidth=4;g.strokeStyle='#0c071d';g.fillStyle=z.near?cyan:gold;g.strokeText(status(b),x0+width,y,width);g.fillText(status(b),x0+width,y,width);
  if(z.sky){g.fillStyle='#61e9ff';g.fillRect(x0,y+12,width*clamp(1-(z.rewind-b.time)/8.5,0,1),3)}
  g.restore()
 }
 return {init,protect,move,tick,ground,hud,status,actor,steal}
})());
