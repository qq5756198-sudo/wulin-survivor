// V127  群怪的脑子。
// 以前每只小怪都朝脚下直走，绕两圈就全甩在身后。现在它们合用一个脑子：先猜你往哪走，再分工——
// 有的抄近路截你，有的在前头排成一道墙，有的从两翼兜过来，枪手往你要去的地方打，隔一阵有人蹲身扑过来。
// 只管走位、出手时机和落点。血量、伤害、贴身时的移速都不改；让人一口气的地方写在 ease 和 fence 里。
const Mind127=(()=>{
 const {PI,cos,sin,max,min,abs,hypot,atan2,exp,random}=Math,TAU=PI*2;
 const wrap=a=>atan2(sin(a),cos(a)),cap=(x,k)=>max(-k,min(k,x));
 const STEP=.3,N=9;                                // 往后猜 2.7 秒，每 0.3 秒一个点
 const api={off:false};                                                         // off 只给测试用：关掉脑子，一切照旧
 const live=b=>!api.off&&!!b&&!!run&&!b.won&&!b.trial88&&!b.scene78;
 // 只管散兵。头目、炮台、卵囊、分身、傀儡和有剧情差事的，各有各的规矩
 const plain=e=>!e.dead&&!e.big&&!e.champ&&!e.hunt120&&!e.rvId&&!e.boss2&&!e.b3&&ET[e.type]&&e.spd>0&&!e.turret&&!e.anchor98&&!e.tOwn&&!e.drone&&!e.sac&&
  !e.tent&&!e.jur3&&!e.egg&&!e.puppet&&!e.afuOf&&!e.actor88&&!e.duel84&&!e.warden87&&!e.echo84&&!e._v68fake&&!(e.flee>0)&&e.tr!=='egg';
 const held=e=>e.stunT>0||e.frozenT>0||e.charmT>0||e.fearT>0||e.confT>0;
 const early=b=>(run.act||1)===1&&b.floor<=3;

 function fresh(b){
  // 开场不让你干等：从离画面最近的两边各来一小队
  const a=run.act||1,tall=VH>VW,open=[];
  if(b.time<2&&/battle|elite/.test(b.kind)&&!b.open78&&!b.a84&&!b.team83&&!b.practice120){const n=early(b)?1:2+min(2,(b.floor-1)/6|0);b.spawnT+=n*2;for(const s of [0,PI])open.push({a:s+(tall?0:PI/2),n})}
  return {kind:early(b)||!!b.open78,far:[190,190,232,272][a]||240,leap:[345,345,378,415][a]||400,mass:null,rush:-1,open,massAt:b.time+7,kills:[],at:b.time,next:0,vx:0,vy:0,v:0,h:0,w:0,ux:0,uy:0,sure:0,sq:null,P:Array.from({length:N+1},()=>({x:player.x,y:player.y})),hp:run.hp,hurts:[],
   calm:0,push:-1,ease:-1,near:0,sect:0,fill:Array(8).fill(0),live:[],lgNext:b.time+(early(b)?4:1.8),lgAng:9,shotAt:0,shotN:0,dash:false,dashAt:-9,wall:null,wallAt:b.time+(early(b)?10:3),big:null,out:0}
 }
 // 认人：你现在往哪走、绕的是哪个方向的圈、刚才闪没闪、挨没挨打
 function sense(b){
  const m=b.mind127||(b.mind127=fresh(b)),p=player,t=b.time;
  if(m.at===t&&m.on)return m;
  const dt=min(.1,max(0,t-m.at));m.at=t;m.on=true;
  const raw=hypot(p.vx,p.vy),top=S.speed*1.08,f=raw>top?top/raw:1,k=1-exp(-dt*5.5);   // 反应慢半拍，和人一样；闪身的那一下不算
  m.vx+=(p.vx*f-m.vx)*k;m.vy+=(p.vy*f-m.vy)*k;m.v=hypot(m.vx,m.vy);
  // 你走得稳，就敢往远里猜；你左晃右晃，就不上当，直接往脸上压
  const k2=1-exp(-dt*1.25);m.ux+=(m.vx-m.ux)*k2;m.uy+=(m.vy-m.uy)*k2;m.sure=m.v>35?min(1,hypot(m.ux,m.uy)/m.v+.08):0;
  if(m.v>35){const h=atan2(m.vy,m.vx),w=dt>0?cap(wrap(h-m.h)/dt,2.6):0;m.w+=(w-m.w)*(1-exp(-dt*1.7));m.h=h}else m.w*=exp(-dt*2);
  if(p.dashT>0){if(!m.dash)m.dashAt=t;m.dash=true}else m.dash=false;
  if(run.hp<m.hp-.5)m.hurts.push(t);m.hp=run.hp;
  // 照着现在的走法往后推
  let x=p.x,y=p.y,h=m.h,w=m.w;const v=m.v>35?m.v*m.sure:0,P=m.P;P[0].x=x;P[0].y=y;
  for(let i=1;i<=N;i++){
   h+=w*STEP;w*=.9;x+=cos(h)*v*STEP;y+=sin(h)*v*STEP;
   if(b.a98){x=max(-365,min(365,x));y=max(-220,min(220,y))}
   P[i].x=x;P[i].y=y
  }
  if(t>=m.next){m.next=t+.25;plan(b,m)}
  return m
 }
 // t 秒以后你大概在哪
 function ahead(m,t){const k=max(0,min(N-.001,t/STEP)),i=k|0,f=k-i,a=m.P[i],c=m.P[i+1];return {x:a.x+(c.x-a.x)*f,y:a.y+(c.y-a.y)*f}}
 const seen=(e,r=0)=>abs(e.x-cam.x)<VW/2+r&&abs(e.y-cam.y)<VH/2+r;                // 画面里看得见
 // 远的跑着来，近身照原来的速度
 const pace=(m,o,t)=>m.rush>t&&o.d>95&&o.d<560?1.62:(o.out||o.d>430?m.kind?1.22:1.45:o.d>250?m.kind?1.08:1.18:1)*(m.push>t&&o.d>170?1.12:1);

 // 新来的从哪儿进场：多半从你要去的那边，其次补最空的一面，剩下的随便
 function place(dist){
  const b=battle,p=player;
  if(!live(b)||b.twin){const a=random()*TAU,d=dist||hypot(VW,VH)/2+60;return {x:p.x+cos(a)*d,y:p.y+sin(a)*d}}
  const m=sense(b),q=m.sq;let a;
  if(dist)a=flank();                                                          // 头目从斜前方登场，不会正好撞脸
  else if(m.open.length){const s=m.open[0];a=s.a+(random()-.5)*.55;if(--s.n<=0)m.open.shift()}
  else if(q&&q.n>0&&b.time<q.to){q.n--;a=q.a+(random()-.5)*.36}
  else{
   const r=random();
   if(m.v>60&&r<(m.kind?.3:.6))a=m.h+cap(m.w*.8,.9)+(random()+random()-1)*1.05;
   else if(r<.85){let k=0;for(let i=1;i<8;i++)if(m.fill[i]<m.fill[k]||m.fill[i]===m.fill[k]&&random()<.4)k=i;a=(k+random())/8*TAU-PI;m.fill[k]++}
   else a=random()*TAU;
   m.sq={a,n:m.kind?1:2+random()*4|0,to:b.time+2.6}                    // 一队一队地来，不是一只一只地送
  }
  const d=dist||min((VW/2+70)/max(.001,abs(cos(a))),(VH/2+70)/max(.001,abs(sin(a))));
  return {x:p.x+cos(a)*d,y:p.y+sin(a)*d}
 }

 function drop(m,e,cd){const o=e.m127;if(!o?.lg)return;o.lg=null;e.wind=0;o.cd=battle.time+cd;const i=m.live.indexOf(e);if(i>=0)m.live.splice(i,1)}
 function plan(b,m){
  const p=player,t=b.time,hc=cos(m.h),hs=sin(m.h),L=[];let near=0,bits=0;m.fill.fill(0);
  for(const e of b.enemies){
   if(e.dead||e.charmT>0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=hypot(dx,dy);if(d>5e4)continue;
   const s=(atan2(dy,dx)+PI)/TAU*8&7;if(d-e.r<150)near+=e.big?2:1;if(d<330)bits|=1<<s;if(d<760)m.fill[s]++;
   if(!plain(e)||held(e))continue;
   const o=e.m127||(e.m127={role:'',x:e.x,y:e.y,lg:null,cd:t+.8+random()*1.6,off:random()*2-1,away:0,jump:t,k:0});
   o.d=d;o.dx=dx;o.dy=dy;o.f=(dx*hc+dy*hs)/(d||1);o.l=dy*hc-dx*hs;o.out=!seen(e,e.r);L.push(e)
  }
  let c=0;for(let i=0;i<8;i++)c+=bits>>i&1;m.near=near;m.sect=c;
  m.live=m.live.filter(e=>!e.dead&&e.m127.lg&&b.enemies.includes(e));
  // 松紧：手边没人、四面有空档，一秒后就压上来；刚连挨两下或者快没血了，缓一口气
  m.hurts=m.hurts.filter(x=>t-x<3);
  if(m.hurts.length>=2||run.hp<S.maxHp*.2)m.ease=t+1.5;
  const shots=b.ebul.some(o=>!o.own&&hypot(o.x-p.x,o.y-p.y)<120)||b.lasers.length>0;
  m.calm=near<3&&c<4&&!shots?m.calm+.25:max(0,m.calm-.5);
  if(b.kind==='battle'&&!m.kind&&b.dur-t<9&&m.ease<t)m.push=max(m.push,t+.5);     // 最后九秒一起上
  if(m.calm>=(b.kind==='boss'?.5:1)&&m.ease<t){m.push=t+3.2;m.calm=0}
  // 精英和宿敌正在放大招：小怪让出场子，在外头围着，不插手。四五幕的首领一招接一招，小怪不停，只少扑几下
  const u=b.hunt120,A=b.a84;
  const was=m.big;m.big=u?.lead&&!u.lead.dead&&u.lead.hunt120?.cast?.heavy?u.lead:null;
  if(was&&!m.big&&m.ease<t){m.push=max(m.push,t+1.8);m.lgNext=min(m.lgNext,t+.35)}                       // 头目一收招，小的马上补上来
  m.aim=!!(A&&(A.aim||A.echo?.length||b.a98?.signals?.some(o=>!o.fired))||b.boss&&!b.boss.dead&&(b.boss.warp||b.boss.chg||b.boss.claw));

  const run1=m.v>S.speed*.35,foes=[],guns=[];let moved=0;
  for(const e of L){const o=e.m127;if(o.lg)continue;
   // 被甩在身后又看不见的，不在后头吃灰，绕到前面等你。只在画面外面挪，不会凭空冒出来
   if(o.out&&(run1?o.f<-.1&&o.d>330:o.d>hypot(VW,VH)*.52))o.away+=.25;else o.away=0;
   if(o.away>=(m.kind?2:1)&&!(steady(b,m,t+.8)&&t<m.wallAt+1.6)&&t-o.jump>(m.kind?8:4.5)&&moved<(m.kind?1:b.kind==='elite'?2:4)&&!b.a98&&!b.open78&&!b.twin){
    const q=place();e.x=q.x;e.y=q.y;e.vx=e.vy=e.kbx=e.kby=0;o.jump=t;o.away=0;moved++;m.out++;
    o.dx=e.x-p.x;o.dy=e.y-p.y;o.d=hypot(o.dx,o.dy);o.f=(o.dx*hc+o.dy*hs)/(o.d||1);o.l=o.dy*hc-o.dx*hs
   }
   (e.type==='spitter'&&!(e.red81&&t-e.born>2.65)?guns:foes).push(e)
  }
  if(m.big)fence(b,m,foes);else if(run1)hunt(b,m,foes,t);else ring(m,foes);
  gather(b,m,foes,t);
  if(m.big||!run1)m.wall=null;
  stand(b,m,guns,foes,run1);
  pounce(b,m,foes,t)
 }

 // —— 你在跑：截住、挡住、兜住 ——
 function hunt(b,m,foes,t){
  const p=player,P=m.P;
  for(const e of foes){const o=e.m127,s=e.spd*pace(m,o,t);let k=1;for(;k<=N;k++)if(hypot(P[k].x-e.x,P[k].y-e.y)<=s*k*STEP+24)break;o.k=k}
  let w=m.wall;
  if(w){
   w.x-=cos(w.g)*w.s*(t-w.at);w.y-=sin(w.g)*w.s*(t-w.at);w.at=t;
   const dx=w.x-p.x,dy=w.y-p.y,on=dx*cos(w.g)+dy*sin(w.g),off=abs(dy*cos(w.g)-dx*sin(w.g));w.foes=w.foes.filter(e=>!e.dead&&!held(e)&&e.m127.role==='wall');
   // 撞上来、绕开了，或者人不够了，就散开一起扑
   if(on<150||off>w.half+130||w.foes.length<3||t>w.until||m.vx*cos(w.g)+m.vy*sin(w.g)<0){for(const e of w.foes)e.m127.cd=min(e.m127.cd,t);if(on<150)m.lgNext=min(m.lgNext,t+.1);m.wall=w=null;m.wallAt=t+(m.kind?6:2.6)+random()*1.6}
  }
  if(!w&&line(b,m,foes,t))w=m.wall;
  for(const e of foes){const o=e.m127;if(w&&o.role==='wall'&&w.foes.includes(e))continue;
   if(o.k<=N){const q=P[o.k],a=P[o.k-1],g=atan2(q.y-a.y,q.x-a.x),s=o.off*min(125,o.d*.34);o.role='cut';o.x=q.x-sin(g)*s;o.y=q.y+cos(g)*s}      // 截的时候散开一片，不挤成一坨
   else{const q=P[N],a=P[N-1],g=atan2(q.y-a.y,q.x-a.x),s=(o.l>=0?1:-1)*(100+abs(o.off)*170);o.role='wing';o.x=q.x-sin(g)*s;o.y=q.y+cos(g)*s}
  }
 }
 // 你认准一个方向跑，被甩掉的就绕到前头，在画面外排好队，迎面推过来。队里永远缺一个：看得见，来得及钻
 const steady=(b,m,t)=>t>=m.wallAt&&m.ease<t&&m.v>S.speed*.6&&abs(m.w)<.7&&!b.a98&&!b.open78&&!b.twin;
 function line(b,m,foes,t){
  if(!steady(b,m,t))return false;
  const want=m.kind?4:min(7,4+(run.act||1)),c=foes.filter(e=>e.m127.out&&e.m127.f<.3&&t-e.m127.jump>2).sort((a,z)=>z.spd-a.spd).slice(0,want);
  if(c.length<4)return false;
  const n=c.length+1,hole=1+(random()*(n-2)|0),slot=[],g=m.h,x=cos(g),y=sin(g),p=player;for(let i=0;i<n;i++)if(i!==hole)slot.push((i-(n-1)/2)*58);
  let D=min((VW/2+60)/max(.001,abs(x)),(VH/2+60)/max(.001,abs(y))),X,Y;
  for(let i=0;i<9;i++,D+=45){X=p.x+x*D;Y=p.y+y*D;if(slot.every(s=>!seen({x:X-y*s,y:Y+x*s},26)))break}
  const s=min(...c.map(e=>e.spd))*1.25;
  c.forEach((e,i)=>{const o=e.m127;e.x=X-y*slot[i];e.y=Y+x*slot[i];e.vx=-x*s;e.vy=-y*s;e.kbx=e.kby=0;o.role='wall';o.jump=t;o.away=0;o.x=e.x;o.y=e.y});
  m.wall={x:X,y:Y,g,s,at:t,half:(n-1)*29,hole:(hole-(n-1)/2)*58,until:t+D/(S.speed*.5+s)+1,foes:c};return true
 }
 // —— 你站着：哪面空补哪面，一起往里收 ——
 function ring(m,foes){
  const p=player,cnt=Array(10).fill(0),n=min(foes.length,40),lim=max(1,Math.ceil(n/10));
  foes.sort((a,z)=>a.m127.d-z.m127.d);
  for(const e of foes){const o=e.m127;o.role='ring';o.k=0;
   if(o.d<120){o.x=p.x;o.y=p.y;continue}
   const a=atan2(o.dy,o.dx),s=((a/TAU*10|0)+10)%10;let best=s;
   for(const j of [0,1,-1,2,-2,3,-3]){const q=(s+j+10)%10;if(cnt[q]<lim){best=q;break}}
   cnt[best]++;const g=best===s?a:(best+.5)/10*TAU,r=best===s?o.d*.4:max(110,o.d*.72);o.x=p.x+cos(g)*r;o.y=p.y+sin(g)*r
  }
 }
 // —— 一只一只上来就是送：你杀得快的时候，先在外圈攒人，攒够了四面一起冲 ——
 function gather(b,m,foes,t){
  m.kills.push(b.kills);if(m.kills.length>17)m.kills.shift();                    // 最近四秒杀了多少
  const w=m.mass;
  if(m.big||m.kind||m.ease>t){m.mass=null;return}
  if(!w){if(t>=m.massAt&&m.rush<t&&m.near<4&&b.kills-m.kills[0]>=13)m.mass={until:t+2.3,n:0};else return}
  const p=player,L=[];
  for(const e of foes){const o=e.m127;if(o.role==='wall'||o.d<235||o.d>520)continue;
   const a=atan2(o.dy,o.dx)+o.off*.22,r=286+abs(o.off)*52,c=m.P[run.act>2?3:2];o.role='mass';o.x=c.x+cos(a)*r;o.y=c.y+sin(a)*r;if(o.d<400)L.push(e)}
  m.mass.n=L.length;
  if(L.length>=6+(run.act||1)*2||t>m.mass.until){m.mass=null;m.massAt=t+4+random()*2;if(L.length>=5){m.rush=t+2.1;m.lgNext=min(m.lgNext,t+.15);for(const e of L){e.m127.role='cut';e.m127.cd=min(e.m127.cd,t+random()*.5)}}}
 }
 // —— 头目出招：围场子 ——
 function fence(b,m,foes){
  const p=player,g=atan2(p.y-m.big.y,p.x-m.big.x);                  // 缺口留在头目对面
  for(const e of foes){const o=e.m127;o.role='fence';let a=atan2(o.dy,o.dx);const q=wrap(a-g);if(abs(q)<.8)a=g+(q<0?-.8:.8);const r=252+abs(o.off)*70;o.x=p.x+cos(a)*r;o.y=p.y+sin(a)*r}
 }
 // —— 枪手：各占一条线，能躲在硬壳后面就躲 ——
 function stand(b,m,guns,foes,run1){
  if(!guns.length)return;const p=player,P=m.P,o0=run1?P[4]:P[0],n=guns.length,slot=[];
  const base=run1?[.85,-.85,1.6,-1.6,.25,-.25,2.4,-2.4]:null;
  for(let i=0;i<n;i++)slot.push(run1?m.h+base[i%8]+(i>7?.2:0):i/n*TAU+m.shotN*.05);
  const wall=foes.filter(e=>e.type==='shell');
  guns.sort((a,z)=>a.m127.d-z.m127.d);
  for(const e of guns){const o=e.m127,a=atan2(o.dy,o.dx);let k=0;for(let i=1;i<slot.length;i++)if(abs(wrap(slot[i]-a))<abs(wrap(slot[k]-a)))k=i;
   const g=slot.splice(k,1)[0];o.role='gun';o.x=o0.x+cos(g)*262;o.y=o0.y+sin(g)*262;
   for(const s of wall){if(hypot(s.x-o.x,s.y-o.y)>150)continue;const q=hypot(s.x-p.x,s.y-p.y)||1;o.x=s.x+(s.x-p.x)/q*54;o.y=s.y+(s.y-p.y)/q*54;break}
  }
 }
 // —— 扑击：同一时刻只许这么几只，换着方向来 ——
 function quota(b,m,t){
  if(m.big)return 0;if(m.ease>t)return t-(m.hurts.at(-1)??-9)<.9?0:1;
  const a=run.act||1;return (m.kind||m.aim||b.kind==='elite'&&a<3?1:a>=4||a===1||b.kind==='elite'?2:3)+(m.push>t&&!m.kind?1:0)+(m.rush>t?2:0)
 }
 function pounce(b,m,foes,t){
  if(t<m.lgNext||m.live.length>=quota(b,m,t))return;let best=null,top=-1e9;
  for(const e of foes){const o=e.m127;
   if(e.type!=='swarm'||o.d<64||o.d>(m.rush>t?m.far+40:m.far)||t<o.cd||o.out||e.slowT>0||e.wind>0||/^(dash|charge|hop|burrow|blink)$/.test(e.tr||'')||e.host120&&e.pack120?.kind==='host')continue;
   const a=atan2(o.dy,o.dx),s=-abs(o.d-m.far*.66)/55+(abs(wrap(a-m.lgAng))>1?1:0)+(m.v>60&&o.f>.1?.7:0)+random()*.4;if(s>top){top=s;best=e}
  }
  if(!best)return;
  const a=run.act||1,o=best.m127,w=m.kind?.58:a===1?.48:a===2?.42:.38;
  m.lgAng=atan2(o.dy,o.dx);o.role='lunge';o.lg={ph:0,to:t+w,a:null,w,lead:m.kind?.4:.8};best.wind=w;m.live.push(best);
  const gap=m.kind?1.5:a===1?.8:a===2?.56:a===3?.46:.62;
  m.lgNext=t+gap*(m.rush>t?.45:m.push>t?.7:1)*(m.ease>t?2:1)*(t-m.dashAt<1.4?.6:1)          // 你刚闪过，身法还没回来，正是下手的时候
 }
 function lunge(b,m,e,o,dt){
  const g=o.lg,t=b.time,p=player,dx=p.x-e.x,dy=p.y-e.y,d=hypot(dx,dy)||1;
  if(g.ph===0){
   if(abs(e.kbx)+abs(e.kby)>150){drop(m,e,1.2);return false}                    // 蹲着的时候挨一掌，就扑不出来了
   e.wind=max(.001,g.to-t);const k=min(1,dt*9),s=e.spd*.4;e.vx+=(-dx/d*s-e.vx)*k;e.vy+=(-dy/d*s-e.vy)*k;
   if(!g.fix){const q=ahead(m,(.12+d/m.leap)*g.lead);g.a=atan2(q.y-e.y,q.x-e.x);g.dur=min(.66,max(.3,(d+55)/m.leap));g.fix=t>=g.to-.12}  // 出手前就定死方向，不会半路拐弯
   if(t>=g.to){g.ph=1;g.end=t+g.dur;g.x=e.x;g.y=e.y;e.wind=0;e.sq=.1;puff(e.x,e.y+8,5,'#8a7a5a',90,2.4,.3)}
   return true
  }
  if(g.ph===1){e.vx=cos(g.a)*m.leap;e.vy=sin(g.a)*m.leap;if(t>=g.end){g.ph=2;g.end=t+.62}return true}
  const k=exp(-dt*8);e.vx*=k;e.vy*=k;if(t>=g.end)drop(m,e,3+random()*1.6);       // 扑空了要喘口气
  return true
 }
 // 扑之前地上先亮一道红：往哪扑、扑多远，一眼看清。会冲的老怪物以前没有提示，也补上
 function claw(g,x,y,a,L,u,low){
  g.save();g.translate(x,y+5);g.rotate(a);const w=7+5*u,q=min(1,u*2.3),l=18+(L-18)*(1-(1-q)*(1-q));
  g.globalAlpha*=.56+.4*u;g.fillStyle='#dc3222';g.beginPath();g.moveTo(9,-w);g.quadraticCurveTo(l*.55,-w*.9,l,0);g.quadraticCurveTo(l*.55,w*.9,9,w);g.closePath();g.fill();
  if(!low){g.globalAlpha=min(1,g.globalAlpha*1.35);g.strokeStyle='#ffb28c';g.lineWidth=1.8;g.stroke()}
  g.restore()
 }
 function gleam(g,x,y,u){const r=13*sin(PI*min(1,u*2.6));if(r<1)return;g.save();g.translate(x,y);g.fillStyle='#fff3dc';g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?r*.2:r;g.lineTo(cos(a)*q*.8,sin(a)*q)}g.closePath();g.fill();g.restore()}
 function art(g,b,t,low){
  const m=b.mind127;if(!m||b.won)return;
  for(const e of m.live){const q=e.m127?.lg;if(!q||e.dead||q.a==null)continue;
   if(q.ph===0){const u=max(0,min(1,1-(q.to-t)/q.w));claw(g,e.x,e.y,q.a,m.leap*q.dur,u,low);gleam(g,e.x,e.y-e.r-13,u)}
   else if(q.ph===1&&!low){g.save();g.globalAlpha*=.42;g.strokeStyle='#ff8a62';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(e.x-cos(q.a)*46,e.y-6-sin(q.a)*46);g.lineTo(e.x-cos(q.a)*8,e.y-6-sin(q.a)*8);g.stroke();g.restore()}
  }
  for(const e of b.enemies)if(e.wind>0&&(e.tr==='dash'||e.tr==='charge')&&!e.dead&&!e.hunt120&&!e.m127?.lg){const q=ahead(m,.18),u=1-e.wind/.45;claw(g,e.x,e.y,atan2(q.y-e.y,q.x-e.x),e.tr==='charge'?130:92,max(0,u),low);gleam(g,e.x,e.y-e.r-13,max(0,u))}
 }

 // 每只怪每一帧：照着分到的活走
 function drive(b,e,tg,dt,d){
  if(tg!==player||!live(b)||d>5e4){if(e.m127?.lg)drop(sense(b),e,1.2);return false}
  const m=sense(b),o=e.m127;if(!o||!o.role)return false;
  if(held(e)||e.prime>0){if(o.lg)drop(m,e,1.2);return false}
  if(o.lg)return lunge(b,m,e,o,dt);
  const u=e.pack120,t=b.time,p=player;if(u&&(u.kind==='host'||u.kind==='shell'&&(u.raised>t||t>u.cd&&d<235)))return false;   // 帮手和举盾照原来的打法
  const s=e.spd*(e.slowT>0?.7:1)*(e.boost120>t?1.32:1);
  let x=o.x-e.x,y=o.y-e.y,v=pace(m,o,t);
  if(o.role==='gun'){
   const ux=(p.x-e.x)/d,uy=(p.y-e.y)/d,k=o.off>0?1:-1;
   if(d<172){x=-ux*.8-uy*.6*k;y=-uy*.8+ux*.6*k;v=.95}                          // 被贴近了斜着退，不走直线
   else if(hypot(x,y)<24){x=-uy*k;y=ux*k;v=.35}
  }else if(o.role==='mass'){if(hypot(x,y)<20){x=-(p.y-e.y)*o.off;y=(p.x-e.x)*o.off;v=.4}else v=max(v,1.25)}
  else if(o.role==='fence'){if(hypot(x,y)<16){x=-(p.y-e.y)/d*o.off;y=(p.x-e.x)/d*o.off;v=.4}else if(d<190)v=1.1}
  else if(o.role==='wall'){const w=m.wall;if(!w)return false;e.vx=-cos(w.g)*w.s*(e.slowT>0?.7:1);e.vy=-sin(w.g)*w.s*(e.slowT>0?.7:1);return true}   // 齐步走，队形不散
  else if(d<135){const q=ahead(m,min(.32,d/420));x=q.x-e.x;y=q.y-e.y;v=1}         // 到跟前了，照着你的下一步压上去
  const l=hypot(x,y)||1;Steer80.seek(e,d,dt,x/l*s*v,y/l*s*v,min(1,dt*5));return true
 }

 // —— 枪手：看不见的地方不放冷枪，几个人错开打；往你要去的地方、脚下、半路轮着招呼 ——
 function ready(b,e){
  if(!live(b)||b.twin||!e.m127)return true;const m=sense(b);
  if(!seen(e,-4)){e.shootT=.2;return false}
  if(b.time<m.shotAt){e.shootT=m.shotAt-b.time+random()*.06;return false}
  m.shotAt=b.time+(m.kind?.32:.17);return true
 }
 function shot(b,e,p){
  if(p!==player||!live(b))return Hunt120.shot(b,e,p);
  const m=sense(b),k=[.92,0,.55,1.05,.3][m.shotN++%5]*(m.kind?.55:1),T=min(1.6,hypot(p.x-e.x,p.y-e.y)/(e.tr==='sniper'?437:190)),q=ahead(m,T*k);
  return atan2(q.y-e.y,q.x-e.x)
 }

 // —— 大个子也用这份预判 ——
 const unit=(e,q)=>{const x=q.x-e.x,y=q.y-e.y,l=hypot(x,y)||1;return [x/l,y/l]};
 function toward(b,e,d,ux,uy){if(!live(b)||b.twin||d<150||d>5e4)return [ux,uy];return unit(e,ahead(sense(b),min(1.2,d/(S.speed+e.spd*1.6))))}   // 抄近路，不追尾巴
 // 首领和异种以前走得慢，你一跑它就掉出画面，打了半天见不着人。现在跟丢了就大步赶上来，到跟前再照原来的速度走
 function chase(b,e,dt,d,ux,uy){
  if(e!==b.boss&&e!==b.champ||!live(b)||b.twin||d>5e4||b.team83||b.open78||b.lock3||b.scale3||e.hunt120||e.duel84||e.actor88||e.stun>0&&(e.type==='boss'||e.boss2||e.b3)||e.busy>0||held(e)||e.kneel||e.out||e.subOn||e.shield||e.trap3||e.chan||e.claw||e.warp||e.chg||e._v68egg||e._v68coc||e.act==='exec'||e.act==='wind'&&seen(e,20))return;
  const near=min(310,VW*.37);if(d<near)return;
  const q=toward(b,e,d,ux,uy),v=e.spd+max(0,S.speed*min(2.1,1.12+(d-near)/560)-e.spd)*min(1,(d-near)/90),k=min(1,dt*4);e.vx+=(q[0]*v-e.vx)*k;e.vy+=(q[1]*v-e.vy)*k
 }
 // 看不见你的时候不空放招，先追上来
 const lost=(b,e,d)=>live(b)&&!b.twin&&(e===b.boss||e===b.champ)&&!e.hunt120&&!e.duel84&&d<5e4&&d>330&&!seen(e,30);
 function lead(b,e,T,ux,uy){return !live(b)||b.twin?[ux,uy]:unit(e,ahead(sense(b),T))}
 function front(spread){const b=battle;if(!live(b)||b.twin)return random()*6.28;const m=sense(b);return m.v>60?m.h+(random()+random()-1)*spread:random()*TAU}
 // 斜前方，不会正好撞脸
 function flank(){const b=battle;if(!live(b)||b.twin)return random()*6.28;const m=sense(b);return m.v>60?m.h+(random()<.5?-1:1)*(.55+random()*.75):random()*TAU}
 const tempo=b=>{const m=b?.mind127;return !m||!live(b)?1:m.push>b.time?.68:m.ease>b.time?1.15:1};                                     // 你太清闲，头目就快点出手
 const fled=(b,e)=>{const m=b?.mind127;return !!m&&live(b)&&!b.twin&&m.v>S.speed*.55&&hypot(player.x-e.x,player.y-e.y)>270&&(player.x-e.x)*m.vx+(player.y-e.y)*m.vy>0};
 const angle=(b,e,T)=>{if(!live(b)||b.twin)return atan2(player.y-e.y,player.x-e.x);const x=player.x-e.x,y=player.y-e.y,d=hypot(x,y)||1,q=lead(b,e,T,x/d,y/d);return atan2(q[1],q[0])};
 // 绕着你走的时候，挑能挡在你前头的那一边
 const side=(b,e)=>{const m=b?.mind127;if(!m||!live(b)||m.v<60)return 0;const x=player.x-e.x,y=player.y-e.y,c=x*m.vy-y*m.vx;return abs(c)<9e3?0:c>0?1:-1};
 // 刷怪：原来一场里有两段会慢下来，现在只有你挨了重手才慢
 function rate(b){let g=Hunt120.rate(b);if(!live(b))return g;if(g>.75&&g<1)g=1;return b.mind127?.push>b.time?g*(b.kind==='boss'?1.7:1.3):g}
 return Object.assign(api,{sense,ahead,plan,place,drive,art,ready,shot,toward,chase,lost,lead,angle,side,front,flank,tempo,fled,rate,plain,quota,live})
})();
