# 武林幸存者 配乐 v62：25 首曲子的配置和整体结构
# python3 songs.py [id ...]   → ../../music/<id>.mp3 和 loops.json
import sys,subprocess,json,math,numpy as np,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import arr
from arr import *
H=os.path.dirname(os.path.abspath(__file__))
def sp(**k): return k
# 和声进行（简谱根音，一小节一个）。羽调（小调色彩）用于战斗，宫/徵调（明亮）用于地图、商店、凯旋。
YU=dict(a='6 6 1 5 | 6 6 2 3',b='6 1 5 6 | 2 1 3 3',c='6 5 3 5 | 6 1 2 6',d='6 3 5 6 | 1 2 3 3',e='6 1 2 3 | 6 1 5 6',f='6 5 1 2 | 3 5 6 6')
GONG=dict(a='1 5 6 3 | 1 2 5 1',b='1 6 2 5 | 1 6 5 1',c='1 3 6 5 | 1 2 5 5',d='6 2 5 1 | 6 2 5 1')
ZHI=dict(a='5 1 2 5 | 6 1 2 5',b='5 6 1 2 | 5 3 2 5')
SHANG=dict(a='2 1 6 2 | 5 6 1 2',b='2 5 6 2 | 1 6 5 2')
JUE=dict(a='3 6 5 3 | 2 6 1 3')
SONGS=[
 # ---- 安静、退到背景 ----
 sp(id='title',zh='少年江湖',form='calm',bpm=100,tonic=62,mode='gong',pA=GONG['a'],pB=GONG['c'],l1=('flute','dizi'),l2=('shamisen','pipa'),l3=('fiddle','erhu'),arp='koto',drums='light',seed=12,fast=True,brass=True),
 sp(id='map1',zh='天穹之路',form='calm',bpm=92,tonic=62,mode='gong',pA=GONG['a'],pB=GONG['b'],l1=('flute','dizi'),l2=('koto','zheng'),l3=('pan_flute','xiao'),arp='orchestral_harp',drums='light',seed=21),
 sp(id='map2',zh='海选之途',form='calm',bpm=96,tonic=55,mode='zhi',pA=ZHI['a'],pB=ZHI['b'],l1=('flute','dizi'),l2=('shamisen','pipa'),l3=('koto','zheng'),arp='koto',drums='light',seed=31),
 sp(id='map3',zh='正赛前夜',form='calm',bpm=88,tonic=64,mode='yu',pA=YU['f'],pB=YU['c'],l1=('shakuhachi','xiao'),l2=('fiddle','erhu'),l3=('flute','dizi'),arp='orchestral_harp',drums='soft',seed=41),
 sp(id='shop',zh='禾二的铺子',form='short',bpm=108,tonic=65,mode='gong',pA=GONG['c'],pB=GONG['a'],l1=('shamisen','pipa'),l2=('koto','zheng'),l3=('flute','dizi'),arp='koto',drums='light',seed=51,fast=True),
 sp(id='event',zh='奇遇',form='ambient',bpm=76,tonic=64,mode='jue',pA=JUE['a'],pB=JUE['a'],l1=('koto','zheng'),l2=('shakuhachi','xiao'),arp='orchestral_harp',seed=61),
 sp(id='story',zh='旧事',form='ambient',bpm=70,tonic=62,mode='yu',pA=YU['d'],pB=YU['a'],l1=('fiddle','erhu'),l2=('shakuhachi','xiao'),arp='koto',seed=71),
 sp(id='death',zh='春秋蝉',form='ambient',bpm=64,tonic=64,mode='yu',pA=YU['c'],pB=YU['d'],l1=('koto','zheng'),l2=('fiddle','erhu'),arp='orchestral_harp',seed=221),
 sp(id='rest',zh='篝火',form='calm',bpm=80,tonic=67,mode='gong',pA=GONG['d'],pB=GONG['b'],l1=('pan_flute','xiao'),l2=('koto','zheng'),l3=('flute','dizi'),arp='orchestral_harp',drums=None,seed=231),
 sp(id='codex',zh='天魔录',form='ambient',bpm=72,tonic=59,mode='jue',pA=JUE['a'],pB=JUE['a'],l1=('shakuhachi','xiao'),l2=('koto','yaozhi'),arp='koto',seed=241,gong=True),
 # ---- 战斗：激昂 ----
 sp(id='b1a',zh='擂台热血',form='hot',bpm=160,tonic=62,mode='zhi',pA=ZHI['a'],pB=ZHI['b'],l1=('flute','dizi'),l2=('shamisen','pipa'),dr='drive',dr2='four',seed=83),
 sp(id='b1b',zh='刀光',form='battle',bpm=144,tonic=62,mode='shang',pA=SHANG['a'],pB=SHANG['b'],l1=('fiddle','erhu'),l2=('flute','dizi'),dr='gallop',dr2='four',seed=91),
 sp(id='b2a',zh='海选厮杀',form='hot',bpm=166,tonic=62,mode='shang',pA=SHANG['a'],pB=SHANG['b'],l1=('fiddle','erhu'),l2=('flute','dizi'),dr='gallop',dr2='four',seed=103,choir=True),
 sp(id='b2b',zh='星焰',form='battle',bpm=150,tonic=60,mode='yu',pA=YU['b'],pB=YU['f'],l1=('fiddle','erhu'),l2=('flute','dizi'),dr='march',dr2='four',seed=111),
 sp(id='b3a',zh='天穹正赛',form='hot',bpm=172,tonic=61,mode='yu',pA=YU['e'],pB=YU['a'],l1=('flute','dizi'),l2=('fiddle','erhu'),dr='drive',dr2='four',seed=123,choir=True,gong=True),
 sp(id='b3b',zh='剑雨',form='battle',bpm=156,tonic=64,mode='shang',pA=SHANG['b'],pB=SHANG['a'],l1=('shamisen','pipa'),l2=('flute','dizi'),dr='drive',dr2='four',seed=131,choir=True),
 sp(id='elite',zh='强敌',form='boss',bpm=146,tonic=55,mode='yu',pA=YU['f'],pB=YU['e'],l1=('fiddle','erhu'),l2=('flute','dizi'),dr='gallop',dr2='four',seed=141),
 sp(id='rival',zh='宿敌',form='battle',bpm=150,tonic=66,mode='yu',pA=YU['c'],pB=YU['a'],l1=('fiddle','erhu'),l2=('shamisen','pipa'),dr='march',dr2='four',seed=151),
 sp(id='boss1',zh='首领·四阶',form='boss',bpm=150,tonic=57,mode='yu',pA=YU['a'],pB=YU['e'],l1=('flute','dizi'),l2=('fiddle','erhu'),dr='drive',dr2='four',seed=161,choir=True,gong=True),
 sp(id='boss2',zh='首领·五阶',form='boss',bpm=156,tonic=58,mode='yu',pA=YU['b'],pB=YU['d'],l1=('fiddle','erhu'),l2=('flute','dizi'),dr='gallop',dr2='four',seed=171,choir=True,gong=True),
 sp(id='boss3',zh='首领·六阶',form='boss',bpm=160,tonic=60,mode='shang',pA=SHANG['a'],pB=SHANG['b'],l1=('flute','dizi'),l2=('fiddle','erhu'),dr='march',dr2='four',seed=181,choir=True,gong=True),
 sp(id='boss7',zh='七阶',form='boss',bpm=138,tonic=62,mode='yu',pA=YU['d'],pB=YU['f'],l1=('fiddle','erhu'),l2=('shakuhachi','dizi'),dr='half',dr2='gallop',seed=191,choir=True,gong=True),
 sp(id='surge',zh='偷天换日',form='hype',bpm=164,tonic=60,mode='yu',pA=YU['e'],pB=YU['a'],l1=('flute','dizi'),l2=('fiddle','erhu'),dr='four',dr2='four',seed=201,choir=True),
 sp(id='win',zh='凯旋',form='short',bpm=112,tonic=62,mode='gong',pA=GONG['a'],pB=GONG['c'],l1=('flute','dizi'),l2=('koto','zheng'),l3=('fiddle','erhu'),arp='koto',drums='light',seed=211,fast=True,brass=True),
 sp(id='ending',zh='三万年',form='calm',bpm=84,tonic=57,mode='yu',pA=YU['c'],pB=YU['d'],l1=('fiddle','erhu'),l2=('flute','dizi'),l3=('shakuhachi','xiao'),arp='orchestral_harp',drums='soft',seed=251,choir=True,gong=True,brass=True),
]
FORMS={'battle':[('intro',4),('A',8),('B',8),('bridge',4),('climax',8),('A2',8)],
       'boss':  [('intro',4),('A',8),('B',8),('bridge',4),('climax',8),('C',8)],
       'hype':  [('climax',8),('B',8)],
       'hot':   [('intro',2),('A',8),('climax',8),('B',8),('climax',8)],   # v65：一幕一首战斗曲，大部分时间在高潮段
       'calm':  [('intro',2),('A',8),('B',8),('A2',8)],
       'short': [('intro',2),('A',8),('A2',8)],
       'ambient':[('intro',2),('A',8),('B',8)]}
