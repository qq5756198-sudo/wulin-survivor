import cv2,numpy as np,sys,os
sys.argv=['x'];exec(open('/home/claude/work/por5/up5.py').read());src=open('/home/claude/work/por5/fin.py').read().split("PLAIN=")[0];exec(src)
O='/home/claude/qq5756198-sudo/wulin-survivor/v104/dist/client/art105/npc/';os.makedirs(O,exist_ok=True)
for name,k,ops in [('erya',123,OPS['erya'][1]),('yan',56,OPS['yan'][1]),('xuling',40,OPS['xuling'][1])]:
    s=cv2.imread(D+f'r{k}.png',-1);ys,xs=np.where(s[...,3]>40);c=s[ys.min()-6:ys.max()+4,xs.min()-6:xs.max()+7];h,w=c.shape[:2];q=240/max(h,w);c=cv2.resize(c,(round(w*q),round(h*q)),interpolation=cv2.INTER_AREA);al=c[...,3];m=(al<200).astype(np.uint8)
    u=run(cv2.inpaint(c[...,:3],m,3,cv2.INPAINT_TELEA));A=cv2.resize(al,(u.shape[1],u.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32);A=np.clip((cv2.GaussianBlur(A,(0,0),2.2)-96)*3.2,0,255)
    a=rc(np.dstack([u,A.astype(np.uint8)]),ops);a=cv2.resize(a,(a.shape[1]//2,a.shape[0]//2),interpolation=cv2.INTER_AREA);cv2.imwrite(O+name+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,84]);print(name,a.shape,os.path.getsize(O+name+'.webp'))
