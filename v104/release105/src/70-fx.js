// ================= V105：特效贴图与上色 =================
const FXM105={"whirl":[0,0,448,448,1],"slash":[450,0,224,448,1],"nova":[676,0,208,208,8],"burst":[0,450,160,160,8],"bolt":[1510,0,512,80,-4],"swirl":[642,450,320,320,1],"crack":[964,450,320,320,1],"crust":[1286,450,320,320,1],"rim":[1608,450,320,320,1],"taiji":[0,772,320,320,1],"warn":[322,772,320,320,1],"hot":[644,772,320,320,1],"safe":[966,772,320,320,1],"pool":[1288,772,288,288,1],"palm":[1578,772,256,256,1],"claw":[0,1094,256,256,1],"ice":[258,1094,256,256,1],"charge":[516,1094,240,240,1],"dhead":[758,1094,250,236,1],"dragon":[1010,1094,768,164,1],"smoke":[0,1352,120,120,4],"flame":[482,1352,80,100,8],"beam":[1124,1352,512,96,1],"orb":[1930,450,96,96,1],"star":[1836,772,96,96,1],"halo":[1934,772,96,96,1],"sword":[1780,1094,256,64,1],"rock":[0,1474,56,56,8],"needle":[1638,1352,256,52,1]};
// 首领各自的地纹（开源图案库 GeoPattern，MIT；做法在 bake/zones/）
const FXZ105={"wave":[0,0,130,741,1],"hive":[132,0,264,305,1],"circuit":[398,0,288,288,1],"shard":[688,0,150,257,1],"ring":[840,0,256,256,1],"seal":[132,307,210,243,1],"scale":[344,307,240,240,1],"chain":[586,307,240,240,1],"arrow":[828,307,260,171,1],"diamond":[132,552,282,165,1]};
const Fx105=(()=>{
 const im=img105('fx'),im2=img105('fx2'),{PI,cos,sin,min,max,abs,hypot,atan2,floor,sqrt}=Math,TAU=PI*2,sat=x=>x<0?0:x>1?1:x;
 const hx=c=>{const n=parseInt(c.slice(1,7),16);return[n>>16,n>>8&255,n&255]},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),str=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 // 每门武功一套颜色：暗、主、亮、芯
 const RAMP={iron:['#2b0f0b','#c4501b','#ffb35c','#fff3d2'],gold:['#3a1203','#df7a10','#ffc845','#fff8d8'],steel:['#101c38','#5f92d8','#cfe5ff','#ffffff'],jade:['#06302f','#1fb89a','#9ff5df','#ffffff'],venom:['#12290a','#4f9a22','#b4ee55','#f7ffd6'],frost:['#122850','#64b4ee','#d6f3ff','#ffffff'],
  teal:['#08263a','#2f9fc4','#aef0ff','#ffffff'],sun:['#430d04','#f0641a','#ffc23e','#fffbe0'],azure:['#0a1f4c','#3f8df0','#a9dcff','#ffffff'],ray:['#4a2604','#eaa02a','#ffe68c','#fffef0'],mint:['#0b3038','#4ec7b8','#c9fff0','#ffffff'],bamboo:['#1d2a0c','#7da83a','#dcec8a','#fdffe6'],
  violet:['#22093f','#8a3fd6','#d9a6ff','#fdf2ff'],void:['#140a30','#5b45c8','#b2a2ff','#f4f0ff'],ghost:['#3a0f1e','#d85a4a','#ffb99a','#fff2e6'],danger:['#3d0506','#e0321f','#ff9a55','#fff0c4'],stone:['#1b1720','#6d6271','#b8aaa6','#efe6da'],dust:['#4a4048','#8a7d80','#b9aca6','#ded4c8']};
 const SKR={wrench:'iron',xianglong:'gold',dugu:'steel',tanzhi:'jade',hama:'venom',yunv:'frost',qiankun:'teal',jiuyang:'sun',lingbo:'azure',yiyang:'ray',liumai:'ray',taiji:'frost',zhemei:'mint',bangfa:'bamboo',jiuyin:'violet',xixing:'void',anran:'ghost',f_longxiao:'sun',f_jianying:'azure',f_shengsi:'teal',f_liumai:'ray',f_yunvtaiji:'frost',f_duwu:'venom',f_bangzhang:'ghost',f_jiuyin:'violet',f_yinyang:'sun',f_jianzhang:'gold',f_dufu:'venom',f_xuantie:'iron'};
 function ramp(k){let r=RAMP[k];if(r)return r;if(k&&k[0]==='#'){const c=hx(k),l=max(...c);const b=l<120?mix(c,[255,255,255],.12):c;r=[str(mix(b,[10,6,18],.78)),str(b),str(mix(b,[255,255,255],.55)),'#ffffff']}else r=RAMP.gold;return RAMP[k]=r}
 const pr=p=>{const k='p_'+p.k;if(!RAMP[k])RAMP[k]=[str(mix(hx(p.d),[8,4,12],.62)),p.c,p.h,'#fff9e4'];return k};
 const cache=new Map();let bytes=0;const CAP=26e6;
 function ready(){return ok105(im)}
 function tex(n,k){const id=n+'|'+(k||'');let t=cache.get(id);if(t){cache.delete(id);cache.set(id,t);return t}
  const z2=FXZ105[n],m=z2||FXM105[n],[x,y,w,h,f]=m,cols=f<0?1:(n==='burst'||n==='nova')?4:f,rows=f<0?-f:(n==='burst'||n==='nova')?2:1,W=w*cols,H=h*rows,c=layerCanvas(W,H),g=c.getContext('2d',k?{willReadFrequently:true}:undefined);g.drawImage(z2?im2:im,x,y,W,H,0,0,W,H);
  if(k){try{const R=ramp(k).map(hx),L=new Uint8Array(768),st=[0,.4,.75,1],ink=!z2&&/^(slash|needle|sword|claw|ribbon|whirl|bolt|star|swirl|burst|flame|beam|nova|rock|orb|ice)$/.test(n)&&k!=='danger';
    for(let i=0;i<256;i++){const v=ink?(i<44?.06:i<98?.29:i<163?.48:i<220?.76:.99):i/255;let j=0;while(j<2&&v>st[j+1])j++;const q=mix(R[j],R[j+1],sat((v-st[j])/(st[j+1]-st[j])));L[i*3]=q[0];L[i*3+1]=q[1];L[i*3+2]=q[2]}
    const d=g.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4)if(a[i+3]){const v=a[i]*3;a[i]=L[v];a[i+1]=L[v+1];a[i+2]=L[v+2]}
    // 上完色搬到显存画布，反复贴图更快
    const o=layerCanvas(W,H);const og=o.getContext('2d');g.putImageData(d,0,0);og.drawImage(c,0,0);c.width=c.height=0;t={c:o,w,h,n:abs(f),cols}}catch(_){g.globalCompositeOperation='source-atop';g.fillStyle=ramp(k)[1];g.globalAlpha=.7;g.fillRect(0,0,W,H);t={c,w,h,n:abs(f),cols}}}else t={c,w,h,n:abs(f),cols};
  t.b=W*H*4;bytes+=t.b;cache.set(id,t);if(bytes>CAP)for(const [q,v] of cache){if(bytes<=CAP*.8||q===id)break;bytes-=v.b;cache.delete(q)}return t}
 // 贴一张：中心点、宽高、角度、第几帧
 function put(g,n,k,x,y,w,h,r=0,f=0,ax=.5,ay=.5){if(!(w>.5&&h>.3))return;const t=tex(n,k);f=max(0,min(t.n-1,f|0));const sx=f%t.cols*t.w,sy=floor(f/t.cols)*t.h;if(r){g.save();g.translate(x,y);g.rotate(r);g.drawImage(t.c,sx,sy,t.w,t.h,-w*ax,-h*ay,w,h);g.restore()}else g.drawImage(t.c,sx,sy,t.w,t.h,x-w*ax,y-h*ay,w,h)}
 // 地面图案填充：坐标钉在地上，不跟着变形
 const pats=new WeakMap();
 function pat(g,n,k){let m=pats.get(g);if(!m){m=new Map();pats.set(g,m)}const id=n+'|'+(k||''),t=tex(n,k);let p=m.get(id);if(!p||p.t!==t){if(m.size>14)m.clear();p=g.createPattern(t.c,'repeat');p.t=t;m.set(id,p)}return p}
 // 每个首领的危险范围：花纹 + 颜色。红边都一样，看到红边就要躲；绿边是安全的地方
 const ZA={126:['hive','#b45cff'],127:['scale','#ff4a2e'],128:['chain','#ff4f9a'],129:['arrow','#6f9bff'],130:['wave','#ff9326'],131:['circuit','#8fdcff'],132:['shard','#a99bff'],133:['diamond','#ff3a55'],134:['seal','#e2b04a'],135:['ring','#ff5a3a'],136:['diamond','#c8d64a'],137:['ring','#ffd75a']},
  ZF=[['arrow','#ffb53a'],['chain','#7fa8ff'],['ring','#ff9a2e'],['circuit','#d8d08a'],['wave','#4fb0ff'],['arrow','#c9d6ff'],['seal','#c07bff'],['scale','#ff4a3a'],['diamond','#e0903f'],['arrow','#ffb050'],['seal','#f0c060'],['chain','#a59ae0'],['circuit','#a8c8ff'],['diamond','#ffcf5a'],['wave','#6fb8ff'],['scale','#ff6a4a'],['ring','#ffe28a'],['shard','#b070ff']];
 let ze=null,zv=null;
 function zone(){const b=battle,e=b&&(b.a84?.e||b.boss);if(!e||!ok105(im2))return null;if(e===ze)return zv;ze=e;zv=null;try{const f=Actors100.idOf(b,e),t=f>=0?ZF[f]:e===b.boss?ZA[Art74.idOf(e)]:null;if(t){const c=hx(t[1]),w='zw'+t[1],h='zh'+t[1];if(!RAMP[w]){RAMP[w]=[mix(c,[10,4,10],.9),mix(c,[12,4,12],.72),mix(c,[20,6,14],.3),c].map(str);RAMP[h]=[mix(c,[24,6,10],.62),mix(c,[20,6,10],.18),mix(c,[255,255,255],.45),[255,255,246]].map(str)}zv={n:t[0],w,h,c:t[1]}}}catch(x){wlErr(x,'zone105')}return zv}
 const Z=.62; // 贴图像素 → 世界单位
 function area(g,n,k,path){g.save();g.scale(Z,Z);g.beginPath();path(1/Z);g.fillStyle=pat(g,n,k);g.fill('evenodd');g.restore()}
 function line(g,P,w,style,z=1){g.save();if(z!==1)g.scale(z,z);g.beginPath();g.moveTo(P[0].x/z,P[0].y/z);for(let i=1;i<P.length;i++)g.lineTo(P[i].x/z,P[i].y/z);g.lineWidth=w/z;g.lineCap=g.lineJoin='round';g.strokeStyle=style;g.stroke();g.restore()}
 const FL={};function flare(g,x,y,r,c,s=1){if(!(r>.1))return;const a=g.globalAlpha;g.globalAlpha=a*s*.8;g.drawImage(lightTex(c.length>7?c.slice(0,7):c),x-r,y-r,r*2,r*2);g.globalAlpha=a}
 // 沿路径贴一条能量带（弯的也行）：off 滚动，宽 w
 function ribbon(g,P,w,k,off=0,n='beam'){if(P.length===2){const a=P[0],b=P[1],L=hypot(b.x-a.x,b.y-a.y);if(L<.5||w<.3)return;const h=FXM105[n][3],z=w/h,W0=FXM105[n][2],o=((off/z)%W0+W0)%W0;g.save();g.translate(a.x,a.y);g.rotate(atan2(b.y-a.y,b.x-a.x));g.scale(z,z);g.translate(-o,-h/2);g.fillStyle=pat(g,n,k);g.fillRect(o,.5,L/z,h-1);g.restore();return}const t=tex(n,k),S0=t.w/(w/t.h);let d=off;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=hypot(b.x-a.x,b.y-a.y);if(L<.01)continue;g.save();g.translate(a.x,a.y);g.rotate(atan2(b.y-a.y,b.x-a.x));let x=0;while(x<L){let u=((d%S0)+S0)%S0;const seg=min(L-x,S0-u);if(seg<.01){d+=.02;x+=.02;continue}g.drawImage(t.c,u/S0*t.w,0,max(1,seg/S0*t.w),t.h,x-.12,-w/2,seg+.24,w);x+=seg;d+=seg}g.restore()}}
 return {im,zone,ready,tex,put,pat,area,line,flare,ribbon,ramp,RAMP,SKR,pr,Z,sat,clear(){cache.clear();bytes=0},get bytes(){return bytes}}
})();
addEventListener('pageshow',()=>Fx105.clear());
// ---------- 敌人的预警、光束、爆发、弹丸：形状和判定范围一样 ----------
{const I=Ink104,F=Fx105,{PI,cos,sin,min,max,abs,hypot,atan2,floor}=Math,TAU=PI*2,sat=F.sat,old={...I};
 const guard=(n,f)=>{I[n]=function(){return F.ready()?f.apply(this,arguments):old[n].apply(this,arguments)}};
 const circ=(g,r,z,x=0,y=0)=>{g.moveTo((x+r)*z,y*z);g.arc(x*z,y*z,r*z,0,TAU)};
 guard('flare',(g,x,y,r,c,s)=>F.flare(g,x,y,r,c,s));
 guard('glint',(g,x,y,r,p)=>{F.flare(g,x,y,r*1.5,p.c,.6);F.put(g,'star',F.pr(p),x,y,r*2.6,r*2.6)});
 guard('sickle',(g,r,a,span,w,p)=>{if(r<2||span<=.002)return;const k=F.pr(p);if(span>3.4)return F.put(g,'whirl',k,0,0,r*2.1,r*2.1,a+span-PI);
  const s=sat(sin(min(span,2.84)/2)/.988);g.save();g.rotate(a+span/2);g.scale(1,max(.12,s));F.put(g,'slash',k,0,0,r*1.05,r*2.1,0,0,0,.5);g.restore()});
 guard('jag',(g,a,b,p,u,s)=>{const L=hypot(b.x-a.x,b.y-a.y);F.put(g,'bolt',F.pr(p),(a.x+b.x)/2,(a.y+b.y)/2,L,max(18,s*2.6),atan2(b.y-a.y,b.x-a.x),floor(u*22)%4)});
 guard('coil',(g,r,t,p,low,rev)=>{F.put(g,'swirl',F.pr(p),0,0,r*2.06,r*2.06,t*(rev?-2.2:2.2))});
 // 范围预警：石头裂开、从中间往外烧红，烧到边就落招
 guard('field',(g,x,y,r,k,p,t,low,inner=0,safe=false,kind='',active=false)=>{if(!(r>1))return;k=sat(k);g.save();g.translate(x,y);const A=g.globalAlpha,ring=(R,w,c,a=1)=>{if(R<=0)return;g.globalAlpha=A*a;g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke()};
  const shape=R=>z=>{circ(g,R,z);if(inner>0&&inner<R)circ(g,inner,z)};
  if(safe){g.globalAlpha=A*.8;F.area(g,'safe',null,shape(r));ring(r+1,7,'#02100f',.85);ring(r-1.5,3.5,'#67ffcd',1);g.globalAlpha=A;g.lineWidth=5;g.lineCap='round';g.strokeStyle='#e9fff6';g.beginPath();g.arc(0,0,r-5,-PI/2,-PI/2+TAU*k);g.stroke();g.restore();return}
  const zn=F.zone();if(active){g.globalAlpha=A*.59;F.area(g,zn?zn.n:'crust',zn?zn.h:F.pr(p),shape(r));if(kind==='vortex'||p.k==='void'){g.globalAlpha=A*.58;F.put(g,'swirl',F.pr(p),0,0,r*2,r*2,-t*2)}ring(r+2,5,'#12060a',.4);ring(r-1.2,2.6,'#ff6a45',.95);if(inner)ring(inner,3,'#7df0cc');g.restore();return}
  g.globalAlpha=A*.56;zn?F.area(g,zn.n,zn.w,shape(r)):F.area(g,'warn',null,shape(r));
  const R=inner>0?inner+(r-inner)*k:r*(.12+.88*k);g.globalAlpha=A*(.26+.42*k);zn?F.area(g,zn.n,zn.h,shape(R)):F.area(g,'hot',null,shape(R));
  if(!low){g.globalAlpha=A*(.06+.16*k*k);F.flare(g,0,0,r*1.05,zn?zn.c:'#ff4a20',1)}
  ring(r+1,6,'#14060a',.76);ring(r-1.4,2.9,'#ff6143',.86+.14*k);if(R<r-3)ring(R,2.4,'#ffd38a',.75);if(inner)ring(inner,3.4,'#7df0cc');
  if(kind==='vortex'&&!low){g.globalAlpha=A*.5;F.put(g,'swirl',F.pr(p),0,0,r*1.9,r*1.9,-t*2)}g.restore()});
 // 直线预警：裂缝从起点烧到终点；发射：一道实心光柱
 guard('beam',(g,P,r,u,p,t,low,fire=false,enemy=true)=>{if(!P||P.length<2||!(r>0))return;r=max(2,r);u=sat(u);const a=P[0],b=P.at(-1),ang=atan2(P[1].y-a.y,P[1].x-a.x),A=g.globalAlpha;g.save();
  if(!fire){const zn=F.zone(),n=P.length-1,z=u*n,i=min(n-1,floor(z)),f=z-i,q={x:P[i].x+(P[i+1].x-P[i].x)*f,y:P[i].y+(P[i+1].y-P[i].y)*f},H=P.slice(0,i+1);H.push(q);
   g.globalAlpha=A*.68;F.line(g,P,2*r+4,'#12060a');g.globalAlpha=A*.95;F.line(g,P,2*r,'#ff694b');g.globalAlpha=A*.84;F.line(g,P,max(2,2*r-5),'#24060a');F.line(g,P,max(2,2*r-5),zn?F.pat(g,zn.n,zn.w):F.pat(g,'warn'),F.Z);
   if(u>.01){g.globalAlpha=A*(.32+.42*u);F.line(g,H,max(2,2*r-5),zn?F.pat(g,zn.n,zn.h):F.pat(g,'hot'),F.Z)}
   if(!low){g.globalAlpha=A*.9;F.put(g,'charge',F.pr(p),a.x,a.y,r*3.2,r*3.2,-t*5);F.flare(g,q.x,q.y,r*1.6,zn?zn.c:'#ffb060',.7)}g.restore();return}
  const k=1-u*u,pk=F.pr(p),pull=t*-900;g.globalAlpha=A*k*.55;if(!low)F.ribbon(g,P,r*3.1,pk,pull);if(enemy){g.globalAlpha=A*k*.7;F.line(g,P,2*r,'#ff5236')}g.globalAlpha=A*k;F.ribbon(g,P,r*2*(1.06-.5*u),pk,pull);
  if(!low){F.flare(g,a.x,a.y,r*2.2,p.c,.8);F.put(g,'burst',pk,b.x,b.y,r*4.4,r*4.4,ang,floor(2+u*5));F.put(g,'star',pk,a.x,a.y,r*2.6,r*2.6,t*3)}g.restore()});
 // 落招：震波 + 炸开 + 裂地 + 碎石
 guard('impact',(g,x,y,r,u,p,low=false,seed=.1)=>{if(u<0||u>=1||r<=0)return;const pk=F.pr(p),A=g.globalAlpha;g.save();g.translate(x,y);
  if(!low){g.globalAlpha=A*(1-u)*.8;F.put(g,'crack','stone',0,0,r*1.9,r*1.9,seed*9);g.globalAlpha=A*(1-u)*.9;F.flare(g,0,0,r*1.15,p.c,1-u)}
  const Q=r*(.2+.8*(1-(1-sat(u*1.3))**3));g.globalAlpha=A*sat((1-u)*2);F.put(g,'rim',pk,0,0,Q*2.1,Q*2.1,seed*5+u);g.globalAlpha=A*(r>130?.8:1);const B=min(r*1.8,250);F.put(g,'burst',pk,0,-r*.05,B,B,seed*7,floor(u*8));
  if(!low){const n=p.k==='rock'?9:6;for(let j=0;j<n;j++){const a=j*2.399+seed*4,d=r*(.25+.75*(1-(1-u)**2))*(.6+.4*sin(j*5.1+seed)),s=(5+r*.075)*(1-u*.6)*(.7+.5*sin(j*3.7));g.globalAlpha=A*(1-u*u);F.put(g,p.k==='frost'?'orb':'rock',p.k==='frost'?pk:'stone',d*cos(a),d*sin(a)*.8-sin(u*PI)*r*.42,s*2,s*2,u*6+j,j%8)}}g.restore()});
 guard('charge',(g,x,y,r,k,p,t,low)=>{if(!(k>0)||r<1)return;k=sat(k);const pk=F.pr(p),A=g.globalAlpha;g.save();g.translate(x,y);const v=r*(1.25-.62*k);g.globalAlpha=A*(.35+.6*k);F.put(g,'charge',pk,0,0,v*2,v*2,-t*4);if(!low)F.put(g,'charge',pk,0,0,v*1.35,v*1.35,-t*6+1);F.flare(g,0,0,r*(.4+.5*k),p.c,.25+.6*k);g.globalAlpha=A;F.put(g,'orb',pk,0,0,r*(.16+.42*k),r*(.16+.42*k));if(k>.7)F.put(g,'star',pk,0,0,r*1.5*(k-.4),r*1.5*(k-.4),t*2);g.restore()});
 // 敌方弹丸：实心、带暗边和红圈，压在己方招式上面
 guard('missile',(g,o,q,p,low)=>{const x=o.x,y=o.y,r=max(3.4,o.r||5),ang=atan2(o.vy,o.vx),age=q?.age||0,pk=F.pr(p),foe=!o.own&&!o.friendly,P=q?.path,A=g.globalAlpha;
  if(P?.length>1){const n=low?3:min(P.length,9),T=P.slice(-n);T.push(o);g.lineCap='round';for(let j=1;j<T.length;j++){const v=j/T.length;g.globalAlpha=A*.55*v;g.strokeStyle=foe?'#7a1410':p.d;g.lineWidth=max(1,2.1*r*v);g.beginPath();g.moveTo(T[j-1].x,T[j-1].y);g.lineTo(T[j].x,T[j].y);g.stroke();if(!low){g.strokeStyle=p.c;g.lineWidth=max(.8,1.1*r*v);g.stroke()}}g.globalAlpha=A}
  g.save();g.translate(x,y);if(foe)F.put(g,'halo','danger',0,0,r*4.6,r*4.6);else if(!low)F.flare(g,0,0,r*2.6,p.c,.6);g.rotate(ang);
  if(p.k==='void'||p.k==='shade'||p.k==='sun'||o.home||o.sun){F.put(g,'orb',pk,0,0,r*2.5,r*2.5,-ang);if(!low)F.put(g,'charge',pk,0,0,r*3.4,r*3.4,-age*7)}
  else if(o.blade||p.k==='steel'||p.k==='tide'){F.put(g,'slash',pk,-r*1.1,0,r*2.1,r*4.2,0,0,0,.5);F.put(g,'needle',pk,-r*.4,0,r*4.4,r*1.1)}
  else if(p.k==='fire'||p.k==='cannon'){g.save();g.rotate(-PI/2);F.put(g,'flame',pk,0,-r*.2,r*3.1,r*5.4,0,floor(age*16)%8,.5,.84);g.restore();F.put(g,'orb',pk,0,0,r*2,r*2,-ang)}
  else if(p.k==='frost'){F.put(g,'ice',pk,0,0,r*3.6,r*3.6,age*4);}
  else F.put(g,'needle',pk,-r*.7,0,r*6.2,r*2.3);
  g.restore()})}
