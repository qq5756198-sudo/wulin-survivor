# V126 黑漆描金：把开源纹样和图形铸成有明暗的鎏金浮雕。只需要 numpy、scipy、Pillow 和 rsvg-convert。
import numpy as np, subprocess, io, os, re
from PIL import Image, ImageDraw, ImageFilter, ImageChops
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gf, sobel
HERE=os.path.dirname(os.path.abspath(__file__));PAT=HERE+'/han/';ROOT=os.path.abspath(HERE+'/../../..')
CLIENT=ROOT+'/dist/client/';ART=CLIENT+'art105/'
def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
GOLD=['#2c190b','#7a4f20','#bf8d43','#ecce8a','#fff6d6']
GOLD2=['#1f130a','#5b3b1a','#946a33','#c9a05a','#f0d79b']   # 暗金
IRON=['#121419','#343a45','#626c7a','#98a4b0','#dbe4ea']
JADE=['#0c1f1b','#1f5145','#3d8b73','#7cc7a5','#d5f5de']
LAPI=['#0d1530','#24407c','#3d6fbe','#7fb0ea','#dcefff']
AMET=['#1d1130','#4b2d7a','#7f55bd','#b793ea','#f0e2ff']
VERM=['#260707','#6d1512','#a92a1c','#dc5a37','#ffc09a']
def ramp(v,cols,hard=.55):
    # v 0..1 → 五档颜色，档与档之间收得比较紧（硬边）
    c=np.stack([hexc(x) for x in cols]);t=np.clip(v,0,1)*4;i=np.clip(np.floor(t).astype(int),0,3);f=t-i
    k=hard/2;f=np.clip((f-.5)/(1-hard+1e-6)+.5,0,1);f=f*f*(3-2*f)
    return c[i]*(1-f[...,None])+c[i+1]*f[...,None]
