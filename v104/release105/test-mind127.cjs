'use strict';
// V127 群怪的脑子：确实比 V126 压人，但守规矩——扑之前有提示、同一刻只扑几只、排队必留缺口、看不见的地方不放冷枪、挪位置不在你眼前挪。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const old=path.join(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:240000').replace('innerWidth:1280,innerHeight:720','innerWidth:390,innerHeight:664')
 .replace('getImageData:','getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),getImageData:');
const make=(file,seed)=>new Function('require','__dirname',(file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup).replace('let rand=930','let rand='+seed)+';return engine')(require,old)('?stage=4');
// 机器人：run 认准方向跑，circle 绕圈，kite 挑空的地方走
const BOT=`
function field127(act,floor,kind,skills,boss){
 dialog=(q,next)=>{if(next)next()};battle=null;newRun();
 Object.assign(run,{act,base:[0,0,15,25][act],pos:{f:kind==='boss'?(act===1?14:9):floor,type:kind,mod:null,gift:-1},route:0,line:{1:0,2:0,3:0},bossPick:boss?{[act]:boss}:{},cqDone:true,boonDone:true,xm:0});
 run.rv={id:['','ting','yan','lanpo'][act],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(act===3)run.rv3=run.rv;
 for(const [k,l] of skills)if(SK[k])run.skills[k]=l;run.stat.dmg+=.15*(act-1)*3+.03*floor;run.stat.maxhp+=100*act;computeStats();run.hp=S.maxHp;sbCore(kind);return battle
}
function walk127(mode,secs,each){
 const b=battle,p=player,dt=1/60;let r=17,ang=0,next=0,q=0;const rnd=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),M={t:0,n:0,quiet:0,long:0,sect:0,front:0};let ax=1,ay=0,ph=0;
 for(let i=0;i<60*secs&&battle===b&&!b.dead&&!b.won;i++){
  if(b.paused)b.paused=false;b.pendingLv=0;
  if(b.time>=next){next=b.time+.18;
   if(mode==='run'){if(rnd()<.07)ang+=(rnd()-.5)*2.4;ax=Math.cos(ang);ay=Math.sin(ang)}
   else if(mode==='circle'){ph+=.18*S.speed/210;ax=-Math.sin(ph);ay=Math.cos(ph)}
   else if(mode==='still'){ax=ay=0}
   else{let best=-1e9,bx=0,by=0;for(let k=0;k<16;k++){const a=k/16*6.2832,sx=Math.cos(a),sy=Math.sin(a);let s=.35*(sx*ax+sy*ay);
     for(const T of [.25,.55]){const x=p.x+sx*S.speed*T,y=p.y+sy*S.speed*T;for(const e of b.enemies)if(!e.dead){const d=Math.hypot(e.x-x,e.y-y)-e.r;if(d<150)s-=(d<14?6:0)+((150-d)/150)**2}for(const o of b.ebul)if(Math.hypot(o.x+o.vx*T-x,o.y+o.vy*T-y)<30)s-=3}
     if(s>best){best=s;bx=sx;by=sy}}ax=bx;ay=by}}
  TOUCH.on=!!(ax||ay);TOUCH.mx=ax;TOUCH.my=ay;keys.Space=false;run.hp=S.maxHp;updateBattle(dt);if(each)each(b,dt);
  if(i%6===0&&b.time>5){let mn=1e9,sec=0,fr=0;const v=Math.hypot(p.vx,p.vy)||1;for(const e of b.enemies){if(e.dead)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);mn=Math.min(mn,d-e.r);if(d<330){sec|=1<<((Math.atan2(dy,dx)+Math.PI)/6.2832*8&7);if((dx*p.vx+dy*p.vy)/(v*d)>.5)fr=1}}
   let c=0;for(let k=0;k<8;k++)c+=sec>>k&1;M.n++;M.sect+=c;M.front+=fr;if(mn<120||b.ebul.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<110))q=0;else{q+=.1;M.quiet++;M.long=Math.max(M.long,q)}}
 }
 M.t=b.time;return M
}`;
const kit=(e,n,lv,k)=>{const L=JSON.parse(e.call('JSON.stringify(Object.keys(SK).filter(k=>k!=="wrench"&&!SK[k].fuse))'));return JSON.stringify([...Array(n)].map((_,i)=>[L[(k+i*3)%L.length],lv]))};
const clean=(e,name)=>assert.deepEqual(JSON.parse(e.call('JSON.stringify(wlErrList().map(e=>[e.site,e.msg]).filter(x=>!/styleSheets/.test(x[1])))')),[],name);

