// ================= V105：强敌出招时，招名、躲法和蓄力条跟在它头顶 =================
// 只管显示。什么时候出招、打多疼，一概不动：蓄力条读的是地上已经摆好的预警还剩多久。
const Cast105=(()=>{
 const {min,max,PI,abs,sin,hypot}=Math,cl=x=>min(1,max(0,x));
 // 躲法：没有写明的招，从这里找
 const HINT={
  // 虫巢母舰 · 舰魂
  旋涡弹幕:'钻弹缝',放出虫群:'先清小虫',主炮扫射:'侧移躲开',舰魂冲锋:'闪开红线',虫巢潮汐:'躲进白圈',虫巢陨星:'离开落点',舰炮点射:'左右横移',侧舷齐射:'站它正前方',拦截网:'站在格子中间',舰载虫舱:'跑出圆圈',母舰主炮:'站进光缝里',
  // 女皇阿刻、塞洛斯
  酸液喷吐:'往两边跑',虫刺雨:'一直跑别停',女皇之吻:'侧移躲直线',卵囊孵化:'先打卵囊',万虫归巢:'杀出一条路',脉冲步枪:'左右横移',扫射:'绕着他跑',震荡榴弹:'跑出圆圈',无人机重组:'先打无人机',轨道齐射:'一直跑别停',
  // 戈萨、炎煌、零式
  曲速突进:'侧闪',烈日连珠:'绕着他跑',三连爪:'连闪三次',冠军亲卫:'先清小怪',赤鳞拳风:'绕到侧面',冠军连击:'往两边跑',冠军威压:'钻弹缝',赤鳞突袭:'往前跑',恒星坠落:'离开落点',赤鳞王座:'站进光缝里',
  日珥:'绕圈跑',太阳风:'冲刺穿过去',焰之牢笼:'待在圈中间',陨日冲锋:'连闪三次',超新星:'躲进蓝影子',双子太阳:'一直跑别停',预判射击:'突然变向',方阵收束:'钻弹缝',镜像分析:'先打真身',数据锁定:'马上离开原地',绝对演算:'站进光缝里',格式化:'躲进蓝圈',
  // 绫空、第七号、墨衡
  叠刃:'离开交叉点',镜域:'真身有影子',折空步:'跑出圆圈',维度切片:'找弹幕空格',回音:'别走老路',千层折:'找带金光的','维度锁 · 囚':'圈最小时撞三次','伪 · 偷天换日':'快打断它','黑洞 · 收押':'贴边站三秒',终审:'站到安全格',归墟一刺:'看准带影子的',仿形:'侧移躲开',血肉形态:'离开红色',抽样:'冲刺躲针',增殖:'先清小的',适应:'换一种打法',千藏改造场:'稳住别慌','第七号 · 失控':'抓紧打',
  法槌:'跑出圆圈',事件视界:'往外跑',传唤:'往反方向跑',陪审团:'砸举有罪的',重力判决:'离开重力圈',天秤崩塌:'离他远点',
  // 烛阴、千藏、曜衡
  烛火:'绕到侧面',龙息:'绕到他背后',闭目:'看火光躲',烛龙摆尾:'冲刺穿过去',昼夜分界:'跑到没火那边',长夜:'看火光躲',烛照九阴:'站没光的那格',开眼:'贴着他转',千藏针:'冲刺甩开',藏品展:'先打真身',收藏:'冲刺躲光',变相:'跑出圆圈',标本框:'别碰框边',千藏归一:'冲刺甩开',复刻:'先清复制品',收藏终章:'跟着空隙走',
  光幕:'离开交叉点',审判之光:'冲刺甩开',禁令:'不能冲刺快跑',改判:'快打断他',积分清零:'马上离开原地',天穹审判:'站没光的那格',规则改写:'先别打他',光照之处:'跟着空隙走',
  // 异种和精英的族里绝技
  熔核坍缩:'往外跑',虫潮吞天:'杀出一条路',孢语迷心:'跑出孢子雾',暗潮漩涡:'往外跑',轨道轰炸:'离开落点',万箭齐发:'站进空地',岩甲共振:'冲刺穿过去',极寒领域:'离他远点',冰封千里:'从缝里冲出去',电磁脉冲:'先躲两秒半',轨道激光:'站进光缝里',赤鳞拔刀斩:'留意身后',根须缠绕:'一直跑别停',虫后之卵:'先打碎卵',
  // 天赋里会喊出来的几招
  镇魂钟:'跑出圆圈',威压:'跑出圆圈',时停:'钻弹缝',群狼令:'先清小怪',血祭:'先清小怪',王之号令:'先清近卫'};
 // 原来写得太长的躲法，头顶放不下，换成短的
 const SHORT={'锁圈最小时，撞边三次':'圈最小时撞三次','第二次蓄力时用偷天换日':'快打断它','首次黑洞，贴边站三秒':'贴边站三秒','离开残影，引他打空':'离开残影','站进太极图反弹':'站进太极图'};
 // 喊出招名以后，隔一会儿才在地上摆预警的绝技
 let late=null;const wind=n=>{if(!late){late=new Set;try{for(const k in B3K)for(const u of [].concat(B3K[k].ult||[],B3K[k].fin||[]))late.add(u.n)}catch(_){}}return late.has(n)?1.2:0};
 // 出手前有起手动作的招；分几拍打出来的招
 const WIND=new Set(['破阵冲锋','三连突','蚀地毒阵','震地环','唤群兽','裂地重击','穿云刺','瞬身袭','追魂珠','三连爪','骨刃突袭','扇形骨刺']),WAVES=new Set(['陨日冲锋','变相','龙息','血肉形态','女皇之吻']);
 const tags=new WeakMap();let seen=new WeakSet(),host=null,cur=null,live=[],shown=false,quiet=0;const box=[];
 const chief=(b,e)=>e===b.boss||!!b.a84&&e===b.a84.e&&(b.a84.i===8||b.kind==='boss');
 function put(b,e,name,ult,hint,dur,soft){
  if(host!==b)reset(b);const t=b.time,old=tags.get(e);
  // 顺手喊的小招不打断正在蓄的大招
  if(soft&&old&&t<old.end&&(old.ult||!old.soft&&(t<old.start+.5||old.hit!=null&&t<old.hit)))return;
  const g={e,name,ult:!!ult,soft:!!soft,hint:SHORT[hint]||hint||HINT[name]||'',start:t,end:t+(ult?1.7:1.25),dur:dur||1.5,imp:[],from:t,hit:null,done:-9,ox:null,oy:0};
  const w=ult?wind(name):0;if(w){g.hit=t+w;g.pre=1}
  // 有的招先摆预警再喊名字，同一瞬间摆下的也算它的
  sweepNew(b,g);tags.set(e,g);live=live.filter(x=>x.e!==e);live.push(g);cur=g;
  if(ult&&chief(b,e)&&!e.swept105){e.swept105=1;b.sweep105={g,at:t,pic:portrait(b,e)}}}
 const on=(b,e,name,ult,hint,dur)=>{try{put(b,e,name,ult,hint,dur)}catch(x){wlErr(x,'cast105')}};
 function say(e,name,ult=false,hint=''){const b=battle;if(!b||!e||!name||b.won||b.dead||e.dead||!Field89.known(e,b))return;try{put(b,e,name,ult,hint,1.4,true)}catch(x){wlErr(x,'cast105')}}
 // 第五幕：每一手都有自己的名字
 function fifth(b,z,n){
  const e=b.a84.e,k=z.key,f=z.phase;let r;
  if(z.white)r=f===3?[['白昼直拳','侧闪'],['白昼连拳','侧闪'],['日轮砸地','跑出大圈',1],['碎光乱舞','钻弹缝']][n%4]:[['日光普照','站进光缝里'],['七日连珠','一直跑别停'],['日落连坠','离开落点',1],['白昼审判',f===1?'离他远点':'钻弹缝']][n%4];
  else if(z.shadow){const c=z.echoes[n%max(z.echoes.length,1)];r=n%3===0?['踩你的影子','一直往前跑',1]:['liumai','dugu','xianglong'].includes(c)?['偷学 · '+SK[c].n,'钻弹缝']:c==='taiji'||c==='jiuyang'?['偷学 · '+SK[c].n,'离他远点']:['抢你一步','侧闪']}
  else r={gun:['一枪七船','侧移躲枪线',n%3===2],court:n%2?['当庭拿人','侧闪']:['判你有罪','跑出红圈',1],cages:n%2?['铁索拿人','侧闪']:['牢门落锁','跑出红圈',1],archive:['三笔改史','站进光缝里',n%3===2],hold:n%2?['双钉齐下','离开落点',1]:['神钉落地','离开落点'],convoy:['十字封锁','躲开十字',n%3===2],guards:n%3!==2?['禁军冲阵','侧闪']:['破阵箭雨','跑出红圈',1]}[k];
  if(r)on(b,e,r[0],!!r[2],r[1],1.6)}
 function reset(b){host=b;seen=new WeakSet();cur=null;live=[];sweepNew(b,null)}
 // 地上的一处预警，什么时候会打到人
 function due(b,k,o){const t=b.time;
  if(k==='tz')return o.dmg>0&&o.warn>.05?t+o.warn-(o.t||0):null;
  if(k==='lasers')return t+(o.warn||0)-(o.t||0);
  if(k==='signals')return o.end;
  if(k==='bz')return t+(o.warn||0)-(o.t||0);
  if(k==='cv')return o.land?t+o.land-(o.t||0):o.k==='pull'?t+(o.dur||0):null;
  if(o.k==='bomb'||o.k==='storm')return t+(o.land||0)-(o.t||0);
  if(o.k==='pool')return t+(o.grow||0)-(o.t||0);
  if(o.k==='wave')return t-(o.t||0)+max(0,hypot(player.x-o.x,player.y-o.y)-20)/(o.v||300);
  return null}
 function sweepNew(b,g){
  const see=(k,L)=>{if(L)for(const o of L)if(o&&!seen.has(o)){seen.add(o);if(g){const a=due(b,k,o);if(a!=null&&a>b.time+.04&&a<b.time+7)g.imp.push(a)}}};
  see('tz',b.tz);see('lasers',b.lasers);see('hz',b.hz);see('bz',b.bz);see('cv',b.cv);see('signals',b.a98?.signals);
  for(const k of ['nova','bkFmt'])if(b[k]&&!seen.has(b[k])){seen.add(b[k]);if(g)g.imp.push(b.time+b[k].dur-(b[k].t||0))}}
 // 写在它自己身上的蓄力
 function own(b,e,n){const t=b.time,L=[];
  if(e.act==='wind'&&e.actT>0&&!e.duel84&&!e.warp&&(WIND.has(n)||e.ab==='slam'))L.push(t+e.actT);
  if(n==='舰魂冲锋'&&e.chg&&e.chg.t<e.chg.warn)L.push(t+e.chg.warn-e.chg.t);
  if(n==='曲速突进'&&e.warp&&e.warp.t<e.warp.wind)L.push(t+e.warp.wind-e.warp.t);
  if(e.chan&&(n==='改判'||n==='伪 · 偷天换日'))L.push(t+e.chan.dur-e.chan.t);
  if(e.cvCast&&e.cvCast.sk===n)L.push(t+e.cvCast.wind-e.cvCast.t);
  const a=b.a84;if(a&&a.e===e&&a.aim&&a.aim.end>t)L.push(a.aim.end);
  const c=b.clash87;if(c&&c.e===e&&c.cast&&c.cast.end>t)L.push(c.cast.end);
  return L}
 function step(b){
  if(host!==b)reset(b);const t=b.time;
  if(cur&&(cur.e.dead||t>cur.start+(cur.ult?4.4:WAVES.has(cur.name)?2.6:.12)))cur=null;
  sweepNew(b,cur);
  live=live.filter(g=>!g.e.dead&&b.enemies.includes(g.e)&&tags.get(g.e)===g);
  for(const g of live){const L=[...g.imp,...own(b,g.e,g.name)].filter(a=>a>t).sort((x,y)=>x-y);
   if(g.hit==null){if(L.length&&t<g.start+1.6){g.hit=L[0];g.from=t-g.start<.12?g.start:t}}
   else if(t<g.hit){if(!g.pre&&L.length&&abs(L[0]-g.hit)>.02)g.hit=L[0]}
   else{if(g.done<g.hit){g.done=g.hit;g.pre=0}const n=L.find(a=>a>g.hit+.3);if(n&&n<t+4.5){g.from=max(g.hit,t-.05);g.hit=n}}
   if(g.hit!=null)g.end=max(g.end,g.hit+.4)}
  live=live.filter(g=>t<g.end)}
 // 首领的画像，只在大字划过时用
 function portrait(b,e){try{const n=Actors100.idOf(b,e);if(n>=0){const i=new Image();Art105.load(i,'./art105/foes/'+n+'.webp');return i}
   const id=Art74.idOf(e);if(id<0)return null;const c=document.createElement('canvas');c.width=c.height=420;const g=c.getContext('2d');g.imageSmoothingQuality='high';Art74.paint(g,id,210,356,420/1.35,false,.8,0,0,0,0,0,0,0,0,0,1,null);return c}catch(_){return null}}
 const hits=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 function slab(g,x,y,w,h,s){g.beginPath();g.moveTo(x+s,y);g.lineTo(x+w,y);g.lineTo(x+w-s,y+h);g.lineTo(x,y+h);g.closePath()}
 function strip(g,x,y,w,h,k,ult,flash){
  g.fillStyle='#0b0a0fe0';g.fillRect(x-1.5,y-1.5,w+3,h+3);
  if(k>0){const l=g.createLinearGradient(x,0,x+w,0);l.addColorStop(0,ult?'#ffb02e':'#d99a4a');l.addColorStop(1,ult?'#fff1a8':'#ffe2ad');g.fillStyle=k>.82&&k<1&&sin(k*90)>0?'#ffffff':l;g.fillRect(x,y,w*k,h)}
  if(flash>0){g.globalAlpha*=flash;g.fillStyle='#fff6d8';g.fillRect(x-2,y-2,w+4,h+4)}}
 const wid=(g,f,t)=>{g.font=f;return g.measureText(t).width};
 function sizes(small,ult){return ult?{n:small?25:33,h:small?14:18,H:small?33:43,b:small?6:7}:{n:small?17:22,h:small?13:16,H:small?23:29,b:small?4:5}}
 const fill=(g,t)=>t.hit==null?null:t.hit<=t.from?1:cl((battle.time-t.from)/(t.hit-t.from));
 // 牌子：左边招名，右边躲法，底下蓄力条
 function plate(g,TT,t,x,y,z,W0){
  const u=t.ult,fn='400 '+z.n+'px '+FH105,fh='700 '+z.h+'px '+FP,wn=wid(g,fn,t.name)+(u?30:20),wh=t.hint?wid(g,fh,t.hint)+(u?22:18):0,w=wn+wh,s=z.H*.26;
  const now=battle.time,k=fill(g,t);
  if(wh){slab(g,x+wn-s-1,y+(u?z.H*.13:0),wh+s,z.H*(u?.76:1),s*(u?.76:1));g.fillStyle='#17141df0';g.fill();TT(t.hint,x+wn+(wh-s*.6)/2-1,y+z.H/2+z.h*.36,z.h,u?'#fff1d6':'#ffe2b4','center',{st:0})}
  slab(g,x,y,wn,z.H,s);
  if(u){const l=g.createLinearGradient(0,y,0,y+z.H);l.addColorStop(0,'#d9342a');l.addColorStop(.55,'#a81a18');l.addColorStop(1,'#6d0d10');g.fillStyle=l;g.fill();g.lineWidth=2;g.strokeStyle='#2a0507';g.stroke();
   g.strokeStyle='#ffd67a';g.lineWidth=1.6;g.beginPath();g.moveTo(x+s+4,y+3);g.lineTo(x+wn-6,y+3);g.moveTo(x+6,y+z.H-3);g.lineTo(x+wn-s-4,y+z.H-3);g.stroke();
   TT(t.name,x+wn/2,y+z.H/2+z.n*.35,z.n,'#ffe27a','center',{h:1,st:z.n*.16,sc:'#4a0709'})}
  else{g.fillStyle='#2b1a1ef2';g.fill();g.lineWidth=1.4;g.strokeStyle='#e0713f';g.stroke();TT(t.name,x+wn/2,y+z.H/2+z.n*.35,z.n,'#ffe9c9','center',{h:1,st:2.4,sc:'#1a0c0e'})}
  const f=cl(1-(now-t.done)/.22);if(k!=null)strip(g,x+2,y+z.H+(u?4:3),w-6,z.b,now>=t.hit?1:k,u,now-t.done<.22?f:0);return w}
 const size=(g,t,z)=>({w:wid(g,'400 '+z.n+'px '+FH105,t.name)+(t.ult?30:20)+(t.hint?wid(g,'700 '+z.h+'px '+FP,t.hint)+(t.ult?22:18):0),h:z.H+z.b+6});
 function draw(b,g,TT,o){
  if(!b||b.trial88||b.won||b.dead){if(shown||quiet){shown=false;quiet=0;document.body.classList.remove('sweep105','cast105','ult105')}box.length=0;return}
  step(b);const small=o.small,tall=H>W,t=b.time,sw=b.sweep105,su=sw?(t-sw.at)/1.25:2;
  const me=scr(player.x,player.y),mh=(small?60:78),mw=small?25:33,hero={x:me.x-mw,y:me.y-mh,w:mw*2,h:mh+10};
  const block=[hero];if(TOUCH.dev)block.push({x:W-(tall?172:182)-safe73.r,y:H-(tall?196:192)-safe73.b,w:400,h:400});
  box.length=0;const mood=live.some(q=>q.ult)?2:live.length?1:0;if(mood!==quiet){quiet=mood;document.body.classList.toggle('cast105',mood>0);document.body.classList.toggle('ult105',mood>1)}
  // 第五幕血条下还有一行阶段提示，让出它的位置
  if(b.a98)o.top+=o.small?30:40;
  let band=null;if(sw&&su<1)band=big(b,g,TT,sw,su,o,hero);if(!!band!==shown){shown=!!band;document.body.classList.toggle('sweep105',shown)}
  if(band)box.push(band);
  const top=max(o.top+4,40),bot=H-safe73.b-(tall?20:small?66:84),L=8+safe73.l,R=W-8-safe73.r,done=[];
  for(const q of [...live].sort((a,c)=>(c.ult?1:0)-(a.ult?1:0)||c.start-a.start)){
   if(band&&sw.g===q&&su<.86)continue;
   const e=q.e,z=sizes(small,q.ult),d=size(g,q,z),p=scr(e.x,e.y),hx=e._q?e._q.x*PX:p.x,hy=(e._q&&e._q.top!=null?e._q.top*PX:p.y-(small?70:95))-(small?5:8);
   const off=p.x<-10||p.x>W+10||hy>H+10||p.y<top-20,pad=off?30:0;
   const fit=c=>({x:min(R-pad-d.w,max(L+pad,c.x)),y:min(bot-d.h,max(top,c.y)),w:d.w,h:d.h});
   const B=[...block,...done],bad=c=>B.some(k=>hits(c,k)),base={x:hx-d.w/2,y:hy-d.h};let c=fit(base);
   if(bad(c)){const T=[],hR=hero.x+hero.w+5,hL=hero.x-d.w-5;
    for(const k of B)T.push({x:base.x,y:k.y-d.h-5},{x:k.x-d.w-6,y:base.y},{x:k.x+k.w+6,y:base.y},{x:base.x,y:k.y+k.h+5});
    T.push({x:hR,y:top},{x:hL,y:top},{x:hR,y:hero.y},{x:hL,y:hero.y},{x:base.x,y:top});
    const ok=T.map(fit).filter(k=>!bad(k)).sort((a,k)=>hypot(a.x-base.x,a.y-base.y)-hypot(k.x-base.x,k.y-base.y));if(ok.length)c=ok[0]}
   // 牌子跟着头走，让开主角的那点偏移慢慢挪，不闪来闪去
   const dx=c.x-base.x,dy=c.y-base.y,m=REDUCED?1:min(1,(performance.now()-(q.pt||0))/90);if(q.ox==null){q.ox=dx;q.oy=dy}else{q.ox+=(dx-q.ox)*m;q.oy+=(dy-q.oy)*m}q.pt=performance.now();
   const now={...fit({x:base.x+q.ox,y:base.y+q.oy})},clash=block.some(k=>hits(now,k)),x=clash?c.x:now.x,y=clash?c.y:now.y;done.push({x:x-3,y:y-3,w:d.w+6,h:d.h+6});q.box={x,y,w:d.w,h:d.h};box.push(q.box);
   const a=t-q.start,al=cl(a*12)*cl((q.end-t)*6),pop=REDUCED?1:q.ult?1+cl(1-a/.14)*.4:1+cl(1-a/.1)*.12;
   g.save();g.globalAlpha=al;g.translate(x+d.w/2,y+d.h);g.scale(pop,pop);g.translate(-d.w/2,-d.h);plate(g,TT,q,0,0,z);
   // 它在屏幕外：牌子贴边，箭头指过去
   if(off){const r=Math.atan2(p.y-(y+d.h/2),p.x-(x+d.w/2)),lx=p.x<x?-9:p.x>x+d.w?d.w+9:d.w/2,ly=lx===d.w/2?(p.y<y?-8:d.h+6):z.H/2;g.save();g.translate(lx,ly);g.rotate(r);g.beginPath();g.moveTo(8,0);g.lineTo(-5,-7);g.lineTo(-5,7);g.closePath();g.fillStyle=q.ult?'#ffd15c':'#ff9a6a';g.fill();g.lineWidth=2;g.strokeStyle='#14090b';g.stroke();g.restore()}
   else if(abs(q.ox)<d.w*.5&&y+d.h<hy+12){g.beginPath();const tx=min(d.w-14,max(14,hx-x));g.moveTo(tx-5,d.h-1);g.lineTo(tx+5,d.h-1);g.lineTo(tx,d.h+5);g.closePath();g.fillStyle=q.ult?'#ffd67a':'#e0713f';g.fill()}
   g.restore()}}
 // 大首领第一次放绝招：招名从屏幕中间划过去
 function big(b,g,TT,sw,u,o,hero){
  const q=sw.g,small=o.small,tall=H>W,e3=x=>1-(1-cl(x))**3,inn=REDUCED?1:e3(u/.2),out=REDUCED?0:cl((u-.82)/.18)**2,al=REDUCED?cl(u*8)*cl((1-u)*6):1;
  const h=min(tall?88:small?66:104,max(46,hero.y-6-(o.top+4))),y=max(o.top+4,min(hero.y-h-6,tall?H*.36-h/2:H*.5)),sk=h*.42,dx=(-W*1.1)*(1-inn)+W*1.1*out;
  g.save();g.globalAlpha=al;g.translate(dx,0);
  slab(g,-sk*2,y,W+sk*4,h,sk);const l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,'#c92a22f2');l.addColorStop(.5,'#8e1415f2');l.addColorStop(1,'#4d080bf2');g.fillStyle=l;g.fill();
  g.save();g.clip();g.fillStyle='#ffffff10';for(let i=-1;i<9;i++){const x=i*W/7+(u*W*.5)%(W/7);slab(g,x,y,W/20,h,sk);g.fill()}
  // 只用游戏原来的首领图
  const P=sw.pic,ok=P&&(P.width||P.naturalWidth)&&(P.complete??true)&&(P.naturalWidth??1)>0;const pw=h*(tall?1.7:2.1);if(ok){const iw=P.naturalWidth||P.width,ih=P.naturalHeight||P.height,r=pw/max(iw,ih)*1.15;g.imageSmoothingQuality='high';g.drawImage(P,(tall?W*.16:W*.24)-iw*r/2+dx*.08,y+h*.5-ih*r*.36,iw*r,ih*r)}
  g.restore();g.fillStyle='#ffd67a';g.fillRect(-W,y+2.5,W*3,2);g.fillRect(-W,y+h-4.5,W*3,2);
  const cx=tall?W*.6:W*.55,who=Field89.identity(b,q.e)[1];let fs=min(small?46:70,h*(tall?.52:.62));g.font='400 '+fs+'px '+FH105;const wn=g.measureText(q.name).width,mw=tall?W*.68:W*.56;if(wn>mw)fs*=mw/wn;const tx=cx+(REDUCED?0:(1-e3(u/.34))*W*.4-u*10);
  TT(q.name,tx,y+h*(tall&&q.hint&&h>58?.40:.5)+fs*.36,fs,'#ffe27a','center',{h:1,st:fs*.15,sc:'#3a0507'});
  const s2=small?13:18,half=min(wn,mw)/2*(fs/fs);if(!tall){TT(who,tx-half-14,y+h*.5+s2*.4,s2,'#ffd9c2','right',{st:3,sc:'#3a0507'});if(q.hint)TT(q.hint,tx+half+14,y+h*.5+s2*.4,s2+1,'#fff3dc','left',{st:3,sc:'#3a0507'})}
  else if(q.hint&&h>58)TT(q.hint,tx,y+h-11,15,'#fff3dc','center',{st:3,sc:'#3a0507'});
  const k=fill(g,q);if(k!=null)strip(g,W*.28,y+h+1,W*.44,small?5:7,b.time>=q.hit?1:k,true,0);
  g.restore();return {x:0,y,w:W,h:h+8}}
 // 伤害数字别压在牌子上
 const covers=(x,y)=>{for(const k of box)if(x>k.x-6&&x<k.x+k.w+6&&y>k.y-2&&y<k.y+k.h+14)return true;return false};
 return {covers,boxes:()=>box,on,say,fifth,draw,HINT,SHORT,tag:e=>tags.get(e),live:()=>live}
})();
