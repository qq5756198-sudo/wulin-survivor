# 把“先调里层、再做自己的事”的纯后置包裹层机械地合并：
#   python3 core/postmerge.py 函数名 输出文件名 [说明]
# 底稿改名为 函数名Base（留在原处，要在 core_logic.py 的 RENAME 里登记），
# 每一层变成一个具名函数 函数名_v版本，按原来由内到外的顺序在新的 函数名() 里依次调用。
# 只接受严格匹配的层：入口第一句就是调里层、参数原样传、里层返回值不用（或只在最后 return r）。
# 有任何一层不符合就报错退出，那个函数改为手工合并。
import sys,os,re,glob
H=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,H)
from unwrap import blocks
name,out=sys.argv[1],sys.argv[2];note=sys.argv[3] if len(sys.argv)>3 else ''
html=open(H+'/../../wulin.html').read()
items=[]
for f in glob.glob(H+'/../v*.js'):
    s=open(f).read()
    for a,b,blk in blocks(s,name):
        parts=re.split(r'catch\((\w+)\)\{\s*\}',blk)
        rx=''.join(re.escape(x) if i%2==0 else r'catch\('+re.escape(x)+r'\)\{[^{}]*\}' for i,x in enumerate(parts))
        ms=[m.start() for m in re.finditer(rx,html)]
        if len(ms)!=1:sys.exit(f'!! {os.path.basename(f)} 在 wulin.html 里找不到唯一位置（可能被 r6 改过），手工合并')
        items.append((ms[0],os.path.basename(f),blk))
items.sort()
for f in glob.glob(H+'/../v*.js'):
    s=open(f).read()
    if re.search(r'(?<![\w.])'+re.escape(name)+r'=\w+\('+re.escape(name)+r'\b',s):sys.exit('!! 有辅助函数包裹层：'+os.path.basename(f))
    for m in re.finditer(r"window\[\w+\]=",s):
        if "'"+name+"'" in s[max(0,m.start()-400):m.start()+400]:sys.exit('!! 有动态包裹层：'+os.path.basename(f))
H1=re.compile(r'^\{\s*const (\w+)\s*=\s*'+re.escape(name)+r'\s*;\s*'+re.escape(name)+r'\s*=\s*function\s*\(([^)]*)\)\s*\{',re.S)
steps=[];params=None;used=set()
for pos,f,blk in items:
    m=H1.match(blk)
    if not m:sys.exit('!! 层开头不是标准包裹：'+f+' '+blk[:80])
    v,ps=m.group(1),m.group(2).strip()
    rest=blk[m.end():]
    if not rest.rstrip().endswith('};}'):sys.exit('!! 层结尾不标准：'+f)
    body=rest.rstrip()[:-3]
    # 入口第一句：调里层
    call=re.match(r'\s*(const r\s*=\s*)?'+re.escape(v)+r'(?:\.apply\(this,arguments\)|\.call\(this(?:,\s*'+re.escape(ps)+r')?\)|\('+re.escape(ps)+r'\))\s*;',body) if True else None
    if not call:sys.exit('!! 第一句不是调里层：'+f+' '+body[:80])
    hasr=bool(call.group(1));body=body[call.end():]
    if re.search(r'(?<![\w.$\'"])'+re.escape(v)+r'\b',body):sys.exit('!! 层里还在别处用里层函数：'+f)
    if hasr:
        body=re.sub(r'return\s+r\s*;','return;',body)
        body=re.sub(r';?\s*return\s+r\s*$','',body.rstrip())
        if re.search(r'(?<![\w.$\'"])r(?![\w$\'"])',re.sub(r"'[^'\n]*'|`[^`]*`|\"[^\"\n]*\"",'',body)):sys.exit('!! 层里用到了里层返回值 r：'+f)
    elif re.search(r'return\s+[^;\s}]',re.sub(r'function[^{]*\{[^{}]*\}|=>\s*\{[^{}]*\}','',body)):
        sys.exit('!! 层里 return 了值：'+f)
    if 'arguments' in body:sys.exit('!! 层里用到 arguments：'+f)
    if params is None:params=ps
    elif ps!=params:
        if ps=='' :pass
        else:sys.exit(f'!! 参数名不一致：{f} ({ps}) vs ({params})')
    tag=re.sub(r'_(\w+)\.js$',lambda x:x.group(1) if x.group(1) not in('content','logic') else '',f).replace('.js','')
    fn=f'{name}_{tag}'
    while fn in used:fn+='b'
    used.add(fn)
    steps.append((fn,ps,body.strip('\n'),f))
P=params or ''
bm=re.search(r'function '+re.escape(name)+r'\(([^)]*)\)',html)
if not bm or bm.group(1).replace(' ','')!=P.replace(' ',''):
    if not(bm and P=='' ):sys.exit(f'!! 底稿参数 ({bm and bm.group(1)}) 和层参数 ({P}) 不一致')
    P=bm.group(1)
src=[f'// ================= {name} =================',
     f'// 原来是底稿 + {len(steps)} 层“先调里层再做自己的事”的包裹层，机械合并（core/postmerge.py）。{note}',
     f'// 底稿改名 {name}Base 留在原处；下面按原来由内到外的顺序依次执行每一层。',
     f'function {name}({P}){{',f'  {name}Base({P});']
for fn,ps,body,f in steps:src.append(f'  {fn}({ps});')
src.append('}')
for fn,ps,body,f in steps:
    src.append(f'// {f}')
    src.append(f'function {fn}({ps}){{{body}}}')
open(out if os.path.isabs(out) else H+'/'+out,'w').write('\n'.join(src)+'\n')
print('ok',len(steps),'层 →',out,[s[0] for s in steps])
