# v28：生死符、偷天换日改版
r6("if((keys.KeyE||keys.KeyQ)&&b.ult>=(run.ultNeed||70))ultFire();","if((keys.KeyE||keys.KeyQ)&&ultReady())ultFire();",1)
r6("need=run.ultNeed||70,k=Math.min(1,(b.ult||0)/need);","need=run.ultNeed||100,k=ultK();",1)
r6("SC.fillStyle=k>=1?(Math.floor(b.time*6)%2?'#ffe08a':'#ffb03c'):'#c9a24a';","SC.fillStyle=b.surge?'#ffb03c':k>=1?'#ffe08a':'#c9a24a';",1)
r6("txt(k>=1?'按 E · 偷天换日！':`偷天换日 ${Math.floor(k*100)}%`,x+w+10*Z,y+13*Z,F,k>=1?'#ffe08a':'#a8a2c0','left');","{const _ul=ultLabel();txt(_ul[0],x+w+10*Z,y+13*Z,F,_ul[1],'left');}",1)
r6("{t:'跟小和尚学折梅手',","{t:'跟小和尚学生死符',",1)
r6("需要会蛤蟆功或天山折梅手","需要会蛤蟆功或生死符",1)
r6("借来故人的一缕武意，化身一位高手 5 秒。","你学过的全部武功暴涨 8 秒，伤害和出招速度都翻好几倍。大招要斩杀够 100 个敌人，还要运气满 60 秒才能再用一次。",1)
L_=None
# 生死符：号令的小兵更快、打死的敌人也被种符
r6("if(d>e.r+t.r+2){e.vx=dx/d*sp*1.2;e.vy=dy/d*sp*1.2;","if(d>e.r+t.r+2){const _k=e.ssFast?1.9:1.2;e.vx=dx/d*sp*_k;e.vy=dy/d*sp*_k;",1)
r6("rawDmg(t,Math.max(6,e.dmg*1.6)*e.charmP*(1+DF(b.floor)*.15),'#7fe8c4');","rawDmg(t,Math.max(6,e.dmg*1.6)*e.charmP*(1+DF(b.floor)*.15),'#7fe8c4');ssRaise(e,t);",1)
r6("run.ultNeed=Math.round(70*(1-.15*(m.lv.ult||0)));","run.ultNeed=Math.round(100*(1-.15*(m.lv.ult||0)));run.ultClock=0;run.ultSave=0;",1)
render=render+'\n'+open(W+'build/v28_content.js').read()
