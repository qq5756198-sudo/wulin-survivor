# 按构建后的先后顺序列出某个函数的所有包裹层和底稿：python3 core/layers.py 函数名
import sys,os,glob,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from unwrap import blocks,H
name=sys.argv[1];html=open(H+'/../wulin.html').read()
items=[]
for f in glob.glob(H+'/v*.js'):
    s=open(f).read()
    for a,b,blk in blocks(s,name):
        pre=blk.split('catch(')[0][:120]   # 空 catch 构建时会被改写，只拿它前面的字去找位置
        pos=html.find(pre)
        if pos<0 or html.find(pre,pos+1)>=0:print('!! 找不到唯一位置，顺序要手查：',os.path.basename(f),pre[:60])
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
# 用辅助函数包的层（如 dmgEnemy=tWrapDmg(dmgEnemy)）和 window[名字]= 的动态包裹，上面的列表看不到，这里单独提醒
for f in sorted(glob.glob(H+'/v*.js')):
    s=open(f).read()
    for m in re.finditer(r'(?<![\w.])'+re.escape(name)+r'=\w+\('+re.escape(name)+r'\b',s):print('!! 辅助函数包裹：',os.path.basename(f),m.group(0))
    for m in re.finditer(r"window\[\w+\]=",s):
        if "'"+name+"'" in s[max(0,m.start()-400):m.start()+400]:print('!! 动态包裹：',os.path.basename(f))
