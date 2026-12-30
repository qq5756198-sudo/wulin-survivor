# 主角：拿掉 V105 用代码画上去的红头带，马尾上原来就有的发绳换成红色。只换头和半身像，别的零件一个像素不动。
#   python3 hero126.py rig                      重拼战斗骨骼图里的“头”
#   python3 hero126.py bust 放大后的标题立绘.webp   从新立绘裁出对白半身像
import sys,os,cv2,json,numpy as np
here=os.path.dirname(os.path.abspath(__file__));src=open(here+'/../hero.py',encoding='utf8').read().split('# ---------- 标题大图 ----------')[0]
__file__=os.path.abspath(here+'/../hero.py');exec(compile(src,__file__,'exec'))
def tie(c,s,cx,cy,rx,ry):                                          # 紫发绳 → 红，只换颜色
    x0,x1,y0,y1=[int(v*s) for v in (cx-rx,cx+rx,cy-ry,cy+ry)];r=c[y0:y1,x0:x1,:3];h=cv2.cvtColor(r,cv2.COLOR_BGR2HSV).astype(np.float32);H,S,V=cv2.split(h);yy,xx=np.mgrid[y0:y1,x0:x1]
    m=((H>138)&(H<178))*np.clip((S-38)/30,0,1)*((((xx/s-cx)/rx)**2+((yy/s-cy)/ry)**2)<1);m=cv2.GaussianBlur(m.astype(np.float32),(0,0),.8)
    red=cv2.cvtColor(np.dstack([np.full_like(H,177),np.clip(S*1.7+70,0,235),np.clip(V*1.35+22,0,255)]).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32);c[y0:y1,x0:x1,:3]=(r*(1-m[...,None])+red*m[...,None]).astype(np.uint8)
if sys.argv[1]=='rig':
    s=2;c=load('17-1',s);eyes(c,s,(134,48,158,62));c=soften(c,s)
    pts=[(101,14),(108,3),(140,3),(168,18),(170,60),(156,76),(147,77),(134,70),(126,66),(118,70),(106,72),(98,66),(88,62),(86,50),(97,46),(108,34),(104,22)]
    def head(band_on):
        a=c.copy()
        if not band_on: tie(a,s,127.5,32,10,7.5)
        if band_on: band(a,s,[(118.5,37),(126,42),(136,44.6),(147,43.6),(158,39.5)],2.7,[])
        m=poly(a.shape,pts,s,.5);a[:,:,3]=(a[:,:,3]*m).astype(np.uint8);a=outline(a,2,8);ys,xs=np.where(a[:,:,3]>8);return a,(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    old,b=head(True);new,b2=head(False);x0,y0,x1,y1=b;J=json.load(open(here+'/../hero-rig.json'));X,Y,w,h=J['head'][:4];assert (w,h)==(x1-x0,y1-y0),(w,h,b)
    A=cv2.imread(out+'hero-rig.webp',-1);A[Y:Y+h,X:X+w]=new[y0:y1,x0:x1];cv2.imwrite(out+'hero-rig.webp',A,[cv2.IMWRITE_WEBP_QUALITY,95]);print('head',w,h,b,b2)
else:
    big=cv2.imread(sys.argv[2],-1);H,W=big.shape[:2];k=W/974;f=big[0:int(H*.60),int(W*.40):int(W*.985)].copy();fh,fw=f.shape[:2]
    fade=np.clip((fh-np.arange(fh))/(70*k),0,1)[:,None];side=np.clip(np.arange(fw)/(60*k),0,1)[None,:];f[:,:,3]=(f[:,:,3]*np.maximum(fade,0)*np.maximum(side,(np.arange(fh)<fh*.42)[:,None])).astype(np.uint8)
    cv2.imwrite(out+'hero-bust.webp',f,[cv2.IMWRITE_WEBP_QUALITY,88]);print('bust',f.shape)
