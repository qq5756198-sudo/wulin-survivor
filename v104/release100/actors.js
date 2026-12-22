const Actors100=(()=>{
 const {min,max,abs,hypot}=Math;
 const role={jailer:36,guard:37,blue:37,hunter:38,rival:38,shadow:39,fire:40,mind:41,master:41,escort:43,flag:43,bet:44,sword:44,trainer:44,royal:44};
 const memo=new WeakMap(),heights=[85,92,92,87,107,88,94,94,115,88,93,95,94,96,97,99,118,89];
 let plane,hd,frame=null;
 function enabled(){return run?.act===4||run?.act===5}
 function begin(b){
  frame=null;
  // Keep small animated joints legible on the high resolution plane in all five acts.
  if(!b)return LC;
  if(!plane){plane=layerCanvas(4,4);hd=plane.getContext('2d')}
  if(!hd)return LC;
  const ratio=max(1,min(PX*DPR,Perf85.busy||QUAL==='low'?1.6:3.5,Math.sqrt(2850000/(LW*LH))));
  const w=Math.ceil(LW*ratio),h=Math.ceil(LH*ratio);
  if(plane.width!==w||plane.height!==h){plane.width=w;plane.height=h}
  hd.setTransform(1,0,0,1,0,0);hd.clearRect(0,0,w,h);hd.setTransform(w/LW,0,0,h/LH,0,0);hd.globalCompositeOperation='source-over';hd.globalAlpha=1;hd.imageSmoothingEnabled=true;
  frame=b;return hd
 }
 function compose(){
  if(frame!==battle||!frame||!plane)return;
  SC.save();SC.imageSmoothingEnabled=true;SC.drawImage(plane,0,0,LW*PX,LH*PX);SC.restore()
 }
 function idOf(b,e){
  if(!b||!e)return -1;
  if(e.warden87)return 1;
  if(!enabled())return -1;
  const key=b.a98?.key;
  if(e===b.a84?.e||e.duel84)return key?9+Foes100.keys.indexOf(key):b.a84.i;
  if(e.anchor98)return 34;
  if(e.echo84)return 35;
  if(e.k88){
   if(e.k88==='mind'&&b.trial88?.name99==='老铁匠')return 42;
   return role[e.k88]??44
  }
  if(b.trial88)return 37;
  if(key)return 27+max(0,min(6,Foes100.keys.indexOf(key)));
  return b.a84?18+b.a84.i:-1
 }
 function sizeFor(id,e){
  if(id<18)return min(heights[id],max(64,LH*(id===16||id===8?.465:.41)),max(65,LW*.46));
  if(id===34)return 49;
  if(id===35)return 56;
  if(id>=36)return id===42?64:56;
  return e.type==='shell'?38:e.type==='spitter'?33:29
 }
 // An animation lives on the entity that caused the event. The game clock is only
 // used to advance an existing cue. It never schedules attacks or selects a random pose.
 const cues=new WeakMap(),contacts=new WeakMap();
 const unit=x=>min(1,max(0,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x)};
 function cue(e,at,impact,action,pre=0,peak='a',follow=0,angle=null,signal=null){
  cues.set(e,{at,impact,action,pre,peak,follow,angle,signal})
 }
 function contact(b,e){
  if(!e||e.dead||e.duel84||e.k88||e.anchor98||e.echo84||e.warden87||e.type==='spitter'||e.type==='burster'||e.type==='mantis'||e.big||e.type==='boss'||e===b.elite||e===b.boss)return;
  const prev=contacts.get(e);contacts.set(e,b.time);
  if(prev!=null&&b.time-prev<.32)return;
  if(!enabled()){if(Art74.actors[Art74.idOf(e)]?.id<50)Art74.release(e,1);return}
  const id=idOf(b,e);
  if(Motion100.tiny(id))cue(e,b.time,b.time,2)
 }
 function release(b,e,delay=0){
  if(!enabled()||!e||e.dead)return;
  const id=idOf(b,e);
  if(id<0)return;
  cue(e,b.time,b.time+delay,Motion100.tiny(id)?2:10)
 }
 function fourth(b,o,released=false){
  const s=b.a84,e=s.e,id=s.i,t=released?b.time:o.end;
  // The safe centre, aimed fan and ground disk have distinct tells.
  if(id===8){
   if(o.safe)cue(e,o.at,t,12,9,10,5,o.a);
   else if(o.haz.some(h=>h.r!=null))cue(e,o.at,t,13,6,8,4,o.a);
   else cue(e,o.at,t,17,9,12,0,o.a)
  }else if(id===4)cue(e,o.at,t,12,7,8,2,o.a);
  else cue(e,o.at,t,o.rush?6:10,0,'a',0,o.a);
  cues.get(e).aim=o
 }
 function fifth(b,start){
  const s=b.a84,z=b.a98,e=s.e,t=b.time;
  const warnings=z.signals.slice(start);
  let w=null;
  for(const next of warnings)if(!w||next.end<w.end)w=next;
  const impact=w?w.end:t;
  const dash=w?.kind==='dash',disk=w?.kind==='circle',line=w?.kind==='line';
  const angle=dash?Math.atan2(w.to.y-w.from.y,w.to.x-w.from.x):Math.atan2(player.y-e.y,player.x-e.x);
  if(z.white){
   if(dash)cue(e,t,impact,z.seq%2?20:21,5,3,10,angle,w);
   else if(disk)cue(e,t,impact,z.phase===3?22:z.phase===2?18:14,7,8,0,angle,w);
   else if(line)cue(e,t,impact,z.phase===2?16:12,6,9,0,angle,w);
   else cue(e,t,t,z.phase===3?23:z.phase===2?17:13,0,11,2,angle)
  }else if(z.shadow){
   if(dash)cue(e,t,impact,15,9,13,0,angle,w);
   else if(disk)cue(e,t,impact,18,6,8,4,angle,w);
   else cue(e,t,t,13,0,10,0,angle)
  }else cue(e,t,impact,dash?6:10,0,'a',0,angle,w);
  cues.get(e).phase=z.phase
 }
 function motion(st,id,b,e,s,z,speed){
  const t=b.time,major=id<18,boss=Motion100.big(id),little=Motion100.tiny(id);
  const pick=(action,u,wind=0,cast=0,cel=0,extra={})=>({action,u:unit(u),wind,cast,cel,live:true,...extra});
  if(major&&s?.down){
   st.fallen??=t;const u=unit((t-st.fallen)/.48);
   return pick(boss?9:11,u,0,0,boss?(u<.32?15:16):0,{down:true})
  }
  let q=cues.get(e);
  const held=e.frozenT>0||e.stun>0||e.stunT>0||z?.frozen;
  if(major&&!held&&!b.dead&&!b.won&&(s?.ready||s?.unseal||s?.echo?.length)){
   cues.delete(e);return pick(0,0)
  }
  if(held||b.dead||b.won){
   cues.delete(e);return pick(0,0,0,0,0,{still:true})
  }
  if(q?.aim&&(!s||s.aim!==q.aim&&s.last!==q.aim))q=null;
  if(q?.phase!=null&&q.phase!==z?.phase)q=null;
  if(q?.signal&&!q.signal.fired&&!z?.signals?.includes(q.signal))q=null;
  if(e.warden87){
   const c=b.clash87?.cast,f=b.clash87?.blast;
   if(c)q={at:c.start,impact:c.end,action:10,peak:'a'};
   else if(f&&t-f.t<.43)q={at:f.t,impact:f.t,action:10,peak:'a'};
   else if(e.act==='wind'||e.act==='aim')return pick(10,.44,.84,0,0,{lock:true});
   else if(e.act==='exec')return pick(10,.52,0,.88,'a',{lock:true})
  }
  // Only wind up for a scheduled attack that is in range. A timer that lapses
  // without a shot returns to neutral, it cannot cause an impact.
  if(!major&&(!q||t-q.impact>.49)){
   const next=e.anchor98?z?.shots:e.echo84?e.next:e.k88?e.next88:
    e.type==='spitter'&&hypot(e.x-player.x,e.y-player.y)<475?t+e.shootT:null;
   const lead=little?.24:.36;
   if(Number.isFinite(next)&&next>t&&next-t<lead&&!['blue','jailer','trainer','escort','flag','bet','sword','royal','rival','shadow'].includes(e.k88)){
    const u=smooth(1-(next-t)/lead);
    return pick(little?2:10,.32*u,u*.78,0,0,{lock:true})
   }
  }
  if(q){
   const end=q.impact,elapsed=t-end,windTime=max(.001,end-q.at);
   const recovery=little?.31:boss?(id===8?.73:.58):e.rush84 ? .46 : .43;
   if(elapsed<0){
    // Most of a long warning is a held stance, with a single readable preparation.
    const p=unit((t-q.at)/windTime),load=smooth(p*1.65);
    return pick(q.action,.46*load,load,0,p>=.65?q.pre||0:0,{lock:true,angle:q.angle})
   }
   if(elapsed<recovery){
    const u=unit(elapsed/recovery),fade=1-smooth((u-.24)/.76);
    const cel=u<(q.follow ? .46 : .62)?q.peak:u<.78?q.follow||0:0;
    return pick(q.action,.5+.5*u,0,fade,cel,{lock:u<.76,angle:q.angle})
   }
  }
  const ago=t-(st.hit??-10);
  if(ago>=0&&ago<.23&&!major)return pick(little?3:5,ago/.23);
  // Walking is a continuous weight shift, never a randomly chosen jump or counter.
  const moving=speed>.12&&id!==34&&id!==13;
  return pick(moving?1:0,0,0,0,0,{walk:moving})
 }
 function enemy(e){
  if((!enabled()&&!e.warden87)||e.dead)return false;
  const b=battle,id=idOf(b,e);if(id<0)return false;
  const im=Foes100.image(id);if(!im?.complete||!im.naturalWidth)return false;
  const s=b.a84,z=b.a98,t=b.time,p=w2l(e.x,e.y),major=id<18;
  const size=sizeFor(id,e),h=size*im.naturalHeight/max(im.naturalHeight,im.naturalWidth);
  const foot=p.y+(major?min(25,h*.3):min(15,h*.39));
  let st=memo.get(e);
  if(!st){
   st={time:t,flip:player.x<e.x,seed:abs(e.x*.035+e.y*.042)%7,last:e.hp,x:e.x,y:e.y,gait:abs(e.x*.15-e.y*.27)%6.28,rate:0,clock:0,turnAt:-2};
   memo.set(e,st)
  }
  const dt=min(.09,max(0,t-st.time)),blocked=e.frozenT>0||e.stunT>0||e.stun>0||z?.frozen;
  const travel=hypot(e.x-st.x,e.y-st.y);
  // Scripted bosses can move directly without vx/vy. Ignore teleports and
  // cap a dash so it cannot spin the gait clock through a whole stride.
  const step=dt>0&&!blocked&&travel<max(12,dt*435)?min(travel,dt*(major?133:107)):0;
  if(dt>0){
   const speed=blocked?0:unit(step/(dt*(major?109:84)));
   st.rate+=(speed-st.rate)*(1-Math.exp(-dt*(speed>st.rate?8:12)));
   if(!blocked){st.clock+=dt;st.gait+=step*(id===8||id===13?.047:major?.072:.099)}
  }
  if(e.hp<st.last&&t-(st.hit??-10)>(major?1.18:.72))st.hit=t;
  st.last=e.hp;st.time=t;st.x=e.x;st.y=e.y;
  const clip=motion(st,id,b,e,s,z,st.rate);
  // Keep the articulated legs throughout pursuit. Cel 2 used to hold one foot up indefinitely.
  const dx=player.x-e.x;
  if(clip.lock&&!st.lock){
   if(Number.isFinite(clip.angle)&&abs(Math.cos(clip.angle))>.1)st.flip=Math.cos(clip.angle)<0;
   else if(abs(dx)>6)st.flip=dx<0;
   st.turnAt=t
  }else if(!clip.lock&&!blocked&&abs(dx)>(major?27:13)&&t-st.turnAt>.24){
   if(st.flip!==(dx<0)){st.flip=dx<0;st.turnAt=t}
  }
  st.lock=!!clip.lock;
  const flip=id===9?!st.flip:st.flip,hit=blocked?0:max(0,1-(t-(st.hit??-5))/.16)*(clip.lock?.15:major?.36:.66);
  e._q={x:p.x,y:foot,h,top:foot-h-4,flip:st.flip};
  if(p.x+size<0||p.x-size>LW||foot-h>LH+15||foot<-30)return true;
  const speed=clip.still||clip.down||clip.lock?0:st.rate*(REDUCED?.2:1);
  LC.save();
  try{
   if(major&&s?.down)LC.globalAlpha*=.5;
   if(e.charmT>0||id===35)LC.globalAlpha*=.86;
   return Foes100.draw(LC,id,p.x,foot,size,st.clock,{phase:z?.phase||1,move:speed,gait:st.gait,flip,seed:st.seed,...clip,hurt:hit,reduced:REDUCED,low:!major&&Perf85.busy,role:id>=18&&id<34?e.type:null})
  }finally{LC.restore()}
 }
 function corpse(e){const id=idOf(battle,e);return id<0?null:{id,size:sizeFor(id,e)}}
 function down(c,q,t){
  const f=c.art100;if(!f)return false;
  if(t>.42)return true;
  LC.save();LC.globalAlpha*=1-t/.42;
  const done=Foes100.draw(LC,f.id,q.x,q.y+t*16,f.size,battle.time,{flip:c.flip,hurt:1,low:true,flat:true,action:Motion100.tiny(f.id)?3:Motion100.big(f.id)?9:11,u:min(1,t/.34)});
  LC.restore();return done
 }
 function preload(id){
  if(id<0||id>=18)return;
  Motion100.warm(id);
  Foes100.warm([id,...id===16||id===17?[]:[id+18],...id===9?[34]:id===8?[35]:id===14?[5]:id===15?[5,8]:[]])
 }
 function preTrial(id){const k={chain:[36],auction:[37,38],lamp:[37],forge:[42],mine:[36,43],clash:[43],fight:[37],lost:[39],once:[39],bridge:[37],bounty:[38],mirror:[39],archive:[40],shade:[41],borrow:[40],ferry:[40,43],dice:[44,37]};if(k[id])Foes100.warm(k[id])}
 function face(cv,id){
  preload(id);
  const g=cv.getContext('2d'),d=520;cv.width=cv.height=d;
  let tick=-110,first=true;
  function paint(now){
   if(!cv.isConnected)return;
   if(now-tick>=47){
    tick=now;const t=REDUCED?0:now*.001;
    g.clearRect(0,0,d,d);
    const halo=g.createRadialGradient(260,260,8,260,260,254),c=Foes100.colors[id];
    halo.addColorStop(0,c+'54');halo.addColorStop(1,c+'00');g.fillStyle=halo;g.fillRect(0,0,d,d);
    first=!Foes100.draw(g,id,260,436,338,t,{action:0,u:0,live:true,flip:id===9,still:REDUCED})
   }
   if(!REDUCED||first)requestAnimationFrame(paint)
  }
  requestAnimationFrame(paint)
 }
 return {fourth,fifth,contact,release,motion,begin,compose,idOf,enemy,down,corpse,preload,preTrial,face,enabled}
})();
