import numpy as np, random, math
from eng import *
MODE={'gong':(0,[0,2,4,7,9]),'shang':(2,[0,2,5,7,10]),'jue':(4,[0,3,5,8,10]),'zhi':(7,[0,2,5,7,9]),'yu':(9,[0,3,5,7,10])}
CH={'I':(0,'M'),'ii':(2,'m'),'iii':(4,'m'),'IV':(5,'M'),'V':(7,'M'),'vi':(9,'m'),'bVII':(10,'M'),'V/vi':(4,'M')}
def m2f(m): return 440*2**((m-69)/12)
class Theory:
    def __init__(s,tonic,mode):
        s.tonic=tonic; off,_=MODE[mode]; s.gong=(tonic-off)%12
        s.pcs=sorted(((s.gong+i)%12) for i in [0,2,4,7,9])
        s.mode=mode
    def penta(s,lo,hi): return [m for m in range(lo,hi+1) if m%12 in s.pcs]
    def chord(s,name):
        r,q=CH[name]; root=(s.gong+r)%12
        third=4 if q=='M' else 3
        return [root,(root+third)%12,(root+7)%12]
    def root_midi(s,name,near):
        pc=s.chord(name)[0]; c=[m for m in range(near-6,near+7) if m%12==pc]; return c[0] if c else near
    def voicing(s,name,center=60):
        pcs=s.chord(name); out=[]
        for pc in pcs:
            c=min((m for m in range(center-6,center+7) if m%12==pc),key=lambda m:abs(m-center)); out.append(c)
        return sorted(out)
SLOW=[[(0,6),(6,2),(8,8)],[(0,4),(4,4),(8,4),(12,4)],[(0,3),(3,1),(4,4),(8,8)],[(0,8),(8,4),(12,4)],[(0,2),(2,2),(4,4),(8,2),(10,2),(12,4)],[(0,6),(6,2),(8,6),(14,2)]]
FAST=[[(0,2),(2,2),(4,2),(6,2),(8,4),(12,4)],[(0,3),(3,3),(6,2),(8,2),(10,2),(12,4)],[(0,1),(1,1),(2,2),(4,2),(6,2),(8,8)],[(0,2),(3,1),(4,2),(6,2),(8,2),(10,1),(11,1),(12,4)],[(0,4),(4,2),(6,2),(8,3),(11,1),(12,2),(14,2)],[(0,3),(3,1),(4,3),(7,1),(8,4),(12,2),(14,2)]]
ENDC=[[(0,4),(4,12)],[(0,2),(2,2),(4,12)],[(0,16)],[(0,6),(6,10)],[(0,3),(3,1),(4,12)]]
def gen_phrase(rs,th,prog,cells,cur,lo,hi,end='tonic',ups=(1,1,-1,-1)):
    pl=th.penta(lo,hi); idx=min(range(len(pl)),key=lambda i:abs(pl[i]-cur)); notes=[]
    tot=sum(len(c) for c in cells); k=0
    for b,cell in enumerate(cells):
        ch=th.chord(prog[b%len(prog)])
        for (st,ln) in cell:
            k+=1; last=(k==tot)
            if last:
                tgt_pc=th.tonic%12 if end=='tonic' else (th.tonic+7)%12 if end=='fifth' else ch[0]
                if tgt_pc not in th.pcs: tgt_pc=[p for p in ch if p in th.pcs][0]
                cand=[i for i in range(len(pl)) if pl[i]%12==tgt_pc]
                idx=min(cand,key=lambda i:abs(i-idx))
            elif st in (0,8):
                cand=[i for i in range(max(0,idx-3),min(len(pl),idx+4)) if pl[i]%12 in ch]
                if cand:
                    d=ups[b%4]; cand.sort(key=lambda i:abs(i-(idx+d))+rs.random()*1.2); idx=cand[0]
                else: idx=max(0,min(len(pl)-1,idx+rs.choice([-1,1])))
            else:
                d=ups[b%4]; step=rs.choice([d,d,d,-d,2*d,0,-d,d])
                idx=max(0,min(len(pl)-1,idx+step))
            notes.append((b,st,ln,pl[idx]))
    return notes
