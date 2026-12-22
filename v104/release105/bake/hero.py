# 主角：用仓库里“心魔”的原画去掉鬼爪、紫换红、加红头带，拆成骨骼零件；标题大图、对白立绘也从同一张画来。
import cv2,numpy as np,json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from cel import cel
root=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../dist/client');src=root+'/foes100/';out=root+'/art105/'
def load(k,s):
    a=cv2.imread(src+k+'.png',-1);h,w=a.shape[:2];al=a[:,:,3].astype(np.float32)/255;m=(al>.35).astype(np.uint8)
    rgb=cv2.inpaint(a[:,:,:3],cv2.dilate(1-m,np.ones((3,3),np.uint8))*255,3,cv2.INPAINT_TELEA)
    hsv=cv2.cvtColor(rgb,cv2.COLOR_BGR2HSV).astype(np.float32);H,S,V=hsv[:,:,0],hsv[:,:,1],hsv[:,:,2]
    # 紫布 -> 朱红布；深色衣裤压向藏青
    pur=np.clip(1-np.abs(H-139)/17,0,1)*np.clip((S-46)/34,0,1);pur=np.clip(pur*2.2,0,1);pur=cv2.GaussianBlur(pur,(0,0),.7)
    red=np.dstack([np.full_like(H,177),np.clip(S*1.5+70,0,232),np.clip(V*1.36+16,0,255)]);red=cv2.cvtColor(red.astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
    dk=np.clip((105-V)/40,0,1)*np.clip((90-S)/40,0,1);lab=rgb.astype(np.float32);navy=lab*np.array([1.32,1.0,.86],np.float32)+np.array([9,3,0],np.float32)
    c=lab*(1-dk[...,None])+navy*dk[...,None];c=c*(1-pur[...,None])+red*pur[...,None]
    c=cv2.resize(np.clip(c,0,255).astype(np.uint8),None,fx=s,fy=s,interpolation=cv2.INTER_LANCZOS4);al=cv2.resize(al,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    al=np.clip((al-.5)*(1.5 if s<3 else 2)+.5,0,1);b=cv2.GaussianBlur(c,(0,0),s*.5);c=np.clip(c.astype(np.float32)*1.7-b.astype(np.float32)*.7,0,255)
    return np.dstack([c,al*255]).astype(np.uint8)
def soften(c,s):
    r=c[:,:,:3];r=cv2.pyrMeanShiftFiltering(r,int(3*s),20);r=cv2.bilateralFilter(r,7,26,4)
    lab=cv2.cvtColor(r,cv2.COLOR_BGR2LAB).astype(np.float32);L=lab[:,:,0]/255;n=7;q=L*n;f=np.floor(q);t=np.clip((q-f-.5)/.3+.5,0,1);lab[:,:,0]=np.clip((.4*L+.6*(f+t*t*(3-2*t))/n-.04)*1.16,0,1)*255
    for i in(1,2):lab[:,:,i]=np.clip(128+(lab[:,:,i]-128)*1.12,0,255)
    c=c.copy();c[:,:,:3]=cv2.cvtColor(lab.astype(np.uint8),cv2.COLOR_LAB2BGR);return c
def poly(shape,p,s,soft=.9):
    m=np.zeros(shape[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(p,np.float32)*s*16).astype(np.int32)],255,cv2.LINE_AA,4);return cv2.GaussianBlur(m,(0,0),soft).astype(np.float32)/255
def over(c,col,p,s,line=0):
    m=poly(c.shape,p,s,.6)
    c[:,:,:3]=(c[:,:,:3]*(1-m[...,None])+np.array(col,np.float32)*m[...,None]).astype(np.uint8);c[:,:,3]=np.maximum(c[:,:,3],(m*255).astype(np.uint8))
def outline(c,w,p=0):
    c=cv2.copyMakeBorder(c,p,p,p,p,cv2.BORDER_CONSTANT);A=c[:,:,3].astype(np.float32)/255;el=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*w+1,2*w+1));o=cv2.GaussianBlur(cv2.dilate((A>.45).astype(np.float32),el),(0,0),.9);o=np.maximum(np.clip((o-.3)*2.6,0,1),A)
    ink=np.array([26,14,16],np.float32);R=(c[:,:,:3]*A[...,None]+ink*(o-A)[...,None])/np.maximum(o,1e-3)[...,None];return np.dstack([R,o*255]).astype(np.uint8)