// 1. 压力：同样的关、同样的走法，新旧各打一遍。一场打成什么样很看运气，所以连打三个种子取平均
const cases=[[1,5,'battle',3,2],[2,4,'battle',6,4]],sum={old:{q:0,l:0,s:0,f:0,n:0},now:{q:0,l:0,s:0,f:0,n:0}};
for(const [act,floor,kind,n,lv] of cases)for(const mode of ['run','circle','kite'])for(const [k,file] of [['old','wulin-c67308d8a457.js'],['now','']])for(const seed of [930,931,932]){
 const e=make(file,seed);e.call(BOT);e.call(`field127(${act},${floor},'${kind}',${kit(e,n,lv,act*5+floor+seed%7)})`);
 const m=JSON.parse(e.call(`JSON.stringify(walk127('${mode}',34))`)),z=sum[k];z.q+=m.quiet/m.n;z.l+=m.long;z.s+=m.sect/m.n;z.f+=m.front/m.n;z.n++;clean(e,act+'-'+floor+' '+mode+' '+k)
}
const avg=z=>({quiet:z.q/z.n,long:z.l/z.n,sides:z.s/z.n,front:z.f/z.n}),A=avg(sum.old),B=avg(sum.now),pct=x=>(x*100).toFixed(0)+'%';
assert(B.quiet<A.quiet*.6,'清静的时候没少多少 '+pct(A.quiet)+' → '+pct(B.quiet));assert(B.sides>A.sides+1,'没有围上来 '+A.sides.toFixed(1)+' → '+B.sides.toFixed(1));assert(B.front>.95&&B.front>A.front,'前面没人拦 '+pct(A.front)+' → '+pct(B.front));
console.log('压力：身边没人也没子弹的时间',pct(A.quiet),'→',pct(B.quiet),'；最长一段',A.long.toFixed(1),'→',B.long.toFixed(1),'秒；八个方向里平均有怪',A.sides.toFixed(1),'→',B.sides.toFixed(1),'；跑的时候前面有怪',pct(A.front),'→',pct(B.front));

