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
# 同名函数声明了好几次的，只有最后一次算数（函数声明提升），前面的都是死代码：按 head→L→render 的顺序只留最后一个
def _cut_at(src,i):
    j=src.index('{',i);d=0;k=j
    while True:
        c=src[k]
        if c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:break
        k+=1
    return src[:i]+src[k+1:]
for _a in [_n.strip() for _n in open(W+'build/core/dup_names.txt') if _n.strip()]:
    _k='function '+_a+'('
    while head.count(_k)+L.count(_k)+render.count(_k)>1:
        if _k in head:head=_cut_at(head,head.index(_k))
        elif _k in L:L=_cut_at(L,L.index(_k))
        else:render=_cut_at(render,render.index(_k))
RENAME={**{_n.strip():_n.strip()+'Base' for _n in open(W+'build/core/chain_names.txt') if _n.strip()},**{_n.strip():_n.strip()+'Base' for _n in open(W+'build/core/auto_names.txt') if _n.strip()},**{_n.strip():_n.strip()+'Base' for _n in open(W+'build/core/atk_names.txt') if _n.strip()},'showMap':'mapBase','victory':'victoryAct1','updateBattle':'ubBase','drawChampFx':'drawChampFxBase'}
for _a,_b in RENAME.items():
    _k='function '+_a+'(';assert L.count(_k)+render.count(_k)+head.count(_k)==1,_a
    if _k in L:L=L.replace(_k,'function '+_b+'(',1)
    elif _k in render:render=render.replace(_k,'function '+_b+'(',1)
    else:head=head.replace(_k,'function '+_b+'(',1)
CORE=['stats','run','gain','title','map','end','win','battle_start','dmg','kill','hurt','frame','fx','auto','chain','atk']
for _n in CORE:
    for _fn in {'stats':['computeStats'],'run':['newRun'],'gain':['gainSkill','gainRelic'],'title':['showTitle'],'map':[],'end':['gameOver'],'win':['winBattle'],'battle_start':['startBattle'],'dmg':['dmgEnemy'],'kill':['killEnemy'],'hurt':['hurt'],'frame':[],'fx':[],'auto':[],'chain':[],'atk':[]}[_n]:
        L=_cut_fn(L,_fn)
    render=render+'\n'+open(W+'build/core/'+_n+'.js').read()
