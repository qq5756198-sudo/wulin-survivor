import ncnn,cv2,numpy as np,sys,time
M='/home/claude/work/npmview/x/w2x/package/real-esrgan/models/realesrgan-x4plus-anime'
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
D='/home/claude/work/por5/'
for a in sys.argv[1:]:
    k,b=a.split('=');s=cv2.imread(D+f'r{k}.png',-1);x,y,z=[int(float(v)*6) for v in b.split(',')]
    s=cv2.copyMakeBorder(s,200,200,200,200,cv2.BORDER_CONSTANT);c=s[y+200:y+200+z,x+200:x+200+z];N=200
    c=cv2.resize(c,(N,N),interpolation=cv2.INTER_AREA);al=c[...,3];m=(al<200).astype(np.uint8)
    rgb=cv2.inpaint(c[...,:3],m,3,cv2.INPAINT_TELEA) if m.any() else c[...,:3]
    t=time.time();u=run(rgb)
    A=cv2.resize(al,(N*4,N*4),interpolation=cv2.INTER_CUBIC).astype(np.float32);A=np.clip((cv2.GaussianBlur(A,(0,0),2.2)-96)*3.2,0,255)
    cv2.imwrite(D+f'u{k}.png',np.dstack([u,A.astype(np.uint8)]));print(k,round(time.time()-t,1),flush=True)
