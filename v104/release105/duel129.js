// V129. Combat state lives on the encounter. Only a rival's last read and the
// player's chosen training are saved in the run. No input polling or real-time timers.
const Duel129=(()=>{
 'use strict';
 const {sin,cos,atan2,hypot,min,max,round,abs,PI}=Math;
 const on=b=>Awake128.on(b)&&!b.twin&&!b.v58wr;
 const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y),dir=(a,b)=>atan2(b.y-a.y,b.x-a.x);
 const point=(p,a,d)=>({x:p.x+d*cos(a),y:p.y+d*sin(a)});
 const spot=(p,r)=>({x:p.x,y:p.y,r});
 const alive=e=>e&&!e.dead&&e.hp>0;
 const act=b=>b.a98?5:b.a84?4:run.act||1;
 const quiet=b=>b.mind127?.ease>b.time||run.hp<S.maxHp*.20||b.lastHurtT>b.time-.85;
 const data=b=>b.duel129??={turn:0,drift:0,dashes:[],reads:0,flank:0,casts:Object.create(null),seen:0};
 const tier=a=>[1,1,1.05,1.08,1.12,1.15][a]||1;
 const factor=(b,a)=>on(b)?tier(a):1;
 function restTalent(b,e){
  if(!e.hunt120||run.act!==3||!on(b))return false;
  const t=b.time;
  return b.side129>t||b.hunt120?.wind||b.hunt120?.free>t||b.lastHurtT>t-1.15||
    [b.rival,b.elite].some(x=>alive(x)&&x.hunt120&&x.v55T<1.45)
 }
 function scale(b,e){
  if(!on(b)||e.scaled129||b.team83||b.a84||![b.elite,b.boss,b.rival].includes(e))return;
  // Replace the old DPS-dependent reduction on reinforcements with fixed encounter budgets.
  const a=act(b),split=e===b.rival&&b.kind==='elite'?[1,.74,.90,.61][a]||1:1;
  const k=factor(b,a)*split;e.scaled129=k;e.hp*=k;e.maxHp*=k
 }
 // Filter post-movement samples. A dash or a reversal clears the forecast.
 function read(b,m,guns,foes){
  if(!on(b)||b.team83)return;
  const state=data(b),t=b.time,dt=min(.3,max(0,t-(state.when??t)));
  state.when=t;
  if(t-m.dashAt<.32||m.v<84||m.sure<.58){state.turn=state.drift=0;state.wing=null;return}
  const w=Math.sign(m.w);
  if(abs(m.w)>.48){
   state.wing=null;state.turn=(w===state.sign?state.turn:0)+dt;state.sign=w;state.drift=0
  }else{
   state.turn=0;state.drift=abs(m.w)<.27&&m.sure>.83?state.drift+dt:0
  }
  if(b.a84||b.kind==='boss'||quiet(b)||m.big||m.aim||m.live.length||state.drift<1.75||t<state.flank)return;
  // Only the nearer wing cuts across. The opposing exit stays clear.
  const side=state.wing??=(state.side=-(state.side||1)),p=Mind127.ahead(m,.88);
  let n=0;
  for(const e of foes){
   const r=e.m127;
   if(!r||r.lg||r.out||r.role==='wall'||e.type!=='swarm'||r.d<126||r.d>365||e.charmT>0)continue;
   const target=point(p,m.h+side*1.4,n?104:59);
   r.x=target.x;r.y=target.y;r.cd=max(r.cd||0,t+.75);
   if(++n===2)break
  }
  if(n){state.flank=t+.48}
 }
 function leading(b,sec){
  const m=b.mind127;
  return point(player,m.h+m.w*(.18+sec*.5),min(208,m.v*sec*.96))
 }
 function free(marks,sec){
  const p=player,d=max(72,min(158,S.speed*sec*.79));
  // Check neighboring walkable exits before spending the single extra mark.
  let exits=0;
  for(let i=0;i<12;i++){
   const q=point(p,i*PI/6,d);
   if(!marks.some(r=>Hunt120.touches(r,q))&&++exits>=3)return true
  }
  return false
 }
 function fence(b,w,boss=false){
  const m=b.mind127,d=data(b),t=b.time;
  if(!m||quiet(b)||t-m.dashAt<1.4||d.turn<2.49||t<(d.next||0)||b.hunt120?.readUntil>t||
     w.marks.length>2||w.marks.some(o=>o.inner)||w.crash||w.portal||w.ram||w.bomb||w.well)return;
  if(act(b)===1&&d.reads>=(boss?2:1))return;
  const sec=max(.93,w.sec),cut=spot(leading(b,sec),act(b)===1?46:52);
  if(w.marks.some(x=>Hunt120.touches(x,cut))||!free([...w.marks,cut],sec))return;
  w.sec=sec;w.marks.push(cut);w.cut129=cut;d.next=t+(act(b)===1?14:10);d.reads++;
  if(b.hunt120)b.hunt120.readUntil=d.next
 }
 function note(b,key){
  if(!on(b)||key==='wrench'||!SK[key])return;
  const d=data(b),scores=d.casts;
  scores[key]=(scores[key]||0)+1;
  if(!d.top||scores[key]>=scores[d.top])d.top=key;
  const e=b.rival,h=e?.hunt120;
  if(alive(e)&&h?.rv){
   const r=h.skills129??=Object.create(null);r[key]=(r[key]||0)+1;
   if(!h.top129||r[key]>=r[h.top129])h.top129=key;
   // A tell, then a short lateral step. The move never cancels damage.
   if(h.art129===key&&b.time>=(h.next129||0)&&!h.cast&&h.open<=b.time&&!b.hunt120?.lead&&!quiet(b)){
    h.side129={a:dir(e,player)+h.side*PI/2,from:b.time+.24,end:b.time+.64};
    h.next129=b.time+7.8
   }
  }
 }
 function remember(e,h,reads){
  if(!on(battle))return reads;
  if(!h.top129||!SK[h.top129])return run.read129?.[e.rvId]?reads.slice(0,1):reads;
  (run.read129??={})[e.rvId]=h.top129;
  return reads.slice(0,1)
 }
 function join(b,e,h){
  if(!on(b)||!h.rv)return;
  const k=run.read129?.[h.id],m=e.rvM||0;
  if(m&&k&&Object.hasOwn(SK,k)){
   h.art129=k;h.learn=h.learn.slice(0,1)
  }
  h.meet129=min(4,1+m)
 }
 function sidestep(b,e,h,t){
  const m=h.side129;
  if(!m)return;
  if(t>=m.end||b.hunt120.lead||h.cast||t<h.open){h.side129=null;return}
  if(t>=m.from){
   const v=min(228,e.spd*1.92)*(e.slowT>0?.7:1);
   e.vx=cos(m.a)*v;e.vy=sin(m.a)*v
  }
 }
 function combo(b,e,h,c,w){
  if(!on(b)||!c.heavy||w.held129)return;
  const d=data(b),t=b.time,p=player;
  if(!c.index&&!quiet(b)){
   if(h.rv&&h.meet129>=3&&h.casts%2===1&&!w.portal){
    w.fake=true;w.sec=max(.97,w.sec+.16);
    w.decoys=[point(e,dir(e,p)+c.side*.65,min(90,dist(e,p)*.44))]
   }
   if(h.id!=='flamer'&&h.id!=='acid'&&h.id!=='bheng'&&h.id!=='grav')fence(b,w);
  }
  if(h.id==='mantis'&&!w.last)h.parry=t+w.sec;
  if(h.id==='grav'&&c.index===1){
   // Pull to the original well, then push away. The middle remains a safe disk.
   w.sec=max(w.sec,1.06);c.push129=true
  }
  if(h.id==='bheng'&&!c.index){
   const q=point(p,dir(p,e),min(98,dist(p,e)*.45));
   w.marks[0]={...spot(q,156),inner:76};w.sec=max(w.sec,1.14)
  }
  if(h.id==='bheng'&&c.index===1){
   const well=c.well;
   const n=c.absorb129||0;
   if(n>=3&&well){
    w.sec=max(1.07,w.sec);w.marks[0]={track:Ink104.path(well,point(p,dir(well,p),86),14*c.side),r:37};
    w.charged129=true;
   }
  }
  if(!h.rv||!w.last||quiet(b)||w.marks.length>2||w.marks.some(o=>o.inner))return;
  const dash=d.dashes.length>=2&&t-d.dashes.at(-2)<4.8;
  if(c.index&&(dash||h.meet129>=4&&h.casts%2===0)&&!w.portal&&!w.crash&&!w.ram){
   const q=spot(p,66);
   if(free([q],.95)){
    // Move the true final beat to the reserved thrust. No undodgeable follow-through.
    w.last=false;c.fin129=true;c.pin129=q
   }
  }
 }
 function finish(b,e,h,c){
  const q=c.pin129,t=b.time,p=player,k=dir(e,p),path=Ink104.path(e,point(p,k,60),c.side*14);
  const marks=[{track:path,r:26}];
  if(!quiet(b)&&dist(p,q)>118&&free([...marks,q],1))marks.push(q);
  c.fin129=false;
  return {from:spot(e,0),at:t,sec:1.03,dmg:.76,last:true,marks,trick:'slash',held129:true}
 }
 function impact(b,e,h,c,w,hit){
  if(!on(b)||!c.heavy||hit&&run.hp<=0)return;
  // Both enemies can be baited into a crossfire, but neither can land a killing blow for you.
  const other=h.rv?b.elite:b.rival,t=b.time;
  if(!hit&&w.last&&alive(other)&&other.hunt120&&!other.immune&&!other.out&&!other.kneel&&!other.subOn&&
     !other._v68fake&&!other._v68guardT&&!(other._v68inv>t)&&!other._v68coc&&!other._v68egg&&
     t>=(b.cross129||0)&&w.marks.some(m=>Hunt120.touches(m,other))&&dist(other,player)<246){
   const loss=min(other.maxHp*.045,other.hp-1);
   if(loss>0){
    b.cross129=t+5.2;other.hp-=loss;c.bait129=true;
    other.vulnT=max(other.vulnT||0,1.65);puff(other.x,other.y,8,'#ffce6f',142,3,.23)
   }
  }
  if(h.id==='acid'&&!c.index&&!quiet(b)){
   // Drop two bounded pools on the already locked outer lanes; crossing the clean middle remains possible.
   const amount=min(S.maxHp*.051,max(3,(e.adm||18)*.37));
   for(const lane of [w.marks[0],w.marks[2]]){
    if(!lane?.track)continue;
    const o=Ink104.at(lane.track,.78);
    tZone({x:o.x,y:o.y,r:46,warn:.91,life:2.7,tick:.9,_tk:.85,col:'#b2e14c',dmg:round(amount),kind:'acid129',acid129:true})
   }
  }
  if(h.id==='grav'&&w.last&&!hit&&dist(player,c.first)<78)c.bait129=true;
  if(h.id==='bheng'&&w.charged129&&!hit&&w.marks[0].track&&Hunt120.touches(w.marks[0],e)){
   e.sh3=0;c.bait129=true
  }
 }
 function grade(b,e,h,c,broken){
  if(!on(b))return;
  const bait=c.beat?.crash||c.bait129&&!c.landed||h.id==='flamer'&&c.fires?.length===0;
  h.expose=broken?1.35:c.riposte?1.60:bait?1.45:c.landed?1.10:1.15;
  if(bait&&!broken&&h.id==='flamer')h.rest=h.open-b.time;
  if(!broken&&c.riposte){
   counter(b,e);
   if(act(b)===3){
    player.inv=max(player.inv||0,.76);
    h.open+=.32;h.rest+=.32;
    // A good counter can break a stalemate against a regenerating duo.
    e.vulnT=max(e.vulnT||0,1.60)
   }
  }
 }
 function move(b,dt){
  if(!on(b)||b.dead||b.won)return;
  const d=data(b),p=player,t=b.time,active=p.dashT>0;
  if(active&&!d.dash){d.dashes.push(t);if(d.dashes.length>2)d.dashes.shift()}
  d.dash=active;
  const e=b.elite,h=e?.hunt120,c=h?.cast,w=c?.beat;
  if(!alive(e)||!c?.heavy||w?.fired!=null||e.stunT>0||e.frozenT>0)return;
  if(h.id==='grav'&&!active&&!quiet(b)&&!Elite114.pullImmune(e)){
   const r=dist(p,c.first);
   // Do not push a player who walked all the way back into the center.
   if(r<238&&r>(c.push129?86:32)){
    const f=(c.push129?-32:32)*dt/r;p.x+=(c.first.x-p.x)*f;p.y+=(c.first.y-p.y)*f
   }
  }
 }
 function swallow(b,a){
  if(a.kind!=='bolt'&&a.kind!=='palm'||!b.elite||b.elite.m3!=='bheng'||!on(b))return false;
  const e=b.elite,h=e.hunt120,c=h?.cast;
  if(!alive(e)||!c?.heavy||c.index!==0||c.beat?.fired!=null||h.open>b.time||a.hit?.size||!a.dmg)return false;
  const well=c.beat.marks[0];
  if(dist(a,well)>38||dist(player,well)<52||c.absorb129>=3||b.time<e.sip129)return false;
  c.absorb129=(c.absorb129||0)+1;e.sip129=b.time+.14;
  puff(a.x,a.y,4,'#c396ff',60,2,.2);return true
 }
 function over(g,b,t){
  if(!on(b))return;
  const e=b.rival,h=e?.hunt120,m=h?.side129;
  if(alive(e)&&m&&t<m.from&&!h.cast){
   const q=point(e,m.a,e.r+14);
   Ink104.shard(g,q.x,q.y,m.a,17,6,'#96e3ff')
  }
  const o=b.elite?.hunt120,c=o?.cast;
  const lead=b.hunt120?.lead,v=lead?.hunt120?.cast?.beat,other=lead===b.rival?b.elite:b.rival;
  if(v?.last&&v.fired==null&&alive(other)&&other.hunt120&&t>=(b.cross129||0)&&dist(other,player)<246&&v.marks.some(m=>Hunt120.touches(m,other))){
   Ink104.shard(g,other.x,other.y-other.r-19,PI/2,15,6,'#ffce6f')
  }
  if(o?.id==='bheng'&&c?.heavy&&!c.index){
   const r=c.beat.marks[0];
   for(let j=0;j<3;j++)Ink104.shard(g,r.x+(j-1)*13,r.y-40,-PI/2,12,5,c.absorb129>j?'#ffe29a':'#ab98da')
  }
  if(o?.id==='grav'&&c?.heavy&&c.beat.fired==null){
   const r=c.first;
   for(let j=0;j<4;j++){
    const a=j*PI/2,q=point(r,a,c.push129?88:106);
    Ink104.shard(g,q.x,q.y,a+(c.push129?0:PI),16,5,'#ffe493')
   }
  }
 }
 // The four kinds of opening are exclusive. Keep the other, native resistances.
 function counter(b,e){
  if(!on(b))return;
  const t=b.time,d=data(b);d.reward=t+1.65;
  if(t>=(d.clear||0)){
   // A well-timed dodge buys some space. No extra damage and no stuns on a large opponent.
   d.clear=t+3;
   for(const x of b.enemies){
    if(!alive(x)||!Mind127.plain(x)||x.charmT>0||x.m127?.lg||dist(x,player)>141)continue;
    const a=dir(player,x);x.kbx=cos(a)*285;x.kby=sin(a)*285;
    x.stunT=max(x.stunT||0,.45)
   }
  }
  if(S.paths128?.回澜&&t>=(d.breathe||0)){
   b.ward128=min(b.ward128||0,t+1);d.breathe=t+8
  }
  if(run.practice129==='step')player.dashCd=min(player.dashCd,.53)
 }
 function reward(b,e,rate,duration){
  const t=b.time;
  if(e.open129?.end>t&&e.open129.rate>rate)return;
  e.open129={rate,end:t+duration};
  if(rate===1.60)counter(b,e)
 }
 function late(b,e){
  return e?.open129?.end>b.time?e.open129.rate:0
 }
 function chief(b,e,v,hit){
  if(!on(b)||hit&&!(player.dashT>0&&player.inv>0))return;
  reward(b,e,hit?1.60:1.15,v.phase===3?2.1:1.32)
 }
 function tower(b,w,k){
  if(!on(b)||w.safe||quiet(b))return;
  const s=b.a84,i=s.i,t=b.time,q=player,dir0=dir(s.e,q),p=w.a128;
  if(i===5&&w.rush){
   // Three visibly different beats. Reversing at the end beats the wide return.
   if(s.chain===3){s.first129=spot(q,54);w.end=max(w.end,t+1.03)}
   if(s.chain===2){w.end=max(t+.82,w.end)}
   if(s.chain===1){
    w.end=max(w.end,t+1.08);
    if(p>=2&&s.first129&&dist(q,s.first129)>115&&w.haz.length<3)w.haz.push(s.first129)
   }
  }
  if(i===0&&w.rush&&p===3)w.end=max(w.end,t+1.12);
  if(p>=2&&i===1&&w.haz[0]?.r&&dist(q,s.e)>125)w.haz.push(spot(point(q,dir0,196),60));
  if(p>=2&&i===3&&s.goal&&w.haz.length>=3){
   // The extra return cannot cover the page.
   const r=s.page129;s.page129=spot(q,54);
   if(r&&dist(r,q)>104&&dist(r,s.goal)>118)w.haz.push(r)
  }
  if(i===4&&p>=2&&!s.goal&&w.haz.length===4)w.end=max(t+1.16,w.end);
  if(i===6&&p>=2&&w.haz.length===3){
   const v=sin(atan2(q.vy||0,q.vx||0)-dir0);
   w.haz[1].r=v<0?77:46;w.haz[2].r=v<0?46:77
  }
  if(i===7&&s.goal?.kind==='lock'){
   // Preserve a corridor to the lit lock.
   w.end=max(w.end,t+1.22)
  }
  if(i===8&&p>=2&&!s.down&&!s.echo.length&&w.haz[0]?.r&&!w.haz[0].inner){
   const old=s.palm129;s.palm129=spot(q,65);
   if(old&&dist(old,q)>160&&w.haz.length===1)w.haz.push(old);
   w.end=max(t+1.09,w.end)
  }
 }
 function punish4(b,w,struck,good){
  if(!on(b))return;
  const s=b.a84,e=s.e,t=b.time,perfect=struck&&player.dashT>0&&player.inv>0;
  if(struck&&!perfect||w.rush&&s.chain>1)return;
  const bait=good||s.i===6&&w.bait||s.i===1&&w.haz[0]?.r;
  const end=max(e.breach120||0,t+(perfect?1.5:bait?1.28:.99));
  e.breach120=end;reward(b,e,perfect?1.60:bait?1.45:1.15,end-t)
 }
 function finale(b,z,n,warn,line,fan,point){
  if(!on(b))return false;
  const s=b.a84,e=s.e,d=Awake128.state129(b),p=player,t=b.time,D=e.dmg;
  if(z.white&&z.phase===3){
   if(!d.rim)d.rim=z.suns.map(o=>({...spot(o,0),n:o.n}));
   const i=(d.turn129||0)%3;
   d.turn129=i+1;
   if(i===0&&d.rim.length){
    const sun=d.rim.reduce((a,o)=>dist(a,p)<dist(o,p)?a:o);
    const delay=d.final%2===0?1.18:.97;
    warn(b,e,p,104,D*1.12,delay);
    const v=z.signals.at(-1);v.sun128=sun;d.counter={o:sun,v};d.final++;
    z.next=t+delay+.56
   }else if(i===1&&d.rim.length){
    // Each sun owns its own strike. A shattered sun never returns.
    for(const o of d.rim)warn(b,e,o,68+min(17,d.final*4),D*.85,1.06,'circle',(o.n%2)*.16);
    z.next=t+1.82
   }else{
    const a=dir(e,p);
    line(b,a,30,D*.90,.94,true);
    // A delayed second fist targets the old position. It cannot track the dash.
    if(!quiet(b)&&d.rim.length){
     warn(b,e,p,81,D,1.05,'circle',.86);z.signals.at(-1).chain129=true;
     z.next=t+2.68
    }else z.next=t+1.96
   }
   return true
  }
  if(quiet(b)||z.signals.some(v=>!v.fired))return false;
  if(z.white&&!z.sky&&z.phase===1&&d.rite===1&&n%4===3){
   const old=d.decree129;d.decree129=spot(p,78);
   warn(b,e,p,92,D,1.04);
   if(old&&dist(old,p)>138)warn(b,e,old,68,D*.8,1.08,'circle',.31);
   z.next=t+2.03;return true
  }
  if(z.shadow&&z.phase>=2&&n%4===1&&z.trail.length){
   const o=z.trail[0];
   warn(b,e,p,79,D,.94);if(dist(o,p)>120)warn(b,p,o,24,D*.85,.98,'line',.55);
   z.next=t+2.06;return true
  }
  if(!z.white&&!z.shadow&&n%4===3){
   // Split the approach, never the objective itself.
   const obj=z.objs.find(o=>!o.dead&&!o.got&&Number.isFinite(o.x));
   if(obj&&['archive','court','cages','gun'].includes(z.key)){
    const a=dir(e,obj)+PI/2;
    for(const i of [-1,1])warn(b,e,point(a,i*137,obj),66,D*.85,.99,'circle',i>0?.21:0);
    z.next=t+1.84;return true
   }
   if(z.key==='hold'){
    const a=dir({x:0,y:0},p);
    warn(b,e,point(a,96),61,D*.84,1.08);warn(b,e,point(a+PI,96),61,D*.84,1.08);
    z.next=t+1.68;return true
   }
   if(z.key==='convoy'||z.key==='guards'){
    const from=spot(p,73);
    line(b,dir(e,p),28,D*.85,.94,true);warn(b,e,from,69,D*.84,.93,'circle',.79);
    z.next=t+2.42;return true
   }
  }
  return false
 }
 function punish5(b,v,hit){
  if(!on(b))return;
  const t=b.time,z=b.a98,e=b.a84.e,d=Awake128.state129(b);
  if(hit&&!(player.inv>0&&player.dashT>0)){
   if(v.kind==='dash')for(const mark of z.signals)if(mark.chain129&&!mark.fired)mark.fired=true;
   return
  }
  if(z.key==='hold'||z.sky||z.signals.some(o=>!o.fired)||z.landed120&&!hit)return;
  const bait=v.sun128&&!d.rim?.includes(v.sun128);
  const span=hit?1.57:bait?1.55:1.03;
  reward(b,e,hit?1.60:bait?1.45:1.15,span);
  if(hit){player.dashCd=min(player.dashCd,.61);z.next=max(z.next,t+1.12)}
  e.break128=max(e.break128||0,t+span)
 }
 // One manual per run. Train once or leave the crystals for healing and permanent ranks.
 const manuals={
  step:['踏雪','极限反击后，冲刺冷却最多剩 0.53 秒，1.65 秒内武功增伤 12%'],
  hold:['守拙','满 9 秒未受伤，下次受伤减轻 24%。受伤后重新计时'],
  strike:['破阵','强敌生命高于 70% 时，武功增伤 16%'],
  poison:['蚀骨','对中毒或燃烧目标，武功增伤 13%'],
  aid:['护法','招安或傀儡多留 2 秒，有帮手时打强敌增伤 10%'],
  risk:['搏命','生命低于 40% 时，武功增伤 22%']
 };
 function offer(items){
  if(!run||Mind127.off||run.practice129||battle?.twin||gF()<4)return;
  const keys=Object.keys(manuals),i=((gF()-4+(run.shopRr||0))%3)*2;
  for(const id of keys.slice(i,i+2)){
   const [name,effect]=manuals[id],d=effect+'。本局只能修一本';
   items.push({ik:'shop_book',ic:'诀',n:'心诀 · '+name,d,p:86,manual129:id,
    unavailable:()=>!!run.practice129,
    now128:()=>run.practice129?'已修「'+manuals[run.practice129][0]+'」，本局不能改修':d,
    a:()=>{if(!run.practice129)run.practice129=id}})
  }
 }
 function book(){
  const chosen=manuals[run?.practice129];
  if(!run||Mind127.off)return '';
  const desc=chosen?'<b>'+chosen[0]+'</b>　'+chosen[1]:'商队每次摆两本心诀，买一本用到本局结束。也可以把晶石留给精修和补药。';
  return '<details class="plan128"><summary>心诀 · '+(chosen?chosen[0]:'尚未修习')+'</summary><small>'+desc+'<br>强敌收招后的增伤取最高一档。躲开整套 +15%，打断 +35%，引招撞机关或误伤同伴 +45%，极限闪过最后一击 +60%，还能震退身边杂兵。</small></details>'
 }
 function bonus(b,e){
  if(!on(b)||!run.practice129)return 1;
  switch(run.practice129){
   case 'step':return b.duel129?.reward>b.time?1.12:1;
   case 'strike':return (e.big||e.champ||e.rvId)&&e.hp>e.maxHp*.7?1.16:1;
   case 'poison':return e.poT>0||e.buT>0?1.13:1;
   case 'risk':return run.hp<S.maxHp*.4?1.22:1;
   case 'aid':return (e.big||e.champ||e.rvId)&&(b.a84?.team?.length||b.enemies.some(x=>x.charmT>0&&alive(x)))?1.10:1;
   default:return 1
  }
 }
 function reduce(b,v){
  if(v<=0||!on(b)||run.practice129!=='hold')return v;
  const d=data(b),t=b.time;
  if(t-max(d.used||0,b.lastHurtT||0)<9)return v;
  d.used=t;puff(player.x,player.y,5,'#8beecd',70,2,.2);return max(1,round(v*.76))
 }
 return {restTalent,factor,scale,on,read,leading,fence,note,remember,join,sidestep,combo,finish,impact,grade,move,swallow,over,
  late,chief,tower,punish4,finale,punish5,offer,book,bonus,reduce}
})();
