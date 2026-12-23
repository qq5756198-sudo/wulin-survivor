# 小石：游戏原画里短发的那位（b120，up.py 放大），剪掉刀和闪电，换成棕发橘黄衣服；头和眼睛放大一点，看着像九岁。
# 眼珠借自同一套原画的禾二丫（a123）。不自己画线条。成品缩到 556 贴在 640 画布底部居中，孩子比大人矮一截
exec(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/color.py').read().split("A=(0,180)")[0])
i=cv2.imread('b120.png',-1);n=i.shape[0];o=i[...,:3].astype(np.float32);al=i[...,3].astype(np.float32)
CUTS=[[(-.1,-.1),(1.1,-.1),(1.1,.13),(.80,.13),(.60,.12),(-.1,.13)],[(.80,.05),(1.1,.05),(1.1,1),(.815,1),(.815,.62),(.765,.60),(.737,.575),(.757,.55),(.80,.50),(.815,.44),(.80,.36),(.805,.27)],[(-.1,.05),(.22,.05),(.22,.20),(-.1,.24)]]
HAIR=[(.22,.22),(.30,.14),(.52,.14),(.68,.20),(.80,.24),(.81,.46),(.765,.575),(.715,.56),(.735,.51),(.70,.515),(.66,.525),(.62,.482),(.545,.492),(.49,.499),(.44,.494),(.385,.502),(.365,.47),(.36,.42),(.28,.38)]
HR=[(0,(12,7,9)),(.3,(30,17,16)),(.55,(62,36,28)),(.8,(104,62,40)),(.94,(146,92,56)),(1,(178,118,74))]
FACE=[(.38,.465),(.48,.455),(.55,.465),(.62,.475),(.70,.52),(.73,.55),(.71,.60),(.67,.62),(.61,.68),(.52,.62),(.48,.57),(.40,.52)]
SK=[(0,(26,12,14)),(.25,(92,46,38)),(.5,(182,112,84)),(.72,(238,184,146)),(.9,(255,220,188)),(1,(255,238,214))]
def ap(m,q):
    global o;o=o*(1-m[...,None])+q*m[...,None]
def ch():
    u=np.clip(o,0,255).astype(np.uint8);H,S,V=cv2.split(hsv(u));return H,S,V,cv2.cvtColor(u,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
ramp=lambda L,R:np.dstack([np.interp(L,[x[0] for x in R],[x[1][2-j] for x in R]) for j in range(3)])
G=lambda m,s=1.2:cv2.GaussianBlur(m.astype(np.float32),(0,0),s)
H,S,V,L=ch();hair=poly(n,HAIR,3);face=poly(n,FACE,3)
EYE=(((S<40)&(V>205))).astype(np.uint8)*(poly(n,[(.55,.50),(.63,.52),(.70,.54),(.70,.60),(.64,.60),(.56,.58)],1)>.5).astype(np.uint8)
# 衣服和围巾：蓝紫 → 橘黄（跟他的橘子一个颜色）
m=G(((H>100)&(H<165)&(V>34)))*(1-hair)*(1-face);q=cv2.cvtColor(np.dstack([np.where(H<128,17,10),np.clip(S*.72+70,0,255),np.clip(V*1.55+16,0,250)]).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32);Q1,M1=q,m
# 脸：粉紫 → 正常肤色；眼白不动
white=((S<26)&(V>225));fm=G((((H>135)|(H<14))&(V>90)&~white))*face;Q2=ramp(L,SK)
hm=G((V>62))*hair*(1-G((((H>150)|(H<12))&(S>18)&(V>120)))*0);Q3=ramp(L,HR)
ap(M1,Q1);ap(np.clip(fm*1.1,0,1),Q2);ap(hm*(1-fm),Q3)
# 眉眼周围的蓝紫阴影也改暖
H,S,V,L=ch();m=G((H>100)&(H<165)&(V>50)&(S>40))*face;ap(m,ramp(L,SK))
# 眼珠：借同一套原画里禾二丫的，换成棕色，只放在眼白里
E=cv2.imread('a123.png',-1)[...,:3];ex,ey,er=326,459,21;p=E[ey-er:ey+er+1,ex-er:ex+er+1].astype(np.float32)
yy,xx=np.mgrid[-er:er+1,-er:er+1];pm=(xx*xx+(yy*.92)**2<(er-1.5)**2).astype(np.float32)
ph=cv2.cvtColor(p.astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32);PL=ph[...,2]/255
IR=[(0,(10,6,8)),(.4,(22,12,12)),(.75,(72,38,22)),(.95,(128,74,40)),(1,(255,246,232))];p=ramp(PL,IR)
def iris(cx,cy,sx,sy):
    global o;w,h=int((2*er+1)*sx),int((2*er+1)*sy);q=cv2.resize(p.astype(np.float32),(w,h),interpolation=cv2.INTER_AREA);m=cv2.resize(pm,(w,h),interpolation=cv2.INTER_AREA);X0,Y0=int(cx*n-w/2),int(cy*n-h/2)
    k=G(EYE,.8)[Y0:Y0+h,X0:X0+w]*m;o[Y0:Y0+h,X0:X0+w]=o[Y0:Y0+h,X0:X0+w]*(1-k[...,None])+q*k[...,None]
iris(.603,.550,.98,1.12);iris(.684,.572,.62,1.05)
for P in CUTS:al*=1-poly(n,P,2)
r=np.dstack([o,al]).clip(0,255).astype(np.uint8);cv2.imwrite('shi_flat.png',r)
y,x=np.mgrid[0:n,0:n].astype(np.float32)/n
# 只做变形：头大一点、眼睛大一点、眉头松开一点，看着像九岁
def zoom(X,Y,cx,cy,rx,ry,k,p=1.0):
    w=np.clip(1-((X-cx)/rx)**2-((Y-cy)/ry)**2,0,1)**p;return X+(cx-X)*w*k,Y+(cy-Y)*w*k
X,Y=x.copy(),y.copy()
X,Y=zoom(X,Y,.57,.46,.52,.44,.24,.8)
for c in ((.594,.548),(.683,.570)):X,Y=zoom(X,Y,c[0],c[1],.062,.055,.34)
def push(cx,cy,rad,dx,dy):
    global X,Y;w=np.exp(-(((X-cx)**2+(Y-cy)**2)/rad**2));X=X-dx*w;Y=Y-dy*w
push(.642,.552,.032,0,-.030);push(.552,.492,.032,0,.016);push(.668,.560,.018,0,-.010)
k=cv2.remap(r,X*n,Y*n,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT);cv2.imwrite('shi_kid.png',k)
A,B,z=int(.105*n),int(.05*n),int(.78*n);c=k[B:B+z,A:A+z].copy();m=z;yv,xv=np.mgrid[0:m,0:m]/(m-1);f=np.clip((1-yv)/.11,0,1)*np.clip(np.minimum(xv,1-xv)/.035,0,1);c[...,3]=(c[...,3]*f).astype(np.uint8);cv2.imwrite('shi.png',c)
def b(i,s=700):
    a=i[...,3:]/255.;return cv2.resize((i[...,:3]*a+np.array([70,62,56])*(1-a)).astype(np.uint8),(s,s),interpolation=cv2.INTER_AREA)
cv2.imwrite('/tmp/k.jpg',np.hstack([b(k),b(c)]),[1,90])
