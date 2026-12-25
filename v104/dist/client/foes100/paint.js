// Character atlas shared by the battle renderer and the in-game bestiary.
// Each file contains one silhouette, so a small screen need only decode the current opponents.
const Foes100=(()=>{
 const names=[
 '帝无咎 · 金甲','锁天狱主','寂阳','封卷星官','吞海龙王','帝无咎 · 无甲','万法天尊','焚天监使','岳无疆',
 '赫隆','裁决官','典狱长','篡史人','压城神钉','封锁舰队督军','四席禁军统领','白昼议长','心魔 · 历飞雨',
 '赤金狮','锁甲兽','三足金乌','卷尾纸狐','潮刃鲨','双刀雪豹','千目蝶','熔甲蝎','负山猿',
 '赤牙巡机','断罪螳螂','囚笼蟹','食墨鸦','引星傀儡','银翼轰炸机','白瓷狮犬','赫隆炮台','冠军残影',
 '押运官','护卫机','赏金猎人','镜中人','火灵','盲拳师','锻兵铁匠','劫船客','擂台教官'];
 const colors='ffad49 74daff ffa231 70f5bb 62eeff b8d7ff d999ff ff7247 ffd88e ff8149 ffb94f f37155 a6abff ffa940 88baff 74ebbb ffe186 d18aff f0a146 82e4f8 fdbd40 a4f3dd 78dffa 9ac6ff dc9dff ff742d dac175 ff794f aced64 e5754c 69edff b389ff 70caff fbd882 ff8444 65ffe1 e9b079 fda75e ffa857 b792ff ff9231 eae8da ff9f56 d480fb 8bdfc4'.split(' ').map(s=>'#'+s);
 const keys=['gun','court','cages','archive','hold','convoy','guards','white','shadow'];
 const scenes=['帝星擂台','百年牢','三阳殿','藏武阁','万舰海','无甲台','千手宫','赤曜禁门','负天台',
 '七号船','裁决庭','万星监牢','盘古石碑','三千六百城','封锁航道','议会神殿','七日同天','最后一席'];
 const smallScenes=['帝星擂台','百年牢','三阳殿','藏武阁','万舰海','无甲台','千手宫','赤曜禁门','负天台','七号船','裁决庭','万星监牢','盘古石碑','三千六百城','封锁航道','议会神殿','七号船','负天台'];
 const side=['黑牢来信','追捕队','悬赏我自己','镜中偷拳','偷火','盲拳师','两头的锤','断后','地下擂台'];
 const boss=id=>[4,8,16,17].includes(id),act=id=>(id>=9&&id<18)||(id>=27&&id<35)?5:4;
 function rank(id){return id>35?'奇遇':id===35?'残影':id===34?'炮台':id>17?'异兽':boss(id)?(id===16?'终极首领':id===4?'联战首领':'首领'):[0,5].includes(id)?'宿敌':'精英'}
 const place=id=>id<18?scenes[id]:id<36?smallScenes[id-18]:side[id-36];
 const file=id=>'./art105/foes/'+id+'.webp';
 const cache=[];
 function image(id){
  if(!(id>=0&&id<45))return null;
  if(cache[id])return cache[id];
  const im=new Image();im.decoding='async';if(typeof Art105==='undefined')im.src=file(id);else Art105.load(im,file(id));cache[id]=im;return im
 }
 function warm(ids){
  for(const id of ids){
   const im=image(id);if(!im)continue;
   if(!Motion100.big(id))Motion100.warm(id);
   if(im.complete&&im.naturalWidth)Rig103.prepare(id,im);
   else im.onload=()=>Rig103.prepare(id,im)
  }
 }
 const {PI,sin,cos,min,max,abs,hypot}=Math,pi2=2*PI;
 const smooth=x=>max(0,min(1,x));
 const hover=new Set([2,4,6,12,13,16,20,21,22,24,27,30,31,32,35,37,39]);
 const heavy=new Set([1,7,8,9,11,13,14,15,19,26,29,31,34,37,42]);
 function circle(g,x,y,r,c){
  g.beginPath();g.arc(x,y,r,0,pi2);g.fillStyle=c;g.fill()
 }
 function ellipse(g,x,y,rx,ry,color,width=1,start=0,end=pi2,angle=0){
  g.beginPath();g.ellipse(x,y,rx,ry,angle,start,end);g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function line(g,x1,y1,x2,y2,c,w){
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function gleam(g,x,y,r,c){
  const h=g.createRadialGradient(x,y,0,x,y,r);
  h.addColorStop(0,'#fffce7');h.addColorStop(.21,c);h.addColorStop(1,c+'00');circle(g,x,y,r,h)
 }
 // Metal pendants and hanging chain links pivot independently under a moving load.
 function chain(g,x,y,a,len,t,c,reach){
  let last=[x,y];const step=len/10;
  for(let j=0;j<10;j++){
   const b=a+.26*sin(3*t-j*.31)+reach*(.09*j-.5);
   const px=last[0]+cos(b)*step,py=last[1]+sin(b)*step;
   const xx=(last[0]+px)/2,yy=(last[1]+py)/2;
   ellipse(g,xx,yy,step*.75,j%2?.85:1.8,'#141022',2.65,0,pi2,b);
   ellipse(g,xx,yy,step*.75,j%2?.85:1.8,j%2?'#d5ad7d':c,1.1,0,pi2,b);
   last=[px,py]
  }
  circle(g,...last,4.1,'#302336');ellipse(g,...last,4,4,c,1.2);gleam(g,...last,3,c)
 }
 function crown(g,t,c,r,n,p){
  g.save();g.translate(0,-52);g.rotate(t);
  ellipse(g,0,0,r,r,c+'86',.62);
  ellipse(g,0,0,r-4,r-4,c+'60',1);
  for(let i=0;i<n;i++){
   g.rotate(pi2/n);
   const off=2.8*sin(i*4+3*t+p);
   g.beginPath();g.moveTo(r-10+off,0);g.lineTo(r,2.6);g.lineTo(r+6+off,0);g.lineTo(r,-2.6);g.closePath();
   g.fillStyle=c+'a8';g.fill();g.lineWidth=.66;g.strokeStyle='#ffefc7';g.stroke();
   circle(g,r,0,.93,'#ffffdf');
   for(let j=1;j<4;j++){const a=j*pi2/(n*4);line(g,cos(a)*(r-1.35),sin(a)*(r-1.35),cos(a)*(r+.7),sin(a)*(r+.7),c+'bb',.54)}
  }g.restore()
 }
 function satellite(g,id,t,c,phase,hit,front){
  const count=id===16?7:id===2?3:id===6?6:id===17?phase:4;
  const angle=(id===16?.47:id===2?.67:1.1)*t;
  for(let i=0;i<count;i++){
   const a=angle+i*pi2/count;
   if((sin(a)>0)!==front)continue;
   const r=47+4*hit+(phase-1)*2;
   const x=r*cos(a),y=-49+sin(a)*17+x*(id===17?-.5:.24);
   const size=(front?2.5:1.9)*(id===16?1.4:1);
   ellipse(g,0,-49,r,17,c+'55',.88,a-.55,a,.24);
   if(id===16&&phase===3){circle(g,x,y,size+.9,c);circle(g,x,y,size,'#1b122e')}
   else{gleam(g,x,y,size*2.3,c);circle(g,x,y,size*.60,'#ffffde')}
  }
 }
 // A separate arc for each family of weapons, synchronized to the actual cast.
 function blow(g,id,t,k,c){
  if(k<=.03)return;
  g.save();g.globalAlpha*=k;
  const f=1-k;
  if([9,14,27,32,34,37,38].includes(id)){
   const x=id===9?-37:32,y=id===9?-48:-50;
   const side=id===9?-1:1;gleam(g,x,y,12,c);
   for(let j=-2;j<3;j++)line(g,x,y,x+side*(20+f*26-abs(j)*6),y+j*6,c+'bc',1.7)
  }else if(id===13||id===8||id===11||id===26||id===42){
   for(let j=0;j<2;j++)ellipse(g,0,0,18+f*55-j*12,6+f*17-j*4,c,2.5-j);
   for(let j=0;j<8;j++){
    const x=(j-3.5)*14;line(g,x,0,x*1.22,-5-f*(9+j%3*9),c+'aa',1.4)
   }
  }else{
   const angle=-1.5+f*2.5;
   g.save();g.translate(2,-42);g.rotate(angle);
   g.beginPath();g.moveTo(-4,-57);g.bezierCurveTo(33,-61,71,-28,61,18);g.quadraticCurveTo(50,-42,-4,-57);g.fillStyle=c+'c9';g.fill();
   g.lineWidth=.83;g.strokeStyle='#fff5cc';g.stroke();
   ellipse(g,0,0,66,57,c,1,-1.26,.26);g.restore()
  }g.restore()
 }
 const eyes=[[70,22],[65,51],[73,31],[76,35],[88,44],[63,25],[45,44],[68,55],[58,28],[12,30],[77,34],[62,36],[70,39],[50,30],[60,20],[71,44],[59,42],[76,38]];
 function draw(g,id,x,y,size,time,opt={}){
  const main=image(id);
  const a=opt.action??(opt.wind||opt.cast?(Motion100.big(id)?12:Motion100.tiny(id)?2:10):0);
  const u=opt.u??(opt.wind>0?.49*opt.wind:opt.cast>0?.5+.5*(1-opt.cast):(time%2.4)/2.4);
  const live=opt.live||a===0||!opt.showcase&&opt.action==null;
  const rig=live?{index:opt.cel??0,dx:0,dy:0,angle:0,echo:0}:Motion100.sample(id,a,u);
  if(live&&opt.down&&!Motion100.big(id))rig.angle=u*.53;
  const alt=Motion100.get(id,rig.index),im=alt||main;
  if(!im?.complete||!im.naturalWidth)return false;
  const major=id<18,fly=hover.has(id),metal=heavy.has(id);
  const phase=opt.phase||1,wind=smooth(opt.wind||0),k=smooth(opt.cast||0),hit=smooth(opt.hurt||0),walk=smooth(opt.move||0);
  const t=time+(opt.seed||0),c=id===16&&phase===3?'#ff9b68':colors[id],m=opt.pose;
  const stride=opt.gait??t*(metal?4.8:6.9),small=opt.low;
  const drift=live ? .32 : 1,breath=id===16?(1-wind)*sin(t*1.24):sin(t*(metal?1.54:1.92)),swing=sin(stride);
  const moving=opt.still||id===34||id===13?0:id===16?walk*(1-wind)*.64:walk;
  const quiet=live&&!opt.wind&&!opt.cast;
  const kinetics=Motion111.late(id,t,stride,moving,wind,k,hit,u,!!(opt.wind||opt.cast||opt.lock)&&a>=6,!opt.still&&!opt.down&&!opt.low&&!opt.reduced);
  const bob=opt.still||id===34?0:fly?3+breath*(live?1.25:2.1)+moving*.65*swing:
   (.35+.35*breath+moving*(1-cos(stride*2))*(metal?.72:1.04));
  const push=live?(metal?2.5:3.35):5,side=id===9?-1:1;
  const dx=side*(k*push-wind*push*.62-hit*1.8+moving*swing*.54)+(m?.[0]||0)*.18;
  const dy=-bob+wind*.95-hit*.78-(m?.[1]||0)*.2;
  const scale=opt.showcase?1:.53;
  const n=size/100,baseH=alt&&Motion100.big(id)?({8:282,4:275,16:296,17:284})[id]:0;
  const dim=baseH?max(baseH,im.naturalWidth*.85):max(im.naturalWidth,im.naturalHeight);
  const w=100*im.naturalWidth/dim,h=100*im.naturalHeight/dim;
  g.save();
  try{
   g.translate(x,y);g.scale((opt.flip?-1:1)*n,n);g.imageSmoothingEnabled=true;g.lineCap='round';g.lineJoin='round';
   if(!opt.flat){
    g.fillStyle='#08051488';g.beginPath();g.ellipse(0,-1,w*.36,6.5,0,0,pi2);g.fill();
    if(major)ellipse(g,0,-1,w*.38,7.2,c+'91',.75)
   }
   g.translate(dx+rig.dx*scale+(kinetics?.x||0),dy-rig.dy*scale+(kinetics?.y||0));
   if(!small&&!opt.still){
    g.save();
    if(live&&id!==16)g.globalAlpha*=quiet ? .4:.68;
    const ambient=t*drift;
    if(id===16){Motion111.eclipse(g,t,phase,wind,k,opt.reduced,opt.gallery,!!alt)}
    else if([2,3,6,8,10,13,17].includes(id))crown(g,ambient*(id===17?-.39:.21),c,45,id===6?6:id===13?4:8,phase);
    if([2,6,13,17].includes(id))satellite(g,id,ambient,c,phase,k,false);
    if([1,11,19,29,36].includes(id))chain(g,-30,-55,1.78+sin(t*1.4)*.12,51,ambient,c,k);
    if(id===4||id===22||id===32){
     for(let i=0;i<3;i++)ellipse(g,0,-12,55-i*3,10+i*4,c+'bd',1.35,ambient+i*1.4,ambient+i*1.4+1.86,-.12)
    }
    if((major&&id!==16)||id===35){
     for(let j=0;j<7;j++){
      const p=(ambient*.38+.618*j)%1;
      circle(g,cos(7*j+.5*t)*48+3*sin(p*5),-8-89*p,(.24+sin(PI*p)*.88),c+'b5')
     }
    }
    g.restore();
   }
   g.save();
   // Keep proportions fixed. Weight shifts come from a planted foot or floating centre of mass.
   const lean=side*(moving*(.025+swing*.016)+(metal?.028:.04)*(k-wind)-hit*.027)+(live&&!opt.still&&id!==34?breath*.004:0)+(m?.[2]||0)*.002;
   g.translate(0,-h*.27);g.rotate(lean+rig.angle*scale+(kinetics?.r||0));g.translate(0,h*.27);
   if(alt&&id===9)g.scale(-1,1);
   if(rig.echo>.1&&!small){g.save();g.globalAlpha*=.16*rig.echo;g.drawImage(im,-w*.5-13,-h-1,w,h);g.restore()}
   if(id===17&&k>.12&&!live){
    g.save();g.globalAlpha*=.26*k;g.drawImage(im,-w*.5-14,-h,w,h);g.restore()
   }
   // Alternate drawings are contact poses with different anatomy. Use the
   // articulated rest model for breathing, walking, aiming and recovery.
   if(alt||opt.still||opt.down||!Rig103.draw(g,id,im,w,h,t,stride,moving,wind,k,hit,bob,opt.reduced,kinetics)){
    g.drawImage(im,-w*.5,-h,w,h)
   }
   if(!small&&major&&!alt&&!opt.still&&(!live||wind>.05)){
    const [a,b]=eyes[id],xx=w*(a/100-.5),yy=h*(b/100-1);
    if([1,2,4,6,7,9,10,12,13,16,17].includes(id)){
     gleam(g,xx,yy,2.5+wind*4.5+1.7*(.5+.5*sin(t*3)),c);
     if(wind>.3||k>.18)line(g,xx-6,yy,xx+6,yy,'#fff6cd',.84)
    }
   }
   g.restore();
   if(!small&&!opt.still){
    g.save();if(live)g.globalAlpha*=quiet ? .42:.7;
    if([2,6,13,17].includes(id))satellite(g,id,t*drift,c,phase,k,true);
    if(id===1||id===11)chain(g,27,-41,1.28+.11*cos(1.35*t)-k*1.26,32,t*drift,c,k);
    if(id===8&&!quiet){
     for(let j=0;j<6;j++){
      const p=(j/6+t*.65)%1;g.fillStyle='#f9c574';g.fillRect((j%2?-1:1)*(37+6*sin(3*j+t)),-63+46*p,2.6*(1-p),3.8*(1-p))
     }
    }
    g.restore();
    if(wind>.09)ellipse(g,0,-2,19+17*wind,5+4*wind,c,1.7);
    if(!live){
     if(!Motion100.big(id))blow(g,id,t,k,c);
     Motion100.effects(g,id,rig,c,small,1)
    }
   }
   if(opt.role==='shell'){ellipse(g,0,-39,47,46,c+'d8',3.5,-1.3,1);ellipse(g,0,-39,47,46,c+'d8',3.5,1.84,4.2)}
   if(opt.role==='spitter'){circle(g,37,-63,5.8,c);circle(g,37,-63,3.4,'#fff5d0')}
   if(hit>.1){g.globalAlpha*=hit*.7;gleam(g,6,-46,22,'#ffe7bf')}
   return true
  }finally{g.restore()}
 }
 return {draw,image,file,warm,names,keys,colors,boss,act,rank,place}
})();
