// 开场画卷。故事页只负责读对白，不生成敌人，不扣除战斗时间。
const Prologue115=(()=>{
 const camp=11, total=PROLOGUE.length, seen=new WeakMap();
 const nextArt=(i)=>img105('intro115/'+PROLOGUE[i].art);
 const warm=i=>{if(i>=0&&i<total&&typeof Image!=='undefined')nextArt(i)};
 const ready=()=>!labMode98&&!read77().intro115;
 // 仅解码当前和下两幅。资源包失败时仍可读完对白或直接跳过。
 function scene(win,cover,i){
  const picture=nextArt(i);
  function mount(){
   if(!win.isConnected||win.lastElementChild!==cover||!picture.naturalWidth)return;
   cover.style.backgroundImage='url("'+picture.src+'")';
   cover.classList.add('lit115');
   const last=cover.previousElementSibling;
   if(!REDUCED&&cover.animate&&last&&!last.classList.contains('art115-'+PROLOGUE[i].art)){
    const slide=cover.animate([{clipPath:'polygon(0 0,2% 0,-45% 100%,0 100%)'},{clipPath:'polygon(0 0,146% 0,100% 100%,0 100%)'}],{duration:i===12?160:265,easing:'cubic-bezier(.15,.68,.28,1)'});
    slide.onfinish=()=>last.remove()
   }else if(last)last.remove();
  }
  if(picture.complete&&picture.naturalWidth)mount();
  else picture.addEventListener('load',mount,{once:true});
  let n=0,previous=PROLOGUE[i].art;
  for(let j=i+1;j<total&&n<2;j++)if(PROLOGUE[j].art!==previous){previous=PROLOGUE[j].art;warm(j);n++}
 }
 function present(from,until,exit){
  const owner=run, panel=document.createElement('section');
  const offset=from===camp&&!seen.has(owner)?camp:0;
  let i=from,closed=false;
  state='story';clearUI();
  panel.className='layer vnlayer film115';panel.setAttribute('aria-label','地球不卖 · 序章');
  panel.innerHTML='<div class="window115" aria-hidden="true"></div><div class="shade115"></div>'+
    '<div class="cap115"><span class="loc115"></span><span class="count115"></span><button type="button" class="pass115">跳过剧情</button></div>'+
    '<div class="lines115" aria-live="polite" aria-atomic="true"><div class="speaker115"><b></b><span></span></div><div class="text115"></div></div>'+
    '<div class="foot115"><button type="button" class="back115">‹ 上一句</button><div class="meter115" aria-hidden="true"><i></i></div><button type="button" class="next115"></button></div>';
  UI.appendChild(panel);
  const one=s=>panel.querySelector(s),prev=one('.back115'),forward=one('.next115'),pass=one('.pass115'),win=one('.window115');
  const alive=()=>!closed&&owner===run&&panel.isConnected;
  function render(sound){
   const v=PROLOGUE[i],cast=CAST[v.who];
   panel.dataset.line=i+1;
   panel.style.setProperty('--accent115',cast?.[1]||'#ffcb75');
   one('.loc115').textContent=v.place;
   one('.count115').textContent=String(i+1-offset).padStart(2,'0')+' / '+(total-offset);
   one('.speaker115 b').textContent=v.who;
   one('.speaker115 span').textContent=v.role;
   one('.text115').textContent=v.t;
   one('.meter115 i').style.width=((i+1-offset)*100/(total-offset))+'%';
   prev.disabled=i===from;
   forward.textContent=i===total-1?'替他出战  ›':i===camp-1?'准备迎战  ›':'继续  ›';
   const art=document.createElement('div');
   art.className='plate115 art115-'+v.art+' shot115-'+(i+1);
   // 慢网下保留已就绪的上一幅，晚到的图不能覆盖新镜头。
   const last=win.querySelector('.lit115:last-child')||win.querySelector('.lit115');
   if(last)win.replaceChildren(last,art);else win.replaceChildren(art);
   scene(win,art,i);
   if(!REDUCED&&art.animate){
    const txt=one('.lines115');
    txt.getAnimations().forEach(a=>a.cancel());
    txt.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:165,easing:'ease-out'});
   }
   if(sound&&v.cue)sfx(v.cue)
  }
  function finish(skip){
   if(!alive())return;
   closed=true;panel.remove();uiKey=null;
   exit(skip)
  }
  function go(by){
   if(!alive()||i+by<from)return;
   if(i+by>=until)return finish(false);
   i+=by;render(by>0);
   if(prev.disabled&&document.activeElement===prev)forward.focus({preventScroll:true})
  }
  panel.onclick=e=>{
   const button=e.target.closest('button');
   if(button===pass)return finish(true);
   go(button===prev?-1:1)
  };
  uiKey=e=>{
   if(!alive()||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
   const k=e.code;
   if(k==='Escape'){e.preventDefault();return finish(true)}
   if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();return go(k==='ArrowLeft'?-1:1)}
   if(['Enter','NumpadEnter','Space'].includes(k)){
    e.preventDefault();keys[k]=false;
    if(e.target===pass)return finish(true);
    go(e.target===prev?-1:1)
   }
  };
  render(true);
  forward.focus({preventScroll:true});
 }
 function begin(){
  present(0,camp,skip=>{
   seen.set(run,skip?'skip':'read');
   patch77({intro78:true,intro115:true});showMap()
  })
 }
 function finish(go){
  const status=seen.get(run);
  if(status==='skip'){seen.delete(run);return go()}
  present(camp,total,()=>{seen.delete(run);go()})
 }
 return {begin,finish,warm,ready,camp}
})();

