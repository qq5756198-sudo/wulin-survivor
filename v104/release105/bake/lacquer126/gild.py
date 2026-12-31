# V127 图标的“铸造间”：3D 小物件镀金嵌珐琅，单色剪影分块上材料，再把几层拼成一件。用法见 recipes.py
import sys,os,io,re,json,math,subprocess,functools,numpy as np,cv2
from lib import *
from scipy.ndimage import label
F3=HERE+'/f3/';SHAPE=json.load(open(HERE+'/shapes.json',encoding='utf8'))
S=384                                        # 制作时的边长，最后再缩
R={'gold':['#1d0f05','#6b4218','#c08c3c','#f0cf84','#fff8dc'],
   'bronze':['#160b05','#4a2a14','#8c5a2c','#c8935a','#f3d3a4'],
   'silver':['#15140f','#4a4a4c','#94979c','#d6d8d8','#ffffff'],
   'ivory':['#1d140b','#6d553a','#b99f77','#ead9b4','#fffbec'],
   'red':['#1f0404','#6d120d','#b8301c','#ea6f45','#ffd2ae'],
   'jade':['#04140f','#14493a','#2f8a6c','#77cda6','#dcf8e2'],
   'blue':['#060c1d','#1b3360','#33629c','#76a8d6','#dfeefa'],
   'violet':['#0e0818','#362158','#66479a','#a186cd','#eaddf8'],
   'dark':['#060406','#1d161b','#40353b','#7d6d70','#cdbcab'],
   'iron':['#0b0d11','#2a303a','#535d6b','#8d99a8','#d9e2ea'],
   'fire':['#3a0a04','#a62a0c','#ea6a1c','#ffb648','#fff3b8'],
   'ice':['#0a1d2c','#2a6282','#5aa6c8','#a6dcec','#f2fdff'],
   'pink':['#26080f','#7c2438','#c4546a','#ee9fa4','#ffe3dc']}
RA={k:np.stack([hexc(x) for x in v]) for k,v in R.items()}
def ramp2(t,m,hard=.3):
    c=RA[m];t=np.clip(t,0,1)*4;i=np.clip(np.floor(t).astype(int),0,3);f=np.clip((t-i-.5)/(1-hard)+.5,0,1);f=f*f*(3-2*f);return c[i]*(1-f[...,None])+c[i+1]*f[...,None]
def svg_of(ref):
    q=SHAPE[ref];return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{q["vb"]}" fill="#fff">{q["body"]}</svg>'
def raster(svg,px):
    r=subprocess.run(['rsvg-convert','-w',str(px),'-h',str(px),'--keep-aspect-ratio'],input=svg.encode(),capture_output=True)
    return np.asarray(Image.open(io.BytesIO(r.stdout)).convert('RGBA'),float)/255
def fit(a,q,thr=.2):
    """裁到有内容的地方，长边缩到 q"""
    al=a[...,3];ys,xs=np.where(al>thr);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];z=q/max(a.shape[:2]);w,h=max(1,round(a.shape[1]*z)),max(1,round(a.shape[0]*z))
    p=np.dstack([a[...,:3]*a[...,3:],a[...,3:]]).astype('float32');p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC).clip(0,1);al=p[...,3:];return np.dstack([(p[...,:3]/np.maximum(al,1e-3)).clip(0,1),al])
