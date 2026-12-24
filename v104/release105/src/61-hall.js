// 从名册、选武功和对话进入时，使用同一位传授者的画像。
{const base107=showCodex;showCodex=function(){
 const r=base107.apply(this,arguments),box=UI.querySelector('.cdxp');
 if(!box||!box.querySelector)return r;
 if(CDX_TAB==='hl'){
  const title=box.querySelector('h2');if(title)title.textContent='群侠谱';
  box.querySelector('.pb105')?.remove();
  Hall107.mount(box.querySelector('.masters107'),(img,src)=>Art105.load(img,src))
 }else if(CDX_TAB==='sk'){
  const keys=Object.keys(SK);box.querySelectorAll('.cdxg .cg').forEach((c,i)=>{
   const h=Hall107.byKey[keys[i]],icon=c.querySelector('.cgi');
   if(!h||!icon||c.classList.contains('lock'))return;
   const im=new Image();im.onload=()=>{icon.textContent='';icon.classList.add('hface107');icon.style.backgroundImage='url('+im.src+')'};
   Art105.load(im,Hall107.file(h))
  })
 }
 return r
}}
{const card107=cardHtml;cardHtml=function(o){
 const html=card107.apply(this,arguments),v=Smart105.ctx?.[o.i],h=v&&v.t!=='stat'&&v.t!=='fuse'&&Hall107.byKey[v.k];
 if(!h||!o.seal||!String(o.name).includes(h.skill))return html;
 return html.replace(/<div class="art"[^>]*>[\s\S]*?<\/div><div class="tb">/,()=>'<div class="art"><span class="hero107" style="--tone107:'+h.c+'"><img alt="'+h.name+'" src="'+Art105.now(Hall107.file(h))+'"></span></div><div class="tb">')
}}

