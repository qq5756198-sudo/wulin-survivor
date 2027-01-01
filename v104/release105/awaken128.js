// V128 · 强敌觉醒。只读已有的武功和遗物。所有出招、护盾和计时都随本场销毁。
const Awake128=(()=>{
 'use strict';
 const {min,max,sin,cos,hypot,atan2,PI,round,abs}=Math;
 const on=b=>!!run&&!Mind127.off&&!!b&&b.floor>3&&!b.open78&&!b.first81&&!b.trial88&&!b.scene78;
 const live=e=>e&&!e.dead&&e.hp>0;
 const pt=o=>({x:o.x,y:o.y}),dist=(a,b)=>hypot(a.x-b.x,a.y-b.y),dir=(a,b)=>atan2(b.y-a.y,b.x-a.x);
 const at=(p,a,d)=>({x:p.x+cos(a)*d,y:p.y+sin(a)*d});
 const cap=(x,a,b)=>max(a,min(b,x)),clamp01=u=>cap(u,0,1);
 const dot=(p,r)=>({...pt(p),r}),lane=(a,b,r,k=0)=>({track:Ink104.path(a,b,k),r});
 const red='#ff7158',gold='#ffdc87',jade='#6bffe3',dim='#211527';
 const mob=e=>live(e)&&!e.ally128&&!(e.charmT>0)&&Mind127.plain(e);
 const able=e=>mob(e)&&!(e.frozenT>0||e.stunT>0||e.fearT>0||e.confT>0||e.prime>0);
 const screen=e=>abs(e.x-cam.x)<VW/2-5&&abs(e.y-cam.y)<VH/2-5;
 const data=b=>b.awake128??={next:2.6,orders:0,still:0,spin:0,cmdAt:3,fx:[],pulses:0,marks:0};
 const touched=(marks,o)=>marks.some(m=>Hunt120.touches(m,o));
 const safe=(b,t=b.time)=>b.mind127?.ease>t||run.hp<S.maxHp*.2||b.lastHurtT>t-.85;
 const bossBound=e=>e.subOn||e.shield||e.kneel||e.out||e.inv7>0||e.immune||e.stun>0||e.busy>0||e.stunT>0||e.frozenT>0;
 const blocked=b=>b.a84?.aim||b.a84?.down||b.a84?.ready||b.a84?.unseal||b.a84?.echo?.length||b.a98?.signals.some(o=>!o.fired)||b.clash87?.cast;
 function stop(b){return b.awake128?.event||b.awake128?.stop>b.time}
 function busy(b){return !!stop(b)}
 function quiet(b,e){return b.awake128?.event?.units?.includes(e)||b.awake128?.stop>b.time||b.awake128?.event?.boss}
 // Each bond belongs to its original pair and fusion. Other schools do not inherit its multiplier.
 const paths=[
  ['龙焰','liehuo','xuantie','近身 165 内增伤 12%','附火时再加 9%'],
  ['追影','shenghuo','xueyin','冲刺后 2 秒增伤 20%','延长至 3 秒'],
  ['策反','shehun','lianshi','打强敌增伤 14%','每有一个帮手再加 5%，最多 3 个'],
  ['贯心','chuanxin','yitian','对破甲目标增伤 14%','破甲时再加 9%'],
  ['回澜','ruanwei','hanyu','每 10 秒挡下 18% 单次伤害','改为 7 秒'],
  ['毒脉','duxin','yinyang','打中带毒目标增伤 16%','每 4 秒可回 1% 生命'],
  ['背水','yanjiaxin','xingsui','半血以下增伤 24%','半血以上也加 10%'],
  ['追命','jinshe','yiyan','打半血以下敌人增伤 18%','再加 10%']
 ].map(([name,a,b,desc,extra],i)=>{const fuse=V62PAIR[i],f=FUSE[fuse];return {name,items:[a,b],desc,extra,fuse,keys:[f.a,f.b]}});
 const school=Object.create(null);
 for(const q of paths)for(const k of [...q.keys,q.fuse])school[k]=q;
 const unlocked=q=>q.keys.every(k=>L(k)>=3);
 const linked=q=>q.items.some(r=>R(r));
 const rises=k=>SK[k]&&L(k)>0&&L(k)<SK[k].max&&k!=='wrench';
 const ready=()=>Object.keys(run.skills).filter(rises);
 const match=(q,k)=>q.items.some(i=>i===k||XA105[i]?.includes(k));
 function stats(){
  if(!run||Mind127.off)return;
  const menu=[];for(const p of paths)if(unlocked(p))menu.push([p,linked(p)]);
  S.paths128=Object.fromEntries(menu.map(([p,yes])=>[p.name,yes?2:1]));
  // Saturation only on the excess. One or two ordinary damage items keep their full effect.
  if(S.bossMul>1.8)S.bossMul=1.8+(S.bossMul-1.8)*.52;
  if(S.crit>1){S.critMul+=min(.35,(S.crit-1)*.55);S.crit=1}
 }
 // Only the exposed target draws automatic fire, and only within the original attack radius.
 function focus(b,x,y,reach,skip){
  if(!b?.awake128||!on(b)||b.twin||b.trial88||b.team83||b.won||b.dead)return;
  if(x!==player.x||y!==player.y)return;
  const t=b.time;
  for(const e of [b.elite,b.rival,b.boss]){
   if(!live(e)||e.immune||e.invis>0||e.subOn||e.shield||e.charmT>0||e.out||e.kneel||skip?.has(e))continue;
   const h=e.hunt120;
   if(!(e.break128>t||e.breach120>t||h?.open>t&&h.expose>=1.3))continue;
   if(h&&t>h.open-.5)continue;
   if(dist(e,player)<min(reach,386))return e
  }
 }
 function reply(b,e){
  if(!on(b)||b.twin||!b.skillT||b.won||b.dead||!live(e)||dist(e,player)>390)return;
  const z=data(b),t=b.time;
  if(t<(z.repay||0))return;
  const k=Object.keys(b.skillT).filter(k=>k!=='wrench'&&L(k)>=3&&b.skillT[k]>.3&&SK[k])
   .sort((a,b)=>L(b)-L(a))[0];
  if(k){b.skillT[k]=min(.12,b.skillT[k]);z.repay=t+3.5}
 }
 // Pull in a short continuous movement instead of popping adjacent monsters onto the caster.
 function gather(b,x,to){
  if(!on(b))return false;
  if(!mob(x)||x===to||x.m127?.lg||!able(x))return true;
  const z=data(b);
  (z.tugs??=[]).push({x,dx:(to.x-x.x)*.45,dy:(to.y-x.y)*.45,t:b.time,f:0});
  return true
 }
 function guard(b,e){
  if(!b?.awake128||!e||Mind127.off)return 1;
  const t=b.time,z=b.awake128;
  let m=e.break128>t?1.23:1;
  if(e===z.leader&&z.shell>0&&b.a98?.sky)m*=.72;
  if(e.cover128>t&&able(e.coverBy128)&&dist(e,e.coverBy128)<155)m*=.73;
  if(e.raised128>t&&cos(dir(e,player)-e.face128)>.28)m*=.68;
  return m
 }
 function reduce(b,d){
  if(d<=0||Mind127.off||!S.paths128?.回澜||b.trial88||b.v58wr||b.open78||b.time<(b.ward128||0))return d;
  b.ward128=b.time+(S.paths128.回澜===2?7:10);puff(player.x,player.y,5,jade,90,2,.18);
  return max(1,round(d*.82))
 }
 function power(b,e,k){
  if(!b||!live(e)||Mind127.off)return 1;
  const g=guard(b,e),q=school[k],v=q&&S.paths128?.[q.name];
  if(!v||b.trial88||b.v58wr||b.open78)return g;
  const t=b.time,plus=v===2;
  let bonus=0;
  switch(q.name){
   case '龙焰':if(dist(e,player)<165)bonus=.12+(plus&&e.buT>0?.09:0);break;
   case '追影':if(player.dashT>0||t-(b._guDash??-20)<(plus?3:2))bonus=.20;break;
   case '策反':if(e.big||e.rvId||e.champ){
    bonus=.14;if(plus){let n=b.a84?.team.length||0;for(const x of b.enemies)if(n<3&&x.charmT>0&&!x.dead)n++;bonus+=min(3,n)*.05}
   }break;
   case '贯心':if(e.vulnT>0)bonus=plus?.23:.14;break;
   case '毒脉':if(e.poT>0){bonus=.16;if(plus&&t>=(b.nextCure128||0)&&run.hp<S.maxHp&&run.hp>0){b.nextCure128=t+4;healAmt(max(1,round(.01*S.maxHp)))}}break;
   case '背水':bonus=run.hp<S.maxHp*.5?.24:plus?.10:0;break;
   case '追命':if(e.hp<e.maxHp*.5)bonus=plus?.28:.18;break
  }
  return g*(1+bonus)
 }
 function bag(){
  if(!run||Mind127.off||!SKILL_POOL.some(L))return '';
  const picked=paths.filter(p=>p.keys.some(L)).sort((a,b)=>Number(unlocked(b))-Number(unlocked(a)));
  const detail=q=>{
   const ok=unlocked(q),extra=linked(q);
   const names=q.keys.map(k=>esc(SK[k].n)+' '+L(k)).join(' × ');
   return '<div class="link128"><b style="color:'+(ok?jade:gold)+'">'+q.name+'　'+names+'</b><br>'+(ok?'已成 · ':'双三重 · ')+q.desc+'<br>'+q.items.map(k=>esc(RELICS[k].n)).join(' / ')+' 任一'+(ok&&extra?' ✓':'')+' · '+q.extra+'</div>'
  };
  return '<details class="plan128"><summary>武学搭配　'+(picked.filter(unlocked).map(p=>p.name).join(' · ')||'查看搭配')+'</summary><small>两门各三重生效，五重可合招。搭配增伤只作用于本组武功与合招。强敌露出破绽时，武功会优先瞄准他。闪过最后一击反打，可提前使出一门三重以上武功。对强敌倍率超过 1.8 的部分保留 52%。</small>'+picked.map(detail).join('')+'</details>'
 }
 function deal(list){
  if(!on(battle)||run.level<4)return list;
  const f=list.filter(o=>o.t==='fuse'),rest=list.filter(o=>o.t!=='fuse');
  const statIds=['armor','dmg','maxhp','speed','area',...(S.cd>.46?['cd']:[]),...(S.crit<.99?['crit']:[])];
  for(const o of rest)if(o.t==='stat'&&(o.k==='cd'&&S.cd<=.46||o.k==='crit'&&S.crit>=.99)){
   const spare=statIds.filter(k=>!rest.some(x=>x.k===k));if(spare.length)o.k=pick(spare)
  }
  const proposed=new Set(list.map(o=>o.k)),own=ready().filter(k=>!proposed.has(k));
  const choose=(t,k)=>{if(k&&!proposed.has(k)){proposed.add(k);rest.unshift({t,k})}};
  if(!rest.some(o=>o.t==='up')&&own.length)choose('up',pick(own));
  // Never crowd out an existing fusion or a non-skill option.
  const slot=rest.findIndex((o,i)=>i>0&&o.t==='new');
  if(slot>=0&&(run.level%3===0||run.level%5===0)){
   const missing=paths.flatMap(q=>q.keys.filter(k=>!L(k)&&!proposed.has(k)&&L(q.keys.find(x=>x!==k))>=2));
   if(missing.length)rest[slot]={t:'new',k:pick(missing)}
  }
  const out=rest.slice(0,3-f.length);
  if(!out.some(o=>o.t==='stat')&&rest.some(o=>o.t==='stat')&&out.length>1)out[out.length-1]=rest.find(o=>o.t==='stat');
  if(out.length>1&&out[0].t==='up'&&out.every(o=>o.t==='up')&&run.level%2===0)out[out.length-1]={t:'stat',k:pick(statIds)};
  return out.concat(f)
 }
 function explain(list){
  if(!on(battle))return list;
  for(const o of list){
   delete o.rec;
   const q=school[o.k];if(!q||o.t==='fuse'||q.fuse===o.k)continue;
   const k=q.keys.find(k=>k!==o.k),a=L(o.k),b=L(k);
   const what=b>=3&&a===2?'此重激活':unlocked(q)?'已成':'双三重';
   o.why=q.name+' · '+SK[k].n+' '+b+'重 · '+what+'，'+q.desc+(linked(q)?'。遗物加成 · '+q.extra:'')+(a>=4&&b>=5?'。下次可合招':'')
  }
  return list
 }
 function stock(pool){
  if(!run||Mind127.off||!SKILL_POOL.some(L))return pool.slice(0,2);
  const fit=paths.filter(q=>q.keys.some(k=>L(k)>=2)&&!linked(q));
  const one=pool.find(k=>fit.some(q=>match(q,k)));
  return one?[one,pool.find(k=>k!==one)].filter(Boolean):pool.slice(0,2)
 }
 function shelf(items){
  if(!run||Mind127.off||!SKILL_POOL.some(L))return;
  const known=ready().sort((a,b)=>L(b)-L(a)),p=items.find(o=>o.ik==='shop_page'&&o.n==='推演残页');
  if(p&&known.length){
   const k=known[(run._rrPos===run.pos?run.shopRr||0:0)%known.length];
   p.n='精修 · '+SK[k].n;p.d=L(k)+' 重升至 '+(L(k)+1)+' 重';p.p=L(k)>=4?105:80;
   p.a=()=>gainSkill(k,true);p.unavailable=()=>!rises(k);p.now128=()=>rises(k)?L(k)+' 重升至 '+(L(k)+1)+' 重':'已满重'
  }
  for(const o of items){
   if(!o.relic)continue;
   const q=paths.find(p=>match(p,o.ik)&&p.keys.some(L));if(!q)continue;
   o.d+='。'+q.name+(linked(q)?'已有同类，不叠加':(unlocked(q)?' · ':'双三重 · ')+q.extra);
  }
  if(run.rerolls<=1)items.push({ik:'shop_page',ic:'页',n:'留一手',d:'下一次升级时可以多换一批，未用可保留',p:44,a:()=>{run.rerolls=(run.rerolls||0)+1},unavailable:()=>run.rerolls>=2})
 }
 function tower(i,rating){
  // A bounded curve fixed by floor. A good build should shorten the fight.
  const baseline=[16300,17000,18400,19200,20000,20900,22100,23700,25500][i];
  return baseline*cap(.82+rating*.072,.81,1.10)
 }

 // One extra telegraph per screen. The red shape doubles as the hit test.
 function queue(b,kind,source,marks,sec,power,options={}){
  const z=data(b);if(z.event||!live(source)||!marks.length)return;
  const ev=z.event={kind,source,marks,start:b.time,end:b.time+sec,power,...options};
  z.orders++;return ev
 }
 const within=(o,p,d)=>dist(o,p)<d;
 function plan(b,m,guns,foes){
  if(!on(b)||b.twin||b.team83||b.kind==='boss'||b.a84)return;
  const t=b.time,z=data(b),p=player;
  z.still=m.v<27?z.still+.25:0;
  z.spin=abs(m.w)>.48&&m.v>85&&m.sure>.58?z.spin+.25:0;
  if(z.commander&&!able(z.commander)){
   z.commander=null;z.cmdAt=t+5;m.mass=null;m.rush=-1;m.wall=null;m.lgNext=max(m.lgNext,t+.7);
   for(const x of z.squad||[])if(able(x)){x.stunT=max(x.stunT||0,.54);x.raised128=x.cover128=0}
   z.squad=[]
  }
  if(m.big||m.aim||safe(b)||stop(b)||b.hunt120?.wind||t-m.dashAt<1.4)return;
  const shield=foes.find(e=>e.type==='shell'&&able(e)&&screen(e)&&e.m127.role!=='wall'&&e.m127.d<285);
  if(shield){
   const gun=guns.find(e=>able(e)&&dist(e,shield)<150);
   if(gun){gun.cover128=t+.38;gun.coverBy128=shield;shield.raised128=t+.38;shield.face128=dir(shield,p)}
  }
  if(!z.commander&&foes.length>=7&&t>=z.cmdAt){
   const leader=foes.find(e=>e.pack120?.special&&e.pack120.kind!=='host'&&able(e)&&e.m127.role!=='wall'&&screen(e));
   if(leader){z.commander=leader;z.squad=foes.filter(x=>x!==leader&&x.type==='swarm'&&able(x)&&!x.m127.lg&&dist(x,leader)<280).slice(0,4)}
  }
  if(z.commander){
   const front=dir(z.commander,p);
   for(const [i,x] of z.squad.entries()){
    if(!able(x)||x.m127.lg||x.m127.role==='wall'||x.m127.d<100)continue;
    const q=at(p,front+PI+(i%2?1:-1)*(.68+.36*(i>>1)),95);
    x.m127.x=q.x;x.m127.y=q.y
   }
  }
  if(t<z.next||m.live.length>1||m.rush>t)return;
  const shot=guns.filter(e=>able(e)&&screen(e)&&e.m127.d>97&&!e.red81).slice(0,2);
  const spear=foes.find(e=>able(e)&&screen(e)&&e.type==='swarm'&&!e.m127.lg&&e.m127.d>94&&e.m127.d<256&&(!shield||dist(shield,e)<161)&&e.m127.role!=='wall'&&e.pack120?.kind!=='host');
  const lead=pt(Mind127.ahead(m,z.spin>=1.5?.76:.46));
  let ev;
  if(z.still>=2.25&&shot.length){
   const lines=shot.map(x=>lane(x,at(p,dir(x,p),60),20));
   ev=queue(b,'volley',shot[0],lines,1.02,shot[0].dmg,{units:shot})
  }else if(shield&&shield.m127.d>111&&(!spear||z.orders%2)){
   const end=at(lead,dir(shield,lead),70);
   ev=queue(b,'ram',shield,[lane(shield,end,35)],1.04,shield.dmg,{units:[shield]})
  }else if(spear&&(shield||z.still>=2||z.spin>=1.5)){
   const to=at(lead,dir(spear,lead),56);
   ev=queue(b,'spear',spear,[lane(spear,to,24)],.89,spear.dmg*1.2,{units:[spear],shield});
  }else if(shot.length&&z.spin>=1.5){
   ev=queue(b,'volley',shot[0],[lane(shot[0],at(lead,dir(shot[0],lead),54),21)],.94,shot[0].dmg,{units:[shot[0]]})
  }
  if(ev){z.next=t+(b.kind==='elite'?8.4:6.35);for(const u of ev.units){u.shootT=max(1.6,u.shootT||0);u.m127.cd=t+1.7}}
 }
 function brace(b,e){
  const z=b.awake128,ev=z?.event;
  if(!z)return false;
  if(e.exhaust128>b.time||ev?.units?.includes(e)){
   e.vx=e.vy=0;return true
  }
  return false
 }
 function friendly(b,source,marks,amount,force=0){
  for(const o of b.enemies.slice()){
   if(o===source||!mob(o)||!touched(marks,o)||b.won||b.dead)continue;
   if(force){const a=dir(source,o);o.kbx=cos(a)*force;o.kby=sin(a)*force}
   rawDmg(o,max(2,o.maxHp*amount),gold)
  }
 }
 function blast(b,e){
  if(!on(b)||!e||b.blast128||b.team83||b.a84||b.twin)return;
  b.blast128=true;
  try{friendly(b,e,[dot(e,80)],.46,310)}finally{b.blast128=false}
 }
 function resolve(b,z,v,t){
  const e=v.source,p=player;
  if(v.units){
   v.marks=v.marks.filter((x,i)=>able(v.units[i])&&screen(v.units[i])&&dist(v.units[i],x.track[0])<46);
   if(!v.marks.length)return
  }
  if(v.kind==='edict'){
   if(dist(p,v.refuge)<=v.refuge.r){e.break128=t+1.65;puff(p.x,p.y,9,jade,120,2,.24)}
   else hurt(v.power,'area',e,'阶级审判','看准青色圈，站进圈内避开审判。')
  }else{
   const hit=touched(v.marks,p);
   if(hit)hurt(round(min(v.power,S.maxHp*(v.boss?.23:.13))),'area',e,v.boss?e.name:'合击','亮红就换向，错开后回身反打。');
   if(b.dead||b.won||battle!==b)return;
   if(v.kind==='ram'||v.kind==='spear'){
    friendly(b,e,v.marks,v.kind==='ram'?1.2:.55,390);
    e.exhaust128=t+.78;
    if(v.kind==='ram'&&able(e)){
     z.ram={e,track:v.marks[0].track,t};e.raised128=0;e.face128=dir(e,p)
    }
   }
   if(v.boss){
    if(!hit||p.dashT>0){if(hit&&p.dashT>0)reply(b,e);e.break128=t+(v.phase===3?2.1:1.32);b.returns128=(b.returns128||0)+1}
    if(v.phase===2&&v.second&&!safe(b)){
     z.follow={e,to:v.second,time:t+.27,id:v.id};z.stop=t+.32
    }
   }
  }
  z.fx.push({t,marks:v.marks});z.stop=t+(v.boss?.7:.46);
  sfx(v.boss?'palm':'dash')
 }
 // First signature can come sooner only if the enemy is about to melt. No armour or health gate.
 function rally(b,e,h){
  if(!on(b)||b.twin||h.casts||h.cast||run.hp<S.maxHp*.5||safe(b)||b.time<h.arrive+.2||b.time>h.arrive+1.7)return;
  if(e.hp>e.maxHp*.78||sensitive(b,h)||run.act>2)return;
  h.firstPressure=true;e.v55T=min(.10,e.v55T)
 }
 const sensitive=(b,h)=>['flamer','yan','priest','mirr','lanpo'].includes(h.id);
 function aim(b,e,h,c,p){
  const m=b.mind127,t=b.time;
  if(!h.firstPressure||!c.heavy||h.learn.length||h.casts!==1||c.index||!m||b.twin||safe(b)||run.act>=3||m.v<100||m.sure<.65||t-m.dashAt<1.4||b.hunt120.readUntil>t||sensitive(b,h))return;
  b.hunt120.readUntil=t+7;return pt(Mind127.ahead(m,.68))
 }
 function noteSkill(k){const b=battle;if(on(b)&&SK[k]&&k!=='wrench')b.mirror128=k}
 function style(b,e,h,c,w){
  if(!on(b)||!c.heavy)return;
  const j=c.index,id=h.id,t=b.time,p=player,a=dir(e,p),q=pt(p),s=c.side;
  if(sensitive(b,h))w.sec+=.08;
  if(id==='mantis'&&w.last){
   const pins=c.pins||[];
   const i=w.move.findIndex((x,i)=>i>1&&dist(x,e)>50&&pins.some(y=>dist(x,y)<42));
   if(i>=0){const short=w.move.slice(0,i+1);w.marks[0].track=w.move=short;w.crash=true;w.dmg=.7}
  }
  if(id==='flamer'){
   // First plant three embers, then aim a charge. Its own track sweeps every ember it crosses.
   if(!j){
    c.fires=[-1,0,1].map(i=>dot(at(q,a+.19*s,i*73),48));
    w.marks=[dot(q,111)];w.sec=1.06;w.last=false;
   }else if(j===1){
    w.move=Ink104.path(e,at(q,a,72),13*s);w.marks=[{track:w.move,r:34}];
    w.last=false;w.trick='dash';w.sec=.95;w.dmg=.72
   }else{
    w.marks=[dot(e,94),...c.fires.map(f=>dot(f,72))];w.last=true;w.sec=1.03;w.dmg=.87
   }
  }
  if(id==='mirr'&&j===1){
   const k=c.copy=b.mirror128||'dugu',f=FUSE[k]?.a||k,o=w.portal=at(q,a+PI*.62*s,158),g=dir(o,q);
   w.decoys=[o];w.sec=1.03;w.dmg=.85;
   if(['tanzhi','liumai','yiyang'].includes(f))w.marks=[-.24,.24].map(r=>lane(o,at(o,g+r,358),19));
   else if(['hama','anran','qiankun','taiji','jiuyang','yunv'].includes(f))w.marks=[dot(q,96)];
   else if(['xianglong','jiuyin','xixing','zhemei'].includes(f))w.marks=[lane(o,at(q,g,97),35,28*s)];
   else w.marks=[lane(at(q,g-PI/2,132),at(q,g+PI/2,132),36,18*s)]
  }
  if(h.rv){
   const times=e.rvM||0;
   if(!j&&times>=2)c.pin=pt(q);
   if(!j&&id==='ting'&&times>=4&&!safe(b)){w.marks.push(dot(at(q,a+PI/2,139*s),57));w.sec+=.23}
   if(j===1&&times>=2&&w.marks.length<=2&&!safe(b)&&id!=='yan'&&id!=='lanpo'){
    if(id==='ting'){
     w.marks=w.marks.slice(0,1);
     const old=c.first;
     if(dist(old,e)>90)w.marks.push(lane(e,old,17,10*s));
     if(times>=3){w.decoys=[at(e,a+1.28*s,109)];w.fake=true;w.sec+=.18}
    }else if(times>=3&&h.learn.length){w.fake=true;w.sec+=.15}
   }
  }
  if(id==='bheng'&&!j)w.sec=1.04;
  if(id==='bheng'&&j&&c.well){w.marks.push(dot(c.well,66));w.sec=1.06}
  if(w.last&&(b.mind127?.ease>t||run.hp<S.maxHp*.2)){w.sec+=.15}
 }
 function impact(b,e,h,c,w,hit){
  if(!on(b)||!c.heavy)return;
  if(h.id==='mantis'&&!w.last){const x=Ink104.at(w.marks[0].track,c.index?.72:.5);(c.pins??=[]).push(pt(x))}
  if(h.id==='flamer'&&w.move)c.fires=c.fires.filter(x=>!Ink104.inside(w.move,x,61));
  if(h.id==='mirr'&&c.index===1)friendly(b,e,w.marks,.8,190);
  if(h.id==='bheng'&&!c.index)c.well=pt(w.marks[0]);
  if(h.id==='bheng'&&w.last)friendly(b,e,[dot(c.well,100)],.8,120);
  if(h.id==='ting'&&w.last&&(e.rvM||0)>=2)friendly(b,e,w.marks,.72,125);
  if(h.id==='mantis'&&w.crash)friendly(b,e,w.marks,1,278);
  else if(!hit&&w.last&&!h.rv&&!w.ram&&!w.bomb&&h.id!=='bheng')friendly(b,e,w.marks,.48,180)
 }
 function release(b,e,h,c,broken){
  if(!on(b))return;
  const z=data(b),t=b.time;
  if(sensitive(b,h)||safe(b))b.hunt120.free=max(b.hunt120.free,t+1.52);
  z.stop=max(z.stop||0,t+(sensitive(b,h)?1.18:.69));
  if(c.riposte&&!broken)reply(b,e);
  if(!broken&&h.id==='flamer'&&!c.fires?.length){h.expose=1.5;h.open=t+1.9}
 }
 function well(b,c,dt){
  const q=c.well;if(!q||c.beat?.fired!=null)return;
  const pull=(v,sp)=>{const d=dist(v,q);if(d>=260||d<30)return;const k=min(d-30,sp*dt*(1-d/325))/d;v.x+=(q.x-v.x)*k;v.y+=(q.y-v.y)*k};
  if(!(player.dashT>0)&&!Elite114.pullImmune(b.elite))pull(player,48);
  for(const x of b.enemies)if(able(x)&&!x.m127?.lg)pull(x,214);
  for(const x of b.ebul)if(!x.own&&!x.swallow128){pull(x,300);if(dist(x,q)<36){x.swallow128=true;x.life=0}}
  b.ebul=b.ebul.filter(x=>!x.swallow128)
 }

 // Nine bosses, nine silhouettes. Shared 70/35% escalation adds one counterable pattern.
 function boss(b,z,e,t){
  if(!live(e)||b.a84||b.twin||b.team83||b.kind!=='boss'||bossBound(e)||e.warp||e.chg||e.claw||blocked(b)||safe(b)||stop(b))return;
  const p=player,phase=e.hp<=e.maxHp*.35?3:e.hp<=e.maxHp*.7?2:1;
  if(b.lasers.length||b.v55?.some(o=>o.own===e)||b.v55q?.length||b.ebul.filter(x=>!x.own&&dist(x,p)<180).length>5)return;
  const id=e.b3||e.bx||bPick(run.act)||(run.act===1?'jianhun':'gesa');
  if(z.follow&&t>=z.follow.time){
   const q=z.follow;z.follow=null;
   if(q.e===e&&t-q.time<.92&&dist(p,q.to)<270){
    queue(b,'after',e,[dot(q.to,73)],.96,e.adm||e.dmg||24,{boss:true,phase:1,id});return
   }
  }
  if(t<z.next||phase===z.phase&&t<z.nextBoss)return;
  const angle=dir(e,p),q=pt(p),side=z.orders%2?-1:1;
  const marks=[],r=phase===3?32:25;
  const arc=(a,len,w,curve=0)=>marks.push(lane(at(q,a,-len),at(q,a,len),w,curve));
  const pair=(a,d,size)=>{for(const s of [-1,1])marks.push(dot(at(q,a,s*d),size))};
  switch(id){
   case 'queen':pair(angle+PI/2,103,66);marks.push(dot(q,49));break;
   case 'capt':arc(angle+PI/2,233,r,22*side);if(phase>1)marks.push(dot(at(q,angle,130),58));break;
   case 'gesa':marks.push(lane(e,at(q,angle,100),r+10,25*side));break;
   case 'flame':marks.push({...dot(q,166),inner:82});if(phase>1)marks.push(dot(q,26));break;
   case 'zero':arc(0,245,r);if(phase>1)arc(PI/2,231,r);break;
   case 'lingkong':arc(angle+.65,224,r,-26);if(phase>1)arc(angle-.65,215,r,26);break;
   case 'tianmo':marks.push(dot(q,86));if(phase>1&&z.oldPos&&dist(q,z.oldPos)>143)marks.push(dot(z.oldPos,78));break;
   case 'moheng':marks.push(dot(q,86));pair(angle,166,56);break;
   default:arc(angle,255,r+5);if(phase>1)marks.push(dot(at(q,angle+PI/2,116*side),62))
  }
  if(phase===3&&marks.length===1)marks.push(dot(at(q,angle+PI/2,116*side),57));
  z.phase=phase;z.next=t+4.5;z.nextBoss=t+(phase===3?7.9:9.8);z.oldPos=q;z.phases=(z.phases||0)|(1<<phase);
  queue(b,'chief',e,marks,phase===3?1.12:1.24,(e.adm||e.dmg||22)*.94,{boss:true,phase,id,second:phase===2?q:null});
  // Keep the original identity moves; give their clocks room around the locked mark.
  if(e.patT!=null)e.patT=max(e.patT,1.65);
  for(const m of [e._bk,e._b3])if(m?.atk!=null)m.atk=max(2.1,m.atk);
  if(e.v55T!=null)e.v55T=max(e.v55T,2.4)
 }
 function fourth(b,w,k){
  if(!on(b))return;
  const s=b.a84,i=s.i,e=s.e,p=player,u=e.hp/e.maxHp,phase=u>.70?1:u>.35?2:3;
  const z=data(b),t=b.time;
  z.phase=phase;w.a128=phase;
  // Every projected line is bent by plan4 only AFTER this pass.
  if((i===0||i===5)&&phase>=2&&s.chain===(i===0?1:2)){
   const a=w.a+(s.turn%2?1:-1)*.74;
   if(w.haz.length===1)w.haz.push({...pt(e),a,len:min(399,w.len*.9),w:23});
   w.end=max(w.end,t+.96);
  }
  if(i===4&&phase>=2&&!s.goal){
   if(k%2===0)w.haz.splice(phase===2?1:3,1);
   if(phase===3&&k%2)w.haz.push(dot(p,77))
  }
  if(i===8&&phase>=2&&!w.safe){
   if(w.haz.length===1&&z.last4&&dist(p,z.last4)>167)w.haz.push(dot(z.last4,85));
   if(w.haz.length===5){w.haz.splice(phase===2?1:3,1);if(phase===3)w.haz.push(dot(p,66))}
  }
  if(i===3&&phase===3&&w.haz.length>5)w.haz.splice(2,1);
  if(i===7&&s.goal?.kind==='lock'&&phase>1)w.haz=w.haz.filter(o=>o.r==null||dist(o,s.goal)>s.goal.r+o.r);
  if(!w.haz.length)w.haz.push(dot(e,68));
  if(safe(b))w.end+=.2;
  z.last4=pt(p)
 }
 function reverse4(b,w,struck,good){
  if(!on(b))return;
  const t=b.time,s=b.a84,e=s.e,z=data(b);
  const perfect=player.inv>0&&player.dashT>0&&struck;
  if(struck&&!perfect){s.next=max(s.next,t+1.73);z.stop=t+1.2;return}
  if(w.rush&&s.chain>1)return;
  if(perfect||good||dist(player,e)<175||s.i===8||s.i===4){
   e.breach120=t+(w.a128===3?1.83:1.29);z.stop=t+.8;
   if(!s.echo.length)s.rest=max(s.rest,t+.79);
   if(perfect){reply(b,e);b.returns128=(b.returns128||0)+1;player.dashCd=min(player.dashCd,.5)}
  }
 }
 // Final trial: claim sanctuary, break the conscription tether, then turn a sun against its owner.
 function change(b){
  if(!on(b))return;
  const d=data(b);d.event=null;d.tether=null;d.shell=0;d.stop=0;d.rim=null;d.final=0;d.rite=0;d.counter=null;
  b.a84.e.break128=0
 }
 function revolt(b,o){
  if(!on(b))return;
  const d=data(b),z=b.a98;
  d.shell=0;
  if(d.tether?.o===o){
   d.rescued=(d.rescued||0)+1;
   if(d.rescued<=2)Act84.addAlly(b.a84,'解印禁军','r_ting',o.x,o.y);
   d.tether=null;player.inv=max(player.inv,1.05);sfx('lv')
  }
  if(z.stolen>=7){d.tether=null;d.shell=0}
 }
 function fifth(b,z,n,warn,line,fan,point){
  if(!on(b))return false;
  const s=b.a84,e=s.e,p=player,t=b.time,D=e.dmg,d=data(b),a=dir(e,p);
  if(!z.white){
   if(z.shadow){
    if(z.phase>=2&&n%4===2&&z.trail.length){
     const q=z.trail[0];warn(b,e,q,85,D,1.04);
     if(dist(q,p)>145)warn(b,q,p,23,D,1.05,'line',.25);
     z.next=t+2.21;return true
    }
    return false
   }
   if(n%4!==2||safe(b)||z.key==='hold')return false;
   const opening=()=>{z.next=t+2.04;return true};
   if(z.key==='gun'){
    const gun=z.objs.find(x=>live(x)&&dist(x,p)>118);
    if(gun){warn(b,gun,p,27,D,.99,'line');warn(b,e,gun,55,D,1.05,'circle',.29);return opening()}
   }
   if(z.key==='court'||z.key==='cages'||z.key==='archive'){
    const o=z.objs.find(x=>!x.got&&!x.dead);
    if(o){for(const i of [-1,1])warn(b,e,point(a+PI/2,i*139,o),67,D,1.1);return opening()}
   }
   if(z.key==='convoy'||z.key==='guards'){
    const to=d.old5||pt(p);warn(b,e,to,72,D,.93);d.old5=pt(p);
    if(dist(p,to)>139)warn(b,to,p,24,D,1.16,'line');return opening()
   }
   return false
  }
  d.leader=e;
  if(z.phase===1&&!d.event&&d.rite!==1&&!(z.signals.some(o=>!o.fired))){
   d.rite=1;
   const q=at(p,dir(p,{x:0,y:0})+(p.y>0?.48:-.48),126);
   const refuge={x:cap(q.x,-289,289),y:cap(q.y,-151,151),r:78};
   e.v55T=max(e.v55T||0,3.4);
   queue(b,'edict',e,[dot(p,1)],2.12,round(D*.91),{refuge});
   s.rest=t+2.16;z.next=t+2.89;return true
  }
  if(z.sky){
   if(!d.tether&&t>=(d.bindAt||0)){
    const left=z.suns.filter(o=>!o.got).sort((x,y)=>dist(p,x)-dist(p,y));
    if(left.length){d.tether={o:left[min(1,left.length-1)],start:t,end:t+3.25};d.bindAt=t+4}
   }
   if(n%2===0){
    const o=z.suns.find(q=>!q.got&&q!==d.tether?.o);
    if(o)warn(b,e,o,73,D*.88,.98);
    else line(b,a,18,D,1.1);
    z.next=t+2.25;return true
   }
   return false
  }
  if(z.phase===3){
   // A closing outer arc always leaves a broad central lane. The next fist can break a sun.
   if(!d.rim)d.rim=z.suns.map(o=>({...pt(o),n:o.n}));
   if(n%3===0&&d.rim.length){
    const q=d.rim.reduce((x,y)=>dist(x,p)<dist(y,p)?x:y);
    warn(b,e,p,108,D*1.12,1.12);const v=z.signals.at(-1);v.sun128=q;
    d.counter={o:q,v};z.next=t+1.82;d.final=(d.final||0)+1;return true
   }
   if(n%3===1&&d.rim.length){
    const r=60+min(27,d.final*6);
    for(const o of d.rim)warn(b,e,o,r,D*.84,1.16);
    z.next=t+1.9;return true
   }
  }
  return false
 }
 function reverse5(b,v,hit){
  if(!on(b))return;
  const z=b.a98,d=data(b),t=b.time,e=b.a84.e;
  if(hit){d.stop=t+1.3;z.next=max(z.next,t+1.10)}
  if(v.sun128){
   d.counter=null;
   if(dist(v.to,v.sun128)<=v.r+32&&(!hit||player.dashT>0)){
    d.rim=d.rim.filter(x=>x!==v.sun128);puff(v.sun128.x,v.sun128.y,14,gold,175,3,.45);
    reply(b,e);e.break128=t+1.55;b.a84.rest=t+1;z.next=max(z.next,t+1.7);
    rawDmg(e,e.maxHp*.023,gold)
   }
  }else if(z.shadow&&!hit&&z.phase===3&&!z.signals.some(o=>!o.fired))e.break128=t+1.08
 }
 function step(b,dt){
  if(!on(b)||b.team83)return;
  const z=data(b),t=b.time;
  if(z.last===t)return;
  const delta=min(.075,max(0,t-(z.last??t-dt)));z.last=t;
  if(z.fx.length)z.fx=z.fx.filter(o=>t-o.t<.29);
  if(z.tugs?.length)z.tugs=z.tugs.filter(q=>{
   if(!able(q.x)||q.x.m127?.lg)return false;
   const u=clamp01((t-q.t)/.33),v=u*u*(3-2*u);
   q.x.x+=q.dx*(v-q.f);q.x.y+=q.dy*(v-q.f);q.f=v;return u<1
  });
  if(z.ram){
   const {e,t:at,track}=z.ram;
   if(!able(e)||t-at>.25)z.ram=null;
   else {const q=Ink104.at(track,(t-at)/.25);e.x=q.x;e.y=q.y}
  }
  const h=b.elite?.hunt120;
  if(h?.id==='bheng'&&h.cast?.well&&live(b.elite))well(b,h.cast,delta);
  if(z.tether){
   if(!b.a98?.sky||z.tether.o.got)z.tether=null;
   else if(t>=z.tether.end){
    const o=z.tether.o;z.shell=t+3;z.tether=null;
    b.a84.flash.push({a:pt(o),z:pt(b.a84.e),t,col:red,w:4});puff(o.x,o.y,9,red,92,2,.2)
   }
  }
  if(z.shell&&t>=z.shell)z.shell=0;
  const ev=z.event;
  if(ev){
   if(!live(ev.source)||ev.units&&(!able(ev.source)||b.hunt120?.lead)||ev.boss&&bossBound(ev.source))z.event=null;
   else if(t>=ev.end){z.event=null;resolve(b,z,ev,t)}
  }
  if(!b.won&&!b.dead&&battle===b&&b.boss&&!b.a84)boss(b,z,b.boss,t)
 }

 function ring(g,o,r,col,width=2,u=1,fill=null){
  g.beginPath();g.arc(o.x,o.y,max(.1,r),-PI/2,2*PI*clamp01(u)-PI/2);
  if(fill){g.fillStyle=fill;g.fill()}g.lineWidth=width;g.strokeStyle=col;g.stroke()
 }
 function beam(g,a,c,col,w=2){
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(c.x,c.y);g.strokeStyle=col;g.lineWidth=w;g.stroke()
 }
 function trail(g,m,u,flash=false){
  if(!m.track){
   ring(g,m,m.r,flash?gold:red,2.2,1,flash?null:'#ed423018');
   if(m.inner){ring(g,m,m.inner,jade,2.5,1,'#1130479c')}
   ring(g,m,m.r+3,'#ffe4b5',3,u);return
  }
  const p=m.track;
  g.beginPath();g.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length;i++)g.lineTo(p[i].x,p[i].y);
  for(const [r,c] of [[m.r*2+4,flash?gold:red],[m.r*2,flash?'#ffd997':'#512034'],[2+u*4,flash?'#fff7d9':'#ffac85']]){
   g.strokeStyle=c;g.lineWidth=r;g.stroke()
  }
  const q=Ink104.at(p,u);ring(g,q,5,gold,2)
 }
 function draw(g,b,t,low){
  const z=b.awake128;if(!z||!on(b))return;
  g.save();g.lineCap='round';g.lineJoin='round';
  try{
   const v=z.event;
   if(v){
    const u=clamp01((t-v.start)/(v.end-v.start));
    if(v.kind==='edict'){
     const q=v.refuge;
     g.fillStyle='#cf274024';g.beginPath();g.rect(-371,-226,742,452);g.arc(q.x,q.y,q.r,0,2*PI,true);g.fill('evenodd');
     ring(g,q,q.r,jade,4,1,'#225c5655');ring(g,q,q.r+6,gold,4,u);
     for(let j=0;j<6;j++){const a=t*.4+j*PI/3;beam(g,at(q,a,q.r-8),at(q,a,q.r-22),jade,3)}
    }else{
     g.globalAlpha*=.73+.23*u;
     for(const m of v.marks)trail(g,m,u)
    }
   }
   for(const x of z.fx){g.save();g.globalAlpha*=clamp01(1-(t-x.t)/.29)*.69;for(const m of x.marks)if(m.r>1)trail(g,m,1,true);g.restore()}
   const c=b.elite?.hunt120?.cast;
   if(c?.heavy&&live(b.elite)){
    for(const x of c.pins||[]){ring(g,x,21,gold,2);Ink104.shard(g,x.x,x.y,-PI*.48,25,8,'#fff0cd')}
    if(c.fires&&c.index<2)for(const x of c.fires){ring(g,x,39,'#ff993c',2,1,'#ed67312b');Ink104.shard(g,x.x,x.y,-PI*.48,19,7,'#ff953a')}
    if(c.well){ring(g,c.well,62,'#b48cff',4,1,'#21172c99');for(let j=0;j<3;j++){const a=t*2+j*PI*2/3;beam(g,at(c.well,a,94),at(c.well,a+.41,42),'#d2aeff',3)}}
    if(c.pin)ring(g,c.pin,14,gold,2);
   }
   if(z.rim)for(const x of z.rim){ring(g,x,24,gold,2,1,'#ed801b46');ring(g,x,14,'#ffe4ad',3)}
   if(z.counter){const o=z.counter.o;beam(g,o,z.counter.v.to,gold,2);ring(g,o,33,jade,3)}
  }finally{g.restore()}
 }
 function over(g,b,t,low){
  const z=b.awake128;if(!z||!on(b))return;
  g.save();
  try{
   const e=b.boss||b.a84?.e;
   if(live(e)&&e.break128>t)ring(g,e,e.r+15,gold,3,clamp01((e.break128-t)/1.5));
   if(z.commander&&able(z.commander)){
    const o=z.commander;
    for(let j=-1;j<=1;j++)Ink104.shard(g,o.x+10*j,o.y-o.r-25,-PI*.5+.34*j,j?10:17,3.5,gold)
   }
   if(z.tether&&e){
    const q=z.tether,o=q.o,u=clamp01((t-q.start)/(q.end-q.start));
    beam(g,e,o,dim,6);beam(g,e,o,red,3);ring(g,o,69,jade,4,1-u);
    const x=o.x+(e.x-o.x)*u,y=o.y+(e.y-o.y)*u;
    Ink104.shard(g,x,y,dir(o,e),18,6,'#fff0a1');
    // A kneeling guard at the connected sun. This is the unit that changes sides.
    g.save();g.globalAlpha*=.88;Art74.paint(g,Art74.idOf({type:'r_ting',big:true}),o.x,o.y+35,59,e.x<o.x,t,0,0,0,0,.26,0,1);g.restore()
   }
   if(z.shell>t&&live(e))ring(g,e,e.r+14,'#d7a7ff',4,(z.shell-t)/3);
   if(b.rival?.hunt120?.id==='ting'&&b.rival.hunt120.cast?.pin)ring(g,b.rival.hunt120.cast.pin,10,'#9aceff',2);
   if(b.elite?.hunt120?.id==='mirr'){
    const c=b.elite.hunt120.cast,o=c?.beat?.portal;
    if(o&&c.copy){const col=V59COL[c.copy]||jade;ring(g,o,32,col,3);Ink104.shard(g,o.x,o.y,-1.2,27,7,col)}
   }
  }finally{g.restore()}
 }
 return {on,focus,gather,busy,brace,quiet,plan,blast,rally,aim,noteSkill,style,impact,release,step,draw,over,
   fourth,reverse4,fifth,reverse5,change,revolt,guard,power,reduce,tower,stats,deal,explain,stock,shelf,bag}
})();
