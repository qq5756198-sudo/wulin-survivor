// ================= V105：其余整页（行囊、名册、设置、结算、生平……）统一成“标题栏 + 可滚正文 + 底部按钮” =================
function sheet105(root,p){
 // 设置页多包了一层：里层当正文，标题和返回键拿出来
 const only=p.children.length===1&&p.firstElementChild;if(only&&only.classList.contains('setp')){const hd=document.createElement('header');hd.className='sh105';const sub=only.querySelector(':scope>.sub'),row=[...only.children].at(-1);if(sub){sub.classList.add('tt105');sub.textContent=sub.textContent.replace(/\s+/g,'');hd.appendChild(sub)}p.insertBefore(hd,only);only.classList.add('sb105');if(row&&row.querySelector('button')&&!row.classList.contains('setrow')){row.classList.add('sf105');p.appendChild(row)}root.classList.add('pg105','sheet','set105');root.classList.remove('scrolly','dim','deep');return}
 // 结算：标题进标题栏，数据排到最前面
 const rb=p.querySelector(':scope>.resultBody');if(rb){const A=rb.querySelector('section'),hd=document.createElement('header'),ft=p.querySelector(':scope>.row');hd.className='sh105';const h=A.querySelector(':scope>h2'),sub=A.querySelector(':scope>.sub'),g=A.querySelector('.statsgrid');if(h)hd.appendChild(h);if(sub)hd.appendChild(sub);p.prepend(hd);if(g)A.prepend(g);const rv=A.querySelector(':scope>.review97');if(rv)A.appendChild(rv);rb.classList.add('sb105');if(ft)ft.classList.add('sf105');root.classList.add('pg105','sheet','res105');root.classList.remove('scrolly','dim','deep');return}
 const kids=[...p.children];if(!kids.length)return;
 const btnRow=e=>e.matches('.row,.btns,.acts,.foot,.actions,.resultActions')&&e.querySelector('button')&&!e.querySelector('input')&&!e.querySelector('.cardlet');
 const last=kids.at(-1),ft=btnRow(last)?last:last.tagName==='BUTTON'?last:null;
 const h=kids.find((e,i)=>i<7&&/^H[123]$/.test(e.tagName)),hi=kids.indexOf(h),sub=kids.find((e,i)=>i<5&&e.classList.contains('sub'));
 const hd=document.createElement('header'),bd=document.createElement('div');hd.className='sh105';bd.className='sb105';
 const late=[];if(h){for(const e of kids.slice(0,hi)){if(e===sub)hd.appendChild(e);else late.push(e)}hd.appendChild(h)}else if(sub){hd.appendChild(sub);sub.classList.add('tt105')}
 const tabs=kids.find(e=>e.classList.contains('cdxt'));if(tabs)hd.appendChild(tabs);
 const st=p.classList.contains('bag')&&kids.find(e=>e.classList.contains('stat3'));if(st)hd.appendChild(st);
 for(const e of [...p.children])if(e!==ft&&!late.includes(e))bd.appendChild(e);for(const e of late)bd.appendChild(e);
 p.append(hd,bd);if(ft){let f=ft;if(ft.tagName==='BUTTON'){f=document.createElement('div');f.appendChild(ft)}f.classList.add('sf105');p.appendChild(f)}
 root.classList.add('pg105','sheet');root.classList.remove('scrolly','dim','deep')}
{const f=dress105;dress105=function(el,html){f.apply(this,arguments);if(!el||!el.querySelector||!el.matches)return;const root=el.classList.contains('layer')?el:el.closest('.layer')||el;if(root.classList.contains('pg105')||root.classList.contains('mp105')||root.classList.contains('tl105')||root.classList.contains('vnlayer'))return;
  const p=root.querySelector(':scope>.panel');if(p&&p.matches('.prep100,.sheet98,.gear99')){root.classList.add('pg105','full105');root.classList.remove('dim','scrolly');return}if(!p||p.classList.contains('cdxp')||p.classList.contains('foe105')||p.querySelector('.title')||p.closest('.nosheet'))return;try{sheet105(root,p)}catch(e){wlErr(e,'sheet105')}}}
// 名册的后几页是打开以后才换内容的，等它换完再排版
{const f=showCodex;showCodex=function(){const r=f.apply(this,arguments);try{const root=UI.firstElementChild,p=root&&root.querySelector(':scope>.panel.cdxp');if(p&&!root.classList.contains('pg105'))sheet105(root,p)}catch(e){wlErr(e,'codex105')}return r}}
// 迫降之前：把四个人的头像放到按钮里（小石没有画像，放他那半个橘子）；天魔录的计数用残页数
{const f=showCamp;showCamp=function(){const r=f.apply(this,arguments);try{const root=UI.firstElementChild,W={he:'erya',tz:'tuan',lx:'lu',yj:'orange'};root.classList.add('camp105');root.querySelectorAll('.camp-b').forEach(b=>{const s=W[b.dataset.k];if(s){const i=Art105.load(new Image(),'./art105/face/'+s+'.webp');i.alt='';b.prepend(i)}})}catch(e){wlErr(e,'camp105')}return r}}
{const f=showCodex;showCodex=function(){const r=f.apply(this,arguments);if(CDX_TAB==='tm'){const h=UI.querySelector('.cdxp h2');if(h)h.textContent='天魔录 '+Object.keys(pgHave()).length+' / '+PAGES.length}return r}}
