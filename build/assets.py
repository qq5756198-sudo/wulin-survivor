import sys,io,base64,json,colorsys
from PIL import Image
import numpy as np
A='/home/user/assets/'
NA=A+'ks/Assets/NinjaAdventure/'
def hue(im,shift=0,sat=1.0,val=1.0):
    if not shift and sat==1 and val==1: return im
    a=np.asarray(im).astype(np.float32)/255.
    rgb=a[...,:3];mx=rgb.max(-1);mn=rgb.min(-1);d=mx-mn+1e-6
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))/6.
    s=np.where(mx>0,d/(mx+1e-6),0);v=mx
    h=(h+shift)%1;s=np.clip(s*sat,0,1);v=np.clip(v*val,0,1)
    i=np.floor(h*6);f=h*6-i;p=v*(1-s);q=v*(1-f*s);t=v*(1-(1-f)*s);i=i.astype(int)%6
    R=np.choose(i,[v,q,p,p,t,v]);G=np.choose(i,[t,v,v,q,p,p]);B=np.choose(i,[p,p,t,v,v,q])
    out=np.dstack([R,G,B,a[...,3]])
    return Image.fromarray((out*255).astype(np.uint8),'RGBA')
def frames(path,fw,n=None):
    im=Image.open(path).convert('RGBA');n=n or im.width//fw;fh=im.height
    return [im.crop((i*fw,0,i*fw+fw,fh)) for i in range(n)]
def union(fr):
    U=None
    for f in fr:
        b=f.getbbox()
        if b:U=b if U is None else (min(U[0],b[0]),min(U[1],b[1]),max(U[2],b[2]),max(U[3],b[3]))
    return U
def scale(im,s):
    if s==1:return im
    w,h=max(1,round(im.width*s)),max(1,round(im.height*s))
    # 预乘缩小，再硬阈值，保持像素硬边
    out=im.resize((w,h),Image.BOX)
    a=np.asarray(out).copy();al=a[...,3]
    a[...,3]=np.where(al>100,255,0);return Image.fromarray(a,'RGBA')
OUT={}
def remap(im,m,tol=6):
    a=np.asarray(im).copy()
    for src,dst in m.items():
        d=np.abs(a[...,:3].astype(int)-np.array(src)).sum(-1)<=tol
        a[d,0],a[d,1],a[d,2]=dst
    return Image.fromarray(a,'RGBA')
def gmap(im,stops):
    a=np.asarray(im).astype(np.float32);L=(a[...,0]*.3+a[...,1]*.59+a[...,2]*.11)/255.
    L=np.clip(L*1.15,0,1);xs=[p for p,_ in stops];out=a.copy()
    for ch in range(3):out[...,ch]=np.interp(L,xs,[c[ch] for _,c in stops])
    return Image.fromarray(out.astype(np.uint8),'RGBA')
def outline(im,col=(7,4,13)):
    a=np.asarray(im).copy();al=a[...,3]>0;n=np.zeros_like(al)
    n[1:]|=al[:-1];n[:-1]|=al[1:];n[:,1:]|=al[:,:-1];n[:,:-1]|=al[:,1:]
    e=n&~al;a[e]=(*col,255);return Image.fromarray(a,'RGBA')
