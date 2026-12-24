# 开源图案（GeoPattern，MIT）→ 灰度地纹：格子有深浅，边线发亮。游戏里再按首领上色
import cv2,numpy as np,json
W=dict(hive=(264,305),scale=(240,240),wave=(130,741),shard=(150,257),ring=(256,256),seal=(210,243),circuit=(288,288),arrow=(260,171),chain=(240,240),diamond=(282,165))
T={}
for k,(w,h) in W.items():
    a=cv2.imread(k+'.png',0).astype(np.float32);H,Wd=a.shape;p=60;a=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_WRAP)
    lo,hi=np.percentile(a,1),np.percentile(a,99);n=np.clip((a-lo)/(hi-lo),0,1)
    g=cv2.morphologyEx(cv2.medianBlur(a.astype(np.uint8),5),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)).astype(np.float32)
    e=np.clip((g-1.2)/3.,0,1);t=9 if k in('hive','shard','diamond','arrow','seal') else 6
    e=cv2.dilate(e,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(t,t)));core=cv2.GaussianBlur(e,(0,0),2.2);glow=cv2.GaussianBlur(e,(0,0),16)
    o=np.clip(.10+.30*n+.22*glow+.62*core,0,1);o=cv2.resize(o[p:p+H,p:p+Wd],(w,h),interpolation=cv2.INTER_AREA);T[k]=(o*255).astype(np.uint8)
M={};S=np.zeros((1100,1160),np.uint8);wv=T.pop('wave');S[:wv.shape[0],:wv.shape[1]]=wv;M['wave']=[0,0,wv.shape[1],wv.shape[0],1];X0=wv.shape[1]+2;x,y,rh=X0,0,0
for k,t in sorted(T.items(),key=lambda q:-q[1].shape[0]):
    h,w=t.shape
    if x+w>1160:x=X0;y+=rh+2;rh=0
    S[y:y+h,x:x+w]=t;M[k]=[x,y,w,h,1];x+=w+2;rh=max(rh,h)
S=S[:max(y+rh,wv.shape[0])];cv2.imwrite('/home/claude/qq5756198-sudo/wulin-survivor/v104/dist/client/art105/fx2.webp',cv2.cvtColor(S,cv2.COLOR_GRAY2BGR),[cv2.IMWRITE_WEBP_QUALITY,78]);cv2.imwrite('/tmp/fx2.png',S);print(S.shape,json.dumps(M))
