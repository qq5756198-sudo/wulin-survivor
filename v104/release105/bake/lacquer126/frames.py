# 烘边框、按钮、图标格、铜牌：python3 frames.py    → dist/client/art105/ui126/*.webp（3 倍屏）
from lib import *
import math,shutil,sys
OUT=ART+'ui126/';K=3;SS=3;Z=K*SS;size={}
def roundcut(x0,y0,x1,y1,c,n=14):        # 海棠角：四角凹进去的小圆弧
    P=[]
    for cx,cy,a0,a1 in ((x0,y0,90,0),(x1,y0,180,90),(x1,y1,270,180),(x0,y1,360,270)):
        for k in range(n+1): a=math.radians(a0+(a1-a0)*k/n);P.append((cx+c*math.cos(a),cy+c*math.sin(a)))
    return P
def cutpoly(x0,y0,x1,y1,c):              # 委角：四角凹进去的小直角
    return [(x0+c,y0),(x1-c,y0),(x1-c,y0+c),(x1,y0+c),(x1,y1-c),(x1-c,y1-c),(x1-c,y1),(x0+c,y1),(x0+c,y1-c),(x0,y1-c),(x0,y0+c),(x0+c,y0+c)]
def octo(x0,y0,x1,y1,c): return [(x0+c,y0),(x1-c,y0),(x1,y0+c),(x1,y1-c),(x1-c,y1),(x0+c,y1),(x0,y1-c),(x0,y0+c)]
def poly(s,p): return mask_draw(s,lambda d:d.polygon(p,fill=255))
def ringm(a,b): return np.clip(a-b,0,1)
def out(name,im,w,h,q=90): size[name]=save(down(im,round(w*K),round(h*K)),OUT+name+'.webp',q)
def flat(c,a): z=np.zeros(a.shape);h=hexc(c);return Image.fromarray(np.dstack([z+h[0],z+h[1],z+h[2],a*255]).clip(0,255).astype('uint8'),'RGBA')
def sunk(B,r,a): d=edt(B>.5);return flat('#000000',np.clip(1-d/(r*Z),0,1)**1.6*a*(B>.5))   # 金边内侧一圈暗影
def vb(orn): return [float(x) for x in re.search(r'viewBox="([^"]+)"',open(PAT+orn).read()).group(1).split()]
WARM=('#1f1619','#0f0b0e','#3f1f20',.30);DIM=['#130d0a','#2d2118','#47351f','#64492b','#866640'];HOT=['#5a3413','#b9802f','#f0c766','#ffe9a6','#fffdf0']
LINE=['#7a3a18','#a8622a','#dd9f55','#f6d291','#fff3cf']
def panel(name,w,h,shape=roundcut,c=7,cols=GOLD,icol=GOLD2,base=WARM,corner=None,cs=22,o=2):
    W,H=w*Z,h*Z;s=(W,H);o*=Z;A=poly(s,shape(o,o,W-o,H-o,c*Z));t=1.6*Z;B=poly(s,shape(o+t,o+t,W-o-t,H-o-t,c*Z));rim=ringm(A,B)
    q=3.6*Z;C=poly(s,shape(o+t+q,o+t+q,W-o-t-q,H-o-t-q,c*Z));D=poly(s,shape(o+t+q+.75*Z,o+t+q+.75*Z,W-o-t-q-.75*Z,H-o-t-q-.75*Z,c*Z))
    L=[shadow(A,0,int(1.5*Z),2.2*Z,.55),ink(A,.9*Z),put(A,lacquer(W,H,*base)),sunk(B,5,.62),relief(ringm(C,D),.45*Z,icol,blur=.4),ink(rim,.45*Z,a=.9),relief(rim,.8*Z,cols)]
    if corner:
        n=cs*Z;m=svgmask(PAT+corner,n);F=np.zeros((H,W));p=int(o+4.6*Z);F[p:p+n,p:p+n]=m;F[p:p+n,W-p-n:W-p]=m[:,::-1];F[H-p-n:H-p,p:p+n]=m[::-1];F[H-p-n:H-p,W-p-n:W-p]=m[::-1,::-1]
        L+=[ink(F,.5*Z,a=.8),relief(F,.55*Z,cols,blur=.5)]
    out(name,comp(*L),w,h)