RED=(38,16,196);LIT=(70,58,244);DARK=(34,10,112)
def band(c,s,pts,w,tails):
    # pts：头带中线；上亮下暗，尾巴两条
    P=np.array(pts,np.float32);d=np.gradient(P,axis=0);n=np.stack([-d[:,1],d[:,0]],1);n/=np.linalg.norm(n,axis=1)[:,None]
    f=lambda a,b:np.concatenate([P+n*a,(P+n*b)[::-1]])
    for t in tails:over(c,(26,14,16),np.array(t[0]),s)
    for t in tails:over(c,RED,np.array(t[1]),s);over(c,LIT,np.array(t[2]),s)
    over(c,(26,14,16),f(-w-1.6,w+1.6),s);over(c,RED,f(-w,w),s);over(c,LIT,f(-w,-w*.25),s);over(c,DARK,f(w*.55,w),s)
def grow(p,k):
    p=np.array(p,np.float32);c=p.mean(0);v=p-c;return c+v*(1+k/np.maximum(np.linalg.norm(v,axis=1),1)[:,None])
def eyes(c,s,box):
    # 红眼收成琥珀色
    x0,y0,x1,y1=[int(v*s) for v in box];r=c[y0:y1,x0:x1,:3];h=cv2.cvtColor(r,cv2.COLOR_BGR2HSV).astype(np.float32);m=((h[:,:,0]<10)|(h[:,:,0]>168))*np.clip((h[:,:,1]-135)/50,0,1)*np.clip((h[:,:,2]-110)/50,0,1);m=cv2.GaussianBlur(m.astype(np.float32),(0,0),.8)
    h[:,:,0]=14;h[:,:,1]=np.clip(h[:,:,1]*.8,0,190);h[:,:,2]*=.8;a=cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR);c[y0:y1,x0:x1,:3]=(r*(1-m[...,None])+a*m[...,None]).astype(np.uint8)
# ---------- 标题大图 ----------
s=2.4;c=load('17',s)
cut=poly(c.shape,[(-5,-5),(206,-5),(206,38),(213,58),(200,80),(180,98),(176,118),(150,119),(140,112),(118,121),(96,117),(88,140),(-5,136)],s,.6);c[:,:,3]=(c[:,:,3]*(1-cut)).astype(np.uint8)
cut=poly(c.shape,[(205,-5),(270,-5),(268,30),(250,38),(236,41),(218,50),(205,58)],s,.6);hs=cv2.cvtColor(c[:,:,:3],cv2.COLOR_BGR2HSV);isred=((hs[:,:,1]>105)&((hs[:,:,0]>165)|(hs[:,:,0]<6))).astype(np.float32);c[:,:,3]=(c[:,:,3]*(1-cut*cv2.dilate(isred,np.ones((7,7))))).astype(np.uint8)
eyes(c,s,(296,140,346,158));c=soften(c,s)
t1=[(284,108),(262,92),(236,96),(214,84),(222,100),(206,108),(238,113),(262,110),(283,118)];t2=[(284,113),(264,118),(246,134),(224,136),(234,146),(224,158),(252,150),(272,132),(288,121)]
band(c,s,[(281,112),(292,121),(306,127),(322,130),(338,128),(351,122),(359,113)],4.6,[(grow(t1,2),t1,[(284,108),(262,92),(236,96),(216,86),(234,101),(262,99),(283,113)]),(grow(t2,2),t2,[(284,113),(264,118),(246,134),(226,137),(249,139),(268,124),(287,117)])])
c=outline(c,5,10);ys,xs=np.where(c[:,:,3]>8);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1];cv2.imwrite(out+'hero-title.webp',c,[cv2.IMWRITE_WEBP_QUALITY,90]);print('title',c.shape)
big=c
# ---------- 战斗骨骼 ----------
s=2;c=load('17-1',s);eyes(c,s,(134,48,158,62));c=soften(c,s)
parts={}
def part(name,pts,pivot,tip,w=2,img=None,q=1):
    a=(c if img is None else img).copy();m=poly(a.shape,pts,s,.5);a[:,:,3]=(a[:,:,3]*m).astype(np.uint8);a=outline(a,w,8);ys,xs=np.where(a[:,:,3]>8);x0,y0=xs.min(),ys.min();a=a[y0:ys.max()+1,x0:xs.max()+1]
    parts[name]=(a,[(pivot[0]*s+8-x0),(pivot[1]*s+8-y0),(tip[0]*s+8-x0),(tip[1]*s+8-y0)])
