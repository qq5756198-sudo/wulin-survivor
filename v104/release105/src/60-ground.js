// ================= V105：地面、道具、掉落物 =================
const PROPS105={"s":7,"pad":2,"m":{"snowgrove":[0,0,476,364,64,48],"deadgrove":[478,0,476,357,64,47],"tallrock":[956,0,245,357,31,47],"boulder_b":[1203,0,469,350,63,46],"boulder_g":[0,366,469,350,63,46],"mast":[471,366,140,350,16,46],"ruin":[613,366,252,350,32,46],"rocks_b":[867,366,455,336,61,44],"rocks_g":[1324,366,455,336,61,44],"flagR":[1781,366,140,322,16,42],"pillar":[0,718,140,322,16,42],"wreck":[142,718,714,322,98,42],"wreck2":[858,718,714,322,98,42],"hpillar":[1574,718,168,308,20,40],"icepil":[1744,718,140,294,16,38],"pylon":[1886,718,112,294,12,38],"tent":[0,1042,322,294,42,38],"cage":[324,1042,252,280,32,36],"holo":[578,1042,364,280,48,36],"arch":[944,1042,357,259,47,33],"hut":[1303,1042,350,252,46,32],"snowpine":[1655,1042,252,252,32,32],"stand":[0,1338,490,252,66,32],"deadtree":[492,1338,245,245,31,31],"sacks":[739,1338,238,238,30,30],"tendril":[979,1338,126,238,14,30],"snowrock":[1107,1338,245,231,31,29],"statue":[1354,1338,238,231,30,29],"mushT":[1594,1338,168,210,20,26],"stalag":[1764,1338,126,210,14,26],"ore1":[0,1592,224,203,28,25],"ore2":[226,1592,224,203,28,25],"ore3":[452,1592,224,203,28,25],"cart":[678,1592,294,196,38,24],"cont":[974,1592,308,196,40,24],"contB":[1284,1592,308,196,40,24],"ice":[1594,1592,154,196,18,24],"lantern":[1750,1592,98,196,10,24],"rib":[0,1797,252,196,32,24],"mstump":[254,1797,238,189,30,23],"stump":[494,1797,238,189,30,23],"brazier":[734,1797,140,182,16,22],"hull":[876,1797,294,182,38,22],"barrel":[1172,1797,133,175,15,21],"coffin":[1307,1797,280,168,36,20],"console2":[1589,1797,210,168,26,20],"dish":[1801,1797,196,168,24,20],"egg":[0,1995,126,168,14,20],"eggP":[128,1995,126,168,14,20],"mushP":[256,1995,140,168,16,20],"stele":[398,1995,119,168,13,20],"crystal":[519,1995,140,154,16,18],"pod":[661,1995,154,154,18,18],"crate":[817,1995,140,140,16,16],"pebbles":[959,1995,357,140,47,16],"plant":[1318,1995,133,140,15,16],"bone":[1453,1995,126,126,14,14],"crate2":[1581,1995,140,126,16,14],"frozen":[1723,1995,196,126,24,14],"skull":[1921,1995,119,119,13,13],"debris":[0,2165,182,112,22,12],"vent":[184,2165,196,112,24,12],"wpool":[382,2165,238,112,30,12],"ggoo":[622,2165,196,105,24,11],"goo":[820,2165,196,105,24,11],"fire":[1018,2165,154,98,18,10],"mushS":[1174,2165,112,98,12,10],"rock":[1288,2165,140,98,16,10],"lamp":[1430,2165,84,77,8,7]}};
const Ground105=(()=>{
 const T=256,M=PROPS105.m,PAD=PROPS105.pad,A=img105('props');let ter=null,soft=null;
 const tile=k=>img105('tile/'+k);
 const softTex=()=>{if(soft)return soft;soft=layerCanvas(64,64);const g=soft.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(4,3,10,.62)');r.addColorStop(.55,'rgba(4,3,10,.34)');r.addColorStop(1,'rgba(4,3,10,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return soft};
 // 道具：k 名字，x/y 脚底，单位和旧图一样（1 格 = 旧像素 1 点）
 function prop(g,k,x,y,s=1,flip=false,shadow=true){const m=M[k];if(!m||!ok105(A))return false;const w=m[4]*s,h=m[5]*s,p=PAD*s;
  if(shadow){const sw=w*1.12+6;g.drawImage(softTex(),x-sw/2,y-sw*.17,sw,sw*.3)}
  const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;
  if(flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(A,m[0],m[1],m[2],m[3],-w/2-p,y-h-p,w+2*p,h+2*p);g.restore()}else g.drawImage(A,m[0],m[1],m[2],m[3],x-w/2-p,y-h-p,w+2*p,h+2*p);
  g.imageSmoothingEnabled=sm;return true}
 // 平铺贴图：左上角的世界格坐标 (x0,y0)
 function fill(g,k,x0,y0,w,h,z=T){const im=tile(k);if(!ok105(im))return false;g.save();g.imageSmoothingEnabled=true;const s=z/im.naturalWidth;g.scale(s,s);const mx=((x0%z)+z)%z,my=((y0%z)+z)%z;g.translate(-mx/s,-my/s);g.fillStyle=g.createPattern(im,'repeat');g.fillRect(mx/s,my/s,w/s,h/s);g.restore();return true}
 const old=terrain85;
 // 大片明暗：打散贴图的重复感，边走边有深浅
 function mood(sc,g,CX,CY,w,h){const cs=230;for(let gx=Math.floor((CX-w/2)/cs)-1;gx<=(CX+w/2)/cs+1;gx++)for(let gy=Math.floor((CY-h/2)/cs)-1;gy<=(CY+h/2)/cs+1;gy++){const a=hash(gx*3+1,gy*5+2),b=hash(gx+9,gy-4),x=gx*cs+a*cs-CX+w/2,y=gy*cs+b*cs-CY+h/2,r=110+b*130;
   if(a<.62){g.globalAlpha=.22+.34*b;g.drawImage(softTex(),x-r,y-r*.62,r*2,r*1.24)}else{g.globalAlpha=.07+.07*b;g.globalCompositeOperation='lighter';g.drawImage(lightTex(sc.amb||'#8088b0'),x-r,y-r*.6,r*2,r*1.2);g.globalCompositeOperation='source-over'}}g.globalAlpha=1}
 terrain85=function(sc,g,CX,CY,LW,LH){
  if(!ok105(tile(sc.tile))||!ok105(A)){return old(sc,g,CX,CY,LW,LH)}
  fill(g,sc.tile,CX-LW/2,CY-LH/2,LW,LH);mood(sc,g,CX,CY,LW,LH);
  const out=[],put=(type,wx,wy,seed,flip,s)=>{const m=M[type],img=m?null:propImg(type);if(!m&&!img)return;s=s||1;const w=(m?m[4]:img.width)*s,h=(m?m[5]:img.height)*s,x=wx-CX+LW/2,y=wy-CY+LH/2;if(x<-w||y<-10||x>LW+w||y>LH+h+10)return;out.push({type,x,y,w,h,s,seed,flip,def:PROP[type]})};
  for(const [k,lx,ly,s] of sc.lm||[])put(k,lx,ly,lx*3+ly,false,s);
  for(const [cs,list,thr,salt] of [[52,sc.small,.105,0],[130,sc.big,.42,77]])for(let cx=Math.floor((CX-LW/2)/cs)-1;cx<=Math.floor((CX+LW/2)/cs)+1;cx++)for(let cy=Math.floor((CY-LH/2)/cs)-1;cy<=Math.floor((CY+LH/2)/cs)+2;cy++){
   const h=hash(cx+salt,cy-salt);if(h>thr)continue;if(Math.abs(cx*cs)<(salt?260:190)&&Math.abs(cy*cs)<(salt?170:110))continue;
   put(wpickH(list,h/thr),cx*cs+Math.floor(hash(cx+7+salt,cy-3)*cs*.8),cy*cs+Math.floor(hash(cx-5,cy+11+salt)*cs*.8),cx*7+cy,hash(cx,cy+salt+3)<.5,1)}
  out.sort((a,b)=>a.y-b.y);for(const d of out)prop(g,d.type,d.x,d.y,d.s,d.flip,!/^(goo|ggoo|wpool|vent|fire)$/.test(d.type));
  // 道具比角色暗一档，别抢戏
  g.globalCompositeOperation='source-over';g.fillStyle='rgba(9,8,18,.06)';g.fillRect(0,0,LW,LH);
  return out};
 // 地面缓存：和屏幕一样清楚，跟着镜头挪，不每帧重画
 function cached(key,x,y,w,h,paint){const pad=72,k=Math.max(1,Math.min(PX*DPR,2.5,Math.sqrt(2600000/((w+144)*(h+144)))));
  if(!ter||ter.key!==key||w!==ter.w||h!==ter.h||Math.abs(x-ter.x)>pad||Math.abs(y-ter.y)>pad){const a=w+pad*2,b=h+pad*2;let c=ter&&ter.c;const cw=Math.ceil(a*k),ch=Math.ceil(b*k);
   if(!c||c.width!==cw||c.height!==ch){c=layerCanvas(cw,ch);c.addEventListener('contextrestored',()=>{ter=null})}
   const g=c.getContext('2d');g.setTransform(cw/a,0,0,ch/b,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;const items=paint(g,x,y,a,b)||[];ter={c,items,key,x,y,w,h,kx:cw/a,ky:ch/b,list:items.map(d=>({...d})),ok:ok105(A)}}
  const {c,items,list,kx,ky}=ter,dx=x-ter.x+pad,dy=y-ter.y+pad,s=LC.imageSmoothingEnabled;LC.imageSmoothingEnabled=true;LC.drawImage(c,dx*kx,dy*ky,w*kx,h*ky,0,0,w,h);LC.imageSmoothingEnabled=s;
  for(let j=0;j<list.length;j++){list[j].x=items[j].x-dx;list[j].y=items[j].y-dy}return list}
 Perf85.ground=(sc,x,y,w,h)=>{const ready=ok105(A)&&ok105(tile(sc.tile));return cached(sc.n+sc.tile+ready,x,y,w,h,(g,a,b,c,d)=>terrain85(sc,g,a,b,c,d))};
 const rs=Perf85.reset;Perf85.reset=function(){ter=null;return rs.apply(this,arguments)};document.addEventListener('visibilitychange',()=>{ter=null});addEventListener('resize',()=>{ter=null});
 // 四、五幕：天骄塔石台 / 天门金砖，中间一座刻纹圆台
 function stage(LCg,b){const s=b.a84,c=s.c,k=(run&&run.act===5)?'temple':'tower';if(!ok105(tile(k)))return false;
  cached(k+c.n,CX,CY,LW,LH,(g,x,y,w,h)=>{fill(g,k,x-w/2,y-h/2,w,h);mood({amb:c.lo},g,x,y,w,h);g.globalCompositeOperation='soft-light';g.globalAlpha=.3;g.fillStyle=c.lo;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='source-over';dais(g,w/2-x,h/2-y,266,.72,c.hi,c.lo);g.fillStyle='rgba(9,8,18,.06)';g.fillRect(0,0,w,h);return []});return true}
 // 刻纹圆台：外圈凹槽、内圈亮边、八枚菱纹
 function dais(g,x,y,R,q,hi,lo){g.save();g.translate(x,y);g.scale(1,q);const ring=(r,w,c,a)=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};
  g.globalAlpha=.34;const gr=g.createRadialGradient(0,0,R*.1,0,0,R);gr.addColorStop(0,lo);gr.addColorStop(1,'#0b0a12');g.fillStyle=gr;g.beginPath();g.arc(0,0,R,0,7);g.fill();
  ring(R+3,11,'#07060d',.75);ring(R-3,2.6,hi,.5);ring(R+9,1.6,hi,.22);ring(R*.79,6,'#07060d',.6);ring(R*.79-3.4,1.4,hi,.4);ring(R*.34,5,'#07060d',.6);ring(R*.34-3,1.3,hi,.42);
  for(let i=0;i<48;i++){g.save();g.rotate(i*Math.PI/24);g.globalAlpha=i%6?.22:.5;g.fillStyle=hi;g.beginPath();const a=R*.965,l=i%6?7:15,wd=i%6?1.1:2.4;g.moveTo(-wd,-a);g.lineTo(wd,-a);g.lineTo(wd*.4,-a+l);g.lineTo(-wd*.4,-a+l);g.fill();g.restore()}
  for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4+.39);const p=(m,o,c,al)=>{g.globalAlpha=al;g.fillStyle=c;g.beginPath();g.moveTo(0,-R*.7-o);g.lineTo(m,-R*.58);g.lineTo(0,-R*.4+o);g.lineTo(-m,-R*.58);g.fill()};p(19,3,'#07060d',.55);p(15,-1,lo,.6);p(5,-14,hi,.5);g.restore()}
  g.restore();g.globalAlpha=1}
 // 会长大的擂台边：二幕起的圆擂（出圈判负）必须看得清
 drawArena26=function(b){const q=w2l(0,0),t=b.time,R=ARENA_R/WU,g=LC,c=act105();g.save();g.translate(q.x,q.y);g.scale(1,.55);const ring=(r,w,s,a)=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=s;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};
  ring(R+5,13,'#08060c',.8);ring(R,3,c[0],.85+.12*Math.sin(t*2.4));ring(R-9,1.2,c[2],.35);ring(R*.35,4,'#08060c',.5);ring(R*.35-3,1.2,c[0],.4);
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2+t*.03;g.save();g.rotate(a);g.translate(R+5,0);g.globalAlpha=i%2?.5:.95;g.fillStyle=i%2?c[1]:c[2];g.beginPath();g.moveTo(-5,0);g.lineTo(0,-3.4);g.lineTo(5,0);g.lineTo(0,3.4);g.fill();g.restore()}g.restore();g.globalAlpha=1};
 // 首领阵：刻在地上的暗纹，慢慢转
 function sigil(b){const q=w2l(0,0),t=b.time,g=LC,c=act105();g.save();g.translate(q.x,q.y);g.scale(1,.55);const ring=(r,w,s,a)=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=s;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};
  ring(152,9,'#08060c',.7);ring(149,2.2,'#b98cff',.6);ring(136,1.2,'#b98cff',.35);ring(96,6,'#08060c',.55);ring(93,1.6,'#b98cff',.45);g.rotate(t*.05);
  for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.globalAlpha=i%3?.4:.8;g.fillStyle='#c79bff';g.beginPath();g.moveTo(0,-146);g.lineTo(i%3?3:7,-122);g.lineTo(0,i%3?-112:-98);g.lineTo(i%3?-3:-7,-122);g.fill();g.restore()}g.restore();g.globalAlpha=1}
 // 掉落物：切面宝石
 const GC={xp:['#0f5a4b','#2fc9a2','#d6fff1',4.2,6.2],big:['#7a4a12','#f0b445','#fff4cf',5.6,8],cry:['#41207e','#9a6bf0','#f0e4ff',4.8,5.8]},gt={};
 function gemTex(k){if(gt[k])return gt[k];const [d,m,l,w,h]=GC[k]||GC.xp,z=6,c=layerCanvas(Math.ceil((w+4)*z),Math.ceil((h+4)*z)),g=c.getContext('2d');g.scale(z,z);g.translate(w/2+2,h/2+2);const P=(a,c)=>{g.fillStyle=c;g.beginPath();a.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]*w/2,p[1]*h/2));g.closePath();g.fill()};
  g.lineJoin='round';g.lineWidth=1.7;g.strokeStyle='#0c0a14';g.beginPath();for(const [i,p] of [[0,-1],[1,-.25],[.7,.55],[0,1],[-.7,.55],[-1,-.25]].entries())g[i?'lineTo':'moveTo'](p[0]*w/2,p[1]*h/2);g.closePath();g.stroke();
  P([[0,-1],[1,-.25],[.7,.55],[0,1],[-.7,.55],[-1,-.25]],m);P([[0,1],[.7,.55],[1,-.25],[.3,-.1]],d);P([[0,-1],[-1,-.25],[-.3,-.1]],l);P([[-.3,-.1],[.3,-.1],[0,.85]],m);P([[0,-1],[.3,-.1],[-.3,-.1]],l);g.globalAlpha=.9;P([[-.55,-.35],[-.2,-.62],[-.32,-.12]],'#fff');c.w=w+4;c.h=h+4;return gt[k]=c}
 function gem(g,k,x,y,s=1){const c=gemTex(k);g.drawImage(c,x-c.w*s/2,y-c.h*s/2,c.w*s,c.h*s)}
 // 影子：柔边
 const SH={};shadowTex=function(rx){rx=Math.max(2,Math.round(rx));if(SH[rx])return SH[rx];const ry=Math.max(1,Math.round(rx*.35)),c=layerCanvas(rx*2+1,ry*2+1),g=c.getContext('2d');g.scale((rx*2+1)/64,(ry*2+1)/64);const r=g.createRadialGradient(32,32,6,32,32,32);r.addColorStop(0,'rgba(3,3,10,.62)');r.addColorStop(.6,'rgba(3,3,10,.42)');r.addColorStop(1,'rgba(3,3,10,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return SH[rx]=c};
 // 虫血：一摊有高光的墨渍
 for(let n=0;n<ICHOR.length;n++){const c=layerCanvas(108,72),g=c.getContext('2d');const bl=(x,y,r,s,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=22;i++){const a=i/22*Math.PI*2,q=r*(1+.28*Math.sin(a*3+n*2+s)+.16*Math.sin(a*7+n+s*3));g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q*.55)}g.fill()};
  bl(54,36,34,n,'#170d22');bl(52,34,29,n,'#2c1a3e');for(let i=0;i<7;i++){const a=i*2.4+n,r=30+10*hash(i,n);bl(54+Math.cos(a)*r*1.1,36+Math.sin(a)*r*.7,2.5+4*hash(n,i+3),i,'#2c1a3e')}bl(46,29,11,n+4,'#4b2f68');bl(43,27,4,n+7,'#8461a8');ICHOR[n]=c}
 return {prop,fill,stage,dais,sigil,gem,tile,softTex,has:k=>!!M[k],flush(){ter=soft=null}}
})();
// 先把用得到的地面贴图备好
for(const s of new Set(SCENES.map(s=>s.tile)))Ground105.tile(s);Ground105.tile('tower');Ground105.tile('temple');
// 火、灯、晶石的光：软边火苗，不再是方点
sceneGlow=function(d,t){const f=d.def;if(!f||!f.G)return;const s=d.s||1,gy=f.gy?f.gy*s:d.h*.5,c=f.gc,g=EC,y0=d.y-gy;
 const flame=(x,y,h,w,ph)=>{for(const [k,col,a] of [[1,'#c22c0a',.75],[.72,'#ff7a22',.85],[.42,'#ffe08a',.95]]){const sw=Math.sin(t*9+ph)*w*.22*k,H=h*k*(1+.1*Math.sin(t*13+ph*2));g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.moveTo(x-w*k*.5,y);g.bezierCurveTo(x-w*k*.72,y-H*.45,x-w*k*.08+sw*.4,y-H*.5,x+sw,y-H);g.bezierCurveTo(x+w*k*.2+sw*.4,y-H*.55,x+w*k*.76,y-H*.4,x+w*k*.5,y);g.quadraticCurveTo(x,y+w*k*.3,x-w*k*.5,y);g.fill()}g.globalAlpha=1};
 const ember=(n,x,y,h,w,sp)=>{for(let k=0;k<n;k++){const p=((t*sp+k/n+d.seed*.13)%1+1)%1;g.globalAlpha=(1-p)*.9;g.fillStyle=p<.4?'#ffd070':'#ff7030';g.beginPath();g.arc(x+Math.sin(t*3+k*2.1)*w,y-p*h,.75*(1-p*.5),0,7);g.fill()}g.globalAlpha=1};
 switch(f.G){
 case 'fire':flame(d.x,d.y-3,15*s,8*s,d.seed);ember(5,d.x,d.y-8,28,4,1.1);glow(d.x,d.y-9,13,'#ff9a40',.5);break;
 case 'camp':flame(d.x-3*s,d.y-4*s,12*s,7*s,d.seed);flame(d.x+3*s,d.y-4*s,15*s,8*s,d.seed+2);ember(5,d.x,d.y-12*s,26,5,.9);glow(d.x,d.y-8,17+Math.sin(t*17)*1.5,'#ff9a40',.6);break;
 case 'wreckfire':flame(d.x+d.w*.32,d.y-d.h*.42,20*s,9*s,d.seed);ember(6,d.x+d.w*.32,d.y-d.h*.6,36,5,.8);glow(d.x+d.w*.33,d.y-d.h*.45,14*s,'#ff8a3a',.55);break;
 case 'cap':glow(d.x,y0,10*s,c,.32+Math.sin(t*2+d.seed)*.13);break;
 case 'lamp':glow(d.x,y0,8*s,c,.55+Math.sin(t*9+d.seed)*.08);break;
 case 'glint':{const p=((t*.5+d.seed*.37)%1+1)%1;if(p<.16){const r=5*Math.sin(p/.16*Math.PI)*s;g.fillStyle='#fff';g.globalAlpha=.95;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.16:r;g[i?'lineTo':'moveTo'](d.x+Math.cos(a)*q,y0+Math.sin(a)*q)}g.fill();g.globalAlpha=1}glow(d.x,y0,7*s,c,.2);break}
 case 'win':glow(d.x,d.y-d.h*.55,10,'#7ad0ff',.15);break;
 case 'blink':if(Math.sin(t*4+d.seed)>.2)glow(d.x,y0,6,c,.85);break;
 case 'pulse':glow(d.x,y0,(7+Math.sin(t*3+d.seed)*2)*s,c,.4+Math.sin(t*3+d.seed)*.2);break;
 case 'bub':{const p=((t*.8+d.seed*.29)%1+1)%1;if(p<.6){g.globalAlpha=(1-p/.6)*.8;g.strokeStyle=c;g.lineWidth=.8;g.beginPath();g.arc(d.x-4+(d.seed%7),d.y-4-p*6,1+p*2.4,0,7);g.stroke();g.globalAlpha=1}glow(d.x,d.y-4,8*s,c,.18);break}
 }};