// 2. 规矩：逐帧盯着
{let lunges=0,lines=0,jumps=0,shots=0,most=0;const leap=[];
 for(const [act,floor,kind,n,lv,mode] of [[1,3,'battle',2,1,'run'],[1,8,'battle',4,2,'kite'],[1,6,'elite',4,3,'kite'],[2,5,'battle',6,4,'circle'],[3,4,'battle',6,4,'run'],[3,6,'elite',6,4,'kite']]){
  const e=make('',930);e.call(BOT);e.call(`field127(${act},${floor},'${kind}',${kit(e,n,lv,act+floor)})`);
  const r=JSON.parse(e.call(`(()=>{const o={lunges:0,lines:0,jumps:0,shots:0,most:0,far:[],bad:[]},pos=new WeakMap(),seenL=new WeakSet(),wall=new WeakSet(),shotAt=[];let was=new Set();
   const inView=(x,y,r)=>Math.abs(x-cam.x)<VW/2-r&&Math.abs(y-cam.y)<VH/2-r,bad=s=>{if(o.bad.length<4)o.bad.push(battle.time.toFixed(2)+' '+s)};
   walk127('${mode}',46,b=>{const m=b.mind127;if(!m)return;const live=m.live.filter(e=>!e.dead);o.most=Math.max(o.most,live.length);
    if(live.length>6)bad('同时扑的太多 '+live.length);
    for(const e of live){const g=e.m127.lg;if(!g)continue;if(!seenL.has(g)){seenL.add(g);o.lunges++;if(g.w<.38)bad('蹲得太短 '+g.w);if(!inView(e.x,e.y,-e.r-6))bad('在画面外起跳');if(m.big&&g.to-b.time>g.w-.05)bad('头目出招时还扑');g.t0=b.time}
     if(g.ph===2&&!g.done){g.done=1;o.far.push(Math.hypot(e.x-g.x,e.y-g.y))}if(g.ph===1&&g.k0==null){g.k0=g.a;if(b.time-g.t0<.3)bad('提示不到 0.3 秒就扑')}if(g.ph===1&&g.k0!==g.a)bad('半路拐弯');g.held=g.ph<2&&e.stunT>0?(g.held||0)+1:0;if(g.held>2)bad('定住了还扑')}
    const w=m.wall;if(w&&!wall.has(w)){wall.add(w);o.lines++;const L=w.foes.map(e=>-(e.x-w.x)*Math.sin(w.g)+(e.y-w.y)*Math.cos(w.g)).sort((a,b)=>a-b);let gap=0;for(let i=1;i<L.length;i++)gap=Math.max(gap,L[i]-L[i-1]);if(gap<100)bad('队里没留缺口 '+gap.toFixed(0));for(const e of w.foes)if(inView(e.x,e.y,e.r))bad('队伍在眼前冒出来')}
    for(const e of b.enemies){const q=pos.get(e);if(q&&e.m127&&!e.dead&&!(e.charmT>0)&&!/^(burrow|blink|phase)$/.test(e.tr||'')&&Math.hypot(e.x-q[0],e.y-q[1])>150){o.jumps++;if(inView(e.x,e.y,e.r)||inView(q[0],q[1],e.r))bad('在眼前挪位置 '+e.type+' '+(e.tr||''))}pos.set(e,[e.x,e.y])}
    for(const f of b.enemies)if(f.m127&&f.type==='spitter'&&f.shootFx===.5&&!was.has(f)){o.shots++;if(!inView(f.x,f.y,-12))bad('看不见的地方放冷枪')}was=new Set(b.enemies.filter(f=>f.shootFx===.5))
   });return JSON.stringify(o)})()`));
  assert.deepEqual(r.bad,[],act+'-'+floor+' '+kind);lunges+=r.lunges;lines+=r.lines;jumps+=r.jumps;shots+=r.shots;leap.push(...r.far);if(process.env.LOOK)console.log(act+'-'+floor,kind,r.lunges,'扑',r.far.map(x=>x|0).join(' '),'队',r.lines,'绕',r.jumps,'枪',r.shots);most=Math.max(most,r.most);clean(e,'规矩 '+act+'-'+floor)
 }
 leap.sort((a,b)=>a-b);assert(leap.length>20&&leap[leap.length>>1]>120,'扑不出去 '+leap.map(x=>x|0));
 assert(lunges>60&&lines>4&&jumps>20&&shots>20,[lunges,lines,jumps,shots].join(' '));
 console.log('规矩：六场里扑了',lunges,'次（同时最多',most,'只，一扑',Math.round(Math.min(...leap))+'～'+Math.round(Math.max(...leap)),'远）、排队拦路',lines,'次、在画面外绕前',jumps,'次、开枪',shots,'次，没有一次违规')}

