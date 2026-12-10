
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
{const _nr=newRun;newRun=function(){
  // 上一局没打完就开了新局：按“中途结束”记一笔
  try{const old=JSON.parse(localStorage.getItem(ST61C)||'null');if(old&&!old.done&&(old.f||0)>=1)st61Finish(old,old.act3?'clear':'quit');localStorage.removeItem(ST61C);}catch(_){ }
  const r=_nr.apply(this,arguments);
  try{run.st61={t0:Date.now(),f:0,sk:{},rl:{}};for(const k of Object.keys(run.skills||{}))if(SK[k]&&k!=='wrench')run.st61.sk[k]=SK[k].n;}catch(_){ }
  return r;};}
{const _gs=gainSkill;gainSkill=function(id){const r=_gs.apply(this,arguments);try{const c=st61Cur();if(c&&id&&run.skills[id]&&!c.sk[id]&&SK[id])c.sk[id]=SK[id].n;st61Touch();}catch(_){ }return r;};}
{const _gr=gainRelic;gainRelic=function(){const r=_gr.apply(this,arguments);try{const c=st61Cur();if(c&&r&&RELICS[r])c.rl[r]=RELICS[r].n;st61Touch();}catch(_){ }return r;};}
{const _sb=startBattle;startBattle=function(){const r=_sb.apply(this,arguments);try{st61Touch();}catch(_){ }return r;};}
{const _go=gameOver;gameOver=function(){try{const c=st61Cur();if(c){c.f=Math.max(c.f||0,st61Floor());st61Finish(c,'die');}}catch(_){ }return _go.apply(this,arguments);};}
{const _vi=victory;victory=function(){try{const c=st61Cur();if(c){c.f=Math.max(c.f||0,st61Floor());if((run.act||1)>=3){c.act3=1;st61Finish(c,'clear');}else st61Touch();}}catch(_){ }return _vi.apply(this,arguments);};}
// ---------- 名册「统计」页 ----------
{const _sc=showCodex;showCodex=function(){const st=CDX_TAB==='st';if(st)CDX_TAB='ev';const r=_sc.apply(this,arguments);if(st)CDX_TAB='st';
  try{const bar=UI.querySelector('.cdxt');if(!bar)return r;
    const bt=document.createElement('button');bt.className='btn ct'+(st?'':' ghost');bt.textContent='统计';bar.appendChild(bt);bt.addEventListener('click',()=>{CDX_TAB='st';showCodex();});
    if(st){bar.querySelectorAll('.ct').forEach(x=>{if(x!==bt)x.classList.add('ghost');});
      const h=UI.querySelector('.cdxp h2');if(h)h.textContent='江湖名册 · 统计';
      const S0=st61Load(),avg=S0.runs?(S0.fsum/S0.runs).toFixed(1):'-';
      const tbl=(tab,title)=>{const rows=Object.entries(tab).sort((a,b)=>b[1].n-a[1].n);if(!rows.length)return `<p class="sub">${title}：还没有记录。</p>`;
        return `<div class="st61h">${title}（${rows.length} 种）</div><table class="st61"><tr><th>名字</th><th>拿过</th><th>平均层</th><th>最远</th><th>阵亡</th><th>通关</th></tr>`+
          rows.map(([id,x])=>`<tr><td>${esc(x.nm||id)}</td><td>${x.n}</td><td>${(x.f/x.n).toFixed(1)}</td><td>${x.best}</td><td>${x.die}</td><td>${x.clr}</td></tr>`).join('')+`</table>`;};
      const RES={die:'阵亡',clear:'通关',quit:'中途结束'};
      const div=document.createElement('div');div.className='st61w';
      div.innerHTML=`<p class="sub" style="font-size:24px">一共 ${S0.runs} 局，平均打到第 ${avg} 层，最远第 ${S0.best} 层，通关 ${S0.clr} 次。“拿过”是带着它的局数，“平均层”是那些局平均打到第几层。</p>`+
        tbl(S0.sk,'武功')+tbl(S0.rl,'遗物')+
        (S0.recent.length?`<div class="st61h">最近 ${Math.min(10,S0.recent.length)} 局</div><table class="st61"><tr><th>日期</th><th>层数</th><th>结果</th><th>武功</th></tr>`+
          S0.recent.slice(0,10).map(x=>{const d=new Date(x.d);return `<tr><td>${d.getMonth()+1}/${d.getDate()}</td><td>${x.f}</td><td>${RES[x.res]||x.res}</td><td class="l">${esc(x.sk.join('、'))}</td></tr>`;}).join('')+`</table>`:'');
      const body=bar.nextElementSibling;if(body)body.replaceWith(div);else bar.after(div);}
  }catch(err){wlErr(err,'st61');}return r;};}
{const css=document.createElement('style');css.textContent=`.st61w{max-height:60vh;overflow:auto;padding-right:6px}.st61h{font-size:24px;margin:14px 0 6px;color:#ffd27a}
table.st61{width:100%;border-collapse:collapse;font-size:24px}table.st61 th{color:#9fb3c8;font-weight:normal;text-align:right;padding:4px 8px;border-bottom:1px solid #fff3}
table.st61 td{text-align:right;padding:4px 8px;border-bottom:1px solid #ffffff12}table.st61 th:first-child,table.st61 td:first-child,table.st61 td.l{text-align:left}`;document.head.appendChild(css);}
