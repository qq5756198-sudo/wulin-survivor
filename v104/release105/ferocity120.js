// V120.4  强敌交锋。只保存上一战的走位习惯，不保存敌人、坐标或计时器。
const Hunt120=(()=>{
 const {PI,cos,sin,max,min,round,abs,hypot,atan2}=Math,I=Ink104,T=PI*2;
 const pt=o=>({x:o.x,y:o.y}),at=(o,a,d)=>({x:o.x+cos(a)*d,y:o.y+sin(a)*d});
 const angle=(a,b)=>atan2(b.y-a.y,b.x-a.x),dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
 const sat=x=>max(0,min(1,x)),cap=(x,k)=>max(-k,min(k,x));
 const valid=e=>!!e&&!e.dead&&e.hp>0;
 const hints={
  mantis:['三刀归骨','横切、回刀、停一拍再扑。最后一刀落空，贴背打。'],
  siege:['铁甲破阵','肩甲只护正面。把它引向战场机关，撞停后多受五成伤害。'],
  bomber:['滚地雷','三颗火囊先后落下。别后退，往第一颗炸过的地方走。'],
  acid:['蚀甲潮','酸浪在前面铺开，第二波会打向你的去路。贴侧面绕。'],
  brood:['万虫归巢','刃虫先扑出，再沿原路归巢。不要追着虫尾跑。'],
  spore:['寄生花','孢子先钉住脚下，再在两侧开花。从中间折返。'],
  shade:['影杀','两道虚影围住你。只有亮起红边的刀路会伤人。'],
  marine:['合围令','两翼先封路，再交叉开火。看准第一道空隙。'],
  sniper:['一线穿星','头一枪拦路，第二枪更宽。变向比直跑管用。'],
  kobr:['听刃还锋','亮起金弧时正面格挡一次。接住攻击会多还一刀。'],
  same:['赤电猎身','闪过身后再投矛。第二段出手前换方向。'],
  kobg:['熔炉连炮','先轰脚下，再往侧面扫。炮膛过热，正好近身。'],
  flamer:['火围城','外圈点着，内圈接着烧。先站中间，再走出火心。'],
  priest:['不灭心火','先贴近她避开火环，再站进第二圈的夹缝。'],
  shield:['岩甲金身','举盾时正面减伤，绕过盾缘。盾击落空后盾会放下。'],
  eng:['牵线炮台','第一道电弧从炮口来，第二道从它身边打过来。'],
  hunter:['拔钉追命','落钉后扑向你上一次的落脚处。先引，再走。'],
  mirror:['镜身换位','两面镜子夹击，最后换到另一边。盯住亮边。'],
  fold:['折空回龙','掌劲会从背后折回来。第一道白痕消失前别折返。'],
  mirr:['碎镜三照','镜甲分三路打回来。别站在三道光的交点。'],
  rift:['三门伏杀','三道门里只有一道出刀。红线锁定再走。'],
  adapt:['百变猎形','蜕壳时解掉一种异常，再连扑两次。别沿着它的鼻尖跑。'],
  graft:['移花接木','毒枝向两边伸，接着合拢。第一下躲过，反向穿出去。'],
  stele:['共生血碑','碑身不动，震波先远后近。杀掉周围的缝合兽。'],
  grav:['沉星令','星核先压住脚下，再往外震。踩回刚炸过的中心。'],
  chain:['双龙锁','只有被链头打伤才会被拽过去。错开第一道，就能近身。'],
  bheng:['吞星重炮','星核先收缩，再把重弹沿直线打出去。留在核的侧面。'],
  lie:['回身裂空斩','冲过你再沿白痕折回。横移一步，等他回来。'],
  ting:['雷枪折返','雷落脚边，停半拍才出枪。再遇时留意分叉的枪尖。'],
  lan:['退潮','外圈退去，浪头会砸回原来的中心。趁退潮出去。'],
  ying:['折翼连射','羽箭先封一侧，随后反向扫过。两支箭之间留了路。'],
  xue:['索血','第一刺打伤人才吸血。让开血线，趁她折回动手。'],
  gui:['夜枭扑月','扑空也会从另一边补刀，等刀光亮了再错身。'],
  chixiao:['焚星十字','第一刀留火，第二刀横着斩回来。斜走。'],
  mujia:['岩山崩','举臂护住正面，重拳砸地后冲出一圈碎岩。'],
  yisela:['合翼','光翼从两边夹进来，最后一掌打在中间。'],
  kalong:['舰炮过境','炮口由一侧扫向另一侧。第一条炮线熄灭就折返。'],
  yan:['熔核重坠','左右两颗熔核先落地，随后中间爆开。'],
  ling:['心牢','紫光外圈合拢，第二次震在原地，进圈再出圈。'],
  lanpo:['背身折跃','落点在背后。躲过第一剑后横走，别沿原路退。'],
  jingsheng:['镜面重演','镜面把刚才那刀翻了个面。第二道刀光从斜后方来。'],
  tui:['弃壳扑杀','旧壳留在原地爆开，新身从旁扑来。'],
  afu:['落针','两排针交错扎下。第一排落完，把脚移到针孔上。'],
  jun:['天平落槌','槌子专砸你跑去的地方。先骗出落点再转弯。'],
  jiangying:['星焰回舞','三道星光散开，再从一边切入。不要追着剑尖走。']
 };
 const memory={cw:'你上回总往顺时针绕。',ccw:'这回还往逆时针绕？',run:'上回让你跑远了。',close:'这回还敢贴着我打？',still:'还敢站着不动？',dash:'上回那一闪，我记住了。'};
 // Only a completed encounter updates the next read. The same fight cannot read its own inputs.
 function study(b,e,h,t){
  if(!e.rvId||t<h.sample||b.paused)return;
  h.sample=t+.16;
  const p=player,dx=p.x-e.x,dy=p.y-e.y,d=hypot(dx,dy)||1;
  const s=(dx*(p.vy||0)-dy*(p.vx||0))/d,v=hypot(p.vx||0,p.vy||0);
  const r=h.obs;r.n++;
  if(d<125)r.close++;if(d>294)r.run++;if(v<22)r.still++;
  if(s>66)r.cw++;else if(s< -66)r.ccw++;
  if(p.dashT>0&&t>h.lastDash+.39){r.dash++;h.lastDash=t}
 }
 function remember(e){
  const h=e?.hunt120,r=h?.obs;if(!e?.rvId||!r||h.noted||r.n<9||!run)return;
  h.noted=true;
  const reads=Object.keys(memory).map(k=>[k,k==='dash'?(r.dash>=2?min(1,r.dash*10/r.n):0):r[k]/r.n])
    .filter(([k,v])=>v>=({run:.54,close:.53,still:.57,dash:.48}[k]||.43)).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);
  (run.huntNotes120??={})[e.rvId]=reads
 }
 function join(b,e,key){
  if(!b||!e||e.hunt120||b.team83||b.a84||b.open78||b.trial88||b.kind==='boss'||!key)return;
  const id=key.slice(3),rv=e===b.rival;
  if(!(rv||e===b.elite)||!Object.hasOwn(hints,id))return;
  const t=b.time,a=run.act||1,early=a===1&&b.floor<=3;
  const memo=run.huntNotes120?.[id];
  const learn=rv&&Array.isArray(memo)?memo.filter(k=>Object.hasOwn(memory,k)).slice(0,2):[];
  const h=e.hunt120={id,rv,learn,obs:{n:0,cw:0,ccw:0,close:0,run:0,still:0,dash:0},sample:t+.16,lastDash:-3,
    side:rv?-1:1,arrive:t+.8,small:t+(rv?.89:1.18),open:0,casts:0,light:0,heading:angle(e,player),trace:null,expose:0};
  const k=rv?(early?1.19:1.30):(early?1.16:1.25);
  e.maxHp*=k;e.hp*=k;
  e.v55K=key;e.v55T=rv?3:3.5;
  e.act='walk';e.actT=1;e.adm??=v55D(e);
  if(rv&&R('rv_yeshi'))player.dashCd=0;
  if(rv&&learn.length&&!REDUCED&&document.body?.insertBefore&&typeof Field87!=='undefined')Field87.scroll(['【'+RIVALS[id].n+'】'+memory[learn[0]]],1);
  if(!b.hunt120)b.hunt120={lead:null,free:t,next:rv?'rv':'el',wind:null,echo:null};
  return h
 }
 function notes(b,e){
  const h=e.hunt120;if(!h)return '';
  const [n,d]=hints[h.id],tell=h.learn.map(k=>memory[k]).join('');
  return '<article><i style="--c:#ffd383">招</i><div><h4>'+n+'</h4><p>'+d+'</p><p class="br">'+(tell?'「'+tell+'」　':'')+'最后一击快落下时，迎着红光冲刺反击。金环消失前，趁机追打。</p></div></article>'
 }
 const onGuard=h=>h&&['siege','shield','mujia'].includes(h.id);
 function guard(e,h,t){return h&&t>=h.open&&(onGuard(h)||h.parry>t&&!h.blocked)}
 function incoming(e){
  const b=battle,t=b.time,h=e.hunt120,u=e.pack120;
  if(h&&h.open>t)return h.expose;
  if(e.duel84&&e.breach120>t)return 1.22;
  if(u?.kind==='shell'&&u.raised>t&&!e.charmT)return cos(angle(e,player)-u.angle)>.39?.54:1.26;
  if(!guard(e,h,t)||e.stunT>0||e.frozenT>0)return 1;
  if(cos(angle(e,player)-h.heading)<.3)return 1.15;
  if(h.id==='kobr'){h.blocked=true;puff(e.x,e.y-15,6,'#ffd974',118,2,.26);return .24}
  return h.id==='siege'?.40:.49
 }

 // A beat is committed once. Red edges, movement and damage share its frozen world coordinates.
 function compose(b,e,h,c){
  const j=c.index,id=h.id,rv=h.rv,t=b.time,side=c.side,old=c.first;
  const p=b.twin&&b.twin.down===1?b.twin:player;
  const origin=pt(e),a=angle(origin,p),L=dist(origin,p),turn=a+PI/2;
  const target=pt(p),lead=Tactics104.predict(e,p,78);
  const dest=at(p,atan2(p.vy||0,p.vx||0),min(91,hypot(p.vx||0,p.vy||0)*.38));
  if(!j)c.first=target;
  let q=j?lead:target;
  if(rv&&h.learn.length){
   const read=h.learn[(j+h.casts-1)%h.learn.length],bias=read==='cw'?1:read==='ccw'?-1:0;
   if(bias)q=at(p,turn,55*bias);
   if(read==='run')q=at(p,a,61);
   if(read==='close')q=at(e,a,min(92,L));
   if(read==='dash')q=dest;
  }
  const dir=angle(e,q),marks=[];
  const beat={from:origin,at:t,sec:.86,dmg:1,last:j>=1,marks,trick:'slash'};
  const disk=(o,r,inner=0)=>{marks.push({x:o.x,y:o.y,r,inner});beat.trick='palm'};
  const lane=(o,f,r,bend=0)=>{const track=I.path(o,f,bend);marks.push({r,track});return track};
  const cut=(o,ang,len,w,curve=0)=>lane(o,at(o,ang,len),w,curve);
  const cross=(o,ang,len,w,bend=0)=>cut(at(o,ang,-len/2),ang,len,w,bend);
  const fan=(o,ang,n,spread,len,w)=>{for(let i=0;i<n;i++)cut(o,ang+(i-(n-1)/2)*spread,len,w)};
  const lunge=(to,r=40,bend=0,start=origin)=>{
   const d=angle(start,to),range=min(595,max(138,dist(start,to)+75));
   beat.move=cut(start,d,range,r,bend);beat.trick='dash'
  };
  const anchored=(o=q)=>{c.anchor=pt(o);return c.anchor};
  const across=(o,off)=>at(o,turn,off*side);
  const gates=(n,d,ang)=>{
   const all=Array.from({length:n},(_,i)=>at(q,ang+i*T/n,d));
   const chosen=all[(h.casts+j)%n];beat.decoys=all.filter(v=>v!==chosen);
   beat.portal=chosen;lunge(q,35,side*16,chosen)
  };
  if(!c.heavy){
   beat.last=true;beat.dmg=.66;beat.sec=.72;
   const k=c.move;
   if(k==='aim'||k==='triple'||k==='charge'||k==='blink'||k==='warp'){
    if(k==='blink'){beat.portal=at(q,dir,135);lunge(q,28,12,beat.portal)}
    else lunge(q,30,k==='charge'?0:side*21)
   }else if(k==='slam'||k==='ring'){disk(origin,k==='slam'?142:205,k==='ring'?112:0);beat.sec=.91}
   else if(k==='pools'||k==='bombs'||k==='storm'){disk(dest,70);disk(across(dest,137),48);beat.sec=.9}
   else if(k==='summon'){disk(q,74);beat.spawn=2}
   else if(k==='spears'||k==='fan'||k==='orbs')fan(origin,dir,3,.53,min(515,L+120),16);
   else cut(origin,dir,490,24);
   if(h.ambush){beat.sec=.96;beat.ambush=true;h.ambush=false}
  }else switch(id){
   case 'mantis':
    beat.last=j===2;
    if(!j){cross(target,turn,285,38,26*side);beat.sec=.76}
    else if(j===1){c.blade=cut(origin,angle(origin,dest),min(600,L+92),34,-17*side);beat.sec=.72}
    else{lunge(q,42,side*18);beat.sec=1.07;beat.fake=true;beat.dmg=1.16}
    break;
   case 'siege':lunge(q,53);beat.ram=true;beat.sec=1.04;beat.dmg=1.22;beat.last=true;break;
   case 'acid':if(!j)fan(e,a,3,.47,min(510,L+93),34);else{disk(dest,86);disk(across(dest,117),58)}break;
   case 'brood':
    if(!j){fan(e,a,3,.54,min(510,L+113),24);c.out=marks.map(m=>m.track);beat.spawn=3}
    else for(const line of c.out)lane(line.at(-1),line[0],29);
    break;
   case 'spore':if(!j)disk(q,82);else for(const d of [-117,117])disk(across(old,d),75);break;
   case 'bomber':beat.last=j===2;disk(!j?q:j===1?dest:across(lead,side*46),j===2?96:71);beat.bomb=true;beat.sec=.74+.07*j;break;
   case 'shade':if(!j)gates(3,146,turn);else lunge(dest,31,-19*side);break;
   case 'marine':for(const k of [-1,1]){const o=across(j?old:q,184*k);lane(o,j?at(q,a,k*19):at(across(q,50*k),a,-k*75),28,13*k)}break;
   case 'sniper':cut(e,angle(e,j?q:dest),min(990,L+263),j?38:22);beat.sec=j?.78:1;beat.trick='boom';break;
   case 'kobr':
    if(!j){h.parry=t+.68;h.blocked=false;cross(q,turn,243,34,side*14)}
    else{lunge(q,32);if(h.blocked)cut(e,dir+side*.49,319,19)}
    break;
   case 'same':if(!j)lunge(dest,33,23*side);else{fan(e,a,3,.62,342,19);beat.sec=.7}break;
   case 'kobg':
    if(!j){disk(dest,94);beat.sec=1.07}
    else{cross(q,turn,370,44);beat.trick='boom';beat.sec=.91;h.overheat=1}
    break;
   case 'shield':if(!j)lunge(q,54);else{disk(e,134);beat.sec=.93}break;
   case 'mirror':if(!j){c.reflection=at(q,dir,173);lane(e,q,32);beat.decoys=[c.reflection]}
    else{beat.portal=c.reflection;lunge(q,36,-22,c.reflection)}break;
   case 'eng':{
    const gun=b.enemies.find(o=>!o.dead&&o.turret===e);
    const socket=gun||at(q,turn,210*side);if(!j)c.gun=pt(socket);
    if(j)lane(e,at(q,dir,93),32,-17);else lane(socket,q,31,17);break}
   case 'flamer':disk(j?old:q,j?113:212,j?0:107);beat.sec=.93;break;
   case 'priest':if(!j){disk(e,193,90);beat.mend=true}else{disk(old,162,69);disk(old,35)};beat.sec=1;break;
   case 'hunter':if(!j){disk(anchored(),79);beat.sec=.76}else{lunge(c.anchor,30);disk(c.anchor,96)}break;
   case 'fold':if(!j){c.end=at(q,dir,154);lane(e,c.end,33,23*side)}else lane(c.end,origin,43,-23*side);break;
   case 'mirr':beat.last=j===2;cut(at(q,j*T/3+turn,215),j*T/3+turn+PI,370,27,j===1?21:-21);beat.sec=.72;break;
   case 'rift':gates(3,190,a+j*.9);beat.sec=j?.7:.95;break;
   case 'adapt':if(!j){const k=['poT','blT','chT','frozenT'].find(k=>e[k]>0);if(k)e[k]=0}
    lunge(j?dest:q,39,(j?-1:1)*side*24);break;
   case 'graft':if(!j)for(const k of [-1,1])lane(e,across(q,86*k),30,42*k);else cross(q,turn,278,46);break;
   case 'stele':if(!j){disk(q,198,98);beat.spawn=2}else disk(old,99);break;
   case 'grav':if(!j){disk(q,105);beat.well=true}else disk(old,201,86);break;
   case 'chain':if(!j){cut(e,dir,min(L+84,620),26);beat.chain=true}else{disk(e,144);beat.sec=1.03}break;
   case 'bheng':if(!j){disk(q,177,86);beat.well=true}else{cut(e,dir,L+132,43);beat.trick='boom'}break;
   case 'lie':if(!j){lunge(q,32,19*side);c.cut=beat.move}else{beat.move=c.cut.slice().reverse();marks.push({track:beat.move,r:35});beat.trick='dash'}break;
   case 'ting':if(!j){disk(q,74);beat.sec=.78}
    else {beat.fake=true;beat.sec=1.04;lunge(q,34,side*12);
     if(e.rvM>=1||h.learn.length)cut(e,dir+side*.58,min(L+62,332),22,-side*16)}
    break;
   case 'lan':if(!j)disk(q,201,91);else disk(old,103);break;
   case 'ying':fan(e,dir+side*(j?-.03:.14),j?3:2,.51,min(L+220,685),22);break;
   case 'xue':if(!j){lunge(q,35);beat.drain=true}else{lunge(c.start,32,23*side);beat.sec=.78}break;
   case 'gui':if(!j)gates(2,142,turn);else{cross(q,a+.72*side,295,34,-23);beat.fake=true}break;
   case 'chixiao':if(!j)lunge(q,37);else cross(old,c.angle+PI/2,410,46,16*side);break;
   case 'mujia':if(!j)disk(q,100);else disk(old,189,91);beat.sec=.98;break;
   case 'yisela':if(!j)for(const k of [-1,1])cross(across(q,k*90),a,384,30,27*k);else disk(old,98);break;
   case 'kalong':cross(across(j?old:q,j?-59:42),a,590,43,j?24:-24);beat.trick='boom';break;
   case 'yan':if(!j)for(const k of [-1,1])disk(across(q,119*k),83);else disk(old,113);break;
   case 'ling':if(!j)disk(q,206,77);else{disk(old,101);cross(old,turn,361,21)}break;
   case 'lanpo':if(!j){beat.portal=at(q,dir,145);lunge(q,30,20,beat.portal)}else{cross(q,turn,244,42,16);beat.sec=max(.66,.87-.035*(e.rvM||0))}break;
   case 'jingsheng':cross(q,c.angle+(j?-.71:.71)*side,421,35,j?27:-27);break;
   case 'tui':if(!j){c.skin=pt(e);lunge(q,35,26)}else{disk(c.skin,105);lunge(q,33,-26)}break;
   case 'afu':for(const i of [-1,0,1])disk(across(j?old:q,126*i+(j?63:0)),45);beat.sec=.74;break;
   case 'jun':if(!j)disk(dest,min(119,84+5*(e.rvM||0)));else disk(q,95);beat.sec=j?.91:1.08;beat.dmg=1.1;break;
   case 'jiangying':if(!j)fan(e,dir,3,.63,min(548,L+134),23);else{beat.portal=across(q,165);lunge(q,37,28,beat.portal)}break;
   default:throw Error('Missing duel '+id)
  }
  if(c.heavy&&rv&&h.learn.includes('dash')&&j===1){beat.fake=true;beat.sec+=.12}
  if(c.heavy&&rv&&h.learn.includes('still')&&j===1&&marks.length<3)disk(q,63);
  if(beat.ram){
   const P=beat.move,x=P[0],z=P.at(-1),a0=angle(x,z),length=dist(x,z);
   let atD=length;
   for(const dev of [...(b.shr||[]),b.shr89,b.shr89?.other]){
    if(!dev||dev.done||!['stele','bell','trap','mirror','pair','pod','beacon'].includes(dev.k))continue;
    const dx=dev.x-x.x,dy=dev.y-x.y,along=dx*cos(a0)+dy*sin(a0);
    if(along>50&&along<=atD&&abs(dy*cos(a0)-dx*sin(a0))<=52){atD=along;beat.crash=true}
   }
   if(beat.crash)P[P.length-1]=at(x,a0,atD)
  }
  if(R('z3_lanjin'))beat.sec*=1.3;
  beat.end=t+beat.sec;c.beat=beat;h.heading=dir;
  e.wind=beat.sec;e.actT=beat.sec;e.vx=e.vy=e.kbx=e.kby=0;
  if(c.heavy&&j===0)sfx('dash');
 }

 function touches(mark,p){return mark.track?I.inside(mark.track,p,mark.r):dist(mark,p)<=mark.r&&(!mark.inner||dist(mark,p)>mark.inner)}
 function turn(b,e,h,heavy){
  const u=b.hunt120,t=b.time;
  const c=h.cast={heavy,index:0,side:h.side,start:pt(e),angle:angle(e,player)};
  h.side*=-1;
  if(heavy){
   h.casts++;u.lead=e;u.next=h.rv?'el':'rv';
   e.v57CastT=t;e.v57Int=0;
   (run.v55Seen??={})[e.v55K]=1;
   Cast105.on(b,e,hints[h.id][0],true);
   e.v55T=max(9,12-.66*(run.act-1)-(e.rage?.94:0)-(h.rv?.54:0))
  }else{
   const pool=e.type==='mantis'?['aim','fan']:e.cfg?.ab||['charge'];
   c.move=Tactics104.choose(e,pool,h.light++);u.wind=e;
   h.small=t+(h.rv?2.85:3.02)-(e.rage?.35:0)
  }
  compose(b,e,h,c)
 }
 function end(b,e,h,broken=false){
  const u=b.hunt120,c=h.cast,t=b.time;
  if(!c)return;
  e.wind=0;e.act='walk';e.actT=1;h.cast=null;
  if(u.wind===e)u.wind=null;
  if(c.heavy){
   if(u.lead===e)u.lead=null;
   const crash=c.beat.crash&&!broken;
   const rest=crash?1.8:broken?1.32:h.id==='kobg'?1.78:h.id==='mantis'?1.5:c.landed?1:1.38;
   h.rest=rest+(c.riposte?.48:0);h.open=t+h.rest;h.expose=crash||c.riposte?1.5:broken||!c.landed?1.32:1.13;
   e.v57Int=1;
   e.vx=e.vy=e.kbx=e.kby=0;
   u.free=t+min(1.2,rest);h.small=h.open+.64;h.parry=0;
   const p=I.style(Tactics104.id(e,b));
   puff(e.x,e.y-9,crash?20:9,crash?'#ffda7c':p.h,170,3,.38);
   if(crash)sfx('boom');
   if(c.riposte&&valid(e)){
    b.returns120=(b.returns120||0)+1;
    h.echo={t,path:I.path(pt(player),pt(e),24*c.side)};
    sfx('palm');
    rawDmg(e,e.maxHp*.04,'#ffdc77')
   }
  }else{u.free=t+.21;h.halt=t+.25}
 }
 function interrupt(e){
  const h=e?.hunt120;
  if(h?.cast){end(battle,e,h,true);h.trace=null}
 }
 function resolve(b,e,h,c,w){
  const t=b.time,p=player,u=b.hunt120;
  w.fired=t;h.trace=w;e.wind=0;
  const danger=w.marks.some(m=>touches(m,p)),other=b.twin&&b.twin.down!==2&&w.marks.some(m=>touches(m,b.twin));
  const amount=v55D(e)*(h.rv?1.18:1.15)*w.dmg;
  const ceiling=S.maxHp*(b.floor<=3?.205:c.heavy?(run.act===3?.35:.30):.215);
  const dmg=max(1,round(min(amount,ceiling+min(7,(S.armor||0)*.6))));
  const spared=w.ambush&&R('rv_yeshi');
  const hp=run.hp;
  if(other&&!spared)Weave90.hit(b,dmg);
  if(danger&&!spared&&!b.dead&&!b.won)hurt(dmg,'area',e,c.heavy?hints[h.id][0]:e.name,hints[h.id][1]);
  if(b.dead||b.won||!valid(e)||b!==battle||c!==h.cast)return;
  const hurtHero=run.hp<hp;
  if(!hurtHero&&!spared&&w.riposte&&c.heavy&&w.last&&!other){
   c.riposte=true;
   if(!danger)perfectDodge();
  }
  if(hurtHero||other)c.landed=true;
  if(hurtHero&&w.chain){if(!Elite114.pullImmune(e))v3Pull(e.x,e.y,.24,492);e.hp=min(e.maxHp,e.hp+e.maxHp*.035)}
  if(hurtHero&&w.drain)e.hp=min(e.maxHp,e.hp+min((hp-run.hp)*2,.035*e.maxHp));
  if(w.spawn&&b.enemies.length<108)for(let k=0;k<w.spawn;k++){
   const o=at(e,c.angle+PI+1.4*(k-(w.spawn-1)/2),87);
   if(dist(p,o)>98)spawnEnemy(h.id==='stele'?'shell':'swarm',o.x,o.y)
  }
  if(w.mend)for(const m of b.enemies)if(m!==e&&valid(m)&&dist(m,e)<284)m.hp=min(m.maxHp,m.hp+m.maxHp*(m.big?.027:.25));
  if(w.well&&hurtHero)tZone({x:w.marks[0].x,y:w.marks[0].y,r:73,warn:.1,life:.65,col:'#c69dea',slow:.21,kind:'gw'});
  if(w.bomb||w.ram){
   const m=w.marks[0];
   for(const o of b.enemies)if(!o.big&&!o.dead&&!o.charmT&&touches(m,o))rawDmg(o,min(o.maxHp*.72,e.maxHp*.05),'#feaf72')
  }
  if(w.move&&w.portal){e.x=w.portal.x;e.y=w.portal.y}
  e.vx=e.vy=e.kbx=e.kby=0;
  Art74.release(e,c.heavy?2:1);sfx(w.trick);
  c.next=t+(w.move?.18:.14);
  if(w.fake||w.last&&c.heavy)Force104.cue(b,e,true)
 }
 function advance(b,e,dt){
  const h=e.hunt120,t=b.time,u=b.hunt120;
  if(!h||!u||b.dead||b.won||b.paused)return;
  if(h.trace&&t-h.trace.fired>.39)h.trace=null;
  if(h.at===t)return;
  if(e._v68egg||e._v68coc||e._v68fake||e.out||e.kneel||e.subOn||e.immune||e.stunT>3){
   if(h.cast)interrupt(e);
   h.at=t;return
  }
  const elapsed=min(.1,max(0,t-(h.at??t-dt)));h.at=t;
  study(b,e,h,t);
  if(e.hp<=e.maxHp*.5&&!h.phase){
   h.phase=true;e.spd*=h.id==='mantis'?1.35:1.13;
   puff(e.x,e.y-20,12,'#ffae71',135,3,.42)
  }
  if(e.hp<e.maxHp*.40)e.rage=true;
  if(!valid(u.lead))u.lead=null;
  if(!valid(u.wind))u.wind=null;
  if(e.stunT>0||e.frozenT>0||e.v54Hold>0||e.busy>0||b.cqFreeze>0){
   if(h.cast){
    const c=h.cast,w=c.beat;
    if(w.fired==null){w.at+=elapsed;w.end+=elapsed;w.riposte=false}else{w.fired+=elapsed;c.next+=elapsed}
   }
   return
  }
  e.v55T=max(-5,e.v55T-elapsed);
  const c=h.cast;
  if(c){
   const w=c.beat;
   if(w.fired==null){
    e.actT=e.wind=max(0,w.end-t);
    if(c.heavy&&w.last&&player.dashT>0&&player.inv>0&&w.end-t<=.20&&w.marks.some(m=>touches(m,player)))w.riposte=true;
    if(t>=w.end)resolve(b,e,h,c,w)
   }else{
    if(w.move){const p=I.at(w.move,sat((t-w.fired)/.165));e.x=p.x;e.y=p.y}
    if(t>=c.next){if(w.last)end(b,e,h);else{c.index++;compose(b,e,h,c)}}
   }
   return
  }
  if(u.lead||u.wind||t<u.free||t<h.arrive||t<h.open)return;
  const other=h.rv?b.elite:b.rival;
  const pending=valid(other)&&other.hunt120&&other.v55T<=.08&&!(other._v68egg||other._v68coc||other._v68fake||other.kneel||other.out||other.stunT>0||other.frozenT>0||other.immune||other.subOn||other.v54Hold>0||other.busy>0)&&t>=other.hunt120.open;
  if(e.v55T<=.000001){
   if(pending&&u.next!==(h.rv?'rv':'el')&&other.v55T<=0)return;
   turn(b,e,h,true)
  }else if(!pending&&t>=h.small&&e.v55T>1.19&&!(valid(other)&&other.hunt120&&other.v55T<1.12)){
   turn(b,e,h,false)
  }
 }
 function occupied(e,b=battle){
  const h=e?.hunt120,u=b?.hunt120;
  return h&&(h.cast||h.open>b.time||h.arrive>b.time||valid(u?.lead)||e.v55T<.85&&!u?.lead)
 }
 function drive(e,b,p,dt,d,ux,uy){
  const h=e.hunt120,t=b.time;
  if(e._v68egg||e._v68coc||e._v68fake||e.kneel||e.out||e.immune||e.subOn||h.cast||h.open>t||h.halt>t||e.stunT>0||e.frozenT>0||e.v54Hold>0||e.busy>0){
   if(e.busy>0)e.busy-=dt;
   e.vx=e.vy=e.kbx=e.kby=0;return
  }
  const flank=valid(b.hunt120.lead)&&b.hunt120.lead!==e;
  const want=flank?207:h.learn.includes('run')?93:h.learn.includes('close')?166:e.cfg?.keep||89;
  const speed=min(258,e.spd*(flank?1.21:d>360?1.62:1.07))*(e.slowT>0?.7:1);
  const f=max(-.61,min(1,(d-want)/88)),swing=(flank?.91:d<335?.54:.21)*h.side;
  const k=min(1,dt*6);
  e.vx+=((ux*f-uy*swing)*speed-e.vx)*k;e.vy+=((uy*f+ux*swing)*speed-e.vy)*k;
  const a=atan2(uy,ux)-h.heading;h.heading+=cap(atan2(sin(a),cos(a)),dt*(onGuard(h)?1.45:4.3));
  if(d>max(690,hypot(VW,VH)*.84)&&t>(h.catchup||0)){
   e.x=p.x-ux*324;e.y=p.y-uy*280;h.catchup=t+2;h.arrive=t+.72;puff(e.x,e.y,9,'#ffad68',128,2,.33)
  }
 }
 function contact(b,e){
  if(e.hunt120)return false;
  if(e.pack120&&e.type==='burster'&&e.prime>0)return false;
  return true
 }

 // Six changes of pace per arena. Drop the next surge during a damage spike,
 // or while a finisher is occupying the player's attention.
 function rate(b){
  if(b.kind==='boss'||b.team83||b.trial88||b.a84||b.open78)return 1;
  const n=min(5,Math.floor(6*b.time/min(65,b.dur||45)));
  let gain=[1,1.23,.82,1.27,.86,1.19][n];
  if((b._pace?.took||0)>.23||b.enemies.length>108||b.time-b.lastHit<1.15)gain=min(gain,.74);
  if(valid(b.hunt120?.lead))gain=min(gain,.65);
  return gain
 }
 function recruit(b,e){
  if(!e||e.dead||b.floor<2||b.team83||b.trial88||b.open78||b.a84||b.scene78||b.kind==='boss')return;
  const n=b.recruits120=(b.recruits120||0)+1;
  // 13 common, 5 mobile, 2 specialists in each group of 20. No extra RNG.
  const slot=(7*n+3*b.floor)%20;if(slot>=7)return;
  const special=slot<2,side=n%3?1:-1;
  const kind=e.type==='swarm'?(special?'host':slot%2?'cut':'wing'):e.type;
  const u=e.pack120={kind,special,side,cd:b.time+.65,raised:0,angle:angle(e,player)};
  if(special){e.hp*=1.2;e.maxHp*=1.2}
  e.spd*=special?1.1:1.14;
  if(kind==='spitter')e.shootT*=.81;
  (b.pack120??=[]).push(e)
 }
 function steer(b,e,o,dt,d,x,y){
  let u=e.pack120;
  if(e.prime>0||e.stunT>0||e.frozenT>0){e.vx=e.vy=0;return}
  if(e.charmT>0)return Steer80.seek(e,d,dt,x,y,min(1,dt*5));
  const t=b.time;
  if(u&&d<510){
   if(u.kind==='host'){
    if(t>=u.cd){
     u.cd=t+2.9;
     let k=0,best=212;
     for(const m of b.enemies){
      if(m===e||m.dead||m.big||m.charmT>0||m.pack120?.kind==='host'||m.boost120>t||m.turret||m.anchor98||m.tOwn)continue;
      const r=dist(e,m);if(r>=best)continue;k=m;best=r
     }
     if(k){u.link=k;k.boost120=t+2.45;Object.defineProperty(k,'host120',{value:e,configurable:true})}
    }
    if(valid(u.link)&&u.link.boost120>t){
     const p=at(u.link,angle(o,u.link),66);
     x=cap((p.x-e.x)*3,e.spd);y=cap((p.y-e.y)*3,e.spd)
    }
   }else if(u.kind==='shell'){
    if(t>u.cd&&d<235){u.angle=angle(e,o);u.raised=t+1.45;u.cd=t+3.05}
    if(u.raised>t){x=e.spd*cos(u.angle)*1.24;y=e.spd*sin(u.angle)*1.24}
   }else if(u.kind==='wing'||u.kind==='cut'||u.kind==='burster'){
    const a=angle(e,o),s=u.kind==='wing'?min(1,d/162)*103*u.side:0;
    const delta=u.kind==='cut'?.74:.36;
    const vx=o.x+cap((o.vx||0)*delta,115)-e.x-sin(a)*s,vy=o.y+cap((o.vy||0)*delta,115)-e.y+cos(a)*s;
    const k=hypot(x,y)/(hypot(vx,vy)||1);
    if(d>77){x=vx*k;y=vy*k}
   }
  }
  if(e.boost120>t&&valid(e.host120)&&!(e.host120.charmT>0)){x*=1.32;y*=1.32}
  Steer80.seek(e,d,dt,x,y,min(1,dt*5))
 }
 function shot(b,e,p){
  const u=e.pack120;
  if(!u)return Tactics104.bearing(e,p,28);
  const to=at(Tactics104.predict(e,p,67),angle(e,p)+PI/2,u.side*min(70,dist(e,p)*.23));
  u.side*=-1;
  return angle(e,to)
 }
 function blast(b,e,dead){
  if(!e.pack120)return;
  for(const o of [b.elite,b.rival,b.champ]){
   if(!valid(o)||dist(e,o)>87)continue;
   rawDmg(o,min(o.maxHp*(dead?.022:.054),e.maxHp*3),'#ffb775')
  }
 }
 function tidy(b){
  if(b.pack120?.length&&b.time>=(b.tidy120||0)){
   b.tidy120=b.time+.55;b.pack120=b.pack120.filter(e=>!e.dead&&b.enemies.includes(e))
  }
 }
 // Late encounters retain their native controllers, objective gates and counterplay.
 function fourth(b,z,k){
  const s=b.a84,i=s.i,e=s.e;
  if([0,4,5,8].includes(i))return;
  const p=player,t=b.time,a=angle(e,p);
  const last=s.track120;s.track120=pt(p);
  const feint=e.hp<e.maxHp*.53;
  if(i===1&&z.haz.length===1){
   z.haz[0].r=feint?151:144;
   if(last&&dist(last,p)>177&&dist(last,p)<415)z.haz.push({...last,r:68});
   z.end=t+1.27
  }else if(i===2){
   // Three suns share one readable shelter. Never cover its interior.
   for(const j of [-1,1])z.haz.push({...at(p,angle(p,z.safe)+j*2.05,259),r:104});
   z.end=t+(feint?2.25:2.48)
  }else if(i===3){
   if(last&&dist(last,p)<421&&dist(last,p)>93)z.haz.push({...last,r:54});
   z.end=t+(feint?1.14:1.28)
  }else if(i===6){
   const left=at(p,a+PI*.5,142),right=at(p,a-PI*.5,142);
   z.haz=[{...pt(p),r:99},{...left,r:61},{...right,r:61}];z.end=t+1.21
  }else if(i===7){
   if(last&&dist(last,p)>154&&dist(last,p)<430)z.haz.push({...last,r:62});
   z.end=t+1.18
  }
 }
 function fourthEnd(b,z,struck,good){
  const s=b.a84,e=s.e,i=s.i,t=b.time;
  if([0,4,5,8].includes(i))return;
  s.next=t+(e.hp/e.maxHp<.5?1.33:1.75);
  if(i===2?!good:struck)return;
  e.breach120=t+1.19
 }
 function fifth(b,z,n,draw,line,fan,point){
  const e=b.a84.e,p=player,t=b.time,D=e.dmg;
  const g=angle(e,p),side=n%2?-1:1,prev=z.last120;z.last120=pt(p);
  const target=Tactics104.predict(e,p,51);
  if(z.white||z.shadow)return false;
  switch(z.key){
   case 'gun':{
    const live=z.objs.filter(valid);
    if(n%2&&live.length){
     const gun=live[n%live.length];
     draw(b,gun,at(target,angle(gun,target),115),33,D,.98,'line');
     draw(b,e,p,69,D,.9,'circle',.41)
    }else{line(b,g,33,D,1);if(!live.length)line(b,g+PI/2,26,D,.88)}
    break}
   case 'court':
    if(n%2)line(b,angle(e,target),32,D,.88,true);
    else for(const j of [-1,1]){const a=g+PI*.5;draw(b,point(a,226*j,p),point(a,77*j,p),38,D,1.02,'line')}
    break;
   case 'cages':
    if(n%2)draw(b,e,target,96,D,.93);
    else for(const j of [-1,1]){
     const m=point(g+PI/2,j*71,p);draw(b,point(g,224,m),point(g,-224,m),27,D,.99,'line')
    }
    break;
   case 'archive':
    if(n%2&&prev){draw(b,e,prev,96,D,.82);draw(b,prev,p,27,D,1.13,'line',.23)}
    else{line(b,g,27,D,1);line(b,g+.83,20,D,1.13)}
    break;
   case 'hold':
    draw(b,e,target,74,D,.95);
    if(n%2)line(b,g+1.02,21,D,1.14);
    break;
   case 'convoy':
    line(b,g+side*.33,32,D,.82,true);
    draw(b,e,point(g,337,p),24,D*.9,1.14,'line',.18);
    break;
   case 'guards':
    if(n%4<3)line(b,angle(e,target)+side*.09,29,D,.72,true);
    else{draw(b,e,p,97,D*1.11,1.05);for(const j of [-1,1])draw(b,e,point(g+PI/2,j*168,p),57,D,.87)}
    break;
   default:return false
  }
  z.next=t+(z.key==='guards'?(n%4===3?2.39:1.12):z.key==='hold'?1.48:z.key==='convoy'?2.02:1.86);
  return true
 }
 function fifthMiss(b,o,hit){
  const z=b.a98,e=b.a84.e;
  if(hit){z.landed120=true;return}
  if(z.key==='hold'||z.signals.some(m=>!m.fired)||z.landed120)return;
  if(z.shadow||z.white&&z.phase!==3)return;
  if(z.white&&z.seq%4!==3||z.key==='guards'&&z.seq%4)return;
  e.breach120=b.time+(z.white?1.35:.83);b.a84.rest=max(b.a84.rest,e.breach120);
  z.next=max(z.next,e.breach120+.12)
 }

 // Red means danger, a broken gold circle marks recovery, amber arcs are directional armour.
 function opening(g,e,u){
  if(u<=0)return;
  const r=(e.r||30)+17;
  g.save();g.translate(e.x,e.y);g.scale(1,.65);
  for(let j=0;j<3;j++){
   const a=j*T/3+.2;
   I.ring(g,r,'#301729',6,a,a+1.68*u);I.ring(g,r,'#ffdd82',3.25,a,a+1.68*u);
   I.shard(g,cos(a)*(r+6),sin(a)*(r+6),a+PI,11,4.7,'#fff3be')
  }
  g.restore()
 }
 function armour(g,e,a,r,width){
  g.save();g.translate(e.x,e.y);
  I.ring(g,r,'#28152b',width+3,a-1.2,a+1.2);
  I.ring(g,r,'#ffb453',width,a-1.2,a+1.2);
  I.shard(g,r*cos(a),r*sin(a),a,9,4,'#fff6d0');
  g.restore()
 }
 function hideLabel(b,o){
  const f=b.shr89,u=b.hunt120;
  if((valid(u?.lead)&&u.lead.hunt120?.cast)||(valid(u?.wind)&&u.wind.hunt120?.cast))return true;
  if(!f||f.k!=='pair'||f.first||!f.other||o.k!=='pair')return false;
  return o!==(dist(player,f)<=dist(player,f.other)?f:f.other)
 }
 function lesson(b){
  const tips=[b.elite,b.rival].filter(e=>valid(e)&&e.hunt120).map(e=>notes(b,e)).join('');
  return '<div class="lesson120"><strong>擂台提示　·　反击 '+(b.returns120||0)+' 次</strong>'+tips+'</div>'
 }
 function detail(g,b,t,low){
  if(!b.hunt120&&!b.pack120&&!b.a84)return;
  g.save();
  try{
   if(b.a84){
    const e=b.a84.e;
    if(e?.breach120>t)opening(g,e,sat((e.breach120-t)/.93));
    return
   }
   if(b.pack120)for(const e of b.pack120){
    if(!valid(e)||e.charmT>0||abs(e.x/WU-CX)>LW*.5+44||abs(e.y/WU-CY)>LH*.5+44)continue;
    const u=e.pack120;
    if(u.raised>t)armour(g,e,u.angle,e.r+6,3.4);
    if(u.kind==='host'&&valid(u.link)&&u.link.boost120>t){
     const z=u.link;g.beginPath();g.moveTo(e.x,e.y-6);g.lineTo(z.x,z.y-7);
     g.strokeStyle='#c4ff758a';g.lineWidth=2.8;g.stroke();
     I.shard(g,e.x,e.y-22,-PI/2,7,4,'#d8ff91')
    }else if(u.special&&e.type!=='burster')I.shard(g,e.x,e.y-2,atan2(e.vy,e.vx),9,3,'#ffd397')
   }
   for(const e of [b.elite,b.rival]){
    if(!valid(e)||!e.hunt120)continue;
    const h=e.hunt120;
    if(guard(e,h,t))armour(g,e,h.heading,e.r+13,5);
    if(h.open>t)opening(g,e,sat((h.open-t)/h.rest))
   }
   const actor=valid(b.hunt120?.lead)?b.hunt120.lead:b.hunt120?.wind;
   if(!valid(actor)||!actor.hunt120?.cast||actor.hunt120.cast.beat.fired!=null||!actor.hunt120.cast.beat.marks.some(m=>touches(m,player))){
    for(const enemy of [b.elite,b.rival])if(valid(enemy)&&enemy.hunt120&&dist(enemy,player)<(enemy.r||33)+34){
     g.save();g.translate(player.x,player.y);g.scale(1,.66);
     for(const a of [-.58,PI-.58]){
      I.ring(g,21,'#161533',5.8,a,a+1.16);
      I.ring(g,21,'#76f6e4',3,a,a+1.16)
     }
     g.restore();break
    }
   }
   if(valid(actor)&&actor.hunt120?.cast){
    const w=actor.hunt120.cast.beat,ratio=(t-w.at)/w.sec;
    if(w.fired!=null)return;
    if(w.marks.some(m=>touches(m,player))){
     g.save();g.translate(player.x,player.y);
     const r=18+7*(1-sat(ratio)),alpha=g.globalAlpha,can=actor.hunt120.cast.heavy&&w.last&&w.end-t<=.24&&player.dashCd<=0;
     g.globalAlpha*=.88;I.ring(g,r,'#240a18',5);
     I.ring(g,r,'#ff643f',3);I.ring(g,r,can?'#ffdf6e':'#fff4ca',can?4.5:3.2,-PI/2,-PI/2+sat(ratio)*T);
     if(can)for(const i of [-1,1])I.shard(g,i*(r+10),0,i<0?0:PI,9,4,'#ffe58d');
     g.globalAlpha=alpha;g.restore()
    }
   }
  }finally{g.restore()}
 }
 function art(g,b,t,low){
  if(!b.hunt120)return;
  const less=low||REDUCED||b.enemies.length>82;
  for(const e of [b.elite,b.rival]){
   const h=e?.hunt120;if(!h||!valid(e))continue;
   const pal=I.style(Tactics104.id(e,b)),w=h.cast?.beat,s=h.trace;
   if(h.echo&&t-h.echo.t<.33){
    const path=h.echo.path,part=(t-h.echo.t)/.33;
    g.save();g.globalAlpha*=1-part;
    const tip=I.at(path,sat(part*2.6));
    g.beginPath();g.moveTo(path[0].x,path[0].y);
    for(let i=1;i<path.length&&i/(path.length-1)<part*2.6;i++)g.lineTo(path[i].x,path[i].y);
    g.lineTo(tip.x,tip.y);g.strokeStyle='#4d1c31';g.lineWidth=8;g.stroke();
    g.strokeStyle='#ffce66';g.lineWidth=5;g.stroke();g.strokeStyle='#fff9da';g.lineWidth=2;g.stroke();
    I.shard(g,tip.x,tip.y,-.8,33,7,'#fff0ad');g.restore()
   }
   if(s&&t-s.fired<.34){
    const u=sat((t-s.fired)/.34);
    for(const m of s.marks){
     if(m.track)I.beam(g,m.track,m.r,u,pal,t,less,true);
     else if(m.inner){
      g.save();g.translate(m.x,m.y);g.globalAlpha*=1-u;
      I.ring(g,m.inner+(m.r-m.inner)*u,pal.h,9*(1-u)+2);g.restore()
     }else I.impact(g,m.x,m.y,m.r,u,pal,less)
    }
   }
   if(!w||w.fired!=null)continue;
   const u=sat((t-w.at)/w.sec),f=w.fake&&u<.65?min(.48,u*1.44):w.fake?.48+(u-.65)*1.48:u;
   if(!less&&w.decoys)for(const o of w.decoys){
    g.save();g.globalAlpha*=.28;
    Art74.paint(g,Art74.idOf(e),o.x,o.y+29,91,o.x>player.x,t,0,0,.48,0,0,0,1);
    g.restore()
   }
   if(w.portal)I.charge(g,w.portal.x,w.portal.y,43,u,pal,t,less);
   for(const m of w.marks){
    if(m.track)I.beam(g,m.track,m.r,u,pal,t,less);
    else{
     I.field(g,m.x,m.y,m.r,u,pal,t,less,m.inner,false,w.well?'vortex':'');
     if(w.bomb){const o=I.at([w.from,m],u);I.disc(g,o.x,o.y-78*sin(PI*u),10,pal.d);I.disc(g,o.x,o.y-78*sin(PI*u),5,pal.h)}
    }
   }
   if(h.cast.heavy){
    g.save();g.translate(e.x,e.y-18);
    const a=h.heading;
    if(!less){
     for(let i=0;i<2;i++)I.sickle(g,48+19*(1-f),a+i*PI+f,1.31,6+7*f,pal)
    }
    for(let j=0;j<(w.last?1:h.id==='mantis'&&h.cast.index===0?3:2);j++)I.shard(g,-18+j*12,-43,PI/2,9,3.2,pal.h);
    I.charge(g,cos(a)*18,sin(a)*18,38,f,pal,t,less);g.restore()
   }
  }
 }

 // The sparring room uses the regular controllers with a private in-memory save.
 const train=labRoute98==='duel';
 const setup={act:1,route:0,el:'mantis',rv:'ting',mode:2,kit:1,crowd:0,history:{},rounds:{},last:''};
 function spar(){
  if(!train)return;
  battle=null;clearUI();TOUCH.reset?.();newRun();
  const s=setup,a=s.act,r=s.route,base=[0,0,15,25][a],k=s.kit,duo=s.mode===2;
  NF=a===1?15:10;
  Object.assign(run,{act:a,base,cqDone:true,boonDone:true,scrollDone:true,packDone:true,systemOn:true,score2:0,rank2:0,evs:[],slap3:[],xm:0,
   scenes:Array.from({length:35},(_,i)=>i),route:r,line:{1:r,2:r,3:r},
   bossPick:{1:LINES[1][r].boss,2:LINES[2][r].boss,3:LINES[3][r].boss}});
  run.map=genMap();run.rv=rvPlan();if(a===3)run.rv3=rv3Plan();
  run.pos=run.map[a===1?5:4][0];run.pos.type='elite';run.pos.mod=null;run.floorsDone=gF()-1;
  const v=rvActPlan();v.who[a]=s.rv;v.mc[s.rv]=min(6,s.rounds[s.rv]||0);run.huntNotes120={...s.history};
  run.elBag[a]=[s.el];
  const m=min(5,a+k+1);
  run.skills={wrench:min(3,a+1),tanzhi:m,xianglong:m,jiuyang:m,lingbo:min(4,m)};
  if(a>=2||k===2)run.skills.jiuyin=m;if(a===3)run.skills.liumai=k===2?m:4;
  if(a>=2||k===2)run.skills.yiyang=a===3&&k<2?4:m;
  run.stat.dmg=.18*a+.2*k;run.stat.maxhp=113*a+56*k+(duo?102:0);run.stat.armor=4*a+k;run.stat.cd=.065*a+.083*k;
  run.level=3+a*7;run.forms114={known:[0],eq:0};run.xp=0;
  computeStats();run.hp=S.maxHp;state='map';sbCore('elite');
  const b=battle;b.rvChecked=1;b.dur=102;b.rvDueF=s.mode>0;
  b.practice120={id:s.rv,mode:s.mode,crowd:s.crowd};
  if(s.mode!==1)spawnElite();
  if(s.mode>0)rvWith(()=>{if(!rvDue())throw Error('Missing rival '+s.rv);rvSpawn()});
  if(s.mode===1)b.kind="battle",b.champDone=true;
  pwUpd(0);player.inv=1;player.needRelease=true
 }
 function finishPractice(b){
  if(!train||!b?.practice120)return;
  const s=setup;
  if(b.rival){
   remember(b.rival);s.history={...run.huntNotes120};s.rounds[s.rv]=(s.rounds[s.rv]||0)+1
  }
  s.score='反击 '+(b.returns120||0)+' 次　·　'+(b.dead?'再试一次':'可换对手');
  s.last=(b.dead||run.hp<=0?'惜败':b.eliteFled||b.rvWin&&!b.rvBeat?'对手退场':'胜出')+'　'+b.time.toFixed(1)+' 秒';
  b.paused=true;room()
 }
 function room(){
  if(!train)return;
  clearUI();battle=null;state='story';TOUCH.reset?.();MUZ.scr=null;
  const s=setup,a=s.act,r=s.route,line=LINES[a][r],pool=[null,EL1,EL2,EL3][a];
  if(!line.el.includes(s.el))s.el=line.el[0];
  if(!line.rv.includes(s.rv))s.rv=line.rv[0];
  const selectors=(group,labels,selection)=>'<nav>'+labels.map((n,i)=>'<button type="button" data-set="'+group+'" data-key="'+i+'" aria-pressed="'+(selection===i)+'">'+n+'</button>').join('')+'</nav>';
  const card=(id,rv)=>{
   let f=rv?RIVALS[id]:pool.find(x=>x.id===id);if(f.base!=null)f=ELITE2[f.base];
   const actor=Art74.idOf({type:f.k||id,rival:rv,big:true});
   const picked=(rv?s.rv:s.el)===id;
   return '<button type="button" data-duel="'+id+'" aria-pressed="'+picked+'"><img alt="" src="'+Art74.icon(actor)+'"><span><strong>'+esc(f.n.split(' · ').pop().replace('赤鳞族',''))+'</strong><small>'+hints[id][0]+'</small></span></button>'
  };
  const view=setUI('<section class="ring120">'+
   '<header><div><small>武林幸存者　·　V120.4</small><h2>强敌擂台</h2></div><a href="'+esc(location.pathname)+'">回到游戏 ↗</a></header>'+
   selectors('act',['第一幕','第二幕','第三幕'],a-1)+selectors('route',LINES[a].map(d=>d.n),r)+
   '<div class="hand120"><h3>精英</h3>'+line.el.map(id=>card(id,false)).join('')+'<h3>宿敌</h3>'+line.rv.map(id=>card(id,true)).join('')+'</div>'+
   '<div class="clue120">'+(s.mode!==1?'<p>'+hints[s.el][1]+'</p>':'')+(s.mode?'<p>'+(s.history[s.rv]?.length?'「'+memory[s.history[s.rv][0]]+'」　':'')+hints[s.rv][1]+'</p>':'')+'</div>'+
   selectors('mode',['单挑精英','单挑宿敌','两敌同场'],s.mode)+selectors('kit',['轻装','均衡','强力'],s.kit)+
   selectors('crowd',['只练对招','加入怪潮'],s.crowd)+
   '<footer><div><b>'+(s.last||'金色箭头亮起，冲刺反击')+'</b><small>'+(s.last?s.score:'本页单独试打，不影响存档')+'</small></div><button type="button" id="duelGo120">上擂台</button></footer></section>','dim pit120');
  const fresh=()=>{if(view===UI.firstElementChild)room()};
  for(const el of view.querySelectorAll('[data-set]'))el.onclick=()=>{
   const key=el.dataset.set;s[key]=+el.dataset.key+(key==='act'?1:0);s.last='';fresh()
  };
  for(const el of view.querySelectorAll('[data-duel]'))el.onclick=()=>{
   const id=el.dataset.duel,rv=line.rv.includes(id);s[rv?'rv':'el']=id;
   if(s.mode!==2)s.mode=rv?1:0;s.last='';fresh()
  };
  const btn=view.querySelector('#duelGo120');
  btn.onclick=()=>{if(view!==UI.firstElementChild||btn.disabled)return;btn.disabled=true;spar()};
  uiKey=ev=>{if(!ev.repeat&&ev.code==='Enter'&&!ev.target?.closest?.('button,a'))btn.click()};
 }
 return {rate,recruit,steer,shot,blast,tidy,join,advance,drive,contact,occupied,interrupt,incoming,notes,remember,art,detail,
   fourth,fourthEnd,fifth,fifthMiss,touches,hideLabel,lesson,train,setup,room,spar,finishPractice}
})();
