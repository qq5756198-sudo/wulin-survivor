# 从几个开源图标库里把用到的图形收进 shapes.json。只在换图时才要跑，平时烘图不需要外面的仓库。
#   python3 collect.py <game-icons/icons 检出目录> <@iconify/json 解包后的 json 目录>
import sys,os,re,json,glob
from names import RELIC,VAULT,UI,ALIAS,OLD
here=os.path.dirname(os.path.abspath(__file__));GI,IC=sys.argv[1:3]
G={}
for f in glob.glob(GI+'/**/*.svg',recursive=True):
    if '/badges/' in f: continue
    G[os.path.basename(f)[:-4]]=f
sets={}
def get(ref):
    if ':' not in ref:
        f=G[ref];t=open(f,encoding='utf8').read();t=re.sub(r'<path d="M0 0h512v512H0z"\s*/?>','',t)
        body=re.search(r'<svg[^>]*>(.*)</svg>',t,re.S).group(1);body=re.sub(r'\sfill="[^"]*"','',body).replace('></path>','/>')
        return dict(set='game-icons',by=f.split('/')[-2] if '/' in f else '',vb='0 0 512 512',body=body.strip())
    p,n=ref.split(':');j=sets.get(p) or sets.setdefault(p,json.load(open(f'{IC}/{p}.json')))
    k=n
    while k not in j['icons']: k=j['aliases'][k]['parent']
    i=j['icons'][k];w=i.get('width',j.get('width',16));h=i.get('height',j.get('height',16));l=i.get('left',j.get('left',0));t=i.get('top',j.get('top',0))
    return dict(set=p,by=j['info']['author']['name'],vb=f'{l} {t} {w} {h}',body=i['body'].replace('currentColor','#fff'))
want={**{k:k for k in OLD},**ALIAS,**UI};want.update({'r-'+k:v for k,v in RELIC.items()});want.update({'v-'+k:v for k,v in VAULT.items()})
refs=sorted(set(want.values()));shapes={};miss=[]
for r in refs:
    try: shapes[r]=get(r)
    except KeyError: miss.append(r)
json.dump(shapes,open(here+'/shapes.json','w'),ensure_ascii=False,indent=0,sort_keys=True)
json.dump(want,open(here+'/want.json','w'),ensure_ascii=False,indent=0)
lic={p:(j['info']['name'],j['info']['license']['title'],j['info']['author'].get('url','')) for p,j in sets.items()}
print(len(want),'个名字',len(shapes),'个图形；没找到',miss);print(lic);print('game-icons 作者',sorted({s['by'] for s in shapes.values() if s['set']=='game-icons'}))