def light(h,l=(-.45,-.75,.62)):
    gx=sobel(h,1)/8;gy=sobel(h,0)/8;n=np.stack([-gx,-gy,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);l=np.array(l);l=l/np.linalg.norm(l);return n@l-l[2]
def edge(al,w,b=1.6):
    d=edt(np.pad(al>.5,2))[2:-2,2:-2];return light(gf(np.sin(np.clip(d/w,0,1)*np.pi/2)*w,b))
# —— 彩色 3D 小物件：看颜色认材料，看明暗定深浅 ——
HUES=[('red',338,14),('gold',22,64),('jade',72,186),('blue',194,248),('violet',256,302),('pink',310,334)]
def soft(h,a,b,w=6):
    c=((a+b)/2+(180 if a>b else 0))%360;hw=((b-a)%360)/2;d=np.abs((h-c+180)%360-180);return np.clip((hw+w-d)/(2*w),0,1)
def mats(rgb,to):
    x=cv2.cvtColor((rgb*255).astype('uint8'),cv2.COLOR_RGB2HSV_FULL).astype(float);h=x[...,0]*360/255;s=x[...,1]/255;v=x[...,2]/255
    neu=np.clip((.26-s)/.10,0,1);neu=np.maximum(neu,np.clip((.40-s)/.1,0,1)*((h>215)&(h<305)));dk=np.clip((.36-v)/.10,0,1)
    o={}
    for n,a,b in HUES:
        m=soft(h,a,b)*(1-neu)*(1-dk);k=to.get(n,to.get('*',n) if n!='gold' else n);k={'pink':'red'}.get(k,k) if n=='pink' and 'pink' not in to else k;o[k]=o.get(k,0)+m
    k=to.get('silver','silver');o[k]=o.get(k,0)+neu*(1-dk);k=to.get('dark','dark');o[k]=o.get(k,0)+dk;return o
def paint3d(a,to,k=1.0,lift=0.,sharp=1.15):
    al=np.clip((a[...,3]-.35)/.3,0,1);rgb=a[...,:3];W=mats(rgb,to);n=a.shape[0];m=max(a.shape[:2])
    W={q:cv2.GaussianBlur(np.asarray(w,'float32')*al.astype('float32'),(0,0),m*.004) for q,w in W.items()};T=sum(W.values())+1e-6
    L=rgb@np.array([.30,.59,.11]);b=al>.5;lo,hi=np.percentile(L[b],[3,97]);t=((L-lo)/(hi-lo+1e-6)).clip(0,1)
    base=cv2.GaussianBlur((t*b).astype('float32'),(0,0),m*.035)/np.maximum(cv2.GaussianBlur(b.astype('float32'),(0,0),m*.035),.05)
    t=.5+(t-.5)*.64+(t-base)*sharp*k;t=np.clip(t*.86+.06+edge(al,m*.018)*.42+lift,0,1);o=np.zeros(rgb.shape)
    for q,w in W.items():o+=ramp2(t,q)*(w/T)[...,None]
    return np.dstack([o/255,al])
# —— 单色剪影：按连在一起的块分开，大块在前，各上各的材料 ——
def blocks(m,small=.0009):
    b=m>.5;lab,n=label(b);ar=[(int((lab==i).sum()),i) for i in range(1,n+1)];ar.sort(reverse=True);out=[]
    for a,i in ar:
        if a>=small*b.sum(): out.append(lab==i)
    return out
def paint2d(a,ms,flat=.5,lift=0.):
    """ms: 材料名列表；'a>b' 从上到下由 a 过渡到 b。块比材料多时，多出来的用最后一种"""
    al=a[...,3];m=max(al.shape);H,Wd=al.shape;B=blocks(al);o=np.zeros((H,Wd,3));own=np.full((H,Wd),-1)
    if len(B)>1:
        ds=np.stack([edt(~x) for x in B]);own=ds.argmin(0)
    else: own[:]=0
    d=edt(np.pad(al>.5,2))[2:-2,2:-2];w=m*.030;h=np.sin(np.clip(d/w,0,1)*np.pi/2)*w+np.sqrt(d)*m*.0032;e=light(gf(h,m*.0055))
    yy=np.linspace(0,1,H)[:,None];xx=np.linspace(0,1,Wd)[None,:];face=flat+.23-.40*yy-.13*xx+.10*np.exp(-((xx+yy*.55-.52)/.13)**2)+lift;t=np.clip(face+e*1.0,0,1)
    for i in range(max(1,len(B))):
        q=ms[min(i,len(ms)-1)];k=own==i
        if '>' in q:
            p,r=q.split('>');ys=np.where(B[i].any(1))[0];u=np.clip((np.arange(H)-ys[0])/max(1,ys[-1]-ys[0]),0,1);u=np.clip((u-.35)/.3,0,1)[:,None,None];c=ramp2(t,p)*(1-u)+ramp2(t,r)*u
        else: c=ramp2(t,q)
        o[k]=c[k]
    return np.dstack([o/255,al])
@functools.lru_cache(None)
def source(src):
    """f: 微软 Fluent 3D 小物件  w: withicons 立体款  g: Game-icons 剪影  s: own.py 里的底板  t: 一个字  其余写明是哪一套"""
    if src[:2]=='f:': return np.asarray(Image.open(F3+src[2:]+'.webp').convert('RGBA'),float)/255,'3d'
    if src[:2]=='s:':
        from own import SH
        return raster(SH[src[2:]],640),'2d'
    a=raster(svg_of(src),640)
    if src[:2] in('g:','t:'): return a,'2d'
    x=a[a[...,3]>.6][:,:3];return a,('2d' if len(x) and x.min()>.98 else '3d')
def turn(a,deg):
    H,W=a.shape[:2];n=int(math.hypot(H,W))+2;M=cv2.getRotationMatrix2D((W/2,H/2),deg,1);M[0,2]+=n/2-W/2;M[1,2]+=n/2-H/2
    p=np.dstack([a[...,:3]*a[...,3:],a[...,3:]]).astype('float32');p=cv2.warpAffine(p,M,(n,n),flags=cv2.INTER_CUBIC).clip(0,1);al=p[...,3:];return np.dstack([(p[...,:3]/np.maximum(al,1e-3)).clip(0,1),al])
def layer(src,mat=None,s=1.,x=0.,y=0.,r=0.,fx=False,fy=False,k=1.,lift=0.,cut=None,flat=.5,pr=0.,rec=None,line=.011):
    # pr 先转正再裁；cut=(左,上,宽,高) 按比例裁；s 长边占图标的比例；x、y 往右、往下挪；r 逆时针转
    a,kind=(np.asarray(stack(rec,line),float)/255,'ready') if rec else source(src)
    if pr:a=turn(a,pr)
    if cut is not None: l,t,w,h=cut;H,W=a.shape[:2];a=a[int(t*H):int((t+h)*H),int(l*W):int((l+w)*W)]
    a=fit(a,int(S*.9*s))
    if fx:a=a[:,::-1]
    if fy:a=a[::-1]
    p=a if kind=='ready' else paint3d(a,mat or {},k,lift) if kind=='3d' else paint2d(a,(mat if isinstance(mat,(list,tuple)) else [mat]) if mat else ['gold'],flat,lift)
    q=np.dstack([p[...,:3]*p[...,3:],p[...,3:]]).astype('float32');H,W=q.shape[:2];M=cv2.getRotationMatrix2D((W/2,H/2),r,1);M[0,2]+=S/2-W/2+x*S;M[1,2]+=S/2-H/2+y*S
    c=cv2.warpAffine(q,M,(S,S),flags=cv2.INTER_CUBIC).clip(0,1);al=c[...,3:];return Image.fromarray((np.dstack([(c[...,:3]/np.maximum(al,1e-3)).clip(0,1),al])*255).astype('uint8'),'RGBA')
def stack(rec,line=.011,sh=False):
    """rec: 一层或几层；一层写成 (来源, {参数})。来源写 '@' 时，参数里的 rec 是先拼好的一组"""
    if isinstance(rec,(tuple,str)): rec=[rec]
    ls=[];u=np.zeros((S,S))
    for it in rec:
        src,o=(it,{}) if isinstance(it,str) else (it[0],dict(it[1]) if len(it)>1 else {})
        im=layer(src,**o);m=np.asarray(im)[...,3]/255.;ls+=[ink(m,S*line),im];u=np.maximum(u,m)
    return comp(*(([shadow(u,0,int(S*.018),S*.018,.75)] if sh else [])+ls))
def make(rec,px=128,line=.011): return down(stack(rec,line,True),px,px)