def score_mel(notes):
    ms=[n[3] for n in notes]; s=0
    for a,b in zip(ms,ms[1:]):
        if abs(a-b)>7: s-=3
        if a==b: s-=.5
    s-=max(0,(max(ms)-min(ms))-14)*1.5; s+=len(set(m%12 for m in ms))*.8
    return s
def gen_melody(seed,th,prog,fast,center,lo,hi,bars=8):
    best=None
    for tr in range(40):
        rs=random.Random(seed*1000+tr); lib=FAST if fast else SLOW
        c1=rs.choice(lib); c2=rs.choice(lib); c3=rs.choice(lib); e1=rs.choice(ENDC); e2=rs.choice(ENDC)
        ups=rs.choice([(1,1,-1,-1),(1,-1,1,-1),(-1,1,1,-1),(1,1,1,-1),(-1,-1,1,1)])
        p1=gen_phrase(rs,th,prog[:4] if len(prog)>=4 else prog,[c1,c2,c1,e1],center+rs.choice([-3,-2,0,2,3,5]),lo,hi,'fifth',ups)
        last=p1[-1][3]
        p2a=[n for n in p1 if n[0]<2]
        p2b=gen_phrase(rs,th,(prog[6:8] if len(prog)>=8 else prog[2:4]),[c3,e2],p2a[-1][3],lo,hi,'tonic',ups=(-1,-1,1,1))
        mel=p1+[(b+4,st,ln,m) for (b,st,ln,m) in p2a]+[(b+6,st,ln,m) for (b,st,ln,m) in p2b]
        sc=score_mel(mel)
        if best is None or sc>best[0]: best=(sc,mel)
    mel=best[1]
    if bars==16: mel=mel+[(b+8,st,ln,m) for (b,st,ln,m) in mel]
    return mel
# ---------- 演奏法 ----------
def vib(depth=.25,rate=5.5,delay=.22):
    return lambda t: depth*np.sin(2*np.pi*rate*t)*np.clip((t-delay)/.25,0,1)
def play_mel(S,mel,bar0,inst,style,th,gain=1.0,pan=0.0,send=.25,octv=0,bus='lead',vel=.85,legato=.95,tremolo=False):
    s16=S.spb/4; prev=None; pend=-1
    for i,(b,st,ln,m) in enumerate(mel):
        m=m+12*octv; t=S.at(bar0+b,st); dur=ln*s16*legato; v=vel*(1.0 if st in (0,8) else .85)*S.rs.uniform(.92,1.05)
        gap= prev is None or (t-pend)>s16*1.5
        if style=='flute':
            bend=None
            if dur>.35: bend=vib(.22,5.2,.25)
            if gap and S.rs.random()<.5:
                bend0=bend; bend=lambda tt,b0=bend0:(-1.0*np.exp(-tt*25))+(b0(tt) if b0 else 0)
            if gap and S.rs.random()<.3 and t>.06:
                pl=th.penta(m-1,m+5); up=[x for x in pl if x>m]
                if up: S.add(bus,inst_note(inst,up[0],.05,v*.8,rel=.03),t-.055,pan,gain,send)
            S.add(bus,inst_note(inst,m,dur,v,bend,rel=.12,att=.015),t,pan,gain,send,hum=.004)
        elif style=='erhu':
            pm=prev
            def bend(tt,pm=pm,m=m,d=dur,g=gap):
                y=np.zeros_like(tt)
                if pm is not None and not g and abs(pm-m)<=7: y+= (pm-m)*np.exp(-tt*28)
                if d>.3: y+=vib(.32,5.8,.15)(tt)
                return y
            S.add(bus,inst_note(inst,m,dur,v,bend,rel=.15,att=.03),t,pan,gain,send,hum=.004)
        elif style=='zheng':
            if tremolo and dur>.45:
                k=0; tt=0; st32=s16/2
                while tt<dur:
                    S.add(bus,inst_note(inst,m,st32*1.6,v*(0.75 if k%2 else .9),rel=.08),t+tt,pan,gain*0.8,send); tt+=st32; k+=1
            else:
                bend=None
                if dur>.5:
                    if S.rs.random()<.4: bend=lambda tt,d=dur:2*np.clip((tt-d*.45)/.12,0,1)*0  + np.clip((tt-.18)/.1,0,1)*vib(.4,4.5,0)(tt)
                    else: bend=vib(.35,4.8,.2)
                if gap and S.rs.random()<.25:  # 上滑
                    b0=bend; bend=lambda tt,b0=b0:-2*np.exp(-tt*14)+(b0(tt) if b0 else 0)
                S.add(bus,inst_note(inst,m,dur+.4,v,bend,rel=.5),t,pan,gain,send,hum=.003)
        elif style=='pipa':
            if dur>.35:
                k=0; tt=0; st32=s16/2
                while tt<dur:
                    S.add(bus,inst_note(inst,m,st32*1.4,v*(.7+.2*((k%4)==0)),rel=.05),t+tt,pan,gain*.75,send); tt+=st32; k+=1
            else:
                S.add(bus,inst_note(inst,m,dur+.2,v,rel=.25),t,pan,gain,send,hum=.003)
        elif style=='synth':
            S.add(bus,inst_note(inst,m,dur,v*.9,vib(.12,5,.3) if dur>.4 else None,rel=.1),t,pan,gain,send)
        else:
            S.add(bus,inst_note(inst,m,dur,v,rel=.3),t,pan,gain,send,hum=.003)
        prev=m; pend=t+ln*s16
