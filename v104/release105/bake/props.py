# 场景道具：像素小图 -> 平滑卡通贴图（按色块放大边界、左上受光、统一外描边），打成一张图集
import cv2,numpy as np,glob,os,json
here=os.path.dirname(os.path.abspath(__file__));out=os.path.abspath(here+'/../../dist/client/art105');S=7
def hd(a):
    h,w=a.shape[:2];al=a[:,:,3]>110;pad=2;A=np.zeros((h+pad*2,w+pad*2,4),np.uint8);A[pad:-pad,pad:-pad]=a;H,W=A.shape[:2];m=A[:,:,3]>110
    px=A[:,:,:3].reshape(-1,3);u,inv=np.unique(px[m.reshape(-1)],axis=0,return_inverse=True)
    if len(u)>22:
        _,lab,cen=cv2.kmeans(px[m.reshape(-1)].astype(np.float32),22,None,(3,20,1.),2,cv2.KMEANS_PP_CENTERS);inv=lab.reshape(-1);u=cen.astype(np.uint8)
    L=np.full(H*W,-1);L[np.flatnonzero(m.reshape(-1))]=inv.reshape(-1);L=L.reshape(H,W);best=np.full((H*S,W*S),-1.,np.float32);R=np.zeros((H*S,W*S,3),np.float32)
    big=lambda x:cv2.GaussianBlur(cv2.resize(x.astype(np.float32),(W*S,H*S),interpolation=cv2.INTER_NEAREST),(0,0),S*.52)
    for i in range(len(u)):
        b=big(L==i);k=b>best;best[k]=b[k];R[k]=u[i]
    al=np.clip((big(m)-.5)*S*.9+.5,0,1)
    R=cv2.GaussianBlur(R,(0,0),.9)
    # 受光：用轮廓的鼓起程度算法线，再叠一点笔触
    d=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5);r=max(6.,min(H,W)*S*.22);hgt=np.sqrt(np.clip(1-(1-np.clip(d/r,0,1))**2,0,1))*r;hgt=cv2.GaussianBlur(hgt,(0,0),S*.35)
    lum=cv2.GaussianBlur(R.mean(2),(0,0),S*.4);gx=cv2.Sobel(hgt,cv2.CV_32F,1,0,ksize=3)/8+cv2.Sobel(lum,cv2.CV_32F,1,0,ksize=3)/40;gy=cv2.Sobel(hgt,cv2.CV_32F,0,1,ksize=3)/8+cv2.Sobel(lum,cv2.CV_32F,0,1,ksize=3)/40
    n=np.sqrt(gx*gx+gy*gy+1);li=(-gx*-.55*-1+-gy*-.75*-1)/n;li=(gx*.55+gy*.75)/n;lit=np.clip(.90+.62*li,.5,1.5);q=lit*5;f=np.floor(q);t=np.clip((q-f-.5)/.3+.5,0,1);lit=(f+t*t*(3-2*t))/5*.65+lit*.35
    rng=np.random.default_rng(3);no=cv2.GaussianBlur(rng.random((H*S,W*S)).astype(np.float32),(0,0),2.4);no=(no-no.mean())/no.std()
    R=R*lit[...,None]*(1+.035*no[...,None]);R=np.clip(R*1.06+4,0,255)
    el=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7));o=cv2.GaussianBlur(cv2.dilate((al>.5).astype(np.float32),el),(0,0),1.);o=np.maximum(np.clip((o-.3)*2.6,0,1),al);ink=np.array([24,13,14],np.float32)
    C=(R*al[...,None]+ink*(o-al)[...,None])/np.maximum(o,1e-3)[...,None];return np.dstack([C,o*255]).astype(np.uint8),pad*S
items={}
for f in sorted(glob.glob(here+'/props-src/*.png')):
    k=os.path.basename(f)[:-4];a=cv2.imread(f,-1);r,p=hd(a);items[k]=(r,a.shape[1],a.shape[0])
order=sorted(items,key=lambda k:-items[k][0].shape[0]);X=Y=rowh=0;WW=2040;pos={}
for k in order:
    h,w=items[k][0].shape[:2]
    if X+w>WW:X=0;Y+=rowh+2;rowh=0
    pos[k]=(X,Y);X+=w+2;rowh=max(rowh,h)
A=np.zeros((Y+rowh,WW,4),np.uint8);A[:,:,:3]=(24,13,14);J={}
for k,(x,y) in pos.items():
    r,w,h=items[k];A[y:y+r.shape[0],x:x+r.shape[1]]=r;J[k]=[x,y,r.shape[1],r.shape[0],w,h]
cv2.imwrite(out+'/props.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84]);json.dump({'s':S,'pad':2,'m':J},open(here+'/props.json','w'),separators=(',',':'))
print(A.shape,os.path.getsize(out+'/props.webp')//1024,'KB');al=A[:,:,3:]/255.;cv2.imwrite('/tmp/propshd.jpg',(A[:,:,:3]*al+70*(1-al)).astype(np.uint8))
