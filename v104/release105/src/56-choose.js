// ================= V105：先选中，再按确认 =================
// 所有几选一都一样：点一下是选中，按“确认”才算数。空格不管用，免得打着打着误选
{const base=bindCards;let born=0;
 const open=setUI;setUI=function(){born=performance.now();return open.apply(this,arguments)};
 const page=()=>UI.firstElementChild,picky=()=>!!page()?.querySelector?.('.tk[data-i],.pick88[data-i]');
 // 页面刚弹出来的半秒里，还按着的空格、回车都不算
 addEventListener('keydown',e=>{if(!['Space','Enter','NumpadEnter'].includes(e.code)||!page()?.querySelector)return;const p=picky();if(e.code==='Space'&&p||performance.now()-born<500&&(p||page().querySelector('#ok'))){e.preventDefault();e.stopImmediatePropagation()}},true);
 addEventListener('keyup',e=>{if(e.code==='Space'&&page()?.querySelector&&picky())e.preventDefault()},true);
 bindCards=function(root,h){
  const cards=[...root.querySelectorAll('.tk[data-i],.pick88[data-i]')];if(!cards.length||typeof cards[0].closest!=='function')return base.apply(this,arguments);
  const t0=performance.now(),layer=root.closest('.layer')||root,box=layer.querySelector(':scope>.panel,:scope>.ev88')||root;let sel=null,at=0,done=false;
  let bar=box.querySelector(':scope>.ft105');if(!bar){bar=document.createElement('div');bar.className='row ft105';box.appendChild(bar)}
  const ok=document.createElement('button');ok.type='button';ok.className='btn ok105';ok.disabled=true;ok.textContent='先点一个';bar.appendChild(ok);layer.classList.add('sel105');
  const fire=()=>{if(done||!sel||!sel.isConnected||performance.now()-at<220)return;done=true;const c=sel,i=+c.dataset.i;layer.classList.add('done105');root.classList.add('picking');c.classList.add('picked');tone(520,1040,.12,.06,'triangle');
   setTimeout(()=>{done=false;Got105.mark(c);h(i)},240)};
  const pick=c=>{if(done||performance.now()-t0<260)return;if(c.classList.contains('dis')||c.disabled)return h(+c.dataset.i);if(sel===c)return;sel?.classList.remove('on105');sel=c;at=performance.now();c.classList.add('on105');layer.classList.add('has105');ok.disabled=false;ok.textContent='确认';tone(420,520,.06,.035,'triangle')};
  cards.forEach(c=>{c.setAttribute('aria-pressed','false');c.addEventListener('click',()=>{pick(c);cards.forEach(x=>x.setAttribute('aria-pressed',String(x===sel)))})});
  ok.addEventListener('click',fire);
  // “放弃”“继续”这类普通按钮本来就写明了，点了直接走
  root.querySelectorAll('[data-i]').forEach(b=>{if(!cards.includes(b))b.addEventListener('click',()=>{if(!done)h(+b.dataset.i)})});
  uiKey=e=>{if(e.repeat)return;const n=parseInt(e.key,10);if(n>=1&&n<=cards.length)return pick(cards[n-1]);
   if(e.code==='ArrowRight'||e.code==='ArrowDown'||e.code==='ArrowLeft'||e.code==='ArrowUp'){const d=/Right|Down/.test(e.code)?1:-1;return pick(cards[(cards.indexOf(sel)+d+(sel||d>0?0:1)+cards.length)%cards.length])}
   if((e.code==='Enter'||e.code==='NumpadEnter')&&sel){e.preventDefault();fire()}}}}
