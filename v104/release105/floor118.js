// V118 俯视地面。坐标单位和人物脚底一致，缓存只在离开预留范围后重建。
// 各行依次为地板材质、走向、两种环境细节。-1 用原有地砖。
const Floor118=(()=>{
 const {min,max,abs,ceil,floor,cos,sin,PI}=Math,TAU=2*PI;
 const table=[
  [0,0,'mast','barrel'], // 0 迫降残骸带
  [-1,0,'rib','deadtree'], // 1 焦土荒原
  [2,0,'mushT','mushS'], // 2 菌语林
  [6,1,'stalag','wpool'], // 3 地下暗河
  [0,2,'tent','sacks'], // 4 禾星商队营地
  [-1,1,'rocks_b','stump'], // 5 赤岩峡谷
  [1,0,'ore3','cart'], // 6 岩甲旧矿
  [3,0,'snowpine','snowrock'], // 7 冰封雪原
  [3,2,'icepil','ice'], // 8 雪山冰洞
  [8,0,'dish','debris'], // 9 信号塔废墟
  [0,1,'wreck','hull'], // 10 护航舰坠落点
  [8,1,'contB','pylon'], // 11 星港停机坪
  [9,0,'tendril','ggoo'], // 12 母舰根须地
  [9,1,'eggP','tendril'], // 13 虫巢外壁
  [9,2,'tendril','pod'], // 14 母舰核心
  [0,3,'cart','sacks'], // 15 垫底组码头
  [2,1,'plant','mushP'], // 16 菌语温室擂台
  [-1,1,'brazier','vent'], // 17 熔岩斗技场
  [11,1,'pylon','rocks_b'], // 18 失重浮空擂台
  [3,1,'ice','pillar'], // 19 冰晶观礼台
  [1,1,'ore1','sacks'], // 20 岩甲杂役通道
  [10,1,'holo','statue'], // 21 议会光幕广场
  [8,2,'console2','contB'], // 22 后台机房
  [5,2,'cage','eggP'], // 23 噬星族投放笼
  [4,0,'flagR','stand'], // 24 海选决赛擂台
  [8,3,'pylon','cont'], // 25 天穹环码头
  [11,2,'arch','pillar'], // 26 折叠回廊
  [11,0,'hpillar','pylon'], // 27 黑洞观测台
  [9,3,'pod','egg'], // 28 育形温床
  [11,3,'pylon','mast'], // 29 星环外缘
  [10,2,'hpillar','lantern'], // 30 执法庭外廊
  [10,0,'stand','lantern'], // 31 六阶贵宾席
  [8,1,'eggP','cage'], // 32 虫卵检疫区
  [11,1,'holo','console2'], // 33 光幕基座
  [4,1,'pillar','stand'], // 34 正赛主擂台
  [4,2,'statue','flagR'], // 35 帝星擂台
  [5,0,'cage','hpillar'], // 36 百年牢
  [7,1,'brazier','pillar'], // 37 三阳殿
  [0,1,'stele','lantern'], // 38 藏武阁
  [6,0,'mast','hull'], // 39 万舰海
  [3,3,'flagR','snowrock'], // 40 无甲台
  [4,1,'statue','pillar'], // 41 千手宫
  [10,3,'brazier','arch'], // 42 赤曜禁门
  [5,1,'hpillar','pillar'], // 43 负天台
  [8,3,'hull','crate2'], // 44 七号船
  [10,1,'statue','pillar'], // 45 裁决庭
  [5,0,'cage','pillar'], // 46 万星监牢
  [-1,2,'stele','ruin'], // 47 盘古石碑
  [11,0,'ruin','pillar'], // 48 三千六百城
  [8,2,'hull','pylon'], // 49 封锁航道
  [10,0,'pillar','hpillar'], // 50 议会神殿
  [7,0,'pillar','brazier'], // 51 七日同天
  [3,1,'icepil','ice'], // 52 最后一席
  [0,0,'stand','lantern'], // 53 明天见
  [-1,0,'vent','wreck2'], // 54 火海围攻
  [11,2,'mast','wreck2'], // 55 断空追击
  [5,2,'cage','ruin'], // 56 破狱之战
  [9,3,'egg','eggP'], // 57 女皇的卵室
  [8,2,'console2','holo'], // 58 护航舰舰桥
  [1,0,'cart','cage'], // 59 押运车终点
  [0,0,'crate','barrel'], // 60 长明星旧舱
  [9,1,'pod','console2'], // 61 第七号温床
  [4,1,'stele','statue'], // 62 地球终审席
  [8,3,'console2','pylon'], // 63 零式演算场
  [-1,2,'arch','stalag'], // 64 断桥暗道
  [0,2,'cart','mast']  // 65 云海修船铺
 ];
 const skin=p=>table[p.id][0];
 const sheet=p=>skin(p)<0?Ground105.tile(p.tile):Mood118.image('floor118/'+skin(p));
 const warm=p=>{sheet(p);Ground105.tile(p.tile)};
 const special=p=>p.id>=34||p.id===14||p.id===24;
 const sizes=[
  [460,344],[422,316],[450,337],[438,323],[505,369],[448,321],
  [506,378],[508,380],[420,309],[423,336],[354,382],[448,324]
 ];
 // 对接处使用同一侧纹理。镜面重复范围大于一屏的主要行动区。
 function spread(g,im,id,orientation,x0,y0,w,h){
  const [u,v]=sizes[id],swap=orientation===2||orientation===3;
  const sx=swap?v:u,sy=swap?u:v;
  const i0=floor(x0/sx+.5),i1=ceil((x0+w)/sx+.5);
  const j0=floor(y0/sy+.5),j1=ceil((y0+h)/sy+.5);
  // 纹章只嵌在原点。越过铜制压边就回到同地点的普通地面。
  if(id===4||id===6||id===7||id===11){
   if(x0>sx/2||x0+w< -sx/2||y0>sy/2||y0+h< -sy/2)return;
   g.save();g.fillStyle='#14101a';g.fillRect(-sx/2-4,-sy/2-4,sx+8,sy+8);
   g.strokeStyle=id===11?'#666380':'#96744b';g.lineWidth=1.4;g.strokeRect(-sx/2-2,-sy/2-2,sx+4,sy+4);
   if(swap)g.rotate(PI/2);if(orientation&1)g.scale(-1,1);
   g.drawImage(im,-u/2,-v/2,u,v);g.restore();return
  }
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){
   g.save();g.translate(i*sx,j*sy);
   g.scale(i%2?-1:1,j%2?-1:1);if(swap)g.rotate(PI/2);
   if(orientation&1)g.scale(-1,1);
   g.drawImage(im,-u/2-.4,-v/2-.4,u+.8,v+.8);g.restore()
  }
 }
 const line=(g,pts,col,width)=>{
  g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.strokeStyle=col;g.lineWidth=width;g.stroke()
 };
 function strata(g,p,x0,y0,w,h){
  const lava=p.tile==='lava',sand=p.tile==='earth'||p.tile==='canyon',rock=p.id===47;
  g.save();g.lineCap='round';g.lineJoin='round';
  if(lava||sand||rock){
   for(let i=floor(x0/260)-2;i<=ceil((x0+w)/260)+1;i++){
    const pts=[];
    for(let j=floor(y0/36)-1;j<=ceil((y0+h)/36)+1;j++){
     const k=hash(i*11+p.id,j),v=j*36;
     pts.push(260*i+122+(sand?27:18)*sin(v/62+i*1.8)+k*21,v)
    }
    line(g,pts,'#09071060',sand?38:14);line(g,pts,lava?'#a2482496':rock?'#a8947a63':'#ac784a36',sand?30:8);
    if(lava)line(g,pts,'#f8904f83',2.2)
   }
  }
  // 只有地上留下的痕迹，避开攻击预警的形状和色彩。
  if(p.id===0||p.id===10||p.id===44||p.id===58){
   for(let n=0;n<3;n++){
    const u=-175+n*13,v=-91+n*3;
    line(g,[u-30,v-4,u-3,v+3,u+23,v+24,u+48,v+33],'#16111ccb',3.5-n*.45);
    line(g,[u-23,v-4,u-3,v+2,u+23,v+22,u+46,v+32],'#bb90604d',.95)
   }
  }
  if(p.id===17||p.id===40||p.id===43||p.id===47||p.id===52){
   g.scale(1,.73);
   for(const r of [167,174]){
    g.beginPath();g.arc(0,0,r,0,TAU);g.lineWidth=r===167?2.6:1;g.strokeStyle='#0c0b15a6';g.stroke();
    g.beginPath();g.arc(0,-1,r-1,0,TAU);g.strokeStyle=p.color;g.globalAlpha=.29;g.lineWidth=.9;g.stroke();g.globalAlpha=1
   }
   for(let i=0;i<16;i++){
    g.rotate(PI/8);line(g,[-2,170,0,167,2,170,0,173,-2,170],'#b7a69475',1.1)
   }
  }
  g.restore()
 }
 // 只零星放置贴地细节，关卡原有机关、任务点和拾取物各自处理。
 function edges(g,p,x0,y0,w,h,prop){
  const row=table[p.id],seed=17+p.id*7;
  const piece=(key,x,y,m,f)=>{
   if(x<x0-90||x>x0+w+90||y<y0-5||y>y0+h+90)return;
   g.globalAlpha=.69;prop(g,key,x,y,m,f,true)
  };
  g.save();
  if(special(p)){
   piece(row[2],-186,-86,.89,false);piece(row[2],186,-86,.89,true);
   if([36,43,46,51].includes(p.id)){piece(row[3],-195,117,.71,false);piece(row[3],195,117,.71,true)}
  }else{
   const side=p.id%2===0?-1:1;
   piece(row[2],side*(146+17*hash(2,seed)),-75,1.02,false);
   piece(row[3],-side*159,101,.83,true);
   piece(row[3],side*63,-144,.72,false)
  }
  for(let j=floor(y0/181)-1;j<=ceil((y0+h)/181);j++)for(let i=floor(x0/238)-1;i<=ceil((x0+w)/238);i++){
   if(hash(i-seed,j+5)>.66)continue;
   const x=(i+.2+.66*hash(i+seed,j))*238,y=(j+.24+.55*hash(j-seed,i))*181;
   if(abs(x)<254&&abs(y)<205)continue;
   piece(row[2+(hash(i+19,j-seed)<.59?1:0)],x,y,.64+hash(i,j+seed)*.38,hash(i+9,j)>.5)
  }
  g.restore()
 }
 // 实战、选关和准备页用同一套纹理。禁止让剧情原画进入战斗层。
 function paint(g,p,cx,cy,w,h,fill,prop){
  const [id,r]=table[p.id],x0=cx-w/2,y0=cy-h/2,im=sheet(p);
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle='#1c1927';g.fillRect(0,0,w,h);
  fill(g,p.tile,x0,y0,w,h);
  g.translate(-x0,-y0);
  if(id>=0&&ok105(im)){
   g.save();g.globalAlpha=([6,8,10,11].includes(id)?.87:.94);
   spread(g,im,id,r,x0,y0,w,h);g.restore()
  }
  const mask=({snow:'#0a142e66',lava:'#1b0b1670',icecave:'#0c152957',cave:'#05192859',camp:'#160f2859',pad:'#11132357',core:'#0c112450'})[p.tile]||'#110e2047';
  g.fillStyle=mask;g.fillRect(x0,y0,w,h);
  g.globalAlpha=.055;g.fillStyle=p.color;g.fillRect(x0,y0,w,h);g.globalAlpha=1;
  strata(g,p,x0,y0,w,h);
  edges(g,p,x0,y0,w,h,prop);
  g.restore()
 }
 function live(g,b,p){
  const z=b.a98,s=b.a84,t=REDUCED?0:b.time||0;
  if(![37,39,42,46,48,51].includes(p.id))return;
  g.save();g.translate(LW*.5-CX,LH*.5-CY);
  if(p.id===39){
   g.scale(1,.74);
   for(let i=0;i<3;i++){
    const R=116+i*21;
    g.beginPath();g.arc(0,0,R,0,TAU);g.strokeStyle=i<(s?.cores||0)?'#4ed9d928':'#addade46';g.lineWidth=1;g.stroke();
    for(let j=0;j<4;j++){const a=j*PI*.5+i*.72+t*.034;g.beginPath();g.arc(0,0,R+2*sin(t+i),a,a+.48);g.strokeStyle='#a6fcf747';g.stroke()}
   }
  }else if(p.id===51){
   const fire=z?.white&&z.phase>=3;
   g.globalAlpha=fire?.39:min(.33,(z?.stolen||0)*.047);g.fillStyle='#110e27';g.fillRect(CX-LW/2,CY-LH/2,LW,LH);g.globalAlpha=1;
   g.scale(1,.72);
   for(let n=0;n<7;n++){
    const taken=z?.suns?.[n]?.got||fire;
    g.save();g.rotate(n*TAU/7);
    g.beginPath();g.moveTo(0,-122);g.lineTo(5,-135);g.lineTo(0,-148);g.lineTo(-5,-135);g.closePath();
    g.fillStyle=taken?'#211d2c':'#d8ad5ca6';g.fill();g.strokeStyle='#e7c58466';g.lineWidth=1;g.stroke();g.restore()
   }
  }else if(p.id===48||p.id===42){
   const num=p.id===48?12:3,done=p.id===48?floor(z?.braced||0):s?.locks||0;
   for(const side of [-1,1])for(let i=0;i<num;i++){
    g.fillStyle=i<done?'#70ccbcb5':'#252237b0';
    g.fillRect(side*173-2,(i-num*.5)*144/num+1,4,144/num-3)
   }
  }
  g.restore()
 }
 return {sheet,warm,paint,live,table,skin}
})();
