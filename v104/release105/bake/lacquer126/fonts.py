# 裁字体：python3 fonts.py <SourceHanSerifSC-Heavy.otf> <ChillLongCangKaiShu_ExtraBold.otf> <NotoSansSC-Regular.otf> <NotoSansSC-Bold.otf>
# 改过文字以后重跑一遍，新出现的字才不会掉回系统字体。V125 的正文字体就缺了一百多个字，这次一起补齐。
# 只留游戏里出现过的字。四款都是 SIL OFL 1.1，子集按要求改名，版权和授权说明留在字体里，全文在 dist/client/fonts/LICENSE-*.txt
import sys,re,glob,os,html,math
from fontTools.ttLib import TTFont
from fontTools import subset
from lib import HERE,ROOT,CLIENT
R=ROOT+'/release105/';page=open(CLIENT+'index.html',encoding='utf8').read();js=re.search(r'src="\./(wulin-[\da-f]+\.js)"',page).group(1)
src=[CLIENT+js]+glob.glob(R+'*.css')+glob.glob(R+'*.js')+glob.glob(R+'src/*.js')+glob.glob(R+'rules*.cjs')+[R+'portraits.html',CLIENT+'foes.html']
t=''.join(open(f,encoding='utf8').read() for f in src)+page;t=re.sub(r'base64,[A-Za-z0-9+/=]+','',t);t+=re.sub(r'\\u([0-9a-fA-F]{4})',lambda m:chr(int(m.group(1),16)),t)
u={ord(c) for c in t if ord(c)>126 and not 0xD800<=ord(c)<0xE000}|set(range(32,127))|{ord(c) for c in '·…—–“”‘’、。，！？：；（）《》「」『』【】％×＋－→←↑↓▸◂▾▴▼●○◆◇★☆✓✕〇零一二三四五六七八九十百千万'}
def compose(f,ch,parts,donor):
    # 字体里没有的字，用它自己的偏旁拼出来，借一个用不到的字的位置放
    from fontTools.pens.t2CharStringPen import T2CharStringPen
    from fontTools.pens.transformPen import TransformPen
    m=f.getBestCmap();gs=f.getGlyphSet();g=m[ord(donor)];w=f['hmtx'][m[ord(parts[0][0])]][0];pen=T2CharStringPen(w,gs)
    # 缩小以后笔画会变细，往八个方向各挪一点再画一遍，粗细就和旁边的字一样了
    for c,r,*t in parts:
        for k in range(8): gs[m[ord(c)]].draw(TransformPen(pen,t[:4]+[t[4]+r*math.cos(k*math.pi/4),t[5]+r*math.sin(k*math.pi/4)]))
    top=f['CFF '].cff.topDictIndex[0];old=top.CharStrings[g];top.CharStrings[g]=pen.getCharString(private=old.private,globalSubrs=old.globalSubrs)
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[ord(ch)]=g;t.cmap.pop(ord(donor),None)
def sub(s,name):
    out=CLIENT+'fonts/'+name+'.woff2';f=TTFont(s)
    if name=='kai' and 0x65fb not in f.getBestCmap(): compose(f,'旻',[('日',15,.66,0,0,.45,172,464),('文',9,1.0,0,0,.73,0,-42)],'矗')
    o=subset.Options();o.layout_features=['kern','palt','vert'];o.hinting=False;o.notdef_outline=True;o.name_IDs=['*'];o.drop_tables+=['DSIG']
    c=u&set(f.getBestCmap());k=subset.Subsetter(o);k.populate(unicodes=c);k.subset(f)
    for r in f['name'].names:
        if r.nameID in(1,3,4,6,16,18,20,21,25): r.string='WL'+name.capitalize()
    if 'CFF ' in f: cff=f['CFF '].cff;cff.fontNames=['WL'+name.capitalize()];d=cff.topDictIndex[0];[setattr(d,k,'WL'+name.capitalize()) for k in('FullName','FamilyName') if hasattr(d,k)]
    f.flavor='woff2';f.save(out);miss=sorted(x for x in u-c if 0x4e00<=x<0xa000);print(name,os.path.getsize(out)//1024,'KB',len(c),'字；缺的汉字',''.join(map(chr,miss))[:80])
for f,n in zip(sys.argv[1:],('song','kai','body','bold')): sub(f,n)