LOUD={'battle':-18.5,'hot':-18.5,'boss':-18,'hype':-17.5,'calm':-21,'short':-20,'ambient':-22.5}

def build(sp):
    key=Key(sp['tonic'],sp['mode']); form=sp['form']; T=FORMS[form]; bars=sum(n for _,n in T)
    S=Song2(sp['bpm'],bars,seed=sp['seed']); S.key=key
    pA,pB=prog(sp['pA']),prog(sp['pB'])
    war=form in('battle','boss','hype','hot'); fast=sp.get('fast',war)
    c=key.pi(74 if war else 72)                              # 旋律中心音区（D5/C5 附近）
    melA=gen_melody(sp['seed'],key,pA,fast,c)
    melB=gen_melody(sp['seed']+7,key,pB,fast,c+2)
    melS=gen_melody(sp['seed']+13,key,pA,False,c-1)
    I1,S1=sp['l1']; I2,S2=sp.get('l2',sp['l1']); I3,S3=sp.get('l3',sp.get('l2',sp['l1']))
    lowp=key.pi(45); midp=key.pi(57)
    OST=[[0,3,5,3,0,3,5,3,0,3,5,3,0,3,5,6],[0,0,3,0,5,0,3,0,0,0,3,0,5,3,2,3],[0,3,0,5,0,3,0,6,0,3,0,5,7,5,3,2],[0,5,3,5,0,5,3,5,1,5,3,5,0,5,3,5]]
    ost=OST[sp['seed']%len(OST)]
    b0=0
    for si,(sec,n) in enumerate(T):
        pg=pB if sec in('B','C') else pA
        if war:
            if sec=='intro':
                if sp.get('gong'): S.add('fx',gong_big(.9),S.at(b0),0,.55,.35)
                else: boom(S,S.at(b0),.7)
                drums(S,b0,n,'taiko',.8,fill=True,hats=False)
                pad(S,b0,n,pg,'tremolo_strings',midp,.5,.35,vel=.6)
                bassline(S,b0,n,pg,'x...............','contrabass',True,.45)
                ostinato(S,b0+n//2,n-n//2,pg,'koto',ost,midp,.42,-.2)
                timp(S,b0+n-1,pg[(n-1)%len(pg)],key.pi(45),roll=True,gain=.5)
                swell(S,S.at(b0+n),S.bar)
            elif sec in('A','A2','B','C'):
                mel=melA if sec in('A','A2') else melB
                inst,sty=(I1,S1) if sec in('A','C') else (I2,S2)
                if sec=='A2': inst,sty=(I2,S2); mel=melA
                lead(S,mel,b0,inst,sty,0,1.0)
                drums(S,b0,n,sp['dr'],1.0)
                ostinato(S,b0,n,pg,'koto',ost,midp,.45,-.25)
                if sec in('B','C'): ostinato(S,b0,n,pg,'shamisen',ost[::-1],midp+5,.28,.3,step=2,vel=.7)
                bassline(S,b0,n,pg,'x.x.x.x.x.x.x.x.' if sp['bpm']<152 else 'x...x.x.x...x.x.','contrabass',True,.55)
                pad(S,b0,n,pg,'string_ensemble_1',midp,.38,.3,vel=.62)
                if sec in('B','C'): brass(S,b0,n,pg,((0,6),(6,2),(8,8)) if form=='boss' else ((0,8),),gain=.36)
                if sec in('B','C') and sp.get('choir'): pad(S,b0,n,pg,'choir_aahs',midp+5,.25,.4,bus='choir',vel=.6,low=False)
                timp(S,b0,pg[0],key.pi(45),gain=.6)
                S.add('fx',crash(.7),S.at(b0),0,.38,.3)
            elif sec=='bridge':
                lead(S,[x for x in melS if x[0]<n],b0,'koto','yaozhi',0,.9,0,.35,'lead')
                pad(S,b0,n,pg,'tremolo_strings',midp,.5,.4,vel=.65)
                drums(S,b0,n,'half',.7,fill=True,hats=False,kick_on=False)
                bassline(S,b0,n,pg,'x.......x.......','contrabass',True,.45)
                timp(S,b0+n-1,pg[(n-1)%len(pg)],key.pi(45),roll=True,gain=.6)
                S.add('fx',riser(S.bar*2,.8),S.at(b0+n-2),0,.45,.15); swell(S,S.at(b0+n),S.bar)
            elif sec=='climax':
                boom(S,S.at(b0))
                gliss(S,S.at(b0),'koto',key.pm(c-3),key.pm(c+4),False,.45,.45)
                cm=melB if (form=='hot' and si==len(T)-1) else melA
                lead(S,cm,b0,I1,S1,1 if key.pm(c)<74 else 0,1.0)
                lead(S,cm,b0,'string_ensemble_1','plain',0,1.0,0,.3,'lead2',vel=.8)
                counter(S,b0,n,pg,'french_horn',key.pi(55),.42)
                drums(S,b0,n,sp.get('dr2','four'),1.08)
                ostinato(S,b0,n,pg,'koto',ost,midp,.45,-.25)
                ostinato(S,b0,n,pg,'shamisen',ost,midp+5,.3,.3,vel=.7)
                bassline(S,b0,n,pg,'x.x.x.x.x.x.x.x.','contrabass',True,.62)
                brass(S,b0,n,pg,((0,6),(6,2),(8,8)),gain=.4)
                pad(S,b0,n,pg,'string_ensemble_1',midp,.42,.3,vel=.7)
                if sp.get('choir'): pad(S,b0,n,pg,'choir_aahs',midp+5,.3,.45,bus='choir',vel=.65,low=False)
                timp(S,b0,pg[0],key.pi(45),gain=.7)
        else:
            if sec=='intro':
                if sp.get('gong'): S.add('fx',gong_big(.7),S.at(b0),0,.35,.4)
                pad(S,b0,n,pg,'string_ensemble_1',midp,.42,.4,vel=.55,att=.3)
                arpeggio(S,b0,n,pg,sp.get('arp','koto'),[0,2,3,5,7,5,3,2],midp+3,.42,.3)
                gliss(S,S.at(b0+n),sp.get('arp','koto') if sp.get('arp')!='koto' else 'orchestral_harp',key.pm(midp+3),key.pm(midp+12),False,.6,.35)
            else:
                mel=melA if sec in('A','A2') else melB
                inst,sty=(I1,S1) if sec=='A' else (I2,S2) if sec=='B' else (I3,S3)
                lead(S,mel,b0,inst,sty,0,.8,0,.3)
                arpeggio(S,b0,n,pg,sp.get('arp','koto'),[0,2,3,5,3,2] if form!='short' else [0,3,5,3],midp+3,.62 if form!='ambient' else .7,.28,step=2 if form!='ambient' else 4)
                pad(S,b0,n,pg,'string_ensemble_1',midp,.36,.4,vel=.55,att=.2,per=1)
                if form!='ambient': bassline(S,b0,n,pg,'x.......x.......' if form=='calm' else 'x...x...x...x...','contrabass' if form=='calm' else 'acoustic_bass',False,.3 if form=='calm' else .6)
                else: bassline(S,b0,n,pg,'x...............','contrabass',False,.35)
                if sp.get('drums'): drums(S,b0,n,sp['drums'],.5 if form=='calm' else .65,fill=False,kick_on=(sp['drums']=='light'))
                if sp.get('brass') and sec!='A': brass(S,b0,n,pg,((0,8),(8,8)),'french_horn',gain=.28)
                if sp.get('choir') and sec=='B': pad(S,b0,n,pg,'choir_aahs',midp+5,.22,.45,bus='choir',vel=.55,low=False)
        b0+=n
    return S,key,melA

def render_one(s,out=os.path.join(H,'..','..','music')):
    os.makedirs(out,exist_ok=True); arr.PITCHED.clear()
    S,key,melA=build(s)
    x=S.render2(delay=S.spb*.75)
    y=master2(x,LOUD[s['form']])
    # 检查：所有音高都在本调五声里
    bad=[pc for g,pc in arr.PITCHED if (pc-g)%12 not in DEG]
    n=int(round(S.L*SR)); a0=int(.3*SR); d=float(np.abs(y[a0:a0+int(2*SR)]-y[n+a0:n+a0+int(2*SR)]).max())   # 游戏里从 0.3 秒处循环
    p=f"{out}/{s['id']}.mp3"
    subprocess.run(['ffmpeg','-y','-v','quiet','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a','96k',p],input=y.tobytes(),check=True)
    tot=math.sqrt(np.mean(x**2))+1e-9
    pt=math.sqrt(sum(v*v for v in S.pst.values()))
    st={k:round(20*math.log10(v/pt+1e-9),1) for k,v in S.pst.items()}
    return dict(id=s['id'],zh=s['zh'],loop=n/SR,dur=round(len(y)/SR,2),peak=round(float(abs(y).max()),3),kb=os.path.getsize(p)//1024,loopdiff=round(d,4),offkey=len(bad),st=st)
if __name__=='__main__':
    want=sys.argv[1:]; res=[]
    for s in SONGS:
        if want and s['id'] not in want: continue
        r=render_one(s); res.append(r); print(r,flush=True)
    if not want: json.dump({r['id']:r['loop'] for r in res},open(os.path.join(H,'..','..','music','loops.json'),'w'))
