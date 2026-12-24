'use strict';
module.exports=({rep})=>{
 rep("const tabs=[['q','任务'],['sk','武功']", "const tabs=[['q','任务'],['hl','群侠'],['sk','武功']");
 rep("if(CDX_TAB==='q')body=", "if(CDX_TAB==='hl')body='<div class=\"masters107\" aria-label=\"十六位侠客\"></div>';else if(CDX_TAB==='q')body=");
 // 旧版在肘和膝关节之上盖纯色多边形。新图保留完整躯干，用对应的原画纹理连接出拳的手臂。
 rep("function link(x,y,b,c,r,R,fill,light,dark='#100d20'){",`function link(x,y,b,c,r,R,fill,light,dark='#100d20'){
  if(id!==133){
    const d=hypot(c-y,b-x);
    if(d<.25||!rig.sprite||r<3)return;
    const w=rig.sprite.width,h=rig.sprite.height;
    if(!w||!h)return;
    const fx=id===127?(x<52?.258:.747):id===130?.38:.5,fy=id===127?.42:.45;
    g.save();g.translate(x,y);g.rotate(atan2(c-y,b-x));g.beginPath();
    g.moveTo(-r*.4,0);g.quadraticCurveTo(0,-r*1.35,d*.6,-R*.86);
    g.quadraticCurveTo(d+R,0,d*.84,R*.75);g.quadraticCurveTo(0,r*1.24,-r*.4,0);g.clip();
    g.drawImage(rig.sprite,w*(fx-.072),h*(fy-.057),w*.144,h*.114,-r*.55,-r*1.3,d+r*.6+R,r*2.6);
    g.restore();return
  }`);
 rep("function cut(k,j,p,subtract=false){","function cut(k,j,p,subtract=false){if(j===0&&id!==133){bn(0);return}");
};

