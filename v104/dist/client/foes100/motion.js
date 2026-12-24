// One clip is an ordered set of cel exposures, root motion, timing and weapon choreography.
// A-H in the pose strings encode 10-16 (A, B, C, D, E, F, G). 0 is the original rest drawing.
const Motion100=(()=>{
 const {PI,sin,cos,max,min,floor,abs}=Math,TAU=2*PI;
 const bosses=[4,8,16,17],big=id=>bosses.includes(id),tiny=id=>id>=18&&id<=34;
 const titles={
  4:'踞浪 游弋 潜行 蓄潮 护珠 腾跃 俯游 逆鳞 龙吟 沉海 探爪 收潮 吞海吐息 双爪撕浪 龙尾拍岸 衔珠出水 暗流急袭 卷尾反打 摘星 抱珠回旋 潮头断浪 盘身锁江 百川归海 踏浪追身 惊涛三叠 龙珠破雾 风眼 海底捞月 裂帆 横江 长啸震海 海天倒悬 龙门连跃 碎星潮汐 万舰沉渊 四海归墟',
  8:'负天 迈步 奔山 沉腰 立碑 跃膝 压低身位 踉跄 挣锁 跪地 拳压 收石 抡碑横扫 擎山重砸 铁膝顶山 挥拳碎岩 反架冲撞 抛石追魂 崩拳落地 横碑截路 旋身开山 撼岳双拳 迎面推山 肩撞裂地 孤峰突起 一锁拔山 二锁断流 三锁回天 四锁坠星 五锁齐崩 拔地飞岩 震山连掌 背天踏地 万钧破阵 群峰折腰 只手翻天',
  16:'临空 巡天 掠影 回眸 封掌 升天 俯身 受创 现世 坠落 指路 拂袖 天光裁决 七日齐射 碎城掌 逐日飞星 回溯之轮 倒转晨昏 烈阳封路 逆时之扇 贯日一拳 破夜追击 暗星落印 无光散射 燃尽旧日 掌心日蚀 断时指 一线昼夜 烈日坠地 群星开眼 夺光 回天返照 撕开天幕 黑日连掌 五席降临 白昼终焉',
  17:'伺机 试步 疾行 伏身 魔臂格挡 翻身 飞扑 受创 挑衅 跪倒 探手 藏招 偷影留痕 夺命爪 横扫千军 追身刺 魔爪连环 破甲重击 飞身侧踢 鬼手反擒 镜中旧步 游龙仿式 太极回身 无影追击 擒龙换手 夺剑反刺 天魔碎地 鬼影重叠 连环扫腿 跃空碎骨 逆心爪 错身斩 归墟一脚 偷天换日 旧我三式 最后一念'
 };
 // Each row corresponds to the same four action slots as the matching boss's signature motifs.
 const cels={
  4:'00100 012120 123210 156410 145410 267C72 238321 1F951 167B71 15FGG 19A91 15D521 1567B821 219A9A2 245DD32 156C721 2438E21 153DD91 167CA91 16545421 12738E1 2154D51 1C76B81 1232EA2 1768B8E1 165CBA51 124D432 136C721 259AE321 146D3E51 17BCB751 271C3852 13727281 1C9A76B2 1764388D1 1457CBAE1',
  8:'00100 012120 123230 124421 125521 24BB21 234321 1FF41 19F21 1FGGG 14DD21 156521 129AA21 14667841 124BB31 14DD41 1255321 1496CC21 14DDEE41 195AA521 149A97A1 146EE41 159AC21 1253B321 1496BD21 149AA531 1259AC41 196BAA51 146B78421 15F6EE41 1486CC321 149DEDE21 123B8741 1245AADD1 19678EE41 1496CBDE1',
  16:'00100 012120 123210 124421 125521 267C72 23EE21 1FF51 126BCA1 1FFGG 129921 14DD21 15679921 16BB9221 1267C8E1 124BAA21 14765D41 125D6421 16C78821 14D5BA21 1533AA21 12E33921 15CBB8E1 14D699B1 1B6C6F21 1566A521 14699721 13D9AE21 17C38E21 126B79B1 15DB6A41 1F667CB1 14D7C8821 1563A9AE1 17B5BCB21 15FCB3AE1',
  17:'00100 012120 123230 124421 195521 24CC21 123E21 1FF41 129D21 1FFGG 19AA21 124921 149E421 129AA41 14EE21 1243DD21 1959A9A1 14667841 124CBC21 159AA921 13234321 14DDAA21 195E5A21 12339D41 1459ADB1 1295DDA1 146C7841 1493A3D1 14EBE421 146CBA21 1F59AA41 1239A3D1 146CCBE1 195E7DA1 149ADBEE1 1F69A78G1'
 };
 const arms='破军枪 锁天链 三阳焚身 封卷剑阵 吞海龙息 无甲快枪 千手印 赤曜天火 千岳压顶 重炮贯星 断罪斩 牢门震地 篡史墨痕 神钉破城 交叉炮火 禁军穿阵 白昼 心魔'.split(' ');
 const species='狮扑 碎甲 掠火 衔刃 破浪 双刃突袭 扇毒 尾刺 震地 点射 镰斩 钳击 飞羽 引星 轰炸 撕咬 炮击'.split(' ');
 const other='投影突杀 长钩擒人 连射 追索 镜返 爆燃 寸拳 千锤 夺船 擂台重拳'.split(' ');
 const labels=Array.from({length:45},(_,id)=>big(id)?titles[id].split(' '):tiny(id)?
  ['戒备',id===34?'转向':'追击',species[id-18],'受击']:
  ['待势','进身','侧撤','蓄力','招架','受击','追身突击','横扫','落击','连招',arms[id]||other[id-35],'倒地']);
 const list=id=>labels[id],cache=new Map();
 function get(id,i){
  if(!i)return;
  const key=id+'-'+i;
  if(!cache.has(key)){
   const im=new Image();im.decoding='async';if(typeof Art105==='undefined')im.src='./art105/foes/'+key+'.webp';else Art105.load(im,'./art105/foes/'+key+'.webp');cache.set(key,im)
  }
  const im=cache.get(key);if(im.complete&&im.naturalWidth)return im
 }
 function warm(id){if(big(id)){for(let i=1;i<=16;i++)get(id,i)}else get(id,'a')}
 for(const id of bosses)cels[id]=cels[id].split(' ').map(s=>Array.from(s,n=>parseInt(n,17)));
 const clamp=x=>max(0,min(x,1)),pulse=x=>sin(PI*clamp(x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 // X, lift, lean, anticipation, secondary swing, blade/prop cue, seconds.
 const body=[
  [0,0,0,0,0,0,2.4],[3,2,3,0,2,0,1.1],[7,4,8,0,2,1,.8],[-3,-2,-4,0,0,2,1.4],
  [-2,0,-5,1,0,3,1.05],[3,14,-6,1,0,1,1.25],[5,-3,6,1,0,1,.93],[-7,3,-12,0,0,4,.62],
  [0,4,-7,0,1,2,1.8],[0,-6,12,0,0,4,1.12],[6,1,4,1,0,5,.9],[-2,1,-4,0,0,0,1],
  [6,2,7,6,0,5,1.52],[3,5,-6,3,1,6,1.68],[9,10,9,6,0,7,1.42],[8,2,6,7,1,8,1.2],
  [-4,4,-8,6,0,9,1.69],[4,6,6,5,-1,10,1.7],[5,9,13,3,1,7,1.55],[7,3,-5,5,0,6,1.43],
  [12,1,9,8,0,5,1.13],[14,5,12,5,2,1,1.25],[1,13,6,5,0,7,1.72],[2,2,-3,9,2,8,1.29],
  [0,8,-8,6,0,2,1.96],[5,3,-5,3,-1,9,1.76],[10,1,4,8,2,5,1.34],[7,7,11,1,1,10,1.49],
  [3,15,14,4,0,7,1.83],[-1,6,-9,3,1,6,2.06],[8,6,3,7,0,8,1.46],[0,9,-10,6,-1,9,2.07],
  [8,13,10,4,2,10,1.72],[10,4,8,7,3,5,1.65],[0,10,-6,4,2,6,2.28],[5,12,12,8,3,11,2.4]
 ];
 const elite=[0,1,16,3,4,7,20,27,22,33,35,9],mob=[0,1,20,7];
 function track(id,a){return big(id)?a:(tiny(id)?mob:elite)[a]}
 const seconds=(id,a)=>body[track(id,a)][6]*(tiny(id)?.75:1);
 function sample(id,a,p){
  const u=clamp(p),v=track(id,a),[reach,rise,tilt,back,beats,fx]=body[v];
  const drive=ease((u-.33)*5.8)*(1-ease((u-.66)*3)),load=pulse(u/.54),hit=pulse((u-.42)/.5),breath=pulse(u);
  let dx=reach*drive-back*load,dy=rise*pulse((u-.06)/.56),angle=tilt*(drive-.47*load);
  let index=0,weight=hit,echo=0;
  if(v===0){dx=.6*sin(TAU*u);dy=.9*breath;angle=-1.6*breath}
  else if(v===1||v===2){dx=reach*sin(TAU*u);dy=rise*abs(sin(TAU*u));angle=tilt*breath;if(v===2)echo=breath}
  else if(v===3||v===4||v===8||v===11){dx=reach*breath;dy=rise*breath;angle=tilt*breath;weight=breath}
  else if(v===7){dx=reach*pulse(u**.6);angle=tilt*pulse(u**.5);dy=rise*pulse(u*.18+u**.65);weight=pulse(u/.55)}
  else if(v===9){dx=3*ease(u);dy=-6*ease(u);angle=big(id)?0:57*ease(u);weight=pulse((u-.4)*1.7)}
  else{
   if(beats){const r=sin(TAU*beats*u)*breath;angle+=r*5;dx+=r*4}
   if(fx===1||fx===5||fx===10)echo=hit;
   if(fx===7){dy=rise*pulse((u-.075)/.46);angle+=8*pulse((u-.44)*3)}
  }
  if(big(id)){
   const seq=cels[id][a];index=seq[min(seq.length-1,floor(u*seq.length))];
  }else if(v>=12&&v!==16){
   if(v===33?((u>.25&&u<.47)||(u>.53&&u<.85)):u>.425&&u<.81)index='a'
  }
  if(id===34){dy=0;angle=v===1?sin(TAU*u)*8:angle*.46;dx=v===1?0:-dx*.3}
  if(id===9){dx=-dx;angle=-angle}
  return {a,u,v,dx,dy,angle:angle*PI/180,index,fx,weight,echo}
 }
 // Local afterimages and weapon accents. No change to colliders or to live telegraphs.
 function effects(g,id,m,c,low,scale=1){
  const {fx,weight:w,u,v}=m;
  if(!fx||w<.035||low)return;
  g.save();g.globalAlpha*=w*scale;
  if(id===9)g.scale(-1,1);
  const line=(x,y,X,Y,width=1,col=c)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=width;g.stroke()};
  const ring=(x,y,r,s,angle,from,to,width=1,col=c)=>{g.beginPath();g.ellipse(x,y,r,s,angle,from,to);g.lineWidth=width;g.strokeStyle=col;g.stroke()};
  const p=clamp((u-.36)/.56);
  if(fx===1){for(let i=0;i<4;i++)line(-35-p*21,-20-i*13,-19+i*4,-23-i*12,1.7-i*.3)}
  if(fx===2||fx===3||fx===9){
   for(let j=0;j<3;j++){
    const a=j*TAU/3+u*(fx===9?-6:2.3);
    ring(fx===3?20:0,-47,(fx===3?29:48)+j*.92,51,0,a,a+1.37,1.8-j*.36)
   }
  }
  if(fx===4||fx===7){
   const floorFx=fx===7||v===9;
   if(floorFx)ring(6,0,23+36*p,4+8*p,0,0,TAU,2);
   for(let j=0;j<7;j++){
    const a=floorFx?-(j+.42)*PI/7:j*2.4,dx=cos(a),dy=sin(a),r=16+23*p+j%2*7;
    const y=floorFx?-1:-51;
    line(6+dx*r,y+dy*r,6+dx*(r+12),y+dy*(r+12),1.6,j%2?c:'#fff3cc')
   }
  }
  if(fx===5||fx===10||fx===11){
   const split=fx===10?2:1;
   for(let j=0;j<split;j++){
    const a=(j===0?-1:1)*(1.4-2.2*p);
    ring(0,-45,55,46,a,-1.22,.64,2.8);ring(0,-45,57,47,a,-.81,.47,.84,'#fffbdb');
   }
  }
  if(fx===6||fx===8||fx===11){
   const count=fx===6?7:5;
   for(let j=0;j<count;j++){
    const a=fx===6?j*TAU/count+u:(j-2)*.24,x=cos(a),y=sin(a),r=28+p*23;
    line(x*r,y*r-46,x*(r+10),y*(r+10)-46,1.6);
    ring(x*r,y*r-46,2.7,2.7,0,0,TAU,1.15,'#ffefc0')
   }
  }
  if(big(id)&&v>=12){
   if(id===8){
    // Loose flagstones follow ballistic arcs on impact.
    for(let j=0;j<7;j++){
     const x=(j-3)*(8+11*p),y=-(13+6*(j%3))*4*p*(1-p);
     g.save();g.translate(x,y);g.rotate(p*(j-3));g.fillStyle='#443141';g.fillRect(-3,-2,6,4);line(-3,-2,3,-2,1.1);g.restore()
    }
   }else if(id===4){
    for(let j=0;j<4;j++)ring(0,-19-j*13,48+p*12,12,.18,u*6+j*1.5,u*6+j*1.5+2.7,1.6)
   }else if(id===16){
    for(let j=0;j<7;j++){const a=j*TAU/7+u*1.6,x=cos(a),y=sin(a),r=49+7*w;line(r*x,r*y-51,(r+7)*x,(r+7)*y-51,1.38,'#fff2ba')}
   }else for(let j=0;j<3;j++)ring(-6+j*4,-43+j*4,59,48,p*2.8-1.7,-1.14,.36,1.85)
  }
  g.restore()
 }
 function preview(id,action,u,phase=1){
  const v=track(id,action),atk=v>=12&&v!==16||v===10;
  return {action,u,phase,move:v===1||v===2?1:0,cast:atk&&u>=.5?clamp(1-(u-.5)*3):0,wind:atk&&u<.5?2*u:v===3?pulse(u):0,hurt:v===7?pulse(u):0,flip:id===9,showcase:true}
 }
 return {list,big,tiny,seconds,warm,get,preview,sample,effects}
})();
