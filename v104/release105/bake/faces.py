# 对白半身像：全部从仓库自己的原画取材，换发色、换衣色、补胡子，统一成卡通画法
import cv2,numpy as np,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));here=os.path.dirname(os.path.abspath(__file__))
root=os.path.abspath(here+'/../../dist/client');out=root+'/art105/face/';os.makedirs(out,exist_ok=True)
sheet=cv2.imread(here+'/a74-src.webp',-1);IDS=[125,123,103,94,129,56,113,65,27,24,108,81,86,11,137,119,112,64,101,79]
def src(k):
    if k[0]=='a':i=IDS.index(int(k[1:]));c,r=i%5,i//5;return sheet[r*520:(r+1)*520,c*520:(c+1)*520].copy()
    return cv2.imread(root+'/foes100/'+k+'.png',-1)
def rc(a,ops):
    h=cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2HSV).astype(np.float32);H,S,V=h[:,:,0].copy(),h[:,:,1].copy(),h[:,:,2].copy();o=a[:,:,:3].astype(np.float32)
    for (h0,h1,s0,s1,v0,v1),(H2,sm,sa,vm,va) in ops:
        inh=((H>=h0)&(H<=h1)) if h0<=h1 else ((H>=h0)|(H<=h1));m=(inh&(S>=s0)&(S<=s1)&(V>=v0)&(V<=v1)).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),.8)[...,None]
        n=np.dstack([np.full_like(H,H2),np.clip(S*sm+sa,0,255),np.clip(V*vm+va,0,255)]).astype(np.uint8);o=o*(1-m)+cv2.cvtColor(n,cv2.COLOR_HSV2BGR).astype(np.float32)*m
    a=a.copy();a[:,:,:3]=np.clip(o,0,255).astype(np.uint8);return a
def poly(sh,p,soft=1.):
    m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(p,np.float32)*16).astype(np.int32)],255,cv2.LINE_AA,4);return cv2.GaussianBlur(m,(0,0),soft).astype(np.float32)/255
def cel(c,k=1.):
    r=cv2.pyrMeanShiftFiltering(c[:,:,:3],6,18);r=cv2.bilateralFilter(r,7,24,4);lab=cv2.cvtColor(r,cv2.COLOR_BGR2LAB).astype(np.float32);L=lab[:,:,0]/255;n=8;q=L*n;f=np.floor(q);t=np.clip((q-f-.5)/.34+.5,0,1);lab[:,:,0]=np.clip((.45*L+.55*(f+t*t*(3-2*t))/n-.03)*1.13,0,1)*255
    for i in(1,2):lab[:,:,i]=np.clip(128+(lab[:,:,i]-128)*1.1,0,255)
    c=c.copy();c[:,:,:3]=cv2.cvtColor(lab.astype(np.uint8),cv2.COLOR_LAB2BGR);return c
def outline(c,w=4):
    A=c[:,:,3].astype(np.float32)/255;el=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*w+1,2*w+1));o=cv2.GaussianBlur(cv2.dilate((A>.45).astype(np.float32),el),(0,0),1.);o=np.maximum(np.clip((o-.3)*2.6,0,1),A);ink=np.array([26,14,16],np.float32)
    return np.dstack([(c[:,:,:3]*A[...,None]+ink*(o-A)[...,None])/np.maximum(o,1e-3)[...,None],o*255]).astype(np.uint8)