def plate(W,H,top,mid,bot,band=.46,edge=.02):                     # 漆面：上亮下暗，中间一道硬边
    y=np.linspace(0,1,H);t,m,b=map(hexc,(top,mid,bot));k=1/(1+np.exp(-(y-band)/edge));u=(y/band)[:,None].clip(0,1);v=((y-band)/(1-band)).clip(0,1)[:,None]
    c=(t*(1-u)+m*u)*(1-k[:,None])+(m*.80*(1-v)+b*v)*k[:,None];c=np.repeat(c[:,None,:],W,1);c+=noise(H,W,(.6,9),5)[...,None]*7+noise(H,W,.8,6)[...,None]*2.5
    return Image.fromarray(np.dstack([c,np.full((H,W),255)]).clip(0,255).astype('uint8'),'RGBA')
def button(name,w,h,cols,face,c=6,orn=None,ocol=None,inner=GOLD2,rimw=1.5,o=2):
    W,H=w*Z,h*Z;s=(W,H);o0=o;o*=Z;A=poly(s,roundcut(o,o,W-o,H-o,c*Z));t=rimw*Z;B=poly(s,roundcut(o+t,o+t,W-o-t,H-o-t,c*Z));rim=ringm(A,B)
    L=[shadow(A,0,int(1.8*Z),2*Z,.6),ink(A,.9*Z),put(A,face(W,H)),sunk(B,3.2,.55)]
    if orn:
        oh=int((h-2*o0-11)*Z);v=vb(orn);ow=int(oh*v[2]/v[3]);m=svgmask(PAT+orn,ow,oh);F=np.zeros((H,W));y=(H-oh)//2;x=int((o0+7)*Z);F[y:y+oh,x:x+ow]=m;F[y:y+oh,W-x-ow:W-x]=m[:,::-1];L.append(relief(F,.6*Z,ocol,blur=.5))
    q=2.6*Z;C=poly(s,roundcut(o+t+q,o+t+q,W-o-t-q,H-o-t-q,c*Z));D=poly(s,roundcut(o+t+q+.7*Z,o+t+q+.7*Z,W-o-t-q-.7*Z,H-o-t-q-.7*Z,c*Z))
    out(name,comp(*L,relief(ringm(C,D),.4*Z,inner,blur=.4),ink(rim,.45*Z,a=.9),relief(rim,.75*Z,cols)),w,h)
def socket(name,cols,glow,ga=.55,s=72,c=15,ring=2.6,o=2,mid=True):
    W=s*Z;S=(W,W);o*=Z;A=poly(S,octo(o,o,W-o,W-o,c*Z));t=ring*Z;B=poly(S,octo(o+t,o+t,W-o-t,W-o-t,(c-ring*.42)*Z));rim=ringm(A,B)
    X,Y=np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,W));g=np.exp(-(X**2+Y**2)*2.6)[...,None]*ga;c0=hexc('#0a0709')*(1-g)+hexc(glow)*g;c0+=noise(W,W,(.7,7),4)[...,None]*3
    L=[shadow(A,0,int(1.4*Z),1.8*Z,.6),ink(A,.9*Z),put(A,Image.fromarray(np.dstack([c0,np.full((W,W),255)]).clip(0,255).astype('uint8'),'RGBA')),sunk(B,4,.6),ink(rim,.45*Z,a=.95),relief(rim,ring*.5*Z,cols)]
    if mid:                                                       # 四边正中各一颗小铆钉
        r=ring*1.02*Z;e=o+t*.55;m=mask_draw(S,lambda d:[d.regular_polygon((x,y,r),4,rotation=45,fill=255) for x,y in ((W/2,e),(W/2,W-e),(e,W/2),(W-e,W/2))]);L+=[ink(m,.5*Z,a=.95),relief(m,.8*Z,cols)]
    out(name,comp(*L),s,s)
