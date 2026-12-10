# v9 场景特殊怪物：六套人形素材调成外星配色 + 三种旧怪放大变色；宝箱
import sys,io,base64,json
from PIL import Image
import numpy as np
MH='/home/user/assets/mh3/r/';NA='/home/user/assets/ks/Assets/NinjaAdventure/'
OUT=json.load(open(sys.argv[1]))
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ramp(*cs):n=len(cs);return [(i/(n-1),H(c)) for i,c in enumerate(cs)]
def b64(im):bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
def unb64(s):return Image.open(io.BytesIO(base64.b64decode(s.split(',',1)[1]))).convert('RGBA')
def gmap(im,stops,gain=1.1):
    a=np.asarray(im).astype(np.float32);L=np.clip((a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)/255.*gain,0,1)
    xs=[p for p,_ in stops];out=a.copy()
    for ch in range(3):out[...,ch]=np.interp(L,xs,[c[ch] for _,c in stops])
    return Image.fromarray(out.astype(np.uint8),'RGBA')
def outline(im,col=(7,4,13)):
    a=np.asarray(im).copy();al=a[...,3]>0;n=np.zeros_like(al)
    n[1:]|=al[:-1];n[:-1]|=al[1:];n[:,1:]|=al[:,:-1];n[:,:-1]|=al[:,1:]
    e=n&~al;a[e]=(*col,255);return Image.fromarray(a,'RGBA')
def frames(path,fw):
    im=Image.open(path).convert('RGBA');n=im.width//fw
    return [im.crop((i*fw,0,i*fw+fw,im.height)) for i in range(n)]
def put(key,frs,ax,ay):
    w,h=frs[0].size;st=Image.new('RGBA',(w*len(frs),h))
    for i,c in enumerate(frs):st.paste(c,(i*w,0))
    OUT[key]=dict(src=b64(st),fw=w,fh=h,n=len(frs),ax=ax,ay=ay)
CH={
 'ch10':('/home/user/assets/extra/FREE_Kobold Warrior 2D Pixel Art/Sprites/without_outline/',148,{'run':'RUN','atk':'ATTACK 1','hit':'IDLE','death':'IDLE'},ramp('02080c','0a2a3a','1a6a80','50c0d8','d0fbff')),
 'ch11':('/home/user/assets/mh3/r/Huntress 2/Sprites/Character/',100,{'run':'Run','atk':'Attack','hit':'Get Hit','death':'Death'},ramp('0c0402','4a1a0a','a8501c','f0a050','fff0c8')),
 'ch13':('/home/user/assets/extra/Knight 2D Pixel Art/Sprites/without_outline/',96,{'run':'RUN','atk':'ATTACK 1','hit':'HURT','death':'DEATH'},ramp('02060c','12284a','2a6aa8','80c8ff','f0fbff')),
 'ch14':('/home/user/assets/mh3/r/Medieval Warrior Pack 2/Sprites/',150,{'run':'Run','atk':'Attack2','hit':'Take Hit','death':'Death'},ramp('0a020c','3a0a3a','8a2a8a','e070d8','ffe0ff')),
}
for k,(d,fw,an,rp) in CH.items():
    A={a:frames(d+f+'.png',fw) for a,f in an.items()}
    U=None
    for a,frs in A.items():
        for f in frs:
            b=f.getbbox()
            if b:U=b if U is None else (min(U[0],b[0]),min(U[1],b[1]),max(U[2],b[2]),max(U[3],b[3]))
    rb=A['run'][0].getbbox();cx=(rb[0]+rb[2])//2;foot=rb[3]
    U=(U[0]-1,U[1]-1,U[2]+1,U[3]+1)
    for a,frs in A.items():
        put(k+'_'+a,[outline(gmap(f.crop(U),rp)) for f in frs],cx-U[0],foot-U[1])
rp=ramp('04060c','2a3a50','7a90b0','d0e8ff','ffffff')
for a,sa in [('run','walk'),('atk','atk'),('hit','hit'),('death','death')]:
    v=OUT['skel_'+sa];OUT['ch12_'+a]=dict(v,src=b64(gmap(unb64(v['src']),rp,1.7)))
json.dump(OUT,open(sys.argv[1],'w'))
print('v10 champs ok')
