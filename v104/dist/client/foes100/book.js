(()=>{
 'use strict';
 const $=key=>document.querySelector(key),cv=$('#mat'),g=cv.getContext('2d');
 const M=Motion100,F=Foes100,all=F.names.map((_,i)=>i),params=new URLSearchParams(location.search);
 const groups=[['首领',[16,8,4,17]],['第四幕',all.slice(0,9)],['第五幕',all.slice(9,18)],['小怪',all.slice(18,36)],['奇遇',all.slice(36)]];
 let id=params.has('id')&&all.includes(+params.get('id'))?+params.get('id'):16;
 let group=groups.findIndex(([,ids])=>ids.includes(id)),act=0,u=0,last=0,clock=0,speed=1,mode=0,finished=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  $('#cycle').textContent='播放方式 · '+['单次','单招循环','依次播放'][mode]
 }
 function choose(n,manual=false){
  const names=M.list(id);act=(n+names.length)%names.length;u=0;finished=false;
  $('#current').textContent=names[act];$('#counter').textContent=(act+1)+' / '+names.length+' 式';
  press('#moves',act);
  if(manual)play(true)
  scroll($('#moves'),$('#moves').children[act])
 }
 function select(i,opening=false){
  id=i;
  document.documentElement.style.setProperty('--tone',F.colors[id]);
  $('h1').textContent=F.names[id];
  $('#which').textContent=(F.act(id)===4?'第四幕':'第五幕')+'　·　'+F.place(id)+'　·　'+F.rank(id);
  cv.setAttribute('aria-label',F.names[id]+'动作演示');
  F.image(id);M.warm(id);
  const names=M.list(id),box=$('#moves');box.replaceChildren();
  names.forEach((name,j)=>button(box,name,()=>choose(j,true)));
  press('#roster',groups[group][1].indexOf(i));cycle(0);
  choose(opening&&params.has('move')&&names[+params.get('move')]?+params.get('move'):0);
  if(opening&&params.get('loop')==='1')cycle(1);
  if(!opening){play(true);history.replaceState(null,'','?id='+id)}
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
  if(playing&&ready){
   clock+=delta*speed;u+=delta*speed/(act===0?4.5:M.seconds(id,act)*1.18+.28);
   if(u>=1){
    if(mode===2)choose(act+1);
    else if(mode===1||act===0)u=0;
    else{u=1;finished=true;play(false)}
   }
  }
  if(finished)clock+=delta*.6;
  $('#scrub').value=Math.round(1000*u);
  if(W&&H){
   const size=Math.min(W*.73,H*.73),R=size*.608,c=F.colors[id],cx=W/2,cy=H*.515;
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
   const opt=finished?M.preview(id,0,0,phase):M.preview(id,act,u,phase);
   Ink104.demo(g,id,cx,cy,size,clock,opt);
   if(!F.draw(g,id,cx,cy+size*.51,size,clock,opt)){
    g.fillStyle='#e3d2af';g.textAlign='center';g.font='16px sans-serif';g.fillText(main.complete?'图像暂不可用':'正在载入…',cx,cy)
   }
  }
  requestAnimationFrame(mat)
 }
 groups.forEach(([name],n)=>button($('#filters'),name,()=>roster(n)));
 roster(group,true);play(playing);
 cv.onclick=$('#play').onclick=()=>play(!playing);
 $('#speed').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;$('#speed').textContent=speed+'×'};
 $('#cycle').onclick=()=>{cycle((mode+1)%3);play(true)};
 $('#scrub').oninput=e=>{finished=false;play(false);u=+e.target.value/1000};
 document.addEventListener('keydown',e=>{
  if(e.target=== $('#scrub'))return;
  if(e.code==='Space'&&e.target===document.body){e.preventDefault();play(!playing)}
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();choose(act+(e.code==='ArrowRight'?1:-1),true)}
 });
 requestAnimationFrame(mat)
})();