def disc(name,s,cols,base,glow,ga=.7,ring=3,fret=None,fcol=None,o=2,spikes=0):
    W=s*Z;S=(W,W);o*=Z;cx=W/2
    def circ(r): return mask_draw(S,lambda d:d.ellipse([cx-r,cx-r,cx+r,cx+r],fill=255))
    R=W/2-o;A=circ(R)
    if spikes:
        def sp(d):
            d.ellipse([cx-R*.88,cx-R*.88,cx+R*.88,cx+R*.88],fill=255)
            for k in range(spikes):
                a=2*math.pi*k/spikes-math.pi/2;w=.13;d.polygon([(cx+R*math.cos(a),cx+R*math.sin(a)),(cx+R*.84*math.cos(a+w),cx+R*.84*math.sin(a+w)),(cx+R*.84*math.cos(a-w),cx+R*.84*math.sin(a-w))],fill=255)
        A=mask_draw(S,sp);R*=.88
    B=circ(R-ring*Z);rim=ringm(A,B);X,Y=np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,W));g=np.clip(1-np.sqrt(X**2+(Y+.25)**2)/1.15,0,1)[...,None]*ga
    c0=hexc(base)*(1-g)+hexc(glow)*g;k=1/(1+np.exp(-(Y+X*.10-.12)/.10))[...,None];c0=c0*(1-.13*k)+noise(W,W,(.7,7),4)[...,None]*5
    L=[shadow(A,0,int(2*Z),2.4*Z,.6),ink(A,1*Z),put(A,Image.fromarray(np.dstack([c0,np.full((W,W),255)]).clip(0,255).astype('uint8'),'RGBA')),sunk(B,5,.7)]
    if fret:
        q=int(W-2*(o+(ring+1.6)*Z)-(W*.1 if spikes else 0));m=svgmask(PAT+fret,q);F=np.zeros((W,W));p=(W-q)//2;F[p:p+q,p:p+q]=m;L.append(relief(F,.6*Z,fcol or GOLD2,blur=.5))
    out(name,comp(*L,ink(rim,.5*Z,a=.95),relief(rim,ring*.5*Z,cols)),s,s)
def divider(name,w,h,orn,oh,cols=GOLD):
    W,H=w*Z,h*Z;v=vb(orn);o=int(oh*Z);ow=int(o*v[2]/v[3]);m=svgmask(PAT+orn,ow,o);F=np.zeros((H,W));x=(W-ow)//2;y=(H-o)//2;F[y:y+o,x:x+ow]=m
    y0=H//2;t=int(.55*Z);ln=np.zeros((H,W));ln[y0-t:y0+t,int(6*Z):x-int(5*Z)]=1;ln[y0-t:y0+t,x+ow+int(5*Z):W-int(6*Z)]=1;fade=np.clip(np.minimum(np.linspace(0,1,W),np.linspace(1,0,W))*4.2,0,1)[None,:]
    b=np.asarray(relief(ln,.5*Z,GOLD2,blur=.4)).copy();b[...,3]=(b[...,3]*fade).astype('uint8');dm=mask_draw((W,H),lambda q:[q.regular_polygon((xx,y0,2.1*Z),4,fill=255) for xx in (x-int(7*Z),x+ow+int(7*Z))]);j=np.maximum(F,dm)
    out(name,comp(ink(j,.7*Z,a=.8),Image.fromarray(b,'RGBA'),relief(j,.8*Z,cols,blur=.5)),w,h)
def seal(name,s):
    W=s*Z;m=mask_draw((W,W),lambda d:d.rounded_rectangle([2*Z,2*Z,W-2*Z,W-2*Z],3*Z,fill=255));n=gf(np.random.default_rng(4).normal(size=(W,W)),3.2);n/=n.std();e=edt(m>.5);m=gf(m*np.where((n>1.55)&(e<7*Z),.0,1),1.1)
    out(name,comp(shadow(m,0,int(1*Z),1.2*Z,.5),put(np.clip(m,0,1),plate(W,W,'#d8452c','#c1331f','#9a2116',.5,.4))),s,s)
def strip(name,orn,h,cols,a=1):                                   # 横着一直接下去的回纹
    v=vb(orn);w=h*v[2]/v[3];W,H=round(w*Z),h*Z;m=np.asarray(svgmask(PAT+orn,W,H));im=relief(m,.5*Z,cols,blur=.5);b=np.asarray(im).copy();b[...,3]=(b[...,3]*a).astype('uint8')
    size[name]=save(down(Image.fromarray(b,'RGBA'),round(w*K),h*K),OUT+name+'.webp',92);return w
