// ================= V105：十六门武功和合招，各有各的材质 =================
{const F=Fx105,{PI,cos,sin,min,max,abs,hypot,atan2,floor,sqrt}=Math,TAU=PI*2,sat=F.sat,put=F.put,ease=x=>1-(1-sat(x))**3;
 const vis=(x,y,r)=>abs(x/WU-CX)<LW*.5+r/WU&&abs(y/WU-CY)<LH*.5+r/WU;
 const KIND={slash:'steel',palm:'gold',bigpalm:'ghost',bolt:'jade',qi:'ray',ring:'gold',vortex:'void',taiji:'frost',image:'azure',line:'void',beam:'ray'};
 const rk=o=>F.SKR[o.sk]||(o.col&&o.col[0]==='#'?o.col:KIND[o.kind]);
 // 只压低自己的光效，敌方弹道和预警独立绘制。
 const A0=()=>min(1,fxK()*1.6)*(danger112(battle)?(battle?.trial88?.task97==='dodge'?.32:.69):1);
 // 贴着斩击的前缘走笔。明暗三层共用实际出刀角度，低配与密集战斗不绘制。
 function edge111(g,r,s,f,shade){
  const alpha=g.globalAlpha;g.save();g.scale(r,r*s);g.rotate((f-.5)*.17);
  const arc=(d,th,lo,hi,col,a)=>{
    g.beginPath();g.arc(0,0,d,lo,hi);
    for(let j=6;j>=0;j--){const u=j/7,a=lo+(hi-lo)*u,k=d-th*sin(PI*u)*.17;g.lineTo(k*cos(a),k*sin(a))}g.closePath();
    g.fillStyle=col;g.globalAlpha=alpha*a;g.fill()
  };
  arc(.99,.31,-.76,.94,'#170f25',.59);
  arc(.998,.31,-.78,.93,shade,.88);
  arc(1,.135,-.51,.82,'#fff2cd',.92);
  g.restore()
 }
 // 金龙：龙头跟着掌力走，龙身沿走过的路弯过去
 function dragon(g,o,fire,low){const a=atan2(o.vy,o.vx),r=min(30,max(17,(o.r||17)*.92))*(o.sk==='f_jianzhang'?.78:1),v=min(1,o.t*4),L=r*(1.2+v*5.4),out=sat((o.life-o.t)/.16);const A=g.globalAlpha*out;g.save();g.translate(o.x,o.y);g.rotate(a);if(cos(a)<0)g.scale(1,-1);
  const D0=hypot(o.x-player.x,o.y-player.y+8);const N=low?9:16,wave=u=>sin(u*5.4-o.t*13)*r*.62*sin(PI*min(1,u*1.08))*(.35+.65*u);F.flare(g,-r*.3,0,r*3,fire?'#ff7a2a':'#ffb63c',.55*out);
  // 身后一道热浪
  if(!low){g.globalAlpha=A*.5;const Q=[];for(let i=0;i<=8;i++)Q.push({x:-L*(1-i/8)-r*.4,y:wave(1-i/8)});F.ribbon(g,Q,r*2.2,fire?'sun':'gold',o.t*-600)}
  g.globalAlpha=A;const t=F.tex('dragon'),w=r*1.55;for(let i=0;i<N;i++){const u0=1-i/N,u1=1-(i+1)/N,x0=-r*.42-L*u0,x1=-r*.42-L*u1,y0=wave(u0),y1=wave(u1),sx=i/N*t.w,sw=t.w/N;g.save();g.globalAlpha=A*min(1,max(.22,abs(D0+x0)/52-.12));g.translate(x0,y0);g.rotate(atan2(y1-y0,x1-x0));g.drawImage(t.c,sx,0,sw+1,t.h,-.5,-w/2,hypot(x1-x0,y1-y0)+1.6,w);g.restore()}
  const h=F.tex('dhead'),hw=r*2.75,hh=hw*h.h/h.w;g.rotate(sin(o.t*15)*.06);g.globalAlpha=A*min(1,max(.3,D0/46));if(!Moves110.draw(g,fire?'f_longxiao':'xianglong',-.02*hw,0,hw*1.14,hw*1.14))g.drawImage(h.c,-hw*.46,-hh*.56,hw,hh);if(!low){g.globalAlpha=A*.85;put(g,'star',fire?'sun':'gold',hw*.36,hh*.1,r*1.3,r*1.3,o.t*4)}g.restore()}
 // 掌印：从天而降的大手，落地震开
 function palm(g,o,k,low){const r=o.R,key=rk(o);if(o.t>=0){const u=sat(o.t/.5);Ink104.impact(g,o.x,o.y,r,u,{k:'rock',d:F.ramp(key)[0],c:F.ramp(key)[1],h:F.ramp(key)[2]},low);g.globalAlpha*=sat(1-u*1.5);if(!Moves110.draw(g,'anran',o.x,o.y+r*.05,r*1.5,r*1.5,-.12))put(g,'palm',key,o.x,o.y+r*.05,r*1.5,r*1.5,-.12);return}
  const q=sat(1+o.t/(o.delay||.35)),d=1-q*q;g.save();g.globalAlpha*=.3+.7*q;g.fillStyle='rgba(8,4,10,.4)';g.beginPath();g.ellipse(o.x,o.y+r*.2,r*(.4+.5*q),r*(.2+.25*q),0,0,TAU);g.fill();if(!Moves110.draw(g,'anran',o.x+r*.4*d,o.y-r*2.6*d,r*(1.5+d*.9),r*(1.5+d*.9),-.12-.3*d))put(g,'palm',key,o.x+r*.4*d,o.y-r*2.6*d,r*(1.5+d*.9),r*(1.5+d*.9),-.12-.3*d);g.restore()}
 // 一圈火苗
 function flames(g,x,y,R,n,h,key,t,sq=.8){for(let i=0;i<n;i++){const a=i/n*TAU+t*.6,X=x+cos(a)*R,Y=y+sin(a)*R*sq;put(g,'flame',key,X,Y,h*.72,h*(.85+.25*sin(i*3.7+t*7)),0,floor(t*14+i*3)%8,.5,.92)}}
 function smoke(g,x,y,R,u,key,n=7,seed=0){const A=g.globalAlpha;for(let i=0;i<n;i++){const a=i*2.4+seed,d=R*(.45+.55*ease(u))*(.75+.25*sin(i*5.3+seed)),s=R*(.3+.24*u);g.globalAlpha=A*sat((1-u)*1.6)*.6;put(g,'smoke',key,x+cos(a)*d,y+sin(a)*d*.75-u*R*.12,s,s,a+u,i%4)}g.globalAlpha=A}
 function ringBurst(g,o,low){const R=o.R,key=rk(o),sk=o.sk,p={k:'sun',d:F.ramp(key)[0],c:F.ramp(key)[1],h:F.ramp(key)[2]},v=o.t;if(v<0){const q=1+v/(o.delay||.3);Ink104.charge(g,o.x,o.y-8,R*.42,q,{...p,k:'r_'+key},battle.time,low);return}
  const u=sat(v/.45);F.RAMP['p_r_'+key]=F.ramp(key);const pp={...p,k:'r_'+key};
  if(sk==='f_yinyang'){g.save();g.globalAlpha*=sat((1-u)*1.8)*.6;if(!Moves110.draw(g,sk,o.x,o.y,R*2*ease(u*1.4),R*2*ease(u*1.4),u*7))put(g,'taiji',null,o.x,o.y,R*2*ease(u*1.4),R*2*ease(u*1.4),u*7);g.restore()}
  const A=g.globalAlpha,Q=R*(.18+.82*ease(u*1.25));g.globalAlpha=A*sat((1-u)*2.2);put(g,'rim',key,o.x,o.y,Q*2.1,Q*2.1,u*2);g.globalAlpha=A*sat(.75-u);put(g,'burst',key,o.x,o.y,min(R*1.5,210),min(R*1.5,210),R,floor(1+u*7));g.globalAlpha=A;if(low)return;g.globalAlpha=A*.7*(1-u);put(g,'crack','stone',o.x,o.y,R*1.7,R*1.4,R);g.globalAlpha=A;for(let j=0;j<8;j++){const a=j*2.4+R,d=Q*(.8+.18*sin(j*4)),z=(6+R*.03)*(1-u*.7);g.globalAlpha=A*(1-u*u);put(g,'rock','stone',o.x+cos(a)*d,o.y+sin(a)*d*.86-sin(u*PI)*R*.16,z*2,z*2,u*7+j,j)}g.globalAlpha=A;
  if(sk==='hama'||sk==='f_duwu')smoke(g,o.x,o.y,R*.95,u,'venom',sk==='hama'?9:12,R);
  else if(sk==='jiuyang'||sk==='f_yinyang'||sk==='xianglong'){g.save();g.globalAlpha*=sat((1-u)*2);flames(g,o.x,o.y,R*ease(u)*.86,12,R*.36*(1-u*.4),sk==='xianglong'?'gold':'sun',battle.time);g.restore()}
  else if(sk==='yunv'||sk==='zhemei'||sk==='f_yunvtaiji'){g.save();g.globalAlpha*=sat((1-u)*2);put(g,'ice',key,o.x,o.y,R*1.7*ease(u*2),R*1.5*ease(u*2),R);g.restore()}
  else if(sk==='bangfa'){g.save();g.globalAlpha*=1-u;put(g,'whirl',key,o.x,o.y,R*2.1,R*2.1,u*6);g.restore()}}
 const LOW={taiji:1,vortex:1};F.heroes=(g,b,t,low,floorOnly)=>{if(!F.ready())return;const p=player,al=A0(),many=low||b.atks.length>20;g.save();
  // 剑器舞：真剑绕身
  if(b.orbs?.length&&!floorOnly){for(const o of b.orbs){const X=p.x+cos(o.a)*72*S.area,Y=p.y-6+sin(o.a)*72*S.area*.85;g.globalAlpha=al*.55;g.save();g.translate(p.x,p.y-6);g.scale(1,.85);g.rotate(o.a);g.scale(1,.5);put(g,'slash','frost',0,0,74*S.area*1.05,74*S.area*2.1,0,0,0,.5);g.restore();g.globalAlpha=al;put(g,'sword','frost',X,Y,62,17,o.a+PI/2+.18)}}
  let budget=many?14:34;
  for(const o of b.atks){if(!(o.t>=0||o.t<0)||!!LOW[o.kind]!==!!floorOnly)continue;const x=o.x,y=o.y,v=o.t,k=sat(v/(o.life||.46)),R=o.R||28,key=rk(o);if(o.kind!=='beam'&&o.kind!=='line'&&o.kind!=='slash'&&x!=null&&y!=null&&!vis(x,y,R+150))continue;if(--budget<0)break;
   g.save();g.globalAlpha=al;const A=g.globalAlpha;
   switch(o.kind){
    case 'slash':{if(v<o.life*.36)break;const f=sat((v/o.life-.36)/.64),full=o.arc>4.5,e=ease(f*1.5);g.translate(p.x,p.y-6);
     if(o.sk==='jiuyin'){g.globalAlpha=A*sat((1-f)*1.7);put(g,'claw',key,cos(o.ang)*R*.62,sin(o.ang)*R*.62,R*1.25,R*1.25*(.55+.5*e),o.ang+.62);break}
     if(full){const sp=o.ang+e*5.2;g.globalAlpha=A*sat((1-f)*1.9);put(g,'whirl',key,0,0,R*2.12,R*2.12,sp);if(!many){g.globalAlpha*=.6;put(g,'whirl',key,0,0,R*1.62,R*1.62,sp-.9)}g.globalAlpha=A*sat((1-f)*2.4);
      if(o.sk==='bangfa')put(g,'needle','bamboo',0,0,R*2,R*.13,sp+PI*.95);else if(o.sk==='f_xuantie'||o.sk==='dugu')put(g,'sword',o.sk==='dugu'?'steel':'stone',cos(sp+PI*.95)*R*.5,sin(sp+PI*.95)*R*.5,R*1.1,R*.27,sp+PI*.95);break}
     const s=sat(sin(min(o.arc,2.84)/2)/.988),turn=o.ang+(e-1)*o.arc*.34;g.rotate(turn);g.globalAlpha=A*sat((1-f)*2.6);g.save();g.scale(.82+.18*e,s);put(g,'slash',key,0,0,R*1.06,R*2.12,0,0,0,.5);if(!many&&f>.06&&s>.15)edge111(g,R,1,f,F.ramp(key)[2]);if(!many&&f>.12){g.globalAlpha*=.5;g.rotate(-.24);put(g,'slash',key,0,0,R*.86,R*1.72,0,0,0,.5)}g.restore();
     if(!many){g.globalAlpha=A*sat((1-f)*2.2);put(g,'star',key,cos(o.arc*.42)*R*.95,sin(o.arc*.42)*R*.95,R*.42*(1-f),R*.42*(1-f),f*3);if(o.wr){for(let j=0;j<5;j++){const a=(j-2)*.3+.2,d=R*(.8+f*.5);put(g,'rock','iron',cos(a)*d,sin(a)*d,6*(1-f)+2,6*(1-f)+2,f*9+j,j)}}}break}
    case 'palm':if(o.sk==='qiankun'||o.sk==='anran'){const a=atan2(o.vy,o.vx),r=max(26,o.r*1.5);F.ribbon(g,[{x:x-o.vx*.16,y:y-o.vy*.16},{x,y}],r*1.1,key,v*-600);if(!Moves110.draw(g,o.sk,x,y,r*2,r*2,o.sk==='qiankun'?a+.56:a+1.32))put(g,'palm',key,x,y,r*2,r*2,a+PI/2)}else dragon(g,o,o.sk==='f_longxiao',many);break;
    case 'bigpalm':palm(g,o,k,many);break;
    case 'bolt':case 'qi':{const q=o.kind==='qi',a=atan2(o.vy,o.vx),r=max(5,o.r||7);g.globalAlpha=A*min(1,3.4*(1-k));const sk=o.sk;
     if(!many)F.flare(g,x,y,r*4,F.ramp(key)[1],.5);
     if(sk==='yunv'||sk==='f_yunvtaiji'){put(g,'needle','frost',x-cos(a)*r*3,y-sin(a)*r*3,r*9,r*1.5,a);put(g,'sword','frost',x,y,r*7.4,r*1.9,a)}
     else if(sk==='tanzhi'||sk==='f_jiuyin'){put(g,'needle',key,x-cos(a)*r*2.4,y-sin(a)*r*2.4,r*8.6,r*2.2,a);if(!Moves110.draw(g,sk,x,y,r*4.1,r*4.1,a+(sk==='tanzhi'?1.18:.7)))put(g,'orb',key,x,y,r*2.5,r*2.5)}
     else if(sk==='f_dufu'||sk==='zhemei'){put(g,'smoke','venom',x-cos(a)*r*1.8,y-sin(a)*r*1.8,r*4.2,r*4.2,v*3,floor(v*12)%4);if(!Moves110.draw(g,sk,x,y,r*4.2,r*4.2,a+1.2+sin(v*8)*.22))put(g,'ice','mint',x,y,r*3.4,r*3.4,v*7)}
     else{put(g,'needle',key,x-cos(a)*r*1.6,y-sin(a)*r*1.6,r*(q?11:9),r*(q?3:2.4),a);if(q&&!many){g.globalAlpha*=.75;put(g,'slash',key,x-cos(a)*r*1.4,y-sin(a)*r*1.4,r*2.4,r*5,a,0,0,.5)}}break}
    case 'ring':ringBurst(g,o,many);break;
    case 'vortex':{const r=R*ease(.35+v*2.4),f=min(1,(1-k)*5,v*8);g.globalAlpha=A*f*.72;put(g,'swirl',key,x,y,r*2.05,r*2.05*.86,-t*3.1);if(!many){g.globalAlpha=A*f*.45;put(g,'charge',key,x,y,r*2.5,r*2.2,-t*5)}F.flare(g,x,y,r*.8,F.ramp(key)[1],.5*f);if(o.sk==='zhemei'&&!many){g.globalAlpha=A*f;for(let j=0;j<4;j++){const a=t*4+j*PI/2;if(!Moves110.draw(g,'zhemei',x+cos(a)*r*.62,y+sin(a)*r*.52,r*.38,r*.38,a))put(g,'ice','mint',x+cos(a)*r*.62,y+sin(a)*r*.52,r*.36,r*.36,a*2)}}break}
    case 'taiji':{const r=R*ease(.25+v*3.4),f=min(1,(1-k)*3.4,v*12);g.globalAlpha=A*f*.8;if(!Moves110.draw(g,o.sk==='f_yunvtaiji'?o.sk:'taiji',x,y,r*2,r*2,t*2.2))put(g,'taiji',null,x,y,r*2,r*2,t*2.2);g.globalAlpha=A*f;put(g,'whirl','frost',x,y,r*2.24,r*2.24,t*7);break}
    case 'image':{if(o.boom){const u=sat((v-.45)/.15);Ink104.impact(g,x,y,R,u,{k:'tide',d:'#0a1f4c',c:'#3f8df0',h:'#a9dcff'},many);g.globalAlpha=A*(1-u);put(g,'slash',key,x-R*.5,y,R*1.1,R*2.2,-.6,0,0,.5);put(g,'slash',key,x+R*.5,y,R*1.1,R*2.2,PI-.6,0,0,.5)}else{g.globalAlpha=A*.65*sat(v*5);put(g,'charge',key,x,y-10,58,58,t*5);F.flare(g,x,y-12,40,'#6fb8ff',.55)}break}
    case 'line':if(o.e){const a={x:p.x,y:p.y-14},z=o.e,Q=[],d=atan2(z.y-a.y,z.x-a.x),L=hypot(z.x-a.x,z.y-a.y);for(let i=0;i<=8;i++){const u=i/8,w=sin(u*PI)*sin(u*7+t*16)*min(16,L*.09);Q.push({x:z.x+(a.x-z.x)*u-sin(d)*w,y:z.y+(a.y-z.y)*u+cos(d)*w})}g.globalAlpha=A*(1-k*k);F.ribbon(g,Q,max(8,(o.w||3)*3.4),key,t*-700);if(!many)for(let j=0;j<2;j++){const u=(t*2.6+j*.5)%1,i=min(7,floor(u*8)),f=u*8-i;put(g,'orb',key,Q[i].x+(Q[i+1].x-Q[i].x)*f,Q[i].y+(Q[i+1].y-Q[i].y)*f,9,9)}}break;
    case 'beam':{const a={x:o.x0,y:o.y0},z={x:o.x2,y:o.y2},w=(o.w||9),q=min(1,(1-k)*2.6);if(!many){g.globalAlpha=A*q*.45;F.ribbon(g,[a,z],w*4.2*(1-.6*k),key,v*-1300)}g.globalAlpha=min(1,A*1.15)*q;F.ribbon(g,[a,z],w*2.7*(1-.75*k*k),key,v*-1300);if(!many){g.globalCompositeOperation='lighter';g.globalAlpha=A*q*.4;F.ribbon(g,[a,z],w*1.5*(1-.75*k*k),key,v*-1300);g.globalCompositeOperation='source-over';g.globalAlpha=A*q}F.flare(g,a.x,a.y,w*4,F.ramp(key)[1],.8);if(!many)put(g,'star',key,a.x,a.y,w*4,w*4,v*9);put(g,'burst',key,z.x,z.y,w*6,w*6,0,floor(1+k*6));break}
   }g.restore()}
  g.restore()};
 // 脚下那层：血气的热浪、升级金光、蓄势
 F.under=(g,b,t)=>{if(!F.ready()||b.dead)return;F.heroes(g,b,t,Perf85.busy,true);const p=player,al=A0();const jl=L('jiuyang');if(jl){const R=(55+jl*9)*S.area,h=b.v57?sat((b.v57.heat||0)/7):0;g.save();g.translate(p.x,p.y+16);g.scale(1,.62);g.globalAlpha=al*(.16+.2*h);F.area(g,'crust','sun',z=>{g.arc(0,0,R*z,0,TAU)});g.globalAlpha=al*(.5+.35*h);put(g,'rim','sun',0,0,R*2.1,R*2.1,t*.5);g.restore();g.save();g.globalAlpha=al*(.7+.3*h);flames(g,p.x,p.y+16,R*.97,Perf85.busy?6:11,26+12*h,'sun',t*.7,.62);g.restore()}
  if(b.lvT!=null&&t-b.lvT<.9){const u=(t-b.lvT)/.9;g.save();g.globalAlpha=1-u;g.translate(p.x,p.y+18);g.scale(1,.5);put(g,'nova','gold',0,0,250,250,0,floor(u*8));g.restore()}};
}
// ---------- 旧的几十种场上效果：圈、面、线统一换成有材质的画法 ----------
const Skin105=(()=>{const F=Fx105,{PI,hypot,abs,max,min,atan2}=Math,TAU=PI*2,col=new Map();let on=0;
 const parse=c=>{if(typeof c!=='string')return null;let v=col.get(c);if(v!==undefined)return v;if(col.size>400)col.clear();let m;if((m=/^#([\da-f]{6})/i.exec(c)))v={k:'#'+m[1].toLowerCase(),a:1};else if((m=/^#([\da-f])([\da-f])([\da-f])$/i.exec(c)))v={k:'#'+m[1]+m[1]+m[2]+m[2]+m[3]+m[3],a:1};else if((m=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/.exec(c)))v={k:'#'+[1,2,3].map(i=>(min(255,+m[i])>>4<<4|min(255,+m[i])>>4).toString(16).padStart(2,'0')).join(''),a:m[4]==null?1:+m[4]};else v=null;col.set(c,v);return v};
 const red=k=>{const n=parseInt(k.slice(1),16);return (n>>16)>190&&(n>>8&255)<130&&(n&255)<130};
 function wrap(g){if(g.skin105)return;g.skin105=true;const N=CTX105,un=g.scale105u||1;let P=[],cur=null;
  const own=(k,f)=>{g[k]=f};
  let pts=[],bad=false;own('beginPath',function(){P=[];cur=null;pts=[];bad=false;N.beginPath.call(g)});own('closePath',function(){bad=true;N.closePath.call(g)});own('quadraticCurveTo',function(a,b,x,y){P.push(0);const p=pts.at(-1);if(p)for(let i=1;i<=8;i++){const u=i/8,v=1-u;pts.push({x:v*v*p.x+2*v*u*a+u*u*x,y:v*v*p.y+2*v*u*b+u*u*y})}else bad=true;N.quadraticCurveTo.apply(g,arguments)});own('bezierCurveTo',function(a,b,c,d,x,y){P.push(0);bad=true;N.bezierCurveTo.apply(g,arguments)});own('rect',function(){P.push(0);bad=true;N.rect.apply(g,arguments)});
  own('moveTo',function(x,y){cur=[x,y];if(P.length){P.push(0);bad=true}pts=[{x,y}];N.moveTo.call(g,x,y)});
  own('lineTo',function(x,y){if(cur&&!P.length)P.push({l:[cur[0],cur[1],x,y]});else P.push(0);pts.push({x,y});N.lineTo.call(g,x,y)});
  own('ellipse',function(x,y,a,b,r,s,e){P.push(abs(e-s)>=6.2?{x,y,a,b,r}:0);N.ellipse.apply(g,arguments)});
  own('arc',function(x,y,r,s,e){const full=abs(e-s)>=6.2;if(!full&&!P.length&&!pts.length&&r>16){const n=max(4,Math.ceil(abs(e-s)*4));for(let i=0;i<=n;i++){const a=s+(e-s)*i/n;pts.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r})}}else if(pts.length)bad=true;P.push(full?{x,y,a:r,b:r,r:0}:0);N.arc.apply(g,arguments)});
  own('setLineDash',function(v){if(!on||!F.ready())N.setLineDash.call(g,v)});
  own('stroke',function(){if(on&&F.ready()&&!bad&&pts.length>2&&pts.length<60&&!(P.length===1&&P[0])){let L=0,lo=1e9,hi=-1e9,l2=1e9,h2=-1e9;for(let i=1;i<pts.length;i++)L+=hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);const c=parse(g.strokeStyle),wd=Skin105.world?1:.5;if(c&&L>54*wd&&g.lineWidth>=1.4*wd){const n=parseInt(c.k.slice(1),16);if((n>>16)+(n>>8&255)+(n&255)>150){const A=g.globalAlpha;g.globalAlpha=min(1,A*c.a*1.1);F.ribbon(g,pts,max(6*wd,g.lineWidth*2.8),c.k,(battle?.time||0)*-420);g.globalAlpha=A;return}}}if(!on||!F.ready()||P.length!==1||!P[0])return N.stroke.apply(g,arguments);const q=P[0],c=parse(g.strokeStyle);if(!c)return N.stroke.call(g);const A=g.globalAlpha,u=Skin105.world?1:.5;
   if(q.l){const [x,y,X,Y]=q.l;g.globalAlpha=min(1,A*c.a*1.15);F.ribbon(g,[{x,y},{x:X,y:Y}],max(7*u,g.lineWidth*3.2),c.k,(battle?.time||0)*-420);g.globalAlpha=A;return}
   if(!(q.a>1))return;const o=g.lineWidth*.5+1.5*u;g.globalAlpha=min(1,A*c.a*1.25);const R=q.a+o,Q=q.b+o;g.save();N.translate.call(g,q.x,q.y);if(q.r)N.rotate.call(g,q.r);N.scale.call(g,R/.955,Q/.955);N.rotate.call(g,(battle?.time||0)*.4);F.put(g,'rim',c.k,0,0,2.001,2.001);g.restore();g.globalAlpha=A});
  own('fill',function(){if(!on||!F.ready()||P.length!==1||!P[0]||P[0].l)return N.fill.apply(g,arguments);const q=P[0],c=parse(g.fillStyle);if(!c||q.a<5)return N.fill.apply(g,arguments);const n=parseInt(c.k.slice(1),16);if((n>>16)+(n>>8&255)+(n&255)<90)return N.fill.apply(g,arguments);const A=g.globalAlpha;g.save();N.translate.call(g,q.x,q.y);if(q.r)N.rotate.call(g,q.r);
   if(q.a<26&&abs(q.a-q.b)<q.a*.5){N.scale.call(g,q.a,q.b);g.globalAlpha=min(1,A*c.a);F.put(g,'orb',c.k,0,0,2.2,2.2)}else{N.scale.call(g,q.a/.95,q.b/.95);N.rotate.call(g,(battle?.time||0)*.35);g.globalAlpha=min(1,A*c.a*1.35);F.put(g,'pool',c.k,0,0,2.001,2.001)}g.restore();g.globalAlpha=A});
  own('strokeRect',function(x,y,w,h){if(!on||!F.ready()||w<260||h<160)return N.strokeRect.apply(g,arguments);const c=parse(g.strokeStyle);if(!c)return N.strokeRect.apply(g,arguments);const A=g.globalAlpha;g.globalAlpha=A*c.a;const q=[{x,y},{x:x+w,y},{x:x+w,y:y+h},{x,y:y+h},{x,y}],z=max(8,g.lineWidth*3);for(let i=0;i<4;i++)F.ribbon(g,[q[i],q[i+1]],z,c.k,(battle?.time||0)*-90);for(let i=0;i<4;i++)F.put(g,'orb',c.k,q[i].x,q[i].y,z*1.7,z*1.7);g.globalAlpha=A});
  own('fillRect',function(x,y,w,h){const c=on&&F.ready()&&w>120&&w<1600&&h>14&&h<400?parse(g.fillStyle):null;if(!c||!red(c.k))return N.fillRect.call(g,x,y,w,h);const A=g.globalAlpha;g.globalAlpha=A*.9;F.area(g,'warn',null,z=>N.rect.call(g,x*z,y*z,w*z,h*z));g.globalAlpha=min(1,A*c.a*2.2);F.area(g,'hot',null,z=>N.rect.call(g,x*z,y*z,w*z,h*z));g.globalAlpha=A})}
 return {world:false,run(world,f){if(!EC)return f();wrap(EC);wrap(LC);if(PC)wrap(PC);const o=on,w=Skin105.world;on=1;Skin105.world=world;try{return f()}finally{on=o;Skin105.world=w}}}
})();
// 旧的像素小特效：换成同一套贴图
drawSprFx=function(){const b=battle;if(!b.sprfx)return;const F=Fx105,go=F.ready();b.sprfx=b.sprfx.filter(f=>{const k=(b.time-f.t0)*f.rate;if(k>=f.s.n)return false;if(!go)return true;const u=k/f.s.n,q=w2l(f.x,f.y),z=f.sc,g=f.k==='dust'||f.k==='smoke'?LC:PC||EC,n=f.k,a=g.globalAlpha;g.globalAlpha=Math.min(1,(1-u)*1.6);const r=n=>n*z;
  switch(n){case 'boom':F.put(g,'burst','sun',q.x,q.y,r(44),r(44),f.t0,u*8);break;
   case 'claw':F.put(g,'claw','violet',q.x,q.y,r(42),r(42)*(.6+.4*Math.min(1,u*3)),f.flip?1.5:0);break;
   case 'ring':F.put(g,'nova','gold',q.x,q.y,r(40),r(26),0,u*8);break;
   case 'thunder':F.put(g,'bolt','azure',q.x,q.y-r(48),r(110),r(26),Math.PI/2,Math.floor(u*9)%4);F.put(g,'burst','azure',q.x,q.y,r(34),r(26),0,u*8);break;
   case 'spark':F.put(g,'star','gold',q.x,q.y,r(34)*(1-u*.4),r(34)*(1-u*.4),f.t0*5);F.put(g,'burst','gold',q.x,q.y,r(24),r(24),f.t0*3,u*8);break;
   case 'cut':F.put(g,'needle','steel',q.x,q.y,r(40)*(.6+.6*u),r(6)*(1-u*.6),f.t0*9%6.28);break;
   case 'dust':case 'smoke':g.globalAlpha=(1-u)*.5;F.put(g,'smoke','dust',q.x,q.y-u*4,r(13)*(1+u),r(10)*(1+u),0,Math.floor(f.t0*10)%4);break;
   default:drawSpr(g,f.s,Math.floor(k),q.x,q.y,f.flip,f.sc)}g.globalAlpha=a;return true})};
