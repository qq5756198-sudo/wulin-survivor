// 三声敲门。独立短局只通过 ?echo=1 进入。正常航程的委托不切换场景或当前主线。
const Echo121=(()=>{
 'use strict';
 const {cos,sin,PI,hypot,min,max}=Math;
 const title='三声敲门';
 const txt=['把两条龙的交点压在敌人身上。','把小怪卷成一团，借他们的命。','等飞弹近身，回头送还。','杀回来，再走半秒，让影子追上去。'];
 const first=['先救人','让全场听见'];
 const work=['工友轮流照料伤员，中途回复 15% 生命。','工友接通了吊机，每次收招会落下一记重锤。'];
 const tag=i=>'<span class="dot121" style="--ink:'+Craft121.styles[i].c+'">'+Craft121.styles[i].n+'</span>';
 const key=()=>TOUCH.dev?'点「裂」':'按 Q';
 let pick=0,leg=0,way=-1,log=null;
 const fresh=()=>({locks:0,casts:0,seconds:0,kills:0});
 function shell(n,head,body,foot,bg=0){
  state='story';clearUI();
  for(const k of ['dm','ni','cn'])document.getElementById(k)?.remove();
  const v=setUI('<section class="hull121"><img class="sky121" alt=""><div class="paper121"><header><span><i></i> 武林幸存者　/　'+n+'</span><b>V121</b></header><h2>'+head+'</h2>'+body+'<footer>'+foot+'</footer></div></section>','port121');
  const im=v.querySelector('.sky121');if(im)Art105.load(im,'./art105/vista117/'+String(bg).padStart(2,'0')+'.webp');
  return v
 }
 function bind(v,id,fn){
  const el=v.querySelector('#'+id);
  if(el)el.onclick=ev=>{ev?.preventDefault();if(v===UI.firstElementChild)fn()};
  return el
 }
 const back='<button id="story121">回到主线</button>';
 const exit=v=>bind(v,'story121',()=>{location.href=location.pathname});
 function menu(){
  if(!echoTrial121)return;
  battle=null;leg=0;way=-1;log=fresh();
  const cards=Craft121.styles.map((s,i)=>{
   const h=Hall107.byKey[s.k[0]];
   return '<button class="master121" style="--ink:'+s.c+'" id="school121'+i+'" aria-pressed="'+(i===pick)+'"><img alt=""><span><small>'+h.name+' · '+h.skill+'</small><b>'+s.n+'</b><em>'+txt[i]+'</em></span></button>'
  }).join('');
  const v=shell('短篇试招　／　独立进度',title,
   '<div class="story121"><p><b>禾二丫</b>　货单上写着空箱。刚才，里面有人敲了三下。</p><p><b>箱里的人</b>　别砸门！拆掉两把金锁，再把守卫引开。</p></div>'+
   '<div class="schools121">'+cards+'</div><p class="hint121"><strong>选一门武功配回身裂空斩。</strong> '+key()+' 穿过去，2 秒内再按一次杀回来。走进或穿过两把金锁，击败守卫。</p>',
   back+'<button class="play121" id="go121">进货舱　›</button>');
  const buttons=Craft121.styles.map((s,i)=>{
   const el=bind(v,'school121'+i,()=>{
    pick=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));sfx('slash')
   });
   Art105.load(el.querySelector('img'),Hall107.file(Hall107.byKey[s.k[0]]));return el
  });
  exit(v);const go=bind(v,'go121',()=>start(0));uiKey=e=>{if(e.code==='Enter'&&e.target?.tagName!=='BUTTON')go.click()}
 }
 function split(onPick,main=false){
  const introduction=main?'<p>咚，咚，咚。历飞雨朝货舱敲了三下，门里也回了三下。他用扳手撬开两把金锁。</p>':'';
  const opts=first.map((s,i)=>'<button class="fork121" id="line121'+i+'"><b>'+s+'</b><span>'+(i?'把电给广播室。':'把电给救生舱。')+(main?'接下来三战，':'下一战，')+work[i]+'</span></button>').join('');
  const v=shell(main?'船舱旧话　／　支线':'三声敲门　／　换班',
   '货单上，十二个人算一只空箱。','<div class="story121">'+introduction+'<p><b>老韩</b>　我们造了这条船。船一卖，他们说焊在船上的东西都得跟着走。</p><p><b>历飞雨</b>　你们也焊上去了？</p><p><b>老韩</b>　我也是头一回听说。就剩这点电，救生舱和广播室只能开一个。</p></div><div class="forks121">'+opts+'</div>',
   main?'<button id="later121">再想想</button>':back+'<p class="hint121">击败监工，拦下拖船。红线亮时，横向闪开。</p>',1);
  for(let i=0;i<2;i++)bind(v,'line121'+i,()=>onPick(i));
  if(main)bind(v,'later121',()=>onPick(-1));else exit(v)
 }
 function start(stage){
  if(!echoTrial121)return;
  leg=stage;battle=null;newRun();const k=Craft121.styles[pick].k[0];
  Object.assign(run,{act:1,base:0,route:0,line:{1:0,2:0,3:0},bossPick:{},boonDone:true,cqDone:true,packDone:true,scrollDone:true,champSeen:true,systemOn:true,xm:0,
   skills:{wrench:stage?3:2,[k]:stage?3:2},relics:[],level:stage?6:3,maxHpBase:stage?410:370,forms114:{known:[0],eq:0,lab:true,ink121:pick}});
  run.pos=run.map[stage?5:2][0];run.pos.type='battle';run.pos.mod=null;run.scenes[run.pos.f]=stage?1:0;computeStats();run.hp=S.maxHp;state='map';
  sbCore('battle');
  const b=battle;Object.assign(b,{champDone:true,rvChecked:true,_chS:true,_chD:true,rvDueF:0,supAt:0,mod:null,bounty:null,no7pace:true,shr:[],hz:[],dur:stage?60:48,chest:null,ult:0,skillT:{[k]:1.35,wrench:.65}});
  b.echo121={stage,way,prev:{x:0,y:0},locks:stage?[]:[{x:118,y:0},{x:-118,y:0}],casts:0,next:2.9,beat:0,salvo:1.7,shot:0,cut:6.5};
  const c=stage?{...RIVALS.mujia,n:'押船监工',ab:['charge','slam','ring'],spd:91}:{...CHAMPS[1],n:'熔铁守卫',ab:['charge','triple'],spd:70};
  const e=mkChampLike(c,stage?2420:1050,stage?200:178,0,{_pw:1,_paced:1,_h15:1,_b16:1,noChest:true,dmg:stage?12:8,adm:stage?12:8,xp:0,actT:2.25});
  b.enemies.push(e);b.champ=e;
  // 短局使用固定的监工招式，避免随机复活、镜像或反伤扭曲四路试招的比较。
  tApply(e,[]);
  for(const [x,y] of [[85,22],[65,-37],[-145,31],[-175,-43]])mob('swarm',x,y);
  player.needRelease=false
 }
 function mob(k,x,y){
  const e=spawnEnemy(k,x,y);if(e){e.xp=0;e.dmg*=.64}
 }
 function pass(b,a,d){
  const z=b.echo121;if(!z||z.stage||b.dead||b.won)return;
  for(const s of z.locks)if(!s.open&&Craft121.segment(s,a,d,47)){
   s.open=true;s.t=b.time;puff(s.x,s.y,12,'#ffdc8a',145,3,.34);sfx('slash')
  }
 }
 function hammer(b,a){
  if(!a||a.hammer||b.won||b.dead||b.time-a.t<.28)return;
  a.hammer=true;const o=a.at;
  puff(o.x,o.y,9,'#ffcd80',136,4,.3);fxSpr('ring',o.x,o.y,1.5,12);
  let n=0;const sk=CUR_SK;
  try{CUR_SK='talent';for(const e of b.enemies){
   if(!e.dead&&e.hp>0&&!(e.charmT>0)&&!e.drill112&&!e.shade114&&!e.actor88&&hypot(o.x-e.x,o.y-e.y)<150+e.r){
    rawDmg(e,tPD()*(e.shield?.045:e.big?.35:.65),'#ffc76c');if(++n>=6||b.won)break
   }
  }}finally{CUR_SK=sk}
 }
 function aid(b,id){
  if(id===1)return hammer(b,b.art121);
  if(!b.medic121&&run.hp<S.maxHp&&b.time>=(b.echo121?8:b.dur<96?min(10,b.dur*.38):10)){
   b.medic121=true;healPct(.15);puff(player.x,player.y,10,'#89f1bf',122,3,.44)
  }
 }
 function direct(b,dt){
  if(b.won||b.dead||b.paused)return;
  const z=b.echo121,t=b.time,p=player,e=b.champ;
  pass(b,z.prev,p);z.prev={x:p.x,y:p.y};
  if(z.stage)aid(b,z.way);
  if(t>=z.next&&b.enemies.length<28){
   const j=z.beat++,a=j*2.4;
   for(let i=0;i<(z.stage?5:3);i++){
    const r=268+30*(i%2),s=a+i*.45;
    mob(i===0&&j%2?'spitter':i===1&&j%3===2?'shell':'swarm',p.x+r*cos(s),p.y+r*sin(s))
   }
   z.next=t+(z.stage?2.55:3.15)
  }
  if(!e||e.dead)return;
  const hot=z.stage&&e.hp<e.maxHp*.5;
  if(t>=z.salvo){
   const base=Math.atan2(p.y-e.y,p.x-e.x),n=hot?4:z.stage?3:2,gap=z.shot++%3-1;
   for(let i=-n;i<=n;i++){
    if(z.stage&&i===gap)continue;
    const a=base+i*.26,v=hot?187:151;
    b.ebul.push({x:e.x,y:e.y,vx:cos(a)*v,vy:sin(a)*v,r:6,life:4,dmg:z.stage?8:5})
   }
   z.salvo=t+(hot?2.7:3.7)
  }
  if(z.stage&&t>=z.cut){
   const a=Math.atan2(p.y-e.y,p.x-e.x);
   for(const s of hot?[a,a+PI/2]:[a])b.lasers.push({x:p.x-cos(s)*560,y:p.y-sin(s)*560,ang:s,t:0,warn:1.2,fire:.26,len:1120,w:25,dmg:18,hit:false});
   z.cut=t+6.2
  }
 }
 function outcome(b){
  const z=b.echo121;if(!z||z.done||b.dead)return;
  if(b.champ?.dead&&z.locks.every(s=>s.open))result(b,true);
  else if(b.time>=b.dur)result(b,false)
 }
 function result(b,won){
  const z=b?.echo121;if(!z||z.done||b!==battle)return;
  z.done=true;b.paused=true;b.dead=!won;b.ended=true;b.won=won;
  if(TOUCH.dev)TOUCH.reset();uiKey=null;
  const now={locks:z.locks.filter(s=>s.open).length,casts:z.casts,seconds:b.time,kills:b.kills};
  if(won&&leg===0){log=now;sfx('lv');return split(i=>{way=i;start(1)})}
  const story=won?(way===0?'<p>十二盏救生灯亮了。最后一盏停在舷窗外。</p><p><b>老韩</b>　借把扳手。隔壁那条船上，也有人在敲。</p><p><b>历飞雨</b>　还借什么。我跟你去。</p>':'<p>广播里，老韩一个个报了工友的名字。拍卖官刚要关掉话筒，台下响起了三声敲击。</p><p>接着是第二条船，第三条……整座港口都停了工。</p><p><b>历飞雨</b>　听见没？这才叫散场。</p>'):
   '<p>'+(run.hp<=0?'这一回，拖船先冲出了港口。':!leg&&now.locks<2?'还有金锁没拆掉。跟着金色箭头，走进光圈也能开锁。':'时间到了。试试让回斩和收招都打中守卫。')+'</p><p>'+Craft121.styles[pick].txt+'</p>';
  const a=leg?log:fresh();
  const v=shell('短篇试招　／　'+(won?'尾声':'再战'),won?(way?'整个港口都听见了':'第十三把扳手'):'拖船开走了',
   '<div class="story121">'+story+'</div><div class="score121">'+tag(pick)+'<span>用时 '+(a.seconds+now.seconds).toFixed(1)+' 秒</span><span>出招 '+(a.casts+now.casts)+' 次</span><span>斩杀 '+(a.kills+now.kills)+'</span></div>',
   back+'<button id="menu121">换一门武功</button><button class="play121" id="retry121">'+(won?'另一个结局　›':'重试本关　›')+'</button>',won?2:0);
  exit(v);bind(v,'menu121',menu);bind(v,'retry121',()=>{if(won)way=1-way;start(leg)})
 }
 function front(g,b){
  const z=b.echo121;
  if(!z||z.done)return;
  const u=w2l(0,0);g.save();
  try{
   g.translate(u.x,u.y);g.scale(1/WU,1/WU);
   g.lineJoin='round';g.lineCap='round';g.globalAlpha=1;
   draw(g,b);
   const p=player;
   if(b.enemies.some(e=>!e.dead&&e.y>=p.y&&hypot(e.x-p.x,e.y-p.y)<e.r+51)){
    g.beginPath();g.moveTo(p.x-8,p.y-62);g.lineTo(p.x,p.y-56);g.lineTo(p.x+8,p.y-62);
    g.lineWidth=6;g.strokeStyle='#170f1d';g.stroke();
    g.lineWidth=3;g.strokeStyle='#ffedb6';g.stroke()
   }
  }finally{g.restore()}
 }
 function draw(g,b){
  const z=b.echo121,p=player,t=b.time;if(!z||z.stage)return;
  for(const s of z.locks){
   if(s.open&&t-s.t>.38)continue;
   const a=Math.atan2(s.y-p.y,s.x-p.x),r=32+(REDUCED?0:2*sin(t*4));
   g.save();
   try{
    g.strokeStyle=s.open?'#80ffcc':'#ffce66';g.fillStyle='#241728';g.lineWidth=3;g.shadowColor='#180e16';g.shadowBlur=3;
    if(!s.open&&hypot(s.x-p.x,s.y-p.y)>104){
     g.save();g.translate(p.x,p.y);g.rotate(a);g.beginPath();g.moveTo(50,-6);g.lineTo(59,0);g.lineTo(50,6);g.stroke();g.restore()
    }
    g.translate(s.x,s.y);g.beginPath();g.arc(0,0,s.open?r+77*(t-s.t):r,0,PI*2);g.stroke();
    if(s.open)continue;
    g.beginPath();g.arc(0,-6,8,PI,PI*2);g.stroke();g.fillRect(-12,-5,24,17);g.strokeRect(-12,-5,24,17);
    g.fillStyle='#ffd985';g.fillRect(-2,0,4,7)
   }finally{g.restore()}
  }
 }
 // 普通首战后选择是否接下委托，按实际胜场结算。读取存档不会重复发放。
 function dock(){return demo116||!run||Duo90.main()||Duo90.guest()?'':'<button id="knock121">'+(run.knock121?'已接应 · '+first[run.knock121.id]:'货舱 · 三声敲门')+'</button>'}
 function openDock(v,done){
  if(demo116||!run||Duo90.main()||Duo90.guest())return;
  const el=v.querySelector('#knock121');if(!el)return;
  if(run.knock121){el.disabled=true;return}
  bind(v,'knock121',()=>{const owner=run;split(id=>{
   if(run!==owner)return;
   if(id>=0){run.knock121={id,left:3};Save97.checkpoint(true)}
   Voyage116.home(done)
  },true)})
 }
 function active(b){return run?.knock121?.left>0&&b&&!b.echo121&&!b.team83&&!b.trial88&&!b.a84&&!b.a98&&!b.open78&&run.act<=3}
 function step(b){if(active(b)&&!b.paused&&!b.won&&!b.dead&&!b.v58wr)aid(b,run.knock121.id)}
 function settle(b){
  if(!active(b)||!b.won||b.dead||b.knockDone121||b.v58wr)return;
  b.knockDone121=true;run.knock121.left--
 }
 function news(b){
  return b.knockDone121&&run.knock121?.left===0?receipt():''
 }
 function receipt(){
  const x=run?.knock121;if(!x)return '';
  return '<div class="ink121"><b>三声敲门 · '+first[x.id]+'</b><p>'+(x.left?'还剩 '+x.left+' 战。'+work[x.id]:x.id?'广播里有人敲了三下。老韩回信了，今天整座港口都停了工。':'十三把扳手摆在你舱门口。老韩留了张纸条，隔壁船上也有人敲门，去不去？')+'</p></div>'
 }
 return {menu,start,pass,direct,outcome,result,front,news,dock,openDock,step,settle,receipt}
})();
