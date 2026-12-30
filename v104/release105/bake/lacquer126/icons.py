# 烘图标：python3 icons.py    → dist/client/art105/ic126/*.webp 和 ../../skin126/icons.json（名字 → 文件）
from lib import *
import json,glob,shutil
from concurrent.futures import ProcessPoolExecutor
OUT=ART+'ic126/';S=json.load(open(HERE+'/shapes.json'));W=json.load(open(HERE+'/want.json'))
PALE=['#2a1a10','#7b5a35','#cdaa72','#f3deb0','#fffbea'];RED=['#3a0909','#8d1d17','#d2402c','#f58a63','#ffe0c4'];PUR=['#1c0f35','#54329a','#8c62dc','#c4a6fb','#f7edff'];IV=['#2a1c12','#7d6444','#cdb68e','#f0e2c0','#fffdf2']
# 路线图铜牌上的图形用浅金，血量红、晶石紫，其余都是同一种金
TINT={**{'u-'+k:PALE for k in 'battle event elite boss shop rest dream treasure altar black ambush gamble team fogq'.split()},'u-heart':RED,'u-crystal':PUR,'u-skull':IV}
slug=lambda r:r.replace(':','__')
def one(a):
    f,ref,cols=a;return f,save(cast(S[ref],cols),OUT+f+'.webp',78,84)
if __name__=='__main__':
    shutil.rmtree(OUT,ignore_errors=True);M={};job={}
    for name,ref in W.items():
        f=name if name in TINT else slug(ref);M[name]=f;job[f]=(f,ref,TINT.get(name,GOLD))
    with ProcessPoolExecutor() as ex: size=dict(ex.map(one,job.values()))
    # 武功彩图：从图集里一张张切出来，列表、行囊、结算都用彩图
    keys=[k for k,_ in json.load(open(HERE+'/../../moves110.json'))];sh=Image.open(ART+'moves110.webp').convert('RGBA');c=192
    for i,k in enumerate(keys): size['m-'+k]=save(sh.crop((i%5*c,i//5*c,i%5*c+c,i//5*c+c)).resize((128,128),Image.LANCZOS),OUT+'m-'+k+'.webp',86);M['m-'+k]='m-'+k
    # 药、残页这几样用游戏里画好的彩图
    ob=Image.open(ART+'objs.webp').convert('RGBA')
    for n,i in dict(scroll=3,page=13,chest=11,supply=12).items():
        t=ob.crop((i%7*200,i//7*200,i%7*200+200,i//7*200+200)).resize((128,128),Image.LANCZOS);size['p-'+n]=save(t,OUT+'p-'+n+'.webp',88);M['p-'+n]='p-'+n
    for f in glob.glob(HERE+'/jars/*.webp'):
        n='p-'+os.path.basename(f)[:-5];shutil.copy(f,OUT+n+'.webp');size[n]=os.path.getsize(f);M[n]=n
    os.makedirs(HERE+'/../../skin126',exist_ok=True);json.dump(M,open(HERE+'/../../skin126/icons.json','w'),ensure_ascii=False,separators=(',',':'))
    print(len(M),'个名字',len(size),'张图',round(sum(size.values())/1024),'KB')