// 3. 定住、迷住、吓住的不听指挥；没分到活和关掉脑子时照旧；数值表一个没动
{const e=make('',930);e.call(BOT);e.call("field127(1,8,'battle',[['tanzhi',1]])");
 const r=JSON.parse(e.call(`(()=>{const b=battle,out=[];walk127('run',9);const L=b.enemies.filter(e=>Mind127.plain(e)&&e.m127?.role);
  for(const k of ['stunT','frozenT','charmT','fearT','confT']){const e=L.pop();e[k]=1;out.push(Mind127.drive(b,e,player,1/60,200));e[k]=0}
  const e=L.pop();out.push(Mind127.drive(b,e,{x:0,y:0},1/60,200));e.m127.role='';out.push(Mind127.drive(b,e,player,1/60,200));
  Mind127.off=true;const f=L.pop();out.push(Mind127.drive(b,f,player,1/60,200));const x=Mind127.toward(b,f,400,.6,.8);out.push(x[0]!==.6||x[1]!==.8);out.push(Mind127.tempo(b)!==1);out.push(Mind127.rate(b)!==Hunt120.rate(b));Mind127.off=false;
  return JSON.stringify(out)})()`));assert(r.every(x=>x===false),JSON.stringify(r));
 assert.equal(e.call('JSON.stringify(ET)'),make('wulin-c67308d8a457.js',930).call('JSON.stringify(ET)'))}

// 4. 首领不再被甩出画面；小怪给精英让场子
{const far=file=>{let d=0,n=0;for(const boss of ['capt','queen']){const e=make(file,930);e.call(BOT);e.call(`field127(1,14,'boss',${kit(e,4,3,5)},'${boss}')`);const r=JSON.parse(e.call("(()=>{let d=0,n=0;walk127('run',26,b=>{const e=b.boss;if(e&&b.time>6){d+=Math.hypot(e.x-player.x,e.y-player.y);n++}});return JSON.stringify([d,n])})()"));d+=r[0];n+=r[1]}return d/n};
 const a=far('wulin-c67308d8a457.js'),b=far('');assert(b<a*.6&&b<620,a.toFixed(0)+' → '+b.toFixed(0));console.log('首领：你一直跑的时候，离你平均',a.toFixed(0),'→',b.toFixed(0))}
{const e=make('',930);e.call(BOT);e.call("field127(1,8,'elite',[['tanzhi',1]])");
 const r=JSON.parse(e.call(`(()=>{const o={big:0,near:0,free:0,close:0,lunge:0};let t0=null;walk127('still',70,b=>{const m=b.mind127;if(!m||b.time<8)return;const n=b.enemies.filter(e=>!e.dead&&e.m127&&Math.hypot(e.x-player.x,e.y-player.y)<130).length;
  if(!m.big){t0=null;o.free++;o.close+=n;return}t0??=b.time;if(b.time-t0<1)return;o.big++;o.near+=n;if(m.live.some(e=>e.m127.lg&&e.m127.lg.ph===0))o.lunge++});return JSON.stringify(o)})()`));
 assert(r.big>30&&r.free>300,JSON.stringify(r));assert(r.near/r.big<r.close/r.free*.75,'精英出大招时小怪没让开 '+JSON.stringify(r));assert.equal(r.lunge,0);console.log('配合：精英出大招时贴在身边的小怪',(r.close/r.free).toFixed(1),'→',(r.near/r.big).toFixed(1),'只，也不扑')}

// 5. 快：两百多只一起上，一帧也只多花一点点
{const cost=file=>{const e=make(file,930);e.call(BOT);e.call("field127(2,5,'battle',[['tanzhi',1]])");e.call("for(let i=0;i<220;i++)spawnEnemy(['swarm','swarm','shell','spitter','burster'][i%5],Math.cos(i)*(200+i*2),Math.sin(i)*(200+i*2));for(const x of battle.enemies)x.hp=x.maxHp=1e9;player.inv=1e9;player.vx=160");
  let best=1e9;for(let k=0;k<5;k++){const t=process.hrtime.bigint();e.call('for(let i=0;i<60;i++){battle.time+=1/60;battle.enemies.forEach(x=>x.dead=false);updateEnemies(1/60)}');best=Math.min(best,Number(process.hrtime.bigint()-t)/6e7)}return best};
 const a=cost('wulin-c67308d8a457.js'),b=cost('');assert(b<a+1.2,'太慢 '+a.toFixed(2)+' → '+b.toFixed(2));console.log('速度：二百多只怪，一帧',a.toFixed(2),'→',b.toFixed(2),'毫秒')}
