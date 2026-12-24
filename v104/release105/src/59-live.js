// ================= V105：会动的立绘 =================
// 头发、披风、胡子跟着风动，胸口跟着呼吸。用开源引擎 Iki（MIT，github.com/zeikar/iki）按网格变形，图还是同一张图。
const Live105=(()=>{
 // 每条线：[起点…终点, 影响多宽, 动多少]，起点不动，越往末梢动得越大
 const S={
  zhaoyun:[[[.6,.27],[.35,.25],[.02,.22],.13,1],[[.5,.8],[.2,.8],[0,.72],.1,1]],
  libai:[[[.65,.19],[.42,.12],[.08,.18],.105,.82],[[.56,.28],[.26,.24],[.04,.15],.066,.85],[[.33,.43],[.03,.51],.11,.42],[[.47,.86],[.09,.93],.09,.55]],
  gongsun:[[[.60,.18],[.40,.10],[.10,.17],.09,.83],[[.48,.29],[.26,.28],[.04,.14],.082,.93],[[.44,.68],[.12,.80],[.03,.77],.115,.61],[[.51,.86],[.22,.92],.076,.42]],
  zhangfei:[[[.58,.42],[.58,.54],[.52,.6],.075,.43],[[.47,.20],[.29,.17],[.03,.22],.09,.77],[[.59,.81],[.20,.94],.075,.56]],
  baogong:[[[.54,.25],[.27,.27],.05,.9],[[.67,.25],[.86,.25],.05,.9],[[.62,.42],[.64,.64],.07,.7],[[.3,.5],[.08,.92],.13,.7],[[.9,.34],[.88,.55],.09,.6],[[.55,.72],[.52,.95],.05,.6]],
  wangxizhi:[[[.52,.25],[.3,.33],[.12,.33],.09,1],[[.3,.17],[.05,.32],.1,.6],[[.68,.24],[.95,.18],.09,.6],[[.35,.45],[.12,.66],.1,.7],[[.9,.45],[.97,.68],.09,.8]],
  huoqubing:[[[.52,.15],[.3,.15],[.02,.13],.1,1],[[.32,.66],[.02,.64],.09,1],[[.4,.85],[.04,.95],.09,.7],[[.7,.8],[.97,.82],.06,.4]],
  xiangyu:[[[.47,.065],[.29,.06],[.11,.14],.076,.55],[[.34,.23],[.16,.21],[.025,.31],.095,.64],[[.24,.44],[.06,.59],.138,.38]],
  mulan:[[[.57,.16],[.34,.21],[.028,.24],.08,1.08],[[.61,.085],[.35,.055],[.06,.064],.05,.89],[[.51,.26],[.26,.33],[.035,.48],.102,.86],[[.37,.62],[.055,.69],.11,.57]],
  lianpo:[[[.57,.17],[.34,.08],[.06,.17],.105,.86],[[.73,.41],[.84,.49],[.97,.52],.08,.58],[[.31,.43],[.06,.31],.105,.55]],
  damo:[[[.55,.32],[.4,.2],[.22,.22],.13,1],[[.85,.74],[.94,.5],.09,.9],[[.1,.52],[.03,.36],.08,.9],[[.2,.78],[.02,.95],.08,.9],[[.8,.8],[.97,.92],.08,.8]],
  luzhishen:[[[.34,.27],[.19,.24],[.03,.19],.073,.38],[[.45,.59],[.20,.66],[.04,.72],.10,.32]],
  peimin:[[[.65,.23],[.46,.17],[.16,.28],.088,.75],[[.36,.34],[.13,.33],[.04,.39],.08,.65],[[.39,.66],[.04,.77],.13,.59]],
  caocao:[[[.53,.34],[.555,.44],.064,.32],[[.27,.46],[.06,.66],.09,.28],[[.2,.74],[.04,.8],.12,.38]],
  jingke:[[[.62,.084],[.39,.117],[.21,.08],.083,.71],[[.51,.24],[.31,.3],[.02,.18],.11,.83],[[.38,.35],[.11,.43],[.014,.53],.09,.65]],
  zsf:[[[.42,.2],[.25,.32],[.06,.42],.1,1],[[.38,.12],[.14,.18],.05,1],[[.46,.3],[.42,.5],.07,.7],[[.32,.6],[.03,.66],.12,1],[[.4,.88],[.08,.97],.1,.9]]};
 const {sin,cos,exp,hypot,min,max,PI}=Math,N=30,M=N+1,W=640,ID=['WindS','WindC','Wind2S','Wind2C','Body'].map(k=>'Param'+k);
 function model(key,source){
  const n=M*M,V=[],uv=[],idx=[],acc=[0,1,2,3,4].map(()=>new Float64Array(n*2)),tot=new Float64Array(n).fill(1e-3);
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){V.push(i/N-.5,.5-j/N);uv.push(i/N,j/N)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*M+i;idx.push(a,a+M,a+1,a+1,a+M,a+M+1)}
  S[key].forEach((s,j)=>{const P=s.slice(0,-2),[r,amp]=s.slice(-2),L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
   const all=L[L.length-1],A=.045*amp*min(1.25,all/.4+.35);
   for(let v=0;v<n;v++){const x=uv[v*2],y=uv[v*2+1];let best=9,T=0,dx=0,dy=0;
    for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],bx=P[i][0]-ax,by=P[i][1]-ay,d=hypot(bx,by),u=max(0,min(1,((x-ax)*bx+(y-ay)*by)/d/d)),q=hypot(x-ax-u*bx,y-ay-u*by);if(q<best){best=q;T=(L[i-1]+u*(L[i]-L[i-1]))/all;dx=-by/d;dy=bx/d}}
    const w=exp(-((best/r)**2)),e=w*w*T**1.6*A,p=2.4*T+.9*j,q=4.2*T+1.7*j;tot[v]+=w;
    [cos(p),-sin(p),.42*cos(q),-.42*sin(q)].forEach((c,k)=>{acc[k][v*2]+=e*c*dx;acc[k][v*2+1]+=e*c*(dy+.35)})}});
  for(let v=0;v<n;v++){for(let k=0;k<4;k++){acc[k][v*2]/=tot[v];acc[k][v*2+1]/=-tot[v]}
   const x=uv[v*2],y=uv[v*2+1];acc[4][v*2]=(x-.55)*.012*exp(-(((y-.62)/.22)**2));acc[4][v*2+1]=.0085*max(0,min(1,(1-y)/.55))**.8}
  const f=[a=>sin(a),a=>cos(a),a=>sin(2*a),a=>cos(2*a),a=>sin(a-.6)];
  return {version:1,name:key,canvas:{width:W,height:W},parameters:ID.map(id=>({id,min:-1,max:1,default:0})),textures:[{source}],
   parts:[{id:'body',color:[1,1,1,1],width:W,height:W,transform:{x:0,y:0},order:0,texture:{index:0,uv:{x:0,y:0,width:1,height:1}},mesh:{vertices:V,uvs:uv,indices:idx},
    warps:ID.map((parameter,k)=>({parameter,keyforms:[-1,1].map(value=>({value,offsets:Array.from(acc[k],o=>o*value)}))}))}],
   loops:{Idle:[{description:'idle',duration:4,fadeIn:0,fadeOut:0,curves:ID.map((parameter,k)=>({parameter,interpolation:'linear',keys:Array.from({length:33},(_,i)=>[i/8,f[k](i/16*PI)])}))}]}}}
 let lib=null,off=false;const live=new Map();
 const engine=()=>lib||(lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src='./art105/iki.js';s.onload=()=>self.IKI105?ok(self.IKI105):no(Error('iki'));s.onerror=()=>{lib=null;no(Error('iki'))};document.head.appendChild(s)}));
 const still=()=>off||!/^https?:$/.test(location.protocol)||typeof WebGL2RenderingContext==='undefined'||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const keyOf=src=>/art105\/face\/(\w+)\.webp/.exec(Art105.orig(src))?.[1];
 const srcOf=el=>/url\(["']?([^"')]+)/.exec(el.style.backgroundImage)?.[1]||'';
 const file=k=>'./art105/face/'+k+'.webp';
 // 图还没下载好就先下载，拿到再换上
 async function image(k){if(Art105.host)await Art105.pack('por');return Art105.now(file(k))}
 // 引擎只收写在里面的图
 const uri=async src=>{const r=await fetch(src);if(!r.ok)throw Error('image');const b=await r.blob();return new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).replace(/^data:[^;,]*/,'data:image/webp'));f.onerror=no;f.readAsDataURL(b)})};
 async function start(k){
  const c=document.createElement('canvas');c.className='live105';c.setAttribute('aria-hidden','true');const o={k,c,ready:false,used:performance.now()};live.set(k,o);
  // 最多同时两位，多的先收起来
  if(live.size>2){const [old]=[...live.values()].filter(x=>x!==o).sort((a,b)=>a.used-b.used);drop(old)}
  try{const [E,src]=await Promise.all([engine(),image(k)]);if(live.get(k)!==o)return;
   const m=E.loadIkiModel(JSON.stringify(model(k,await uri(src))));o.p=new E.IkiPlayer(c);const r=await o.p.load(m);if(r.failedTextures.length)throw Error('texture');
   if(live.get(k)!==o){o.p.destroy();return}
   o.m=new E.IkiMotion(m,i=>o.p.getParameter(i),(i,v)=>o.p.setParameter(i,v));o.m.update(0);c.addEventListener('webglcontextlost',()=>drop(o));o.ready=true;scan()}
  catch(e){drop(o);if(++fails>2)off=true}}
 let fails=0;
 function drop(o){if(!o)return;if(live.get(o.k)===o)live.delete(o.k);o.ready=false;const h=o.c.parentElement;o.c.remove();h?.classList.remove('lv105');try{o.p?.destroy()}catch(_){}}
 function fit(el,c){const s=getComputedStyle(el);c.style.objectPosition=s.backgroundPosition.split(',')[0];c.style.objectFit=/cover/.test(s.backgroundSize)?'cover':'contain'}
 function scan(){
  const list=[...document.querySelectorAll('#ui .portrait,#ui .vst.on .vst-img')];let n=0;
  for(const el of list){const src=srcOf(el),k=keyOf(src);if(!k||!S[k])continue;
   if(Art105.host&&src===file(k)&&!el.wait105){el.wait105=true;image(k).then(u=>{if(u!==src)el.style.backgroundImage='url('+u+')'},()=>{})}
   if(still()||n>=2)continue;n++;const o=live.get(k);if(!o){start(k);continue}o.used=performance.now();
   if(o.ready&&o.c.parentElement!==el){o.c.parentElement?.classList.remove('lv105');fit(el,o.c);el.appendChild(o.c);el.classList.add('lv105');draw(o)}}
  if(list.length&&!raf)raf=requestAnimationFrame(loop)}
 let raf=0,last=0;
 function draw(o){try{o.m.update(performance.now());o.p.renderFrame()}catch(_){drop(o)}}
 function loop(t){raf=0;let any=false;
  for(const o of [...live.values()]){if(o.ready&&o.c.isConnected){any=true;if(t-last>=30&&!document.hidden)draw(o)}else if(o.ready&&t-o.used>15000)drop(o)}
  if(t-last>=30)last=t;if(any||live.size)raf=requestAnimationFrame(loop)}
 // 一段旧梦里有两位时，两位都站出来
 function pair(el){const p=el.querySelector('.panel.book .portrait,.hd105 .portrait'),names=/江 湖 旧 梦[^]*?<h2>([^<]+)</.exec(el.innerHTML)?.[1]?.split(' · ');if(!p||!names||names.length<2)return;const u=faceFor(names[1].trim());if(!u||srcOf(p)===u)return;const q=p.cloneNode();q.classList.add('two105');q.style.backgroundImage='url('+u+')';p.classList.add('one105');p.after(q)}
 {const f=setUI;setUI=function(){const el=f.apply(this,arguments);try{if(el?.querySelector?.('.portrait'))pair(el);scan()}catch(e){wlErr(e,'live105')}return el}}
 new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1&&!n.classList.contains('live105')&&(n.matches('.portrait,.vst,.vst-img,.vnlayer')||n.querySelector?.('.portrait,.vst'))){try{scan()}catch(e){wlErr(e,'live105')}return}}).observe(document.getElementById('ui'),{childList:true,subtree:true});
 return {scan,model,keys:Object.keys(S),state:()=>({off,fails,live:[...live.values()].map(o=>[o.k,o.ready,o.c.isConnected])})}
})();
