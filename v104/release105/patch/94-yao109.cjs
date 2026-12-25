'use strict';
// V105 曜衡原画。把原本分布在三张图集的五个部位和整身图无损归在一起。
// 继续沿用当前的动作、骨骼轴心和时序。其余角色的四张图集保持原样。
module.exports=({js,rep})=>{
 const raw=/const \{actors,files\}=(.+?), textures=/.exec(js)[1];
 const prev=/spriteRegion=(\{.+?\}),extraRegion=/.exec(js)[1];
 const art=JSON.parse(raw),whole=JSON.parse(prev),boss=art.actors[137];
 const layout=[[11,23,159,337,3,3],[136,177,48,158,3,345],[15,195,62,136,3,508],[0,0,192,131,3,649],[0,97,98,151,3,785]];
 if(boss.key!=='b7_yh'||boss.bones.map(b=>b[0]).join()!=='body,cloth,cloth,orbit,armL')throw Error('曜衡骨骼不匹配');
 const idx=art.files.length;
 art.files.push('./art105/npc/yao-rig.webp');
 boss.bones.forEach((b,i)=>{const [x,y,w,h,u,v]=layout[i];b.splice(4,7,x,y,w,h,idx,u,v)});
 whole[137]=[idx,3,941,192,360];
 rep(raw,JSON.stringify(art));
 rep('spriteRegion='+prev+',extraRegion=','spriteRegion='+JSON.stringify(whole)+',extraRegion=');
};
