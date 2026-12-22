// 小怪、异种、宿敌、首领：去掉每个人身上都重复的背饰和胸前贴片；四、五幕换成卡通化后的图
'use strict';
module.exports=({rep})=>{
 rep("function mantle79(g,a,id,t,phase,move,wind,cast,power,tier,hit){","function mantle79(g,a,id,t,phase,move,wind,cast,power,tier,hit){return;");
 rep("function trimInk79(g,a,id,t,phase,wind,cast){","function trimInk79(g,a,id,t,phase,wind,cast){return;");
 rep("im.src='./foes100/'+key+'.png'","im.src='./art105/foes/'+key+'.webp'");
 rep("const file=id=>'./foes100/'+id+'.png';","const file=id=>'./art105/foes/'+id+'.webp';");
};
