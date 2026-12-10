# 武林幸存者 配乐 v62：配器和编曲
# 战斗：国风史诗（太鼓 + 定音鼓 + 古筝/琵琶十六分音型 + 低音弦乐 + 铜管 + 笛子/二胡主旋律），激昂、往前推。
# 地图/休息/奇遇：古筝琶音 + 箫/笛 + 弦乐铺底，轻打击或不打击，退到背景里。
from comp import *
PITCHED=set()                          # 记下所有用到的音高，最后检查是不是都在五声里
class Song2(Song):
    def addn(s,bus,inst,midi,t,dur,vel=.8,pan=0.,gain=1.,send=.2,bend=None,rel=.18,crisp=False,att=0.,hum=0.):
        PITCHED.add((s.key.gong%12,int(round(midi))%12))
        sig,pre=note(inst,midi,dur,vel,bend,rel,crisp,att)
        s.add(bus,sig,t-pre,pan,gain,send,hum)
    def render2(s,rev_sec=2.6,delay=None):
        L=s.L; Li=int(round(L*SR)); N=3*Li+6*SR; buses={}; rev=np.zeros((N,2),np.float32)
        for (bn,sig,t,pan,g,send) in s.ev:
            pl=math.cos((pan+1)*math.pi/4); pr=math.sin((pan+1)*math.pi/4)
            if bn not in buses: buses[bn]=np.zeros((N,2),np.float32)
            B=buses[bn]
            for c in range(3):
                i=int(round(t*SR))+c*Li
                if i<0: sig2=sig[-i:]; i=0
                else: sig2=sig
                j=min(N,i+len(sig2)); seg=sig2[:j-i]*g
                B[i:j,0]+=seg*pl*1.41; B[i:j,1]+=seg*pr*1.41
                if send>0: rev[i:j,0]+=seg*pl*send*1.41; rev[i:j,1]+=seg*pr*send*1.41
        sc=np.ones(N,np.float32)
        if s.kicks:
            dl=int(.18*SR); shape=1-.35*np.exp(-np.arange(dl)/SR*22)
            for k in s.kicks:
                for c in range(3):
                    i=int(round(k*SR))+c*Li; j=min(N,i+dl)
                    if 0<=i<N: sc[i:j]=np.minimum(sc[i:j],shape[:j-i])
        mix=np.zeros((N,2),np.float32); s.stats={}
        HPF={'lead':200,'lead2':200,'ost':120,'pad':90,'brass':110,'choir':150,'harp':150,'fx':40,'drums':30,'bass':25,'perc':150}
        for nm,B in buses.items():
            X=B
            f=HPF.get(nm)
            if f: X=np.stack([hp(X[:,0],f),hp(X[:,1],f)],1).astype(np.float32)
            if nm in('lead','lead2') and delay:
                d=int(delay*SR); Y=X.copy()
                for k,(gl,gr) in enumerate(((0,.22),(.15,0),(0,.08))):
                    sh=(k+1)*d; Y[sh:,0]+=X[:-sh,1]*gl+X[:-sh,0]*gl*.3; Y[sh:,1]+=X[:-sh,0]*gr+X[:-sh,1]*gr*.3
                X=Y
            if nm in('pad','bass','ost'): X=X*sc[:,None]
            mix+=X
            s.stats[nm]=float(np.sqrt(np.mean(X[Li:2*Li]**2))+1e-9)
            s.pst=getattr(s,'pst',{}); s.pst[nm]=float(np.sqrt(np.mean(hp(X[Li:2*Li,0]+X[Li:2*Li,1],250)**2))+1e-9)   # 粗略的“听感响度”（去掉低频）
        ir=make_ir(rev_sec,bright=5000)
        wet=np.stack([oaconvolve(hp(rev[:,0],220),ir[:,0])[:N],oaconvolve(hp(rev[:,1],220),ir[:,1])[:N]],1).astype(np.float32)
        mix+=wet*.9; s.stats['_wet']=float(np.sqrt(np.mean(wet[Li:2*Li]**2)))
        mix=np.stack([lp(hp(mix[:,0],35),15000),lp(hp(mix[:,1],35),15000)],1)
        mix=mix-.45*np.stack([lp(mix[:,0],90),lp(mix[:,1],90)],1)      # 低频搁架衰减约 5dB：小音箱上不轰、耳机里不闷
        return mix[Li:2*Li+int(2.5*SR)].astype(np.float32)

