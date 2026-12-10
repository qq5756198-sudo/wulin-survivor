
// ---------- 每局数据：拿了哪些武功、遗物，打到第几层，结果（存在本机 localStorage） ----------
const ST61K='wlxcz_stats',ST61C='wlxcz_stcur';
function st61Load(){try{const o=JSON.parse(localStorage.getItem(ST61K)||'null');if(o&&o.v===1)return o;}catch(_){ }return {v:1,runs:0,fsum:0,best:0,clr:0,sk:{},rl:{},recent:[]};}
function st61Cur(){try{return run&&run.st61||null;}catch(_){return null;}}
function st61Floor(){try{return run&&run.pos?gF():((run&&run.floorsDone)||0);}catch(_){return 0;}}
function st61Touch(){const c=st61Cur();if(!c)return;c.f=Math.max(c.f||0,st61Floor());try{localStorage.setItem(ST61C,JSON.stringify(c));}catch(_){ }}
function st61Finish(c,res){if(!c||c.done)return;c.done=1;
  const S0=st61Load(),f=c.f||0;S0.runs++;S0.fsum+=f;S0.best=Math.max(S0.best,f);if(res==='clear')S0.clr++;
  const bump=(tab,id,nm)=>{const r=tab[id]||(tab[id]={n:0,f:0,best:0,clr:0,die:0,nm:nm});r.nm=nm||r.nm;r.n++;r.f+=f;r.best=Math.max(r.best,f);if(res==='clear')r.clr++;if(res==='die')r.die++;};
  for(const [id,nm] of Object.entries(c.sk||{}))bump(S0.sk,id,nm);
  for(const [id,nm] of Object.entries(c.rl||{}))bump(S0.rl,id,nm);
  S0.recent.unshift({d:c.t0,f,res,sk:Object.values(c.sk||{}).slice(0,10),rn:Object.keys(c.rl||{}).length,min:Math.round((Date.now()-c.t0)/60000)});S0.recent=S0.recent.slice(0,30);
  try{localStorage.setItem(ST61K,JSON.stringify(S0));localStorage.removeItem(ST61C);}catch(_){ }}






// ---------- 名册「统计」页 ----------

{const css=document.createElement('style');css.textContent=`.st61w{max-height:60vh;overflow:auto;padding-right:6px}.st61h{font-size:24px;margin:14px 0 6px;color:#ffd27a}
table.st61{width:100%;border-collapse:collapse;font-size:24px}table.st61 th{color:#9fb3c8;font-weight:normal;text-align:right;padding:4px 8px;border-bottom:1px solid #fff3}
table.st61 td{text-align:right;padding:4px 8px;border-bottom:1px solid #ffffff12}table.st61 th:first-child,table.st61 td:first-child,table.st61 td.l{text-align:left}`;document.head.appendChild(css);}