ANY=(0,180)
def cloth(h0,h1,H2,sm=1,sa=0,vm=1,va=0,s0=50,v0=0,v1=255):return ((h0,h1,s0,255,v0,v1),(H2,sm,sa,vm,va))
def dark(H2,sm,sa,vm,va,v1=85,s1=140):return ((0,180,0,s1,0,v1),(H2,sm,sa,vm,va))
SP={ # 名字: (文件, 源, 中心x%, 中心y%, 边长%, 翻转, 换色, 附加)
 '禾二丫':('erya','a123',55,21,46,0,[cloth(140,178,165,.75,10,.72,0),((0,180,0,60,150,255),(16,1,70,1,0))],None),
 '地球代表团长':('tuan','9',82,20,44,0,[cloth(170,8,22,.55,20,.62,6,v1=255,s0=150)],None),
 '护航舰长':('jian','a129',51,20,46,0,[cloth(110,140,104,.55,0,1.1,6)],None),
 '乔峰':('qiao','5',62,24,44,1,[((100,130,20,255,0,255),(12,.75,40,.62,0)),((85,135,0,40,120,255),(14,1,60,.72,0))],'beard'),
 '杨过':('yang','39',68,27,44,0,[((125,160,40,255,0,255),(108,.42,8,.68,0)),((120,165,12,60,120,255),(110,.5,0,.98,0))],None),
 '令狐冲':('linghu','38',50,18,50,0,[((30,80,40,255,0,255),(106,.9,20,.95,0))],None),
 '小龙女':('longnv','12',58,20,40,1,[((100,140,60,255,45,255),(104,.24,0,1.5,26))],'nowing'),
 '张无忌':('zhang','44',67,20,44,0,[((55,95,40,255,30,255),(176,1.15,40,1.12,6))],None),
 '郭靖':('guo','0',62,18,44,0,[((165,8,120,255,20,255),(108,.85,0,.92,0))],None),
 '段誉':('duan','3',50,20,42,1,[((26,100,26,255,12,255),(106,1.25,26,1.3,14)),((0,180,0,70,0,75),(12,1.2,30,1.25,6))],None),
 '黄药师':('huangys','3',50,20,42,0,[((0,180,0,80,8,95),(110,.4,0,1.25,34))],None),
 '欧阳锋':('ouyang','42',52,28,42,0,[((5,25,90,255,20,120),(60,.55,0,.9,0))],None),
 '风清扬':('feng','41',56,16,44,0,[],None),
 '黄蓉':('rong','a125',60,28,46,1,[((165,6,130,255,20,255),(10,.62,20,.5,4))],None),
 '一灯':('yideng','a103',50,28,42,0,[((35,95,40,255,20,255),(14,1.05,40,1.25,10))],'noarms'),
 '张三丰':('zsf','41',56,16,44,1,[],None),
 '洪七公':('hong','8',62,28,44,1,[((0,180,0,60,150,255),(14,1,46,.72,0))],'nostone'),
 '虚竹':('xuzhu','a103',50,28,40,1,[((35,95,40,255,20,255),(106,.35,0,1.5,20)),((18,32,90,255,60,255),(12,.75,0,.7,0))],'noarms'),
 '任我行':('ren','14',50,17,46,0,[((100,135,40,255,0,255),(172,.8,30,.62,0))],None),
 '梅超风':('mei','43',64,20,44,0,[((125,165,30,255,0,255),(120,.2,0,.42,8)),((165,12,60,255,0,95),(120,.25,0,.62,0)),((165,10,150,255,60,255),(172,.95,0,.62,0))],None),
 '岩甲族':('yan','a113',50,30,58,0,[],None),'菌语族':('jun','a65',50,28,52,0,[],None),'赤鳞族':('chi','a108',68,26,44,0,[],None),'噬星族':('shi','a81',52,22,44,0,[],None),
 '荷官':('he','a11',62,34,72,0,[],None),'曜衡':('yao','a137',50,24,50,0,[],None),'星神族':('xing','a137',50,24,50,0,[((165,10,60,255,0,255),(125,.6,0,.9,0))],None),
}
CUT={
 'longnv':[[(72,-5),(105,-5),(105,68),(84,62),(78,50),(71,48),(70,32),(74,18)],[(-5,-5),(18,-5),(22,30),(24,43),(10,47),(-5,50)]],
 'hong':[[(-5,-5),(30,-5),(28,4),(15,9),(13,17),(19,20),(8,22),(-5,30)],[(33,-5),(105,-5),(105,51),(94,45),(80,40.5),(66,39.5),(62,28),(55,21),(50.5,19),(49.5,11),(44,8),(37,8.5)],[(17,10),(27,10.5),(29.5,14),(21,18),(13,16.5)]],
 'ren':[[(-5,-5),(46,-5),(46,20),(41,31),(30,33),(18,37),(8,47),(-5,54)],[(70,-5),(105,-5),(105,50),(92,43),(82,37),(72,36),(70,28)]],
 'ouyang':[[(-5,-5),(105,-5),(105,66),(72,51),(64.5,46),(62,40),(57,34.5),(51,32),(45,31),(36,33),(31,42),(24,47),(-5,48)]],
 'yang':[[(66,24),(78,24),(78,50),(68,50)]],'jian':[[(-5,-5),(26,-5),(24,42),(10,56),(-5,60)],[(76,-5),(105,-5),(105,52),(86,50)]],
 'huangys':[[(-5,-5),(31,-5),(31,40),(-5,46)],[(77,-5),(105,-5),(105,46),(88,49),(76,41)]]}
