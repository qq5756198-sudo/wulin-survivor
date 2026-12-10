// ================= 标题画面 =================
// 原来是底稿 + 7 层补丁（生平、春秋蝉续关、手机说明、设置、名册、第三幕、美术改版），这里按原来的顺序一次做完。
function showTitle(){
  state='title';battle=null;
  const b=bestGet();
  const el=setUI(`<div class="title layer">
    <div class="act">第 一 幕 · 启 程</div>
    <h1>武林幸存者</h1>
    <div class="stampbox">偷天<br>换日</div>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="go">启 程</button><button class="btn ghost" id="meta">武林传承${metaGet().rep?' · 声望 '+metaGet().rep:''}</button></div>
    <div class="help"><span class="kbd">W</span><span class="kbd">A</span><span class="kbd">S</span><span class="kbd">D</span> 或方向键走位 · <span class="kbd">空格</span> 冲刺闪避 · <span class="kbd">E</span> 偷天换日 · <span class="kbd">Q</span> 夺天（偷来的天赋） · 武功自动出招<br>
    <span class="kbd">Esc</span> / <span class="kbd">Tab</span> 暂停与行囊 · <span class="kbd">M</span> 静音 · 选项可按数字键${b.wins?`<br>已通关第一幕 ${b.wins} 次`:b.floor?`<br>最远打到第 ${b.floor} 层`:''}</div></div>`);
  const go=el.querySelector('#go');go.addEventListener('click',startRun);el.querySelector('#meta').addEventListener('click',showMeta);
  uiKey=e=>{if(e.code==='Enter'||e.code==='Space')startRun();};
  setTimeout(()=>go.focus(),30);
  const row=el.querySelector('.row'),act=el.querySelector('.act');
  const addBtn=(id,text,fn,before)=>{const x=document.createElement('button');x.className='btn ghost';x.id=id;x.textContent=text;x.addEventListener('click',fn);row.insertBefore(x,before||null);return x;};
  addBtn('life','历飞雨生平',()=>showLife(showTitle));
  try{if(loadAct2())addBtn('re2','春秋蝉 · 从第二幕再来',resumeAct2);
    const bs=bestGet();if(bs.wins)act.textContent=bs.act2?'第 二 幕 · 海 选 · 已通关':'第 二 幕 · 海 选';}catch(e){wlErr(e,'title.act2');}
  if(TOUCH.dev){const h=el.querySelector('.help');const extra=h.innerHTML.split('<br>').slice(2).join('<br>');
    h.innerHTML=`左手：按住屏幕左半边拖动走位 · 右手：<span class="kbd">闪</span> 冲刺闪避 <span class="kbd">偷</span> 偷天换日<br>武功自动出招 · 右上 <span class="kbd">Ⅱ</span> 暂停与行囊${extra?'<br>'+extra:''}`;
    if(!document.fullscreenElement&&(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen))addBtn('fs','全屏',goFull);
    go.addEventListener('click',goFull);}
  const set=addBtn('set','设置',()=>showSettings(showTitle));
  addBtn('cdx','江湖名册',showCodex,set);
  try{if(loadAct3())addBtn('re3','春秋蝉 · 从第三幕再来',resumeAct3);
    const bs=bestGet();if(bs.act3)act.textContent='第 三 幕 · 天 穹 正 赛 · 已通关';else if(bs.act2)act.textContent='第 三 幕 · 天 穹 正 赛';}catch(e){wlErr(e,'title.act3');}
  // 美术改版（v50）：标语替换幕名，进度写在下面
  try{const t=el.querySelector('.title');t.classList.add('t2');
    const old=act.textContent.replace(/\s+/g,'');act.textContent=TAGLINE;
    const b2=bestGet();const p=[];if(old&&old!=='第一幕·启程')p.push(old);if(!p.length&&b2.wins)p.push(`已通关第一幕 ${b2.wins} 次`);else if(!p.length&&b2.floor)p.push(`最远打到第 ${b2.floor} 层`);
    if(p.length){const d=document.createElement('div');d.className='prog';d.textContent=p.join(' · ');t.appendChild(d);}
    go.textContent='启程';}catch(e){wlErr(e,'title.v50');}
}
