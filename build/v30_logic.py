# v30：武功合璧
r6("      if(o.t==='stat'){const s=STATS[o.k];return cardHtml({i,rar:1,seal:sealHtml(s.ic,''),name:s.n,tag:'经脉',desc:s.d});}","      if(o.t==='fuse'||o.t==='dual')return fuseCard(o,i);\n      if(o.t==='stat'){const s=STATS[o.k];return cardHtml({i,rar:1,seal:sealHtml(s.ic,''),name:s.n,tag:'经脉',desc:s.d});}")
r6("run.evo[o.k]=true;stampFx('化境');dm(['化境了！！','这招变了','进化！'],2);}else gainSkill(o.k);done();","run.evo[o.k]=true;stampFx('化境');dm(['化境了！！','这招变了','进化！'],2);}else if(o.t==='fuse'||o.t==='dual')fuseGain(o);else gainSkill(o.k);done();")
r6("if(o.t==='stat')STATS[o.k].a();else gainSkill(o.k);computeStats();b.pendingLv--;","if(o.t==='stat')STATS[o.k].a();else if(o.t==='fuse'||o.t==='dual')fuseGain(o);else gainSkill(o.k);computeStats();b.pendingLv--;",1)
render=render+'\n'+open(W+'build/v30_fuse.js').read()
render=render+'\n'+open(W+'build/v30_rival.js').read()
