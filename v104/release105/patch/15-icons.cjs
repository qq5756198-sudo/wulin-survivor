'use strict';
module.exports=x=>{
 // 物品图标统一用平滑图标，不再混用像素小图
 x.re(/SPR\['ico_'\+(\w+)\]/g,'null',2);
 x.rep("function icoSrc(k){const s=SPRITE_DATA['ico_'+k];return s?s.src:null;}","function icoSrc(k){return null;}");
 // 战报里的遗物小标签：图标早就不用小图了，别再去要一张不存在的图
 x.rep('<span class="s r ico" style="background-image:url(${icoSrc(k)})"></span>','');
 // 浮动提示
 x.re(/function toast\(t\)\{if\(battle&&state==='battle'&&!battle\.paused\)return;const d=document\.createElement\('div'\);d\.textContent=t;d\.style\.cssText='[^']*';/,"function toast(t){if(battle&&state==='battle'&&!battle.paused)return;document.querySelectorAll('.toast105').forEach((e,i)=>{e.style.marginTop=(document.querySelectorAll('.toast105').length-i)*44+'px'});const d=document.createElement('div');d.className='toast105';d.textContent=t;");
 x.rep("document.body.appendChild(d);setTimeout(()=>d.remove(),1200);}","document.body.appendChild(d);setTimeout(()=>d.remove(),2200);}");
};
