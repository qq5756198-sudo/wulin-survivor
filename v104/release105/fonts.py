# 只保留游戏里真的用到的字。源字体：@fontsource/smiley-sans、@fontsource/noto-sans-sc（都是 OFL）
import sys,re,glob,os,subprocess
from fontTools.ttLib import TTFont
from fontTools import subset,merge
here=os.path.dirname(os.path.abspath(__file__));cl=here+'/../dist/client';lib=sys.argv[1]
t=''.join(open(f,encoding='utf8').read() for f in [cl+'/wulin-3b05019d8a8c.js']+glob.glob(here+'/src/*.js')+glob.glob(here+'/patch/*.cjs')+glob.glob(here+'/ui*.css') if os.path.exists(f))
t+=re.sub(r'base64,[A-Za-z0-9+/=]+','',open(cl+'/index.html',encoding='utf8').read())
import html
chars={c for c in t if ord(c)>126}|set(map(chr,range(32,127)))|set('·…—–“”‘’、。，！？：；（）《》【】％％×＋－→←↑↓▸▾▴●○◆◇★☆✓✕')
print(len(chars))
def sub(parts,out):
    need=set(map(ord,chars));fs=[]
    for i,p in enumerate(parts):
        f=TTFont(p);c=set(f.getBestCmap())&need
        if not c:continue
        need-=c;o=subset.Options();o.flavor=None;o.layout_features=['kern'];o.hinting=False;o.notdef_outline=True;o.name_IDs=['*']
        s=subset.Subsetter(o);s.populate(unicodes=c);s.subset(f);f.flavor=None;q=f'/tmp/sub{i}.ttf';f.save(q);fs.append(q)
    if len(fs)>1:
        m=merge.Merger();f=m.merge(fs)
    else:f=TTFont(fs[0])
    # 子集字体按 OFL 要求改掉保留名，版权和授权说明保留
    nm='WL'+os.path.basename(out)[:-6].capitalize()
    for r in f['name'].names:
        if r.nameID in(1,3,4,6,16):r.string=nm
    f.flavor='woff2';f.save(out);print(out,os.path.getsize(out),'缺',len(need),''.join(map(chr,sorted(need)))[:80])
d=cl+'/fonts';os.makedirs(d,exist_ok=True)
S=lib+'/@fontsource/'
sub(sorted(glob.glob(S+'smiley-sans/files/*400-italic.woff2')),d+'/head.woff2')
for w,n in((400,'body'),(700,'bold')):sub(sorted(glob.glob(S+f'noto-sans-sc/files/noto-sans-sc-chinese-simplified-{w}-normal.woff2'))+sorted(glob.glob(S+f'noto-sans-sc/files/noto-sans-sc-latin-{w}-normal.woff2')),f'{d}/{n}.woff2')
