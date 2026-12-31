// ================= V105：设置、名册、航行簿、武学与存档：和其他整页一个样 =================
const Pages105=(()=>{
 const root=()=>UI.firstElementChild,dev=/[?&](stage|lab|dev)=/.test(location.search);
 const tabs=(names,on)=>'<div class="cdxt">'+names.map((n,i)=>'<button type="button" class="btn ct'+(i===on?'':' ghost')+'" data-tab="'+i+'">'+n+'</button>').join('')+'</div>';
 // ---------- 设置：分成四页，一页装得下，不用滚 ----------
 const PAGE={画质:0,招式光效:0,密集特效减弱:0,伤害数字:0,观众弹幕:0,帧数显示:0,数值监控:0,音效:1,音乐:1,击败强敌震动:1,重击反馈:1,手机摇杆:2,摇杆位置:2,按键大小:2,操作区高度:2};
 const TIP={画质:'卡顿就选中或低',招式光效:'自己招式有多亮',密集特效减弱:'敌人多的时候自动变淡',伤害数字:'打中时跳出来的数',观众弹幕:'飘在画面上的话',手机摇杆:'放在哪一边',摇杆位置:'跟着手指走，或者固定',按键大小:'右下角三个按钮',操作区高度:'离屏幕底边多远',击败强敌震动:'手机会震一下',重击反馈:'重招打中时的停顿'};
 let tab=0;
 function settings(){
  const el=root(),b=el?.querySelector('.sb105'),h=el?.querySelector('.sh105');if(!el?.classList.contains('set105')||!b||!h||h.querySelector('.cdxt'))return;
  const touch=TOUCH.dev,names=['画面','声音和震动',touch?'操作':'按键'];h.insertAdjacentHTML('beforeend',tabs(names,tab));
  for(const r of b.querySelectorAll('.setrow,.row97')){const s=r.querySelector('span'),n=(s?.textContent||'').trim(),t=PAGE[n]??0;r.dataset.pg=t;if(!dev&&/帧数显示|数值监控/.test(n))r.dataset.pg='x';if(TIP[n]&&!s.querySelector('small')){const m=document.createElement('small');m.textContent=TIP[n];s.appendChild(m)}}
  Audio109.mount(b,true);
  for(const e of b.querySelectorAll('.setnote'))e.dataset.pg='x';
  for(const e of b.children)if(!e.dataset.pg&&!e.classList.contains('settingsExtra97'))e.dataset.pg=2;
  const show=()=>{for(const e of b.querySelectorAll('[data-pg]'))e.classList.toggle('off105',e.dataset.pg!==String(tab));h.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('ghost',+x.dataset.tab!==tab));b.scrollTop=0};
  h.querySelectorAll('[data-tab]').forEach(x=>x.addEventListener('click',()=>{tab=+x.dataset.tab;show()}));show()}
 {const f=showSettings;showSettings=function(){const r=f.apply(this,arguments);try{settings()}catch(e){wlErr(e,'set105')}return r}}
 // ---------- 名册：有进度的任务画进度条，剪影看得清，奇遇用故事里的人做图标 ----------
 const LIFE={k1:500,k2:2000,k3:5000,k4:10000};
 function codex(){
  const p=root()?.querySelector('.cdxp');if(!p||p.dataset.d105p)return;p.dataset.d105p=1;const h=p.querySelector('h2'),q=/(\d+) \/ (\d+)/.exec(h?.textContent||'');
  if(q){const i=document.createElement('i');i.className='pb105';i.style.setProperty('--v',Math.min(1,q[1]/q[2]).toFixed(3));p.querySelector('.sh105')?.appendChild(i)}
  if(CDX_TAB==='q')p.querySelectorAll('.cq').forEach((e,i)=>{const d=QUESTS[i];if(!d)return;const ok=!!CDX.q[d[0]],b=e.querySelector('b');b.textContent=d[1];e.insertAdjacentHTML('afterbegin','<span class="qi105">'+svg105(ok?'trophy':d[4].relic?Skin126.relicIcon(d[4].relic):'laurel-crown')+'</span>');
   const m=LIFE[d[0]];if(m&&!ok){const v=Math.min(m,CDX.st.kills||0);e.insertAdjacentHTML('beforeend','<i class="pb105" style="--v:'+(v/m).toFixed(3)+'"></i><u>'+v+' / '+m+'</u>')}});
  if(CDX_TAB==='ev')p.querySelectorAll('.cg').forEach((e,i)=>{const d=Quest88.all[i],o=d&&EvArt105.parse(EVP105[d.id]||'a:11@0').find(o=>o.k==='a'||o.k==='f'||o.k==='n'||o.k==='b'),c=e.querySelector('.cgi');if(!o||!c)return;const src=o.k==='a'?Art74.icon(+o.n):Art105.now('./art105/'+(o.k==='f'?'foes/'+o.n:o.k==='b'?'face/'+o.n:'npc/'+o.n)+'.webp');c.className='cgi spr';c.textContent='';c.style.cssText='background-image:url('+src+');background-size:contain;'});}
 {const f=showCodex;showCodex=function(){const r=f.apply(this,arguments);try{codex()}catch(e){wlErr(e,'cdx105')}return r}}
 // ---------- 武学与存档：标题、分页、返回键的位置和别的页一样 ----------
 function ledger(el){
  const s=el?.querySelector?.('.ledger97')||(el?.matches?.('.ledger97')?el:null);if(!s||s.dataset.d105)return;s.dataset.d105=1;const layer=s.closest('.layer'),h=s.querySelector('header'),n=s.querySelector('nav'),m=s.querySelector('main'),back=s.querySelector('#goHome97');
  s.classList.add('panel');h.className='sh105';h.querySelector('small')?.remove();const h2=h.querySelector('h2');h.textContent='';h.appendChild(h2);n.className='cdxt';for(const b of n.children){b.className='btn ct'+(b.getAttribute('aria-pressed')==='true'?'':' ghost')}h.appendChild(n);m.classList.add('sb105');
  const f=document.createElement('div');f.className='sf105';back.className='btn';f.appendChild(back);s.appendChild(f);layer.classList.add('pg105','sheet','led105');layer.classList.remove('scrolly','dim','deep','cover97')}
 // ---------- 航行簿：三条线、三件证物、每条线的对手，一眼看清 ----------
 const WHO=[['jianhunb','gesa','lingkong','zhuyin'],['ake','yanhuang','qihao','qiancang'],['jian','lingshi','moheng','yao']];
 journal77=function(){
  const clear=cleared77(),store=read77(),seats=Seats77.items,face=n=>Art105.now('./art105/face/'+n+'.webp');
  const line=(p,k)=>{const ok=clear.includes(k);return '<article class="'+(ok?'ok':'')+'" style="--ink:'+p.ink+'"><header>'+emblem77(k)+'<div><b>'+p.name+'</b><em>'+(ok?'证物　'+p.proof:'证物还没找到')+'</em></div></header><p>'+esc(ok?'《'+p.ending+'》　'+p.note:p.lead)+'</p><div class="wh105">'+WHO[k].map((w,i)=>(ok||i<1?'<i style="background-image:url('+face(w)+')"></i>':'<i class="no">？</i>')).join('')+'</div></article>'};
  const seat=(s,i)=>{const ok=store.seats.includes(s.id);return '<figure class="'+(ok?'ok':'')+'"><img src="'+Art105.now('./seat79-'+i+'.webp')+'" alt=""><figcaption><b>'+esc(s.who.slice(0,2))+'</b><span>第 '+s.f+' 层　'+esc(ok?s.n:'没遇到')+'</span></figcaption></figure>'};
  const el=setUI('<div class="panel"><h2>航行簿</h2><div class="sub">光阴蝉的证物　'+clear.length+' / 3　　'+(clear.length===3?'第四幕已开放':'三条线都走完，就能打开第四幕')+'</div><div class="log105"><div class="ln105">'+paths77.map(line).join('')+'</div><h3>五位议长留下的东西　'+seats.filter(s=>store.seats.includes(s.id)).length+' / 5</h3><div class="st5105">'+seats.map(seat).join('')+'</div></div><div class="row">'+(clear.length===3?'<button class="btn ghost" id="secret77">翻开第十七页</button>':'')+'<button class="btn" id="back77">返回</button></div></div>','dim');
  el.querySelector('#back77').onclick=showTitle;const s=el.querySelector('#secret77');if(s)s.onclick=()=>convergence77(journal77);uiKey=e=>{if(e.code==='Escape')showTitle()}};
 return {settings,codex,ledger}
})();
