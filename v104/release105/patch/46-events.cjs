// 奇遇：图和对手都按故事里写的人来，数值不动
'use strict';
module.exports=({rep})=>{
 // 第四幕的奇遇不再用几张通用的老插图，改成和前三幕一样：主角 + 故事里的人
 rep("if(ev.scene99){const cv=el.querySelector('.illus');cv.width=990;cv.height=330;SceneArt98.draw(cv.getContext('2d'),990,330,ev.scene99,0)}else\n   paintIllus(el.querySelector('.illus'),['dice','a2bet','e3_bet'].includes(id)?'duel':ev.art||id);","paintIllus(el.querySelector('.illus'),id);");
 rep("paintIllus(el.querySelector('.illus'),'q'+a)","paintIllus(el.querySelector('.illus'),'q'+a+routeK())");
 // 挑战里的对手长什么样（只换图，血量、伤害、出招照旧）
 rep("function idOf(e){\n   const k=e.sk||e.type;","function idOf(e){\n   if(e.k88){const v=EVFOE105[battle?.trial88?.key==='race'?'':e.k88];if(v!=null)return v}\n   const k=e.sk||e.type;");
 rep("function idOf(b,e){\n  if(!b||!e)return -1;","function idOf(b,e){\n  if(!b||!e)return -1;\n  if(e.k88==='shadow')return 17;");
 rep("function sizeFor(id,e){\n  if(id<18)","function sizeFor(id,e){\n  if(e?.k88&&id<18)return 62;\n  if(id<18)");
};
