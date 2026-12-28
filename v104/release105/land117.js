// 地点键来自实际抽到的场景，第四幕读擂台序号，第五幕按剧情分场。
// 图画、天气、刻纹不参与战斗随机数；转场或断网时仍有对应的地面。
const Land117=(()=>{
 const places=/*LAND117*/[],{cos,sin,abs,min,max,floor,ceil,PI,hypot}=Math,TAU=2*PI;
 const fifth=['gun','court','cages','archive','hold','convoy','guards','white','shadow'];
 const path=id=>'vista117/'+String(id).padStart(2,'0');
 
 const endings=[[14,57,58],[24,59,63],[34,61,62]];
 const fifthStory={job:60,fix:60,wage:60,hunt:44,gun:44,saved:44,trial:45,court:45,tribute:46,cages:46,free:46,truth:47,archive:47,old:47,trap:48,hold:48,brace:48,convoy:49,rise:49,gate:50,guards:50,duel:51,white:51,rewind:51,night:51,palm:51,hand:51,fallen:51,offer:50,mirror:52,breakfast:53,shadow:52,answer:52,choice:50,unlock:50,turn:50,no:50,shop:53,coin:53,last:53,finish:53};
 const routes4={chain:64,once:36,forge:65,lost:65,bridge:64,auction:45,lamp:39,rain:39,bounty:35,fight:55,clash:49,mirror:52,stove:53,years:40,bell88:35,sky88:65,seat88:50,mine:64,tunnel:64,shade:37,archive:38,borrow:41,ferry:42};
 const colors={bell:'#ffd173',mirror:'#80ebff',trap:'#ffb65e',pair:'#b1ffd4',pod:'#7dffdb',beacon:'#ff995e',scroll:'#d6abff',spring:'#66d8ff',stele:'#ffd486',cluster:'#d6a0ff'};
 const actions={bell:'冲刺穿钟，震敌并重置冲刺',mirror:'入镜后留在圈内，反弹飞弹 6 秒',trap:'引敌入阵再踩，连爆三次',pair:'4.5 秒内踩亮两端，清弹回血',pod:'靠近 2.5 秒，取一份补给',beacon:'冲刺点火引敌，胜后多得 60 晶石',scroll:'冲刺翻卷，可能升招或损血',spring:'站在泉中，最多回复 35% 生命',stele:'留在碑前 3 秒，取得本场加成',cluster:'冲刺采晶，得 30 至 50 晶石并引虫'};
 const brief={bell:'冲刺撞钟',mirror:'圈内反弹',trap:'引敌踩阵',pair:'连踩两端',pod:'靠近 2.5 秒',beacon:'冲刺引敌 +60',scroll:'冲刺翻卷 · 有风险',spring:'圈内回血',stele:'靠近 3 秒',cluster:'冲刺取晶 · 引虫'};
 const facets=['stele','beacon','pod','scroll','spring','cluster','trap','mirror','bell'];
 const risky=k=>k==='beacon'||k==='cluster'||k==='scroll';
 const art=id=>img105(path(id));
 const devices=()=>img105('vista117/tools');
 function planned(f,k){
   const base=sceneIdx(f);
   if(k==='boss'&&run.act<=3)return endings[run.act-1]?.[routeK()??0]??base;
   return base
 }
 function idFor(b){
   if(b.a98){const n=fifth.indexOf(b.a98.key);return n<0?50:44+n}
   if(b.a84)return 35+b.a84.i;
   if(b.team83)return 53+b.team83.c.act;
   if(run.act===4){
    const t=run.a84?.tower99,row=t?.rows?.[t.cursor];
    return routes4[b.trial88?.o?.scene116?.replace('tower99_','')??row?.nodes?.[t?.busy?.j]?.id]??35+(row?.f??run.a84?.next??0)
   }
   if(run.act===5)return fifthStory[Chapter98.current()]??50;
   return b.open78?0:planned(b.floor,b.kind)
 }
 function here(b){return places[idFor(b)]||places[0]}
 function warm(b){const p=here(b);art(p.id);if(p.tool&&!b.trial88)devices()}
 // 只分配一套环境机关。路线物证、守关谜题、宝箱和剧情伙伴由各自的控制器管理。
 function install(b){
  const p=here(b),k=p.tool;
  if(b.shr||b.shr89||b.team83||b.a84||b.trial88||b.kind==='boss')return;
  if(!k){b.shr=[];return}
  const a=player,bounds=min(VW*.32,VH*.32,208),main=b.side97?.o;
  const vertical=VH>VW*1.28;
  let x,y,best=-Infinity;
  for(let n=0;n<8;n++){
   const angle=(vertical?PI/2-.31:0)+(p.id%2?0:PI)+[.21,-.32,.75,-.66,PI-.21,PI+.32,PI-.75,PI+.66][n];
   const dx=cos(angle)*max(111,bounds),dy=sin(angle)*max(vertical?155:114,bounds);
   const u=a.x+dx,v=a.y+dy;
   const safe=min(156,...[main,b.chest,b.sup,b.bh3,b.twin].filter(o=>o&&Number.isFinite(o.x)&&Number.isFinite(o.y)).map(o=>hypot(o.x-u,o.y-v)));
   const rating=safe-abs(vertical?dx:dy)*.13-(dy<0?8:0)-n*2;
   if(rating>best){x=u;y=v;best=rating}
  }
  const common={k,x,y,name117:p.device,born:b.time,done:false};
  b.shr=[];
  if(k==='pair'||k==='bell'||k==='mirror'){
   b.shr89={...common,charge:0};
   if(k==='pair')b.shr89.other={...common,x:a.x-(x-a.x)*.78,y:a.y-(y-a.y)*.78};
  }else b.shr.push({...common,t:0,left:k==='spring'?.35:0,cd:0,uses:k==='trap'?3:1});
  b.prev117={x:a.x,y:a.y}
 }
 function cross(b,o,r){
  const a=b.prev117||player,p=player,dx=p.x-a.x,dy=p.y-a.y,L=dx*dx+dy*dy;
  if(!L||L>180*180)return hypot(p.x-o.x,p.y-o.y)<r;
  const f=max(0,min(1,((o.x-a.x)*dx+(o.y-a.y)*dy)/L));
  return hypot(a.x+dx*f-o.x,a.y+dy*f-o.y)<=r
 }
 function active(b,o,r){return player.dashT>0&&cross(b,o,r)}
 function after(b){
  if(!b||b.won||b.paused||b.dead||!b.prev117||state!=='battle')return;
  b.prev117.x=player.x;b.prev117.y=player.y;
  const o=b.shr89||b.shr?.[0];
  if(!o)return;
  const used=o.done||o.k==='mirror'&&o.until||o.k==='spring'&&o.left<.35||o.k==='trap'&&o.uses<3;
  if(used&&b.lit117===undefined)b.lit117=b.time;
  if(o.k==='pair'&&o.done&&o.other)o.other.done=true;
  if(o.k==='trap'&&o.burst117){
   while(o.burst117.length&&b.time>=o.burst117[0].at&&!b.won&&!b.dead&&battle===b){
    const n=o.burst117.shift().n;shrRing(o,120+n*70,n)
   }
  }
 }
 function planBurst(o){o.burst117=[0,1,2].map(n=>({n,at:battle.time+.38*n}))}
 function label(o,n,hint,tip){
  if(!o.name117)return [n,hint];
  if(tip)return [o.name117,tip];
  return [o.name117,o.k==='trap'?'踩阵 · 余 '+o.uses+' 次':brief[o.k]||hint]
 }
 function tool(g,k,x,y,s,a){
  const i=facets.indexOf(k);if(i<0)return false;
  const im=devices();if(!ok105(im))return false;
  const old=g.globalAlpha;g.globalAlpha=old*a;g.drawImage(im,i%3*256,floor(i/3)*256,256,256,x-s/2,y-s*.91,s,s);g.globalAlpha=old;return true
 }
 function rim(g,o,x,y){
  if(!o.name117||o.done)return;
  const r=({bell:29,mirror:42,pod:30,cluster:25,scroll:22,spring:35,trap:20,stele:35,pair:28,beacon:25})[o.k];
  const k=o.k,t=REDUCED?0:battle.time,cd=o.cd>0;
  g.save();g.translate(x,y);g.scale(1,.76);g.lineWidth=1;g.strokeStyle=cd?'#ae9e91':colors[k];g.globalAlpha=cd?.22:.62+.14*sin(2.4*t);
  for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,r,-.51,.51);g.stroke();g.rotate(PI/2)}
  if(risky(k)||k==='bell'){
   g.fillStyle=colors[k];for(const i of [-1,1]){g.save();g.scale(i,1);const dx=r+9+2*cos(t*3);g.beginPath();g.moveTo(dx,-4);g.lineTo(dx-5,0);g.lineTo(dx,4);g.lineTo(dx+2,4);g.lineTo(dx-1,0);g.lineTo(dx+2,-4);g.closePath();g.fill();g.restore()}
  }
  g.restore()
 }
 // 石刻与行走纹路写进原地面缓存。所有坐标固定在世界里，远景只有小幅视差。
 function engrave(g,p,x,y,w,h){
  g.save();
  g.fillStyle='#0c0b1e';g.globalAlpha=p.tile==='snow'?.48:.26;g.fillRect(0,0,w,h);
  g.globalAlpha=.10;g.fillStyle=p.color;g.fillRect(0,0,w,h);
  const step=168+(p.id%5)*13,dy=step*.68,kind=p.ink;
  const line=(pts,alpha=.18,weight=1,closed=false)=>{
   g.beginPath();for(let j=0;j<pts.length;j+=2)g[j?'lineTo':'moveTo'](pts[j],pts[j+1]);if(closed)g.closePath();
   g.globalAlpha=.40;g.strokeStyle='#060718';g.lineWidth=weight+2;g.stroke();
   g.globalAlpha=alpha;g.strokeStyle=p.color;g.lineWidth=weight;g.stroke()
  };
  for(let iy=floor((y-h/2)/dy)-1;iy<=ceil((y+h/2)/dy)+1;iy++){
   for(let ix=floor((x-w/2)/step)-1;ix<=ceil((x+w/2)/step)+1;ix++){
    const a=ix*step-x+w/2+(iy%2?step*.5:0),b=iy*dy-y+h/2;
    if(a < -step||a>w+step||b< -dy||b>h+dy)continue;
    g.save();g.translate(a,b);g.scale(step/180,dy/120);
    if(kind==='rail'||kind==='circuit'||kind==='timber'||kind==='bars'){
      if(kind==='rail'){
       line([-90,-27,90,-27]);line([-90,-22,90,-22],.075,2);line([-35,-29,-25,-37,16,-37,25,-29],.22,1.4);
       for(let m=-2;m<=2;m++)line([m*7-3,-30,m*7,-34],.26,1.7)
      }else if(kind==='circuit'){line([-90,0,-16,0,2,-14,56,-14,72,0,90,0]);line([-64,4,-10,4,12,-10,50,-10]);line([0,-14,7,-20,15,-14,7,-8],.3,1,true)}
      else if(kind==='timber'){
       for(let i=0;i<3;i++){g.translate(-9,27);line([-97,0,98,0],.08,1.2);line([39,0,54,-27],.09);line([44,-4,46,-4],.29,2.3)}
      }else{line([-90,28,90,28],.14,2);for(let i=-2;i<=2;i++)line([i*32-13,31,i*32-11,38,i*32+10,38,i*32+13,31],.12)}
    }else{
     g.scale(hash(ix+p.id,iy)>.5?1:-1,.83);
     if(['leaf','pine','root','bone'].includes(kind)){
      g.rotate(.29+hash(ix,iy)*.54);line([-66,24,-21,18,23,0,58,-32],.14,1.4);
      for(let i=0;i<3;i++){g.translate(15,-6);line([-29,11,-23,-12,-7,-22,-17,-1,-29,11],.14);if(kind!=='pine')line([-29,12,-10,23,5,19],.12)}
     }else if(kind==='wake'){for(let k=0;k<3;k++)line([-70+k*13,22+k*6,-24,14+k*6,7+k*5,-6+k*6,40,-8+k*7,72-k*8,-20+k*7],.20-k*.036)}
     else if(kind==='scale'||kind==='heart'){for(const dx of [-47,0,47])line([dx-23,-4,dx-14,14,dx,21,dx+14,14,dx+23,-4],.14);if(kind==='heart')line([-15,-7,0,8,15,-7,0,-23],.19,1.4,true)}
     else if(kind==='rift'||kind==='crystal'||kind==='mirror'){const z=hash(ix-3,iy+1)*32;line([-76,53,-48,4+z,-21,9,18,4,-4,-10,45,-19,70,-51],.21,1.1);line([18,4,33,9,44,34],.16);if(kind!=='rift')line([45,-19,50,13,70,-51],.13)}
     else if(kind==='fold'){line([-82,6,-33,-39,47,-39,-4,6,-82,6,-39,43,38,43,80,6,47,-39]);line([-4,6,38,43],.15)}
     else if(kind==='wing'){for(let i=0;i<4;i++)line([-3-i*9,20-i*6,21-i*8,5-i*6,64-i*14,-14-i*6,34-i*10,8-i*6],.2,1,true)}
     else if(kind==='orbit'||kind==='eclipse'||kind==='fan'){
      g.scale(1,.69);g.rotate(-.6+(p.id%3)*.3);
      for(let i=0;i<3;i++){g.lineWidth=i===0?1.4:.85;g.strokeStyle=p.color;g.globalAlpha=.16;g.beginPath();g.arc(0,0,40+i*6,.2,kind==='fan'?2.7:5.1);g.stroke()}
      for(let i=0;i<4;i++){g.rotate(.48);line([44,0,57,0],.22)}
     }
    }
    g.restore()
   }
  }
  g.restore()
 }
 // 只缓存当前一张天幕。过渡用透明度遮罩，世界层下半保持地纹可见。
 let horizon=null;
 function layer(p,w,h){
  const im=art(p.id);if(!ok105(im))return null;
  const wide=w/h,z=min(2,Math.sqrt(1640000/(w*h))),sw=ceil(w*z),sh=ceil(h*z);
  if(horizon&&horizon.id===p.id&&horizon.w===sw&&horizon.h===sh)return horizon;
  const iw=im.naturalWidth,ih=im.naturalHeight;
  const dw=ceil(max(sw*1.12,sh*1.17)),dh=ceil(min(dw*ih/iw,sh*(wide>1.5?.98:.94)));
  const c=layerCanvas(dw,dh),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(im,0,0,dw,dh);
  const fade=g.createLinearGradient(0,0,0,dh);
  fade.addColorStop(0,'#000');fade.addColorStop(.31,'#000');fade.addColorStop(.53,'rgba(0,0,0,.68)');fade.addColorStop(.76,'rgba(0,0,0,.08)');fade.addColorStop(.86,'transparent');
  g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,dw,dh);
  c.addEventListener('contextrestored',()=>{horizon=null});
  return horizon={id:p.id,c,w:sw,h:sh,s:dw/z,t:dh/z}
 }
 addEventListener('resize',()=>{horizon=null});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)horizon=null});
 function sky(g,p,b){
  const w=LW,h=LH,L=layer(p,w,h),s=b.a84,z=b.a98,t=b.time||0,anim=!REDUCED&&!Perf85.save;
  const key=p.id;
  const dx=anim?Math.tanh(CX/390)*min(w*.048,33):0,dy=anim?Math.tanh(CY/230)*h*.031:0;
  const fire=z?.white&&z.phase>=3,over=b.won,lit=b.lit117!=null;
  g.save();
  if(L){
    const top=-L.t*.05-dy,left=(w-L.s)*.5-dx;
    g.imageSmoothingEnabled=true;
    g.globalAlpha=fire?.21:(over?.95:(key===51||p.tile==='snow'?.70:.85));
    g.drawImage(L.c,left,top,L.s,L.t);g.globalAlpha=1;
    if(key===51&&z?.suns){
     const total=z.stolen||0;
     const points=[[.083,.28,.041],[.183,.215,.049],[.309,.155,.056],[.5,.119,.128],[.689,.153,.056],[.81,.221,.049],[.918,.289,.041]];
     // 日轮与地面可偷取的七个光点一一对应。
     for(let i=0;i<7;i++)if(z.suns[[5,6,1,0,2,3,4][i]]?.got||fire){
      const [a,b1,r]=points[i];
      g.beginPath();g.ellipse(left+L.s*a,top+L.t*b1,L.s*r*.96,L.t*r*1.46,0,0,TAU);g.fillStyle='#15101e';g.globalAlpha=fire?.35:.88;g.fill()
     }
     g.globalAlpha=1;g.fillStyle='rgba(10,10,29,'+min(.38,total*.045)+')';g.fillRect(0,0,w,h)
    }
  }
  const veil=g.createLinearGradient(0,0,0,h);
  veil.addColorStop(0,'#09081891');veil.addColorStop(.17,'#11102324');veil.addColorStop(.42,'#12112569');veil.addColorStop(.69,'#11101d29');veil.addColorStop(1,'#09081678');
  g.fillStyle=veil;g.fillRect(0,0,w,h);
  const lifted=key===39?s?.cores/3:key===48?z?.braced/12:key===42?s?.locks/3:key===43?s?.opened/5:0;
  if(lit||lifted>0||over||fire){
    const A=fire?'#302956':key===39?'#7cf8ff':key===42?'#72ffe5':p.color;
    const v=g.createLinearGradient(0,h*.07,0,h*.72);v.addColorStop(0,A);v.addColorStop(1,A+'00');
    g.fillStyle=v;g.globalAlpha=fire?.72:over?.19:lifted>0?min(.20,lifted*.2):.095;g.fillRect(0,0,w,h)
  }
  g.restore();
  if(anim){
   weather(g,p,t,dx,dy,lit,over);
   if(key===39&&s?.cores)fleet(g,s.cores,t,w,h,dx);
   if(key===48&&z?.braced)lights(g,z.braced,w,h,t);
   if(b.lit117!=null&&t-b.lit117<1.35){
    const o=b.shr89||b.shr?.[0];if(o){const q=w2l(o.x,o.y),k=(t-b.lit117)/1.35;
    g.save();g.globalAlpha=.56*(1-k);g.strokeStyle=colors[o.k];g.lineWidth=1.2;g.beginPath();g.ellipse(q.x,q.y,28+55*k,18+32*k,0,0,TAU);g.stroke();g.restore()}
   }
  }
 }
 function fleet(g,count,t,w,h,dx){
  g.save();
  for(let i=0;i<count*3;i++){
   const a=i%2?1:-1,dist=(.18+.24*hash(i,21)+t*.018)% .52;
   const x=w*.5+a*w*dist-dx,y=h*(.205+.084*hash(i,36))+sin(t+i)*2;
   g.save();g.translate(x,y);const scale=.48+hash(i,12)*.46;g.scale(a*scale,scale);
   g.fillStyle='#09162a';g.strokeStyle='#93e7ef';g.lineWidth=.8;g.beginPath();
   g.moveTo(-13,-2);g.lineTo(10,-2);g.lineTo(16,-5);g.lineTo(8,3);g.lineTo(-6,3);g.closePath();g.fill();g.stroke();
   g.beginPath();g.moveTo(-3,-3);g.lineTo(-3,-18);g.lineTo(6,-5);g.closePath();g.fillStyle='#a5efea';g.fill();g.restore()
  }
  g.restore()
 }
 function lights(g,n,w,h,t){
  g.save();g.fillStyle='#ffdf8c';
  for(let i=0;i<floor(n*4);i++){g.globalAlpha=.58+.29*sin(i*12+t);g.fillRect(w*(.02+.96*hash(i,12)),h*(.046+.123*hash(i,24)),1.7,2.2)}
  g.restore()
 }
 function weather(g,p,t,dx,dy,lit,over){
  const w=LW,h=LH,a=p.air,low=Perf85.busy,n=low?6:min(24,ceil(w*h/5300)),m=(v,d)=>((v%d)+d)%d;
  g.save();g.lineCap='round';
  const rain=a==='rain'||a==='wind',water=a==='water',fall=a==='snow'||a==='paper'||a==='petal'||a==='sand';
  const speed=rain?72:fall?12:water?1:-9;
  for(let i=0;i<n;i++){
    const seed=hash(i+1,p.id+8),r=.53+.67*seed;
    const x=m(seed*w-dx+t*(rain?-22:fall?7:3)*r,w),y=m(hash(p.id+3,i+10)*h-dy+t*speed*r,h);
    const f=(y/h>.76?.31:1)*(y/h<.36?.92:.6);
    g.globalAlpha=f*(.51+.26*sin(t*1.8+i));g.fillStyle=g.strokeStyle=a==='snow'||a==='paper'?'#f2faff':a==='petal'?'#ffb1c8':p.color;g.lineWidth=.84;
    if(water){g.beginPath();g.ellipse(x,h*.34+y*.61,3+r*6,1.4,0,.08,2.7);g.stroke()}
    else if(rain){g.beginPath();g.moveTo(x,y);g.lineTo(x+(a==='wind'?8:2)*r,y-(a==='wind'?1:8)*r);g.stroke()}
    else if(a==='paper'||a==='petal'){g.save();g.translate(x+sin(t+i)*7,y);g.rotate(t*.91+i);if(a==='paper')g.fillRect(-2,-3,4,6);else{g.beginPath();g.ellipse(0,0,3,.98,0,0,TAU);g.fill()}g.restore()}
    else if(a==='beam'){g.fillRect(x,y,1,3*r)}
    else{g.beginPath();g.arc(x+4*sin(i+t),y,r*(lit?1.3:.91),0,TAU);g.fill()}
  }
  if(p.id===9&&lit){g.globalAlpha=.18+.08*sin(t*3);g.fillStyle='#9effff';g.fillRect(w*.806,0,1.5,h*.33)}
  if(p.id===14||p.id===57){g.globalAlpha=.045+.04*sin(t*3);g.fillStyle=p.color;g.fillRect(0,0,w,h*.4)}
  g.restore()
 }
 // 过场与准备界面引用同一张原画，保留原来的动态人物层。
 function cinematic(g,w,h,scene,key){
  const id=fifthStory[key]??(scene==='diner'?53:null);
  if(id==null)return false;
  const im=art(id);if(!ok105(im))return false;
  const z=max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*z,ih=im.naturalHeight*z;
  g.save();g.imageSmoothingEnabled=true;g.drawImage(im,(w-iw)*.5,(h-ih)*.38,iw,ih);
  const dark=g.createLinearGradient(0,0,0,h);dark.addColorStop(0,'#08061538');dark.addColorStop(.44,'#0b07101c');dark.addColorStop(1,'#0b0815bf');g.fillStyle=dark;g.fillRect(0,0,w,h);g.restore();return true
 }
 function sceneNode(v,p){
  if(!v||!p?.name)return;
  v.setAttribute('data-land117',String(p.id));
  v.style.setProperty('--light117',p.color);
  const im=art(p.id);
  const apply=()=>{if(v.isConnected&&v.getAttribute?.('data-land117')===String(p.id)){v.style.setProperty('--place117','url("'+im.src+'")');v.classList.add('ready117')}};
  v.classList.remove('ready117');v.style.removeProperty('--place117');
  if(ok105(im))apply();else im.addEventListener?.('load',apply,{once:true})
 }
 function mapLook(pk,nd,k,late,team=0){
  let id;
  if(team)id=53+team;
  else if(late){
   if(run.act===5)id=fifthStory[Chapter98.current()]??50;
   else{
    const t=run.a84?.tower99,row=t?.rows?.[t.cursor],n=row?.nodes?.find(q=>q.j===+nd.dataset.route);
    id=routes4[n?.id]??35+(row?.f??run.a84?.next??0)
   }
  }else id=planned((run.base||0)+Number(nd.dataset.f)+1,k);
  const p=places[id];if(!p)return;
  sceneNode(pk,p);
  const col=pk.querySelector('.kd');
  if(col&&(late||k==='boss'))col.textContent+='　·　'+p.name;
  const desc=pk.querySelector('p');
  if(!late&&!team&&desc&&p.tool&&['battle','elite'].includes(k)){
   const el=document.createElement('span');el.className='tip117';
   el.textContent=p.device+' · '+actions[p.tool];desc.appendChild(el);
  }
 }
 const sections=[
  ['启程',0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],
  ['海选',15,16,17,18,19,20,21,22,23,24],
  ['天穹正赛',25,26,27,28,29,30,31,32,33,34],
  ['天骄塔',35,36,37,38,39,40,41,42,43],
  ['议会神殿',60,44,45,46,47,48,49,50,51,52,53],
  ['联战与支线',54,55,56,57,58,59,63,61,62,64,65]
 ];
 const actFor=i=>sections.findIndex(a=>a.includes(i));
 const tipFor=p=>p.tool?p.device+' · '+actions[p.tool]:p.id>=35&&p.id<=43?Act84.cfg[p.id-35].tip:p.id>=44&&p.id<=52?Chapter98.tasks[fifth[p.id-44]][3]:p.id===60?'装上内把手，救下被关在船舱里的人。':p.id===53?'到这里，歇一会儿。':p.id>=64?'天骄塔 · 奇遇支线':p.id>=54&&p.id<=56?'跨星联战 · 并肩出手':'守关战 · 留意敌人出手前的预警';
 let exit=null,chosen=0;
 function back(){if(!landDemo117)return;gallery(chosen)}
 function exitButton(){
  if(!landDemo117||typeof document.createElement!=='function')return;
  if(!exit){exit=document.createElement('button');exit.className='from117';exit.type='button';exit.textContent='‹ 换景';exit.onclick=e=>{e.preventDefault();e.stopPropagation();back()};document.body.appendChild(exit)}
  exit.hidden=false
 }
 function index(){
  const n=Number(new URLSearchParams(location.search).get('land'));
  return Number.isInteger(n)&&places[n]?n:39
 }
 function gallery(id=index()){
  if(!landDemo117)return;
  if(exit)exit.hidden=true;
  clearUI();battle=null;state='story';TOUCH.reset?.();
  const p=places[id]||places[39];chosen=p.id;
  const g=actFor(chosen),xs=sections[g].slice(1),pos=xs.indexOf(chosen);
  const book=sections.flatMap(s=>s.slice(1)),offset=book.indexOf(chosen);
  const prev=()=>gallery(book[(offset+book.length-1)%book.length]),next=()=>gallery(book[(offset+1)%book.length]);
  const isFight=chosen!==53&&chosen!==60&&chosen<64;
  const v=setUI('<section class="folio117">'+
   '<header><div><span>武林幸存者　／　山河图</span><b>五幕风物</b></div><a href="'+esc(location.pathname)+'">回到游戏　↗</a></header>'+
   '<nav aria-label="选择篇章">'+sections.map(([title],n)=>'<button data-part="'+n+'" aria-pressed="'+(n===g)+'">'+title+'</button>').join('')+'</nav>'+
   '<div class="scroll117"><article class="sheet117"><div class="frame117"><div class="fog117"></div>'+
   '<div class="scene117"><small>'+sections[g][0]+'　/　'+String(pos+1).padStart(2,'0')+'　·　'+xs.length+'</small><h2>'+p.name+'</h2></div></div>'+
   '<div class="script117"><p>'+p.line+'</p><div class="rule117">'+tipFor(p)+'</div></div></article>'+
   '<div class="list117">'+xs.map(n=>'<button data-view="'+n+'" aria-current="'+(n===chosen?'page':'false')+'"><i></i>'+places[n].name+'</button>').join('')+'</div></div>'+
   '<footer><button id="prev117">‹　上一景</button><button id="fight117">'+(isFight?'进场试打':chosen===60?'进舱修门':chosen===53?'去吃碗面':'看大图')+'</button><button id="next117">下一景　›</button></footer></section>','atlas117');
  sceneNode(v.querySelector('.folio117'),p);
  for(const el of v.querySelectorAll('[data-part]'))el.onclick=()=>gallery(sections[+el.dataset.part][1]);
  for(const el of v.querySelectorAll('[data-view]'))el.onclick=()=>gallery(+el.dataset.view);
  const list=v.querySelector('.list117'),cur=v.querySelector('[aria-current="page"]');
  if(list&&cur){list.scrollLeft=cur.offsetLeft-list.clientWidth/2+cur.clientWidth/2;list.scrollTop=cur.offsetTop-list.clientHeight/2+cur.clientHeight/2}
  v.querySelector('#prev117').onclick=prev;v.querySelector('#next117').onclick=next;
  v.querySelector('#fight117').onclick=()=>{if(v!==UI.firstElementChild)return;
   if(chosen>=64){const view=v.querySelector('.folio117');view.classList.toggle('wide117');v.querySelector('#fight117').textContent=view.classList.contains('wide117')?'收起':'看大图';return}
   launch(chosen)
  };
  uiKey=e=>{if(e.repeat)return;if(e.code==='ArrowLeft'){e.preventDefault();prev()}else if(e.code==='ArrowRight'){e.preventDefault();next()}};
 }
 // 演练沿用真实关卡和现有招式。存档与奖杯走临时的 vault98。
 function launch(id){
  if(!landDemo117||!places[id]||id>=64)return;
  chosen=id;clearUI();battle=null;TOUCH.reset?.();
  const via=({57:[14,1],58:[14,2],59:[24,1],61:[34,1],62:[34,2],63:[24,2]})[id];
  const ix=via?.[0]??id,route=via?.[1]??0;
  if(id>=35&&id<=53||id===60){
   const tail=id>=44;
   const r=Chapter98.fieldKit117(1,tail?'5':'4');
   NF=9;
   if(tail){
    run=Chapter98.fieldRun117(r);
    const part=({60:[0,1],44:[1,1],45:[2,1],46:[3,1],47:[4,1],48:[5,1],49:[5,3],50:[6,1],51:[7,1],52:[8,3],53:[8,10]})[id];
    run.a98.i=part[0];run.a98.j=part[1];run.a98.coins=8;
    run.pos=run.map[run.a98.i][0];run.floorsDone=44+run.a98.i;
    if(id===51){run.stat.dmg+=.36;run.stat.maxhp+=36;run.stat.armor+=4}
   }else{
    run=Act84.startFile(r);run.a84.next=id-35;run.pos=run.map[id-35][0];run.pos.gift=-1;run.floorsDone=id;
    Tower99.prepare()
   }
   computeStats();run.hp=S.maxHp;state='map';
   if(id===53||id===60){Chapter98.map();exitButton();return}
   startBattle(run.pos.type)
  }else{
   newRun();const team=id>=54&&id<=56,act=team?id-53:ix<15?1:ix<25?2:3;
   const base=[0,0,15,25][act],boss=!team&&[14,24,34].includes(ix);
   NF=act===1?15:10;
   Object.assign(run,{act,base,cqDone:true,boonDone:true,scrollDone:true,packDone:true,systemOn:true,score2:0,rank2:0,evs:[],slap3:[],xm:0,scenes:Array.from({length:35},(_,i)=>i)});
   if(ix!==0){
    run.route=route;run.line={1:route,2:route,3:route};run.bossPick={1:LINES[1][route].boss,2:LINES[2][route].boss,3:LINES[3][route].boss};
    run.map=genMap();run.rv=rvPlan();if(act===3)run.rv3=rv3Plan();
    const k=act+(boss||team?1:0);
    run.skills={wrench:2,dugu:k,xianglong:k,jiuyang:k,lingbo:2};if(k>2)run.skills.liumai=3;
    run.stat.dmg+=k*.09;run.stat.maxhp+=k*28;run.level=1+6*k
   }
   const f=team?Team83.round().after:ix+1;
   run.pos=run.map[f-base-1][0];run.pos.type=team?'elite':boss?'boss':'battle';run.pos.mod=null;run.floorsDone=f-1;
   computeStats();run.hp=S.maxHp;state='map';sbCore(run.pos.type,team?Team83.round():null);
   if(battle&&Land117.idFor(battle)!==id)throw Error('战场匹配异常 '+id)
  }
  exitButton()
 }
 return {places,here,warm,install,after,active,cross,planBurst,label,tool,rim,engrave,sky,cinematic,sceneNode,mapLook,gallery,launch,back,planned,actions,idFor}
})();

