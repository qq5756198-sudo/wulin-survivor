// Encounter decisions. Use only simulation time and information available at
// commitment. Paint cannot consume gameplay randomness or retarget a cast.
const Tactics104=(()=>{
 const {sin,cos,hypot,atan2,max,min,abs,PI}=Math;
 const clamp=(v,a,b)=>max(a,min(b,v)),heads=new WeakMap(),shots=new WeakMap();
 const hero=b=>b?.a84?.e||b?.boss||b?.elite||b?.rival||b?.champ||b?.open78;
 function id(e,b=battle){
  if(!e)return -1;
  if(b&&(e.warden87||((b.a84||b.trial88)&&Actors100.enabled()))){
   const n=Actors100.idOf(b,e);if(n>=0)return n+138
  }
  return Art74.idOf(e)??-1
 }
 function mind(e){
  let s=heads.get(e);
  if(!s){
   const k=id(e,battle);
   s={id:k,side:(Math.round((e.x||0)*.103+(e.y||0)*.057+k)&1)?1:-1,last:null,deck:[],m:-2};
   heads.set(e,s)
  }
  return s
 }
 function read(e,p=player){
  const dx=p.x-e.x,dy=p.y-e.y,d=hypot(dx,dy)||1;
  const vx=p.vx||0,vy=p.vy||0,side=(dx*vy-dy*vx)/d,away=(dx*vx+dy*vy)/d;
  return {d,side,away,speed:hypot(vx,vy)}
 }
 function predict(e,p=player,limit=48){
  const d=hypot(p.x-e.x,p.y-e.y),vx=p.vx||0,vy=p.vy||0;
  const t=min(.25,d/(700+hypot(vx,vy)),limit/max(1,hypot(vx,vy)));
  return {x:p.x+t*vx,y:p.y+t*vy}
 }
 function bearing(e,p,limit=48){const q=predict(e,p,limit);return atan2(q.y-e.y,q.x-e.x)}
 const fav={slam:97,claw:125,ring:133,triple:202,charge:268,warp:302,pools:185,summon:340,bombs:270,spears:326,orbs:290,blink:390,storm:208,sun:234,aim:187,fan:334};
 // Deal the existing kit without replacement. Close quarters invite a slam,
 // fleeing invites pursuit, sustained strafing invites a fan or delayed trap.
 function choose(e,list,n){
  if(!list?.length)return;
  if(list.length===1)return list[0];
  const s=mind(e),q=read(e),key=list.join('/');
  n=Number.isFinite(n)?n:0;
  if(!s.deck.length||s.key!==key){s.deck=list.slice();s.key=key}
  let best=-Infinity,index=0;
  for(let j=0;j<s.deck.length;j++){
   const a=s.deck[j],range=fav[a]??215;
   let score=-abs(q.d-range)/176+(a===s.last?-3:0)+.07*cos(j+s.id*1.74+n);
   if(q.away>36&&/charge|aim|warp|spears|blink/.test(a))score+=.74;
   if(abs(q.side)>64&&/pools|storm|fan|orbs|sun/.test(a))score+=.86;
   if(score>best){best=score;index=j}
  }
  s.last=s.deck.splice(index,1)[0];s.side*=-1;
  return s.last
 }
 function option(e,kit,n,phase,period){
  if(!phase||!kit[1])return kit[0];
  const s=mind(e),q=read(e);
  const pick=s.alt!==1&&(q.d<151||abs(q.side)>82||n%period===0||s.rest>=2)?1:0;
  s.rest=pick?0:(s.rest||0)+1;s.alt=pick;return kit[pick]
 }
 function steer(b,e,d,x,y){
  if(!b||!player||d<38||e.dead||e.kneel||e.chan||e.warp||e.rush84||e.busy>0||e.stunT>0||e.frozenT>0||e.act&&e.act!=='walk'||e.warden87&&b.clash87?.cast)return 0;
  const s=mind(e),k=s.id,v=hypot(x,y);
  if(!v||d>610||e.type==='burster'||e.charmT>0)return 0;
  const big=k>=50&&k<156,front=(x*(player.x-e.x)+y*(player.y-e.y))/(v*d);
  if(front<.38)return 0;
  const q=read(e),side=s.side*(e.rival?-1:1);
  const look=clamp(q.side*.00145,-.17,.17);
  const drift=clamp((d-50)/117,0,1)*clamp((570-d)/168,0,1);
  return drift*(big?look+side*(e.rival?.40:e.type==='boss'?.16:.25):side*(e.type==='spitter'?.36:e.type==='shell'?.095:.19))
 }
 function flank(e,d,speed,phase,home){
  const s=mind(e),t=battle.time,st=battle.a98;
  if(t>=s.m){
   const q=read(e);
   s.m=t+(phase===3?.78:1.46);
   if(abs(q.side)>54)s.side=Math.sign(q.side);else if(d<128)s.side*=-1;
   s.slide=s.side*(d>345?.38:d<125?.65:1)
  }
  let aim=s.slide*speed;
  if(home){
   const dx=player.x-e.x,dy=player.y-e.y;
   if(abs(e.x)>263||abs(e.y)>150)aim=clamp((e.x*dy-e.y*dx)/max(d,1),-speed,speed);
   if(st?.signals?.some(o=>o.kind==='dash'&&!o.fired))return 0
  }
  s.lateral=(s.lateral??aim)+(aim-(s.lateral??aim))*(1-Math.exp(-clamp(t-(s.prev??t),0,.1)*6));s.prev=t;
  return s.lateral
 }
 // The late-act bosses keep their puzzle stages and number of attacks.
 // Only reorder unlocked patterns, and preserve the introductory demonstration.
 function pattern(e,n,slots,near,far,deck){
  const m=mind(e),q=read(e);
  if(n===0||m.pattern!==deck){m.pattern=deck;m.avail=slots.slice(1);m.prevPattern=slots[0];return slots[0]}
  if(!m.avail.length)m.avail=slots.slice();
  const pref=q.d<145?near:q.d>252||q.away>58?far:abs(q.side)>52?slots.at(-1):n%slots.length;
  let i=m.avail.indexOf(pref);
  if(i<0||m.prevPattern===pref)i=m.avail.findIndex(a=>a!==m.prevPattern);
  m.prevPattern=m.avail.splice(max(0,i),1)[0];return m.prevPattern
 }
 function fourth(b,n,z){
  const {i,e}=b.a84,q=read(e);
  if(i===0||i===5||i===4)z.a=bearing(e,player,i===5?26:i===4?50:37);
  if(i===8)return pattern(e,n,[0,1,2],0,2,84);
  if(i===1||i===7)return pattern(e,n,[0,1],0,1,85);
  if(i===3&&abs(q.side)>73)z.a=bearing(e,player,44);
  return n
 }
 function fifth(b,n){
  const z=b.a98,e=b.a84.e;
  if(z.white&&z.phase<3)return pattern(e,n,[0,1,2,3],3,1,98+z.phase);
  if(z.key==='court'||z.key==='cages')return pattern(e,n,[0,1],0,1,103);
  return n
 }
 // A beam bends away from its central aim line on either side of the
 // intended range. It passes through both the caster and the committed
 // distance. Do not read the player again during the warning.
 function crossing(a,b,e,amp){
  const dx=b.x-a.x,dy=b.y-a.y,L=hypot(dx,dy)||1;
  const origin=clamp(((e.x-a.x)*dx+(e.y-a.y)*dy)/L,0,L);
  const range=min(L,origin+hypot(player.x-e.x,player.y-e.y));
  const n=min(64,max(16,Math.ceil(L/24))),P=[];
  for(let i=0;i<=n;i++){
   const t=i/n,s=t*L;
   const f=s<origin?-min(origin*.148,abs(amp))*sin(PI*s/origin):
    s<range?min((range-origin)*.146,abs(amp))*sin(PI*(s-origin)/(range-origin)):
    -min((L-range)*.166,abs(amp))*sin(PI*(s-range)/max(1,L-range));
   const r=Math.sign(amp)*f/L;
   P.push({x:a.x+dx*t-dy*r,y:a.y+dy*t+dx*r})
  }
  return P
 }
 function plan4(b,z){
  const {i,e}=b.a84,t=mind(e),side=t.side;t.side*=-1;
  // Leave the shelter and the counter-puzzle at their original coordinates.
  if(z.safe)return;
  const amt=[41,41,0,75,69,51,0,62,34][i]||0;
  for(const h of z.haz){
   if(h.r!=null)continue;
   const end={x:h.x+cos(h.a)*h.len,y:h.y+sin(h.a)*h.len};
   const rush=z.rush&&h===z.haz[0];
   let amp=side*min(amt,h.len*(rush?.097:.132));
   if(rush)amp*=.79;
   h.track=rush||i===4||i===8?crossing(h,end,e,amp):Ink104.path(h,end,amp,i===1||i===3?2:1);
   if(rush)z.track=h.track
  }
 }
 function plan5(b,o){
  if(o.kind==='circle')return;
  const z=b.a98,dx=o.to.x-o.from.x,dy=o.to.y-o.from.y,d=hypot(dx,dy);
  const sign=(z.seq%2?1:-1),dash=o.kind==='dash';
  const amount=dash?min(d*.115,z.shadow?62:42):({gun:64,court:89,cages:98,archive:103,hold:62,convoy:76,guards:60,white:z.phase===1?88:116,shadow:73})[z.key]||67;
  o.track=crossing(o.from,o.to,b.a84.e,sign*amount)
 }
 function rush(e,r,t,dt){
  if(!r.track||dt<=0)return false;
  const p=Ink104.at(r.track,clamp((t+dt-r.to+.29)/.29,0,1));
  e.vx=(p.x-e.x)/dt;e.vy=(p.y-e.y)/dt;return true
 }
 function onRay(b,l){
  // Corkscrew artillery. Authored sweeping lasers and corridor puzzles keep
  // their original geometry. A fixed warning never moves after creation.
  if(l.draw104)return;
  l.draw104=true;
  l.id104??=id(hero(b),b);
  if(!l.arc104)return;
  const q={x:l.x+cos(l.ang)*l.len,y:l.y+sin(l.ang)*l.len};
  l.track=crossing(l,q,l,l.arc104)
 }
 function rayHit(l,p){
  if(l.track)return Ink104.inside(l.track,p,l.w/2+8);
  const c=cos(l.ang),s=sin(l.ang),dx=p.x-l.x,dy=p.y-l.y,a=dx*c+dy*s;
  return a>0&&a<l.len&&abs(dx*s-dy*c)<l.w/2+8
 }
 function launch(b,o){
  const k=o.id104??id(o.owner||hero(b),b);
  const spec=Ink104.style(k),profile=o.flight104??spec.flight;
  const v=hypot(o.vx,o.vy),sign=o.spin104||((floorT(b.time)+k)&1?1:-1);
  const q={id:k,mode:profile,sign,age:0,speed:v,arc:0,own:!!o.own,
   bends:!o.home&&!o.own&&!o.sun&&!o.splitT&&v>38&&v<480&&profile!=='fixed',path:[{x:o.x,y:o.y}],last:0};
  shots.set(o,q);return q
 }
 const floorT=t=>Math.floor(t*1.8);
 function fly(b,o,dt){
  let q=shots.get(o);if(!q)q=launch(b,o);
  if(q.own!==!!o.own){q.own=!!o.own;q.bends=false;q.path.length=0;q.age=0;q.last=0}
  const t=q.age+=dt;
  if(q.bends&&!o.own&&!o.home){
   let turn=0;
   // Bounded angular offsets rather than per-frame randomness. The dart
   // changes heading, not speed. A complete salvo turns as one to keep gaps.
   const u=min(1,t/1.48);
   switch(q.mode){
    case 'hook':turn=.55*sin(PI*u)*sin(PI*u);break;
    case 'weave':turn=.285*sin(2*PI*u)*sin(PI*u);break;
    case 'spiral':turn=.71*u*(2-u);break;
    case 'snap':turn=.24*sin(PI*u*2);break;
    case 'fork':turn=.35*sin(PI*u*1.5)*sin(PI*u);break;
   }
   turn*=q.sign;
   const a=turn-q.arc,X=o.vx,Y=o.vy;q.arc=turn;
   if(abs(a)>1e-6){o.vx=X*cos(a)-Y*sin(a);o.vy=X*sin(a)+Y*cos(a)}
  }
  if(t-q.last>=.033){
   q.last=t;const last=q.path.at(-1);
   if(!last||hypot(o.x-last.x,o.y-last.y)>1.4){
    if(q.path.length>=6){const p=q.path.shift();p.x=o.x;p.y=o.y;q.path.push(p)}
    else q.path.push({x:o.x,y:o.y})
   }
  }
 }
 return {hero,id,choose,option,steer,flank,predict,bearing,pattern,fourth,fifth,plan4,plan5,rush,onRay,rayHit,fly,shots}
})();
