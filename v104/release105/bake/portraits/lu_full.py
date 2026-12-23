# 陆行舟全身像（开幕短片用）：同一张游戏原画，换同样的颜色
exec(open('/home/claude/qq5756198-sudo/wulin-survivor/v104/release105/bake/portraits/color.py').read().split("A=(0,180)")[0])
S='/home/claude/qq5756198-sudo/wulin-survivor/v104/release105/bake/a74-src.webp'
c=cv2.imread(S,-1)[1560:2080,520:1040].copy();cv2.imwrite('lu0.png',c)
L=open('/home/claude/qq5756198-sudo/wulin-survivor/v104/release105/bake/portraits/color.py').read().split('换蓝\n')[1];L=L[:L.index("go('a112'")];exec(L)
M=lambda P:[(.20+.56*x,-.01+.56*y) for x,y in P]
R=[[(.2,0),(.72,0),(.72,.25),(.62,.236),(.55,.228),(.51,.285),(.2,.36)],[(-.43,.30),(.50,.345),(.58,.322),(.70,.29),(.80,.30),(.80,.50),(.72,.505),(.64,.455),(.57,.505),(.5,.575),(.44,.582),(.42,.64),(.27,.68),(.12,.70),(.10,.86),(-.43,.88)]]
def go(k,out,ops,size=520):
    i=cv2.imread(k+'.png',-1);n=i.shape[0];o=i[...,:3].astype(np.float32)
    for op in ops:
        t=op[0];u=np.clip(o,0,255).astype(np.uint8);H_,S_,V_=cv2.split(hsv(u));Lm=cv2.cvtColor(u,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
        m=cv2.GaussianBlur(rng(H_,S_,V_,*op[1]),(0,0),.7)*poly(n,op[3],3)
        if t=='h':
            h2,sm,sa,vm,va=op[2];q=cv2.cvtColor(np.dstack([np.full_like(H_,h2),np.clip(S_*sm+sa,0,255),np.clip(V_*vm+va,0,255)]).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
        else:q=np.dstack([np.interp(Lm,[x[0] for x in op[2]],[x[1][2-j] for x in op[2]]) for j in range(3)])
        o=o*(1-m[...,None])+q*m[...,None]
    r=np.dstack([o,i[...,3]]).clip(0,255).astype(np.uint8);y,x=np.where(r[...,3]>40);print(x.min(),x.max(),y.min(),y.max());cv2.imwrite(out+'.png',r)
B=(165,17,125,255,40);Q=(104,.92,0,.98,0)
go('lu0','lu-full',[('r',(0,180,0,120,70),HR,M(P1)),('r',(0,180,0,120,70),HR,M(P2))]+[('h',B,Q,M(P)) for P in R]+[('h',B,Q,[(0,.50),(1,.50),(1,1),(0,1)])])
