// 第五幕的对白换成前四幕那一套：场景铺满、人物站两边、字框在下面
'use strict';
module.exports=x=>{
 const {rep,mod}=x;
 mod("const v=panel(scene,key==='seal'?'尾声　／　三万年后':title(),name,'','<div class=\"say98\"","line.onclick=v.querySelector('.art98').onclick=()=>next.click()\n }",
`const v=setUI(Talk105.html(key==='seal'?'尾声　·　三万年后':title().replace(/　／　/,'　·　'),name,cut?'跳过本段':back()),'screen98 dim');
  v.querySelector('#exit98').onclick=cut?advance:showTitle;frameArt(v,scene,key);
  const prev=v.querySelector('#prev98'),next=v.querySelector('.next98'),skip=v.querySelector('#skip98'),show=Talk105.mount(v,key,array);
  const paint=()=>{show.paint(j);prev.disabled=j===0;skip.textContent=(j+1)+' / '+array.length+'　跳过本段 ›'};
  paint();prev.onclick=()=>{if(j>0){j--;paint()}};
  skip.onclick=advance;if(cut)v.querySelector('#exit98').hidden=true;
  bind(v,()=>{if(show.busy)return show.finish();if(j+1===array.length)return advance();j++;paint()});
  v.querySelector('.say98').onclick=e=>{if(!e?.target?.closest?.('.next98'))next.click()};v.querySelector('.art98').onclick=()=>next.click()
 }`);
 // 头像出来以后，场景中间就不再重复画一个白昼；旁白和倒下那一场才画在场景里
 rep("if(key==='white'||key==='rewind'||key==='night'||key==='palm'||key==='duel'||key==='hand'||key==='fallen'){","const movie=v.classList?.contains('movie98')||!!v.querySelector('.movie98'),foot=movie?.7:.86,tall=h>w,k98=min(w/743,max(w/1260,h/440));\n    if(movie?key==='palm'||key==='fallen'||['duel','rewind','night'].includes(key)&&(v.dataset.cast||v.querySelector('.movie98')?.dataset.cast)!=='yes':key==='white'||key==='rewind'||key==='night'||key==='palm'||key==='duel'||key==='hand'||key==='fallen'){");
 rep("const r=min(.262*h,.115*w);\n     if(!Foes100.draw(g,16,w/2,h*.86,r*2.67,","const r=tall?.15*w:min(.262*h,.115*w);\n     if(!Foes100.draw(g,16,w/2,tall?h*.5+96*k98:h*foot,r*2.67,");
 // 选强化：和其他几选一同一张页面，也是先选中再确认
 rep("'<section class=\"panel loot100\"><header><div class=\"sub\">'+esc(title)+'</div><button id=\"exit98\" class=\"btn ghost\">'+exit+'</button></header><h2>选择一项强化</h2><p class=\"sub\">本幕有效。'+(i===6?'下一战，白昼议长。':'')+'</p><div class=\"cards\">'","'<section class=\"panel loot100\"><h2>选择一项强化</h2><p class=\"sub\">本幕有效。'+(i===6?'下一战，白昼议长。':'')+'</p><div class=\"cards\">'");
 rep("seal:['锋','甲','气'][j]}).replace('data-i=','data-pick=')).join('')+'</div></section>','dim');","seal:['剑','甲',/^夺天/.test(name)?'夺':'丹'][j]}).replace('data-i=\"'+j+'\"','data-pick=\"'+j+'\" data-i=\"'+j+'\"')).join('')+'</div><div class=\"row\"><button id=\"exit98\" class=\"btn ghost\">'+exit+'</button></div></section>','dim');");
 rep("for(const el of all)el.onclick=()=>{\n   if(UI.firstElementChild!==v)return;\n   const id=+el.dataset.pick;","const take=id=>{\n   if(UI.firstElementChild!==v)return;\n   ");
 rep("run.hp=S.maxHp;sfx('lv');next()\n  };\n  uiKey=e=>{if(!e.repeat&&/^[123]$/.test(e.key))all[+e.key-1].click()}","run.hp=S.maxHp;sfx('lv');next()\n  };\n  if(all[0]?.closest?.('.layer'))return bindCards(v,take);\n  for(const el of all)el.onclick=()=>take(+el.dataset.pick);\n  uiKey=e=>{if(!e.repeat&&/^[123]$/.test(e.key))all[+e.key-1].click()}");
 // 动作页、结尾页：标题挪到文字上面
 rep("</h2></div></div><article>'+(intro?'<p>'+intro+'</p>':'')+html+'</article></section>','screen98 dim');","</h2></div></div><article>'+(html.includes('data-jump')?'':'<h2>'+title+'</h2>')+(intro?'<p>'+intro+'</p>':'')+html+'</article></section>','screen98 dim');");
 // 第四幕开场：说清楚为什么要上天骄塔（每次打开游戏只讲一遍，可以跳过）
 rep("computeStats();if(!p)run.hp=S.maxHp;\n   if(TOUCH.dev)goFull();\n   map()\n }","computeStats();if(!p)run.hp=S.maxHp;\n   if(TOUCH.dev)goFull();\n   map();if(!p&&!resume.told105&&UI.firstElementChild?.closest?.('.layer')){resume.told105=true;dialog(OPEN4_105,()=>{})}\n }");
};
