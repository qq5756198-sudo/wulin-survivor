'use strict';
// 所有图片都走 Art105 取，取不到会重试；进游戏前先把人物、特效、地面这些必须的图等齐
module.exports=x=>{
 const {rep,read,here}=x,packs=JSON.stringify(x.packs);
 rep("const cv=document.getElementById('c'), SC=cv.getContext('2d')",read(here('early/art.js')).replace('/*PACKS*/{}',()=>packs)+"const cv=document.getElementById('c'), SC=cv.getContext('2d')");
 rep("const im=webImg();images.set(src,im);im.src=src;return im","const im=webImg();images.set(src,im);return Art105.load(im,src)");
 rep("const load=retry=>{const img=webImg();img.decoding='async';img.onload=()=>{textures[i]=img;ok()};img.onerror=()=>retry?no(new Error('图集读取失败 '+(i+1))):setTimeout(()=>load(true),420);img.src=url};load(false)","const img=webImg();img.decoding='async';img.onload=()=>{textures[i]=img;ok()};Art105.load(img,url,()=>no(new Error('图集读取失败 '+(i+1))))");
 rep("const im=webImg();im.src='./seat79-'+i+'.webp';","const im=Art105.load(webImg(),'./seat79-'+i+'.webp');");
 rep("im.decoding='async';im.src='./art105/foes/'+key+'.webp';cache.set(key,im)","im.decoding='async';Art105.load(im,'./art105/foes/'+key+'.webp');cache.set(key,im)");
 rep("const im=webImg();im.decoding='async';im.src=file(id);","const im=webImg();im.decoding='async';Art105.load(im,file(id));");
 rep("img.src=i>heroID?'./seat79-'+(i-139)+'.webp':","img.src=i>heroID?Art105.now('./seat79-'+(i-139)+'.webp'):");
 rep('<img src="./seat79-${i}.webp" alt="" loading="lazy">','<img src="${Art105.now(`./seat79-${i}.webp`)}" alt="" loading="lazy">');
 // 立绘：取名字时才决定用哪个地址
 rep("if(group)group[k]=F105[k]}","if(group)Object.defineProperty(group,k,{enumerable:true,configurable:true,get:()=>Art105.now(F105[k])})}");
 rep("if(group)group[name]=file;","if(group)Object.defineProperty(group,name,{enumerable:true,configurable:true,get:()=>Art105.now(file)});");
 rep("function faceCut(src){if(src.includes('seat79-')||src.includes('art105/'))return src;","function faceCut(src){{const s=Art105.orig(src);if(s.includes('seat79-')||s.includes('art105/'))return src}");
 rep("!=='function')return;if(src.includes('art105/')){","!=='function')return;if(Art105.orig(src).includes('art105/')){");
 rep("who=entries.find(k=>F[k]===src)","who=entries.find(k=>F[k]===src||Art105.orig(F[k])===Art105.orig(src))");
 // 开场：等齐必须的图再进标题
 rep("  await loadSprites();\n  try{","  const wait105=Boot105();\n  await loadSprites();await wait105;\n  try{");
};
