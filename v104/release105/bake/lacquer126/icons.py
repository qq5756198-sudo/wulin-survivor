# 烘图标：python3 icons.py    → dist/client/art105/ic126/*.webp 和 ../../skin126/icons.json（名字 → 文件）
# python3 icons.py 名字 名字…  只烘这几个，改配方时用
import sys,glob,shutil,hashlib,json
from gild import *
from recipes import ALL
from concurrent.futures import ProcessPoolExecutor
OUT=ART+'ic126/';PX=112;Q=80
slug=lambda k:'v-'+hashlib.md5(k.encode()).hexdigest()[:6] if k.startswith('v-') else k
def one(a): f,r=a;return f,save(make(r,PX),OUT+f+'.webp',Q,88)
if __name__=='__main__':
    only=sys.argv[1:];M={};job={};seen={}
    for k,r in ALL.items():
        h=repr(r)
        if h not in seen: seen[h]=slug(k);job[seen[h]]=(seen[h],r)
        M[k]=seen[h]
    if only:
        with ProcessPoolExecutor() as ex: print(dict(ex.map(one,[job[M[k]] for k in only])));sys.exit()
    shutil.rmtree(OUT,ignore_errors=True)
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
    json.dump(M,open(HERE+'/../../skin126/icons.json','w'),ensure_ascii=False,separators=(',',':'))
    print(len(M),'个名字',len(size),'张图',round(sum(size.values())/1024),'KB')
