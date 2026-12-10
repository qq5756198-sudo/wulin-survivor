# 整理“后来整个重写”的函数：最后那次 名字=function 改成正式声明，之前的底稿、包裹层、旧重写都是死代码，删掉
# 用法：python3 replfold.py 名字 最终文件 [--dry]   （最终文件里只能有一处顶层 名字=function，它之后的包裹层保留）
import re,sys,os,glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from unwrap import blocks,H
def end_of(s,a):
    j=s.index('{',a);d=0;q=None
    while True:
        c=s[j]
        if q:
            if c=='\\':j+=2;continue
            if c==q:q=None
        elif c in '\'"`':q=c
        elif c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:break
        j+=1
    j+=1
    if j<len(s) and s[j]==';':j+=1
    if j<len(s) and s[j]=='\n':j+=1
    return j
name,final=sys.argv[1],sys.argv[2];dry='--dry' in sys.argv;probe='--probe' in sys.argv
html=open(H+'/../wulin.html').read()
fs=sorted(glob.glob(H+'/v*.js'))+[H+'/../part_render3.js',H+'/../wulin_v2.html',H+'/../part_head3.html']
fin=open(H+'/'+final).read();fm=list(re.finditer(r'(?m)^'+re.escape(name)+r'=function\(',fin));assert len(fm)==1,len(fm)
from chainmerge_depth import depth_at
assert depth_at(fin,fm[0].start())==0,'最终赋值不在文件顶层'
ftxt=fin[fm[0].start():end_of(fin,fm[0].start())]
edits={}
def hpos(t):
    t=t.rstrip('\n');parts=re.split(r'catch\((\w+)\)\{\s*\}',t)
    rx=''.join(re.escape(x) if i%2==0 else r'catch\('+re.escape(x)+r'\)\{[^{}]*\}' for i,x in enumerate(parts))
    ms=[m.start() for m in re.finditer(rx,html)];assert len(ms)==1,('not unique',len(ms),t[:80]);return ms[0]
fpos=hpos(ftxt)
for f in fs:
    s=open(f).read();cuts=[]
    for a,b,blk in blocks(s,name):
        if hpos(blk)<fpos:cuts.append((a,b,'层'))
    for m in re.finditer(r'(?m)^(?:function '+re.escape(name)+r'\(|'+re.escape(name)+r'=function\()',s):
        b=end_of(s,m.start())
        if f.endswith(final) and m.start()==fm[0].start():continue
        if s[m.start()]!='f':assert hpos(s[m.start():b])<fpos,('旧重写在最终之后?',f)   # 函数声明会提升，总被最终赋值盖掉
        cuts.append((m.start(),b,'声明' if s[m.start()]=='f' else '旧重写'))
    if f.endswith(final):
        s0=s
    if not cuts and not f.endswith(final):continue
    for a,b,k in sorted(cuts,reverse=True):
        t=s[:a].rstrip();g=re.search(r'if\s*\(\s*typeof\s+'+re.escape(name)+r"\s*===?\s*'function'\s*\)$",t)
        if g:a=g.start()
        elif k=='层' and t.endswith((')','else','=>',':')):sys.exit('!! 前面是条件：'+f)
        print('删',k,os.path.basename(f),s[a:b][:90].replace('\n',' '))
        if probe:                                   # 不删，在旧版函数体开头插一句报警，跑测试看旧版有没有被调到
            q=s.index('{',s.index('function',a) if k=='层' else a)+1;s=s[:q]+"console.error('DEADCALL "+name+"');"+s[q:];continue
        seg=s[a:b];s=s[:a]+('\n'*seg.count('\n') if f.endswith('wulin_v2.html') else '')+s[b:]   # wulin_v2.html 按行号切片，行数不能变
    if f.endswith(final) and not probe:
        s=re.sub(r'(?m)^'+re.escape(name)+r'=function\(','function '+name+'(',s,count=1);print('改声明',final)
    if not dry:open(f,'w').write(s)
