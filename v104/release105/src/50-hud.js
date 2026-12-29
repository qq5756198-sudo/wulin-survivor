// ================= V105：战斗界面。左上状态、正中首领、底部武功 =================
const SKC105={wrench:'#e2cba6',xianglong:'#ffb84d',dugu:'#eee7da',tanzhi:'#86e2ac',hama:'#a9d862',yunv:'#c3e6ff',qiankun:'#b9a6ff',jiuyang:'#ff9a5a',lingbo:'#8fd6ff',yiyang:'#ffd27a',liumai:'#6fe0c0',taiji:'#cfc5ff',zhemei:'#96d8ff',bangfa:'#a5d684',jiuyin:'#ff93a2',xixing:'#cc88ff',anran:'#e6abc0'};
// 危险提示、伤害数字和自己的招式共用同一套拥挤判断。只读当前画面。
function danger112(b){
 return !!(b&&!b.won&&!b.dead&&(b.lasers?.length||b.hz?.length||b.tz?.length||
   b.ebul?.length>=6||b.trial88?.task97==='dodge'||b.a84?.e||b.boss||b.surge||b.atks?.length>=13))
}
const Hud105=(()=>{
 const P=CTX105,{min,max,round,floor,ceil,PI,sin,cos,abs}=Math,cl=x=>min(1,max(0,x));
 let g=SC;
 function T(t,x,y,size,col,al='left',o={}){g.font=(o.h?'400 ':(o.w||700)+' ')+size+'px '+(o.h?FH105:FP);g.textAlign=al;g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=o.st??max(2.5,size*.17);g.strokeStyle=o.sc||'#0b0a0fd9';if(g.lineWidth)P.strokeText.call(g,t,x,y,o.m||9999);g.fillStyle=col;P.fillText.call(g,t,x,y,o.m||9999)}
 const wid=(t,size,h)=>{g.font=(h?'400 ':'700 ')+size+'px '+(h?FH105:FP);return g.measureText(t).width};
 const icons=new Map();
 function icon(name,col,s){const k=name+col+s;let c=icons.get(k);if(!c){const d=ICP[name];if(!d)return null;const r=ceil(s*max(1,DPR));c=layerCanvas(r,r);const q=c.getContext('2d');q.setTransform(r/512,0,0,r/512,0,0);q.fillStyle=col;q.fill(new Path2D(d));icons.set(k,c);if(icons.size>220)icons.delete(icons.keys().next().value)}return c}
 // 斜角血条
 function bar(x,y,w,h,k,c1,c2,ghost,marks,flat){const s=h*.34;const q=(a,b)=>{g.beginPath();g.moveTo(x+a+s,y);g.lineTo(x+b+s,y);g.lineTo(x+b-s,y+h);g.lineTo(x+a-s,y+h);g.closePath()};
  q(-1.5,w+1.5);g.lineWidth=3;g.strokeStyle='#0b0a0fd0';g.stroke();g.fillStyle='#100d18df';g.fill();
  if(!flat&&h>=7){g.strokeStyle='#c79f67a8';g.lineWidth=.95;g.stroke()}
  if(ghost>k){q(0,w*cl(ghost));g.fillStyle='#ffe9d2';g.fill()}
  if(k>0){q(0,w*cl(k));const l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,c1);l.addColorStop(.45,c1);l.addColorStop(.47,c2);l.addColorStop(1,c2);g.fillStyle=l;g.fill();if(!flat&&h>7){g.save();g.clip();g.fillStyle='#ffffff59';g.fillRect(x-s,y,w+s*2,1.2);g.fillStyle='#140b2042';g.fillRect(x-s,y+h-1.4,w+s*2,1.4);g.restore()}}
  if(marks)for(const m of marks){g.beginPath();g.moveTo(x+w*m+s+1,y-1);g.lineTo(x+w*m-s+1,y+h+1);g.lineWidth=2.6;g.strokeStyle='#120e0a';g.stroke()}}
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 // 屏幕外目标：箭头加小图标
 function pointer(o,col,name){if(!o||o.dead)return;const p=scr(o.x,o.y),m=26;if(p.x>m&&p.x<W-m&&p.y>m&&p.y<H-m)return;
  const dx=p.x-W/2,dy=p.y-H/2,a=Math.atan2(dy,dx),k=min((W/2-m-4)/max(1,abs(dx)),(H/2-m-22)/max(1,abs(dy)));g.save();g.translate(W/2+k*dx,H/2+k*dy);
  g.beginPath();g.arc(0,0,13,0,7);g.fillStyle='#14121ae0';g.fill();g.lineWidth=2;g.strokeStyle=col;g.stroke();const i=name&&icon(name,col,16);if(i)g.drawImage(i,-8,-8,16,16);g.rotate(a);g.beginPath();g.moveTo(24,0);g.lineTo(15,-6);g.lineTo(15,6);g.closePath();g.fillStyle=col;g.fill();g.restore()}
 const mates=k=>typeof v62Mate==='function'&&v62Mate(k);
 function slots(b,s,x,y,ks){const t=b.time;
  for(const k of ks){const a=SK[k];if(!a)continue;const c=SKC105[k]||'#ffcf6b',lv=run.skills[k],cd=b.skillCd?.[k],rem=b.skillT?.[k]||0,wait=cd>.6&&rem>0?cl(rem/cd):0;
   const just=b.fired105?.[k],hot=just!=null?cl(1-(t-just)/.28):0;
   g.save();g.translate(x+s/2,y+s/2);if(hot)g.scale(1+hot*.1,1+hot*.1);g.translate(-s/2,-s/2);
   rr(0,0,s,s,s*.15);const l=g.createLinearGradient(0,0,s*.6,s);l.addColorStop(0,'#382d3a');l.addColorStop(.65,'#1e1925');l.addColorStop(1,'#100d16');g.fillStyle=l;g.globalAlpha=.95;g.fill();g.lineWidth=.9;g.strokeStyle='#bb98636e';g.stroke();
   if(!Perf85.busy&&s>=26){g.strokeStyle='#a584554f';g.beginPath();g.arc(s*.5,s*.5,s*.41,0,PI*2);g.stroke()}
   g.globalAlpha=1;
   const m=mates(k),lp=m?run.skills[m[0]]||0:0;g.globalAlpha=wait?.72:1;
   if(!Moves110.draw(g,k,s/2,s/2,s*.94,s*.94)){const ic=icon(ICK[k]||ICG[a.ic]||'fist',c,round(s*.7));if(ic)g.drawImage(ic,s*.15,s*.15,s*.7,s*.7)}g.globalAlpha=1
   if(wait){g.save();rr(0,0,s,s,s*.15);g.clip();g.beginPath();g.moveTo(s/2,s/2);g.arc(s/2,s/2,s,-PI/2,-PI/2+wait*PI*2);g.closePath();g.fillStyle='#08070cb8';g.fill();g.restore()}
   if(hot){rr(0,0,s,s,s*.15);g.lineWidth=2.4;g.strokeStyle=c;g.globalAlpha=hot;g.stroke();g.globalAlpha=1}
   // 合招进度：金边走满就能合
   if(m&&lp>0&&!run.skills[m[1]]){const f=(min(5,lv)+min(5,lp))/10,per=s*4-s*.15*8+s*.15*PI*2;rr(.5,.5,s-1,s-1,s*.15);g.lineWidth=2;g.setLineDash([per*f,per]);g.strokeStyle=f>=1?(sin(t*7)>0?'#fff3cf':'#ffc64d'):'#e8b04bcc';g.stroke();g.setLineDash([])}
   const n=5,pw=(s-6)/n;for(let i=0;i<n;i++){rr(3+i*pw+.6,s+2.4,pw-1.2,3,1.4);g.fillStyle=i<min(5,lv)?c:'#0b0a0fbd';g.fill()}
   g.restore();x+=s+(s>30?7:5)}}
 let dmY=-1,wasBusy112=false;
 // 只在招式密集时给落脚点加一对金色短线，避开人物本身。
 function anchor112(b,small){
  const busy=danger112(b);
  if(wasBusy112!==busy){
   wasBusy112=busy;document.documentElement.style.setProperty('--dm112',busy?'.25':'.57')
  }
  if(!busy||b.scene78||b.paused)return;
  const q=scr(player.x,player.y),r=small?12:15;
  if(!Number.isFinite(q.x+q.y))return;
  g.save();g.translate(q.x,q.y+2);g.lineCap='round';g.lineJoin='round';g.beginPath();
  for(const side of [-1,1]){
   g.moveTo(side*r*.78,-4);g.lineTo(side*r,0);g.lineTo(side*r*.65,4)
  }
  g.lineWidth=5;g.strokeStyle='#130c1c';g.stroke();
  g.lineWidth=2.4;g.strokeStyle='#ffe79a';g.stroke();g.restore()
 }
 // 天赋小牌子：放得下几个名字就写几个，放不下的写“还有几门”
 function chip(items,cx,y,w,e,b){
  // One line, one tint per talent. Always keep a count when names do not fit.
  const fs=12,gap=8,room=max(26,w-22),shown=[];
  let width=0;
  for(const p of items){
   const left=items.length-shown.length-1,extra=left?wid('+'+left,fs)+gap:0;
   const name=p.entry.n,size=wid(name,fs),space=room-width-extra-(shown.length?gap:0);
   if(size>space&&(shown.length||space<29))break;
   const span=min(size,space);
   shown.push({p,span});width+=span+(shown.length>1?gap:0)
  }
  const left=items.length-shown.length,more=left?(shown.length?'+'+left:left+'门天赋'):'';
  const end=more?min(room,wid(more,fs)):0;
  width+=end+(end&&shown.length?gap:0);
  let x=cx-width/2-3;
  rr(x-7,y,width+20,19,9);g.fillStyle='#17141deb';g.fill();g.lineWidth=1;g.strokeStyle='#e8b04b80';g.stroke();
  for(const {p,span} of shown){
   const off=FoeTalents102.stateOf(b,e,p.key);
   T(p.entry.n,x,y+14,fs,off?'#aca4b2':p.color,'left',{st:0,m:span});
   if(off){g.fillStyle='#aca4b2';g.fillRect(x,y+10,span,1)}
   x+=span+gap
  }
  if(more)T(more,x,y+14,fs,'#ffdf9a','left',{st:0,m:end});
  x=cx+width/2+3;g.strokeStyle='#ffcf6b';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y+6);g.lineTo(x+3,y+9.5);g.lineTo(x,y+13);g.stroke()
 }
 // 电脑上右下角也摆着“偷”“夺”两个钮，写明按哪个键
 function dial(x,y,r,ch,key,sub,k,c,hot,off){g.globalAlpha=off?.62:1;g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=hot?c:'#1b1721e6';g.fill();g.lineWidth=4;g.strokeStyle='#362934';g.beginPath();g.arc(x,y,r-2,0,PI*2);g.stroke();
  g.save();g.translate(x,y);g.strokeStyle='#eabe79';g.fillStyle='#eabe79';g.lineWidth=.85;g.beginPath();g.arc(0,0,r+.4,0,PI*2);g.stroke();
  for(let j=0;j<4;j++){g.rotate(PI/2);g.beginPath();g.moveTo(r-2,0);g.lineTo(r+1,-2.1);g.lineTo(r+4,0);g.lineTo(r+1,2.1);g.closePath();g.fill()}
  g.restore();if(k>0){g.strokeStyle=c;g.beginPath();g.arc(x,y,r-2,-PI/2,-PI/2+PI*2*k);g.stroke()}
  T(ch,x,y+5,24,hot?'#2a1608':c,'center',{h:1,st:hot?0:2.4});T(sub,x,y+19,12,hot?'#2a1608':'#f4ecdc','center',{st:hot?0:2.2});g.globalAlpha=1;rr(x-11,y-r-13,22,18,5);g.fillStyle='#f4ecdc';g.fill();T(key,x,y-r+.5,13,'#1b1721','center',{st:0})}
 function dials(b){const y=H-54,need=run.ultNeed||100,n=floor(min(need,b.ult||0)),k=ultK(),wait=ceil(ULT_CD-(run.ultClock||0)),t=run.teq&&TAL[run.teq],tn=t&&TNEED[t.t],on=t&&t.k==='p'&&b.tOn;
  dial(W-122,y,34,'偷','E',b.surge?max(0,ultDur()-b.surge.t).toFixed(1)+'秒':k>=1?'就绪':n>=need&&wait>0?wait+'秒':n+'/'+need,b.surge?1:k,'#ffcf6b',b.surge||k>=1);
  dial(W-44,y,34,'夺','Q',!t?'没有':t.k==='p'?(on?'已开启':'开启'):(run.tch||0)>=tn?'就绪':(run.tch||0)+'/'+tn,!t?0:t.k==='p'?1:min(1,(run.tch||0)/tn),t?TCOL[t.t][0]:'#b7adbd',on,!t)}
 function draw(){
  const b=battle;g=SC;HUDHIT.length=0;T_BOX=[];if(b)b._bb=null;if(!b||b.dead||UI.firstElementChild?.classList?.contains('pg105'))return;
  const {tall,small,st,big,L,R,Tp,bw,bh,pause,rw,cw:middle,cx:center}=hud119(W,H,TOUCH.dev,safe73);
  g.save();g.setTransform(DPR,0,0,DPR,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.imageSmoothingEnabled=true;
  try{
   const grad=g.createLinearGradient(0,0,0,st+78*big);grad.addColorStop(0,'#0b0a0fa8');grad.addColorStop(1,'#0b0a0f00');g.fillStyle=grad;g.fillRect(0,0,W,st+78*big);
   // 受伤：四边泛红
   if(b.hurtFx!=null&&b.time-b.hurtFx<.3||run.hp<S.maxHp*.28){const f=b.hurtFx!=null&&b.time-b.hurtFx<.3?1-(b.time-b.hurtFx)/.3:.34+.2*sin(b.time*5);const v=g.createRadialGradient(W/2,H/2,min(W,H)*.42,W/2,H/2,max(W,H)*.62);v.addColorStop(0,'#c8182000');v.addColorStop(1,'rgba(214,30,34,'+(.46*f).toFixed(3)+')');g.fillStyle=v;g.fillRect(0,0,W,H)}
   // 左上
   const ns=round(17*big),hy=Tp+ns+6;T('历飞雨',L-2,Tp+ns-2,ns,'#f4ecdc','left',{h:1,st:3});T(run.level+' 重',L+wid('历飞雨',ns,1)+7,Tp+ns-3,13,'#c9bfb2','left',{st:2.4});
   b.hpGhost=max(run.hp,(b.hpGhost??run.hp)-S.maxHp/100);bar(L,hy,bw,bh,run.hp/S.maxHp,'#f8705f','#bf2a2c',b.hpGhost/S.maxHp);T(ceil(run.hp)+' / '+S.maxHp,L+bw-8,hy+bh-2.5,small?14:15,'#fff6ea','right',{st:2.6,m:bw-14});
   bar(L-2,hy+bh+5,bw*.82,4,run.xp/xpNeed(run.level),'#ffdf9a','#ffd07a',0,null,1);
   let ly=hy+bh+13;if(!TOUCH.dev){const dk=1-player.dashCd/S.dashCd;bar(L-4,ly,bw*.4,3.5,dk,'#8fd6ff','#8fd6ff',0,null,1);bar(L+bw*.44,ly,bw*.36,3.5,b.a84?.ready?1:ultK(),'#ffb84d','#ffb84d',0,null,1);ly+=8}
   const tags=[];if(run.hp<S.maxHp*.3)tags.push(['背水一战 +25%','#ff9a86']);if(b.rageT>b.time)tags.push(['杀意 +20%','#ffb780']);if(b.pcT>b.time)tags.push(['必定暴击','#ffdf9a']);if(b.drill)tags.push(['演武 +25%','#a5f0da']);if(b.mod&&MODS[b.mod])tags.push([MODS[b.mod].n,'#d2c4ff']);
   let tx=L-3;for(const [t,c] of tags){const w=wid(t,12);if(tx>L&&tx+w>L+bw){tx=L-3;ly+=16}T(t,tx,ly+11,12,c,'left',{st:2.4,m:bw});tx+=w+9}if(tags.length)ly+=16;
   // 第五幕的目标：放在血条下面，不挡场子中间
   if(b.a98&&!b.won&&!b.a98.sky){const s=Chapter98.status(b);if(!/^击败/.test(s)){const w=min(tall?R-L:bw+6,wid(s,14)+24);rr(L-4,ly+4,w,23,7);g.fillStyle='rgba(20,18,26,.82)';g.fill();g.fillStyle='#e8b04b';g.fillRect(L-4,ly+9,3,13);T(s,L+7,ly+20.5,14,'#ffdf9a','left',{st:0,m:w-19});ly+=28}}
   // 正中：没有强敌时是倒计时，有强敌时是血条
   const foes=[...new Set([b.boss,b.elite,b.champ,b.rival,b.open78,b.a84?.e])].filter(e=>e&&!e.dead&&e.hp>0&&(!b.open78||e!==b.open78||b.first81?.wave>=2)),timed=(b.dur<1e8||b.open78)&&!b.won;
   const nf=min(3,foes.length),duo=nf>1,second=tall||(duo&&middle<110*nf);
   const cw=second?min(640,R-L):middle,cx=second?(L+R)/2:center,x0=cx-cw/2;
   const cy0=second?max(ly+6,Tp+(b.bounty?59:46)):Tp;
   let y=cy0;
   const rem=max(0,ceil(b.dur-b.time)),clock=b.open78?Cargo81.label(b):b.won?'过关了，去捡晶石':b.dur<1e8?rem+' 秒':'';
   const fh=small?10:13,rows=FoeTalents102.layout(b,foes.slice(0,nf),0,fh,small);b.bars89={L,T:Tp,length:bw,h:fh,x0,width:cw,foes,rows};
   const gutter=duo?12:0,span=(cw-gutter*(nf-1))/max(1,nf),xStart=x0;
   let yMax=0;
   foes.slice(0,3).forEach((e,i)=>{
    const cw=span,x0=xStart+i*(span+gutter),cx=x0+cw/2;
    y=cy0;
    const [role,name]=Field89.identity(b,e),r=rows[i],compact=cw<163;
    const s=round((duo?16:19)*(small?1:1.2)),boss=e===b.boss||e===b.a84?.e;
    const c=e.shield||b.clash87?.until>b.time?['#bfe4ff','#4d9bd0']:e===b.rival?['#ffc08a','#d9692f']:boss?(e.phase===2||e.p3?['#ff9a78','#c9342a']:act105()):['#d8c4ff','#8258cf'];
    const pct=ceil(e.hp/e.maxHp*100)+'%';
    if(compact){
     T(role,x0+1,y+10,11,c[0],'left',{st:2.4,m:cw*.5});
     T(pct,x0+cw-1,y+10,11,'#e6dccb','right',{st:2.4,m:cw*.45});
     y+=14;T(name,cx,y+s-2,s,'#fff3da','center',{h:1,st:3.2,m:cw-2});
    }else{
     const label=min(46,wid(role,12)),val=min(42,wid(pct,12));
     T(role,x0+2,y+s-3,12,c[0],'left',{st:2.4,m:label});
     T(pct,x0+cw-2,y+s-3,12,'#e6dccb','right',{st:2.4,m:val});
     T(name,cx+(label-val)/2,y+s-2,s,'#fff3da','center',{h:1,st:3.2,m:cw-label-val-17});
    }
    y+=s+3;r.y=y;const marks=boss?(e.p3!=null||b.boss?[1/3,2/3]:[.5]):null;bar(x0+4,y,cw-8,fh,e.hp/e.maxHp,c[0],c[1],e.gh105=max(e.hp/e.maxHp,(e.gh105??1)-.004),marks);if(!i)b._bb={y,big:e};y+=fh+(b.clash87?.e===e?17:0)+3;
    if(b.clash87&&e===b.clash87.e){const s2=b.clash87;bar(x0+6,y-13,cw-60,3,s2.cast?1:1-max(0,s2.due-b.time)/s2.d.gap,s2.cast?'#ff7a52':'#efa05c','#ef954c',0,null,1);for(let j=0;j<2;j++){g.save();g.translate(x0+cw-18-j*17,y-11);g.rotate(PI/4);g.fillStyle=s2.used>j?'#35313e':j?'#8fd6ff':'#ffdf9a';g.fillRect(-4.5,-4.5,9,9);g.restore()}}
    // 天赋：一条小牌子，点一下看它有哪些天赋、怎么破
    r.y0=y;r.h0=cy0-2;r.x0=x0;r.x1=x0+cw;{const items=FoeTalents102.palette(e).items;r.step=items.length?17:0;if(items.length){chip(items,cx,y+1,cw-2,e,b);y+=20}r.h1=y+7}yMax=max(yMax,y);
    pointer(e,c[0],boss?'crowned-skull':e===b.rival?'crossed-swords':'horned-skull')});
   if(foes.length)y=yMax;b.bars89.bottom105=y;
   if(!foes.length&&!b.trial88&&!b.a98?.sky){const sc=b.a84?b.a84.c.scene:b.team83?b.team83.c.title:sceneOf(b.floor).n,s=round(22*(small?1:1.25));if(clock){T(clock,cx,y+s,s,b.won?'#a5f0da':rem<=8&&!b.open78?'#ff9a86':'#fff3da','center',{h:1,st:3.4,m:cw});y+=s+5;if(!b.won&&timed)bar(cx-min(110,cw*.3),y,min(220,cw*.6),4,b.open78?Cargo81.meter(b):b.time/b.dur,'#ffdf9a','#e8b04b',0,null,1);y+=8}
    if(b.time<4.5){g.globalAlpha=cl(b.time*3)*cl((4.5-b.time)*1.4);T('第 '+b.floor+' 层　'+sc,cx,y+15,14,'#e6dccb','center',{st:2.6,m:cw});g.globalAlpha=1;y+=19}}
   // 右上
   const rx=R-pause;let ry=Tp+16;if(foes.length&&clock){T(clock,rx,ry,small?17:20,rem<=8&&!b.won?'#ff9a86':'#fff3da','right',{h:1,st:3,m:rw});ry+=17}
   T('斩 '+b.kills+'　晶 '+(run.crystals+b.crystals),rx,ry,13,'#d9cfc0','right',{st:2.4,m:rw});
   const bt=b.bounty;if(bt){const t=bt.done?'悬赏完成':bt.fail?'':bt.k==='kill'?'悬赏 '+(bt.got||0)+' / '+bt.need+'　'+max(0,ceil(bt.lim-b.time+bt.t0))+' 秒':'不受伤 '+floor(bt.got||0)+' / '+bt.need+' 秒';if(t)T(t,rx,ry+16,12,bt.done?'#a5f0da':'#ffdf9a','right',{st:2.4,m:rw})}
   let clearY=tall?max(y,ly)+16:foes.length?y+30:st;
   // 武功与触屏按键分区
   if(!SET.hideSk){
    const ks=Object.keys(run.skills).filter(k=>SK[k]),quest=b.trial88||b.a98?.sky;
    const z=slots119(W,H,TOUCH.dev,safe73,SET,ks.length,max(y,ly)+(quest?38:0),!!b.twin);
    if(z&&z.y<H*.5)clearY=max(clearY,z.y+z.rows*(z.size+11)+6);
    if(z)for(let i=0;i<z.rows;i++){
     const row=z.rows===1?ks:ks.slice(i*z.per,(i+1)*z.per),tw=row.length*z.size+(row.length-1)*z.gap;
     slots(b,z.size,(z.lo+z.hi-tw)/2,z.y+i*(z.size+11),row)
    }
   }
   const dmTop=round(clearY);
   if(dmTop!==dmY){dmY=dmTop;document.documentElement.style.setProperty('--dmy105',dmY+'px')}
   if(!TOUCH.dev&&!b.twin)dials(b);
   if(!Dev105.ok()){if(b.chest&&!b.chest.opened)pointer(b.chest,'#ffda62','open-treasure-chest');if(b.sup&&!b.sup.got)pointer(b.sup,'#85ffd0','medical-pack')}
   // 完美闪避：在人头上弹出来，说明好处
   if(b.pd105!=null&&b.time-b.pd105<1.25){const u=(b.time-b.pd105)/1.25,q=scr(player.x,player.y),z=u<.12?1.5-u/.12*.5:1,y0=q.y-(small?58:76)-16*u,fs=small?25:34;g.save();g.globalAlpha=u>.72?(1-u)/.28:1;g.translate(min(W-90,max(90,q.x)),max(110,y0));g.scale(z,z);T('完美闪避！',0,0,fs,'#fff0b8','center',{h:1,st:5,sc:'#7a3a08'});T('2.5 秒内必定暴击',0,small?18:23,small?13:15,'#ffdf9a','center',{st:3});g.restore();
    if(u<.35){g.save();g.globalAlpha=(1-u/.35)*.9;g.strokeStyle='#ffe9a8';g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,30+90*u/.35,17+50*u/.35,0,0,PI*2);g.stroke();g.restore()}}
   if(b.open78)Cargo81.guide(b);if(b.team83)Team83.labels(b);if(b.a84)Act84.labels(b);
   const obj=Dev105.ok()&&!b.team83?null:b.team83?.aim?.goals[b.team83.aim.index]||b.a84?.goal||b.a84?.aim?.safe;if(obj)pointer(obj,'#78ffe3','bullseye');
   if(b.a84?.ready){const q=scr(player.x,player.y);g.strokeStyle='#ffe489';g.lineWidth=2.8;g.beginPath();g.arc(q.x,q.y-42,9+sin(b.time*5)*2,0,PI*2);g.stroke()}
   anchor112(b,small);Cast105.update(b);
  }catch(e){wlErr(e,'hud105')}finally{g.restore()}}
 // 伤害数字：挤在一起就合并成一个
 function nums(b){if(SET.digits97==='off')return;g=SC;const small=TOUCH.dev||H<520||W<650,busy=danger112(b),hero=busy?scr(player.x,player.y):null,cap=busy?(small?7:11):Perf85.busy?10:small?15:24,used=[];
  const day=b.a98?.white&&b.a84?.e,focus=day&&!day.dead?scr(day.x,day.y):null;
  for(let i=b.nums.length-1;i>=0;i--){const n=b.nums[i];if(!n.hurt&&typeof n.v!=='number')continue;if(SET.digits97==='crit'&&!n.crit&&!n.hurt)continue;if(!Number.isFinite(+n.v)||+n.v===0||n.life<.2||b.a84?.unseal)continue;
   const q=w2l(n.x,n.y),age=cl(((n.hurt?.8:.75)-n.life)/.55);let x=q.x*PX+(n.dx??=(Math.random()-.5)*30)*age,y=q.y*PX-age*16-(n.hurt?12:4);if(x<0||x>W||y<20||y>H)continue;
   // 白昼的判定点在眉眼下方，数字落在日轮外侧，保留出掌方向。
   if(focus&&!n.hurt){
    const d=min(W*.232,small?85:117);
    if(abs(x-focus.x)<d&&abs(y-focus.y)<d*1.72){
     x=focus.x+(focus.x+d+28<W?d:-d);
     y=min(H-36,max(H>W?106:74,focus.y-7-age*28))
    }
   }
   if(hero&&abs(x-hero.x)<(small?32:44)&&y>hero.y-(small?60:76)&&y<hero.y+18){
    x=hero.x+(x<hero.x?-1:1)*(small?36:48);
    if(x<16||x>W-16)x=hero.x*2-x;
   }
   const u=n.hurt?null:used.find(v=>!v.hurt&&abs(v.x-x)<34&&abs(v.y-y)<26);if(u){u.v+=+n.v;u.crit=u.crit||n.crit;continue}if(used.length>=cap&&!n.hurt)continue;used.push({x,y,v:+n.v,age,hurt:n.hurt,crit:n.crit,col:n.col,raw:n.v})}
  g.save();g.setTransform(DPR,0,0,DPR,0,0);try{for(const u of used.reverse()){const pop=u.age<.16?1+(.16-u.age)*.86:1,big=u.v>=400&&!u.hurt,s=(small?12:14)*(u.hurt?1.17:u.crit?1.19:big?1.09:1)*pop;g.save();g.translate(u.x,u.y);if(u.crit)g.rotate(-.09);g.globalAlpha=max(0,1-u.age**3)*(u.crit||u.hurt?1:.86);
    T(u.hurt?String(u.raw):String(round(u.v)),0,0,round(s),u.hurt?'#ff8a78':u.crit?'#ffe9a8':'#fff6ea','center',{h:1,st:u.crit?3.3:2.6,sc:u.hurt?'#4a0f12':u.crit?'#8a2f10':'#17131cd9'});g.restore()}}finally{g.restore()}}
 let qy=0;
 function quest(title,k){g=SC;const m=/^(.*?)[\s　]+([\d.]+ 秒)$/.exec(title)||[0,title,''],s=TOUCH.dev||H<520?15:18,h=1,w1=wid(m[1],s),w2=m[2]?wid(m[2],s+3,1)+12:0,bar119=battle?.bars89,w=min(bar119?.width||W*.6,w1+w2+30),y=(bar119?.bottom105||b105(battle)||(TOUCH.dev?safe73.t:0)+(H>W?64:10))+4,x=bar119?bar119.x0+(bar119.width-w)/2:W/2-w/2;g.save();g.setTransform(DPR,0,0,DPR,0,0);rr(x,y,w,31,8);g.fillStyle='rgba(20,18,26,.88)';g.fill();T(m[1],x+14,y+20.5,s,'#ffdf9a','left',{st:0,m:max(24,w-w2-27)});if(m[2])T(m[2],x+w-13,y+21.5,s+3,k<.3?'#ff9a86':'#fff3da','right',{h:1,st:0});g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+8,y+27,w-16,2.4);g.fillStyle=k<.3?'#ff7a5c':'#e8b04b';g.fillRect(x+8,y+27,(w-16)*max(0,min(1,k)),2.4);g.restore()}
 const b105=b=>b&&b.bars89&&b.bars89.foes&&b.bars89.foes.length?b.bars89.bottom105:0;
 // 挑战里的目标：锁、宝箱、金标
 function goal(z,o,q,k,t){if(!Dev105.ok())return false;const inside=q.x>20&&q.x<W-20&&q.y>60&&q.y<H-24,name=z.mark99?(/锁/.test(z.mark99)?'lock':/[页卷书]/.test(z.mark99)?'page':/[火灯焰]/.test(z.mark99)?'fire':'star'):k==='race'?'star':k==='vault'?'chest':'chest';g=SC;g.save();g.setTransform(DPR,0,0,DPR,0,0);if(inside){g.save();g.translate(q.x,q.y+3);g.scale(1,.62);g.globalAlpha=.85;Fx105.put(g,'rim','gold',0,0,56,56,t);g.restore();Dev105.obj(g,name,q.x,q.y+8+Math.sin(t*4)*2,46)}else pointer(o,'#ffdf9a','bullseye');g.restore();return true}
 // 记下每门武功刚出手，图标会亮一下
 // 联机：织星的状态条，和主角用同一套斜角血条
 function twin(b,o,w,j,small){g=SC;
  const p=TOUCH.dev?pads119(W,H,safe73,SET):{left:12,right:W-12};
  const room=p.right-p.left,up=room<154;
  const bw=min(small?216:300,up?W*.72:room),x=up?(W-bw)/2:(p.left+p.right-bw)/2,h=small?12:15;
  const y=H-(small?27:36)-(TOUCH.dev?safe73.b||0:0)-(up?p.rise+p.size*2+4:0),nm='织星 '+j.name;
  bar(x,y,bw,h,cl(w.hp/w.max),'#6fe0bd','#23876c',o.gh105=max(w.hp/w.max,(o.gh105??1)-.006));T(nm,x+2,y-5,small?14:17,'#e9fff6','left',{h:1,st:3});T(w.level+' 级',x+4+wid(nm,small?14:17,1)+5,y-6,12,'#bfe9da','left',{st:2.4});
  T(ceil(w.hp)+' / '+w.max,x+bw-7,y+h-2,small?12:14,'#fff6ea','right',{st:2.4});bar(x-2,y+h+5,bw*.86,4,cl(w.meter/100),w.meter>=100?'#fff0b8':'#cdb8ff',w.meter>=100?'#ffc64d':'#a991ee',0,null,1);
  const q=scr(o.x,o.y);T('织星',q.x,q.y-36*PX,13,j.col,'center',{st:2.6});
  const s=o.down?(o.down===1?'历飞雨':'织星')+'倒地，靠近救援 '+ceil(o.until-b.time)+' 秒　'+floor(o.lift*100)+'%':o.msgEnd>b.time?o.sig:w.meter>=100?'合击就绪':'';if(s)T(s,W/2,y-24,15,o.down?'#ffb39f':w.meter>=100&&o.msgEnd<=b.time?'#ffdf9a':j.col,'center',{st:3})}
 return {draw,nums,T,bar,icon,pointer,quest,goal,twin,flush(){icons.clear()}}
})();
Field87.hud=Hud105.draw;
{const f=fireSkill;fireSkill=function(id){const r=f.apply(this,arguments);if(battle&&r)(battle.fired105||(battle.fired105={}))[id]=battle.time;return r}}
