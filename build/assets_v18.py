# v18：战斗小人去掉斗笠换成年轻发型+红发带，剑换成扳手
import json,base64,io,math
import numpy as np
from PIL import Image
D=json.load(open('/home/user/wulin/build/sprites_v17.json'))
OL=(7,4,13)
HAT={(69,36,50),(79,42,58)}
BRIM=(60,30,43)
BLADE={(95,65,129):(158,164,178),(68,43,97):(98,102,118),(67,39,146):(200,206,218),(51,22,133):(112,116,132)}
C={'K':(22,18,30),'H':(58,54,82),'S':(236,196,164),'s':(196,146,124),'E':(255,196,64),'R':(214,36,58),'r':(140,14,44),'w':(244,240,232)}
HEAD=["..K.K.K...",
      ".KKKKKKKK.",
      "KKHHKHHKKK",
      "KKKKKKKKKK",
      "rRRRRRRRw.",
      "KKKSSSSSS.",
      "KKKsSSSES.",
      ".KKsSSSSS.",
      "..KssSSs.."]
EYE=(7,6)
BLOB=["..KKK..",".KKHKK.","KKKKKKK","rRRRRRr",".KKKKK."]
def outline(a):
    al=a[...,3]>0;n=np.zeros_like(al)
    n[1:]|=al[:-1];n[:-1]|=al[1:];n[:,1:]|=al[:,:-1];n[:,:-1]|=al[:,1:]
    e=n&~al;a[e]=(*OL,255);return a
def put(a,x,y,col):
    h,w=a.shape[:2]
    if 0<=x<w and 0<=y<h:a[y,x]=(*col,255)
def stamp(a,tpl,ox,oy):
    for j,row in enumerate(tpl):
        for i,ch in enumerate(row):
            if ch!='.':put(a,ox+i,oy+j,C[ch])
def fix(fr,fi,key):
    a=np.asarray(fr).copy();rgb=a[...,:3];vis=a[...,3]>0
    def isc(c):return vis&(np.abs(rgb.astype(int)-np.array(c)).sum(-1)<=4)
    hat=isc((69,36,50))|isc((79,42,58))
    ys,xs=np.nonzero(hat)
    eye=np.argwhere(isc((255,0,0)))
    redrows=np.nonzero(isc((206,32,56)).any(1))[0]
    top=redrows.min() if len(redrows) else (ys.max() if len(ys) else 0)
    hb=(xs.min(),ys.min(),xs.max(),ys.max()) if len(ys) else None
    # 去掉斗笠和帽檐阴影
    a[hat]=0
    if hb:
        brim=isc(BRIM);brim[top:]=False;brim[:, :max(0,hb[0]-1)]=False;brim[:, hb[2]+2:]=False
        a[brim]=0
        eyem=isc((255,0,0));a[eyem]=0
        q=isc((36,38,56));q[top-1:]=False;q[:hb[1]]=False;a[q]=0
    # 剑刃改钢色
    blade=np.zeros(vis.shape,bool)
    for s,dcol in BLADE.items():
        m=isc(s);blade|=m;a[m,0],a[m,1],a[m,2]=dcol
    # 去旧描边，之后重描
    ol=(np.abs(a[...,:3].astype(int)-np.array(OL)).sum(-1)==0)&(a[...,3]>0);a[ol]=0
    # 扳手头
    by,bx=np.nonzero(blade)
    if len(by)>4:
        body=np.nonzero(a[...,3]>0);cy,cx=np.mean(body[0]),np.mean(body[1])
        d=(bx-cx)**2+(by-cy)**2;t=d.argmax()
        if key=='hero_a2' and fi<4:t=by.argmin()
        tx,ty=bx[t],by[t]
        near=((bx-tx)**2+(by-ty)**2)<64;mx,my=bx[near].mean(),by[near].mean();dx,dy=tx-mx,ty-my;L=math.hypot(dx,dy) or 1;dx/=L;dy/=L
        if key=='hero_a2' and fi<4:
            vy,vx=np.nonzero(a[...,3]>0);t2=(vx+vy).argmin();tx,ty=vx[t2],vy[t2];dx=dy=-0.7071
        hx,hy=tx+dx*1.5,ty+dy*1.5
        for k in range(40):
            ang=k/40*2*math.pi;ca,sa=math.cos(ang),math.sin(ang)
            if ca*dx+sa*dy>0.55:continue   # 开口朝外
            for r in (2.0,2.8):put(a,int(round(hx+ca*r)),int(round(hy+sa*r)),(176,182,196) if r<2.5 else (120,124,140))
    # 新头
    if hb:
        if len(eye):ex,ey=eye[0][1],eye[0][0]
        else:
            ex,ey=OFF.get(key,(None,None))
            if ex is None:ex,ey=int(round((hb[0]+hb[2])/2+3)),hb[3]-1
            else:ex,ey=hb[0]+ex,hb[3]+ey
        if key=='hero_death' and fi>=4:
            stamp(a,BLOB,int((hb[0]+hb[2])/2)-3,hb[3]-2)
        else:
            ox,oy=ex-EYE[0],ey-EYE[1];stamp(a,HEAD,ox,oy)
            # 发带飘带，往身后飘
            ph=(fi%4)
            rib=[(-1,4),(-2,4+(ph>1)),(-3,5),(-4,5+(ph%2)),(-5,6)]
            for i,(rx,ry) in enumerate(rib):put(a,ox+rx,oy+ry,C['R'] if i<3 else C['r'])
            for i,(rx,ry) in enumerate(rib[:3]):put(a,ox+rx,oy+ry+1,C['r'])
    return Image.fromarray(outline(a),'RGBA')
OFF={}
# 先算有眼睛帧里眼睛相对斗笠的位置，给没眼睛的帧用
def frames(key):
    m=D[key];im=Image.open(io.BytesIO(base64.b64decode(m['src'].split(',')[1]))).convert('RGBA')
    return m,[im.crop((i*m['fw'],0,(i+1)*m['fw'],m['fh'])) for i in range(m['n'])]
offs=[]
for key in ['hero_idle','hero_run','hero_a1','hero_hit']:
    m,fr=frames(key)
    for f in fr:
        a=np.asarray(f);v=a[...,3]>0
        hat=v&((np.abs(a[...,:3].astype(int)-np.array((69,36,50))).sum(-1)<=4)|(np.abs(a[...,:3].astype(int)-np.array((79,42,58))).sum(-1)<=4))
        e=np.argwhere(v&(np.abs(a[...,:3].astype(int)-np.array((255,0,0))).sum(-1)<=4))
        ys,xs=np.nonzero(hat)
        if len(e):offs.append((e[0][1]-xs.min(),e[0][0]-ys.max()))
o=tuple(int(round(np.median([q[i] for q in offs]))) for i in (0,1))
for k in ['hero_a1','hero_a2','hero_death']:OFF[k]=o
print('eye offset',o)
for key in ['hero_idle','hero_run','hero_a1','hero_a2','hero_hit','hero_death','hero_jump']:
    m,fr=frames(key);out=[fix(f,i,key) for i,f in enumerate(fr)]
    st=Image.new('RGBA',(m['fw']*m['n'],m['fh']))
    for i,c in enumerate(out):st.paste(c,(i*m['fw'],0))
    bio=io.BytesIO();st.save(bio,'PNG',optimize=True);m['src']='data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
    st.save('/tmp/claude-0/-home-user/04caf06b-a71f-50bc-b294-4fcc64133d68/scratchpad/hero/n_'+key+'.png')
json.dump(D,open('/home/user/wulin/build/sprites_v18.json','w'))
print('ok')
