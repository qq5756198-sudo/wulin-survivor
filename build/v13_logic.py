# v13：提示缩小上移、宝箱发光、武功无上限、地图放大、20 种特色小怪
def repall(s,a,b,n):
    c=s.count(a);assert c==n,(a,c);return s.replace(a,b)
L=rep(L,"  b.enemies.push(e);return e;\n}\nfunction spawnElite(){","  skinEnemy(e);b.enemies.push(e);return e;\n}\nfunction spawnElite(){")
L=rep(L,"r:5,dmg:e.dmg,life:3.5});}}","r:5,dmg:e.dmg,life:3.5});if(e.tr)traitShot(e,a);}}")
L=rep(L,"updV12(dt);}","updV12(dt);updTraits(dt);}")
L=rep(L,"v12Kill(e,noDrop);","v12Kill(e,noDrop);v13Kill(e,noDrop);")
L=rep(L,"const av=reachable();const FH=104,","const av=reachable();const FH=136,")
def both(a,b,n):
    global L,render
    c=L.count(a)+render.count(a);assert c==n,(a,c);L=L.replace(a,b);render=render.replace(a,b)
# 武功无上限
for nm in ('L','render'):
    s=globals()[nm]
    s=s.replace("skillCount()<6","skillCount()<MAXSK").replace("skillCount()>=6","skillCount()>=MAXSK").replace(" / 6</em>"," 门</em>").replace("武功栏已满六门","武功栏已满")
    globals()[nm]=s
both("drawHUD();drawHUD12();","drawHUD();drawHUD12();drawHUD13();",1)
render=render+'\n'+open(W+'build/v13_content.js').read()
both("function enemyFrame(e){const v=EVIS[e.type]","function enemyFrame(e){const v=EVIS[e.sk||e.type]",1)
both("else if(e.type==='spitter'&&e.shootFx>0)","else if(e.type==='spitter'&&e.shootFx>0&&!e.sk)",1)
both("const b=battle,v=EVIS[e.type],[s,i]=enemyFrame(e)","const b=battle,v=EVIS[e.sk||e.type],[s,i]=enemyFrame(e)",1)
both("function onKill(e,nd){const b=battle,v=EVIS[e.type];","function onKill(e,nd){const b=battle,v=EVIS[e.sk||e.type];",1)
both("function drawChestGlow(){drawV12Glow();","function drawChestGlow(){drawV12Glow();drawPools13();drawChestBeam();",1)
head=head.replace('</style>',"""
.node{width:72px!important;height:72px!important;}
.node,.node.avail{background-size:48px 48px!important;}
.node.boss{width:112px!important;height:112px!important;background-size:80px 80px!important;}
.mapinner{max-width:760px!important;}
#ni{position:fixed;left:50%;bottom:150px;transform:translateX(-50%);display:flex;align-items:center;gap:16px;padding:12px 22px 12px 14px;background:linear-gradient(180deg,rgba(28,20,40,.94),rgba(12,9,20,.94));border:2px solid #ff9a3c;box-shadow:0 0 0 2px #000,0 0 24px rgba(255,154,60,.4);pointer-events:none;animation:niIn .35s ease-out;transition:opacity .5s,transform .5s;}
#ni.out{opacity:0;transform:translate(-50%,-12px);}
#ni .ni-ic{flex:none;width:96px;height:96px;image-rendering:pixelated;background-repeat:no-repeat;background-position:0 0;filter:drop-shadow(0 0 8px rgba(255,154,60,.6));}
#ni .ni-h{font-size:24px;color:#ff9a3c;letter-spacing:4px;}
#ni .ni-n{font-size:32px;color:#ffe08a;}
#ni .ni-d{font-size:24px;color:#e8e2f6;max-width:560px;}
@keyframes niIn{from{opacity:0;transform:translate(-50%,-20px)}}
</style>""",1)
