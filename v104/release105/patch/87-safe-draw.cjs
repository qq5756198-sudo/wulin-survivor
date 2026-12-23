'use strict';
// 人物不许凭空消失：每个人单独画，一个出错不连累别人；人物那层画布丢了就重建，重建不了就直接画在底层
module.exports=({rep})=>{
 rep("if(b.clash87)Clash87.actors(b);if(b.team83)Team83.actor(b);if(b.a84)Act84.allies(b);\n  Force104.under(LC,b);",
  "if(b.clash87)Safe105.one('clash',()=>Clash87.actors(b));if(b.team83)Safe105.one('team',()=>Team83.actor(b));if(b.a84)Safe105.one('ally',()=>Act84.allies(b));\n  Safe105.one('under',()=>Force104.under(LC,b));");
 rep("for(const e of list){if(e===null){drawHeroLo();}else drawEnemyLo(e);}}if(b.twin)Weave90.draw(b);",
  "for(const e of list){try{if(e===null){drawHeroLo();}else drawEnemyLo(e);}catch(err){Safe105.broke(err,e===null?'hero':'foe')}}}if(b.twin)Weave90.draw(b);");
 rep("if(!plane){plane=layerCanvas(4,4);hd=plane.getContext('2d')}\n  if(!hd)return LC;","if(Safe105.flat(plane))return LC;\n  if(!plane||Safe105.stale){plane=layerCanvas(4,4);hd=plane.getContext('2d');Safe105.stale=false}\n  if(!hd)return LC;");
 rep("hd.globalCompositeOperation='source-over';hd.globalAlpha=1;hd.imageSmoothingEnabled=true;\n  frame=b;return hd","hd.globalCompositeOperation='source-over';hd.globalAlpha=1;hd.imageSmoothingEnabled=true;hd.filter='none';\n  frame=b;return hd");
 rep("if(frame!==battle||!frame||!plane)return;\n  SC.save();","if(frame!==battle||!frame||!plane)return;\n  Safe105.probe(plane,hd);\n  SC.save();");
 // 四五幕人物的零件页也能一起重做
 rep("return {prepare,draw}","return {prepare,draw,flush(){pages.clear()}}");
};
