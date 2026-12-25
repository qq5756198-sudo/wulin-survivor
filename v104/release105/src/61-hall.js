// 从名册、选武功和对话进入时，使用同一位传授者的画像。
{const base107=showCodex;showCodex=function(){
 const r=base107.apply(this,arguments),box=UI.querySelector('.cdxp');
 if(!box||!box.querySelector)return r;
 if(CDX_TAB==='hl'){
  const title=box.querySelector('h2');if(title)title.textContent='群侠谱';
  box.querySelector('.pb105')?.remove();
  Hall107.mount(box.querySelector('.masters107'),(img,src)=>Art105.load(img,src),null,Moves110.html)
 }else if(CDX_TAB==='sk'){
  const keys=Object.keys(SK);box.querySelectorAll('.cdxg .cg').forEach((c,i)=>{
   const icon=c.querySelector('.cgi');
   if(!icon||c.classList.contains('lock'))return;
   const art=Moves110.html(keys[i]);if(art){icon.classList.add('ink110');icon.innerHTML=art}
  })
 }
 return r
}}
{const card107=cardHtml;cardHtml=function(o){
 const html=card107.apply(this,arguments);
 if(!o.seal)return html;
 const key=Moves110.match(o.name,Smart105.ctx?.[o.i]);if(!key)return html;
 const h=Hall107.byKey[key],stamp=Moves110.html(key);if(!stamp)return html;
 const art=h?'<span class="hero107" style="--tone107:'+h.c+'"><img alt="'+h.name+'" src="'+Art105.now(Hall107.file(h))+'">'+stamp+'</span>':'<span class="only110">'+stamp+'</span>';
 return html.replace(/<div class="art"[^>]*>[\s\S]*?<\/div><div class="tb">/,()=>'<div class="art">'+art+'</div><div class="tb">')
}}
