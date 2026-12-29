// ================= V105：天塔地图。先看这一站有什么，再决定进不进 =================
const NODE105={
 altar:['sword-altar','#eb706b','#892e43'],black:['two-coins','#da97e5','#572775'],ambush:['claw-slashes','#fe8846','#81331d'],
 battle:['crossed-swords','#e2604a','#8e291d'],elite:['crowned-skull','#f0a040','#8f4a12'],dream:['night-sleep','#8c78e0','#46368f'],event:['perspective-dice-six-faces-random','#5ea6e6','#235a92'],shop:['shop','#3fae8d','#1a6452'],rest:['meditation','#62b36a','#27643a'],boss:['dragon-head','#e2483d','#7c1a1c'],fogq:['uncertainty','#77707f','#3a3542'],treasure:['open-treasure-chest','#e8b04b','#84571a'],gamble:['rolling-dices','#c776d8','#6a2f7c']};
const TELL105={
 altar:['献血提升武功，交晶石换遗物，也可以砸掉祭坛。','不用打'],
 ambush:['虫群会从四面扑来。敌人更多，时间更短。','准备迎战'],
 black:['用晶石购买药品、武功或遗物。','不用打'],
 treasure:['外星遗迹里有一只宝箱，先看看机关。',''],
 gamble:['选一项试炼，完成后领取奖励。',''],
 dream:['旧友来访。能学一门武功，或者拿一件遗物。','不用打'],event:['有得有失，选完马上见效。','不用打'],shop:['买药、秘籍和遗物，还能花晶石换一批货。','不用打'],rest:['回复 35% 生命，或者练一晚拳，或者把一门武功推高一重。','不用打'],fogq:['走近了才看得清是什么。','']};
// 这一层会遇到谁：和战斗里挑怪用同一份名单
function foes105(f){const out=[];try{const n=actN(),si=sceneIdx(f);const add=k=>{if(k&&!out.includes(k)&&MONK[k]&&Art74.idOf({sk:k})!=null)out.push(k)};
  const skin=(A3()?line3():curLine()).skin||{};if(!A3())for(const m of MONS)if(m.sc&&m.sc.includes(si))add(m.k);for(const l of Object.values(skin))for(const k of l)add(k)}catch(e){wlErr(e,'foes105')}return out.slice(0,3)}
// 这一幕守关的是谁：画像、名字、拿手的招
const GUARD105={jianhun:['舰魂','虫巢母舰','母舰主炮、舰炮点射、舰载虫舱'],queen:['阿刻','噬星族女皇','万虫归巢、女皇之吻、虫刺雨'],capt:['塞洛斯','四阶护航舰长','轨道齐射、震荡榴弹、扫射'],gesa:['戈萨','赤鳞族冠军','恒星坠落、赤鳞王座、冠军连击'],flame:['炎煌','星焰族四强','超新星、双子太阳、陨日冲锋'],zero:['零式','机械族裁判','绝对演算、格式化、数据锁定'],
 lingkong:['绫空','虚灵族天骄','千层折、维度锁、归墟一刺'],tianmo:['第七号','育形族造的替身','偷天换日、千藏改造场、失控'],moheng:['墨衡','渊衡族首席法官','黑洞收押、终审、天秤崩塌']};
function guard105(){try{const a=run.act||1;if(a===4||a===5){const i=a===4?8:16,late=a===4?['岳无疆','负天武神，天下第一','负天掌、拔地飞岩、万钧破阵']:['白昼议长','七阶，五席之一','日落连坠、白昼审判、日轮砸地'];return {n:late[0],role:late[1],mv:late[2],img:'./art105/foes/'+i+'.webp',big:1}}
  if(run.line?.[a]==null||a===1&&(run.floorsDone||0)<1)return null;const k=run.bossPick?.[a]||LINES[a][run.line[a]].boss,g=GUARD105[k];if(!g)return null;return {n:g[0],role:g[1],mv:g[2],img:k==='jianhun'?'./art105/face/jianhunb.webp':faceFor(g[0])}}catch(e){wlErr(e,'guard105');return null}}
