# v7 美术升级：追加素材（物品图标、更多特效、首领弹体、刀光、更多立绘）
import sys,io,base64,json
from PIL import Image
import numpy as np
A='/home/user/assets/';NA=A+'ks/Assets/NinjaAdventure/';MH=A+'mh3/r/'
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
def sheet(key,frs,ax=None,ay=None):
    w,h=frs[0].size;st=Image.new('RGBA',(w*len(frs),h))
    for i,c in enumerate(frs):st.paste(c,(i*w,0))
    OUT[key]=dict(src=b64(st),fw=w,fh=h,n=len(frs),ax=w//2 if ax is None else ax,ay=h//2 if ay is None else ay)
def frames(path,fw=None,n=None):
    im=Image.open(path).convert('RGBA')
    if fw is None:fw=im.height
    n=n or im.width//fw
    return [im.crop((i*fw,0,i*fw+fw,im.height)) for i in range(n)]
# ---- 物品图标：遗物 + 商品，统一 18x18、深色描边、按五行配色 ----
ICO={
 'dagou':('Items/Weapons/Stick/Sprite.png',ramp('0a1a10','1e5a2a','4fc86a','c8ffb0','ffffff')),
 'yuxiao':('Items/Weapons/MagicWand/Sprite.png',ramp('0a1418','1e5a5a','6ad8c8','d8fff4','ffffff')),
 'yitian':('Items/Weapons/Sword/Sprite.png',ramp('0a0a18','2a3a6a','8ab0ff','e8f0ff','ffffff')),
 'tulong':('Items/Weapons/Axe/Sprite.png',ramp('140804','5a2410','c8702a','ffd08a','ffffff')),
 'ruanwei':('Items/Weapons/Sai/Sprite.png',ramp('140a04','6a4a10','e0b030','fff08a','ffffff')),
 'xuantie':('Items/Weapons/BigSword/Sprite.png',ramp('060608','1e1e2a','4a4a6a','9a9ab8','e0e0f0')),
 'hulu':('Items/Potion/EmptyPot.png',ramp('140a04','5a3410','c8862a','ffe08a','fff8e0')),
 'jinshe':('HUD/Kunai.png',ramp('140a04','6a4a10','e0b030','fff08a','ffffff')),
 'bingpo':('Items/Weapons/Rapier/Sprite.png',ramp('06101a','1e4a7a','6ac8ff','d8f8ff','ffffff')),
 'shenghuo':('Items/Scroll/ScrollFire.png',None),
 'heimu':('Items/Scroll/ScrollEmpty.png',ramp('060408','2a1a2a','5a3a5a','a87aa8','f0d8f0')),
 'xingtu':('Items/Scroll/ScrollIce.png',None),
 'shop_pill':('Items/Potion/LifePot.png',None),'shop_salve':('Items/Potion/Medipack.png',None),
 'shop_page':('Items/Scroll/ScrollEmpty.png',None),'shop_book':('Items/Weapons/Book/Sprite.png',None),
}
for k,(p,rp) in ICO.items():
    im=Image.open(NA+p).convert('RGBA')
    if 'SpriteSheet' in p:im=im.crop((0,0,im.height,im.height))
    bb=im.getbbox();im=im.crop(bb)
    if rp:im=gmap(im,rp)
    c=Image.new('RGBA',(18,18));c.paste(im,((18-im.width)//2,(18-im.height)//2),im)
    OUT['ico_'+k]=dict(src=b64(outline(c)),fw=18,fh=18,n=1,ax=9,ay=9)
# ---- 特效 ----
def fxsheet(key,path,fw,rp=None):
    fr=frames(NA+path,fw)
    if rp:fr=[gmap(f,rp) for f in fr]
    sheet(key,fr)
fxsheet('fx_shield','FX/Magic/Shield/SpriteSheetBlue.png',24)
fxsheet('fx_circle','FX/Magic/Circle/SpriteSheetOrange.png',32)
fxsheet('fx_circlep','FX/Magic/Circle/SpriteSheetWhite.png',32,ramp('000000','3a1060','a050ff','e8c8ff','ffffff'))
fxsheet('fx_dust','FX/Smoke/SmokeCircular/SpriteSheet.png',30)
fxsheet('fx_energy','FX/Projectile/BigEnergyBall.png',24,ramp('140a04','8a4a10','e08a20','ffc040','ffe890'))
fxsheet('fx_rock','FX/Projectile/SpriteSheetRock.png',16,ramp('041410','10503a','3ac890','b0ffe0','ffffff'))
fxsheet('fx_boom','FX/Elemental/Rock/SpriteSheetB.png',30,ramp('061008','1d4a1a','5ac82a','d8ff7a','ffffff'))
fxsheet('fx_ice','FX/Elemental/Ice/SpriteSheet.png',32)
fxsheet('fx_spiritw','FX/Magic/Spirit/SpriteSheet.png',32,ramp('000000','10306a','4a9aff','c8f0ff','ffffff'))
# 玉女飞剑
sw=Image.open(NA+'Items/Weapons/Sword2/Sprite.png').convert('RGBA');sw=sw.crop(sw.getbbox());sw=gmap(sw,ramp('0a0a18','3a4a8a','a8c8ff','f0f8ff','ffffff'))
OUT['ico_flysword']=dict(src=b64(outline(sw,(20,16,40))),fw=sw.width+2,fh=sw.height+2,n=1,ax=(sw.width+2)//2,ay=(sw.height+2)//2)
# 首领弹体（同一作者 Evil Wizard 3 的魔弹），调成紫红
EW3=MH+'Evil Wizard 3/Sprites/Projectile/'
mv=frames(EW3+'Moving.png',50);mv=[gmap(f.crop((10,10,40,40)),ramp('100206','5a0a3a','c020a0','ff8ae0','ffffff')) for f in mv];sheet('pj_boss',mv)
ex=frames(EW3+'Explode.png',50);ex=[gmap(f,ramp('100206','5a0a3a','c020a0','ff8ae0','ffffff')) for f in ex];sheet('fx_bossboom',ex)
# 大月牙刀光：取 Martial Hero 3 攻击帧里的白色刀光，去掉人物
def crescent(path,idx,fw=126):
    fr=frames(path,fw);out=[]
    for i in idx:
        a=np.asarray(fr[i]).copy();wht=(a[...,0]>215)&(a[...,1]>215)&(a[...,2]>215)&(a[...,3]>0)
        a[~wht]=0;out.append(Image.fromarray(a,'RGBA'))
    return out
cr=crescent(MH+'Martial Hero 3/Sprite/Attack1.png',[4,5])+crescent(MH+'Martial Hero 3/Sprite/Attack2.png',[3,4])
U=None
for f in cr:
    b=f.getbbox()
    if b:U=b if U is None else (min(U[0],b[0]),min(U[1],b[1]),max(U[2],b[2]),max(U[3],b[3]))
cr=[gmap(f.crop(U),ramp('3a2000','c87a20','ffd060','fff4c0','ffffff')) for f in cr[:2]]
sheet('fx_crescent',cr,ax=0,ay=cr[0].height//2)
# 更多立绘
GOLD=ramp('140a04','5a3410','c8862a','ffe08a','fff8e0')
for who,nm in {'欧阳锋':'Monk2','风清扬':'OldMan3','黄蓉':'Princess','黄药师 · 欧阳锋':'Master','张无忌':'SamuraiBlue'}.items():
    import os
    p=NA+'Actor/Characters/'+nm+'/Faceset.png'
    if not os.path.exists(p):print('missing face',nm);continue
    OUT['_faces'][who]=b64(gmap(Image.open(p).convert('RGBA'),GOLD))
json.dump(OUT,open(sys.argv[1],'w'))
print('v7 added', [k for k in OUT if k.startswith(('ico_','fx_shield','fx_circle','fx_dust','fx_energy','fx_rock','fx_boom','fx_ice','fx_spiritw','pj_boss','fx_bossboom','fx_crescent'))])
# 雾（Ninja Adventure 环境雾，调成冷紫）
fg=Image.open(NA+'FX/Environment/Fog.png').convert('RGBA')
OUT['fx_fog']=dict(src=b64(gmap(fg,ramp('000000','2a1a4a','6a5a9a','c8c0f0','ffffff'))),fw=fg.width,fh=fg.height,n=1,ax=0,ay=0)
json.dump(OUT,open(sys.argv[1],'w'))
