# 整理后的核心代码：先把旧的底稿函数从 L 里拿掉，再把 core/*.js 接在最后
def _cut_fn(src,name):
    i=src.index('function '+name+'(');j=src.index('{',i);d=0;k=j
    while True:
        c=src[k]
        if c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:break
        k+=1
    assert src.count('function '+name+'(')==1,name
    return src[:i]+src[k+1:]
RENAME={**{_n.strip():_n.strip()+'Base' for _n in open(W+'build/core/chain_names.txt') if _n.strip()},**{_n.strip():_n.strip()+'Base' for _n in open(W+'build/core/auto_names.txt') if _n.strip()},'showMap':'mapBase','victory':'victoryAct1','updateBattle':'ubBase','drawChampFx':'drawChampFxBase'}
for _a,_b in RENAME.items():
    _k='function '+_a+'(';assert L.count(_k)+render.count(_k)+head.count(_k)==1,_a
    if _k in L:L=L.replace(_k,'function '+_b+'(',1)
    elif _k in render:render=render.replace(_k,'function '+_b+'(',1)
    else:head=head.replace(_k,'function '+_b+'(',1)
CORE=['stats','run','gain','title','map','end','win','battle_start','dmg','kill','hurt','frame','fx','auto','chain']
for _n in CORE:
    for _fn in {'stats':['computeStats'],'run':['newRun'],'gain':['gainSkill','gainRelic'],'title':['showTitle'],'map':[],'end':['gameOver'],'win':['winBattle'],'battle_start':['startBattle'],'dmg':['dmgEnemy'],'kill':['killEnemy'],'hurt':['hurt'],'frame':[],'fx':[],'auto':[],'chain':[]}[_n]:
        L=_cut_fn(L,_fn)
    render=render+'\n'+open(W+'build/core/'+_n+'.js').read()
