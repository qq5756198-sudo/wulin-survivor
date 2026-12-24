'use strict';
// V106 只重排美术图集。原骨骼锚点、关节数、技能时序和移动参数保留。
const {layout,frozen}=require('../skin106.json');
module.exports=({js,rep})=>{
 const old=/const \{actors,files\}=(.+?), textures=/.exec(js)[1],sheet=JSON.parse(old);
 const prev=/spriteRegion=(\{.+?\}),extraRegion=/.exec(js)[1],whole=JSON.parse(prev);
 if(sheet.actors.length!==layout.length||!frozen.includes(133))throw Error('人物图集不完整');
 sheet.actors.forEach((a,id)=>{
   const parts=layout[id],n=a.bones.length;
   if(parts.length!==n+(whole[id]?1:0))throw Error('动作部件数量变化 '+id);
   a.bones.forEach((b,j)=>{
     const [x,y,w,h,k,u,v]=parts[j];
     if(x<0||y<0||w<=0||h<=0||x+w>a.w||y+h>a.h||k<0||k>3||u<0||v<0)throw Error('图集尺寸错误 '+id);
     b.splice(4,7,x,y,w,h,k,u,v)
   });
   if(whole[id]){const [x,y,w,h,k,u,v]=parts[n];whole[id]=[k,u,v,w,h]}
 });
 rep(old,JSON.stringify(sheet));rep('spriteRegion='+prev+',extraRegion=','spriteRegion='+JSON.stringify(whole)+',extraRegion=');
 // 阿芙的新图已是青绿色。禁止对肤色和发饰再次套旧的色相替换。
 rep("try{tint105(123)}catch(e){wlErr(e,'tint105')}setupIcons()","setupIcons()");
};
