// ================= V105：奇遇插图。故事里是谁、是什么，就画谁、画什么 =================
// 写法：种类:名字@横坐标*大小。a=前三幕的角色编号  f=四五幕的角色编号  n=另备的全身像  p=场景物件  o=机关和宝物  b=头像（圆框）
// 全部是游戏原来的图，这里只负责摆放。
const EVP105={
 // 第一幕
 yanjia:'p:crate@870*4 n:yan@690*.62',wanxiang:'p:console2@880*2.6 a:19@680',pod:'o:pod@700*1.35',mushroom:'a:27@650 a:7@870*.7',fleet:'a:129@700',stone:'p:boulder_b@700*1.5 o:star@700*.5',
 sig1:'p:dish@860*2.6 a:19@650*.8',sig2:'p:hull@700*2.2 o:scroll@860*.6',sig3:'o:scroll@700*1.3',refugee:'p:wreck@760*1.5 a:29@600*.7',duel:'a:109@700',spring:'o:spring@680*1.5 a:7@900*.7',miner:'p:ore1@890*2 n:yan@680*.95',
 stream:'p:holo@860*2 a:19@640*.8',zealot:'a:80@700',egg:'a:49@700',warship:'p:wreck@720*1.7',seer:'n:xuling@700*.85',bento:'n:erya@700*.9',gravity:'a:48@890*.7 a:70@660*.9',mirror:'f:17@700',bounty:'o:page@700*1.4',
 tea:'n:yan@620*.9 n:yan@870*.72',crystalrain:'o:cluster@890*.9 n:erya@670*.88',envoy:'a:34@700',swordtomb:'p:rocks_g@850*1.4 p:stele@660*5',dice:'a:70@700',zhaoqin:'a:125@700',blackdoc:'a:79@700',trapped:'p:hut@620*1.6 f:32@800*.75',
 scout:'a:78@700',gupool:'p:goo@740*7 a:37@620*.75 a:5@860*.75',icecave:'p:icepil@880*2.2 a:17@670*.9',puppets:'a:41@610*.95 a:40@850*.95',replay:'p:holo@880*2 a:137@660*.95',smith:'p:brazier@880*2.8 n:yan@660*.95',
 master88:'a:94@700',warrant88:'o:page@700*1.4',relay88:'p:cart@870*2.8 a:55@660*.95',shadow88:'f:17@700',
 // 第二幕
 a2seat:'a:127@700',a2bet:'p:sacks@890*2.2 n:erya@670*.88',a2gene:'p:coffin@860*2.4 a:79@650*.95',a2fung:'a:24@590*.85 a:27@745*.8 a:31@900*.9',a2ref:'a:60@700',a2cage:'p:cage@860*2.2 a:36@640*.9',a2press:'a:69@700',a2train:'a:82@700',
 cargo88:'p:cont@860*2.4 a:78@640*.95',furnace88:'a:30@700*1.25',runner88:'a:25@700',flag88:'p:flagR@610*2.4 a:31@790',
 // 第三幕
 e3_lanjin:'a:60@890*.75 a:92@650*.95',e3_black:'p:sacks@890*2.2 a:11@660',e3_fold:'o:gate@570*.85 o:gate@740*.85 o:gate@910*.85',e3_bet:'a:60@700',e3_probe:'p:holo@870*2 a:19@640*.85',e3_fan:'n:yan@700',e3_invite:'a:99@700',e3_white:'a:80@700',
 jail88:'p:cage@880*2.4 a:106@650*.95',mind88:'a:73@700',assist88:'a:92@700',void88:'p:cont@860*2.2 o:chest2@650*.9',
 // 第四幕
 bell88:'o:bell@700*1.45',sky88:'f:42@700',seat88:'n:yan@620*.9 a:27@860*.8',tower99_chain:'p:cage@880*2.4 f:36@650',tower99_once:'f:17@700',tower99_forge:'f:42@700',tower99_lost:'f:17@620*.9 f:17@850*.9',tower99_bridge:'p:pylon@890*2.6 a:29@680*.85',
 tower99_auction:'a:64@700',tower99_lamp:'p:lantern@600*2.8 f:32@800*.85',tower99_rain:'n:xuling@700*.85',tower99_bounty:'f:38@700',tower99_mirror:'f:17@700',tower99_stove:'p:hut@790*2 p:brazier@590*2.6',tower99_years:'o:page@700*1.4',tower99_fight:'f:37@620*.9 f:37@860*.8',
 tower99_clash:'p:wreck2@720*1.6',tower99_mine:'p:cont@860*2.4 f:36@640*.95',tower99_shade:'f:41@700',tower99_archive:'o:scroll@640*1.1 o:fire@850*1.05',tower99_borrow:'f:40@700',tower99_ferry:'p:hull@720*2.2 o:fire@870*.75',tower99_tunnel:'o:lock@640*.9 o:chest2@850',tower99_dice:'f:44@700',
 // 三条主线各自的奇遇（q幕线）
 q10:'n:erya@650*.88 a:19@880*.7',q20:'p:holo@880*2 n:erya@650*.88',q30:'p:cont@870*2.4 n:erya@640*.88',q11:'p:egg@900*4 b:xiaoshi@690',q21:'b:xiaoshi@630 a:97@880*.8',q31:'o:gate@890*1.05 b:xiaoshi@650',q12:'n:erya@640*.88 o:lock@870*.8',q22:'o:page@880*.95 n:erya@650*.88',q32:'o:page@890*.9 a:46@660',
 // 地图上的宝箱、祭坛、赌局、黑市、伏击
 treasure:'o:chest2@720*1.15',altar:'o:stele@700*1.3',gamble:'a:70@700',black:'p:sacks@890*2.2 a:11@660',ambush:'a:6@620*.9 a:36@850*.9'};
