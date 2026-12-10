import json,statistics as st,sys
for f in sys.argv[1:]:
  D={}
  for l in open(f):
    if not l.startswith('{'):continue
    d=json.loads(l);D.setdefault(d['act'],[]).append(d)
  out=[]
  for a,L in sorted(D.items()):
    dead=sum(x['deaths'] for x in L);t=[x['ttk50'] for x in L if x['ttk50'] and x['kind']!='boss'];b=[x for x in L if x['kind']=='boss'];e=[round(x['eliteT']) for x in L if x.get('eliteT')]
    out.append('A%d 死%d ttk%.2f 精英%s 首领%s'%(a,dead,st.median(t) if t else -1,e,[(x['bossHp'],x['bossT'] and round(x['bossT']),x['won']) for x in b]))
  print(f,' | '.join(out))