CUT['duan']=CUT['huangys'];CUT['yideng']=CUT['xuzhu']=[[(-5,-5),(36,-5),(37,22),(18,38),(26,46),(18,58),(14,74),(-5,78)],[(62,-5),(105,-5),(105,78),(94,68),(90,58),(80,57),(79,40),(66,22)]]
DRAW={'zsf':[[(51.5,33.6),(60,35),(70.4,34.2),(71.6,38),(71,47.4),(60,47.4),(51,45.6),((236,186,146))],[(52,36),(55,36),(54,45),(51.4,45),((206,146,108))],[(64.6,38.6),(67.4,45.2),(63.6,46.4),(64.8,44.6),((204,142,104))],[(55,38.4),(59.5,36.4),(63.6,37.6),(60,38.4),(55.6,40),((246,246,250))],[(65.8,37.8),(69.6,36.6),(71.6,38),(69.4,38.4),(66.2,39.2),((246,246,250))],[(56,41),(59.6,42.2),(63,41.2),(59.8,43.4),((58,36,34))],[(66.6,41),(69,42),(71,41),(69,43),((58,36,34))]],
 'huangys':[[(61.5,49.5),(64,48.3),(66.5,49.4),(66.4,54),(64.6,61),(62.6,55),((52,48,50))],[(60.5,48.2),(63.6,47.2),(63.8,48.6),(60.8,50),((40,36,38))]],
 'yideng':[[(47,43),(51,47.5),(56,48.4),(60,46),(61,51),(58,61),(54,72),(50,66),(46.5,54),((226,232,240))],[(50,49),(54,51),(57,50),(55,60),(53,67),(51,58),((186,192,206))],[(46.6,37.6),(51,35.6),(54,37.6),(50,38.4),((238,240,246))],[(55,38),(58.6,36.6),(61.6,39.4),(58,39.6),((238,240,246))]]}
def extra(fn,a):
    h,w=a.shape[:2]
    for p in CUT.get(fn,[]):a[:,:,3]=(a[:,:,3]*(1-poly(a.shape,[(x*w/100,y*h/100) for x,y in p],.7))).astype(np.uint8)
    if fn!='zsf':pass
    for p in (DRAW.get(fn,[])):
        m=poly(a.shape,[(x*w/100,y*h/100) for x,y in p[:-1]],.5)[...,None];a[:,:,:3]=(a[:,:,:3]*(1-m)+np.array(p[-1][::-1],np.float32)*m).astype(np.uint8)
    if fn=='zsf':
        y=int(.5*h);a[y:]=rc(a[y:],[((8,40,8,110,110,255),(104,.55,12,1,0))])
        p=[(37,30.5),(44,33),(52,34),(52,46),(44,43.4),(37,41)];m=poly(a.shape,[(x*w/100,y*h/100) for x,y in p],.5)[...,None];hs=cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2HSV).astype(np.float32);hs[:,:,1]*=.3;hs[:,:,2]=np.clip(hs[:,:,2]*2.0+62,0,240);a[:,:,:3]=(a[:,:,:3]*(1-m)+cv2.cvtColor(hs.astype(np.uint8),cv2.COLOR_HSV2BGR)*m).astype(np.uint8)
    if fn=='ren':
        y0,y1,x0,x1=int(.22*h),int(.33*h),int(.58*w),int(.74*w);a[y0:y1,x0:x1]=rc(a[y0:y1,x0:x1],[((165,12,120,255,90,255),(9,.42,10,.78,0))])
    return a
