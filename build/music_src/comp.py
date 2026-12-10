# 武林幸存者 配乐 v62：乐理和旋律
# 原则：所有有音高的声部（旋律、和声、低音、琶音）只用本调的五个音（宫商角徵羽），
# 五声音阶里没有半音，所以任何两个声部同时响都不会出现小二度/三全音那种“发酸”的撞音。
import numpy as np, random, math
from eng import *
DEG=[0,2,4,7,9]                      # 1 2 3 5 6（简谱）相对宫音的半音数
JP={'1':0,'2':1,'3':2,'5':3,'6':4}    # 简谱 → 五声音级序号
MODE_OFF={'gong':0,'shang':2,'jue':4,'zhi':7,'yu':9}
MODE_T={'gong':0,'shang':1,'jue':2,'zhi':3,'yu':4}
# 每个根音上的“和弦音”（都在五声里）：1=宫(大三) 2=挂四 3=角(含羽) 5=挂四 6=羽(小三)
CT={0:[0,2,3],1:[1,3,4],2:[2,3,4],3:[3,0,1],4:[4,0,2]}
def m2f(m): return 440*2**((m-69)/12)
class Key:
    def __init__(s,tonic,mode):
        s.mode=mode; s.gong=tonic-MODE_OFF[mode]; s.t=MODE_T[mode]
        while s.gong>tonic: s.gong-=12
    def pm(s,p):                        # 五声序号 → midi（p 可以跨八度，5 个一组）
        return s.gong+12*(p//5)+DEG[p%5]
    def pi(s,midi):                     # midi → 最近的五声序号
        best=None
        for p in range(-30,60):
            d=abs(s.pm(p)-midi)
            if best is None or d<best[0]: best=(d,p)
        return best[1]
    def tonic_p(s,near): return s.near_class(s.t,near)
    def near_class(s,c,near):           # 离 near 最近、音级是 c 的序号
        cands=[p for p in range(near-6,near+7) if p%5==c]; return min(cands,key=lambda p:abs(p-near))
    def chord(s,root): return CT[root]
def prog(sx):                            # '6 1 5 6 | 6 2 3 3' → [4,0,3,4,4,1,2,2]
    return [JP[c] for c in sx.replace('|',' ').split()]

# ---------- 节奏型（16 分音符为格，一小节 16 格） ----------
FAST=[[(0,4),(4,2),(6,2),(8,4),(12,4)],[(0,3),(3,1),(4,4),(8,3),(11,1),(12,4)],[(0,2),(2,2),(4,2),(6,2),(8,4),(12,4)],
      [(0,6),(6,2),(8,4),(12,2),(14,2)],[(0,2),(2,1),(3,1),(4,4),(8,2),(10,2),(12,4)],[(0,4),(4,4),(8,2),(10,2),(12,2),(14,2)],
      [(0,3),(3,3),(6,2),(8,4),(12,4)],[(0,4),(4,3),(7,1),(8,4),(12,4)]]
FCAD=[[(0,4),(4,12)],[(0,8),(8,8)],[(0,2),(2,2),(4,12)],[(0,3),(3,1),(4,12)],[(0,6),(6,2),(8,8)]]
SLOW=[[(0,8),(8,4),(12,4)],[(0,6),(6,2),(8,8)],[(0,4),(4,4),(8,8)],[(0,4),(4,2),(6,2),(8,8)],[(0,12),(12,2),(14,2)],[(0,6),(6,2),(8,4),(12,4)]]
SCAD=[[(0,16)],[(0,8),(8,8)],[(0,4),(4,12)],[(0,12),(12,4)]]

def _snap(key,p,root,lo,hi):
    ct=key.chord(root)
    if p%5 in ct: return p
    c=[q for q in (p-1,p+1,p-2,p+2) if q%5 in ct and lo<=q<=hi]
    return c[0] if c else p
def _walk(rs,n,trend):
    st=[];
    for i in range(n):
        r=rs.random()
        if r<.55: d=trend
        elif r<.78: d=-trend
        elif r<.9: d=2*trend
        else: d=0
        st.append(d)
        if rs.random()<.3: trend=-trend
    return st
def gen_melody(seed,key,pg,fast,center,span=8,bars=8):
    """8 小节一段：起(1–2)、承(3 模进 + 4 半终止)、再起(5–6 重复 1–2，好记)、转合(7 冲到最高、8 落主音)。"""
    lo,hi=center-span//2-1,center+span//2+2
    best=None
    for tr in range(160):
        rs=random.Random(seed*7919+tr)
        L=FAST if fast else SLOW; CD=FCAD if fast else SCAD
        c1,c2,c3=rs.choice(L),rs.choice(L),rs.choice(L); k1,k2=rs.choice(CD),rs.choice(CD)
        cells=[c1,c2,c1,k1,c1,c2,c3,k2]
        trend=rs.choice([1,-1])
        st1=_walk(rs,len(c1),trend); st2=_walk(rs,len(c2),-trend); st3=_walk(rs,len(c3),1)
        p0=_snap(key,center+rs.choice([-2,-1,0,1,2]),pg[0],lo,hi)
        mel=[]
        def bar_notes(b,cell,steps,start):
            ps=[];p=start
            for i,(s0,ln) in enumerate(cell):
                if i>0: p=p+steps[i]
                p=max(lo,min(hi,p))
                if s0 in (0,8): p=_snap(key,p,pg[b%len(pg)],lo,hi)
                ps.append(p)
            return ps
        b1=bar_notes(0,c1,st1,p0)
        b2=bar_notes(1,c2,st2,b1[-1]+st2[0])
        seq=rs.choice([1,2,-1,1])
        b3=bar_notes(2,c1,st1,p0+seq)
        half=key.near_class((key.t+3)%5 if key.t!=2 else 4,b3[-1])   # 半终止：落在主音上方五度（或四度）
        b4=bar_notes(3,k1,[0]+[rs.choice([-1,1]) for _ in k1[1:]],b3[-1]+rs.choice([-1,1]))
        b4[-1]=max(lo,min(hi,half))
        b5,b6=list(b1),list(b2)
        top=max(b1+b2+b3+b4)
        b7=bar_notes(6,c3,st3,b6[-1]+1)
        b8=bar_notes(7,k2,[0]+[rs.choice([-1,-1,1]) for _ in k2[1:]],b7[-1]-1)
        b8[-1]=key.near_class(key.t,b8[-1])
        bs=[b1,b2,b3,b4,b5,b6,b7,b8]
        for b,(cell,ps) in enumerate(zip(cells,bs)):
            for (s0,ln),p in zip(cell,ps): mel.append((b,s0,ln,p))
        sc=score(mel,b7,top,lo,hi)
        if best is None or sc>best[0]: best=(sc,mel)
    mel=best[1]
    if bars==16: mel=mel+[(b+8,s0,ln,p) for (b,s0,ln,p) in mel]
    return mel
def score(mel,b7,top,lo,hi):
    ps=[m[3] for m in mel]; s=0.0
    for a,b in zip(ps,ps[1:]):
        d=abs(a-b)
        if d>3: s-=4*(d-3)
        if d==0: s-=.6
    for a,b,c in zip(ps,ps[1:],ps[2:]):
        if abs(a-b)>=3 and (c-b)*(b-a)>0: s-=2          # 大跳后要反向级进
        if a==b==c: s-=2
    for a,b,c,d in zip(ps,ps[1:],ps[2:],ps[3:]):
        if a==c and b==d and a!=b: s-=1.5                  # 来回晃（6 5 6 5）少一点
    rng=max(ps)-min(ps)
    s-=abs(rng-8)*1.2
    if max(b7)>=max(ps): s+=4                              # 第 7 小节是全曲最高点
    if max(b7)>top: s+=2
    s+=len(set(p%5 for p in ps))*.5
    if ps[-1]==ps[-2]: s-=1
    return s