# ---------- 演奏法 ----------
def vib(depth=.2,rate=5.5,delay=.25):
    return lambda t: depth*np.sin(2*np.pi*rate*t)*np.clip((t-delay)/.3,0,1)
def lead(S,mel,bar0,inst,style,oct=0,gain=1.,pan=0.,send=.22,bus='lead',vel=.85,legato=.96,shift=0):
    key=S.key; s16=S.spb/4; prev=None; pend=-9
    for (b,st,ln,p) in mel:
        m=key.pm(p+shift)+12*oct; t=S.at(bar0+b,st); dur=ln*s16*legato
        v=vel*(1.0 if st in(0,8) else .86)*S.rs.uniform(.94,1.04)
        gap=prev is None or (t-pend)>s16*1.5
        fast=ln<=2
        if style=='dizi':          # 笛子：长音揉音，偶尔上方倚音
            bend=vib(.18,5.6,.28) if dur>.4 else None
            if gap and dur>.25 and S.rs.random()<.35:
                up=key.pm(p+shift+1)+12*oct
                S.addn(bus,inst,up,t-.05,.05,v*.7,pan,gain,send,rel=.03,crisp=True)
            S.addn(bus,inst,m,t,dur,v,pan,gain,send,bend,rel=.12,crisp=fast or S.bpm>=120)
        elif style=='erhu':        # 二胡：相邻音之间滑音，长音揉弦
            pm=prev
            def bend(tt,pm=pm,m=m,d=dur,g=gap):
                y=np.zeros_like(tt)
                if pm is not None and not g and 0<abs(pm-m)<=5: y+=(pm-m)*np.exp(-tt*40)
                if d>.35: y+=vib(.28,6.0,.18)(tt)
                return y
            S.addn(bus,inst,m,t,dur,v,pan,gain,send,bend,rel=.15,crisp=fast or S.bpm>=120)
        elif style=='xiao':        # 箫：慢揉、气息长
            S.addn(bus,inst,m,t,dur,v,pan,gain,send,vib(.15,4.8,.35) if dur>.5 else None,rel=.25)
        elif style=='zheng':       # 古筝：弹拨，长音偶尔按颤
            bend=vib(.3,4.6,.25) if dur>.6 and S.rs.random()<.5 else None
            S.addn(bus,inst,m,t,dur+.5,v,pan,gain,send,bend,rel=.6)
        elif style=='yaozhi':      # 古筝摇指：长音快速轮奏
            if dur>.4:
                k=0;tt=0;st32=s16/2
                while tt<dur:
                    S.addn(bus,inst,m,t+tt,st32*1.5,v*(.72 if k%2 else .88),pan,gain*.8,send,rel=.08); tt+=st32;k+=1
            else: S.addn(bus,inst,m,t,dur+.4,v,pan,gain,send,rel=.5)
        elif style=='pipa':        # 琵琶（三味线采样）：长音轮指
            if dur>.35:
                k=0;tt=0;st32=s16/2
                while tt<dur:
                    S.addn(bus,inst,m,t+tt,st32*1.3,v*(.66+.22*(k%4==0)),pan,gain*.78,send,rel=.05); tt+=st32;k+=1
            else: S.addn(bus,inst,m,t,dur+.2,v,pan,gain,send,rel=.25)
        else:
            S.addn(bus,inst,m,t,dur,v,pan,gain,send,rel=.2,crisp=fast)
        prev=m; pend=t+ln*s16