// 奇遇挑战里的对手：蓝金的机甲、护卫机、白胡子高手、剑手、教官、火灵、狱卒、公主……
const EVFOE105={blue:92,guard:60,master:94,sword:109,trainer:82,fire:30,jailer:106,royal:125,bet:70,mind:73,escort:54,flag:31,hunter:55,rival:55};
const EvArt105=(()=>{
 const Y=424,parse=s=>s.split(' ').map(t=>{const [,k,n,x,z]=/^(\w):([\w]+)@(\d+)(?:\*([\d.]+))?$/.exec(t);return {k,n,x:+x,z:+(z||1)}});
 const file=o=>o.k==='f'?'foes/'+o.n:'npc/'+o.n;
 function shadow(g,x,w){g.fillStyle='rgba(6,4,8,.5)';g.beginPath();g.ellipse(x,Y,w,w*.16,0,0,7);g.fill()}
 function one(g,o){const {k,n,x,z}=o;
  if(k==='a'){const a=+n,h=(a<50?230:a<108?320:360)*z;shadow(g,x,h*.3);try{Art74.paint(g,a,x,Y,h,true,.8,0,0,0,0,0,0,0)}catch(e){/* 图还没到：先只留影子 */}}
  else if(k==='p'){g.save();g.translate(x,Y+6);const s=Ground105.prop(g,n,0,0,z*2.4);g.restore();return s}
  else if(k==='b'){const im=img105('face/'+n),R=140*z,cy=Y-R-18;if(!ok105(im)){im.addEventListener?.('load',o.again,{once:true});return}g.save();g.beginPath();g.arc(x,cy,R,0,7);g.fillStyle='#2b2632';g.fill();g.save();g.clip();g.drawImage(im,x-R*1.12,cy-R*.98,R*2.24,R*2.24);g.restore();g.lineWidth=11;g.strokeStyle='#120f16';g.stroke();g.lineWidth=5;g.strokeStyle='#e8b04b';g.stroke();g.restore()}
  else if(k==='o'){shadow(g,x,84*z);Dev105.obj(g,n,x,Y+8,250*z)}
  else{const im=img105(file(o));if(!ok105(im)){im.addEventListener?.('load',o.again,{once:true});return}const h=340*z,w=h*im.naturalWidth/im.naturalHeight,q=min105(1,430*z/w);shadow(g,x,h*.3);g.save();g.translate(x,Y+8);g.scale(-1,1);g.drawImage(im,-w*q/2,-h*q,w*q,h*q);g.restore()}}
 const min105=Math.min;
 function paint(cv,id){
  const th=evTheme(id),root=cv.closest('.layer'),n=THEME105[th]||(run?'act'+Math.min(5,run.act||1):'act1');if(root){root.dataset.th=n;Scene105.name=n}
  cv.classList?.add('who105');cv.width=1000;cv.height=440;const g=cv.getContext('2d'),list=parse(EVP105[id]||'a:11@700');
  const draw=()=>{if(!cv.isConnected&&draw.done)return;g.clearRect(0,0,1000,440);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';shadow(g,250,110);Hero76.paint(g,250,Y,330,false,.6,0,0,0,-1,0);for(const o of list){o.again=draw;one(g,o)}draw.done=true};draw()}
 return {paint,parse}
})();
paintIllus=function(cv,id){if(cv)EvArt105.paint(cv,String(id||'x'))};
