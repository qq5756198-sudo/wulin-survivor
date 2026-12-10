# 整理补丁用的小工具：从各版本文件里删掉某个函数的包裹层 {const _x=名字;名字=function(...){...};}
# 用法：python3 unwrap.py 函数名 [--dry]
import re,sys,os,glob
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def blocks(src,name):
    out=[]
    for m in re.finditer(r'\{(?:\s*(?:let|const) \w+=[^;{}]*;)*\s*const (\w+)='+re.escape(name)+r';'+re.escape(name)+r'=function',src):
        a=m.start();d=0;j=a;q=None
        while j<len(src):
            c=src[j]
            if q:
                if c=='\\':j+=2;continue
                if c==q:q=None
            elif c in '\'"`':q=c
            elif c=='{':d+=1
            elif c=='}':
                d-=1
                if d==0:break
            j+=1
        blk=src[a:j+1]
        # 包裹层里只能有这一个函数，别的东西不能顺手删掉
        inner=blk[len(m.group(0)):]
        out.append((a,j+1,blk))
    return out
if __name__=='__main__':
    name=sys.argv[1];dry='--dry' in sys.argv;tot=0
    for f in sorted(glob.glob(H+'/v*.js')):
        s=open(f).read();bs=blocks(s,name)
        if not bs:continue
        for a,b,blk in reversed(bs):
            tot+=1;print('---',os.path.basename(f),len(blk),'字');print(blk[:200].replace('\n',' '),'…',blk[-80:].replace('\n',' '))
            t=s[:a].rstrip();g=re.search(r'if\s*\(\s*typeof\s+'+re.escape(name)+r"\s*===?\s*'function'\s*\)$",t)
            if g:a=g.start()                      # if(typeof 名字==='function'){包裹层} 整句一起删
            elif t.endswith((')','else','=>',':')):sys.exit('!! 包裹层前面是条件/箭头，删了会改变语义，手工处理：'+os.path.basename(f))
            s=s[:a]+s[b:]
        if not dry:open(f,'w').write(s)
    print('共',tot,'层')
