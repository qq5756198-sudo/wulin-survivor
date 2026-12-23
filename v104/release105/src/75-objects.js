// ================= V105：机关、宝箱、补给都是看得见的东西 =================
const OBJ105={"s":200,"c":7,"k":["stele","beacon","pod","scroll","spring","cluster","trap","mirror","bell","pair","chest","chest2","supply","page","fire","lock","lens","gate","star"]};
const Dev105=(()=>{const F=Fx105,im=img105('objs'),{PI,sin,cos,min,max,abs,hypot,atan2}=Math,TAU=PI*2,ix=Object.fromEntries(OBJ105.k.map((k,i)=>[k,i]));
 const SZ={stele:58,beacon:52,pod:46,scroll:32,spring:56,cluster:44,trap:44,mirror:52,bell:58,pair:56,chest:36,chest2:38,supply:36,page:30,fire:38,lock:38,lens:46,gate:52,star:46},RAD={stele:70,beacon:50,pod:60,scroll:44,spring:70,cluster:50,trap:40,mirror:85,bell:60,pair:56,chest:50,supply:46,page:53,fire:51,lock:60,safe:73};
 const COL={stele:'#ffd76a',beacon:'#ff7a5a',pod:'#6ff0c8',scroll:'#c9a8ff',spring:'#6fdcff',cluster:'#c98aff',trap:'#ffb04a',mirror:'#8deaff',bell:'#ffcf5a',pair:'#a8ffce',chest:'#ffd264',supply:'#7cffb6',page:'#ffdd7e',fire:'#59fff0',lock:'#ffe290',safe:'#8dfbd0',lens:'#ffd98a',gate:'#7dffdc',star:'#b9bfff'};
 const ok=()=>ok105(im)&&F.ready();
 // x,y 脚底；size 边长（跟当前画笔单位走）
 function obj(g,k,x,y,size,a=1){const i=ix[k];if(i==null)return;const s=OBJ105.s,al=g.globalAlpha;g.globalAlpha=al*a;g.drawImage(im,i%OBJ105.c*s,Math.floor(i/OBJ105.c)*s,s,s,x-size/2,y-size*.92,size,size);g.globalAlpha=al}
 function range(g,q,r,c,a){g.save();g.translate(q.x,q.y);g.scale(1,.82);g.globalAlpha=a*.5;F.put(g,'pool',c,0,0,r*2.1,r*2.1,(battle.time||0)*.3);g.globalAlpha=a;F.put(g,'rim',c,0,0,r*2.1,r*2.1,(battle.time||0)*-.4);g.restore()}
 const near=(o,r)=>{const d=hypot(player.x-o.x,player.y-o.y);return F.sat(1.6-d/(r+110))};
 function one(o,k){const q=w2l(o.x,o.y),t=battle.time;o._q=q;const flat=k==='pair'||k==='trap'||k==='spring',s=SZ[k]||44,bob=k==='scroll'||k==='page'?sin(t*3+o.x)*1.6-3:k==='mirror'?0:0,n=near(o,RAD[k]||60),done=o.done;
  if(!done&&n>0)range(LC,q,(RAD[k]||60)/WU,COL[k],n*.75);if(!flat)Ground105.has('rock')&&LC.drawImage(Ground105.softTex(),q.x-s*.5,q.y-s*.16,s,s*.3);
  if(k==='bell'){LC.save();LC.translate(q.x,q.y);const sw=n>0?sin(t*7)*.035*n:0;LC.rotate(sw);obj(LC,k,0,flat?s*.42:3,s);LC.restore()}else obj(LC,k,q.x,q.y+(flat?s*.3:3)+bob,s,done?.5:1)}
 drawShrLo=function(){const b=battle;if(!b||!ok())return;const L0=[];for(const o of b.shr||[])if(!o.done||o.k==='trap'||o.k==='stele')L0.push([o,o.k]);const f=b.shr89;if(f&&!f.done){L0.push([f,f.k]);if(f.other)L0.push([f.other,'pair'])}L0.sort((a,c)=>a[0].y-c[0].y);for(const [o,k] of L0)one(o,k)};
 drawShrGlow=function(){const b=battle;if(!b)return;const t=b.time;for(const o of [...(b.shr||[]),b.shr89,b.shr89&&b.shr89.other]){if(!o||o.done||!o._q)continue;const k=o.k;glow(o._q.x,o._q.y-(k==='pair'||k==='trap'?2:16),20+sin(t*3+o.x)*2,COL[k]||'#ffd76a',.34)}};
 const oldChest=drawChest;drawChest=function(){const b=battle,c=b.chest;if(!ok())return oldChest();drawV12Lo();if(!c)return;const q=w2l(c.x,c.y),bob=c.opened?0:-abs(sin(b.time*3))*2,drop=c.t<.4?(1-c.t/.4)*30:0;LC.drawImage(Ground105.softTex(),q.x-20,q.y-5,40,11);obj(LC,c.opened?'chest2':'chest',q.x,q.y+4+bob-drop,c.opened?38:36);c._q={x:q.x,y:q.y+bob-drop}};
 const oldSup=drawV12LoBase;drawV12LoBase=function(){const b=battle,s=b&&b.sup;if(!s||s.got)return;if(!ok())return oldSup();const q=w2l(s.x,s.y),u=s.t<.9?1-s.t/.9:0,z=1-u*u*.0;LC.globalAlpha=1-u*.6;LC.drawImage(Ground105.softTex(),q.x-18*(1-u*.5),q.y-5,36*(1-u*.5),10);LC.globalAlpha=1;obj(LC,'supply',q.x,q.y+4-u*u*110,36*z)};
 // 第四、五幕的目标：金页、青焰、金锁、太极图
 function goal(g,o,t){if(!ok())return false;const q=w2l(o.x,o.y),r=o.r/WU,k=o.kind,c=k==='lock'||k==='page'?'#ffd76a':'#61ffe1';g.save();g.translate(q.x,q.y);g.globalAlpha=.5;F.put(g,'pool',c,0,0,r*2.1,r*2.1,t*.4);g.globalAlpha=1;F.put(g,'rim',c,0,0,r*2.12,r*2.12,-t*.5);
  if(k==='taiji'||k==='safe'){g.globalAlpha=.9;F.put(g,'taiji',null,0,0,r*1.5,r*1.5,t*1.6);g.globalAlpha=1}else if(k==='page'||k==='fire'||k==='lock')obj(g,k,0,10+sin(t*3)*1.5,k==='page'?34:42);else if(k==='water'){obj(g,'spring',0,16,46);g.lineCap='round';g.lineWidth=4.5;g.strokeStyle='#0b0a0f';g.beginPath();g.arc(0,0,r-5,0,TAU);g.stroke();g.lineWidth=3;g.strokeStyle='#ffd76a';g.beginPath();g.arc(0,0,r-5,-PI/2,-PI/2+TAU*o.value/1.25);g.stroke()}
  g.restore();return true}
 // 每条路线自己的机关：聚气灯、穿风门、引星石
 function story(g,s,k,c,t,pulse){if(!ok())return false;const A=.95;g.globalAlpha=A;
  if(k===0){F.put(g,'rim',c,0,0,119,119,t*.4);g.globalAlpha=.28;F.put(g,'pool',c,0,0,119,119,-t*.3);g.globalAlpha=1;obj(g,'lens',0,20,84);if(s.held>0)gauge(g,0,-74,15,s.held*.5,c)}
  else if(k===1){g.save();g.rotate(s.heading);g.globalAlpha=.55;F.ribbon(g,[{x:0,y:-40},{x:0,y:40}],15,c,t*200);g.globalAlpha=.95;for(const y of [-40,40]){F.put(g,'orb',c,0,y,17,17)}for(let j=0;j<3;j++){const u=(t*.9+j/3)%1;g.globalAlpha=sin(u*PI)*.9;F.put(g,'needle',c,-52+u*88,0,30,9)}g.restore()}
  else{const o=s.o,u=s.ball,x=u?u.x-o.x:0,y=u?u.y-o.y:0,dx=player.x-o.x,dy=player.y-o.y,lined=u&&v57Seg(0,0,x,y,dx,dy)<36;if(u){g.globalAlpha=lined?.75:.3;F.ribbon(g,[{x,y},{x:dx,y:dy}],lined?11:7,lined?'#fff0b0':c,t*-300);g.globalAlpha=1;F.put(g,'needle',c,x-cos(u.a)*8,y-sin(u.a)*8,46,15,u.a);F.put(g,'orb',c,x,y,16,16)}g.globalAlpha=lined?1:.75;F.put(g,'rim',lined?'#fff0b0':c,0,0,76,76,t*.5);g.globalAlpha=1;obj(g,'star',0,26,72)}
  return true}
 function gauge(g,x,y,r,v,c){g.save();g.lineCap='round';if(g!==EC&&g!==PC){g.lineWidth=7;g.strokeStyle='rgba(11,10,15,.85)';g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}g.lineWidth=4.5;g.strokeStyle=c;g.beginPath();g.arc(x,y,r,-PI/2,-PI/2+TAU*max(.001,min(1,v)));g.stroke();g.restore()}
 // 屏幕上的名字和指向：走近才报名字；出屏只留一枚小图标
 function hud(b,g,m,place,desc){if(!ok())return false;const N=CTX105,t=b.time,p=player,pins=[],unit=PX/WU,f=b.shr89;let shown=0;
  // 让开头顶的招名牌子
  for(const k of Cast105.boxes())(b.filled89||(b.filled89=[])).push({x:k.x+k.w/2,y:k.y+k.h/2,w:k.w,h:k.h});
  const text=(s,x,y,sz,c,al='left',w=600)=>{g.font=w+' '+sz+'px '+FP;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=3;g.strokeStyle='rgba(11,10,15,.9)';N.strokeText.call(g,s,x,y);g.fillStyle=c;N.fillText.call(g,s,x,y)};
  // 名牌不压住主角：撞上就挪到头顶，再不行挪到脚下
  const me=scr(p.x,p.y),pd=b.pd105!=null&&t-b.pd105<1.25,high=pd?max(36*PX,TOUCH.dev||H<520?108:142):36*PX,half=pd?70:16*PX,off=(yy,xx,w,h)=>{if(abs(me.x-xx)>w/2+half||yy+h/2<me.y-high||yy-h/2>me.y+16*PX)return yy;const up=me.y-high-4*PX-h/2;return up>80?up:me.y+20*PX+h/2};
  function mark(o,k,prog=null,tip='',main=false){if(!o||o.done||!desc[k])return;const [n,hint,r]=desc[k],c=COL[k]||'#ffd76a',q=scr(o.x,o.y),x=q.x,y=q.y,d=hypot(p.x-o.x,p.y-o.y),close=d<r+115,kk=k==='safe'?'pair':k;
   if(x<16||y<60||x>W-16||y>H-16){if(!main&&d>900)return;const a=atan2(y-H/2,x-W/2),dx=cos(a),dy=sin(a),len=min((W/2-44)/max(.001,abs(dx)),(H/2-(dy<0?92:40))/max(.001,abs(dy)));let u=W/2+len*dx,v=H/2+len*dy;if(m&&v>H-150&&(u<190||u>W-190))v=H-170;if(pins.some(q=>abs(q.x-u)<40&&abs(q.y-v)<34))return;pins.push({x:u,y:v});g.save();g.translate(u,v);g.globalAlpha=main?.95:.7;g.fillStyle='rgba(11,10,15,.78)';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.lineWidth=2;g.strokeStyle=c;g.stroke();obj(g,kk,0,12,25);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(25,0);g.lineTo(17.5,-6);g.lineTo(17.5,6);g.fill();g.restore();return}
   if(!close&&!tip&&!(prog>0))return;if(shown>=2&&!tip&&!(prog>0))return;shown++;const s1=n,s2=tip||hint,z1=m?15:16,z2=13;g.font='700 '+z1+'px '+FP;const w1=g.measureText(s1).width;g.font='500 '+z2+'px '+FP;const w2=s2?g.measureText(s2).width+9:0,w=w1+w2+20,h=prog>0?29:25,xx=max(w/2+6,min(W-w/2-6,x)),yy=place(b,xx,off(max(74,min(H-20,y-(SZ[k]||44)*PX*.98-12)),xx,w,h),w,h);if(yy==null)return;
   g.save();g.fillStyle='rgba(11,10,15,.8)';g.beginPath();g.roundRect?g.roundRect(xx-w/2,yy-h/2,w,h,7):g.rect(xx-w/2,yy-h/2,w,h);g.fill();g.fillStyle=c;g.fillRect(xx-w/2+6,yy-6-(prog>0?2:0),3,12);if(prog>0){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(xx-w/2+7,yy+h/2-6,w-14,3);g.fillStyle=c;g.fillRect(xx-w/2+7,yy+h/2-6,(w-14)*min(1,prog),3)}g.restore();const lift=prog>0?-2:0;text(s1,xx-w/2+13,yy+1+lift,z1,c,'left',700);if(s2)text(s2,xx-w/2+13+w1+8,yy+1+lift,z2,'#f4ecdc','left',500)}
  const a=b.a84;if(a?.goal)mark(a.goal,a.goal.kind,null,'',true);if(a?.aim?.safe&&a.i===2)mark(a.aim.safe,'safe',null,'',true);if(b.chest&&!b.chest.opened)mark(b.chest,'chest',null,'',true);if(b.sup&&!b.sup.got&&b.sup.t>.88)mark(b.sup,'supply',null,'',true);
  if(f&&!f.done){if(f.k==='pair'&&f.first){const G=f.first===1?f.other:f;mark(G,'pair',f.charge,'踩这里 '+max(0,f.until-t).toFixed(1)+' 秒',true)}else{mark(f,f.k,f.until?f.charge:null,f.until?'反弹中 '+max(0,f.until-t).toFixed(1)+' 秒':'',true);if(f.other)mark(f.other,'pair',null,'',true)}}
  for(const o of (b.shr||[]).slice().sort((a,c)=>hypot(a.x-p.x,a.y-p.y)-hypot(c.x-p.x,c.y-p.y))){const k=o.k;mark(o,k,k==='stele'?o.t/3:k==='pod'?o.t/2.5:k==='spring'&&near(o,70)>.9?o.left/.35:null,o.cd>0?'再等 '+Math.ceil(o.cd)+' 秒':'')}
  const x=b.flash89;if(x&&t-x.t<.45){const u=(t-x.t)/.45,q=scr(x.x,x.y),R=x.r*unit*Math.sqrt(u);g.save();g.globalAlpha=1-u;F.put(g,'rim',x.col,q.x,q.y,R*2.1,R*2.1,u*3);g.restore()}
  return true}
 // 第五幕：天上的七个太阳、藏书页、囚锁
 function suns(g,z,t){if(!ok())return false;for(const o of z.suns){if(o.got){g.globalAlpha=.6;F.put(g,'orb','#5a86a8',o.x,o.y,26,26);g.globalAlpha=1;continue}const lit=z.near===o,k=1+.05*sin(t*4+o.n);if(z.sky){g.globalAlpha=lit?1:.5;F.put(g,'rim',lit?'#61ffe1':'sun',o.x,o.y,lit?134:112,lit?134:112,t);g.globalAlpha=1}F.flare(g,o.x,o.y,62,'#ffb040',.6);F.put(g,'charge','sun',o.x,o.y,98*k,98*k,t*1.1+o.n);F.put(g,'burst','sun',o.x,o.y,92,92,t*.5+o.n,2);F.put(g,'orb','sun',o.x,o.y,38*k,38*k)}return true}
 function chap(g,z,o,t){if(!ok())return false;const r=o.anchor98?42:47;g.globalAlpha=.5;F.put(g,'pool','gold',o.x,o.y,r*2.1,r*2.1,t*.4);g.globalAlpha=1;F.put(g,'rim','gold',o.x,o.y,r*2.12,r*2.12,-t*.5);if(o.anchor98){g.save();g.lineCap='round';g.lineWidth=5;g.strokeStyle='#61ffe1';g.beginPath();g.arc(o.x,o.y,r+7,-PI/2,-PI/2+TAU*max(.001,min(1,o.hp/o.maxHp)));g.stroke();g.restore();return true}obj(g,z.key==='archive'?'page':'lock',o.x,o.y+26+sin(t*3)*2,z.key==='archive'?62:74);return true}
 return {obj,goal,story,hud,gauge,ok,suns,chap}
})();
// ---------- 合击：龙、剑、裂地、日轮……和武功用同一套材质 ----------
const Combo105=(s,g)=>{const F=Fx105;if(!F.ready())return false;const {PI,sin,cos,min,max,hypot,atan2,floor}=Math,TAU=PI*2,al=min(1,fxK()*1.6),low=Perf85.busy;
 for(const f of s.fx){const u=(s.t-f.start)/(f.end-f.start);if(u<0||u>=1)continue;const fade=min(1,(1-u)*3),r=f.r||0,c=f.c,x=f.p?.x??f.x,y=f.p?.y??f.y;g.save();g.translate(x,y);const A=al*fade;g.globalAlpha=A;
  if(f.z){const d=hypot(f.z.x-x,f.z.y-y)||1;g.rotate(atan2(f.z.y-y,f.z.x-x));const X=d*min(1,u*1.35),w=sin(u*TAU)*14;
   if(f.type==='dragon'){const Q=[];for(let j=0;j<=12;j++){const h=1-j/12;Q.push({x:X-h*min(260,X),y:w+sin(h*8+u*9)*h*30})}F.ribbon(g,Q,40,'gold',u*-900);const t=F.tex('dragon'),n=12;for(let j=0;j<n;j++){const a=Q[j],b=Q[j+1];g.save();g.translate(a.x,a.y);g.rotate(atan2(b.y-a.y,b.x-a.x));g.drawImage(t.c,j/n*t.w,0,t.w/n+1,t.h,-.4,-21,hypot(b.x-a.x,b.y-a.y)+1,42);g.restore()}const h=F.tex('dhead');g.drawImage(h.c,X-36,w-44,80,80*h.h/h.w)}
   else if(f.type==='rock'){F.line(g,[{x:0,y:0},{x:X,y:0}],34,F.pat(g,'crust',c),F.Z);for(let i=0;i<7;i++){const q=(i+.5)/7;if(q>u*1.6)break;const v=F.sat((u*1.6-q)*2);F.put(g,'rock','stone',d*q,-sin(v*PI)*34*(i%2?.6:1),22,22,i+v*3,i)}}
   else if(f.type==='dart'){const X2=d*min(1,u*2.5);F.ribbon(g,[{x:d*max(0,u*2-1),y:0},{x:X2,y:0}],12,c,u*-900);F.put(g,'needle',c,X2,0,58,17)}
   else if(f.type==='slash'){F.put(g,'slash',c,d*.5,0,d*.36,d*.8,PI/2,0,.5,.5)}
   else{F.ribbon(g,[{x:max(0,d*u*2-150),y:0},{x:d*min(1,u*2),y:0}],16,c,u*-900);F.put(g,'sword',c,d*min(1,u*2),0,92,24)}
   g.restore();continue}
  const e=1-(1-u)**3;switch(f.type){
   case 'portal':g.rotate(f.ang||0);g.scale(.42,1);F.put(g,'swirl',c,0,0,150,150,u*8);F.put(g,'rim',c,0,0,150,150,u*3);break;
   case 'vortex':F.put(g,'swirl',c,0,0,r*2*(1-.7*u),r*2*(1-.7*u),u*9);F.put(g,'charge',c,0,0,r*2.2*(1-.5*u),r*2.2*(1-.5*u),u*12);break;
   case 'ghost':g.globalAlpha=A*.8;F.put(g,'smoke',c,0,-12,70,70,0,floor(u*4)%4);F.put(g,'palm',c,cos(f.ang||0)*(20+u*44),sin(f.ang||0)*(20+u*44)-12,58,58,(f.ang||0)+PI/2);break;
   case 'mirror':F.put(g,'rim',c,0,0,r*2.1*(1-u*.9),r*2.1*(1-u*.9),u*TAU);for(let i=0;i<6;i++){const a=i*PI/3+u*TAU,q=r*(1-u*.9);F.put(g,'ice',c,cos(a)*q,sin(a)*q,34,34,a)}break;
   case 'swords':{const q=r*(1-min(1,max(0,(u-.49)*4.5)));g.globalAlpha=A*.7;F.put(g,'rim',c,0,0,q*2.1,q*2.1,u);g.globalAlpha=A;const o=min(u,.49)*.73;for(let i=0;i<9;i++){const a=o+i*TAU/9;F.put(g,'sword',c,-cos(a)*q,-sin(a)*q,84,22,a)}break}
   case 'sun':{const h=r*(.27+.73*u);F.put(g,'rim','sun',0,0,h*2.1,h*2.1,u*2);if(!low){g.globalAlpha=A*.5;F.put(g,'burst','sun',0,0,h*1.5,h*1.5,0,floor(u*7))}g.globalAlpha=A;for(let i=0;i<12;i++){const a=u*.63+i*PI/6;F.put(g,'flame','sun',cos(a)*h,sin(a)*h,26,38,a+PI/2,floor(u*30+i)%8,.5,.85)}break}
   case 'bolt':F.put(g,'bolt',c,0,-r/2,r,54,PI/2,floor(u*14)%4);g.scale(1,.6);F.put(g,'burst',c,0,0,120,120,0,floor(u*8));F.put(g,'rim',c,0,0,60+110*u,60+110*u);break;
   case 'moon':{const a=(f.ang||0)+(f.dir||1)*2*TAU*u;F.put(g,'whirl',c,0,0,r*2.12,r*2.12,f.dir<0?a+PI:a,0);F.put(g,'sword',c,cos(a)*r,sin(a)*r,78,20,a+(f.dir||1)*PI/2);break}
   case 'anvil':{const h=r*e;F.put(g,'crack','stone',0,0,r*1.9,r*1.9);F.put(g,'rim',c,0,0,h*2.1,h*2.1,u);for(let i=0;i<9;i++){const a=i*TAU/9;F.put(g,'rock','stone',cos(a)*h*.9,sin(a)*h*.9-sin(u*PI)*26,20*(1-u*.5),20*(1-u*.5),u*6+i,i)}break}
   default:F.put(g,'rim',c,0,0,r*2.1*e,r*2.1*e,u*2);if(!low){g.globalAlpha=A*.6;F.put(g,'burst',c,0,0,min(200,r*1.5),min(200,r*1.5),0,floor(u*8))}}
  g.restore()}return true};
{const wr=(o,k,w)=>{const f=o[k];if(typeof f==='function')o[k]=function(){const a=arguments,z=this;return Skin105.run(w,()=>f.apply(z,a))}};wr(Tour97,'paint',true);wr(Clash87,'world',true);wr(Act84,'ground',false);wr(Chapter98,'ground',true);wr(Team83,'ground',false);wr(Team83,'beam',false)}

