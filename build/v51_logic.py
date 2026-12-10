# v51：界面美术第三批
head=rep(head,"PX=clamp(Math.round(H/380),2,6);LW=Math.ceil(W/PX);LH=Math.ceil(H/PX);VW=LW*WU;VH=LH*WU;","{const p0=clamp(Math.round(H/380),2,6);VW=Math.ceil(W/p0)*WU;VH=Math.ceil(H/p0)*WU;PX=deskPX(p0);}LW=Math.ceil(W/PX);LH=Math.ceil(H/PX);",1)
r6("LC.restore();const out=[];","LC.restore();try{drawDecals(sc);}catch(e){}const out=[];",1)
r6("SC.fillStyle=vignette;SC.fillRect(0,0,W,H);","SC.fillStyle=vignette;SC.fillRect(0,0,W,H);try{edgeFog();}catch(e){}",1)
render=render+'\n'+open(W+'build/v51_art3.js').read()
r6("{const _ul=ultLabel();txt(_ul[0],x+w+10*Z,y+13*Z,F,_ul[1],'left');}","{const _ul=ultLabel();txt(_ul[0],x,y-8*Z,F,_ul[1],'left');}",1)
r6("SC.globalAlpha=a;const sz=m.big?F*1.5:F;","SC.globalAlpha=a;const sz=F;",1)
r6("'窃 窃 私 语'","'窃窃私语'",1)
r6("'全 场 起 立'","'全场起立'",1)
