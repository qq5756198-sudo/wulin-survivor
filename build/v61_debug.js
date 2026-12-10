
// ================= v61：报错不再吞掉（记日志 + 角落小红点）、每局数据记录（名册「统计」页） =================
// 构建时把所有空 catch 改成 catch(x){wlErr(x,编号)}：游戏照常继续，但错误会被记下来。
function wlErr(e,site){try{
  const W=wlErr.S||(wlErr.S={m:new Map(),n:0,bug:0,warn:0,saved:0});
  let msg='',kind='';
  if(e&&typeof e==='object'){kind=e.name||'';msg=String(e.message||e);}else msg=String(e);
  // 只把真正的程序错误算作“红点”，浏览器不给权限（声音、存档被禁）这类只记不报
  const bug=/^(TypeError|ReferenceError|RangeError|SyntaxError|EvalError|URIError|Error)$/.test(kind)||site==='win'||site==='promise';
  const isWd=site==='wd';
  const key=(site==null?'':site)+'|'+msg.slice(0,160);
  let r=W.m.get(key);
  if(!r){if(W.m.size>=80)return;let at='';try{at=String((e&&e.stack)||'').split('\n').slice(1,3).map(s=>s.trim().replace(/\(?(https?|file|blob):[^)]*\//g,'').slice(0,90)).join(' ← ');}catch(_){ }
    r={site:site==null?'?':site,kind:isWd?'卡住自动恢复':(kind||'错误'),msg:msg.slice(0,200),at,n:0,t0:Date.now(),bug,wd:isWd,where:''};W.m.set(key,r);
    try{r.where=(typeof state!=='undefined'?state:'')+(typeof run!=='undefined'&&run&&typeof gF==='function'?' · 第'+gF()+'层':'');}catch(_){ }
    if(isWd)W.warn++;else if(bug)W.bug++;}
  r.n++;r.t=Date.now();W.n++;
  if(r.bug||r.wd)wlDot();
  if(!W.tm)W.tm=setTimeout(()=>{W.tm=0;wlErrSave();},1500);
}catch(_){ }}
function wlErrList(){const W=wlErr.S;return W?[...W.m.values()].sort((a,b)=>(b.bug-a.bug)||(b.t-a.t)):[];}
function wlErrSave(){try{const L=wlErrList().filter(r=>r.bug||r.wd).slice(0,30).map(r=>({k:r.kind,m:r.msg,a:r.at,s:r.site,n:r.n,w:r.where,t:r.t}));
  localStorage.setItem('wlxcz_errlog',JSON.stringify({v:1,at:Date.now(),L}));}catch(_){ }}
function wlDot(){try{let d=document.getElementById('wlErrDot');
  if(!d){if(!document.body)return;d=document.createElement('div');d.id='wlErrDot';d.title='有程序错误，点开看';
    d.style.cssText='position:fixed;right:6px;bottom:6px;width:16px;height:16px;border-radius:50%;background:#e33;box-shadow:0 0 0 2px #fff8,0 0 8px #f33;z-index:99999;cursor:pointer;';
    ['pointerdown','mousedown','touchstart','click'].forEach(ev=>d.addEventListener(ev,x=>{x.stopPropagation();if(ev==='click')wlErrPanel();},true));
    document.body.appendChild(d);}
  const W=wlErr.S;d.style.background=W&&W.bug?'#e33':'#f90';}catch(_){ }}
function wlErrPanel(){try{let p=document.getElementById('wlErrPanel');if(p){p.remove();return;}
  p=document.createElement('div');p.id='wlErrPanel';
  p.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,860px);max-height:80vh;overflow:auto;background:#141821f2;color:#eee;border:2px solid #e33;border-radius:10px;padding:16px 18px;z-index:100000;font-size:24px;line-height:1.45;font-family:inherit;';
  const L=wlErrList(),esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  p.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><b style="font-size:24px">程序错误日志（${L.length} 种）</b><span><button id="wlErrCp" class="btn">复制</button> <button id="wlErrClr" class="btn">清空</button> <button id="wlErrX" class="btn">关闭</button></span></div>
   <p style="opacity:.75;margin:6px 0 10px">游戏会照常继续。把这页复制发给我，我就能找到是哪里坏了。橙色是卡住后自动恢复，灰色是浏览器限制（不算问题）。</p>`+
   L.map(r=>`<div style="border-top:1px solid #fff2;padding:6px 0;${r.bug?'':r.wd?'color:#fc8':'opacity:.55'}"><b>${esc2(r.kind)}</b> ×${r.n} <span style="opacity:.7">[${esc2(r.site)}] ${esc2(r.where)}</span><br>${esc2(r.msg)}${r.at?`<br><span style="opacity:.6;font-size:20px">${esc2(r.at)}</span>`:''}</div>`).join('');
  ['pointerdown','mousedown','touchstart','keydown'].forEach(ev=>p.addEventListener(ev,x=>x.stopPropagation()));
  document.body.appendChild(p);
  p.querySelector('#wlErrX').onclick=()=>p.remove();
  p.querySelector('#wlErrClr').onclick=()=>{wlErr.S=null;try{localStorage.removeItem('wlxcz_errlog');}catch(_){ }const d=document.getElementById('wlErrDot');if(d)d.remove();p.remove();};
  p.querySelector('#wlErrCp').onclick=()=>{const t=L.map(r=>`${r.kind} x${r.n} [${r.site}] ${r.where}\n${r.msg}\n${r.at}`).join('\n\n');try{navigator.clipboard.writeText(t);p.querySelector('#wlErrCp').textContent='已复制';}catch(_){ }};
}catch(_){ }}
addEventListener('error',e=>{if(e&&e.error)wlErr(e.error,'win');else if(e&&e.message)wlErr({name:'Error',message:e.message},'win');});
addEventListener('unhandledrejection',e=>{const r=e&&e.reason;if(r&&r.name==='AbortError')return;wlErr(r&&typeof r==='object'?r:{name:'Error',message:String(r)},'promise');});
// 看门狗（卡住时自动接上）每接一次也记一笔
{const _w=console.warn;console.warn=function(a){try{if(typeof a==='string'&&a.startsWith('watchdog'))wlErr({name:'',message:a+(arguments[1]?' '+(arguments[1].message||arguments[1]):'')},'wd');}catch(_){ }return _w.apply(this,arguments);};}
{const _e=console.error;console.error=function(a){try{if(a&&typeof a==='object'&&a.message)wlErr(a,'log');}catch(_){ }return _e.apply(this,arguments);};}