def ostinato(S,bar0,bars,pg,inst,pat,base,gain=.5,pan=0.,send=.12,bus='ost',accent=(0,6,8,14),vel=.78,step=1,rel=.12):
    """十六分音符音型：pat 里的数字是相对根音的五声级数（0=根，3=五度，5=八度）。"""
    key=S.key
    for b in range(bars):
        r=key.near_class(pg[b%len(pg)],base)
        for i,s16 in enumerate(range(0,16,step)):
            o=pat[i%len(pat)]
            if o is None: continue
            p=r+o; v=vel*(1.0 if s16 in accent else .72)*S.rs.uniform(.95,1.03)
            S.addn(bus,inst,key.pm(p),S.at(bar0+b,s16),S.spb/4*step*.9,v,pan,gain,send,rel=rel,crisp=True,hum=.002)
def pad(S,bar0,bars,pg,inst='string_ensemble_1',base=None,gain=.5,send=.3,bus='pad',per=1,vel=.7,low=True,att=.0):
    key=S.key; base=base if base is not None else key.pi(57)
    b=0
    while b<bars:
        root=pg[b%len(pg)]; ct=key.chord(root)
        r=key.near_class(root,base-3)
        ps=[r]+[key.near_class(c,base+1) for c in ct]
        if not low: ps=ps[1:]
        dur=S.bar*per
        for i,p in enumerate(sorted(set(ps))):
            S.addn(bus,inst,key.pm(p),S.at(bar0+b),dur*.98,vel,(-.3+.6*i/max(1,len(ps)-1)),gain,send,rel=.5,att=att)
        b+=per
def bassline(S,bar0,bars,pg,pat='x.x.x.x.x.x.x.x.',inst='contrabass',sub=True,gain=.6,base=None,vel=.85):
    key=S.key; base=base if base is not None else key.pi(36)
    hits=[i for i,c in enumerate(pat) if c in 'xo']
    for b in range(bars):
        r=key.near_class(pg[b%len(pg)],base); m=key.pm(r)
        for j,s16 in enumerate(hits):
            nx=hits[j+1] if j+1<len(hits) else 16; ln=(nx-s16)*S.spb/4
            oc=12 if pat[s16]=='o' else 0
            t=S.at(bar0+b,s16)
            if inst: S.addn('bass',inst,m+oc,t,ln*.9,vel*(1 if s16%8==0 else .85),0,gain,0,rel=.08,crisp=True)
            if sub:
                PITCHED.add((key.gong%12,m%12))
                S.add('bass',bass_note(m2f(m),ln*.9,1.0,'sub',300),t,0,gain*.45,0)
def brass(S,bar0,bars,pg,rhythm=((0,8),(8,8)),inst='brass_section',base=None,gain=.5,vel=.82,send=.25):
    key=S.key; base=base if base is not None else key.pi(55)
    for b in range(bars):
        root=pg[b%len(pg)]; ct=key.chord(root)
        ps=sorted(set(key.near_class(c,base) for c in ct)|{key.near_class(root,base-5)})
        for (s0,ln) in rhythm:
            for i,p in enumerate(ps):
                S.addn('brass',inst,key.pm(p),S.at(bar0+b,s0),ln*S.spb/4*.92,vel*(1 if s0==0 else .85),(-.25+.5*i/max(1,len(ps)-1)),gain,send,rel=.2,crisp=True)
def counter(S,bar0,bars,pg,inst='french_horn',base=None,gain=.45,send=.3,style=None):
    """副旋律：每两拍一个和弦音，尽量级进，铜管/大提琴在中低音区唱。"""
    key=S.key; base=base if base is not None else key.pi(55); cur=base
    for b in range(bars):
        ct=key.chord(pg[b%len(pg)])
        for s0 in (0,8):
            cand=[p for p in range(cur-3,cur+4) if p%5 in ct]
            cur=min(cand,key=lambda p:abs(p-cur)+(0 if p!=cur else .6)+abs(p-base)*.25)
            S.addn('brass',inst,key.pm(cur),S.at(bar0+b,s0),S.spb*2*.95,.75,.2,gain,send,vib(.12,5,.4),rel=.25)
def gliss(S,t,inst,lo,hi,down=False,sec=.5,gain=.5,send=.3,bus='harp'):
    key=S.key; ps=list(range(key.pi(lo),key.pi(hi)+1))
    if down: ps=ps[::-1]
    for i,p in enumerate(ps):
        S.addn(bus,inst,key.pm(p),t-sec+sec*i/len(ps),.6,.5+.35*i/len(ps),-.4+.8*i/len(ps),gain,send,rel=.5)
