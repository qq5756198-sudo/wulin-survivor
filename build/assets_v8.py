# v8 场景道具：从 Ninja Adventure 地块里切出道具，按场景调暗配色
import sys,io,base64,json
from PIL import Image
import numpy as np
T='/home/user/assets/ks/Assets/NinjaAdventure/Backgrounds/Tilesets/'
OUT=json.load(open(sys.argv[1])) if len(sys.argv)>1 else {}
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ramp(*cs):n=len(cs);return [(i/(n-1),H(c)) for i,c in enumerate(cs)]
def b64(im):bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
def gmap(im,stops):
    a=np.asarray(im).astype(np.float32);L=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)/255.
    xs=[p for p,_ in stops];out=a.copy()
    for ch in range(3):out[...,ch]=np.interp(L,xs,[c[ch] for _,c in stops])
    return Image.fromarray(out.astype(np.uint8),'RGBA')
def dim(im,k=.72,sat=.7):
    a=np.asarray(im).astype(np.float32);L=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)[...,None]
    a[...,:3]=(L+(a[...,:3]-L)*sat)*k;return Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
DEAD=ramp('0a0608','2a1a1e','4a3034','7a5a50','a08070')
BONE=ramp('0a0808','3a3430','6a6058','a8a090','d8d0c0')
RBRN=ramp('0a0608','2e2228','54404a','80687a','a890a0')
RGRY=ramp('06080c','1e2430','3a4458','64708a','9aa4bc')
SNOW=ramp('060a14','1a2a40','3a5a78','9ab8d0','e8f4ff')
WARM=ramp('0a0604','3a2414','6a4428','a8784a','e0b880')
TEAL=ramp('04080a','14262a','2a4448','58787a','98b8b8')
MOSS=ramp('040806','10261e','24483a','4a7a5e','8ab894')
P={# key: (tileset, rect, color op)
 'deadtree':('TilesetNature.png',(65,0,97,32),DEAD),'deadgrove':('TilesetNature.png',(0,80,64,128),DEAD),
 'stump':('TilesetNature.png',(0,134,31,157),DEAD),
 'bone':('TilesetDesert.png',(257,160,271,174),BONE),'skull':('TilesetDesert.png',(257,177,271,191),BONE),
 'boulder_b':('TilesetNature.png',(273,160,336,208),RBRN),'rocks_b':('TilesetNature.png',(193,83,255,128),RBRN),
 'boulder_g':('TilesetNature.png',(273,225,336,272),RGRY),'rocks_g':('TilesetNature.png',(257,83,319,128),RGRY),'tallrock':('TilesetNature.png',(337,225,369,272),RGRY),
 'pebbles':('TilesetNature.png',(273,272,320,288),RGRY),
 'ore1':('TilesetNature.png',(114,227,143,253),'dim'),'ore2':('TilesetNature.png',(145,227,174,253),'dim'),'ore3':('TilesetNature.png',(114,259,143,285),'dim'),
 'snowpine':('TilesetNature.png',(160,0,192,32),SNOW),'snowgrove':('TilesetNature.png',(128,80,192,128),SNOW),'snowrock':('TilesetNature.png',(33,195,64,224),SNOW),
 'tent':('TilesetHouse.png',(3,121,45,160),WARM),'hut':('TilesetHouse.png',(49,128,95,160),WARM),'barrel':('TilesetHouse.png',(257,234,272,256),WARM),
 'crate':('TilesetHouse.png',(305,225,321,241),WARM),'sacks':('TilesetHouse.png',(257,177,287,207),WARM),'banner':('TilesetHouse.png',(367,321,381,350),'dim'),
 'arch':('TilesetHouse.png',(465,322,512,355),TEAL),'statue':('TilesetHouse.png',(49,307,79,336),TEAL),
 'pillar':('TilesetVillageAbandoned.png',(32,50,48,96),TEAL),'ruin':('TilesetVillageAbandoned.png',(0,50,32,96),TEAL),
 'mstump':('TilesetNature.png',(0,134,31,157),MOSS),
}
sheet=[]
for k,(f,r,op) in P.items():
    im=Image.open(T+f).convert('RGBA').crop(r);bb=im.getbbox();im=im.crop(bb)
    im=dim(im) if op=='dim' else gmap(im,op)
    OUT['pr_'+k]=dict(src=b64(im),fw=im.width,fh=im.height,n=1,ax=im.width//2,ay=im.height)
    sheet.append((k,im))
if len(sys.argv)>1:json.dump(OUT,open(sys.argv[1],'w'))
if len(sys.argv)>2:
    W=sum(i.width+6 for _,i in sheet);Hh=max(i.height for _,i in sheet)
    c=Image.new('RGBA',(W,Hh),(90,90,100,255));x=0
    for k,i in sheet:c.paste(i,(x,Hh-i.height),i);x+=i.width+6
    c.resize((W*3,Hh*3),Image.NEAREST).save(sys.argv[2])
print('v8 props',len(P))
