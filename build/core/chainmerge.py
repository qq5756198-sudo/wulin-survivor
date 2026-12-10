# 把标准包裹层改写成“静态具名的一串步骤”：
#   python3 core/chainmerge.py 输出文件名 函数名 [函数名 ...]
# 对每个函数：底稿改名 名字Base（留在原处，core_logic.py 从 chain_names.txt 读进 RENAME）；
# 第 k 层变成 function 名字_v版本(原参数){原层代码，把“里层变量”换成上一层的名字}；最外层直接叫 名字。
# 这样运行时不再一层层重新赋值，整条链写在一处、顺序固定。
# 只接受：文件顶层的 {const 变量=名字;名字=function(...){...};}，变量在层里没被重新声明、没出现在字符串里，
# 名字没有被其他地方整个替换、没有辅助函数/动态包裹、底稿只声明一次。不符合的函数原样留下，打印原因。
import sys,os,re,glob
H=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,H)
from unwrap import blocks
out=sys.argv[1];names=sys.argv[2:]
html=open(H+'/../../wulin.html').read()
SRC={f:open(f).read() for f in sorted(glob.glob(H+'/../v*.js'))}

def depth_at(s,pos):
    d=0;q=None;i=0;n=len(s)
    while i<pos:
        c=s[i]
        if q:
            if c=='\\':i+=2;continue
            if c==q:q=None
        elif c=='/' and s[i+1:i+2]=='/':
            j=s.find('\n',i);i=n if j<0 else j;continue
        elif c=='/' and s[i+1:i+2]=='*':
            j=s.find('*/',i+2);i=n if j<0 else j+2;continue
        elif c in '\'"`':q=c
        elif c in '{([':d+=1
        elif c in '})]':d-=1
        i+=1
    return d
def strip_str(s):return re.sub(r"'(?:\\.|[^'\\\n])*'|\"(?:\\.|[^\"\\\n])*\"|`(?:\\.|[^`\\])*`",'""',s)

def one(name):
    items=[]
    for f,s in SRC.items():
        if re.search(r'(?<![\w.$])'+re.escape(name)+r'=\w+\('+re.escape(name)+r'\b',s):return None,'辅助函数包裹：'+os.path.basename(f)
        for m in re.finditer(r"window\[\w+\]=",s):
            if "'"+name+"'" in s[max(0,m.start()-400):m.start()+400]:return None,'动态包裹：'+os.path.basename(f)
        bs=blocks(s,name)
        allas=len(re.findall(r'(?<![\w.$\'"])'+re.escape(name)+r'\s*=\s*function',s))
        if allas!=len(bs):return None,'有整个替换的赋值：'+os.path.basename(f)
        for a,b,blk in bs:
            pre=s[:a].rstrip()
            g=re.search(r'if\s*\(\s*typeof\s+'+re.escape(name)+r"\s*===?\s*'function'\s*\)$",pre)
            at=g.start() if g else a
            if depth_at(s,at)!=0:return None,'包裹层不在文件顶层（运行时才装）：'+os.path.basename(f)
            parts=re.split(r'catch\((\w+)\)\{\s*\}',blk)
            rx=''.join(re.escape(x) if i%2==0 else r'catch\('+re.escape(x)+r'\)\{[^{}]*\}' for i,x in enumerate(parts))
            ms=[m.start() for m in re.finditer(rx,html)]
            if len(ms)!=1:return None,'在 wulin.html 找不到唯一位置（r6 改过？）：'+os.path.basename(f)
            items.append((ms[0],os.path.basename(f),blk))
    if not items:return None,'没有包裹层'
    if html.count('function '+name+'(')!=1:return None,'底稿声明次数不是 1'
    items.sort()
    H1=re.compile(r'^\{\s*const (\w+)\s*=\s*'+re.escape(name)+r'\s*;\s*'+re.escape(name)+r'\s*=\s*function\s*\(([^)]*)\)\s*\{',re.S)
    steps=[];used=set()
    for pos,f,blk in items:
        m=H1.match(blk)
        if not m:return None,'层开头不标准：'+f+' '+blk[:60]
        v,ps=m.group(1),m.group(2)
        body=blk[m.end():].rstrip()
        if not body.endswith('};}'):return None,'层结尾不标准：'+f
        body=body[:-3]
        if v==name:return None,'里层变量和函数同名：'+f
        if re.search(r'(?:const|let|var)\s+(?:[^;=]*[,{\s])?'+re.escape(v)+r'\b|function\s+'+re.escape(v)+r'\b|[(,]\s*'+re.escape(v)+r'\s*(?:[,)]|=(?!=))|(?<![\w$.])'+re.escape(v)+r'\s*=>',body):
            return None,'里层变量在层里被重新声明：'+f
        if re.search(r'(?<![\w$.])'+re.escape(v)+r'(?![\w$])',body)!=None and re.search(r'(?<![\w$.])'+re.escape(v)+r'(?![\w$])',strip_str(body))==None:
            return None,'里层变量只出现在字符串里：'+f
        if len(re.findall(r'(?<![\w$.])'+re.escape(v)+r'(?![\w$])',body))!=len(re.findall(r'(?<![\w$.])'+re.escape(v)+r'(?![\w$])',strip_str(body))):
            return None,'里层变量名出现在字符串里：'+f
        if re.search(r'(?<![\w$.])'+re.escape(v)+r'\s*\.\s*(?!apply|call)\w',strip_str(body)):return None,'用到里层函数的属性：'+f
        tag=re.sub(r'_(\w+)\.js$',lambda x:x.group(1) if x.group(1) not in('content','logic') else '',f).replace('.js','')
        fn=f'{name}_{tag}'
        while fn in used:fn+='b'
        used.add(fn)
        steps.append([fn,v,ps,body,f])
    steps[-1][0]=name
    prev=name+'Base';lines=[f'// ================= {name}：底稿 + {len(steps)} 层（core/chainmerge.py）=================',
        f'// 由外到内：'+' → '.join(s[0] for s in reversed(steps))+f' → {name}Base（底稿，留在原处）']
    outs=[]
    for fn,v,ps,body,f in steps:
        b2=re.sub(r'(?<![\w$.])'+re.escape(v)+r'(?![\w$])',prev,body)
        outs.append(f'// {f}\nfunction {fn}({ps}){{{b2}\n}}')
        prev=fn
    lines+=reversed(outs)
    return '\n'.join(lines),len(steps)

done=[];text=['// ================= 静态具名的包裹链（core/chainmerge.py 生成）=================',
 '// 每个函数原来是“底稿 + 若干层运行时重新赋值的包裹”；现在每层是一个有名字的函数，外层直接按名字调里层。']
for n in names:
    r,info=one(n)
    if r is None:print('跳过',n,'：',info);continue
    text.append(r);done.append(n);print('ok',n,info,'层')
open(out if os.path.isabs(out) else H+'/'+out,'w').write('\n'.join(text)+'\n')
open(H+'/chain_names.txt' if not os.path.isabs(out) else out+'.names','w').write('\n'.join(done)+'\n')
print('合计',len(done),'个函数')