function map105(root){
 const mp=root.querySelector('.map');if(!mp||mp.dataset.d105)return;mp.dataset.d105=1;root.classList.add('mp105');const late=mp.classList.contains('late100');
 for(const nd of mp.querySelectorAll('.node')){const k=Object.keys(NODE105).find(k=>nd.classList.contains(k))||'battle',[ic,c,d]=NODE105[k];nd.dataset.k=k;nd.style.setProperty('--c',c);nd.style.setProperty('--k',d);
  const lb=nd.querySelector('.lbl');nd.innerHTML='<i class="ni105">'+svg105(nd.classList.contains('cur')?'spanner':ic)+'</i>';if(lb){lb.textContent=k==='fogq'?'看不清':NT[k]?.n||lb.textContent;nd.appendChild(lb)}}
 const side=mp.querySelector('.side'),bag=()=>mp.querySelector('#sidebtn');
 const pk=document.createElement('aside');pk.className='pk105';mp.appendChild(pk);
 const av=[...mp.querySelectorAll('.node.avail')],join=mp.querySelector('.join83:not([disabled])'),gate=mp.querySelector('.gate89');let sel=null;if(gate)gate.style.display='none';
 const foot=`<div class="st105"><span>生命 <b>${Math.ceil(run.hp)}</b> / ${S.maxHp}</span><span class="cy">晶石 <b>${run.crystals}</b></span></div>`;
 const icons=(ks)=>{let h='',t=[];for(const k of ks){const id=Art74.idOf({sk:k});if(id==null)continue;h+=`<img src="${Art74.icon(id)}" alt="${esc(MONK[k]?.n||'')}" title="${esc(MONK[k]?.n||'')}">`;if(MONK[k])t.push(MONK[k].d||MONK[k].n)}return h?`<div class="fo105">${h}</div>`:''};
 const G=guard105(),strip=G?`<div class="gd105"><i${G.big?' class="wide"':''} data-map-art="${esc(G.img)}"></i><div><em>这一幕守关</em><b>${esc(G.n)}</b><span>${esc(G.mv.split('、').slice(0,2).join('、'))}</span></div></div>`:'';
 const paint=(kind,name,text,body,tag,go,k)=>{const c=NODE105[k]||NODE105.battle;pk.style.setProperty('--c',c[1]);pk.scrollTop=0;pk.innerHTML=`<div class="kd">${kind}</div><h3>${esc(name)}</h3><p>${esc(text)}</p>${body||''}${tag?`<div class="mo105">${tag}</div>`:''}<div class="sp"></div>${k==='boss'?'':strip}${foot}<div class="go105"><button class="btn ghost bg105" type="button">行囊</button><button class="btn" type="button">${go}</button></div>`;
  for(const el of pk.querySelectorAll('[data-map-art]')){
   const src=el.dataset.mapArt,have=Art105.now(src);
   const use=url=>{if(!url||!el.isConnected)return;el.style.backgroundImage='url('+url+')';el.classList.remove('wait108');el.textContent=''};
   if(have!==src||!Art105.web){el.style.backgroundImage='url('+have+')';continue}
   el.classList.add('wait108');el.innerHTML=svg105('crowned-skull');const im=new Image();im.onload=()=>use(im.src);Art105.load(im,src)
  }
  pk.querySelector('.bg105').onclick=()=>{const b=bag();if(b)b.click();else mp.classList.toggle('sideopen')};return pk.querySelector('.go105 .btn:last-child')};
 function show(nd){sel=nd;av.forEach(a=>a.classList.toggle('sel',a===nd));const k=nd.dataset.k;let btn;
  if(late){const nm=nd.nextElementSibling?.classList.contains('route100')?nd.nextElementSibling.textContent:NT[k]?.n||'';const ai=Act84.cfg.findIndex((c,i)=>c.n===nm&&(i>=(run.a84?.next||0)||i===8)),A=run.act===4&&ai>=0?Act84.cfg[ai]:null,wt=run.act===5&&/白昼/.test(nm);btn=paint(NT[k]?.n||'下一站',nm,A?A.line:nd.title&&nd.title!==nm?nd.title:TELL105[k]?.[0]||'打赢才能继续往上。',A||wt?`<div class="bs105 late"><i data-map-art="./art105/foes/${wt?16:ai}.webp"></i></div>`:'','',/battle|elite|boss/.test(k)?'应战':'进去看看',k)}
  else{const d=run.map[+nd.dataset.f][+nd.dataset.i],f=(run.base||0)+d.f+1,sc=sceneOf(f),m=d.mod&&MODS[d.mod],tag=m?`<b>${esc(m.n)}</b>${esc(m.d)}`:'';
   if(k==='battle'){const ch=CHAMPS[sceneIdx(f)+1];btn=paint('擂台战',sc.n,'撑到时间结束，或者打倒场上的异种提前过关。',icons(foes105(f)),tag||(ch?`<b>异种</b>${esc(ch.n)}会带着宝箱出现`:''),'开打',k)}
   else if(k==='elite')btn=paint('精英擂台',sc.n,'对手只有一个，但是很硬。打赢能偷走它一样本事。',icons(foes105(f)),tag,'应战',k);
   else if(k==='boss')btn=paint('首领',G?.n||NT.boss.n||sc.n,'这一幕的最后一关。打赢就去下一幕。',G?`<div class="bs105"><i data-map-art="${esc(G.img)}"></i><div><em>${esc(G.role)}</em>${G.mv.split('、').map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`:'',tag,'决战',k);
   else btn=paint(NT[k]?.n||'',sc.n,TELL105[k]?.[0]||'',`<div class="fo105 ic">${svg105(NODE105[k][0])}</div>`,TELL105[k]?.[1]?`<b>${TELL105[k][1]}</b>`:'',k==='shop'?'去逛逛':k==='rest'?'歇一晚':'进去看看',k)}
  btn.onclick=()=>{nd.dataset.ok=1;nd.click()}}
 if(join||gate){const c=Team83.round();const b=paint('跨星联战',c.title,c.tip,'','<b>'+esc(c.name)+'</b>会和你并肩作战','并肩上阵','elite');b.onclick=()=>(gate||join).click()}
 else if(av.length){for(const nd of av)nd.addEventListener('click',e=>{if(sel===nd||nd.dataset.ok)return;e.stopImmediatePropagation();e.preventDefault();show(nd);try{tone(700,900,.05,.03,'triangle')}catch(_){}},true);show(av[Math.min(av.length-1,Math.floor((av.length-1)/2))])}
 const t=mp.querySelector('.maptitle');if(t){
  const s=t.querySelector('span'),act=run?.act||1,end=[0,15,25,35,44,53][act];
  const done=run?.pos?(run.base||0)+run.pos.f+1:run?.base||0;
  const next=late?Number((s?.textContent.match(/第\s*(\d+)\s*层/)||[])[1]||gF()):sel?.dataset.f!=null?(run.base||0)+Number(sel.dataset.f)+1:Math.min(end,done+1);
  t.innerHTML='<b>第'+CN105[act]+'幕　'+['','启程','海选','天穹正赛','天骄塔','议会神殿'][act]+'</b><span>'+(join||gate?'跨星联战':(late?'':'已过 '+done+' 层 · ')+'下一站 '+next+' 层')+'</span>';
 }
}
