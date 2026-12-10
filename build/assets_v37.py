# v35：每幕 6 种精英、8 位宿敌、每幕 3 位首领的新形象（素材包重新调色）
import sys,io,base64,json
from PIL import Image
import numpy as np
MH='/home/user/assets/mh3/r/';EX='/home/user/assets/extra/';FG='/home/user/assets/fg/cc/img/';EW='/home/user/assets/ew/r/EVil Wizard 2/EVil Wizard 2/Sprites/'
OUT=json.load(open(sys.argv[1]))
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def ramp(*cs):n=len(cs);return [(i/(n-1),H(c)) for i,c in enumerate(cs)]
def b64(im):bio=io.BytesIO();im.save(bio,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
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
MH1=(MH+'Martial Hero/Sprites/',200,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'})
MH2=(MH+'Martial Hero 2/Sprites/',200,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'})
MH3=(MH+'Martial Hero 3/Sprite/',126,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'})
KEN=(FG+'kenji/',200,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'})
SMK=(FG+'samuraiMack/',200,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'})
EW2=(EW,250,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'})
EW3=(MH+'Evil Wizard 3/Sprites/',140,{'run':'Walk','atk':'Attack','hit':'Get hit','death':'Death'})
KG2=(MH+'Medieval King Pack 2/Sprites/',160,{'run':'Run','atk':'Attack3','hit':'Take Hit','death':'Death'})
MW2=(MH+'Medieval Warrior Pack 2/Sprites/',150,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'})
MW3=(MH+'Medieval Warrior Pack 3/Sprites/',135,{'run':'Run','atk':'Attack2','hit':'Get Hit','death':'Death'})
HU1=(MH+'Huntress/Sprites/',150,{'run':'Run','atk':'Attack2','hit':'Take hit','death':'Death'})
HU2=(MH+'Huntress 2/Sprites/Character/',100,{'run':'Run','atk':'Attack','hit':'Get Hit','death':'Death'})
FW=(MH+'Fantasy Warrior/Sprites/',162,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'})
KN=(EX+'Knight 2D Pixel Art/Sprites/without_outline/',96,{'run':'RUN','atk':'ATTACK 2','hit':'HURT','death':'DEATH'})
SAM=(MH+'FREE_Samurai 2D Pixel Art v1.2/FREE_Samurai 2D Pixel Art v1.2/Sprites/',96,{'run':'RUN','atk':'ATTACK 1','hit':'HURT','death':'HURT'})
KB=(EX+'FREE_Kobold Warrior 2D Pixel Art/Sprites/without_outline/',148,{'run':'RUN','atk':'ATTACK 1','hit':'IDLE','death':'IDLE'})
CH={
 'e_bomber':(EW3,ramp('060a02','203a06','7aa020','f0ff60','ffffe0')),
 'e_marine':(MW2,ramp('02040c','0a1a40','2a5ab0','90c8ff','ffffff')),
 'e_sniper':(HU1,ramp('0a0204','3a0a14','8a2a3a','e0a0a8','ffffff')),
 'e_flamer':(MW3,ramp('100200','5a1000','e05000','ffc040','ffffe0')),
 'e_priest':(KG2,ramp('0e0204','500a10','b02020','ffd060','ffffff')),
 'e_hunter':(KN,ramp('080404','2a1a1a','6a3a3a','ff6040','ffe0d0')),
 'r_xue':(HU2,ramp('0e0002','4a0008','c00a20','ff6070','ffe0e0')),
 'r_gui':(MH2,ramp('06020e','200a40','5a2aa0','c090ff','ffffff')),
 'r_yan':(KB,ramp('100400','5a1a00','d06010','ffc050','fff8e0')),
 'r_ling':(FW,ramp('0e020e','4a0a4a','b030b0','ff90ff','ffffff')),
}
for k,((d,fw,an),rp) in CH.items():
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
json.dump(OUT,open(sys.argv[1],'w'))
print('v37 assets ok',len(CH))
