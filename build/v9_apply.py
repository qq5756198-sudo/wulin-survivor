# 由 v7 版渲染文件生成 v8：追加场景代码并接上挂钩
W='/home/user/wulin/'
s=open(W+'part_render3_v7.js').read()+open(W+'build/v8_scenes.js').read()+open(W+'build/v9_champs.js').read()
def rep(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b,1)
rep("for(const d of deco){if(d.type==='crystal')light(","for(const d of deco){sceneLight(d,t);if(d.type==='crystal')light(")
rep("for(const d of deco){if(d.type==='crystal'){glow(","for(const d of deco){sceneGlow(d,t);if(d.type==='crystal'){glow(")
rep("txt(`第 ${b.floor} 层 · ${kindN}`,W/2,","txt(`第 ${b.floor} 层 · ${sceneOf(b.floor).n} · ${kindN}`,W/2,")
rep("const introOn=b.bossIntro!=null","drawSceneBanner(F,Z);const introOn=b.bossIntro!=null")
# 第三刀月牙：改成金色、半透明，不再是一大片白
rep("EC.drawImage(cr.fr[fi],-4,-cr.fh/2);","if(!cr._g)cr._g=cr.fr.map(f=>tint(f,'#ffc860'));EC.globalAlpha*=.55;EC.drawImage(cr._g[fi],-4,-cr.fh/2);")
# v9：特殊怪物的帧、缩放、血条、宝箱、预警
rep("else if(e.type==='spitter'&&e.shootFx>0)","else if(e.champ){[s,i]=champFrame(e);}else if(e.type==='spitter'&&e.shootFx>0)")
rep("sc=(e.type==='boss'&&e.p3)?1.25:1,","sc=((e.type==='boss'&&e.p3)?1.25:1)*(e.sc||1),")
rep("flip:q?q.flip:false,sc:1,","flip:q?q.flip:false,sc:e.sc||1,")
rep("const big=b.boss||b.elite;if(big&&!big.dead)","const big=b.boss||b.elite||(b.champ&&!b.champ.dead?b.champ:null);if(big&&!big.dead)")
rep("  drawCorpses();","  drawCorpses();drawChest();")
rep("drawAtk(a);drawBossBullets();","drawAtk(a);drawBossBullets();drawChampFx();")
rep("drawEliteAura();drawHeroExtra();","drawEliteAura();drawChampAura();drawChestGlow();drawHeroExtra();")
rep("if(bl.own||bl.blade||bl.boss)continue;","if(bl.own||bl.blade||bl.boss||bl.cb)continue;")
open(W+'part_render3.js','w').write(s)
