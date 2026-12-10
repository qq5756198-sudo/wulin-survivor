# 按构建后的先后顺序列出某个函数的所有包裹层和底稿：python3 core/layers.py 函数名
import sys,os,glob,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from unwrap import blocks,H
name=sys.argv[1];html=open(H+'/../wulin.html').read()
items=[]
for f in glob.glob(H+'/v*.js'):
    s=open(f).read()
    for a,b,blk in blocks(s,name):
        key=re.sub(r'catch\((\w+)\)\{\}','',blk)[:300]
        pos=html.find(re.sub(r'catch\((\w+)\)\{\}','',blk)[:120])
        items.append((pos,os.path.basename(f),blk))
m=re.search(r'function '+re.escape(name)+r'\(',html)
if m:
    i=m.start();j=html.index('{',i);d=0;k=j
    while True:
        c=html[k]
        if c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:break
        k+=1
    print('===== 底稿 (html 第',html.count('\n',0,i)+1,'行)');print(html[i:k+1])
for pos,f,blk in sorted(items):
    print('=====',f,'pos',pos);print(blk)
print('包裹层',len(items))
