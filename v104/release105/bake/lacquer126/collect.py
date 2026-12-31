# 换了素材才要跑：按 recipes.py 里用到的，从开源图标库收图形进 shapes.json，3D 小物件收进 f3/，要写的字从思源宋体里取轮廓
#   python3 collect.py <game-icons/icons 检出目录> <@iconify/json 解包后的 json 目录> <@lobehub/fluent-emoji-3d 的 assets 目录> <SourceHanSerifSC-Heavy.otf>
import sys,os,re,json,glob,shutil
from recipes import ALL,refs
here=os.path.dirname(os.path.abspath(__file__));GI,IC,F3,FONT=sys.argv[1:5]
G={}
for f in glob.glob(GI+'/**/*.svg',recursive=True):
    if '/badges/' not in f: G.setdefault(os.path.basename(f)[:-4],[]).append(f)
sets={}
def iconify(p,n):
    j=sets.get(p) or sets.setdefault(p,json.load(open(f'{IC}/{p}.json',encoding='utf8')));k=n
    while k not in j['icons']: k=j['aliases'][k]['parent']
    i=j['icons'][k];w=i.get('width',j.get('width',16));h=i.get('height',j.get('height',16));l=i.get('left',j.get('left',0));t=i.get('top',j.get('top',0))
    return dict(set=p,by=j['info']['author']['name'],vb=f'{l} {t} {w} {h}',body=i['body'].replace('currentColor','#fff'))
def pick(n):
    # 同名的图不止一位作者画过。以图标库收录的那张为准，认出是谁画的，署名才不会写错
    if len(G[n])==1: return G[n][0]
    import subprocess,io,numpy as np
    from PIL import Image
    ink=lambda t:np.asarray(Image.open(io.BytesIO(subprocess.run(['rsvg-convert','-w','96'],input=t.encode(),capture_output=True).stdout)).convert('RGBA').split()[3],float)/255
    q=iconify('game-icons',n);a=ink(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{q["vb"]}" fill="#fff">{q["body"]}</svg>')
    return min(G[n],key=lambda f:float(np.abs(ink(re.sub(r'<path d="M0 0h512v512H0z"\s*/?>','',open(f,encoding='utf8').read()))-a).mean()))
def game(n):
    f=pick(n);t=re.sub(r'<path d="M0 0h512v512H0z"\s*/?>','',open(f,encoding='utf8').read());b=re.search(r'<svg[^>]*>(.*)</svg>',t,re.S).group(1);b=re.sub(r'\sfill="[^"]*"','',b).replace('></path>','/>')
    return dict(set='game-icons',by=f.split('/')[-2],vb='0 0 512 512',body=b.strip())
def glyph(c):
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.boundsPen import BoundsPen
    f=sets.get('font') or sets.setdefault('font',TTFont(FONT));gs=f.getGlyphSet();g=gs[f.getBestCmap()[ord(c)]];p=SVGPathPen(gs,ntos=lambda v:str(round(v)));g.draw(p);b=BoundsPen(gs);g.draw(b);x0,y0,x1,y1=b.bounds
    return dict(set='source-han-serif',by='Adobe',vb=f'{x0-20:.0f} {-y1-20:.0f} {x1-x0+40:.0f} {y1-y0+40:.0f}',body=f'<path transform="scale(1,-1)" d="{p.getCommands()}"/>')
use=sorted(set().union(*(refs(r) for r in ALL.values())));S={};shutil.rmtree(here+'/f3',ignore_errors=True);os.makedirs(here+'/f3');miss=[]
for r in use:
    try:
        if r[:2]=='s:': continue
        if r[:2]=='f:': shutil.copy(f'{F3}/{r[2:]}.webp',here+'/f3/')
        elif r[:2]=='g:': S[r]=game(r[2:])
        elif r[:2]=='w:': S[r]=iconify('withicons-soft3d',r[2:])
        elif r[:2]=='t:': S[r]=glyph(r[2:])
        else: S[r]=iconify(*r.split(':'))
    except (KeyError,FileNotFoundError) as e: miss.append((r,repr(e)[:60]))
json.dump(S,open(here+'/shapes.json','w',encoding='utf8'),ensure_ascii=False,indent=0,sort_keys=True)
c={}
for v in S.values(): c.setdefault(v['set'],set()).add(v['by'])
print(len(ALL),'个名字',len(use),'件素材',len(S),'个矢量',len(os.listdir(here+'/f3')),'个 3D；没找到',miss)
for k,v in sorted(c.items()): print(k,len([1 for q in S.values() if q['set']==k]),'、'.join(sorted(v)))