hd=c.copy();band(hd,s,[(118.5,37),(126,42),(136,44.6),(147,43.6),(158,39.5)],2.7,[])
part('head',[(101,14),(108,3),(140,3),(168,18),(170,60),(156,76),(147,77),(134,70),(126,66),(118,70),(106,72),(98,66),(88,62),(86,50),(97,46),(108,34),(104,22)],(134,72),(134,20),2,hd)
part('torso',[(118,83),(126,79),(158,88),(166,92),(164,126),(171,131),(171,141),(119,141),(120,128),(113,116),(113,100)],(142,136),(140,84))
part('upper',[(97,90),(106,78),(120,80),(124,93),(115,112),(107,128),(87,126),(91,108)],(110,90),(97,127))
part('fore',[(84,125),(97,122),(108,127),(107,155),(113,168),(110,187),(96,188),(87,176),(86,150)],(97,128),(101,174))
part('thigh',[(147,176),(158,160),(170,158),(180,168),(180,186),(185,212),(180,229),(147,234),(145,206)],(163,176),(161,227))
part('shin',[(145,226),(174,224),(175,250),(180,265),(200,276),(201,289),(151,289),(152,262),(147,240)],(160,228),(166,283))
part('skirt',[(118,127),(171,128),(173,142),(181,166),(176,176),(163,150),(146,146),(142,160),(118,163),(106,158),(112,146)],(144,134),(144,160))
# 扳手：从大图取，转平，补上被手挡住的柄
S=1.15;w=load('17',S*2);a=np.float32([[165,262],[330,346]]);ang=np.degrees(np.arctan2(346-268,330-168));M=cv2.getRotationMatrix2D((165*S*2,266*S*2),ang,1);w=soften(w,2)
m=poly(w.shape,[(142,262),(158,252),(176,258),(186,274),(182,292),(150,280),(232,300),(240,290),(300,318),(352,322),(372,320),(412,350),(404,382),(388,376),(392,402),(372,420),(330,414),(298,398),(292,384),(268,366),(262,346),(226,322)],S*2,.5)
# 只留扳手自身
m=np.maximum(poly(w.shape,[(140,262),(156,250),(180,258),(192,272),(183,294),(150,282)],S*2,.5),poly(w.shape,[(224,316),(236,292),(300,318),(350,322),(372,319),(412,350),(406,384),(392,374),(392,402),(368,421),(322,412),(296,398),(290,384),(266,368),(264,348)],S*2,.5))
w[:,:,3]=(w[:,:,3]*m).astype(np.uint8);w=cv2.warpAffine(w,M,(w.shape[1]+260,w.shape[0]),flags=cv2.INTER_CUBIC)
ys,xs=np.where(w[:,:,3]>40);w=w[max(0,ys.min()-4):ys.max()+5,xs.min():xs.max()+1]
cv2.imwrite('/tmp/wr.png',w);np.save('/tmp/wr.npy',w);print('wrench',w.shape)
# 柄中段照抄可见的一截
W=w.copy();cx=np.where((W[:,:,3]>200).sum(0)>40)[0];gap0=[i for i in range(len(cx)-1) if cx[i+1]-cx[i]>20][0];g0,g1=cx[gap0]-6,cx[gap0+1]+8
seg=W[:,g1:g1+90].copy();sy=np.where(seg[:,40,3]>200)[0];hy=np.where(W[:,g0-14,3]>200)[0];top0,h0=hy.min(),hy.max()-hy.min();n=g1-g0
for i in range(n):
    u=i/n;x=i%178;x=x if x<89 else 177-x;colm=seg[:,x];y=np.where(colm[:,3]>200)[0]
    if len(y)<10:continue
    t=top0*(1-u)+sy.min()*u;hh=h0*(1-u)+(sy.max()-sy.min())*u;r=cv2.resize(colm[y.min():y.max()+1].reshape(-1,1,4),(1,int(hh)+1),interpolation=cv2.INTER_AREA);t=int(t);W[:,g0+i]=0;W[t:t+len(r),g0+i]=r[:len(W[t:t+len(r)]),0]
