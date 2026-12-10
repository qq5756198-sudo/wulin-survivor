# v26 第二幕素材：赤鳞族精英/冠军（Kobold Warrior 重新调色）、9 个场景异种、12 种新小怪
import sys,io,base64,json,glob
from PIL import Image
import numpy as np
MH='/home/user/assets/mh3/r/';EX='/home/user/assets/extra/';NA='/home/user/assets/ks/Assets/NinjaAdventure/Actor/Monsters/'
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
KOB=EX+'FREE_Kobold Warrior 2D Pixel Art/Sprites/without_outline/'
SAM=MH+'FREE_Samurai 2D Pixel Art v1.2/FREE_Samurai 2D Pixel Art v1.2/Sprites/'
kob={'run':'RUN','atk':'ATTACK 1','hit':'IDLE','death':'IDLE','idle':'IDLE'}
CH={
 # 精英与首领
 'kobr':(KOB,148,kob,ramp('0c0202','4a0a08','b02a18','ff7a40','fff0c0')),          # 赤鳞族剑手
 'kobg':(KOB,148,kob,ramp('0a0602','3a2008','a05a10','ffb040','fff4c8')),          # 赤鳞族重炮手
 'kobb':(KOB,148,kob,ramp('080104','40060c','a01420','ff4a2a','ffd860','ffffff')),  # 四阶海选冠军
 'same':(SAM,96,{'run':'RUN','atk':'ATTACK 1','hit':'HURT','death':'HURT'},ramp('040208','1a0a24','5a1438','e0306a','ffd0e0')),  # 曲速猎兵
 # 场景异种
 'ch15':(MH+'Medieval King Pack 2/Sprites/',160,{'run':'Run','atk':'Attack3','hit':'Take Hit','death':'Death'},ramp('0a0204','4a0a10','b0302a','ffb040','fff4d0')),
 'ch16':(MH+'Evil Wizard 3/Sprites/',140,{'run':'Walk','atk':'Attack','hit':'Get hit','death':'Death'},ramp('060c0a','143a2e','2aa080','ff90d0','fff0ff')),
 'ch17':(MH+'Medieval Warrior Pack 3/Sprites/',135,{'run':'Run','atk':'Attack2','hit':'Get Hit','death':'Death'},ramp('100202','5a0a04','d0400a','ffb020','ffffa0')),
 'ch18':(MH+'Huntress/Sprites/',150,{'run':'Run','atk':'Attack2','hit':'Take hit','death':'Death'},ramp('08040e','2a0e4a','7a3ad0','d0a0ff','ffffff')),
 'ch19':(MH+'Fantasy Warrior/Sprites/',162,{'run':'Run','atk':'Attack1','hit':'Take hit','death':'Death'},ramp('02081a','0a2a5a','3a8ae0','b0f0ff','ffffff')),
 'ch20':(MH+'Medieval Warrior Pack 2/Sprites/',150,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'},ramp('0c0604','3a2412','8a5a2a','e0b070','fff0d0')),
 'ch21':(MH+'Martial Hero/Sprites/',200,{'run':'Run','atk':'Attack1','hit':'Take Hit','death':'Death'},ramp('0a0a10','4a4a60','b0a890','ffe8a0','ffffff')),
 'ch22':(EX+'Knight 2D Pixel Art/Sprites/without_outline/',96,{'run':'RUN','atk':'ATTACK 2','hit':'HURT','death':'DEATH'},ramp('020a06','0a3a20','20a060','90ffb0','f0fff0')),
 'ch23':(MH+'Huntress 2/Sprites/Character/',100,{'run':'Run','atk':'Attack','hit':'Get Hit','death':'Death'},ramp('0a0410','3a0a40','8a2aa0','a0ff50','f0ffd0')),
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
# 小怪：Ninja Adventure 怪物
MONS={
 'm_fung':('Mushroom',['0a0610','3a1a4a','a050c0','ffb0f0','ffffff']),   # 菌语族选手
 'm_rlz':('Lizard',['140202','5a0a06','d03018','ff9a50','fff0c0']),       # 赤鳞族新兵
 'm_rrep':('Reptile',['100404','4a1008','a83018','f08040','ffe0b0']),     # 赤鳞族重甲兵
 'm_wyrm':('DragonYellow',['140604','5a1a04','d05a10','ffc040','fff8d0']),# 赤鳞幼龙
 'm_axo':('Axolot',['04080e','0e3050','3a90c0','a0f0ff','ffffff']),       # 二阶水族选手
 'm_moth':('Butterfly',['0c0a02','3a3008','c0a020','fff080','ffffff']),   # 光翼族
 'm_kappa':('KappaGreen',['020a04','0a3a14','2a9040','a0f080','ffffff']), # 河童族
 'm_lamp':('LanternRed',['100208','4a0a2a','d02a6a','ffa0c0','ffffff']),  # 光幕灯灵
 'm_owl':('Owl',['04060e','1a2a4a','5a80c0','c0e0ff','ffffff']),          # 观礼台雪鸮
 'm_hound':('Beast2',['0a0410','3a1040','9a30a0','f080f0','ffffff']),     # 噬星猎犬
 'm_bamb':('Bamboo',['060a02','1a3a0a','5a9a20','d0ff80','ffffff']),      # 竹节族
 'm_lava':('Flam',['100200','6a1000','ff5000','ffd040','ffffd0']),        # 熔岩火灵
 'm_mouse':('MouseBlack',['04060a','1a2430','3a6a80','90e0f0','ffffff']), # 机房鼠
 'm_grub':('Larva2',['0a0602','3a2a08','a07a20','f0e080','ffffff']),      # 噬星幼虫
}
def put2(key,frs,ay_off=2):
    w=max(f.width for f in frs);h=max(f.height for f in frs);st=Image.new('RGBA',(w*len(frs),h))
    for i,f in enumerate(frs):st.paste(f,(i*w+(w-f.width)//2,h-f.height),f)
    OUT[key]=dict(src=b64(st),fw=w,fh=h,n=len(frs),ax=w//2,ay=h-ay_off)
def gm2(im,cs):return gmap(im,[(i/(len(cs)-1),H(c)) for i,c in enumerate(cs)])
for k,(d,pal) in MONS.items():
    fs=[f for f in glob.glob(NA+d+'/*.png') if 'Faceset' not in f]
    sh=Image.open(fs[0]).convert('RGBA');fw=sh.width//4;fh=sh.height//4;col=3;frs=[]
    for r in range(4):
        c=sh.crop((col*fw,r*fh,col*fw+fw,r*fh+fh));c=gm2(c,pal).resize((fw*2,fh*2),Image.NEAREST)
        cc=Image.new('RGBA',(fw*2+2,fh*2+2));cc.paste(c,(1,1),c);frs.append(outline(cc))
    put2(k+'_run',frs)
    base=frs[0];a=np.asarray(base).astype(np.float32)
    w1=a.copy();w1[...,:3]=w1[...,:3]*.4+255*.6;put2(k+'_hit',[Image.fromarray(w1.astype(np.uint8),'RGBA'),frs[1]])
    dth=[]
    for sx,sy,dk in [(1,1,1),(1.15,.8,.9),(1.35,.55,.75),(1.5,.3,.55),(1.6,.15,.4)]:
        im=base.resize((max(2,int(base.width*sx)),max(2,int(base.height*sy))),Image.NEAREST);b2=np.asarray(im).astype(np.float32);b2[...,:3]*=dk
        dth.append(Image.fromarray(b2.astype(np.uint8),'RGBA'))
    put2(k+'_death',dth)
json.dump(OUT,open(sys.argv[1],'w'))
print('v26 assets ok',len(CH),len(MONS))
