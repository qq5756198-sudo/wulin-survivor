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
// ================= V127：谁的武功，牌面上写清楚 =================
// 一门武功一张画像、一条题签；合招把两个人都画上；扳手是历飞雨自己的。没有画像的列表里，名字跟在武功名后面。
const Who127=(()=>{
 const me={id:'feiyu',name:'历飞雨',seal:'雨',c:'#d8523a'};
 // 画像里脸的位置（横向百分比）：px 单人牌用，fx 两人各占半边时用
 const PX={xiangyu:54,mulan:64,zhaoyun:60,huoqubing:60,libai:70,gongsun:64,wangxizhi:54,baogong:56,zhangfei:56,lianpo:72,caocao:44,jingke:60,peimin:62,damo:56,luzhishen:46,zsf:50,feiyu:58};
 const FX={xiangyu:56,mulan:74,zhaoyun:69,huoqubing:65,libai:78,gongsun:74,wangxizhi:57,baogong:61,zhangfei:63,lianpo:77,caocao:51,jingke:73,peimin:78,damo:62,luzhishen:54,zsf:55,feiyu:64};
 const file=h=>h===me?'./art105/hero-bust.webp':Hall107.file(h);
 const of=k=>{const f=FUSE[k];if(f)return of(f.a).concat(of(f.b));const h=k==='wrench'?me:Hall107.byKey[k];return h?[h]:[]};
 const names=k=>of(k).map(h=>h.name),line=k=>names(k).join('、');
 const tag=k=>{const n=names(k);return n.length?'<em class="who127">'+n.join('<i>×</i>')+'</em>':''};
 const byName=n=>Object.keys(SK).find(k=>SK[k].n===n);
 // 这张牌讲的是哪门武功：升级、合招、化境、变招、秘籍都认得
 const key=(o,v)=>{const n=String(o.name||''),t=/^变招 · /.test(n)?/^(.+?) · 五重/.exec(o.tag||'')?.[1]:/^(?:来路不明的)?秘籍(?:残页)? · (.+)$/.exec(n)?.[1];return t?byName(t):Moves110.match(n,v)};
 const slip=(h,c='')=>'<span class="slip127'+c+'"><b>'+h.name+'</b><i aria-hidden="true">'+h.seal+'</i></span>';
 const pic=(h,c='')=>'<span class="hero107'+c+'" style="--tone107:'+h.c+';--px126:'+PX[h.id]+'%;--fx127:'+FX[h.id]+'%"><img alt="" src="'+Art105.now(file(h))+'"></span>';
 // 牌左边那一块：画像、题签、武功图标
 function art(k){const hs=of(k),stamp=Moves110.html(k);if(!hs.length||!stamp)return '';
  return hs.length>1?'<div class="art duo127">'+pic(hs[0],' a')+pic(hs[1],' b')+slip(hs[0])+slip(hs[1],' b')+stamp+'</div>':'<div class="art">'+pic(hs[0])+slip(hs[0])+stamp+'</div>'}
 return {me,of,names,line,tag,byName,key,slip,pic,art}
})();
{const card107=cardHtml;cardHtml=function(o){
 const key=o.seal?Who127.key(o,Smart105.ctx?.[o.i]):null,v=key&&/^变招 · (.+?)(?: · (.+))?$/.exec(o.name);
 // 五重变招：标题写招名，哪一类变化写在小字里
 let html=card107.call(this,v?{...o,name:v[1],tag:'变招'+(v[2]?' · '+v[2]:'')}:o);if(!key)return html;
 // 手机横着放、点开看全部时文字会顶到画像上，竖签收起来，人名改写在小字里
 html=html.replace(/(<div class="kind">[^<]*)(<\/div>)/,(m,a,b)=>a+'<em class="in127" aria-hidden="true">'+Who127.names(key).join(' × ')+'</em>'+b);
 const art=Who127.art(key),stamp=art?'':Moves110.html(key);if(!art&&!stamp)return html;
 return html.replace(/<div class="art"[^>]*>[\s\S]*?<\/div><div class="tb">/,()=>(art||'<div class="art"><span class="only110">'+stamp+'</span></div>')+'<div class="tb">')
}}