def H(h):h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
RAMP={
 'swarm':[(0,H('0c0614')),(.25,H('3a1450')),(.5,H('8a2aa8')),(.75,H('e05ad0')),(1,H('ffd0f8'))],
 'burster':[(0,H('061008')),(.3,H('1d4a1a')),(.6,H('5ac82a')),(.85,H('c8ff5a')),(1,H('f8ffd0'))],
 'shell':[(0,H('050c12')),(.3,H('123a4a')),(.6,H('2a8a8a')),(.85,H('7affd0')),(1,H('e0fff4'))],
 'spitter':[(0,H('0a0614')),(.3,H('3a1a4a')),(.55,H('3a8a3a')),(.8,H('9aff5a')),(1,H('f0ffd8'))],
 'elite':[(0,H('0a040e')),(.3,H('3a1030')),(.55,H('8a2a5a')),(.8,H('e8b8d8')),(1,H('fff4ff'))],
}
def sheet(key,fr,refcx,refbot,s=1,hs=0,sat=1,val=1,pad=1,fx=None):
    U=union(fr);l,t,r,b=U;l-=pad;t-=pad;r+=pad;b+=pad
    cr=[hue(f.crop((l,t,r,b)),hs,sat,val) for f in fr]
    cr=[scale(c,s) for c in cr]
    if fx:cr=[fx(c) for c in cr]
    fw,fh=cr[0].size;st=Image.new('RGBA',(fw*len(cr),fh))
    for i,c in enumerate(cr):st.paste(c,(i*fw,0))
    bio=io.BytesIO();st.save(bio,'PNG',optimize=True)
    OUT[key]=dict(src='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode(),fw=fw,fh=fh,n=len(cr),ax=round((refcx-l)*s),ay=round((refbot-t)*s))
    return st
def char(prefix,folder,fw,anims,refcx,refbot,**kw):
    kw.setdefault('pad',2)
    for k,f in anims.items():sheet(prefix+'_'+k,frames(folder+f,fw),refcx,refbot,**kw)
SM=A+'fg/cc/img/samuraiMack/'
HEROMAP={(190,172,179):(70,74,100),(151,130,138):(42,44,64),(158,118,136):(42,44,64),(154,118,134):(42,44,64),(138,118,126):(36,38,56),(124,89,105):(32,32,48),(116,86,99):(30,30,46),
 (51,26,25):(18,18,28),(77,45,44):(30,30,44),(52,26,37):(16,16,26)}
char('hero',SM,200,{'idle':'Idle.png','run':'Run.png','a1':'Attack1.png','a2':'Attack2.png','hit':'Take Hit.png','death':'Death.png','jump':'Jump.png'},95,122,fx=lambda c:outline(remap(c,HEROMAP)))
FE=A+'mm/Flying eye/'
char('eye',FE,150,{'fly':'Flight.png','atk':'Attack.png','hit':'Take Hit.png','death':'Death.png'},77,93,s=.62,fx=lambda c:outline(gmap(c,RAMP['swarm'])))
char('bst',FE,150,{'fly':'Flight.png','hit':'Take Hit.png','death':'Death.png'},77,93,s=.56,fx=lambda c:outline(gmap(c,RAMP['burster'])))
MU=A+'mm/Mushroom/'
char('mush',MU,150,{'run':'Run.png','hit':'Take Hit.png','death':'Death.png','atk':'Attack.png'},75,101,s=.85,fx=lambda c:outline(gmap(c,RAMP['shell'])))
GB=A+'mm/Goblin/'
char('gob',GB,150,{'run':'Run.png','atk':'Attack.png','hit':'Take Hit.png','death':'Death.png'},75,101,s=.78,fx=lambda c:outline(gmap(c,RAMP['spitter'])))
SK=A+'mm/Skeleton/'
char('skel',SK,150,{'walk':'Walk.png','atk':'Attack.png','shield':'Shield.png','hit':'Take Hit.png','death':'Death.png'},80,101,s=1.15,fx=lambda c:outline(gmap(c,RAMP['elite'])))
EW=A+'ew/r/EVil Wizard 2/EVil Wizard 2/Sprites/'
for k,p in {'idle':A+'ew/r/idle/Idle.png','walk':EW+'Run.png','atk':EW+'Attack1.png','cast':EW+'Attack2.png','hit':EW+'Take hit.png','death':EW+'Death.png'}.items():
    fr=frames(p,250);sheet('bod_'+k,fr,133,167,pad=2,fx=outline)
    sheet('bodr_'+k,fr,133,167,pad=2,fx=lambda c:outline(gmap(c,[(0,H('100206')),(.3,H('5a0a1a')),(.6,H('c8202a')),(.85,H('ff9a4a')),(1,H('fff0c0'))]))) if k in('idle','walk','atk','cast','hit') else None
# 特效
fx={'cut':('FX/SlashFx/Cut/SpriteSheet.png',32),'spark':('FX/Magic/Spark/SpriteSheet.png',32),'smoke':('FX/Smoke/Smoke/SpriteSheet.png',32),
    'ring':('FX/Magic/Circle/SpriteSheetSpark.png',32),'slashc':('FX/SlashFx/SlashCurved/SpriteSheet.png',32),'claw':('FX/SlashFx/ClawDouble/SpriteSheet.png',32),
    'flam':('FX/Elemental/Flam/SpriteSheet.png',32),'thunder':('FX/Elemental/Thunder/SpriteSheet.png',32),'spirit':('FX/Magic/Spirit/SpriteSheetBlue.png',32),'aura':('FX/Magic/Aura/SpriteSheetPurple.png',32)}
for k,(p,fw) in fx.items():
    fr=frames(NA+p,fw);w,h=fr[0].size
    sheet('fx_'+k,fr,None or 0,0,pad=0) if False else None
    st=Image.new('RGBA',(w*len(fr),h))
    for i,c in enumerate(fr):st.paste(c,(i*w,0))
    bio=io.BytesIO();st.save(bio,'PNG',optimize=True)
    OUT['fx_'+k]=dict(src='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode(),fw=w,fh=h,n=len(fr),ax=w//2,ay=h//2)
# 弹体
pj=frames(FE+'projectile_sprite.png',48);sheet('pj_eye',pj,24,24,pad=0) if False else None
for k,(p,fw,s,hs) in {'pj_eye':(FE+'projectile_sprite.png',48,1,.0),'pj_mush':(MU+'Projectile_sprite.png',50,1,.62),'pj_bomb':(GB+'Bomb_sprite.png',100,.6,0)}.items():
    fr=frames(p,fw);U=union(fr);cx=(U[0]+U[2])/2;cy=(U[1]+U[3])/2
    sheet(k,fr,cx,cy,s=s,hs=hs)
json.dump(OUT,open(sys.argv[1],'w'))
tot=sum(len(v['src']) for v in OUT.values());print('total b64',tot//1024,'KB')
for k,v in OUT.items():print(k,v['fw'],v['fh'],v['n'],v['ax'],v['ay'])
# 立绘（Ninja Adventure 头像，CC0），统一做成双色调
FMAP={'乔峰':'Hunter','郭靖':'BlueSamurai','段誉':'Villager3','张无忌':'SamuraiBlue','小龙女':'Woman','令狐冲':'FighterWhite','黄药师':'Master','禾二丫':'Cavegirl2','护航舰长':'RobotGrey','地球代表团长':'Inspector'}
GOLD=[(0,H('140a04')),(.35,H('5a3410')),(.65,H('c8862a')),(.9,H('ffe08a')),(1,H('fff8e0'))]
COOL=[(0,H('060814')),(.35,H('1e2a5a')),(.65,H('4a8ac8')),(.9,H('a8f0ff')),(1,H('f0ffff'))]
OUT['_faces']={}
for who,nm in FMAP.items():
    im=Image.open(NA+'Actor/Characters/'+nm+'/Faceset.png').convert('RGBA')
    im=gmap(im,COOL if who in('禾二丫','护航舰长','地球代表团长') else GOLD)
    bio=io.BytesIO();im.save(bio,'PNG',optimize=True);OUT['_faces'][who]='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
# 背景与商队
def emb(key,im,**meta):
    bio=io.BytesIO();im.save(bio,'PNG',optimize=True)
    OUT[key]=dict(src='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode(),**meta)
bgim=Image.open(A+'fg/cc/img/background.png').convert('RGB').quantize(64).convert('RGBA')
# 森林背景不再使用
sh=Image.open(A+'fg/cc/img/shop.png').convert('RGBA')
emb('shop',sh,fw=118,fh=128,n=6,ax=59,ay=128)
json.dump(OUT,open(sys.argv[1],'w'))
print('with bg',len(json.dumps(OUT))//1024,'KB')
