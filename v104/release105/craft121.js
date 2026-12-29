// V121 · 拆招。只接在已装备的精英主动技上。每次出手锁定一种路数，合招后保留原武功的路数。
const Craft121=(()=>{
 'use strict';
 const {cos,sin,PI,hypot,atan2,min,max}=Math;
 const styles=[
  {n:'双龙夹击',c:'#ffbf69',k:['xianglong','anran','hama','bangfa'],txt:'把敌人留在招式落点。双龙从两侧合围，正中吃满两击。'},
  {n:'借命成涡',c:'#e9a1cb',k:['xixing','qiankun','zhemei','jiuyin'],txt:'在落点卷回小怪。卷中三只或一个强敌，回 3% 生命。'},
  {n:'太极还锋',c:'#77e1ce',k:['taiji','jiuyang','yunv','tanzhi'],txt:'在弹雨里收招。震开近敌，接下来一秒最多反送五发普通飞弹。'},
  {n:'留影追斩',c:'#adbdff',k:['lingbo','dugu','yiyang','liumai'],txt:'收招后继续走位。半秒后，残影穿过你追斩最近的强敌。'}
 ];
 const pos=p=>({x:p.x,y:p.y}),len=(p,v)=>hypot(p.x-v.x,p.y-v.y);
 const ray=(p,a,r)=>({x:p.x+r*cos(a),y:p.y+r*sin(a)});
 const live=e=>e&&!e.dead&&e.hp>0&&!(e.charmT>0)&&!e.shade114&&!e.drill112&&!e.actor88;
 const big=(b,e)=>e.big||e.champ||e.duel84||b.boss===e||b.rival===e||b.elite===e;
 function owns(k){return run?.skills?.[k]>0||Object.keys(run?.skills||{}).some(id=>run.skills[id]>0&&FUSE[id]&&(FUSE[id].a===k||FUSE[id].b===k))}
 const source=i=>styles[i]?.k.find(owns);
 function selected(){const i=run?.forms114?.ink121;return Number.isInteger(i)&&source(i)?i:styles.findIndex((s,j)=>source(j))}
 function change(i){
  if(!Elite114.equip()||!Number.isInteger(i)||!source(i)||state==='battle'&&!battle?.paused)return false;
  run.forms114.ink121=i;
  if(state==='map'&&!run.forms114.lab)Elite114.change(run.forms114.eq);
  return true
 }
 function rows(){
  const i=selected(),s=styles[i],q=Elite114.equip();
  if(!s||!q)return '';
  const choices=styles.map((z,j)=>{const k=source(j);return k?'<button type="button" style="--ink:'+z.c+'" data-ink121="'+j+'" aria-pressed="'+(j===i)+'">'+Moves110.html(k)+'<span>'+z.n+'</span></button>':''}).join('');
  return '<div class="rowInk121">'+choices+'</div><p><b style="color:'+s.c+'">'+q.n+' × '+SK[source(i)].n+'</b>　'+s.txt+'</p><small>收招时生效 · 一次只选一种。完美闪避让冷却缩短 1.5 秒，每轮最多两次。</small>'
 }
 function refresh(){for(const el of UI.querySelectorAll(".stylePick121"))el.innerHTML=rows()}
 function picker(){const h=rows();return h?'<div class="ink121 stylePick121">'+h+'</div>':''}
 function learnText(o){
  if(!Elite114.modern()||!Elite114.equip()||o.t!=='new')return '';
  const i=styles.findIndex(s=>s.k.includes(o.k));
  return i<0||source(i)?'':' · 解锁「'+styles[i].n+'」'
 }
 document.addEventListener('click',ev=>{
  const el=ev.target?.closest?.('[data-ink121]');if(!el)return;
  const root=el.closest('.ink121');if(!root||!change(Number(el.getAttribute('data-ink121'))))return;
  refresh();sfx('slash')
 });
 function start(q){
  const b=battle;if(!b||b.trial88||b.v58wr||b.a84?.unseal)return;
  const i=selected();if(i<0)return;
  q.ink121=i;b.parry121=0;
  if(b.echo121){b.ready114=b.time+5.5;b.echo121.casts++}
 }
 function dodge(b){
  if(b.won||b.dead||!Elite114.equip()||selected()<0||!(b.ready114>b.time)||(b.parry121||0)>=2)return;
  b.parry121=(b.parry121||0)+1;b.ready114=max(b.time,b.ready114-1.5);
  b.flash121=b.time+.38
 }
 function finish(q,manual){
  const b=battle,i=q.ink121;if(i==null||!b||b.dead||b.won||b.trial88||b.a84?.unseal)return;
  const p=player,end=q.end||p,a=q.a;
  let at=q.id===0?{x:(q.o.x+end.x)/2,y:(q.o.y+end.y)/2}:live(q.e)&&len(q.e,p)<345?q.e:ray(p,a,58);
  if(i===2)at=p;
  b.art121={i,c:styles[i].c,o:pos(q.o),at:pos(at),a,t:b.time,origin:pos(p),unit:q.one,
   left:min(q.one*.65,tPD()*4.2),paid:new Map(),returned:0,pulses:0,phase:b.a98?.phase};
  if(b.echo121)Echo121.pass(b,q.o,q.end||p)
 }
 function segment(e,a,b,width){
  const dx=b.x-a.x,dy=b.y-a.y;
  const t=max(0,min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1)));
  return hypot(e.x-a.x-t*dx,e.y-a.y-t*dy)<width+(e.r||0)
 }
 // 单次收招的总量、强敌、护盾分别限幅。追加伤害只走原游戏的受伤通道。
 function deal(b,v,group,k){
  const saved=CUR_SK;try{
   CUR_SK='talent';
   for(const e of group){
    if(b.won||b.dead||v.left<1)break;
    if(!live(e))continue;
    const was=v.paid.get(e)||0;
    const d=Math.floor(min(v.left,v.unit*k,v.unit*(big(b,e)?.12:.25)-was));
    if(d<1)continue;
    v.left-=d;v.paid.set(e,was+d);rawDmg(e,e.shield?d*.15:d,v.c)
   }
  }finally{CUR_SK=saved}
 }
 function tick(b,dt){
  const v=b.art121;if(!v||b.paused||b.twin?.down===1)return;
  const t=b.time-v.t,p=player,z=v.at;
  if(b.won||b.dead||t>1.15||b.a84?.unseal||v.phase!==b.a98?.phase){b.art121=null;return}
  const near=(o,r)=>b.enemies.filter(e=>live(e)&&len(e,o)<r+e.r).sort((a,c)=>len(a,o)-len(c,o));
  if(v.i===0){
   if(t>=.23&&!v.pulses){v.pulses=1;deal(b,v,near(z,137),.115)}
   if(t>=.39&&v.pulses===1){v.pulses=2;deal(b,v,near(z,72),.135)}
  }else if(v.i===1&&t<.95){
   const es=near(z,207);
   if(!v.pulses&&(es.length>=3||es.some(e=>big(b,e)))){
    v.pulses=1;healPct(.03)
   }
   for(const e of es){
    if(big(b,e)||e.act==='charge'||e.shield)continue;
    const d=len(z,e)||1,r=min(1,dt*4)*max(0,d-39)/d;
    e.x+=(z.x-e.x)*r;e.y+=(z.y-e.y)*r
   }
   if(t>.63&&!v.crush){v.crush=1;deal(b,v,near(z,126),.16)}
  }else if(v.i===2&&t<1){
   if(!v.pulses){v.pulses++;const es=near(p,141);deal(b,v,es,.105);
    for(const e of es)if(!big(b,e)&&live(e)){const k=285/(len(e,p)||1);e.kbx=(e.x-p.x)*k;e.kby=(e.y-p.y)*k}
   }
   for(const bl of b.ebul){
    if(v.returned>=5)break;
    if(!bl||bl.own||bl.hard||bl.boss||bl.v68||bl.r>12||!(bl.life>0)||!(bl.dmg>0)||len(p,bl)>129)continue;
    const e=near(bl,480)[0],a=e?atan2(e.y-bl.y,e.x-bl.x):atan2(-bl.vy,-bl.vx);
    bl.own=true;bl.vx=420*cos(a);bl.vy=420*sin(a);bl.life=1.2;bl.dmg=max(1,Math.floor(v.unit*.032));v.returned++
   }
  }else if(v.i===3&&t>=.48&&!v.pulses){
   const es=near(p,365),e=es.find(e=>big(b,e))||es[0];
   v.pulses=1;v.mid=pos(p);v.end=ray(p,e?atan2(e.y-p.y,e.x-p.x):v.a,e?len(p,e)+44:167);
   deal(b,v,[...new Set([e,...b.enemies.filter(e=>live(e)&&(segment(e,v.o,p,34)||segment(e,p,v.end,34)))])],.205)
  }
 }
 function draw(g,b){
  const v=b.art121,p=player;if(!p)return;
  const U=w2l(0,0);g.save();
  try{
   g.translate(U.x,U.y);g.scale(1/WU,1/WU);g.lineCap='round';
   
   if(b.flash121>b.time){
    g.strokeStyle='#ffdf8d';g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,39+(b.time+.38-b.flash121)*26,0,PI*2);g.stroke()
   }
   if(!v)return;
   const t=b.time-v.t,c=v.c,z=v.at;
   if(v.hammer&&t>=.28&&t<.62&&!REDUCED){
    const h=(t-.28)/.34;g.globalAlpha=(1-h)*.78;
    Moves110.draw(g,'wrench',z.x,z.y-28-74*(1-h)**3,100,100,h*.6)
   }
   if(REDUCED){g.globalAlpha=.46;g.lineWidth=3;g.strokeStyle=c;g.beginPath();g.arc(v.i===2?p.x:z.x,v.i===2?p.y:z.y,v.i===2?116:64,0,2*PI);g.stroke();return}
   const alpha=min(1,max(.42,fxK()+.16))*max(0,min(1,(1.09-t)*4));
   const stroke=(fn,w=4,k=1)=>{g.globalAlpha=k*alpha;g.lineWidth=w;g.strokeStyle=c;g.beginPath();fn();g.stroke();g.globalAlpha=alpha};
   const arc=(o,r,a=0,s=PI*2,w=3)=>stroke(()=>g.arc(o.x,o.y,r,a,a+s),w);
   const line=(o,d,w)=>stroke(()=>{g.moveTo(o.x,o.y);g.lineTo(d.x,d.y)},w);
   g.globalAlpha=alpha;
   if(v.i===0&&t<.67){
    const u=min(1,t/.39),a=v.a+PI/2;
    for(const h of [1,-1]){
     const point=f=>{const s=ray(z,a,h*183*(1-f));return ray(s,v.a,h*sin(f*PI)*48)};
     const head=point(u),angle=atan2(head.y-point(u-.04).y,head.x-point(u-.04).x);
     for(let j=1;j<=6;j++)line(point(u-(j-1)*.065),point(u-j*.065),12-j*1.65);
     Moves110.draw(g,'xianglong',head.x,head.y,86,86,angle)
    }
    if(t>.36)arc(z,15+240*(t-.36),0,2*PI,4)
   }else if(v.i===1&&t<.97){
    for(let j=0;j<3;j++)arc(z,36+(1-min(1,t*1.4))*(60+42*j),t*6+2.09*j,1.85,5-j);
    Moves110.draw(g,'xixing',z.x,z.y,94,94,-4*t)
   }else if(v.i===2){
    for(let h=0;h<2;h++){arc(p,118,PI*h+t*5,2.28,4);const d=ray(p,PI*h+t*5,118);Moves110.draw(g,'taiji',d.x,d.y,52,52,-t*5)}
   }else if(v.i===3&&t<.91){
    const a=v.mid||p,d=v.end||a,u=min(1,max(0,(t-.48)*3.5)),o=u<.5?v.o:a,r=u<.5?a:d,k=u<.5?u*2:u*2-1;
    const s=p._spr;line(v.o,a,v.mid?6:1.6);if(v.end)line(a,d,5);
    const x=o.x+(r.x-o.x)*k,y=o.y+(r.y-o.y)*k;
    if(s){g.save();try{g.globalAlpha=.56*alpha;g.translate(x,y+30);g.scale(WU,WU);drawSpr(g,s[0],s[1],0,0,s[2],1)}finally{g.restore()}}
    Moves110.draw(g,'dugu',x,y,73,73,atan2(r.y-o.y,r.x-o.x))
   }
  }finally{g.restore()}
 }
 return {styles,selected,source,change,refresh,picker,learnText,start,dodge,finish,segment,tick,draw}
})();