def relief(m,w,cols=GOLD,light=(-.45,-.75,.62),prof='round',blur=.8,base=.5,amp=.62,hard=.55):
    """m: 0..1 蒙版（高分辨率）→ RGBA 浮雕"""
    b=m>.5;d=edt(b);x=np.clip(d/w,0,1)
    h=(np.sin(x*np.pi/2) if prof=='round' else x)*w
    h=gf(h,blur);gx=sobel(h,1)/8;gy=sobel(h,0)/8
    n=np.stack([-gx,-gy,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    l=np.array(light,float);l/=np.linalg.norm(l);v=(n@l);flat=l[2]
    v=base+(v-flat)*amp/ .62
    rgb=ramp(v,cols,hard);a=np.clip(m,0,1)*255
    return Image.fromarray(np.dstack([rgb,a]).clip(0,255).astype('uint8'),'RGBA')
def ink(m,r,col='#0b0607',a=1.0):
    d=edt(m<=.5);k=np.clip(r+.5-d,0,1);k=np.where(m>.5,1,k)
    c=hexc(col);return Image.fromarray(np.dstack([np.full(m.shape,c[0]),np.full(m.shape,c[1]),np.full(m.shape,c[2]),k*255*a]).astype('uint8'),'RGBA')
def shadow(m,dx,dy,b,a=.6):
    k=gf(np.roll(np.roll(m,dy,0),dx,1),b)*255*a
    z=np.zeros(m.shape);return Image.fromarray(np.dstack([z,z,z,k]).astype('uint8'),'RGBA')
def comp(*ims):
    o=Image.new('RGBA',ims[0].size,(0,0,0,0))
    for i in ims:o.alpha_composite(i)
    return o
def down(im,w,h):
    # 预乘再缩，边缘不发灰
    a=np.asarray(im,float);al=a[...,3:]/255;p=np.dstack([a[...,:3]*al,a[...,3:]]).astype('float32')
    ch=[Image.fromarray(p[...,i],'F').resize((w,h),Image.LANCZOS) for i in range(4)]
    q=np.dstack([np.asarray(c) for c in ch]);al=np.clip(q[...,3:]/255,1e-4,1);return Image.fromarray(np.dstack([np.clip(q[...,:3]/al,0,255),np.clip(q[...,3:],0,255)]).astype('uint8'),'RGBA')
def mask_draw(size,fn):
    im=Image.new('L',size,0);fn(ImageDraw.Draw(im));return np.asarray(im,float)/255
def svgmask(path,w,h=None):
    h=h or w;t=open(path,encoding='utf8').read().replace('currentColor','#fff')
    p=subprocess.run(['rsvg-convert','-w',str(w),'-h',str(h),'--keep-aspect-ratio'],input=t.encode(),capture_output=True)
    im=Image.open(io.BytesIO(p.stdout)).convert('RGBA');c=Image.new('L',(w,h),0);c.paste(im.split()[3],((w-im.width)//2,(h-im.height)//2));return np.asarray(c,float)/255
def noise(h,w,s,seed=1):
    r=np.random.default_rng(seed).normal(size=(h,w));return gf(r,s)
def lacquer(w,h,top='#241619',bot='#0f0a0d',glow='#4a2220',ga=.35,grain=2.2,seed=3):
    y=np.linspace(0,1,h)[:,None,None];c=hexc(top)*(1-y)+hexc(bot)*y;c=np.repeat(c,w,1)
    X,Y=np.meshgrid(np.linspace(-1,1,w),np.linspace(0,1,h));g=np.exp(-((X)**2*1.4+(Y)**2*5))[...,None]*ga
    c=c*(1-g)+hexc(glow)*g;c+=noise(h,w,(.6,7),seed)[...,None]*grain*2.2+noise(h,w,.7,seed+1)[...,None]*grain*.9
    return Image.fromarray(np.dstack([c,np.full((h,w),255)]).clip(0,255).astype('uint8'),'RGBA')
def put(m,im):  # 用蒙版裁
    a=np.asarray(im).copy();a[...,3]=(a[...,3]*np.clip(m,0,1)).astype('uint8');return Image.fromarray(a,'RGBA')

def save(im,path,q=90,aq=96):
    os.makedirs(os.path.dirname(path),exist_ok=True);im.save(path,'WEBP',quality=q,method=6,alpha_quality=aq,exact=False);return os.path.getsize(path)
def shape_mask(sh,q):
    """把一个图形裁到有内容的地方，再放进 q×q 的方块里，这样每个图标看上去一样大"""
    t=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{sh["vb"]}" fill="#fff">{sh["body"]}</svg>'
    p=subprocess.run(['rsvg-convert','-w',str(q),'-h',str(q),'--keep-aspect-ratio'],input=t.encode(),capture_output=True)
    a=np.asarray(Image.open(io.BytesIO(p.stdout)).convert('RGBA').split()[3],float)/255;ys,xs=np.where(a>.2)
    a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];k=q/max(a.shape)
    a=np.asarray(Image.fromarray((a*255).astype('uint8')).resize((max(1,round(a.shape[1]*k)),max(1,round(a.shape[0]*k))),Image.LANCZOS),float)/255
    m=np.zeros((q,q));y=(q-a.shape[0])//2;x=(q-a.shape[1])//2;m[y:y+a.shape[0],x:x+a.shape[1]]=a;return m
def cast(sh,cols=GOLD,px=96,SS=3,bevel=2.6,o=.86):
    """一个图形 → px×px 的鎏金浮雕：大面微鼓，边上倒角，硬边分色"""
    z=px/32*SS;n=px*SS;q=int(n*o);m=np.zeros((n,n));p=(n-q)//2;m[p:p+q,p:p+q]=shape_mask(sh,q)
    d=edt(m>.5);h=np.sin(np.clip(d/(bevel*z),0,1)*np.pi/2)*bevel*z+np.sqrt(np.clip(d,0,None))*z*.42
    h=gf(h,2.1);gx=sobel(h,1)/8;gy=sobel(h,0)/8;nn=np.stack([-gx,-gy,np.ones_like(h)],-1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True);l=np.array([-.45,-.75,.62]);l/=np.linalg.norm(l);v=nn@l
    yy=np.linspace(.10,-.12,n)[:,None];v=.53+(v-l[2])*.95+yy
    im=Image.fromarray(np.dstack([ramp(v,cols,.5),m*255]).clip(0,255).astype('uint8'),'RGBA')
    return down(comp(shadow(m,0,int(1.4*z),1.4*z,.7),ink(m,1.15*z),im),px,px)
