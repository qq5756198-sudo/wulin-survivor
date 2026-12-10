# v12：战斗掉落物图标（烤肉、金杯、吸星珠）
import sys,io,base64,json
from PIL import Image
import numpy as np
NA='/home/user/assets/ks/Assets/NinjaAdventure/'
OUT=json.load(open(sys.argv[1]))
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def b64(im):bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
def outline(im,col=(7,4,13)):
    a=np.asarray(im).copy();al=a[...,3]>0;n=np.zeros_like(al)
    n[1:]|=al[:-1];n[:-1]|=al[1:];n[:,1:]|=al[:,:-1];n[:,:-1]|=al[:,1:]
    e=n&~al;a[e]=(*col,255);return Image.fromarray(a,'RGBA')
def gmap(im,stops):
    a=np.asarray(im).astype(np.float32);L=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)/255.
    L=np.clip(L*1.15,0,1);xs=[p for p,_ in stops];out=a.copy()
    for ch in range(3):out[...,ch]=np.interp(L,xs,[c[ch] for _,c in stops])
    return Image.fromarray(out.astype(np.uint8),'RGBA')
def ramp(*cs):n=len(cs);return [(i/(n-1),H(c)) for i,c in enumerate(cs)]
for k,p,rp in [('drop_meat','Items/Food/Beaf.png',None),('drop_gold','Items/Treasure/GoldCup.png',None),('drop_vac','Items/Food/SeedLarge.png',ramp('041218','0e4a5a','30c8e0','b0fbff','ffffff'))]:
    im=Image.open(NA+p).convert('RGBA');im=im.crop(im.getbbox())
    if rp:im=gmap(im,rp)
    w,h=im.size;c=Image.new('RGBA',(w+2,h+2));c.paste(im,(1,1),im);c=outline(c)
    OUT['ico_'+k]=dict(src=b64(c),fw=c.width,fh=c.height,n=1,ax=c.width//2,ay=c.height//2)
json.dump(OUT,open(sys.argv[1],'w'))
print('v12 drops ok')
