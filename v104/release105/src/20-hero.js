// ================= V105：主角骨骼贴图。动作曲线仍用原来的六套，画面换成和标题同一张原画 =================
{const RIG={"thigh":[0,0,81,157,38.0,38.0,34.0,140.0],"wrench":[83,0,415,150,70.0,65.5,355.0,65.5],"head":[0,159,164,142,96.0,129.0,96.0,25.0],"fore":[166,159,63,137,28.0,14.0,36.0,106.0],"shin":[231,159,113,131,32.0,10.0,44.0,120.0],"torso":[346,159,120,129,60.0,116.0,56.0,12.0],"upper":[468,159,79,105,48.0,26.0,22.0,100.0],"skirt":[0,303,153,103,78.0,16.0,78.0,68.0]};
 const {sin,cos,abs,min,max,hypot,atan2,sqrt,PI}=Math,lim=x=>min(1,max(0,x)),ease=x=>x*x*(3-2*x),deg=PI/180,B=.396;
 const sheet=img105('hero-rig');
 // 一根骨头：把零件的“根—梢”对到目标两点
 function bone(g,n,ax,ay,bx,by,wide=1,dark=0){
  const [sx,sy,w,h,px,py,tx,ty]=RIG[n],L=hypot(tx-px,ty-py),D=hypot(bx-ax,by-ay),k=min(1.3,max(.8,D/(L*B)));
  g.save();g.translate(ax,ay);g.rotate(atan2(by-ay,bx-ax));g.scale(k*B,B*wide);g.rotate(-atan2(ty-py,tx-px));g.drawImage(sheet,sx,sy,w,h,-px,-py,w,h);
  if(dark){g.globalCompositeOperation='source-atop'}g.restore()}
 function pin(g,n,x,y,a,k){const [sx,sy,w,h,px,py]=RIG[n];g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.drawImage(sheet,sx,sy,w,h,-px,-py,w,h);g.restore()}
 // 布条：根部不动，越到梢头摆得越大，末端撕口
 function cloth(g,x,y,a,L,w,t,amp,bend,back){
  const n=7,A=[],C=[];let px=x,py=y,an=a;
  for(let i=0;i<=n;i++){const u=i/n;const ww=w*(.55+.75*sin(PI*min(1,u*.8+.12)))*(1-u*.38);A.push([px-sin(an)*ww,py+cos(an)*ww]);C.push([px+sin(an)*ww,py-cos(an)*ww]);
   an=a+bend*u+amp*u*sin(t-u*4.3)+amp*.34*u*sin(t*1.9-u*7);px+=cos(an)*L/n;py+=sin(an)*L/n}
  const e=A[n],f=C[n],q=L*.16;
  const shape=()=>{g.beginPath();g.moveTo(...C[0]);for(let i=1;i<=n;i++)g.lineTo(...C[i]);g.lineTo(f[0]+cos(an)*q,f[1]+sin(an)*q);g.lineTo((e[0]*.35+f[0]*.65),(e[1]*.35+f[1]*.65));g.lineTo((e[0]*.6+f[0]*.4)+cos(an)*q*.8,(e[1]*.6+f[1]*.4)+sin(an)*q*.8);g.lineTo(...e);for(let i=n;i>=0;i--)g.lineTo(...A[i]);g.closePath()};
  shape();g.lineWidth=5;g.strokeStyle='#100e1a';g.stroke();g.fillStyle=back?'#7c0f22':'#bb1329';g.fill();
  g.beginPath();g.moveTo(...C[0]);for(let i=1;i<=n;i++)g.lineTo(...C[i]);for(let i=n;i>=0;i--){const v=.42+.22*sin(i*1.9+t*.6);g.lineTo(C[i][0]+(A[i][0]-C[i][0])*v,C[i][1]+(A[i][1]-C[i][1])*v)}g.closePath();g.fillStyle=back?'#a5182c':'#ea2c3e';g.fill();
  g.beginPath();for(let i=1;i<n;i++){const v=.62;const X=C[i][0]+(A[i][0]-C[i][0])*v,Y=C[i][1]+(A[i][1]-C[i][1])*v;i>1?g.lineTo(X,Y):g.moveTo(X,Y)}g.lineWidth=1.6;g.strokeStyle='#6d0d20';g.stroke()}
 function hinge(ax,ay,ex,ey,L,side){const x=ex-ax,y=ey-ay,d=max(.01,hypot(x,y)),p=side*sqrt(max(0,L*L-d*d*.25));return [(ax+ex)*.5-y*p/d,(ay+ey)*.5+x*p/d]}
 HERO105={get ready(){return ok105(sheet)},paint(g,x,y,size,flip,t,phase,move,hit,slot,u,aim,dash,control){
  const sc=size/224,go=slot>=0&&slot<6;u=lim(u);const c=control(go?slot:-1,u),action=go?sin(PI*u):0,b=sin(t*3.26),walk=move*(1-.72*action),breath=b*(1-action)*1.8;
  const vx=walk*sin(phase),heel=walk*cos(phase),bob=abs(heel)*6;
  const hx=91+c[6]+dash*11,hy=132+c[7]-bob+breath+hit*6+dash*5,roll=(c[8]+move*10+dash*22-17*hit)*deg;
  const cx=hx+sin(roll)*46,cy=hy-cos(roll)*46,swing=sin(phase+.58)*walk;
  let gx=c[1]+(hx-91-c[6])+swing*15-8*hit-24*dash,gy=c[2]+breath-bob+sin(t*3.26+.2)*1.7-13*walk-7*hit,dir=(c[3]+walk*24+sin(t*2.74)*2.3+dash*25+hit*35)*deg;
  let fx=c[4]-swing*16+dash*29-16*hit,fy=c[5]+breath-bob+sin(t*3.4+.6)*2.5-12*walk-13*hit;const launch=go?sin(PI*lim((u-.26)/.49)):0;
  if(slot>=3)fy+=aim*31*launch;else{gy+=aim*21*launch;dir+=aim*.35*launch}
  gy-=max(0,gy+max(0,sin(dir))*123+abs(cos(dir))*14-215);gy=max(gy,-68+max(0,-sin(dir))*122);
  g.save();g.translate(x,y);g.scale((flip?-1:1)*sc,sc);g.translate(-84,-216);
  if(g.path80){if(slot>=3)Art74.dot80(g,fx,fy,5);else Art74.dot80(g,gx+cos(dir)*119,gy+sin(dir)*119,5)}
  g.lineJoin='round';g.lineCap='round';g.imageSmoothingEnabled=true;
  const drag=move*.9+dash*1.6,T=t*(4.2+move*4+dash*6),lag=-action*.5*(slot>=3?1:.6);
  const leg=(s,front)=>{const ax=hx+s*9,ay=hy+3,foot=s>0?134:64,ex=foot+s*c[10]*(s>0?1:.52)+walk*(92-foot)+s*42*vx-21*dash,ey=207-max(0,heel*s)*30-(s>0?3:18)*dash;const [kx,ky]=hinge(ax,ay,ex,ey-4,43,-.86);
   if(!front)g.filter='none';bone(g,'shin',kx,ky,ex,ey-4,1);bone(g,'thigh',ax,ay,kx,ky,1.12)};
  const arm=right=>{const ax=cx+(right?13:-15),ay=cy+(right?2:1),ex=right?fx:gx,ey=right?fy:gy,[qx,qy]=hinge(ax,ay,ex,ey,37,right?.8:c[9]);
   if(!right)pin(g,'wrench',gx,gy,dir,.375);
   bone(g,'upper',ax,ay,qx,qy,1.02);bone(g,'fore',qx,qy,ex,ey,1);
   if(right&&slot>=3&&action>.19){const o=ease(lim(action*2));g.save();g.translate(ex,ey);g.rotate((slot===5?1.48:slot===4?.82:.12)+aim*.39*launch);
    g.beginPath();g.moveTo(-9,5);g.lineTo(-9,-9);g.lineTo(-1,-17);g.lineTo(8,-15);g.lineTo(9,2);g.lineTo(1,10);g.closePath();g.lineWidth=4;g.strokeStyle='#100e1a';g.stroke();g.fillStyle='#eab389';g.fill();
    for(let j=0;j<4;j++){const X=-7+j*4.4,h=slot===5&&j!==1?5:(16-abs(j-1)*2)*o;for(const [w,k] of [[6.4,'#100e1a'],[3.6,'#ffd3aa']]){g.beginPath();g.moveTo(X,-7);g.lineTo(X+j-2,-9-h);g.lineWidth=w;g.strokeStyle=k;g.stroke()}}g.restore()}};
  // 由后到前：后摆围巾、后腿、后手、前腿、身体、腰布、头、前手
  const nx=cx+3+sin(roll)*14,ny=cy-14;
  cloth(g,nx-12,ny+6,PI-.10+.16*move-.28*drag+lag*.4,64+18*drag,9.5,T,.42,-.1-.15*move,1);
  cloth(g,hx-12,hy+3,PI*.68+.44*drag+lag*.5,54+8*drag,9,T*.8+2,.30,.18*move,1);
  arm(true);leg(1,false);leg(-1,true);
  bone(g,'torso',hx,hy-2,cx,cy-6,1.05);
  cloth(g,hx+5,hy+6,PI*.53+.62*drag+lag*.4,44+7*drag,6.5,T*.9+1,.24,.2*move,0);
  pin(g,'skirt',hx,hy-2,roll*.35,B*1.0);
  cloth(g,nx-14,ny+2,PI+.12+.06*move-.24*drag+lag*.5,76+20*drag,10.5,T+1.1,.44,.16-.2*move,0);
  g.save();g.translate(nx+3,ny+3);g.rotate(roll*.55+sin(t*2.32)*.038);
  cloth(g,-10,-29,PI+.10-.2*drag,30+10*drag,3.7,T*1.2+.6,.5,.35-.3*move,0);cloth(g,-9,-27,PI-.35-.12*drag,26+9*drag,3.4,T*1.2+2.2,.5,-.1,0);
  g.restore();
  pin(g,'head',nx+3,ny+3,roll*.55+sin(t*2.32)*.038,B*1.13);
  arm(false);
  if(hit>.06){g.globalAlpha*=hit*.8;g.lineWidth=4;g.strokeStyle='#ffe9c6';g.beginPath();g.moveTo(cx-22,cy+22);g.lineTo(cx+24,cy-6);g.stroke()}
  g.restore()}};
}
