# 四、五幕人物改成前三幕的卡通画法：大色块、少细纹、统一深色外描边、左上受光
import cv2,numpy as np,glob,os,sys,re
src=os.path.abspath(os.path.dirname(__file__)+'/../../dist/client/foes100/');out=os.path.abspath(src+'/../art105/foes');os.makedirs(out,exist_ok=True)
def cel(a):
    h,w=a.shape[:2];al=a[:,:,3].astype(np.float32)/255;rgb=a[:,:,:3]
    m=(al>.35).astype(np.uint8);k=np.ones((3,3),np.uint8)
    inp=cv2.inpaint(rgb,cv2.dilate(1-m,k)*255,3,cv2.INPAINT_TELEA) if m.min()==0 else rgb
    s=cv2.pyrMeanShiftFiltering(inp,5,26);s=cv2.bilateralFilter(s,7,34,5);s=cv2.medianBlur(s,3)
    lab=cv2.cvtColor(s,cv2.COLOR_BGR2LAB).astype(np.float32);L=lab[:,:,0]/255
    base=cv2.GaussianBlur(L,(0,0),2.2);n=6;q=L*n;f=np.floor(q);t=np.clip((q-f-.5)/.24+.5,0,1);Lq=(f+t*t*(3-2*t))/n
    Lq=.28*L+.72*Lq;Lq=np.clip((Lq-.05)*1.13,0,1);Lq=np.clip(Lq+.32*(L-base),0,1)
    yy,xx=np.mgrid[0:h,0:w];lit=(1-(xx/w*.45+yy/h*.75));Lq=np.clip(Lq*(.84+.3*lit),0,1)
    lab[:,:,0]=Lq*255
    for c in(1,2):
        v=cv2.bilateralFilter(lab[:,:,c].astype(np.float32),7,14,6);lab[:,:,c]=np.clip(128+(v-128)*1.2,0,255)
    c=cv2.cvtColor(lab.astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
    # 左上轮廓光
    sm=cv2.GaussianBlur(al,(0,0),1.1);M=np.float32([[1,0,3.2],[0,1,3.6]]);sh=cv2.warpAffine(sm,M,(w,h));rim=np.clip(sm-sh,0,1)[...,None];c=c+(255-c)*rim*.55*np.array([.72,.86,1.],np.float32)
    # 外描边
    p=6;big=cv2.copyMakeBorder(al,p,p,p,p,cv2.BORDER_CONSTANT);el=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9));o=cv2.GaussianBlur(cv2.dilate((big>.4).astype(np.float32),el),(0,0),1.0)
    C=cv2.copyMakeBorder(c,p,p,p,p,cv2.BORDER_REPLICATE);A=np.clip((big-.12)*1.25,0,1);ink=np.array([26,14,16],np.float32)
    oa=np.clip((o-.3)*2.6,0,1);oa=np.maximum(oa,A);R=(C*A[...,None]+ink*(oa-A)[...,None])/np.maximum(oa,1e-3)[...,None]
    r=np.dstack([np.clip(R,0,255),oa*255]).astype(np.uint8);r[oa<=0]=[26,14,16,0];return cv2.resize(r,(w,h),interpolation=cv2.INTER_AREA),p
if __name__=='__main__':
    fs=sorted(glob.glob(src+'/*.png'));pick=sys.argv[1:];tot=0
    for f in fs:
        b=os.path.basename(f)[:-4]
        if pick and b not in pick:continue
        r,p=cel(cv2.imread(f,-1));cv2.imwrite(out+'/'+b+'.webp',r,[cv2.IMWRITE_WEBP_QUALITY,88]);tot+=os.path.getsize(out+'/'+b+'.webp')
    print(len(fs),tot//1024,'KB')
