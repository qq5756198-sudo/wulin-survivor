// 图鉴和实战共用。时间来自角色自己的动作时钟，不改技能、预警和伤害。
const Motion111=(()=>{
 const {sin,cos,PI,min,max}=Math;
 const clamp=v=>max(0,min(1,v));
 const curve=v=>(v=clamp(v),v*v*(3-2*v));
 const bell=(x,l,m,h)=>x<m?curve((x-l)/(m-l)):1-curve((x-m)/(h-m));
 // 早期武者：握武器的一臂与平衡臂分工，躯干转动先于肘，头部稳住视线。
 function early(a,t,phase,move,wind,cast,hit,m){
   if(a.id<50||a.id>137)return null;
   const act=!!m&&(m.slot===1||m.slot===2||m.slot===5),peak=m?.peak||.5;
   const u=act?(m.u<peak?.5*m.u/peak:.5+.5*(m.u-peak)/(1-peak)):0;
   const hold=act?max(wind*.85,bell(u,0,.31,.5)):wind;
   const snap=act?bell(u,.38,.5,.7):cast;
   const follow=act?bell(u,.52,.705,.96):0;
   const floating=a.lift||a.kind==='hover'||a.kind==='spin';
   const heaviness=a.kind==='root'||a.id>=126?.75:a.id>=108?1.1:.96;
   const cycle=t*(1.57+.07*(a.id%8))+.73*a.id;
   const turn=sin(phase-.38)*move,rest=(1-.83*max(hold,snap,follow,hit))*(1-.6*move);
   const breath=rest*(.82*sin(cycle)+.18*sin(2*cycle-.9)),settle=rest*sin(cycle-.79);
   return {hold,snap,follow,settle,turn,breath,
    x:(.68*settle+1.04*turn-1.3*hold+1.82*snap+.34*follow-.86*hit)*heaviness,
    y:(floating?1.42:.58)*breath-.97*hold+.48*snap-.44*follow,
    r:heaviness*(.014*settle+.018*turn-.025*hold+.042*snap+.012*follow-.029*hit)}
 }
 // 入势帧、回收帧。命中帧始终服从真实技能。长预警期间稳住姿势。
 const sequences={
  4:{8:[5,6,3,2]},8:{10:[4,9,9,4],8:[4,6,7,4],12:[4,9,10,4]},
  16:{3:[4,5,10,2],8:[6,7,14,2],9:[2,6,10,2],11:[2,2,2,1]},
  17:{13:[4,9,3,1],8:[4,6,4,1],10:[1,1,2,1]}
 };
 function exposure(id,q,u,duration,reduced){
   const steps=sequences[id]?.[q.peak],boss=!!steps;
   if(u<.5){
    if(!boss||reduced||duration<.42)return u>=.325?q.pre||0:0;
    return u<.115?0:u<.255?steps[0]:q.pre||steps[1];
   }
   const v=(u-.5)*2;
   if(!boss||reduced)return v<(q.follow?.46:.62)?q.peak:v<.78?q.follow||0:0;
   // 不在同一姿势停上半秒。重击落地时保留一小段停顿。
   return v<(id===8?.34:.28)?q.peak:v<.54?steps[2]:v<.78?steps[3]:0
 }
 const roles=['spear','chain','spell','book','coil','spear','spell','chop','stone','gun','scale','chain','wing','needle','gun','spear','sun','claw'];
 function late(id,t,gait,move,wind,cast,hit,u,onStrike,enabled){
  if(!enabled||id>=18&&id<=35)return null;
  const style=roles[id]||(['chain','gun','spear','claw','claw','spear','chop','claw','spear'][id-36]);
  const thrust=style==='spear'||style==='claw',heavy=style==='stone'||style==='chop'||style==='chain';
  const air=style==='wing'||style==='sun'||style==='spell'||style==='needle'||style==='coil';
  const beat=t*(id===16?1.24:heavy?1.6:air?1.82:2.06)+id*.94;
  const rest=(1-max(wind,cast,hit))*(1-.55*move)*(id===16?.47:1);
  const inhale=sin(beat)*rest,lag=sin(beat-.78)*rest,plant=sin(gait-.35)*move;
  const press=onStrike?max(wind*.84,bell(u,.02,.28,.5)):wind;
  const snap=onStrike?bell(u,.435,.515,.69):cast*.5;
  const after=onStrike?bell(u,.55,.73,.98):0;
  const side=id===9?-1:1,travel=thrust?3.5:heavy?1.9:air?1.15:2;
  const push=style==='gun'?-2.9:travel;
  return {style,press,snap,after,lag,plant,inhale,
   x:side*(.7*lag+(air?1.25:.74)*plant-travel*.66*press+push*snap+push*.29*after-.85*hit),
   y:air?-1.74*inhale-2.3*press+1.9*snap:((heavy?2.2:1.1)*press-.58*inhale+.52*plant+(heavy?1.14:-.54)*snap),
   r:side*(.013*lag+.017*plant+(heavy?-.059:-.035)*press+(style==='gun'?-.055:thrust?.064:.043)*snap+.024*after-.039*hit)}
 }
 // 白昼议长。在身后绘制日蚀，危险区、弹道和碰撞盒仍由原战斗层负责。
 function eclipse(g,t,phase,wind,cast,reduced,gallery,cel){
  const late=phase===3,mid=phase===2;
  const gold=late?'#ff7943':mid?'#ffb13c':'#ffce67',light=late?'#ffd886':'#fff1b4';
  const shade=late?'#280d1b':'#0c0815';
  const press=reduced?0:wind,release=reduced?0:cast;
  const still=1-max(press,release),slow=reduced?0:sin(t*.93)*still;
  const r=40+(phase-1)*1.55-press*4+release*2.8+slow*.5;
  const arc=(d,a,b,c,w)=>{
   g.beginPath();g.arc(0,0,d,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
  };
  g.save();
  g.translate(0,-50);g.lineCap='butt';g.lineJoin='miter';
  const base=g.globalAlpha;
  g.globalAlpha=base*(gallery?.93:reduced?.13:.23+press*.18);
  g.fillStyle='#090713';g.beginPath();g.arc(0,0,r,0,2*PI);g.fill();
  g.globalAlpha=base*(gallery?.96:reduced?.49:.68+.2*max(press,release));
  arc(r,0,2*PI,shade,3.4);
  arc(r,.055*PI,1.945*PI,gold,late?2.15:1.48);
  arc(r-1.3,.73*PI,1.46*PI,light,.76);
  arc(r-1.3,1.54*PI,1.91*PI,light,.76);
  if(phase>1){
   const gap=.04+.07*press;
   for(let j=0;j<7;j++){
    const a=1.5*PI+(j-3)*.49+.016*slow;
    arc(r+3.6,a-.235+gap,a+.235-gap,gold,.89);
    if(late)arc(r+5.3,a-.22+gap,a+.04,light,.45)
   }
  }
  // 本体自带七刃。切到单独的招式帧时由画笔接续，避免出现两排刀尖。
  if(cel&&!reduced){
   for(let j=-3;j<=3;j++){
    const d=1-Math.abs(j)/3;
    const reach=51+4*d+phase*.7+release*4-press*5+slow*.5;
    const w=2.36+.95*d+.32*phase,y=r-6;
    g.save();g.rotate(j*(.52-.198*press+.062*release)+.018*slow);
    g.beginPath();g.moveTo(-w*.46,-y);g.lineTo(-w,-r-1);g.lineTo(0,-reach);
    g.lineTo(w,-r-1);g.lineTo(w*.46,-y);g.closePath();
    g.fillStyle=shade;g.fill();g.strokeStyle=gold;g.lineWidth=1;g.stroke();
    g.beginPath();g.moveTo(-w*.66,-r-1);g.lineTo(0,-reach+2);
    g.lineTo(.1,-y);g.fillStyle=light;g.fill();
    g.restore()
   }
  }
  g.restore()
 }
 return {early,late,exposure,eclipse}
})();
