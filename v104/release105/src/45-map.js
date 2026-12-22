// ================= V105：天塔地图。先看这一站有什么，再决定进不进 =================
const NODE105={battle:['crossed-swords','#e2604a','#8e291d'],elite:['crowned-skull','#f0a040','#8f4a12'],dream:['night-sleep','#8c78e0','#46368f'],event:['perspective-dice-six-faces-random','#5ea6e6','#235a92'],shop:['shop','#3fae8d','#1a6452'],rest:['meditation','#62b36a','#27643a'],boss:['dragon-head','#e2483d','#7c1a1c'],fogq:['uncertainty','#77707f','#3a3542'],treasure:['open-treasure-chest','#e8b04b','#84571a'],gamble:['rolling-dices','#c776d8','#6a2f7c']};
const TELL105={dream:['旧友来访。能学一门武功，或者拿一件遗物。','不用打'],event:['有得有失，选完马上见效。','不用打'],shop:['买药、秘籍和遗物，还能花晶石换一批货。','不用打'],rest:['回复 35% 生命，或者练一晚拳，或者把一门武功推高一重。','不用打'],fogq:['走近了才看得清是什么。','']};
// 这一层会遇到谁：和战斗里挑怪用同一份名单
function foes105(f){const out=[];try{const n=actN(),si=sceneIdx(f);const add=k=>{if(k&&!out.includes(k)&&MONK[k]&&Art74.idOf({sk:k})!=null)out.push(k)};
  const skin=(A3()?line3():curLine()).skin||{};if(!A3())for(const m of MONS)if(m.sc&&m.sc.includes(si))add(m.k);for(const l of Object.values(skin))for(const k of l)add(k)}catch(e){wlErr(e,'foes105')}return out.slice(0,3)}
function map105(root){
 const mp=root.querySelector('.map');if(!mp||mp.dataset.d105)return;mp.dataset.d105=1;root.classList.add('mp105');const late=mp.classList.contains('late100');
 for(const nd of mp.querySelectorAll('.node')){const k=Object.keys(NODE105).find(k=>nd.classList.contains(k))||'battle',[ic,c,d]=NODE105[k];nd.dataset.k=k;nd.style.setProperty('--c',c);nd.style.setProperty('--k',d);
  const lb=nd.querySelector('.lbl');nd.innerHTML='<i class="ni105">'+svg105(nd.classList.contains('cur')?'spanner':ic)+'</i>';if(lb){lb.textContent=k==='fogq'?'看不清':NT[k]?.n||lb.textContent;nd.appendChild(lb)}}
 const side=mp.querySelector('.side'),bag=()=>mp.querySelector('#sidebtn');
 const pk=document.createElement('aside');pk.className='pk105';mp.appendChild(pk);
 const av=[...mp.querySelectorAll('.node.avail')],join=mp.querySelector('.join83:not([disabled])'),gate=mp.querySelector('.gate89');let sel=null;if(gate)gate.style.display='none';
 const foot=`<div class="st105"><span>生命 <b>${Math.ceil(run.hp)}</b> / ${S.maxHp}</span><span class="cy">晶石 <b>${run.crystals}</b></span></div>`;
 const icons=(ks)=>{let h='',t=[];for(const k of ks){const id=Art74.idOf({sk:k});if(id==null)continue;h+=`<img src="${Art74.icon(id)}" alt="${esc(MONK[k]?.n||'')}" title="${esc(MONK[k]?.n||'')}">`;if(MONK[k])t.push(MONK[k].d||MONK[k].n)}return h?`<div class="fo105">${h}</div><p class="ft">${esc(t.slice(0,2).join('；'))}</p>`:''};
 const paint=(kind,name,text,body,tag,go,k)=>{const c=NODE105[k]||NODE105.battle;pk.style.setProperty('--c',c[1]);pk.innerHTML=`<div class="kd">${kind}</div><h3>${esc(name)}</h3><p>${esc(text)}</p>${body||''}${tag?`<div class="mo105">${tag}</div>`:''}<div class="sp"></div>${foot}<div class="go105"><button class="btn ghost bg105" type="button">行囊</button><button class="btn" type="button">${go}</button></div>`;
  pk.querySelector('.bg105').onclick=()=>{const b=bag();if(b)b.click();else mp.classList.toggle('sideopen')};return pk.querySelector('.go105 .btn:last-child')};
 function show(nd){sel=nd;av.forEach(a=>a.classList.toggle('sel',a===nd));const k=nd.dataset.k;let btn;
  if(late){const nm=nd.nextElementSibling?.classList.contains('route100')?nd.nextElementSibling.textContent:NT[k]?.n||'';btn=paint(NT[k]?.n||'下一站',nm,nd.title&&nd.title!==nm?nd.title:TELL105[k]?.[0]||'打赢才能继续往上。','','',/battle|elite|boss/.test(k)?'应战':'进去看看',k)}
  else{const d=run.map[+nd.dataset.f][+nd.dataset.i],f=(run.base||0)+d.f+1,sc=sceneOf(f),m=d.mod&&MODS[d.mod],tag=m?`<b>${esc(m.n)}</b>${esc(m.d)}`:'';
   if(k==='battle'){const ch=CHAMPS[sceneIdx(f)+1];btn=paint('擂台战',sc.n,'撑到时间结束，或者打倒场上的异种提前过关。',icons(foes105(f)),tag||(ch?`<b>异种</b>${esc(ch.n)}会带着宝箱出现`:''),'开打',k)}
   else if(k==='elite')btn=paint('精英擂台',sc.n,'对手只有一个，但是很硬。打赢能偷走它一样本事。',icons(foes105(f)),tag,'应战',k);
   else if(k==='boss')btn=paint('首领',NT.boss.n||sc.n,'这一幕的最后一关。打赢就去下一幕。',(()=>{const a=Art74.actors.find(a=>a.role==='boss'&&(NT.boss.n||'').includes(a.name));return a?`<div class="fo105 bo"><img src="${Art74.icon(a.id)}" alt=""></div>`:''})(),tag,'决战',k);
   else btn=paint(NT[k]?.n||'',sc.n,TELL105[k]?.[0]||'',`<div class="fo105 ic">${svg105(NODE105[k][0])}</div>`,TELL105[k]?.[1]?`<b>${TELL105[k][1]}</b>`:'',k==='shop'?'去逛逛':k==='rest'?'歇一晚':'进去看看',k)}
  btn.onclick=()=>{nd.dataset.ok=1;nd.click()}}
 if(join||gate){const c=Team83.round();const b=paint('跨星联战',c.title,c.tip,'','<b>'+esc(c.name)+'</b>会和你并肩作战','并肩上阵','elite');b.onclick=()=>(gate||join).click()}
 else if(av.length){for(const nd of av)nd.addEventListener('click',e=>{if(sel===nd||nd.dataset.ok)return;e.stopImmediatePropagation();e.preventDefault();show(nd);try{tone(700,900,.05,.03,'triangle')}catch(_){}},true);show(av[Math.min(av.length-1,Math.floor((av.length-1)/2))])}
 const t=mp.querySelector('.maptitle');if(t){const s=t.querySelector('span');const act=(run&&run.act)||1;t.innerHTML=`<b>第${CN105[act]}幕　${['','启程','海选','天穹正赛','天骄塔','议会神殿'][act]}</b><span>第 ${late?esc((s?.textContent.match(/第 (\d+) 层/)||[])[1]||gF()):gF()} 层，共 ${[0,15,25,35,44,53][act]} 层</span>`}
}
