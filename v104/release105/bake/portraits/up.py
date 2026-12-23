# 用开源的 Real-ESRGAN 动漫模型（BSD-3）把游戏原画放大 4 倍，不画任何东西
import ncnn,cv2,numpy as np,os,time,sys
M='/home/claude/work/npmview/x/w2x/package/real-esrgan/models/realesrgan-x4plus-anime'
R='/home/claude/qq5756198-sudo/wulin-survivor/v104/';IDS=[125,123,103,94,129,56,113,65,27,24,108,81,86,11,137,119,112,64,101,79]
sh=cv2.imread(R+'release105/bake/a74-src.webp',-1)
def src(k):
    if k[0]=='a':i=IDS.index(int(k[1:]));c,r=i%5,i//5;return sh[r*520:(r+1)*520,c*520:(c+1)*520].copy()
    if k[0]=='b':return cv2.imread(f'/home/claude/work/v5/big-{k[1:]}.png',-1)
    return cv2.imread(R+'dist/client/foes100/'+k+'.png',-1)
net=ncnn.Net();net.opt.num_threads=2;net.opt.use_vulkan_compute=False;net.load_param(M+'.param');net.load_model(M+'.bin')
def run(rgb):
    h,w=rgb.shape[:2];out=np.zeros((h*4,w*4,3),np.float32);T,P=192,10
    for y in range(0,h,T):
        for x in range(0,w,T):
            y0,y1,x0,x1=max(0,y-P),min(h,y+T+P),max(0,x-P),min(w,x+T+P);t=np.ascontiguousarray(rgb[y0:y1,x0:x1])
            m=ncnn.Mat.from_pixels(t,ncnn.Mat.PixelType.PIXEL_BGR2RGB,x1-x0,y1-y0);m.substract_mean_normalize([],[1/255.]*3)
            e=net.create_extractor();e.input('data',m);o=np.array(e.extract('output')[1]).transpose(1,2,0)[...,::-1]
            yb,xb=min(h,y+T),min(w,x+T);out[y*4:yb*4,x*4:xb*4]=o[(y-y0)*4:(yb-y0)*4,(x-x0)*4:(xb-x0)*4]
    return (out*255).clip(0,255).astype(np.uint8)
CROP=dict([a.split('=') for a in sys.argv[1:]]) # key=x,y,size 占宽度的百分比
CUT={'42':[[(-5,-5),(105,-5),(105,66),(72,51),(64.5,46),(62,40),(57,34.5),(51,32),(45,31),(36,33),(31,42),(24,47),(-5,48)]],'14':[[(-5,-5),(46,-5),(46,20),(41,31),(30,33),(18,37),(8,47),(-5,54)],[(70,-5),(105,-5),(105,50),(92,43),(82,37),(72,36),(70,28)]],'a103':[[(-5,-5),(36,-5),(37,22),(18,38),(26,46),(18,58),(14,74),(-5,78)],[(62,-5),(105,-5),(105,78),(94,68),(90,58),(80,57),(79,40),(66,22)]]}
for k,b in CROP.items():
    s=src(k);h,w=s.shape[:2]
    x,y,z=[float(v)/100*max(h,w) for v in b.split(',')];z=int(z);x,y=int(x),int(y);c=np.zeros((z,z,4),np.uint8)
    sx0,sy0,sx1,sy1=max(0,x),max(0,y),min(w,x+z),min(h,y+z);c[sy0-y:sy1-y,sx0-x:sx1-x]=s[sy0:sy1,sx0:sx1]
    for p in CUT.get(k,[]):
        m=np.zeros((z,z),np.uint8);cv2.fillPoly(m,[np.array([(q[0]*z/100,q[1]*z/100) for q in p],np.int32)],255,cv2.LINE_AA);c[...,3]=(c[...,3]*(1-m/255.)).astype(np.uint8)
    if z>300:c=cv2.resize(c,(270,270),interpolation=cv2.INTER_AREA)
    a=c[...,3];m=(a<200).astype(np.uint8);rgb=cv2.inpaint(c[...,:3],cv2.dilate(m,None)*0+m,3,cv2.INPAINT_TELEA) if m.any() else c[...,:3]
    t=time.time();u=run(rgb);A=run(np.dstack([a]*3))[...,1];cv2.imwrite(k+'.png',np.dstack([u,A]));print(k,c.shape[0],'->',u.shape[0],round(time.time()-t,1),flush=True)