def leiwen(name,s,al):                                            # 雷纹底：四个方形漩涡拼成一块，淡淡铺在大面上
    n=int(s*Z/2);g=int(n*.10);m=np.zeros((2*n,2*n));q=n-2*g
    def spiral(q,t):
        a=np.zeros((q,q));x0=y0=0;x1=y1=q;st=2*t;first=True
        while x1-x0>t*2 and y1-y0>t*2:
            a[y0:y0+t,x0:x1]=1;a[y0:y1,x1-t:x1]=1;a[y1-t:y1,x0:x1]=1;a[y0+st:y1,x0:x0+t]=1;a[y0+st:y0+st+t,x0:x0+st+t]=1;x0+=st;y0+=st;x1-=st;y1-=st
        return a
    k=spiral(q,max(2,q//13));m[g:g+q,g:g+q]=k;m[g:g+q,n+g:n+g+q]=k[:,::-1];m[n+g:n+g+q,g:g+q]=k[::-1];m[n+g:n+g+q,n+g:n+g+q]=k[::-1,::-1]
    size[name]=save(down(flat('#e2b978',m*al),s*K,s*K),OUT+name+'.webp',80,100)
RED=lambda W,H:plate(W,H,'#d2452c','#a92a1f','#5c1012');DARK=lambda W,H:plate(W,H,'#342529','#261a1e','#150e11');GREY=lambda W,H:plate(W,H,'#2a2528','#211c1f','#151113')
JOBS=[]
def J(f,*a,**k): JOBS.append((f,a,k))
J(panel,'card',96,96,icol=DIM);J(panel,'card-on',96,96,cols=HOT,base=('#3a1b19','#160c0e','#a03a28',.55),icol=GOLD);J(panel,'big',120,120,cutpoly,6,corner='han01.svg',cs=20)
J(button,'btn1',220,54,GOLD,RED,7,'han76.svg',['#4d0d0e','#741613','#93231b','#b43a28','#d4563b'],inner=LINE);J(button,'btn2',96,48,GOLD2,DARK);J(button,'btn0',96,48,IRON,GREY,inner=['#101113','#24272c','#3b4047','#5d646d','#8b939c'])
J(button,'btn3',96,48,HOT,lambda W,H:plate(W,H,'#5a2a24','#3f1a19','#1d0c0e'),inner=GOLD)
J(button,'tag',84,30,GOLD,RED,5,inner=LINE,rimw=1.2);J(button,'tag0',84,30,GOLD2,DARK,5,rimw=1.2)
EMER=['#0a1c14','#1d5238','#3b8f63','#7fcf9f','#d9f8e2'];FIRE=['#2c0d06','#8a2f10','#e0641f','#ffb35a','#fff0c8'];BLOOD=['#260505','#7a1512','#d13a28','#ff8f6e','#ffe2d0']
for n,c,g,a in (('n',GOLD2,'#4b3428',.5),('on',GOLD,'#7a3a22',.6),('c',IRON,'#33363d',.5),('b',EMER,'#1a4a36',.55),('a',LAPI,'#1f3f86',.55),('s',AMET,'#43277a',.55),('ss',GOLD,'#6a4314',.6),('sss',FIRE,'#7a2a10',.65),('x',BLOOD,'#7a1a16',.7)): J(socket,'sk-'+n,c,g,a)
J(socket,'sk-m',GOLD2,'#3a2a22',.5,s=44,c=9,ring=1.8)
F1='han51.svg'
J(disc,'nd-battle',72,GOLD,'#4a0f10','#c23a25',.8,3,F1,['#3d0c0c','#6b1916','#8f2a1f','#b8452f','#d86a46']);J(disc,'nd-event',72,GOLD,'#0f2438','#2f79ad',.8,3,F1,['#0c1c2e','#17395a','#245a85','#3b7fae','#66a8d0'])
J(disc,'nd-rest',72,GOLD,'#0f2a20','#3a8a63',.8,3,F1,['#0b1f18','#17402f','#256048','#3a8262','#63ab86']);J(disc,'nd-gold',72,GOLD,'#3a240c','#b97a22',.8,3,F1,['#2c1a08','#573612','#84561f','#b27c33','#d9a758'])
J(disc,'nd-dream',72,GOLD,'#1e1438','#6a4bb5',.8,3,F1,['#150e28','#31215a','#4b3583','#6c52ab','#9379d0']);J(disc,'nd-off',72,IRON,'#17151a','#3a3840',.7,3,F1,['#111013','#232126','#33313a','#484652','#666472'])
J(disc,'nd-boss',96,GOLD,'#3d0b0d','#d1431f',.85,3.4,'han53.svg',['#3d0c0c','#6b1916','#a33420','#d8592f','#ff9254'],spikes=16)
J(disc,'rd-dash',92,GOLD,'#1b1417','#5a4a4a',.75,3.2,F1,GOLD2);J(disc,'rd-steal',92,GOLD2,'#141013','#3d3134',.7,3.2,F1,['#1a120e','#33231a','#4a3526','#6b4f38','#93714f'])
J(disc,'rd-hot',100,HOT,'#7a2a10','#ffb04a',1.0,3.2,F1,['#8a3a10','#c4681c','#f0a03c','#ffd58a','#fff6dc'],o=6)
J(disc,'rd-take',100,GOLD,'#2aa893','#e9fff6',1.0,3.2,F1,['#14695c','#239583','#4fd0b8','#a5f3e0','#f2fffa'],o=6);J(disc,'rd-off',92,IRON,'#141216','#2c2930',.7,3.2,F1,['#111013','#1e1c21','#2a282e','#3a3841','#55525d'])
J(disc,'rd-face',72,GOLD,'#2a1512','#8a3a24',.8,3.2);J(disc,'rd-joy',132,GOLD2,'#0f0b0e','#251b1f',.5,2.2,F1,['#140d0b','#2b1e16','#463321','#6a5033','#957448']);J(disc,'rd-knob',52,GOLD,'#2a1c1c','#7c5a4a',.8,2.6)
J(divider,'div',300,26,'han58.svg',20);J(divider,'div2',240,20,'han60.svg',15);J(seal,'seal',44);J(strip,'fret','han39.svg',10,DIM);J(leiwen,'lei',44,.055)
def barframe():                                                   # 血条的八角金框，中间透明
    w,h=80,24;W,H=w*Z,h*Z;S=(W,H);o=2*Z;c=7*Z;A=poly(S,octo(o,o,W-o,H-o,c));t=2*Z;B=poly(S,octo(o+t,o+t,W-o-t,H-o-t,c-t*.42));rim=ringm(A,B);out('barf',comp(ink(rim,.7*Z,a=.95),relief(rim,1*Z,GOLD)),w,h)
J(barframe)
def cardring(name,s=96,c=7,o=2):                                  # 只有外圈金边的牌框：套在人像上，不遮画
    W=s*Z;S=(W,W);o*=Z;A=poly(S,roundcut(o,o,W-o,W-o,c*Z));t=1.9*Z;B=poly(S,roundcut(o+t,o+t,W-o-t,W-o-t,c*Z));q=.8*Z;C=poly(S,roundcut(o+t+q,o+t+q,W-o-t-q,W-o-t-q,c*Z));rim=ringm(A,B)
    out(name,comp(ink(rim,.8*Z,a=.95),flat('#0a0607',ringm(B,C)*.9),relief(rim,.9*Z,GOLD)),s,s)
def sockring(name,cols,s=72,c=15,ring=2.6,o=2):                   # 只有外圈的八角格
    W=s*Z;S=(W,W);o*=Z;A=poly(S,octo(o,o,W-o,W-o,c*Z));t=ring*Z;B=poly(S,octo(o+t,o+t,W-o-t,W-o-t,(c-ring*.42)*Z));rim=ringm(A,B);r=ring*1.02*Z;e=o+t*.55
    m=mask_draw(S,lambda d:[d.regular_polygon((x,y,r),4,rotation=45,fill=255) for x,y in ((W/2,e),(W/2,W-e),(e,W/2),(W-e,W/2))]);out(name,comp(ink(rim,.6*Z,a=.95),relief(rim,ring*.5*Z,cols),ink(m,.5*Z,a=.95),relief(m,.8*Z,cols)),s,s)
J(cardring,'card-r');J(sockring,'skr-n',GOLD2);J(sockring,'skr-sss',FIRE)
if __name__=='__main__':
    pick=sys.argv[1:]
    if not pick: shutil.rmtree(OUT,ignore_errors=True)
    for f,a,k in JOBS:
        if not pick or (a and a[0] in pick) or (not a and 'barf' in pick): f(*a,**k)
    print(len(size),'张',round(sum(size.values())/1024),'KB');print(' '.join(f'{k}:{round(v/1024,1)}' for k,v in size.items()))
