import sys,subprocess,json,math,numpy as np,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from arr import *
MIN=dict(a=['vi','IV','V','iii','vi','IV','V','vi'],b=['vi','V','IV','V','vi','V','IV','iii'],c=['IV','V','iii','vi','IV','V','iii','vi'],d=['vi','iii','IV','I','ii','iii','IV','vi'],e=['vi','vi','IV','V','vi','vi','V','vi'])
MAJ=dict(a=['I','V','vi','iii','IV','I','IV','V'],b=['IV','V','iii','vi','ii','V','I','I'],c=['I','vi','IV','V','I','vi','V','I'])
ZHI=['V','IV','I','V','V','vi','IV','V'];SHANG=['ii','IV','V','ii','ii','vi','IV','ii'];JUE=['iii','vi','IV','iii','iii','IV','V','iii']
def sp(**k): return k
SONGS=[
 sp(id='title',zh='江湖夜雨',bpm=88,tonic=57,mode='yu',form='calm',drums='lofi',bass=('half','sub'),lead=('koto','zheng'),lead2=('flute','flute'),lead3=('shakuhachi','flute'),arp='orchestral_harp',fast=False,gong=True,progA=MIN['d'],progB=MIN['c'],seed=11,lvl=dict(dr=.7)),
 sp(id='map1',zh='天穹之路',bpm=100,tonic=62,mode='gong',form='calm',drums='soft',bass=('sync','pluck'),lead=('pan_flute','flute'),lead2=('koto','zheng'),arp='dulcimer',progA=MAJ['a'],progB=MAJ['b'],seed=21),
 sp(id='map2',zh='海选之途',bpm=104,tonic=55,mode='zhi',form='calm',drums='lofi',swing=.25,bass=('sync','pluck'),lead=('flute','flute'),lead2=('koto','zheng'),arp='pizzicato_strings',progA=ZHI,progB=MAJ['b'],seed=31),
 sp(id='map3',zh='正赛前夜',bpm=96,tonic=64,mode='yu',form='calm',drums='soft',bass=('half','sub'),lead=('shakuhachi','flute'),lead2=('fiddle','erhu'),arp='syn',pad='saw',progA=MIN['b'],progB=MIN['c'],seed=41,fast=False),
 sp(id='shop',zh='禾二的铺子',bpm=112,tonic=65,mode='gong',form='short',drums='lofi',swing=.3,bass=('root8','pluck'),lead=('banjo','plain'),lead2=('dulcimer','plain'),lead3=('dulcimer','plain'),arp='pizzicato_strings',progA=MAJ['c'],seed=51),
 sp(id='event',zh='奇遇',bpm=84,tonic=64,mode='jue',form='ambient',drums=None,bass=('long','sub'),lead=('koto','zheng'),lead2=('tinkle_bell','plain'),arp='orchestral_harp',progA=JUE,seed=61,fast=False,perc=False,lvl=dict(arp=1.2)),
 sp(id='story',zh='旧事',bpm=72,tonic=62,mode='yu',form='ambient',drums=None,bass=('long','sub'),lead=('fiddle','erhu'),lead2=('shakuhachi','flute'),arp='koto',pad='string_ensemble_1',progA=MIN['d'],progB=MIN['a'],seed=71,fast=False,perc=False),
 sp(id='b1a',zh='初入擂台',bpm=128,tonic=57,mode='yu',form='battle',drums='house',bass=('pump','sub'),lead=('flute','flute'),lead2=('fiddle','erhu'),lead3=('shakuhachi','flute'),gong=True,dbl=True,progA=MIN['a'],progB=MIN['c'],seed=81),
 sp(id='b1b',zh='刀光',bpm=132,tonic=62,mode='shang',form='battle',drums='break',bass=('sync','sub'),lead=('koto','zheng'),lead2=('pan_flute','flute'),lead3=('flute','flute'),progA=SHANG,progB=MAJ['b'],seed=91),
 sp(id='b2a',zh='海选厮杀',bpm=136,tonic=59,mode='yu',form='battle',drums='march',bass=('root8','sub'),lead=('fiddle','erhu'),lead2=('flute','flute'),lead3=('shamisen','pipa'),gong=True,progA=MIN['b'],progB=MIN['c'],seed=101,dbl=True),
 sp(id='b2b',zh='星焰',bpm=140,tonic=60,mode='zhi',form='battle',drums='trap',bass=('sync','reese'),reese=True,lead=('shamisen','pipa'),lead2=('shakuhachi','flute'),lead3=('fiddle','erhu'),progA=ZHI,progB=MIN['e'],seed=111),
 sp(id='b3a',zh='天穹正赛',bpm=144,tonic=61,mode='yu',form='battle',drums='epic',bass=('drive','reese'),reese=True,lead=('flute','flute'),lead2=('fiddle','erhu'),lead3=('shakuhachi','flute'),gong=True,dbl=True,progA=MIN['e'],progB=MIN['a'],seed=121),
 sp(id='b3b',zh='剑雨',bpm=172,tonic=64,mode='shang',form='battle',drums='dnb',bass=('half','reese'),reese=True,lead=('koto','zheng'),lead2=('flute','flute'),lead3=('fiddle','erhu'),progA=SHANG,progB=MIN['b'],seed=131,fast=False),
 sp(id='elite',zh='强敌',bpm=138,tonic=55,mode='yu',form='battle',drums='halfepic',bass=('gallop','reese'),reese=True,lead=('shakuhachi','flute'),lead2=('fiddle','erhu'),lead3=('shamisen','pipa'),gong=True,progA=MIN['e'],progB=MIN['b'],seed=141,dbl=True),
 sp(id='rival',zh='宿敌',bpm=142,tonic=66,mode='jue',form='battle',drums='break',bass=('gallop','sub'),lead=('fiddle','erhu'),lead2=('shamisen','pipa'),lead3=('flute','flute'),progA=JUE,progB=MIN['c'],seed=151,center=70),
 sp(id='boss1',zh='首领·四阶',bpm=150,tonic=57,mode='yu',form='boss',drums='epic',bass=('drive','sub'),lead=('flute','flute'),lead2=('fiddle','erhu'),gong=True,progA=MIN['a'],progB=MIN['e'],seed=161,dbl=True),
 sp(id='boss2',zh='首领·五阶',bpm=155,tonic=58,mode='yu',form='boss',drums='march',bass=('gallop','reese'),lead=('shamisen','pipa'),lead2=('fiddle','erhu'),choir=True,gong=True,progA=MIN['b'],progB=MIN['c'],seed=171),
 sp(id='boss3',zh='首领·六阶',bpm=160,tonic=60,mode='shang',form='boss',drums='halfepic',bass=('drive','reese'),lead=('shakuhachi','flute'),lead2=('flute','flute'),choir=True,gong=True,progA=SHANG,progB=MIN['e'],seed=181,dbl=True),
 sp(id='boss7',zh='七阶',bpm=140,tonic=62,mode='yu',form='boss',drums='halfepic',bass=('gallop','reese'),lead=('fiddle','erhu'),lead2=('shakuhachi','flute'),choir=True,gong=True,progA=MIN['d'],progB=MIN['e'],seed=191,dbl=True,fast=False),
 sp(id='surge',zh='偷天换日',bpm=170,tonic=60,mode='gong',form='hype',drums='dnb',bass=('drive','reese'),reese=True,lead=('flute','flute'),lead2=('koto','zheng'),progA=MAJ['b'],seed=201,dbl=True),
 sp(id='win',zh='凯旋',bpm=116,tonic=62,mode='gong',form='short',drums='house',bass=('pump','pluck'),lead=('flute','flute'),lead2=('koto','zheng'),lead3=('koto','zheng'),progA=MAJ['a'],seed=211,dbl=True),
 sp(id='death',zh='春秋蝉',bpm=66,tonic=64,mode='yu',form='ambient',drums=None,bass=('long','sub'),lead=('koto','zheng'),lead2=('fiddle','erhu'),arp='orchestral_harp',pad='string_ensemble_1',progA=MIN['d'],progB=MIN['c'],seed=221,fast=False,perc=False),
 sp(id='rest',zh='篝火',bpm=82,tonic=67,mode='gong',form='calm',drums='soft',bass=('half','pluck'),lead=('pan_flute','flute'),lead2=('koto','zheng'),arp='orchestral_harp',progA=MAJ['c'],progB=MAJ['b'],seed=231,fast=False,lvl=dict(dr=.6)),
 sp(id='codex',zh='天魔录',bpm=76,tonic=59,mode='jue',form='ambient',drums=None,bass=('long','sub'),lead=('shakuhachi','flute'),lead2=('tubular_bells','plain'),arp='dulcimer',pad='choir_aahs',progA=JUE,seed=241,fast=False,perc=False,gong=True),
 sp(id='ending',zh='三万年',bpm=92,tonic=57,mode='yu',form='calm',drums='halfepic',bass=('half','sub'),lead=('fiddle','erhu'),lead2=('flute','flute'),lead3=('shakuhachi','flute'),arp='koto',pad='saw',choir=True,gong=True,progA=MIN['c'],progB=MIN['d'],seed=251,fast=False,lvl=dict(dr=.55),dbl=True),
]
LOUD={'battle':-13.5,'boss':-13,'hype':-12.5,'calm':-16,'short':-15,'ambient':-18}
def render_one(s,out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','music')):
    os.makedirs(out,exist_ok=True)
    s=dict(s)
    if 'center' not in s:
        c=s['tonic']+12
        while c>78: c-=12
        while c<66: c+=12
        s['center']=c
    S=build(s); x=S.render(delay=S.spb*.75 if s['form'] not in('ambient',) else S.spb*1.5)
    y=master(x,LOUD[s['form']])
    n=int(round(S.L*SR)); d=float(np.abs(y[:int(2*SR)]-y[n:n+int(2*SR)]).max())
    p=f"{out}/{s['id']}.mp3"
    subprocess.run(['ffmpeg','-y','-v','quiet','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a','80k',p],input=y.tobytes(),check=True)
    tot=math.sqrt(np.mean(x**2))
    st={k:round(20*math.log10(v/tot+1e-9),1) for k,v in S.stats.items()}
    return dict(id=s['id'],zh=s['zh'],loop=int(round(S.L*SR))/SR,dur=round(len(y)/SR,2),peak=round(float(abs(y).max()),3),kb=os.path.getsize(p)//1024,loopdiff=round(d,4),st=st)
if __name__=='__main__':
    want=sys.argv[1:]
    res=[]
    for s in SONGS:
        if want and s['id'] not in want: continue
        r=render_one(s); res.append(r); print(r,flush=True)
    if not want: json.dump({r['id']:r['loop'] for r in res},open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','music','loops.json'),'w'))
