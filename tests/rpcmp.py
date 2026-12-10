# 比较两次对比测试的结果：python3 rpcmp.py 旧.json 新.json
import json,sys
a=json.load(open(sys.argv[1]));b=json.load(open(sys.argv[2]))
print('旧',a['hash'],a['n'],'新',b['hash'],b['n'])
if a['hash']==b['hash']: print('完全一致');sys.exit(0)
for i,(x,y) in enumerate(zip(a['fp'],b['fp'])):
    if x!=y: print('第',i,'秒开始不同');print(' 旧',x);print(' 新',y);break
sys.exit(1)
