# v15：怪物 +30% 生命、文明绝技、嗜血变身
def both15(a,b,n):
    global L,render
    c=L.count(a)+render.count(a);assert c==n,(a,c);L=L.replace(a,b);render=render.replace(a,b)
both15("updTraits(dt);updV14();}","updTraits(dt);updV14();updV15(dt);}",1)
both15("v13Kill(e,noDrop);","v13Kill(e,noDrop);v15Kill(e,noDrop);",1)
both15("drawPools13();drawChestBeam();","drawPools13();drawChestBeam();drawCiv();drawMorphGlow();",1)
both15("drawHUD13();","drawHUD13();drawHUD15();",1)
both15("d=Math.max(1,Math.round(d-S.armor));run.hp-=d;","d=Math.max(1,Math.round((d-S.armor)*(battle.morph?.5:1)));run.hp-=d;",1)
both15("按 E 释放「偷天换日」。","按 E 释放「偷天换日」：借来故人的一缕武意，化身一位高手 5 秒。",1)
render=render+'\n'+open(W+'build/v15_content.js').read()
both15("msg(`${c.n}出现了！打死它会掉宝箱`,3.4,true);","note(`${c.n}出现了！打死它会掉宝箱`,'#ff9a72');",1)
both15("msg(`${c.n}发狂了！`,2,true);","note(`${c.n}发狂了！`,'#ff5a5a');",1)
both15("msg(`击败${e.cfg.n}！`,2.2,true);","note(`击败${e.cfg.n}！`);",1)
