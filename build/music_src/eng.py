# 武林幸存者 配乐引擎：采样民乐（FluidR3_GM）+ 合成电子层，离线渲染成可无缝循环的曲子
import numpy as np, os, math, random
from scipy.signal import butter, sosfilt, oaconvolve
SR=44100
_S={}; _NORM={}
_LIVE={}
def _live(inst):
    # 有些乐器高音区的采样是空的（低音提琴 58 以上全是静音），当作没有
    if inst not in _LIVE:
        ok=[]
        for f in os.listdir(f'/tmp/mz/s/{inst}'):
            a=np.load(f'/tmp/mz/s/{inst}/{f}',mmap_mode='r')
            if len(a) and float(np.abs(a[:SR]).max())>1e-4: ok.append(int(f[:-4]))
        _LIVE[inst]=sorted(ok)
    return _LIVE[inst]
def samp(inst,m):
    k=(inst,m)
    if k in _S: return _S[k]
    av=_live(inst)
    if m not in av:
        n=min(av,key=lambda x:abs(x-m)); a,_=samp(inst,n); _S[k]=(a,n); return _S[k]
    a=np.load(f'/tmp/mz/s/{inst}/{m}.npy').astype(np.float32)
    pk=np.abs(a).max()+1e-9; i=np.argmax(np.abs(a)>pk*0.02); a=a[max(0,i-20):]
    if inst not in _NORM:
        r=min(av,key=lambda x:abs(x-60))
        b=np.load(f'/tmp/mz/s/{inst}/{r}.npy')
        _NORM[inst]=1/(np.sqrt(np.mean(b[:SR//2]**2))+1e-9)
    a=a*_NORM[inst]*0.1
    _S[k]=(a,m); return _S[k]
def lp(x,f,o=2):
    f=min(f,SR*0.45); return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,f1,f2,o=2): return sosfilt(butter(o,[f1,min(f2,SR*.45)],'band',fs=SR,output='sos'),x)
def env_rel(n,rel_start,rel_len):
    e=np.ones(n,np.float32)
    if rel_start<n:
        r=np.exp(-np.arange(n-rel_start)/max(1,rel_len)*5.0); e[rel_start:]=r
    return e
def inst_note(inst,midi,dur,vel=.8,bend=None,rel=.18,att=0.0):
    a,n0=samp(inst,int(round(midi)))
    base=midi-n0
    L=min(len(a)-2,int((dur+rel)*SR))
    if L<=10: return np.zeros(10,np.float32)
    if bend is None and abs(base)<1e-6:
        y=a[:L].copy()
    else:
        t=np.arange(L)/SR
        off=base+(bend(t) if bend else 0)
        r=np.power(2.0,off/12.0); ph=np.cumsum(r)-r[0]
        ok=ph<len(a)-2; ph=ph[ok]; y=np.interp(ph,np.arange(len(a)),a).astype(np.float32)
        L=len(y)
    y*=env_rel(L,int(dur*SR),rel*SR)
    if att>0:
        k=min(L,int(att*SR)); y[:k]*=np.linspace(0,1,k)
    return y*(vel**1.4)
# ---------- 合成器 ----------
def saw(f,n,ph0=0.0):
    f=np.broadcast_to(np.asarray(f,np.float64),(n,)) if np.ndim(f)==0 else f
    ph=(np.cumsum(f/SR)+ph0)%1.0; return (2*ph-1).astype(np.float32)
def kick(v=1.0,tone=50,dec=.32,click=1.0):
    n=int(.5*SR); t=np.arange(n)/SR
    f=tone+ (150)*np.exp(-t*35); ph=np.cumsum(f/SR)
    y=np.sin(2*np.pi*ph)*np.exp(-t/dec*2.2)
    y+=click*0.5*hp(np.random.RandomState(1).randn(n)*np.exp(-t*300),1500)
    return (np.tanh(y*1.6)*v*0.9).astype(np.float32)
def snare(v=1.0,dec=.16,seed=2):
    n=int(.35*SR); t=np.arange(n)/SR; rs=np.random.RandomState(seed)
    nz=bp(rs.randn(n),1200,9000)*np.exp(-t/dec*3)
    tn=np.sin(2*np.pi*np.cumsum((190+60*np.exp(-t*40))/SR))*np.exp(-t*22)
    return ((nz*0.55+tn*0.6)*v).astype(np.float32)
def clap(v=1.0):
    n=int(.3*SR); t=np.arange(n)/SR; rs=np.random.RandomState(5); x=rs.randn(n)
    e=np.zeros(n)
    for d in (0,.011,.022): e+=np.where(t>=d,np.exp(-(t-d)*180),0)
    e+=np.where(t>=.03,np.exp(-(t-.03)*14)*.5,0)
    return (bp(x,900,5000)*e*0.7*v).astype(np.float32)
def hat(v=1.0,open_=False,seed=3):
    n=int((.35 if open_ else .07)*SR); t=np.arange(n)/SR; rs=np.random.RandomState(seed)
    y=hp(rs.randn(n),7000,3)*np.exp(-t*(9 if open_ else 70))
    return (y*0.35*v).astype(np.float32)
def shaker(v=1.0):
    n=int(.09*SR); t=np.arange(n)/SR; y=bp(np.random.RandomState(7).randn(n),4000,11000)*np.sin(np.pi*t/t[-1])**2
    return (y*0.25*v).astype(np.float32)
def gong_small(v=1.0,f0=620):
    n=int(1.6*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for r,a,d in ((1,1,.9),(1.47,.6,.6),(2.09,.4,.45),(2.73,.25,.3),(3.4,.15,.2)):
        f=f0*r*(1+0.09*(1-np.exp(-t*7)))  # 京剧小锣上扬
        y+=a*np.sin(2*np.pi*np.cumsum(f/SR))*np.exp(-t/d)
    y+=0.3*hp(np.random.RandomState(9).randn(n),3000)*np.exp(-t*40)
    return (y*0.22*v).astype(np.float32)
def gong_big(v=1.0,f0=110):
    n=int(5*SR); t=np.arange(n)/SR; y=np.zeros(n); rs=np.random.RandomState(11)
    for i in range(14):
        r=1+i*0.61+rs.rand()*0.3; a=1/(1+i*0.5); d=3.5/(1+i*0.25)
        sw=np.minimum(1,t/(0.05+i*0.03))
        y+=a*np.sin(2*np.pi*f0*r*t+rs.rand()*6)*np.exp(-t/d)*sw
    y+=0.15*lp(rs.randn(n),3000)*np.exp(-t*3)
    return (y*0.12*v).astype(np.float32)
def crash(v=1.0):
    a,_=samp('reverse_cymbal',60); y=a[::-1].copy(); 
    i=np.argmax(np.abs(y)>np.abs(y).max()*0.3); y=y[max(0,i-200):]
    return (y*v*0.55).astype(np.float32)
def revcym(v=1.0,length=None):
    a,_=samp('reverse_cymbal',60); i=len(a)-np.argmax(np.abs(a[::-1])>np.abs(a).max()*0.3)
    y=a[:i].copy()
    if length: y=y[-int(length*SR):]
    return (y*v*0.5).astype(np.float32)
def riser(sec,v=1.0):
    n=int(sec*SR); t=np.arange(n)/SR; x=np.random.RandomState(13).randn(n)
    seg=8; y=np.zeros(n)
    for i in range(seg):
        a=i*n//seg; b=(i+1)*n//seg+2000; b=min(b,n)
        fc=300*(40**(i/seg)); y[a:b]+= (bp(x[a:b],fc*.7,fc*1.6)*np.hanning(b-a))
    f=200+1800*(t/sec)**2; y+=0.25*saw(f,n)*(t/sec)
    return (y*(t/sec)**2*0.35*v).astype(np.float32)
def impact(v=1.0):
    n=int(2.5*SR); t=np.arange(n)/SR
    y=np.sin(2*np.pi*np.cumsum((35+90*np.exp(-t*10))/SR))*np.exp(-t*1.6)
    y+=0.4*lp(np.random.RandomState(17).randn(n),800)*np.exp(-t*4)
    return (np.tanh(y*1.4)*0.8*v).astype(np.float32)
def bass_note(f,dur,v=1.0,kind='sub',cut=600,glide_from=None):
    n=int((dur+0.03)*SR); t=np.arange(n)/SR
    ff=np.full(n,f,np.float64)
    if glide_from: ff=f+(glide_from-f)*np.exp(-t*30)
    ph=np.cumsum(ff/SR)
    if kind=='sub':
        y=np.sin(2*np.pi*ph)+0.25*lp(saw(ff,n),cut)
    elif kind=='reese':
        y=lp(saw(ff*1.004,n)+saw(ff*0.996,n,0.3)+0.6*np.sin(2*np.pi*ph),cut,2)*0.7+0.5*np.sin(2*np.pi*ph)
    else: # pluck bass
        y=lp(saw(ff,n),cut)*np.exp(-t*6)+0.8*np.sin(2*np.pi*ph)*np.exp(-t*3)
    e=np.minimum(1,t/0.004)*np.minimum(1,np.maximum(0,(dur+0.03-t))/0.03)
    return (np.tanh(y*e*1.2)*0.45*v).astype(np.float32)
def pad_chord(freqs,dur,v=1.0,cut=2200,att=.4,rel=.6,voices=5,seed=0):
    n=int((dur+rel)*SR); t=np.arange(n)/SR; y=np.zeros(n); rs=np.random.RandomState(seed)
    for f in freqs:
        for d in np.linspace(-14,14,voices):
            y+=saw(f*2**(d/1200),n,rs.rand())
    y=lp(y/len(freqs)/voices*2.2,cut,2)
    e=np.minimum(1,t/att)*np.where(t>dur,np.exp(-(t-dur)/rel*4),1)
    return (y*e*0.3*v).astype(np.float32)
def pluck_syn(f,dur,v=1.0,cut=3000,dec=6):
    n=int((dur+.25)*SR); t=np.arange(n)/SR
    y=saw(f,n)+saw(f*1.006,n,.4)*0.6+0.3*np.sign(np.sin(2*np.pi*f*t))
    y1=lp(y,cut*2.5); y2=lp(y,cut*0.35)
    m=np.exp(-t*dec); y=y1*m+y2*(1-m)
    e=np.minimum(1,t/0.003)*np.exp(-t*3)*np.where(t>dur,np.exp(-(t-dur)*20),1)
    return (y*e*0.22*v).astype(np.float32)
# ---------- 混音 ----------
def make_ir(sec=2.4,seed=21,bright=6000):
    n=int(sec*SR); t=np.arange(n)/SR; rs=np.random.RandomState(seed); out=[]
    for ch in range(2):
        x=rs.randn(n)*np.exp(-t/sec*6.9)
        x=lp(x,bright)*0.6+lp(x,1500)*0.4
        x[:int(.012*SR)]*=np.linspace(0,1,int(.012*SR))
        out.append(x)
    ir=np.stack(out,1); return (ir/np.sqrt((ir**2).sum()/2)*0.5).astype(np.float32)
BUSG={'drums':.6,'bass':.55,'lead':1.8,'arp':2.0,'inst':1.6,'lead2':5.0,'pad':1.3,'fx':1.0}
class Song:
    def __init__(s,bpm,bars,beats=4,seed=1):
        s.bpm=bpm; s.spb=60/bpm; s.bar=s.spb*beats; s.bars=bars; s.L=s.bar*bars
        s.ev=[]; s.kicks=[]; s.rs=random.Random(seed)
    def at(s,bar,step=0): return bar*s.bar+step*s.spb/4
    def add(s,bus,sig,t,pan=0.0,gain=1.0,send=0.15,hum=0.0):
        if hum: t+=s.rs.uniform(-hum,hum)
        s.ev.append((bus,sig,t,pan,gain,send))
    def render(s,master_gain=1.0,rev_sec=2.4,delay=None,sc_depth=.6,lp_curve=None):
        L=s.L; Li=int(round(L*SR)); N=3*Li+6*SR; buses={}
        def bus(nm):
            if nm not in buses: buses[nm]=np.zeros((N,2),np.float32)
            return buses[nm]
        rev=bus('_rev')
        def sendg(bn): return BUSG.get(bn,1.0)
        for (bn,sig,t,pan,g,send) in s.ev:
            pl=math.cos((pan+1)*math.pi/4); pr=math.sin((pan+1)*math.pi/4)
            for c in range(3):
                i=int(round(t*SR))+c*Li
                if i<0: continue
                j=min(N,i+len(sig)); seg=sig[:j-i]*g
                B=bus(bn); B[i:j,0]+=seg*pl*1.41; B[i:j,1]+=seg*pr*1.41
                if send>0: sg=send*sendg(bn); rev[i:j,0]+=seg*pl*sg*1.41; rev[i:j,1]+=seg*pr*sg*1.41
        # 侧链
        sc=np.ones(N,np.float32)
        if s.kicks:
            dl=int(.22*SR); shape=1-sc_depth*np.exp(-np.arange(dl)/SR*18)
            for k in s.kicks:
                for c in range(3):
                    i=int(round(k*SR))+c*Li; j=min(N,i+dl)
                    if i<N: sc[i:j]=np.minimum(sc[i:j],shape[:j-i])
        mix=np.zeros((N,2),np.float32)
        for nm,B in buses.items():
            if nm=='_rev': continue
            X=B*BUSG.get(nm,1.0)
            if nm=='lead' and delay:
                d=int(delay*SR); Y=X.copy()
                for k,(gl,gr) in enumerate(((0,.32),(.22,0),(0,.14),(.09,0))):
                    sh=(k+1)*d; Y[sh:,0]+=X[:-sh,0]*gl+X[:-sh,1]*gl; Y[sh:,1]+=X[:-sh,0]*gr+X[:-sh,1]*gr
                X=Y
            if nm in ('pad','bass','arp'): X=X*sc[:,None]
            mix+=X
            s.stats=getattr(s,'stats',{}); s.stats[nm]=float(np.sqrt(np.mean(X[int(L*SR):int(2*L*SR)]**2)))
        ir=make_ir(rev_sec)
        wet=np.stack([oaconvolve(hp(rev[:,0],180),ir[:,0])[:N],oaconvolve(hp(rev[:,1],180),ir[:,1])[:N]],1).astype(np.float32)
        mix+=wet
        s.stats['_wet']=float(np.sqrt(np.mean(wet[int(L*SR):int(2*L*SR)]**2)))
        mix[:,0]=hp(mix[:,0],28); mix[:,1]=hp(mix[:,1],28)
        a=Li; b=a+Li+int(2.5*SR)
        out=mix[a:b]
        if lp_curve is not None: pass
        return out
def master(x,target_rms_db=-15.0,ceiling=.95):
    rms=np.sqrt(np.mean(x**2))+1e-9; g=10**(target_rms_db/20)/rms; y=x*g
    y=np.tanh(y/ceiling)*ceiling  # 软限幅
    return y.astype(np.float32)

# ================= v62：音准修正、起音对齐、长音续接 =================
# 现在配乐听着别扭的几个客观原因（12-10 查出）：
#  1. 采样音准各差几音分到几十音分（笛子偏高 7、古筝偏低 4、合唱最多差 55 音分），一起奏就发虚发酸；tune.json 是逐个采样测出的偏差，这里反向修正。
#  2. 笛子、二胡、弦乐、铜管的采样起音慢（100–400 毫秒才到响度），音符听起来总比鼓点晚半拍；这里把采样提前，让“起到一半响”的那一刻落在拍上。
#  3. 采样只有 3.1 秒，长音超过就被硬切掉（咔一声）；这里用交叉淡化把持续段接长，结尾一定淡出。
import json as _json
_TUNE=_json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tune.json')))
_ATT={}
def _att(inst,n0,a):
    k=(inst,n0)
    if k not in _ATT:
        w=int(.005*SR); e=np.sqrt(np.convolve(a[:int(.9*SR)]**2,np.ones(w)/w,'same'))
        pk=e.max()+1e-9; i50=int(np.argmax(e>pk*.5)); i30=int(np.argmax(e>pk*.3))
        _ATT[k]=(i30,i50)
    return _ATT[k]
def _extend(a,need):
    # 把采样的持续段（1.0–2.9 秒）交叉淡化接长到 need 个采样点
    if len(a)>=need: return a
    s0,s1=int(1.0*SR),min(len(a),int(2.9*SR)); seg=a[s0:s1]; xf=int(.3*SR)
    if len(seg)<xf*2: return np.concatenate([a,np.zeros(need-len(a),np.float32)])
    out=a[:s1].copy(); fi=np.sqrt(np.linspace(0,1,xf)); fo=np.sqrt(np.linspace(1,0,xf))
    while len(out)<need:
        tail=out[-xf:]*fo+seg[:xf]*fi; out=np.concatenate([out[:-xf],tail,seg[xf:]])
    return out[:need]
def note(inst,midi,dur,vel=.8,bend=None,rel=.18,crisp=False,att=0.0):
    """返回 (信号, 提前量秒)。提前量让音符的“半响点”对齐拍子；crisp=True 把慢起音剪掉，适合快速旋律和顿音。"""
    a,n0=samp(inst,int(round(midi)))
    cents=_TUNE.get(inst,{}).get(str(n0),0.0)
    i30,i50=_att(inst,n0,a)
    off0=(midi-n0)-cents/100.0; rt=2**(off0/12)          # 变调后起音时间按 1/rt 伸缩
    if crisp and i50>int(.015*SR):
        st=max(0,i50-int(.003*SR)); a=a[st:].copy(); f=int(.004*SR); a[:f]*=np.linspace(0,1,f); pre=0.004
    else:
        pre=min(i50/rt,.2*SR)/SR
    total=dur+rel+pre
    need=int(total*SR*(2**(max(off0,0)/12))*1.05)+64
    a=_extend(a,need)
    L=int(total*SR)
    if bend is None and abs(off0)<1e-4:
        y=a[:L].copy()
    else:
        t=np.arange(L)/SR
        off=off0+(bend(np.maximum(t-pre,0)) if bend else np.zeros(L))
        r=np.power(2.0,off/12.0); ph=np.cumsum(r)-r[0]
        ok=ph<len(a)-2; ph=ph[ok]; y=np.interp(ph,np.arange(len(a)),a).astype(np.float32)
    L=len(y); e=np.ones(L,np.float32); rs=int((pre+dur)*SR)
    if rs<L: e[rs:]=np.exp(-np.arange(L-rs)/max(1,rel*SR)*5.0)
    f=min(L,int(.03*SR)); e[-f:]*=np.linspace(1,0,f)            # 结尾一定淡出，不会咔
    if att>0:
        k=min(L,int((att+pre)*SR)); e[:k]*=np.linspace(0,1,k)
    return (y*e*(vel**1.4)).astype(np.float32),pre
def limiter(x,ceiling=.89,look=.005,release=.12):
    # 前瞻限幅：不再用 tanh 硬压（会让大段落发糊发炸）
    n=len(x); a=np.abs(x).max(1); g=np.minimum(1.0,ceiling/(a+1e-9))
    w=int(look*SR); from scipy.ndimage import minimum_filter1d
    g=minimum_filter1d(g,2*w+1); out=np.empty(n,np.float32); c=1.0; rk=math.exp(-1/(release*SR))
    gg=g.astype(np.float64)
    # 释放平滑（逐点，numpy 循环太慢，用分块近似）
    from scipy.signal import lfilter
    sm,_=lfilter([1-rk],[1,-rk],gg,zi=[gg[0]*rk])
    sm=np.minimum(sm,gg)
    return (x*sm[:,None]).astype(np.float32)
def master2(x,target_rms_db=-18.0,ceiling=.89):
    rms=np.sqrt(np.mean(x**2))+1e-9; y=x*(10**(target_rms_db/20)/rms)
    return limiter(y,ceiling)
