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
 'ch1':('Medieval Warrior Pack 3/Sprites/',135,{'run':'Run','atk':'Attack3','hit':'Get Hit','death':'Death'},ramp('0a0404','3a1a10','8a3a18','e07a2a','ffd080')),
 'ch5':('Medieval King Pack 2/Sprites/',160,{'run':'Run','atk':'Attack3','hit':'Take Hit','death':'Death'},ramp('06060a','24222c','4a4654','8a8494','d0c8d8')),
 'ch6':('Huntress/Sprites/',150,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'},ramp('040a14','10305a','3a80c0','9ad8ff','f0ffff')),
 'ch7':('Fantasy Warrior/Sprites/',162,{'run':'Run','atk':'Attack2','hit':'Take hit','death':'Death'},ramp('040a0c','10343a','2a7a80','70e0d8','e0fff8')),
 'ch8':('Martial Hero 2/Sprites/',200,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'},ramp('0a0204','4a0a14','a82028','ff6a4a','ffe0c0')),
 'ch9':('Evil Wizard 3/Sprites/',140,{'run':'Walk','atk':'Attack','hit':'Get hit','death':'Death'},ramp('060a04','1a3a10','4a8a20','a8e050','f0ffc0')),
}
for k,(d,fw,an,rp) in CH.items():
    A={a:frames(MH+d+f+'.png',fw) for a,f in an.items()}
    U=None
    for a,frs in A.items():
        for f in frs:
            b=f.getbbox()
            if b:U=b if U is None else (min(U[0],b[0]),min(U[1],b[1]),max(U[2],b[2]),max(U[3],b[3]))
    rb=A['run'][0].getbbox();cx=(rb[0]+rb[2])//2;foot=rb[3]
    U=(U[0]-1,U[1]-1,U[2]+1,U[3]+1)
    for a,frs in A.items():
        put(k+'_'+a,[outline(gmap(f.crop(U),rp)) for f in frs],cx-U[0],foot-U[1])
# 放大的旧怪：重新上色
for k,src,rp in [('ch2','eye',ramp('0a0410','3a1050','8a30b0','e080ff','fff0ff')),('ch3','mush',ramp('040a08','104a3a','30a080','b0ff60','f8ffe0')),('ch4','gob',ramp('0a0604','4a2a08','a87018','ffd040','fff8d0'))]:
    for a,sa in [('run','fly' if src=='eye' else 'run'),('atk','atk'),('hit','hit'),('death','death')]:
        v=OUT[src+'_'+sa];im=gmap(unb64(v['src']),rp,1.0)
        OUT[k+'_'+a]=dict(v,src=b64(im))
# 宝箱（关 / 开）
ch=Image.open(NA+'Items/Treasure/BigTreasureChest.png').convert('RGBA')
put('chest',[outline(ch.crop((0,0,16,14))),outline(ch.crop((16,0,32,14)))],9,15)
json.dump(OUT,open(sys.argv[1],'w'))
print('v9 champs',[k for k in OUT if k.startswith('ch')])