drawWorldFx=(f=>function(){return Skin105.run(true,f)})(drawWorldFx);
// 残留的光斑、浮尘
drawGoo=function(){const b=battle;if(!b.goo)return;const F=Fx105,go=F.ready();b.goo=b.goo.filter(q=>{const a=b.time-q.t0;if(a>9)return false;if(!go)return true;const p=w2l(q.x,q.y),r=q.r*Math.min(1,a*6)/WU*2.1;if(p.x+r<0||p.x-r>LW||p.y+r<0||p.y-r>LH)return true;EC.save();EC.translate(p.x,p.y);EC.scale(1,.46);EC.globalAlpha=Math.min(1,(9-a)/2)*.34;F.put(EC,'pool',q.col,0,0,r*2,r*2,q.seed);EC.restore();EC.globalAlpha=1;return true})};
drawDust=function(t){if(!dust)dust=Array.from({length:46},(_,i)=>({x:Math.random(),y:Math.random(),d:[.35,.6,1.25][i%3],s:Math.random()*6.28}));for(const d of dust){const x=((d.x*LW*1.3-CX*d.d+t*4*d.d)%(LW*1.3)+LW*1.3)%(LW*1.3)-LW*.15,y=((d.y*LH*1.3-CY*d.d-t*2)%(LH*1.3)+LH*1.3)%(LH*1.3)-LH*.15,r=d.d>1?1.9:1.1;EC.globalAlpha=(.3+.25*Math.sin(t*2+d.s))*(d.d>1?.8:.6);EC.drawImage(lightTex(d.d>1?'#ffd9a0':'#9fb0ff'),x-r,y-r,r*2,r*2)}EC.globalAlpha=1};
// 武功留在场上的小物件：剑器、招安符、剑冢、游龙
const Bits105={yunv(p,x,y,t,five){if(!Fx105.ready())return false;const F=Fx105,a=ctx.globalAlpha;ctx.globalAlpha=.4;F.ribbon(ctx,[{x:p.x,y:p.y-6},{x,y}],five?12:8,'frost',t*-300);ctx.globalAlpha=1;F.put(ctx,'sword','frost',x,y,58,16,t*6);ctx.globalAlpha=a;return true},
 fu(e,t){if(!Fx105.ready())return false;const n=e.fu;for(let i=0;i<n;i++)Fx105.put(ctx,'ice','mint',e.x+(i-(n-1)/2)*13,e.y-(e.r||14)-22+Math.sin(t*4+i)*2,15,15,t*2+i);return true},
 tomb(q,a,t){if(!Fx105.ready())return false;const c=V59COL[q.id]||'#ffd23c';ctx.globalAlpha=a*.5;Fx105.put(ctx,'rim',c,q.x,q.y,70,40);ctx.globalAlpha=a;Fx105.put(ctx,'sword',c,q.x,q.y-34,76,20,Math.PI/2);return true},
 dragon(P,c){if(!Fx105.ready()||P.length<3)return false;const F=Fx105,t=F.tex('dragon'),n=P.length-1;ctx.globalAlpha=.95;for(let i=0;i<n;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;ctx.save();ctx.translate(a[0],a[1]);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));ctx.drawImage(t.c,i/n*t.w,0,t.w/n+1,t.h,-.3,-20,L+1,40);ctx.restore()}const a=P[n-1],b=P[n],h=F.tex('dhead'),g=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.save();ctx.translate(b[0],b[1]);ctx.rotate(g);if(Math.cos(g)<0)ctx.scale(1,-1);ctx.drawImage(h.c,-34,-40,74,74*h.h/h.w);ctx.restore();return true}};