W[:,:,3]=(W[:,:,3]>110)*255;W=cv2.GaussianBlur(W,(0,0),.6);W=cv2.resize(W,None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA);W=outline(W,3,8);ys,xs=np.where(W[:,:,3]>8);W=W[ys.min():ys.max()+1,xs.min():xs.max()+1]
yc=float(np.where(W[:,30,3]>200)[0].mean());parts['wrench']=(W,[70.,yc,W.shape[1]-60.,yc])
# 打包
order=sorted(parts,key=lambda k:-parts[k][0].shape[0]);X=Y=0;rowh=0;ww=560;pos={}
for k in order:
    a=parts[k][0]
    if X+a.shape[1]>ww:X=0;Y+=rowh+2;rowh=0
    pos[k]=(X,Y);X+=a.shape[1]+2;rowh=max(rowh,a.shape[0])
A=np.zeros((Y+rowh,ww,4),np.uint8);A[:,:,:3]=(26,14,16);J={}
for k,(x,y) in pos.items():
    a,p=parts[k];A[y:y+a.shape[0],x:x+a.shape[1]]=a;J[k]=[int(x),int(y),a.shape[1],a.shape[0]]+[round(float(v),1) for v in p]
cv2.imwrite(out+'hero-rig.webp',A,[cv2.IMWRITE_WEBP_QUALITY,92]);json.dump(J,open(os.path.dirname(os.path.abspath(__file__))+'/hero-rig.json','w'));print(A.shape,J)
# 对白半身像、头像
b=big;H,Wd=b.shape[:2];f=b[0:int(H*.60),int(Wd*.40):int(Wd*.985)].copy();fh,fw=f.shape[:2]
fade=np.clip((fh-np.arange(fh))/70.,0,1)[:,None];side=np.clip(np.arange(fw)/60.,0,1)[None,:];f[:,:,3]=(f[:,:,3]*np.maximum(fade,0)*np.maximum(side,(np.arange(fh)<fh*.42)[:,None])).astype(np.uint8);cv2.imwrite(out+'hero-bust.webp',f,[cv2.IMWRITE_WEBP_QUALITY,90]);print('bust',f.shape)
for n,i in(('atlas',A),('bust',f)):al=i[:,:,3:]/255.;cv2.imwrite(f'/tmp/h{n}.png',(i[:,:,:3]*al+120*(1-al)).astype(np.uint8))
al=big[:,:,3:]/255.;cv2.imwrite('/tmp/htitle.png',(big[:,:,:3]*al+np.array([70,60,66])*(1-al)).astype(np.uint8))
