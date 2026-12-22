// 地面、掉落物、火花：画得和人物一样清楚；发光层提高清晰度
'use strict';
module.exports=({rep})=>{
 rep("LC.setTransform(1,0,0,1,0,0);LC.globalAlpha=1;LC.globalCompositeOperation='source-over';\n  const deco=","LC.setTransform(1,0,0,1,0,0);LC.globalAlpha=1;LC.globalCompositeOperation='source-over';\n  const deco=");
 rep("const g=LC,s=b.a84,c=s.c,t=b.time,hi=c.hi;\n    AMBIENT='#e3dff5';g.save();\n","const g=LC,s=b.a84,c=s.c,t=b.time,hi=c.hi;\n    AMBIENT='#e3dff5';g.save();if(!Ground105.stage(g,b)){\n");
 rep("g.globalAlpha=.32;wheel(g,56,hi,t*.07,8);\n    g.restore();\n","g.globalAlpha=.32;wheel(g,56,hi,t*.07,8);\n    g.restore();}\n    const ox=LW/2-CX,oy=LH/2-CY;\n");
 rep("else if(b.kind==='boss'){const q=w2l(0,0),t=b.time;LC.save();","else if(b.kind==='boss'){return Ground105.sigil(b);const q=w2l(0,0),t=b.time;LC.save();");
 rep("for(const g of b.gems){const img=GEMS[g.k],q=w2l(g.x,g.y);LC.drawImage(img,q.x-(img.width>>1),q.y-(img.height>>1)+Math.round(Math.sin(t*5+g.x)*1));}","for(const g of b.gems){const q=w2l(g.x,g.y);Ground105.gem(LC,g.k,q.x,q.y+Math.sin(t*5+g.x)*1.2);}");
 // 碎屑：小石片；火星：拖尾光点
 rep("LC.globalAlpha=Math.min(1,k*1.5);LC.fillStyle=q.col;LC.fillRect(pp.x,pp.y,s,s);}LC.globalAlpha=1;","LC.globalAlpha=Math.min(1,k*1.5);LC.fillStyle=q.col;const a5=q.x*.05+q.life*7,r5=s*1.15;LC.beginPath();LC.moveTo(pp.x+Math.cos(a5)*r5,pp.y+Math.sin(a5)*r5);LC.lineTo(pp.x+Math.cos(a5+2.3)*r5*.8,pp.y+Math.sin(a5+2.3)*r5*.8);LC.lineTo(pp.x+Math.cos(a5+4)*r5,pp.y+Math.sin(a5+4)*r5);LC.fill();}LC.globalAlpha=1;");
 rep("ctx.globalAlpha=k;ctx.fillStyle=q.col;const s=Math.max(WU,Math.round(q.size*(.5+k*.5)/WU)*WU);ctx.fillRect(Math.round(q.x/WU)*WU,Math.round(q.y/WU)*WU,s,s);}","ctx.globalAlpha=k;ctx.strokeStyle=q.col;const s=Math.max(1.4,q.size*(.35+k*.5));ctx.lineWidth=s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x-(q.vx||0)*.035+.01,q.y-(q.vy||0)*.035);ctx.stroke();}");
 // 镜头和站位不再按 2 像素跳格，移动更顺
 rep("const w2l=(x,y)=>({x:Math.round(x/WU-CX+LW/2),y:Math.round(y/WU-CY+LH/2)});","const w2l=(x,y)=>({x:Math.round((x/WU-CX+LW/2)*4)/4,y:Math.round((y/WU-CY+LH/2)*4)/4});");
 rep("CX=Math.round((cam.x+x)/WU);CY=Math.round((cam.y+y)/WU)","CX=Math.round((cam.x+x)/WU*4)/4;CY=Math.round((cam.y+y)/WU*4)/4");
 // 世界层、发光层、招式层：清晰度跟着屏幕走，人多时自动降一档
 rep("const cap=!b?2200000:busy?(phone?360000:620000):(phone?900000:1750000);","const cap=!b?2200000:busy?(phone?560000:900000):(phone?1150000:2100000);");
 rep("const ratio=min(PX*DPR,busy?min(PX,1):2.25,Math.sqrt(cap/(LW*LH)));","const ratio=min(PX*DPR,Perf85.save?1:busy?1.5:2.5,Math.sqrt(cap/(LW*LH)));sharp105(EC,em,Perf85.save?1:busy?1.3:min(PX*DPR,2));");
 rep("  LC.imageSmoothingEnabled=false\n }\n const originalLoad","  LC.imageSmoothingEnabled=true\n }\n const originalLoad");
 rep("LC.globalAlpha=1;LC.imageSmoothingEnabled=false;LC.drawImage(em,0,0);","LC.globalAlpha=1;LC.imageSmoothingEnabled=true;LC.drawImage(em,0,0,LW,LH);");
 rep("if(pemOn()&&pem){LC.globalAlpha=fxK();LC.drawImage(pem,0,0)}","if(pemOn()&&pem){LC.globalAlpha=fxK();LC.drawImage(pem,0,0,LW,LH)}");
 rep("LC.imageSmoothingEnabled=true;LC.drawImage(shade.c,0,0,LW,LH);LC.imageSmoothingEnabled=false;\n      SC.drawImage(lo,0,0,LW*PX,LH*PX)","LC.imageSmoothingEnabled=true;LC.drawImage(shade.c,0,0,LW,LH);SC.imageSmoothingEnabled=true;\n      SC.drawImage(lo,0,0,LW*PX,LH*PX)");
 rep("  SC.drawImage(lo,0,0,LW*PX,LH*PX);\n  Actors100.compose();","  SC.imageSmoothingEnabled=true;SC.drawImage(lo,0,0,LW*PX,LH*PX);\n  Actors100.compose();");
 rep("  SC.imageSmoothingEnabled=false;SC.globalAlpha=1;SC.drawImage(em,0,0,LW*PX,LH*PX);","  SC.imageSmoothingEnabled=true;SC.globalAlpha=1;SC.drawImage(em,0,0,LW*PX,LH*PX);");
 rep("if(pem.width!==LW||pem.height!==LH){pem.width=LW;pem.height=LH;}","sharp105(PC,pem,em.width/LW);");
 rep("PC.clearRect(0,0,LW,LH);PC.imageSmoothingEnabled=false;}","PC.clearRect(0,0,LW,LH);PC.imageSmoothingEnabled=true;}");
 rep("SC.globalCompositeOperation='lighter';SC.imageSmoothingEnabled=false;SC.globalAlpha=fxK();SC.drawImage(pem,0,0,LW*PX,LH*PX);","SC.globalCompositeOperation='lighter';SC.imageSmoothingEnabled=true;SC.globalAlpha=fxK();SC.drawImage(pem,0,0,LW*PX,LH*PX);");
 rep("function pemOn(){","// 让一层画布比逻辑格子更清楚：坐标不变，只加像素\nfunction sharp105(g,c,k){const w=Math.round(LW*k),h=Math.round(LH*k);if(c.width!==w||c.height!==h){c.width=w;c.height=h}if(!g.sharp105){const fn=g.setTransform.bind(g);g.setTransform=function(a,b,c1,d,e,f){const x=c.width/LW,y=c.height/LH;fn(a*x,b*y,c1*x,d*y,e*x,f*y)};g.sharp105=true}g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true}\nfunction pemOn(){");
 // 五幕场地边线：一圈细线加四角，不再是粗方框
 rep("g.strokeStyle=b.a84.c.hi+'70';g.lineWidth=3;g.strokeRect(-371,-226,742,452);","g.strokeStyle=b.a84.c.hi+'38';g.lineWidth=1.2;g.strokeRect(-371,-226,742,452);g.strokeStyle=b.a84.c.hi+'b0';g.lineWidth=2.4;g.beginPath();for(const u of [-1,1])for(const v of [-1,1]){g.moveTo(u*371,v*196);g.lineTo(u*371,v*226);g.lineTo(u*341,v*226)}g.stroke();");
};
