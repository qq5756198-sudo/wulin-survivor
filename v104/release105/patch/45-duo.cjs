// 双人联机的织星本来就是矢量画，只是缓存太小才显得像素：缓存放大、平滑贴图
'use strict';
module.exports=({rep})=>{
 rep("function cell(g,key,x,y,w,h,paint,d=1){","function cell(g,key,x,y,w,h,paint,d=1){d*=3;");
 rep("g.lineJoin='round';g.lineCap='round';g.imageSmoothingEnabled=false;\n paint(g,o,true)","g.lineJoin='round';g.lineCap='round';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';\n paint(g,o,true)");
 rep('<canvas id="${id}" width="260" height="260"></canvas>','<canvas id="${id}" width="640" height="640"></canvas>');
 rep("g.clearRect(0,0,260,260);LoomArt90.portrait(g,0,0,260,","g.clearRect(0,0,640,640);LoomArt90.portrait(g,0,0,640,");
 rep("a.width=a.height=360;","a.width=a.height=640;");rep("LoomArt90.portrait(a.getContext('2d'),0,0,360,","LoomArt90.portrait(a.getContext('2d'),0,0,640,");
 rep('<canvas id="job90_${k}" width="260" height="260"></canvas>','<canvas id="job90_${k}" width="640" height="640"></canvas>');
 rep("const width=Math.min(small?225:316,W*.45),x=(W-width)*.5,","return Hud105.twin(b,o,w,j,small);const width=Math.min(small?225:316,W*.45),x=(W-width)*.5,");
};