// 主角脚下：柔光一圈，人堆里一眼看得见；升级一道光
drawHeroAura=function(){const b=battle,p=player,q=p._q;if(!q)return;const t=b.time;glow(q.x,q.y,20,'#ffd9a0',.22);if(Fx105.ready()){EC.save();EC.translate(q.x,q.y);EC.scale(1,.36);EC.globalAlpha=.5+.1*Math.sin(t*3);Fx105.put(EC,'rim','gold',0,0,35,35,t*.6);EC.restore();EC.globalAlpha=1}
 if(b._lv==null)b._lv=run.level;if(run.level>b._lv){b._lv=run.level;b.lvT=b.time}if(b.lvT!=null&&b.time-b.lvT<1){const k=b.time-b.lvT;glow(q.x,q.y-26,60*(1-k)+20,'#ffd23c',(1-k)*.8);if(Fx105.ready()){EC.globalAlpha=(1-k)*.8;Fx105.put(EC,'beam','gold',q.x,q.y/2,q.y,26*(1-k*.6),Math.PI/2);EC.globalAlpha=1}}};
{const wrapFn=(f,w)=>function(){const a=arguments;return Skin105.run(w,()=>f.apply(this,a))};
 drawChampFx=wrapFn(drawChampFx,true);drawEliteAura=wrapFn(drawEliteAura,false);drawChampAura=wrapFn(drawChampAura,false);drawPools13=wrapFn(drawPools13,true);drawGoo=wrapFn(drawGoo,false);drawChestBeam=wrapFn(drawChestBeam,false);drawCiv=wrapFn(drawCiv,false);drawMorphGlow=wrapFn(drawMorphGlow,false);drawShield=wrapFn(drawShield,true)}
drawAtk=function(a){if(a.kind&&/^(slash|palm|bigpalm|bolt|qi|ring|vortex|taiji|image|line|beam)$/.test(a.kind))return;a.d&&a.d()};
drawOrbs=function(){};
