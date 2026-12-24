// ================= V105：强敌放绝招时，招名在它头顶闪一下 =================
// 只报绝招的名字，不到一秒就收走；普通招不报，也不写怎么躲，不挡画面。只管显示，不碰战斗。
const Cast105=(()=>{
 const {min,max,abs,hypot}=Math,cl=x=>min(1,max(0,x)),LIFE=.95;
 const tags=new WeakMap(),box=[];let live=[],host=null,quiet=false;
 function on(b,e,name,ult){try{
  if(host!==b){host=b;live=[]}if(!ult||!name)return;
  const g={e,name,start:b.time,end:b.time+LIFE,ox:null,oy:0};tags.set(e,g);live=live.filter(x=>x.e!==e);live.push(g)}catch(x){wlErr(x,'cast105')}}
 // 第五幕：每一位议长的绝招名
 function fifth(b,z,n){
  const k=z.key,f=z.phase;let r='';
  if(z.white)r=f===3?(n%4===2?'日轮砸地':''):(n%4===2?'日落连坠':n%4===3&&f===1?'白昼审判':'');
  else if(z.shadow)r=n%3===0?'踩你的影子':'';
  else r={gun:n%3===2&&'一枪七船',court:n%2===0&&'判你有罪',cages:n%2===0&&'牢门落锁',archive:n%3===2&&'三笔改史',hold:n%2===1&&'双钉齐下',convoy:n%3===2&&'十字封锁',guards:n%3===2&&'破阵箭雨'}[k]||'';
  if(r)on(b,b.a84.e,r,true)}
 const hits=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 function slab(g,x,y,w,h,s){g.beginPath();g.moveTo(x+s,y);g.lineTo(x+w,y);g.lineTo(x+w-s,y+h);g.lineTo(x,y+h);g.closePath()}
 const size=(g,t,small)=>{const n=small?25:33;g.font='400 '+n+'px '+FH105;return {n,w:g.measureText(t.name).width+30,h:small?33:43}};
 function plate(g,TT,t,z){const s=z.h*.26,l=g.createLinearGradient(0,0,0,z.h);
  slab(g,0,0,z.w,z.h,s);l.addColorStop(0,'#d9342a');l.addColorStop(.55,'#a81a18');l.addColorStop(1,'#6d0d10');g.fillStyle=l;g.fill();g.lineWidth=2;g.strokeStyle='#2a0507';g.stroke();
  g.strokeStyle='#ffd67a';g.lineWidth=1.6;g.beginPath();g.moveTo(s+4,3);g.lineTo(z.w-6,3);g.moveTo(6,z.h-3);g.lineTo(z.w-s-4,z.h-3);g.stroke();
  TT(t.name,z.w/2,z.h/2+z.n*.35,z.n,'#ffe27a','center',{h:1,st:z.n*.16,sc:'#4a0709'})}
 function mood(v){if(v!==quiet){quiet=v;document.body.classList.toggle('ult105',v)}}
 function draw(b,g,TT,o){
  box.length=0;if(!b||b!==host||b.trial88||b.won||b.dead)return mood(false);
  const t=b.time,small=o.small,tall=H>W;live=live.filter(q=>!q.e.dead&&b.enemies.includes(q.e)&&t<q.end);mood(live.length>0);if(!live.length)return;
  const me=scr(player.x,player.y),mh=small?60:78,mw=small?25:33,block=[{x:me.x-mw,y:me.y-mh,w:mw*2,h:mh+10}];
  if(TOUCH.dev)block.push({x:W-(tall?172:182)-safe73.r,y:H-(tall?196:192)-safe73.b,w:400,h:400});
  // 第五幕血条下还有一行阶段提示，让出它的位置
  const top=max(o.top+(b.a98?small?34:44:4),40),bot=H-safe73.b-(tall?20:small?66:84),L=8+safe73.l,R=W-8-safe73.r;
  for(const q of [...live].reverse()){
   const e=q.e,z=size(g,q,small),p=scr(e.x,e.y),hx=e._q?e._q.x*PX:p.x,hy=(e._q&&e._q.top!=null?e._q.top*PX:p.y-(small?70:95))-(small?5:8);
   const fit=c=>({x:min(R-z.w,max(L,c.x)),y:min(bot-z.h,max(top,c.y)),w:z.w,h:z.h}),bad=c=>block.some(k=>hits(c,k)),base={x:hx-z.w/2,y:hy-z.h};let c=fit(base);
   if(bad(c)){const T=[],hero=block[0];
    for(const k of block)T.push({x:base.x,y:k.y-z.h-5},{x:k.x-z.w-6,y:base.y},{x:k.x+k.w+6,y:base.y},{x:base.x,y:k.y+k.h+5});
    for(const x of [hero.x+hero.w+5,hero.x-z.w-5])T.push({x,y:top},{x,y:hero.y});T.push({x:base.x,y:top});
    const ok=T.map(fit).filter(k=>!bad(k)).sort((a,k)=>hypot(a.x-base.x,a.y-base.y)-hypot(k.x-base.x,k.y-base.y));if(ok.length)c=ok[0]}
   // 跟着头走；让开主角的那点偏移慢慢挪，不闪来闪去
   const dx=c.x-base.x,dy=c.y-base.y,now=performance.now(),m=REDUCED?1:min(1,(now-(q.pt||0))/90);if(q.ox==null){q.ox=dx;q.oy=dy}else{q.ox+=(dx-q.ox)*m;q.oy+=(dy-q.oy)*m}q.pt=now;
   const at=fit({x:base.x+q.ox,y:base.y+q.oy}),k=block.some(v=>hits(at,v))?c:at;q.box={x:k.x,y:k.y,w:z.w,h:z.h};box.push(q.box);block.push({x:k.x-3,y:k.y-3,w:z.w+6,h:z.h+6});
   const a=t-q.start,pop=REDUCED?1:1+cl(1-a/.12)*.4;g.save();g.globalAlpha=cl(a*14)*cl((q.end-t)*5);g.translate(k.x+z.w/2,k.y+z.h);g.scale(pop,pop);g.translate(-z.w/2,-z.h);plate(g,TT,q,z);g.restore()}}
 // 伤害数字别压在牌子上
 const covers=(x,y)=>{for(const k of box)if(x>k.x-6&&x<k.x+k.w+6&&y>k.y-2&&y<k.y+k.h+14)return true;return false};
 return {LIFE,covers,boxes:()=>box,on,fifth,draw,tag:e=>tags.get(e),live:()=>live}
})();
