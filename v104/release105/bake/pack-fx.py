# 特效贴图拼成一张图集；龙头取自项目原画（吞海龙王），改成金色卡通
import cv2,numpy as np,json,os
here=os.path.dirname(os.path.abspath(__file__));out=os.path.abspath(here+'/../../dist/client/art105');src='/tmp/fx105/';M=json.load(open(src+'meta.json'))
SZ=dict(slash=(448,448),whirl=(448,448),burst=(160,160),nova=(208,208),flame=(80,100),beam=(512,96),swirl=(320,320),orb=(96,96),needle=(256,52),sword=(256,64),palm=(256,256),claw=(256,256),ice=(256,256),smoke=(120,120),bolt=(512,80),rock=(56,56),crack=(320,320),charge=(240,240),star=(96,96),taiji=(320,320),warn=(320,320),hot=(320,320),safe=(320,320),crust=(320,320),dragon=(768,164),rim=(320,320),pool=(288,288),halo=(96,96))
def rs(a,w,h):
    # 预乘后缩放，边缘不发黑
    f=a.astype(np.float32);al=f[:,:,3:]/255;f[:,:,:3]*=al;f=cv2.resize(f,(w,h),interpolation=cv2.INTER_AREA);al=np.maximum(f[:,:,3:]/255,1e-4);f[:,:,:3]/=al;return np.clip(f,0,255).astype(np.uint8)
T={}
for k,(w,h,n) in M.items():
    a=cv2.imread(src+k+'.png',-1);W,H=SZ[k];fr=[rs(a[:,i*w:(i+1)*w],W,H) for i in range(n)]
    if k=='slash':fr=[f[:,W//2:] for f in fr];W//=2
    if k=='bolt':b=np.vstack(fr);T[k]=(b,W,H,-n)
    elif k in('burst','nova'):b=np.vstack([np.hstack(fr[:4]),np.hstack(fr[4:])]);T[k]=(b,W,H,n)
    else:T[k]=(np.hstack(fr),W,H,n)
# 龙头
d=cv2.imread(here+'/dhead-src.png',-1).astype(np.float32);H,W=d.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=xx/W;v=yy/H
al=d[:,:,3]/255;al*=np.clip((.845-(v+.05*np.sin(u*9)))/.05,0,1)*np.where((u>.60)&(v>.69),0,1)*np.clip(u/.07,0,1)
al[(u<.55)&(v>.72+.10*u)]=0;al[(u>.90)|((u>.78)&(v<.62)&(v>.38)&False)]*=1
L=d[:,:,:3]@np.array([.114,.587,.299],np.float32)/255;hsv=cv2.cvtColor(d[:,:,:3].astype(np.uint8),cv2.COLOR_BGR2HSV);hu=hsv[:,:,0].astype(np.float32);sat=hsv[:,:,1]/255.
L=np.clip((L-.08)*1.22,0,1);q=L*7;f=np.floor(q);t=np.clip((q-f-.5)/.35+.5,0,1);L2=(f+t)/7*.7+L*.3
stops=np.array([[.10,.03,.02],[.45,.13,.03],[.88,.42,.06],[1.,.74,.20],[1.,.95,.68]],np.float32)[:,::-1];i=np.clip(L2*4,0,3.999);j=i.astype(int);g=stops[j]*(1-(i-j))[...,None]+stops[j+1]*(i-j)[...,None]
red=((hu<9)|(hu>170))&(sat>.5)&(L>.18);g=np.where(red[...,None],d[:,:,:3]/255*np.array([.8,.9,1.1]),g)
C=np.dstack([np.clip(g*255,0,255),al*255]).astype(np.uint8);C=C[:int(H*.87)];h2=int(C.shape[0]*250/W);C=rs(C,250,h2);m=C[:,:,3].astype(np.float32)/255;o=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))),(0,0),.8);c=C[:,:,:3]*m[...,None]+np.array([8,14,44])*(np.maximum(o,m)-m)[...,None];o=np.maximum(o,m);C=np.dstack([c/np.maximum(o,1e-3)[...,None],o*255]).clip(0,255).astype(np.uint8)
T['dhead']=(C,250,h2,1)
order=sorted(T,key=lambda k:(-T[k][0].shape[0],-T[k][0].shape[1]));WW=2048;shelves=[];pos={};Y=0
for k in order:
    h,w=T[k][0].shape[:2]
    for s in shelves:
        if s[1]>=h and WW-s[2]>=w:pos[k]=(s[2],s[0]);s[2]+=w+2;break
    else:shelves.append([Y,h,w+2]);pos[k]=(0,Y);Y+=h+2
A=np.zeros((Y,WW,4),np.uint8);J={}
for k,(x,y) in pos.items():
    b,w,h,n=T[k];A[y:y+b.shape[0],x:x+b.shape[1]]=b;J[k]=[x,y,w,h,n]
cv2.imwrite(out+'/fx.webp',A,[cv2.IMWRITE_WEBP_QUALITY,88]);json.dump(J,open(here+'/fx.json','w'),separators=(',',':'));print(A.shape,os.path.getsize(out+'/fx.webp')//1024,'KB')
a=A[:,:,3:]/255.;cv2.imwrite('/tmp/fxatlas.jpg',cv2.resize((A[:,:,:3]*a+np.array([60,46,50])*(1-a)).astype(np.uint8),None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA))
