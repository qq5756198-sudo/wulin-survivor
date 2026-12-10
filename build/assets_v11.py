# v11：15 件外星遗物图标（18x18，与 v7 图标同规格）
import sys,io,base64,json
from PIL import Image
import numpy as np
A='/home/user/assets/';NA=A+'ks/Assets/NinjaAdventure/'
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
MAG=ramp('12041a','5a1060','d040d0','ffa8ff','ffffff')
CYA=ramp('041218','0e4a5a','30c8e0','b0fbff','ffffff')
GRN=ramp('061008','1a5a1a','5ae04a','d8ffa0','ffffff')
PUR=ramp('0a0618','3a1a7a','8a5aff','d8c8ff','ffffff')
TEA=ramp('060c0c','244040','5a8a84','b8dcd0','f0fff8')
ICO={'chonghou':('Items/Food/SeedLargeWhite.png',MAG),'yanjiaxin':('Items/Food/Nut.png',TEA),'baonang':('Items/Food/SeedBig1.png',GRN),
 'tongxing':('Items/Other/Letter2.png',CYA),'yinli':('Items/Food/SeedLarge.png',PUR),
 'liaoya':('Items/Weapons/Bone/Sprite.png',ramp('140410','5a1a3a','c85a8a','ffd0e0','ffffff')),'dianchi':('Items/Potion/MilkPot.png',CYA),
 'xingsui':('Items/Potion/LifePot.png',PUR),'yinxin':('Items/Scroll/ScrollThunder.png',MAG),'nitai':('Items/Food/Shrimp.png',CYA),
 'youti':('Items/Food/Octopus.png',PUR)}
def put(k,im):
    c=Image.new('RGBA',(18,18));c.paste(im,((18-im.width)//2,(18-im.height)//2),im)
    OUT['ico_'+k]=dict(src=b64(outline(c)),fw=18,fh=18,n=1,ax=9,ay=9)
for k,(p,rp) in ICO.items():
    im=Image.open(NA+p).convert('RGBA');im=im.crop(im.getbbox())
    if im.width>16 or im.height>16:im.thumbnail((16,16),Image.NEAREST)
    put(k,gmap(im,rp))
def grid(rows,pal):
    h=len(rows);w=len(rows[0]);im=Image.new('RGBA',(w,h))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch in pal:im.putpixel((x,y),(*H(pal[ch]),255))
    return im
# 万相义眼
put('yiyan',grid(['....aaaaaa....','..aabbbbbbaa..','.abbbccccbbba.','abbccddddccbba','abbcddeeddcbba','abbcdeffedcbba','abbcdeffedcbba','abbcddeeddcbba','abbccddddccbba','.abbbccccbbba.','..aabbbbbbaa..','....aaaaaa....'],
  {'a':'3a1a5a','b':'e8e0f0','c':'8a5aff','d':'c040ff','e':'1a0420','f':'ffffff'}))
# 禾星算盘
put('suanpan',grid(['aaaaaaaaaaaaaa','a............a','abcbcbcbcbcbca','a.d.d.d.d.d..a','a.d.d.d.d.d..a','aaaaaaaaaaaaaa','a.d.d.d.d.d..a','abcbcbcbcbcbca','a.d.d.d.d.d..a','abcbcbcbcbcbca','a............a','aaaaaaaaaaaaaa'],
  {'a':'6a4a20','b':'5ae08a','c':'b0ffd0','d':'3a2a10'}))
# 相位推进器
put('xiangwei',grid(['...aaaaaa...','..abbbbbba..','.abccccccba.','.abcddddcba.','.abcddddcba.','.abccccccba.','..abbbbbba..','...aeaaea...','...e.ee.e...','..f.ffff.f..','...f.ff.f...','....f..f....'],
  {'a':'1a2a4a','b':'4a6a9a','c':'9ab8e0','d':'30e0ff','e':'b0fbff','f':'5a8aff'}))
# 虫巢信标
put('xinbiao',grid(['.....aa.....','....abba....','...abccba...','...abccba...','....abba....','.d...aa...d.','..d..ee..d..','.....ee.....','....feef....','...ffeeff...','..ffggggff..','.ffffffffff.'],
  {'a':'5a1060','b':'d040d0','c':'ffd0ff','d':'ff80ff','e':'6a5a7a','f':'2a1a3a','g':'ff40a0'}))
json.dump(OUT,open(sys.argv[1],'w'))
print('v11 icons',len([k for k in OUT if k.startswith('ico_')]))
