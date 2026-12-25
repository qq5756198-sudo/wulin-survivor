(()=>{
 'use strict';
 const $=key=>document.querySelector(key),cv=$('#mat'),g=cv.getContext('2d');
 const M=Motion100,F=Foes100,all=F.names.map((_,i)=>i),params=new URLSearchParams(location.search);
 const groups=[['首领',[16,8,4,17]],['第四幕',all.slice(0,9)],['第五幕',all.slice(9,18)],['小怪',all.slice(18,36)],['奇遇',all.slice(36)]];
 let id=params.has('id')&&all.includes(+params.get('id'))?+params.get('id'):16;
 let group=groups.findIndex(([,ids])=>ids.includes(id)),act=0,u=0,last=0,clock=0,speed=1,mode=0,finished=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 // 实战节奏模式限定在图鉴内。四个阶段共享一条时间轴，暂停和拖动不会穿过边界。
 let segment111=0,round111=0;
 const demos111={4:[[12,7,8,2],[13,5,10,2]],8:[[13,6,8,4],[12,9,10,5],[17,9,12,0]],16:[[12,6,9,0],[18,7,8,0],[20,5,3,10]],17:[[15,9,13,0],[18,6,8,4],[13,0,10,0]]};
 const strike111=()=>demos111[id]?.[round111%demos111[id].length]||[M.tiny(id)?2:10,0,'a',0];
 function step111(next){
  segment111=next;
  if(next===0)round111++;
  choose(next===0?0:next===1?1:strike111()[0]);
 }
 function preview111(phase){
   const opt=M.preview(id,act,u,phase);
   if(mode!==3)return opt;
   const ramp=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
   opt.live=true;opt.showcase=false;opt.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(segment111===1)opt.move=ramp(u*4)*ramp((1-u)*4);
   if(segment111===2){
    const [action,pre,peak,follow]=strike111(),p=u<.5?u*2:2*u-1;
    opt.wind=u<.5?ramp(p*1.65):0;opt.cast=u<.5?0:1-ramp((p-.24)/.76);
    opt.u=u<.5?p*.43:u;
    opt.lock=u<.88;opt.cel=Motion111.exposure(id,{pre,peak,follow},u,.74,opt.reduced)
   }
   return opt
 }
 const scroll=(box,el)=>{
  if(!el)return;
  if(el.offsetTop+el.offsetHeight-box.offsetTop>box.scrollTop+box.clientHeight||el.offsetTop-box.offsetTop<box.scrollTop){
   box.scrollTop=el.offsetTop-box.offsetTop-box.clientHeight*.44
  }
  if(el.offsetLeft+el.offsetWidth-box.offsetLeft>box.scrollLeft+box.clientWidth||el.offsetLeft-box.offsetLeft<box.scrollLeft)box.scrollLeft=el.offsetLeft-box.offsetLeft-box.clientWidth*.37
 };
 function button(el,text,fn,aria){
  const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;if(aria)b.setAttribute('aria-label',aria);el.append(b);return b
 }
 function press(box,n){[...$(box).children].forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))}
 function play(on){
  if(on&&finished){u=0;finished=false}
  playing=on;$('#play').textContent=on?'暂停':finished?'重播':'播放'
 }
 function cycle(n){
  mode=n;
  $('#cycle').setAttribute('aria-pressed',String(mode!==0));
  $('#cycle').textContent='播放方式 · '+['单次','单招循环','依次播放','实战节奏'][mode]
 }
 function choose(n,manual=false){
  if(manual&&mode===3)cycle(0);
  const names=M.list(id);act=(n+names.length)%names.length;u=0;finished=false;
  $('#current').textContent=names[act];$('#counter').textContent=(act+1)+' / '+names.length+' 式';
  press('#moves',act);
  if(manual)play(true)
  scroll($('#moves'),$('#moves').children[act])
 }
 // 立绘按需加载；手机也能近看白昼的眼神，不占战斗区域。
 const face111=document.createElement('button');
 face111.id='face111';face111.textContent='立绘';face111.setAttribute('aria-label','查看白昼议长立绘');face111.setAttribute('aria-haspopup','dialog');
 $('h1').parentElement.append(face111);
 const closeUp111=document.createElement('dialog');
 closeUp111.id='closeUp111';closeUp111.setAttribute('aria-label','白昼议长立绘');
 closeUp111.innerHTML='<span role="status">正在载入…</span><button aria-label="关闭立绘" autofocus>×</button>';
 document.body.append(closeUp111);
 const open111=()=>{
   if(id!==16||closeUp111.open)return;
   if(!closeUp111.querySelector('img')){
    const photo=new Image(),info=closeUp111.querySelector('span');
    photo.alt='白昼议长';photo.hidden=true;photo.art105=true;
    const fail=()=>{info.textContent='立绘加载失败，关闭后可重试';photo.remove()};
    photo.onload=()=>{photo.hidden=false;info.hidden=true};
    info.hidden=false;info.textContent='正在载入…';closeUp111.append(photo);
    if(typeof Art105!=='undefined')Art105.load(photo,'./art105/face/baizhou.webp',fail);
    else{photo.onerror=fail;photo.src='./seat79-0.webp'}
   }
   closeUp111.showModal()
 };
 closeUp111.onclick=()=>closeUp111.close();
 closeUp111.onclose=()=>{
  if(params.has('portrait')){params.delete('portrait');history.replaceState(null,'','?'+params)}
 };
 face111.onclick=open111;
 function select(i,opening=false){
  id=i;document.documentElement.classList.toggle("eclipse111",id===16);
  document.documentElement.style.setProperty('--tone',F.colors[id]);
  $('h1').textContent=F.names[id];
  $('#which').textContent=(F.act(id)===4?'第四幕':'第五幕')+'　·　'+F.place(id)+'　·　'+F.rank(id);
  cv.setAttribute('aria-label',F.names[id]+'动作演示');
  F.image(id);M.warm(id);
  const names=M.list(id),box=$('#moves');box.replaceChildren();
  names.forEach((name,j)=>button(box,name,()=>choose(j,true)));
  const demo=opening?params.get("demo")==="1":mode===3;
  press('#roster',groups[group][1].indexOf(i));cycle(0);
  choose(opening&&params.has('move')&&names[+params.get('move')]?+params.get('move'):0);
  if(opening&&params.get('loop')==='1')cycle(1);
  if(demo){cycle(3);round111=-1;step111(0)}
  if(!opening){play(true);history.replaceState(null,'','?id='+id+(demo?'&demo=1':''))}
 }
 function roster(n,opening=false){
  const ids=groups[n][1],box=$('#roster');
  group=n;press('#filters',n);box.replaceChildren();
  for(const i of ids){
   const b=button(box,'',()=>select(i),F.names[i]);
   const pic=document.createElement('img');if(typeof Art105==='undefined')pic.src=F.file(i);else Art105.load(pic,F.file(i));pic.alt='';pic.loading='lazy';pic.decoding='async';
   const word=document.createElement('b');word.textContent=F.names[i];
   const meta=document.createElement('small');meta.textContent=F.rank(i)+' · '+M.list(i).length+' 式';word.append(meta);b.append(pic,word)
  }
  select(opening?id:ids[0],opening);scroll(box,box.children[ids.indexOf(id)])
 }
 function mat(now){
  const delta=Math.min(.055,(now-last)/1000);last=now;
  const W=cv.clientWidth,H=cv.clientHeight,r=Math.min(devicePixelRatio||1,2.5,1550/Math.max(W,H));
  if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
  const main=F.image(id),ready=main.complete&&main.naturalWidth;
  if(playing&&ready&&!closeUp111.open){
   clock+=delta*speed;u+=delta*speed/(mode===3?(segment111===0?1.72:segment111===1?1.24:id===8?1.68:1.34):act===0?4.5:M.seconds(id,act)*1.18+.28);
   if(u>=1){
    if(mode===3)step111((segment111+1)%3);else if(mode===2)choose(act+1);
    else if(mode===1||act===0)u=0;
    else{u=1;finished=true;play(false)}
   }
  }
  if(finished)clock+=delta*.6;
  $('#scrub').value=Math.round(1000*u);
  if(W&&H){
   const size=Math.min(W,H)*(id===16?.773:.73),R=size*(id===16?.577:.608),c=F.colors[id],cx=W/2,cy=H*.515;
   g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
   g.save();g.translate(cx,cy);
   g.strokeStyle=c;g.lineWidth=1;
   for(const [radius,opacity] of [[1,.24],[1.025,.17],[.84,.14],[1.08,.08]]){
    g.globalAlpha=opacity;g.beginPath();g.arc(0,0,R*radius,0,Math.PI*2);g.stroke()
   }
   g.rotate(clock*.028);
   for(let j=0;j<96;j++){
    g.rotate(Math.PI/48);g.globalAlpha=j%8===0?.64:.24;g.beginPath();g.moveTo(0,-R);g.lineTo(0,-R*(j%8===0?.9:.965));g.stroke()
   }
   g.restore();
   for(let j=0;j<35;j++){
    const y=(.618*j+clock*.069)%1;
    g.fillStyle=c;g.globalAlpha=.52*Math.sin(Math.PI*y);
    g.fillRect((j*91.783)%W+5*Math.sin(j*74+y*6),H*(1-y),1+j%2,1+j%2)
   }
   g.globalAlpha=1;
   const phase=id===16||id===17?(act>=20&&act<24||act>=32?3:act>=16&&act<20||act>=26&&act<32?2:1):1;
   const opt=finished?M.preview(id,0,0,phase):preview111(phase);
   opt.gallery=true;if(id===16&&mode===3)opt.phase=1+round111%3;
   Ink104.demo(g,id,cx,cy,size,clock,opt);
   if(!F.draw(g,id,cx,cy+size*.51,size,clock,opt)){
    g.fillStyle='#e3d2af';g.textAlign='center';g.font='16px sans-serif';g.fillText(main.complete?'图像暂不可用':'正在载入…',cx,cy)
   }
  }
  requestAnimationFrame(mat)
 }
 groups.forEach(([name],n)=>button($('#filters'),name,()=>roster(n)));
 roster(group,true);play(playing);if(params.get("portrait")==="1")open111();
 cv.onclick=$('#play').onclick=()=>play(!playing);
 $('#speed').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;$('#speed').textContent=speed+'×'};
 $('#cycle').onclick=()=>{cycle((mode+1)%4);if(mode===3){round111=-1;step111(0)}play(true)};
 $('#scrub').oninput=e=>{finished=false;play(false);u=+e.target.value/1000};
 document.addEventListener('keydown',e=>{
  if(closeUp111.open||e.target=== $('#scrub'))return;
  if(e.code==='Space'&&e.target===document.body){e.preventDefault();play(!playing)}
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();choose(act+(e.code==='ArrowRight'?1:-1),true)}
 });
 requestAnimationFrame(mat)
})();
