// ================= V126：黑漆描金 · 每页的摆法 =================
// 旧页面的结构和按键都不动，只在它摆好之后补上返回箭头、分隔花、印章、放大的人物。
const Dress126=(()=>{
 {const s=document.getElementById('skin126');if(s&&document.head?.appendChild)document.head.appendChild(s)}
 // 样式里要用的小图标：包到了再写进去
 const VAR=['back','crystal','heart','skull','refresh','lock','check','sound','mute','close','go','event','bag','pause'];
 const vars=()=>{const r=document.documentElement?.style;if(r?.setProperty)for(const n of VAR)r.setProperty('--i-'+n,'url('+Skin126.url('u-'+n)+')')};
 if(Art105.host)Art105.pack('icon').then(vars,()=>{});else vars();
 const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
 const first=(e,k)=>{if(!e||e.dataset[k])return false;e.dataset[k]='1';return true};
 const rule=()=>mk('i','rule126');
 // 整页：「返回」收成左上角的箭头，底栏只留真正要按的
 function sheet(root){
  const hd=root.querySelector('.sh105'),ft=root.querySelector('.sf105');
  if(hd&&ft&&!hd.querySelector('.back126')){
   const bs=[...ft.querySelectorAll('button')],b=bs.find(x=>/^(返回|回标题|返回主页|关闭)$/.test(x.textContent.replace(/\s/g,'')));
   if(b){b.setAttribute('aria-label',b.textContent.trim());b.classList.add('back126');hd.prepend(b);if(bs.length===1)ft.classList.add('gone126')}
  }
 }
 // 几选一：书名下加分隔花；带人物的牌把武功图标放进八角格；残卷的得失分两行写
 function title(h){if(!first(h,'k126'))return;if([...h.textContent].length>8)h.classList.add('lg126');h.after(rule())}
 function cards(root){
  const h=root.querySelector('.hd105 h2');if(h)title(h);
  const many=root.classList.contains('many');
  root.classList.toggle('pic126',!!root.querySelector('.hd105 :is(.il105,.portrait)'));
  for(const c of root.querySelectorAll('.cards>.tk')){if(!first(c,'k126'))continue;
   const art=c.querySelector('.art'),he=art?.querySelector('.hero107'),nm=c.querySelector('.name');
   if(art?.dataset.gr)c.dataset.gr126=c.dataset.gr=art.dataset.gr;
   if(nm&&[...nm.textContent].length>5)nm.classList.add('lg126');
   if(he){c.classList.add('he126');const mv=art.querySelector('.move110,.pair110');
    // V127：题签和武功图标挂在牌上，不跟着画像一起淡出。合招两个人各一条
    for(const s of art.querySelectorAll('.slip127'))c.appendChild(s);if(art.classList.contains('duo127'))c.classList.add('two127');
    if(mv){const s=mk('i','so126');s.appendChild(mv);(c.querySelector('.tb')||c).appendChild(s)}
    // 新武功也画出五重的格子，第一格是这次要亮的
    const tb=c.querySelector('.tb'),st=c.querySelector('.step');if(tb&&!tb.querySelector('.pp105')&&st&&/新武功/.test(st.textContent))tb.insertBefore(mk('div','pp105','<i class="nx"></i><i></i><i></i><i></i><i></i>'),tb.querySelector('.desc'))}
   if(!he&&art&&!art.dataset.gr){const t=c.querySelector('.desc')?.textContent||'',q=/(?:觉醒|开局|想起)\s*([^\s\d（，；。]+)/.exec(t)?.[1]||(/只有扳手/.test(t)?'扳手':/^(\S+?) \+1 重/.exec(t)?.[1]),k=q&&Object.keys(SK).find(k=>SK[k].n===q),ic=art.querySelector('.i126');if(k&&ic&&Skin126.has('m-'+k)){ic.style.backgroundImage='url('+Skin126.url('m-'+k)+')';art.classList.add('mv126');
     // 残卷：十卷各是谁的，画像和题签都摆出来
     const h=many&&Who127.of(k)[0];if(h){const mv=mk('i','mv127');mv.appendChild(ic);art.innerHTML=Who127.pic(h);art.className='art';c.classList.add('hm127');c.insertAdjacentHTML('beforeend',Who127.slip(h));c.appendChild(mv)}}}
   if(many){const d=c.querySelector('.desc'),t=d?.textContent.trim()||'';if(d&&t){const ls=t.replace(/^开局\s*(?!没)/,'').split(/[；。]/).map(x=>x.trim()).filter(Boolean);
    d.innerHTML=ls.map(x=>'<span class="ln126 '+(/多拿|\+\d+ 晶石/.test(x)?'good':/没有|失去|-\d|冷却 \+/.test(x)?'cost':'')+'">'+esc(x)+'</span>').join('')}}
  }
  // 旧样式把“荐”牌上的词一律改成深褐色（那时是浅色纸牌），这里还给它们各自的颜色
  for(const b of root.querySelectorAll('.tk .hk'))if(b.style.color)b.style.setProperty('color',b.style.color,'important')}
 // 一行一条的奇遇：画和字收成一栏，选项另一栏
 function story(root){const s=root.querySelector(':scope>.ev88');if(!s||!first(s,'k126'))return;const h=s.querySelector(':scope>h2');if(h)title(h);
  if(!s.querySelector('.rows88'))return;const l=mk('div','l126');s.insertBefore(l,s.querySelector(':scope>.top88')?.nextSibling||s.firstChild);
  for(const e of [...s.children])if(e!==l&&e.matches('canvas,h2,p,small,.rule126'))l.appendChild(e)}
 // 按钮上的“15 晶石”换成晶石图标，读屏照旧念原文
 function money(root){for(const b of root.querySelectorAll('.btn')){if(b.dataset.m126||b.querySelector('*'))continue;const t=b.textContent,q=/^(.*?)(\d+) ?晶石?(.*)$/.exec(t);b.dataset.m126='1';
   if(q){b.setAttribute('aria-label',t.trim());b.innerHTML='<span>'+esc(q[1].replace(/[　\s]+$/,'').replace(/（$/,''))+'</span><i class="cr126"></i><span>'+q[2]+esc(q[3].replace(/^）/,''))+'</span>'}
   else if(/^换一批/.test(t.trim())){b.setAttribute('aria-label',t.trim());b.innerHTML=Skin126.svg('u-refresh')+'<span>'+esc(t.trim())+'</span>'}}}
 // 商队：书名分两行，货牌写明是什么货，价钱直接刻在红签上
 const GTX={C:'C',B:'B',A:'A',S:'S',SS:'SS',SSS:'SSS',X:'X'};
 function goods(root){
  const shop=root.classList.contains('shop105');
  if(shop){const h=root.querySelector('.shopgrid h2');if(h&&first(h,'k126')){const t=h.textContent.trim(),q=/^(.+)的(.+)$/.exec(t);if(q){h.setAttribute('aria-label',t);h.innerHTML='<span>'+esc(q[1])+'</span><span>的'+esc(q[2])+'</span>'}}
   const say=root.querySelector('.hesay');if(say&&first(say,'k126')){const q=/^禾二丫[:：]\s*(.+)$/.exec(say.textContent.trim());if(q)say.textContent='“'+q[1].replace(/^[“"]|[”"]$/g,'')+'”'}}
  for(const it of root.querySelectorAll('.shopitem')){if(!first(it,'k126'))continue;const n=it.querySelector('.nm'),b=it.querySelector('button[data-buy]'),pr=it.querySelector('.price'),g=it.querySelector('.seal')?.dataset.gr;if(!n)continue;
   const tail=n.querySelector('span');if(tail&&/遗物/.test(tail.textContent))tail.remove();let t=n.textContent.trim(),ty='';
   const bk=/^(?:来路不明的)?秘籍 · (.+)$/.exec(t),d=it.querySelector('.ds')?.textContent||'';
   if(g)ty=GTX[g]+' 级遗物';else if(bk){t=bk[1];ty='秘籍'+Who127.tag(Who127.byName(t))}else if(/武功 ?\+1 重|随机一门/.test(d))ty='练功';else if(/生命|回复/.test(d))ty='药';else if(/伤害/.test(d))ty='药';
   // 秘籍一律用那门武功自己的画
   if(bk){const k=Who127.byName(t),c=it.querySelector('.seal');if(k&&c&&Skin126.has('m-'+k)){icApply(c,'m-'+k);c.classList.add('pic126')}}
   n.innerHTML='<span class="t126">'+esc(t)+'</span>'+(ty?'<span class="ty126'+(g?' g':'')+'"'+(g?' data-gr="'+g+'"':'')+'>'+ty+'</span>':'');
   if(b&&pr){const p=pr.textContent.trim(),q=/^(\d+)/.exec(p);b.dataset.m126='1';b.setAttribute('aria-label',q?'买'+t+'，'+q[1]+' 晶石':t+'，'+p);b.innerHTML=q?'<i class="cr126"></i><span>'+q[1]+'</span>':'<span>'+esc(p)+'</span>'}}
  // 黑市：身上有多少，换成两个小牌子
  const w=!shop&&root.querySelector('.sb105>div[style*="font-size:22px"]');if(w&&first(w,'k126')){const q=/晶石\s*(\d+)[\s　]*生命\s*(\d+)\s*\/\s*(\d+)/.exec(w.textContent);if(q){w.removeAttribute('style');w.className='money126';w.innerHTML='<span class="hp">'+q[2]+' / '+q[3]+'</span><span>'+q[1]+'</span>'}}
 }
 // 地图：站名和种类一行，怪和异种一行，血和晶石用图标
 function map(root){
  const c=root.querySelector('.node.cur .i126');if(c&&first(c,'k126'))c.style.backgroundImage='url('+Skin126.url('m-wrench')+')';
  // 打开时让脚下这一站露在面板上沿，往上能看见两层
  const pane=root.querySelector('.mapscroll'),cur=root.querySelector('.node.cur'),late=root.querySelector('.map.late100');
  if(pane&&cur&&!late&&first(pane,'k126')){const go=()=>{if(!cur.isConnected)return;const a=pane.getBoundingClientRect(),b=cur.getBoundingClientRect();pane.scrollTop+=b.top+b.height/2-(a.bottom-46)};requestAnimationFrame(go);setTimeout(go,90)}
  const p=root.querySelector('.pk105');if(!p||p.querySelector('.hd126'))return;const kd=p.querySelector('.kd'),h=p.querySelector('h3'),fo=p.querySelector('.fo105'),mo=p.querySelector('.mo105');if(!h)return;
  const a=mk('div','hd126');p.prepend(a);a.append(h);if(kd)a.append(kd);
  if(fo||mo){const m=mk('div','mo126');(fo||mo).before(m);if(fo)m.append(fo);if(mo)m.append(mo)}
  for(const s of p.querySelectorAll('.st105>span')){const t=s.textContent.replace(/\s+/g,' ').trim(),q=/^(生命|晶石) ?(\d+)(?: ?\/ ?(\d+))?/.exec(t);if(q){s.setAttribute('aria-label',t);s.innerHTML='<b>'+q[2]+(q[3]?'/'+q[3]:'')+'</b>'}}
 }
 // 归舱、货舱
 function dock(root){const h=root.querySelector('.dock116 header h2');if(h&&first(h,'k126'))h.after(rule())}
 function camp(root){for(const b of root.querySelectorAll('.camp-b')){if(!first(b,'k126'))continue;const t=[...b.childNodes].filter(n=>n.nodeType===3);const s=mk('span','lb126');s.textContent=t.map(n=>n.data).join('').trim();t.forEach(n=>n.remove());b.appendChild(s)}}
 // 战报：每门武功前面放它自己的图标，字还留给读屏
 const RPX={敌:'u-team',兵:'puppet',毒:'poison-bottle',杂:'u-relic'};
 function report(root){for(const c of root.querySelectorAll('.rep-ic')){if(!first(c,'k126'))continue;const n=c.nextElementSibling?.textContent.trim(),k=Who127.byName(n),i=k&&Skin126.has('m-'+k)?'m-'+k:RPX[c.textContent.trim()]||'crossed-swords';if(!Skin126.has(i))continue;c.style.setProperty('--ic','url('+Skin126.url(i)+')');c.classList.add('pi126')}}
 function dress(){
  const root=UI?.firstElementChild;if(!root||!root.classList||!root.querySelector)return;
  if(root.classList.contains('sheet'))sheet(root);
  if(root.querySelector('.cards>.tk'))cards(root);
  if(root.classList.contains('ev105'))story(root);
  if(root.querySelector('.shopitem'))goods(root);
  if(root.classList.contains('mp105'))map(root);
  if(root.classList.contains('port116'))dock(root);
  if(root.classList.contains('camp105'))camp(root);
  {const h=root.querySelector('.prep100 .brief100 h2');if(h&&first(h,'k126'))h.after(rule())}
  report(root);
  money(root);
  root.querySelectorAll('input[type=range]').forEach(slide)
 }
 // 只管打扮，不碰规则。自动测试里没有真的网页，就什么都不做
 const page=typeof Element!=='undefined'&&typeof Element.prototype?.after==='function',safe=()=>{if(page)try{dress()}catch(e){wlErr(e,'dress126')}};
 // 名册的遗物页：图标按遗物编号给，不再几十件共用一张
 {const f=showCodex;showCodex=function(){const r=f.apply(this,arguments);try{if(CDX_TAB==='relic'){const ks=[...Object.keys(RELICS),...Object.keys(Quest88.drops)];UI.querySelectorAll('.cdxg .cg').forEach((e,i)=>{const c=e.querySelector('.cgi');if(c&&!e.classList.contains('lock')&&RELICS[ks[i]])icApply(c,Skin126.relicIcon(ks[i]))})}}catch(e){wlErr(e,'codex126')}return r}}
 // 选中的牌会展开；展开后底边压在按钮下面的话，自己往上滑一点，露全
 const show=()=>{const c=UI.querySelector?.('.sel105 .on105'),box=c?.closest('.cards,.rows88');if(!box||box.scrollHeight<=box.clientHeight+2)return;
  const r=c.getBoundingClientRect(),b=box.getBoundingClientRect();let d=r.bottom>b.bottom-4?r.bottom-b.bottom+6:0;if(r.top-d<b.top+8)d=r.top-b.top-10;
  if(Math.abs(d)>3)box.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 if(page&&UI?.addEventListener){const soon=()=>requestAnimationFrame(show);UI.addEventListener('click',soon);addEventListener('keydown',soon)}
 // 拉条的金液跟着手走
 const slide=e=>{const lo=+e.min||0,hi=+e.max||100;e.style.setProperty('--v',((e.value-lo)/(hi-lo||1)).toFixed(3))};
 if(UI?.addEventListener)UI.addEventListener('input',e=>{if(e.target?.type==='range')slide(e.target)});
 {const f=setUI;setUI=function(){const el=f.apply(this,arguments);safe();return el}}
 if(typeof MutationObserver!=='undefined'&&UI?.nodeType===1)new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1)))safe()}).observe(UI,{childList:true,subtree:true});
 return {dress:safe}
})();