def arpeggio(S,bar0,bars,pg,inst,pat,base,gain=.4,send=.25,step=2,bus='harp',vel=.7):
    key=S.key
    for b in range(bars):
        r=key.near_class(pg[b%len(pg)],base)
        for i,s16 in enumerate(range(0,16,step)):
            o=pat[i%len(pat)]
            if o is None: continue
            S.addn(bus,inst,key.pm(r+o),S.at(bar0+b,s16),S.spb/4*step*2.5,vel*(1 if s16%8==0 else .8),(-.3 if i%2 else .3)*.6,gain,send,rel=.6,hum=.004)
# ---------- 鼓 ----------
_KB=kick(1,46,.42,.6); _SNb=snare(1,.2); _H=hat(.8); _OH=hat(1,True)
DRUM={
 'drive': dict(k='x.......x.x.....',s='....x.......x...',t='x..x..x.x..x..x.',h='..x...x...x...x.'),
 'gallop':dict(k='x.......x.......',s='....x.......x...',t='x.xx.xx.x.xx.xx.',h='x.x.x.x.x.x.x.x.'),
 'four':  dict(k='x...x...x...x...',s='....x.......x...',t='x.x.x.x.x.x.xxxx',h='x.x.x.x.x.x.x.x.'),
 'half':  dict(k='x.........x.....',s='........x.......',t='x.....x...x.....',h='x...x...x...x...'),
 'march': dict(k='x.......x.......',s='....x..x....x.xx',t='x...x...x...x...',h='x.x.x.x.x.x.x.x.'),
 'taiko': dict(t='x..x..x.x...x.x.',k='x.......x.......'),
 'soft':  dict(t='x.......x.......',h='....x.......x...'),
 'light': dict(k='x.......x.......',h='..x...x...x...x.',t='......x.......x.'),
}
def drums(S,bar0,bars,style,lvl=1.,fill=True,taiko=True,hats=True,kick_on=True):
    P=DRUM[style]
    for b in range(bars):
        lastb=(b==bars-1) and fill
        for s16 in range(16):
            t=S.at(bar0+b,s16)
            if kick_on and P.get('k','')[s16:s16+1]=='x' and not (lastb and s16>=12):
                S.add('drums',_KB,t,0,.62*lvl,.03); S.kicks.append(t)
            if P.get('s','')[s16:s16+1]=='x' and not (lastb and s16>=8): S.add('drums',_SNb,t,0,.42*lvl,.16)
            if taiko and P.get('t','')[s16:s16+1]=='x':
                lo=(s16%8==0); sig,pre=note('taiko_drum',41 if lo else 45,.5,.95 if s16%4==0 else .72,rel=.4)
                S.add('drums',sig,t-pre,(.2 if s16%2 else -.2),(.6 if lo else .8)*lvl,.18)
            if hats and P.get('h','')[s16:s16+1]=='x': S.add('drums',_H,t,.25,.45*lvl,.04)
            if lastb and s16>=8:   # 每段最后一小节：太鼓滚奏推进下一段
                sig,pre=note('taiko_drum',45 if s16%2 else 48,.4,.6+.4*(s16-8)/8,rel=.3)
                S.add('drums',sig,t-pre,(.3 if s16%2 else -.3),.8*lvl,.2)
def timp(S,bar0,root_class,base,roll=False,gain=.7):
    key=S.key; m=key.pm(key.near_class(root_class,base))
    if roll:
        for i in range(16):
            sig,pre=note('timpani',m,.2,.35+.55*i/16,rel=.2); S.add('drums',sig,S.at(bar0,i)-pre,0,gain,.2)
    else:
        sig,pre=note('timpani',m,1.2,.95,rel=.8); S.add('drums',sig,S.at(bar0)-pre,0,gain,.25)
def boom(S,t,v=1.):
    S.add('fx',impact(.9*v),t,0,.8,.2); S.add('fx',crash(.8*v),t,0,.45,.3)
def swell(S,t,sec):
    S.add('fx',revcym(1,sec),t-sec,0,.55,.15)
