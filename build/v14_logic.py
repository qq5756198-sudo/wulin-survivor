# v14：武功按重数成长、难度上调、弹幕与打脸
def both14(a,b,n):
    global L,render
    c=L.count(a)+render.count(a);assert c==n,(a,c);L=L.replace(a,b);render=render.replace(a,b)
both14("dmgEnemy(e,6+yl*3+(yl>=3?3:0),","dmgEnemy(e,(6+yl*3+(yl>=3?3:0))*lvMul(yl),",1)
both14("dmgEnemy(e,4+jl*2.6,0,0,0)","dmgEnemy(e,(4+jl*2.6)*lvMul(jl),0,0,0)",1)
both14("R:52*S.area,dmg:12+lv*7}))","R:52*S.area,dmg:(12+lv*7)*lvMul(lv)}))",1)
# 难度：小怪血量随层数涨得更快、伤害略高；精英和首领更肉
both14("const hpm=(1+.24*(f-1))","const hpm=(1+.30*(f-1))",1)
both14("dmg:t.dmg*(1+.07*(f-1))","dmg:t.dmg*1.15*(1+.08*(f-1))",1)
both14("const hp=720*(1+.14*(f-4))","const hp=860*(1+.16*(f-4))",1)
both14("const b=battle,p=spawnPos(360);\n  const hp=4600;","const b=battle,p=spawnPos(360);\n  const hp=5600;",1)
# 卡牌上标出威力
c=L.count("desc:s.d[lv],")+render.count("desc:s.d[lv],");print('desc sites',c)
L=L.replace("desc:s.d[lv],","desc:s.d[lv]+powTxt(lv,o.t==='new'),");render=render.replace("desc:s.d[lv],","desc:s.d[lv]+powTxt(lv,o.t==='new'),")
both14("desc:SK[k].d[run.skills[k]]}))","desc:SK[k].d[run.skills[k]]+powTxt(run.skills[k])}))",1)
# 弹幕
both14("startV12();if(R('hulu'))","dmSync();startV12();slapStart();if(R('hulu'))",1)
both14("const b=battle;if(b.won)return;b.won=true;b.wonT=0;","const b=battle;if(b.won)return;b.won=true;b.wonT=0;slapWin();",1)
both14("updTraits(dt);}","updTraits(dt);updV14();}",1)
render=render+'\n'+open(W+'build/v14_content.js').read()
head=head.replace('</style>',".card .desc{white-space:pre-line;}\n</style>",1)
both14("let d=base*S.dmg*dmgMulV12();","let d=base*LVM*S.dmg*dmgMulV12();",1)
