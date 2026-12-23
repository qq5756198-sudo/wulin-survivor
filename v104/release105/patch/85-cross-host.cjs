'use strict';
// 有的网站会把图片转到另一个域名去取（比如 raw.githack.com 遇到 .webp）。
// 不先声明跨域，画布就会被浏览器锁住，toDataURL 报错，启动停在一半。
module.exports=({rep})=>{
 rep("const cv=document.getElementById('c'), SC=cv.getContext('2d')","const webImg=()=>{const i=new Image();if(/^https?:$/.test(location.protocol))i.crossOrigin='anonymous';return i};\nconst cv=document.getElementById('c'), SC=cv.getContext('2d')");
 rep("const im=new Image();images.set(src,im);im.src=src;return im","const im=webImg();images.set(src,im);im.src=src;return im");
 rep("const load=retry=>{const img=new Image();img.decoding='async';","const load=retry=>{const img=webImg();img.decoding='async';");
 rep("const im=new Image();im.src='./seat79-'+i+'.webp';","const im=webImg();im.src='./seat79-'+i+'.webp';");
 rep("const im=new Image();im.decoding='async';im.src='./art105/foes/'+key+'.webp';","const im=webImg();im.decoding='async';im.src='./art105/foes/'+key+'.webp';");
 rep("const im=new Image();im.decoding='async';im.src=file(id);","const im=webImg();im.decoding='async';im.src=file(id);");
};