def gliss(S,th,t,inst,lo,hi,down=False,sec=.45,gain=.6,pan=0.0,send=.3):
    pl=th.penta(lo,hi)
    if down: pl=pl[::-1]
    n=len(pl)
    for i,m in enumerate(pl):
        S.add('inst',inst_note(inst,m,.5,.55+.35*i/n,rel=.4),t+sec*i/n,pan+(-.3+.6*i/n),gain,send)
def arp(S,th,bar0,bars,prog,inst,pat,center,rate=4,gain=.5,pan=0.0,send=.18,cut=None,bus='arp',vfun=None):
    for b in range(bars):
        ch=prog[b%len(prog)]; r=th.root_midi(ch,center)
        pool=[m for m in th.penta(r,r+19)][:7]
        for k in range(16//rate*1 if rate==4 else 16//rate):
            pass
        steps=16//(4//rate) if rate<4 else 16
        step_len=4//rate if rate<=4 else 1
        n=0
        for s16 in range(0,16,step_len):
            m=pool[pat[n%len(pat)]%len(pool)]; n+=1
            v=.8 if s16%4==0 else .62
            if vfun: v*=vfun(b,s16)
            sig=inst_note(inst,m,S.spb/4*step_len*1.5,v,rel=.25) if not inst.startswith('syn') else pluck_syn(m2f(m),S.spb/4*step_len,v)
            if cut: sig=lp(sig,cut(b,s16)).astype(np.float32)
            S.add(bus,sig,S.at(bar0+b,s16),pan,gain,send,hum=.002)
def strum(S,th,t,ch,inst,center,gain=.5,pan=0,send=.2,down=True,vel=.8,dur=.6):
    vs=th.voicing(ch,center); vs=vs+[vs[0]+12]
    if not down: vs=vs[::-1]
    for i,m in enumerate(vs): S.add('inst',inst_note(inst,m,dur,vel,rel=.3),t+i*.012,pan,gain,send)
DR={
 'house':dict(k='x...x...x...x...',c='....x.......x...',h='..x...x...x...x.',sh='xxxxxxxxxxxxxxxx'),
 'break':dict(k='x.....x...x...x.',s='....x.......x...',h='x.x.x.x.x.x.x.x.'),
 'trap':dict(k='x......x..x.....',s='........x.......',h='x.x.x.x.x.x.xxx.'),
 'dnb':dict(k='x.........x.....',s='....x.......x...',h='x.x.x.x.x.x.x.x.',sh='xxxxxxxxxxxxxxxx'),
 'march':dict(k='x...x...x...x...',s='....x.......x..x',h='x.x.x.x.x.x.x.x.',t='x..x..x.x.x.x...'),
 'lofi':dict(k='x......x..x.....',s='....x.......x...',h='x.x.x.x.x.x.x.x.'),
 'soft':dict(k='x.......x.......',h='..x...x...x...x.',sh='x.x.x.x.x.x.x.x.'),
 'epic':dict(k='x...x...x...x...',s='....x.......x...',h='xxxxxxxxxxxxxxxx',t='x.x.x...x.x.x.xx'),
 'taiko':dict(t='x..x..x.x...x.x.',k='x.......x.......'),
 'halfepic':dict(k='x.......x.x.....',s='........x.......',h='x.x.x.x.x.x.x.x.',t='x...x...x..xx.x.'),
}
_K=kick(); _K2=kick(1,45,.45); _SN=snare(); _CL=clap(); _H=hat(); _OH=hat(1,True); _SH=shaker()
def drums(S,bar0,bars,style,lvl=1.0,fill=True,cut=None,swing=0.0,kick_on=True,hats_only=False):
    P=DR[style]
    for b in range(bars):
        lastb=(b==bars-1) and fill
        for s in range(16):
            t=S.at(bar0+b,s)+(swing*S.spb/4 if s%2 else 0)
            def put(sig,g,pan=0,send=.05):
                if cut: sig=lp(sig,cut(b,s)).astype(np.float32)
                S.add('drums',sig,t,pan,g*lvl,send)
            if kick_on and not hats_only and P.get('k','')[s:s+1]=='x' and not (lastb and s>=12 and style!='taiko'):
                put(_K if style not in('epic','halfepic','taiko') else _K2,1.0); S.kicks.append(t)
            if not hats_only:
                if P.get('s','')[s:s+1]=='x' and not (lastb and s>=8): put(_SN,.55,0,.12)
                if P.get('c','')[s:s+1]=='x' and not (lastb and s>=8): put(_CL,.6,0,.15)
                if P.get('t','')[s:s+1]=='x': put(inst_note('taiko_drum',48 if s%8==0 else 52,.5,.9 if s%4==0 else .7,rel=.4),.75,(-.25 if s%2 else .25),.2)
            if P.get('h','')[s:s+1]=='x': put(_H,.45*(1.0 if s%4==2 else .75),.2)
            if P.get('sh','')[s:s+1]=='x': put(_SH,.4*(1 if s%2 else .6),-.3)
            if lastb and not hats_only and s>=8 and style not in('soft','taiko'):
                put(_SN,.25+.4*(s-8)/8,0,.15)
            if lastb and style in('taiko','epic','halfepic','march') and s>=12:
                put(inst_note('taiko_drum',45,.4,.95,rel=.3),.8,(.3 if s%2 else -.3),.25)
def bassline(S,th,bar0,bars,prog,style,kind='sub',lvl=1.0,cut=600,oct_base=36):
    pats={'pump':'..x...x...x...x.','root8':'x.x.x.x.x.x.x.x.','sync':'x..x..x...x..x..','long':'x...............','drive':'xxxxxxxxxxxxxxxx','half':'x.......x.......','gallop':'x.xx.xx.x.xx.xx.'}
    p=pats[style]
    lvl*= {'long':.3,'half':.55}.get(style,1.0)
    for b in range(bars):
        ch=prog[b%len(prog)]; r=th.root_midi(ch,oct_base+6)
        hits=[i for i,c in enumerate(p) if c=='x']
        for j,s in enumerate(hits):
            nx=hits[j+1] if j+1<len(hits) else 16; ln=(nx-s)*S.spb/4*.9
            m=r+(12 if (style=='drive' and s%4==2) or (style=='gallop' and s%4==3) else 0)
            S.add('bass',bass_note(m2f(m),ln,1.0,kind,cut),S.at(bar0+b,s),0,lvl*.9,0)
def pads(S,th,bar0,bars,prog,lvl=1.0,center=60,kind='saw',cut=2200,per=1):
    b=0
    while b<bars:
        ch=prog[b%len(prog)]; vs=th.voicing(ch,center)
        dur=S.bar*per
        if kind=='saw': sig=pad_chord([m2f(m) for m in vs+[vs[0]-12]],dur,1.0,cut,seed=b)
        else:
            sig=None
            for m in vs:
                x=inst_note(kind,m,min(dur,2.9),.7,rel=.6,att=.08)
                sig=x if sig is None else (sig[:len(x)]+x[:len(sig)]) if len(sig)!=len(x) else sig+x
        S.add('pad',sig,S.at(bar0+b),0,lvl,.35); b+=per
