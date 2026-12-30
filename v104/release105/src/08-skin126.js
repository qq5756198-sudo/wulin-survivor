// ================= V126：黑漆描金 · 图标和边框从哪里取 =================
// 图标都是 bake/lacquer126 里铸好的鎏金浮雕；武功和几样药用游戏里画好的彩图。这里只管“谁用哪张”。
const Skin126=(()=>{
 const N=/*ICONS126*/{},dir='./art105/ic126/',has=n=>typeof n==='string'&&Object.prototype.hasOwnProperty.call(N,n);
 const url=n=>Art105.now(dir+N[n]+'.webp');
 const svg=(n,c)=>has(n)?'<svg class="i105 i126'+(c?' '+c:'')+'" viewBox="0 0 1 1" aria-hidden="true" style="background-image:url('+url(n)+')"></svg>':'';
 // 遗物：先按编号找，再用它自己写明的图形，最后才按单字找
 const relicIcon=id=>{const r=RELICS[id];return has('r-'+id)?'r-'+id:has(r?.icon)?r.icon:has(ICG[r?.ic])?ICG[r.ic]:'swap-bag'};
 const seal=(n,cls,more)=>'<div class="seal ico '+(cls||'')+'"'+(more||'')+' style="--ic:url('+url(n)+');background-image:url('+url(n)+')"></div>';
 const relic=id=>seal(relicIcon(id),'gold',' data-gr="'+grade105(id)+'"');
 const skill=k=>seal(has('m-'+k)?'m-'+k:has(ICK[k])?ICK[k]:'crossed-swords','pic126');
 const byGlyph=g=>Object.keys(SK).find(k=>SK[k].ic===g);
 const SHOP={shop_pill:'p-jar-red',shop_salve:'p-jar-green',shop_page:'p-scroll'};
 const goods=(k,cls,fb)=>{const n=SHOP[k]||(k==='shop_book'&&byGlyph(fb)?'m-'+byGlyph(fb):null);return has(n)?seal(n,'pic126 '+(cls||'')):sealHtml(fb||'?',cls)};
 // 进标题前先把边框和常用图标取好，免得按钮先露出光板
 const FRAME=['card','card-on','big','btn1','btn2','btn0','btn3','tag','sk-n','sk-on','div','seal','rd-dash','rd-steal','rd-take','rd-off','rd-joy','rd-knob','rd-face','barf','sk-m','ava'];
 const preload=()=>FRAME.map(n=>Art105.loaded(img105('ui126/'+n)));
 // 画布上用：边框和图标都从同一批图里取
 const frame=(g,n,x,y,w,h)=>{const im=img105('ui126/'+n);if(!ok105(im))return false;g.drawImage(im,x,y,w,h);return true};
 const icon=(g,n,x,y,s)=>{const im=has(n)&&img105('ic126/'+N[n]);if(!im||!ok105(im))return false;g.drawImage(im,x,y,s,s);return true};
 return {has,url,svg,seal,relic,relicIcon,skill,goods,byGlyph,preload,frame,icon}
})();
