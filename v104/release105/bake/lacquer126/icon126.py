# 桌面图标、启动页小头像、分享图：换成没有头带的新立绘和首页的毛笔字标。
#   python3 icon126.py 思源宋体Heavy.otf
import os,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
here=os.path.dirname(os.path.abspath(__file__));C=os.path.join(here,'../../../dist/client/');A=C+'art105/'
bg=Image.open(A+'bg-title.webp').convert('RGB');hero=Image.open(A+'hero-title.webp').convert('RGBA');mark=Image.open(os.path.join(here,'../../mark111.webp')).convert('RGBA')
def put(S,im,x,y,w,shadow=0):
    im=im.resize((round(w),round(im.height*w/im.width)),Image.LANCZOS);x,y=round(x),round(y)
    if shadow:
        a=Image.new('L',S.size,0);a.paste(im.getchannel('A'),(x,y+round(shadow*.6)));a=a.filter(ImageFilter.GaussianBlur(shadow));S.paste(Image.new('RGB',S.size,(8,4,6)),(0,0),a.point(lambda v:int(v*.7)))
    S.paste(im,(x,y),im)
def shade(S,f):                                             # 按位置压暗：f(u,v) → 0..1 变黑多少
    w,h=S.size;m=Image.new('L',(48,48));m.putdata([int(255*max(0,min(1,f(i/47,j/47)))) for j in range(48) for i in range(48)]);S.paste(Image.new('RGB',(w,h),(9,5,7)),(0,0),m.resize((w,h),Image.BICUBIC))
# —— 分享图 1200×630 ——
W,H=1200,630;k=H/bg.height*1.12;b=bg.resize((round(bg.width*k),round(bg.height*k)),Image.LANCZOS);ex=1080/1500*b.width       # 地球中心
x=min(b.width-W,max(0,round(ex-905)));S=b.crop((x,18,x+W,18+H));shade(S,lambda u,v:.92*max(0,1-u/.6)+.35*max(0,v-.72)/.28)
put(S,hero,596,18,640,16);put(S,mark,38,206,560,10)
d=ImageDraw.Draw(S);f=ImageFont.truetype(sys.argv[1],25);t='三阶文明？那是你们没见过地球。'
for o in ((0,2),(1,1)):d.text((70+o[0],168+o[1]),t,font=f,fill=(10,5,6))
d.text((70,168),t,font=f,fill=(236,206,150));S.save(C+'icon/og.jpg',quality=90,optimize=True,progressive=True)
# —— 图标：头和肩，后面半轮地球 ——
Z=720;k=1.02;b=bg.resize((round(bg.width*k*Z/bg.height),round(Z*k)),Image.LANCZOS);ex=1080/1500*b.width;x=round(ex-Z*.52);S=b.crop((x,0,x+Z,Z));S=ImageEnhance.Brightness(S).enhance(.92)
put(S,hero,-590,-14,1290,22);shade(S,lambda u,v:.62*max(0,v-.78)/.22+.25*max(0,((u-.5)**2+(v-.45)**2)-.2)/.3)
S.resize((180,180),Image.LANCZOS).save(C+'icon/180.png',optimize=True);S.save('/tmp/icon126.png')
# —— 启动页小头像：直接带上海棠角的金线框，那时边框图还没下载 ——
n=264;r=Image.open(A+'ui126/card-r.webp').convert('RGBA');s=42;c=r.width;F=Image.new('RGBA',(n,n));mid=lambda a,b,q:r.crop(a).resize(b,Image.BILINEAR)
for (sx,dx) in ((0,0),(c-s,n-s)):
    for (sy,dy) in ((0,0),(r.height-s,n-s)): F.paste(r.crop((sx,sy,sx+s,sy+s)),(dx,dy))
    F.paste(r.crop((sx,s,sx+s,r.height-s)).resize((s,n-2*s)),(dx,s))
for (sy,dy) in ((0,0),(r.height-s,n-s)): F.paste(r.crop((s,sy,c-s,sy+s)).resize((n-2*s,s)),(s,dy))
q=3;p=[(9.5,2),(8.6,5.7),(5.7,8.6),(2,9.5)];e=n/q;P=[*p,*[(x,e-y) for x,y in p[::-1]],*[(e-x,e-y) for x,y in p],*[(e-x,y) for x,y in p[::-1]]]
m=Image.new('L',(n*4,n*4),0);ImageDraw.Draw(m).polygon([(x*q*4,y*q*4) for x,y in P],fill=255);m=m.resize((n,n),Image.LANCZOS);O=Image.new('RGBA',(n,n));O.paste(S.resize((n,n),Image.LANCZOS),(0,0),m);O.alpha_composite(F);O.save(C+'icon/boot.webp',quality=86,alpha_quality=90,method=6)
