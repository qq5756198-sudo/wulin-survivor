# v13：20 种场景小怪（Ninja Adventure 怪物，按场景调色、放大两倍、描边，生成走/受击/死亡帧）
import sys,io,base64,json,os,glob
from PIL import Image
import numpy as np
M='/home/user/assets/ks/Assets/NinjaAdventure/Actor/Monsters/'
OUT=json.load(open(sys.argv[1]))
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def b64(im):bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
def outline(im,col=(7,4,13)):
    a=np.asarray(im).copy();al=a[...,3]>0;n=np.zeros_like(al)
    n[1:]|=al[:-1];n[:-1]|=al[1:];n[:,1:]|=al[:,:-1];n[:,:-1]|=al[:,1:]
    e=n&~al;a[e]=(*col,255);return Image.fromarray(a,'RGBA')
def gmap(im,cs):
    stops=[(i/(len(cs)-1),H(c)) for i,c in enumerate(cs)]
    a=np.asarray(im).astype(np.float32);L=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)/255.
    L=np.clip(L*1.1,0,1);xs=[p for p,_ in stops];out=a.copy()
    for ch in range(3):out[...,ch]=np.interp(L,xs,[c[ch] for _,c in stops])
    return Image.fromarray(out.astype(np.uint8),'RGBA')
MONS={
 'm_ember':('Flam',['1a0604','6a1408','e04a10','ffb030','fff0a0']),
 'm_larva':('Larva',['0e0618','3a1460','8a40d0','e0a0ff','ffffff']),
 'm_cyclo':('Cyclope',['140806','4a2010','a05a28','f0b070','fff0d0']),
 'm_spore':('Mushroom2',['06100a','1a4a2a','40b070','c0ffb0','ffffff']),
 'm_slime':('Slime2',['061208','185a20','50d040','d0ff90','ffffff']),
 'm_octo':('Octopus2',['040c18','0e3a6a','2a90d0','a0f0ff','ffffff']),
 'm_eel':('Fish',['02080e','0a3040','20a0a0','90ffe0','ffffff']),
 'm_racoon':('Racoon',['100a04','4a3010','b08030','ffe090','ffffff']),
 'm_lizard':('Lizard2',['180404','5a1008','d04020','ffa060','fff0d0']),
 'm_ram':('Beast',['140604','4a1a0c','a04a20','f0a060','ffe8c8']),
 'm_mole':('Mole2',['0c0a08','34302a','7a7060','d0c8b0','ffffff']),
 'm_saur':('Reptile2',['0a0c06','2a3a18','6a8a30','c8e080','ffffff']),
 'm_frost':('Flam2',['040a18','1a3a7a','5aa0ff','d0f0ff','ffffff']),
 'm_wisp':('Spirit',['0a0c18','30406a','90a8e0','e8f4ff','ffffff']),
 'm_skull':('SkullBlue',['04081a','10306a','3a80e0','b0e0ff','ffffff']),
 'm_eye':('Eye2',['140410','5a0a3a','e02a8a','ffa0d0','ffffff']),
 'm_snake':('Snake4',['0a0c14','2a3450','5a7aa0','b0d0f0','ffffff']),
 'm_spider':('SpiderRed',['120404','4a0a14','b02030','ff7060','ffe0d0']),
 'm_dragon':('Dragon',['0c0414','3a1050','8a30a0','e080e0','ffe0ff']),
 'm_shellw':('Mollusc2',['0a0610','3a1a40','8a4a90','e0a0e0','fff0ff']),
}
def put(key,frs,ay_off=2):
    w=max(f.width for f in frs);h=max(f.height for f in frs);st=Image.new('RGBA',(w*len(frs),h))
    for i,f in enumerate(frs):st.paste(f,(i*w+(w-f.width)//2,h-f.height),f)
    OUT[key]=dict(src=b64(st),fw=w,fh=h,n=len(frs),ax=w//2,ay=h-ay_off)
for k,(d,pal) in MONS.items():
    fs=[f for f in glob.glob(M+d+'/*.png') if 'Faceset' not in f]
    sh=Image.open(fs[0]).convert('RGBA');fw=sh.width//4;fh=sh.height//4
    col=3  # 朝右那一列
    frs=[]
    for r in range(4):
        c=sh.crop((col*fw,r*fh,col*fw+fw,r*fh+fh));c=gmap(c,pal).resize((fw*2,fh*2),Image.NEAREST)
        cc=Image.new('RGBA',(fw*2+2,fh*2+2));cc.paste(c,(1,1),c);frs.append(outline(cc))
    put(k+'_run',frs)
    base=frs[0];a=np.asarray(base).astype(np.float32)
    w1=a.copy();w1[...,:3]=w1[...,:3]*.4+255*.6;hit=[Image.fromarray(w1.astype(np.uint8),'RGBA'),frs[1]]
    put(k+'_hit',hit)
    dth=[]
    for i,(sx,sy,dk) in enumerate([(1,1,1),(1.15,.8,.9),(1.35,.55,.75),(1.5,.3,.55),(1.6,.15,.4)]):
        im=base.resize((max(2,int(base.width*sx)),max(2,int(base.height*sy))),Image.NEAREST);b2=np.asarray(im).astype(np.float32);b2[...,:3]*=dk
        dth.append(Image.fromarray(b2.astype(np.uint8),'RGBA'))
    put(k+'_death',dth)
json.dump(OUT,open(sys.argv[1],'w'))
print('v13 monsters',len(MONS))
