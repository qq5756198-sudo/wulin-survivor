# 半身像收尾：换色（只给需要区分身份的几位）、裁成 600，存成 webp
import cv2,numpy as np,sys,os
D='/home/claude/work/por5/';OUT='/home/claude/qq5756198-sudo/wulin-survivor/v104/dist/client/art105/face/'
def rc(a,ops):
    h=cv2.cvtColor(a[:,:,:3],cv2.COLOR_BGR2HSV).astype(np.float32);H,S,V=h[:,:,0].copy(),h[:,:,1].copy(),h[:,:,2].copy();o=a[:,:,:3].astype(np.float32)
    for (h0,h1,s0,s1,v0,v1),(H2,sm,sa,vm,va) in ops:
        inh=((H>=h0)&(H<=h1)) if h0<=h1 else ((H>=h0)|(H<=h1));m=(inh&(S>=s0)&(S<=s1)&(V>=v0)&(V<=v1)).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),1.1)[...,None]
        n=np.dstack([np.full_like(H,H2) if H2>=0 else H,np.clip(S*sm+sa,0,255),np.clip(V*vm+va,0,255)]).astype(np.uint8);o=o*(1-m)+cv2.cvtColor(n,cv2.COLOR_HSV2BGR).astype(np.float32)*m
    a=a.copy();a[:,:,:3]=np.clip(o,0,255).astype(np.uint8);return a
W=(0,180,0,60,150,255)
OPS={'erya':(123,[((140,178,50,255,0,255),(166,.76,10,.80,4)),(W,(16,1,58,1,0))]),
 'afu':(123,[((140,178,50,255,0,255),(88,.9,0,.92,0))]),
 'yan':(56,[((120,175,30,255,0,255),(13,.62,30,1.12,8))]),
 'wuzetian':(97,[((168,8,90,255,0,255),(138,.72,0,.86,0))]),
 'mantuo':(75,[((150,179,60,255,0,255),(134,.62,0,1.02,6)),((12,34,90,255,90,255),(48,.8,0,1,0))]),
 'xuling':(40,[((0,180,0,255,40,255),(24,.35,26,.86,0))]),
 'he':(11,[]),
 # 第五幕：许照（橙色工装）、老许（蓝色工装、和气的眼睛）
 'xuzhao':(944,[((55,105,18,255,0,255),(9,1.25,95,1.18,14))]),
 'laoxu':(69,[((6,40,135,255,20,255),(104,.5,0,.9,4))]),
 'xing':(137,[((165,10,60,255,0,255),(125,.6,0,.9,0))])}
PLAIN=dict(gesa=127,ake=128,jian=129,yanhuang=130,lingshi=131,lingkong=132,qihao=133,moheng=134,zhuyin=135,qiancang=136,yao=137,liefeng=108,tingchong=109,lanyin=110,yingsun=111,chixiao=112,mujia=113,yisela=114,kalong=115,dayin=116,yexiao=117,duanluo=118,yin=119,lanpo=120,jingsheng=121,tui=122,jun2=124,jiangying=125,
 shi=81,jun=65,chi=82,qingjie=40,zhezhi=41,shuji=46,jixie=60,paimai=64,huowei=66,jizhe=14,guanli=77,maizhu=78,yishi=79,guangyi=80,fenxi=91,luzhan=94,shengyan=97,tianjiao=99,
 wujiu=900,wujiang=908,helong=909,caijue=910,baizhou=916,xinmo=917,guizu=105)
r=[]
for name,(k,ops) in {**{n:(k,[]) for n,k in PLAIN.items()},**OPS}.items():
    f=D+f'u{k}.png'
    if not os.path.exists(f):print('缺',name,k);continue
    a=cv2.imread(f,-1);a=rc(a,ops) if ops else a;a=cv2.resize(a,(600,600),interpolation=cv2.INTER_AREA)
    cv2.imwrite(OUT+name+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,84])
    if ops:
        al=a[...,3:]/255.;r.append(cv2.resize((a[...,:3]*al+np.array([68,53,58])*(1-al)).astype(np.uint8),(300,300),interpolation=cv2.INTER_AREA))
cv2.imwrite('/tmp/ops.jpg',np.hstack(r));print(sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB',len(os.listdir(OUT)))