# 小尺寸底图放大：顺着轮廓方向收边（相干滤波），眼睛这种小细节还在，锯齿没了
def coher(img,sg=5,ss=7,bl=.55,n=4):
    for _ in range(n):
        g=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY);e=cv2.cornerEigenValsAndVecs(g,ss,3).reshape(g.shape[0],g.shape[1],3,2);x,y=e[:,:,1,0],e[:,:,1,1]
        f=np.float32(g);dxx=cv2.Sobel(f,cv2.CV_32F,2,0,ksize=sg);dxy=cv2.Sobel(f,cv2.CV_32F,1,1,ksize=sg);dyy=cv2.Sobel(f,cv2.CV_32F,0,2,ksize=sg)
        gv=x*x*dxx+2*x*y*dxy+y*y*dyy;m=gv<0;er=cv2.erode(img,None);di=cv2.dilate(img,None);er[m]=di[m];img=np.uint8(img*(1-bl)+er*bl)
    return img
def smooth(b,N):
    c=cv2.resize(b,(N,N),interpolation=cv2.INTER_CUBIC);a=cv2.GaussianBlur(c[:,:,3].astype(np.float32),(0,0),2.2)
    r=coher(cv2.GaussianBlur(c[:,:,:3],(0,0),.8));return np.dstack([cv2.bilateralFilter(r,5,22,2.2),np.clip((a-100)*4,0,255)]).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    pick=sys.argv[1:];r=[];N=430
    for name,(fn,s,cx,cy,sz,flip,ops,ex) in SP.items():
        if pick and fn not in pick:continue
        a=src(s);h,w=a.shape[:2];z=int(max(h,w)*sz/100);x0=int(cx*w/100-z/2);y0=int(cy*h/100-z*.44)
        p=z;b=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_CONSTANT)[y0+p:y0+p+z,x0+p:x0+p+z].copy()
        al=b[:,:,3];m=(al>90).astype(np.uint8)
        if m.min()==0:b[:,:,:3]=cv2.inpaint(b[:,:,:3],cv2.dilate(1-m,np.ones((3,3),np.uint8))*255,3,cv2.INPAINT_TELEA)
        b=extra(fn,rc(b,ops));np.save('/tmp/f_%s.npy'%fn,b)
        c=smooth(b,N) if s[0]=='a' else cv2.resize(b,(N,N),interpolation=cv2.INTER_LANCZOS4);g=cv2.GaussianBlur(c,(0,0),1.3);c[:,:,:3]=np.clip(c[:,:,:3].astype(np.float32)*1.6-g[:,:,:3].astype(np.float32)*.6,0,255);A=np.clip((c[:,:,3].astype(np.float32)/255-.5)*1.8+.5,0,1);c[:,:,3]=A*255
        c=cel(c);c=outline(c,3)
        if flip:c=c[:,::-1].copy()
        x=np.arange(N);side=np.clip(np.minimum(x,N-1-x)/46.,0,1);side=side*side*(3-2*side);y=np.clip((np.arange(N)-N*.30)/(N*.2),0,1)[:,None];bot=np.clip((N-1-np.arange(N))/40.,0,1)[:,None]
        c[:,:,3]=(c[:,:,3]*(1-y*(1-side[None,:]))*bot).astype(np.uint8)
        cv2.imwrite(out+fn+'.webp',c,[cv2.IMWRITE_WEBP_QUALITY,86]);al=c[:,:,3:]/255.;b=(c[:,:,:3]*al+np.array([64,50,56])*(1-al)).astype(np.uint8);b=cv2.resize(b,(290,290),interpolation=cv2.INTER_AREA);cv2.putText(b,fn,(4,16),0,.5,(0,255,255),1);r.append(b)
    while len(r)%7:r.append(np.zeros((290,290,3),np.uint8))
    cv2.imwrite('/tmp/faces2.jpg',np.vstack([np.hstack(r[i:i+7]) for i in range(0,len(r),7)]))
    print(sum(os.path.getsize(out+f) for f in os.listdir(out))//1024,'KB')
