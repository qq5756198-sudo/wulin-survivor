# 把构建时被 python 补丁（r6/rep）改过的包裹层，用 wulin.html 里的最终文字写回 v*.js 源文件：
#   python3 core/fold_r6.py 函数名 ...
# 之后构建会在对应的 r6 上断言失败，按报错删掉那几条 r6 即可。
import sys,os,re,glob
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from unwrap import blocks
html=open(H+'/../../wulin.html').read()
def brace_end(s,a):
    d=0;j=a;q=None
    while j<len(s):
        c=s[j]
        if q:
            if c=='\\':j+=2;continue
            if c==q:q=None
        elif c in '\'"`':q=c
        elif c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:return j+1
        j+=1
for name in sys.argv[1:]:
    for f in sorted(glob.glob(H+'/../v*.js')):
        s=open(f).read();ch=False
        for a,b,blk in reversed(blocks(s,name)):
            parts=re.split(r'catch\((\w+)\)\{\s*\}',blk)
            rx=''.join(re.escape(x) if i%2==0 else r'catch\('+re.escape(x)+r'\)\{[^{}]*\}' for i,x in enumerate(parts))
            if len(re.findall(rx,html))==1:continue
            head=blk[:60];hs=[m.start() for m in re.finditer(re.escape(head),html)]
            if len(hs)!=1:print('!! 找不到唯一开头',name,os.path.basename(f),len(hs));continue
            hb=html[hs[0]:brace_end(html,hs[0])]
            hb=re.sub(r'catch\((\w+)\)\{wlErr\(\1,\d+\)\}',r'catch(\1){}',hb)
            s=s[:a]+hb+s[b:];ch=True;print('写回',name,os.path.basename(f),len(blk),'→',len(hb))
        if ch:open(f,'w').write(s)
