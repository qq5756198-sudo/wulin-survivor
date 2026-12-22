// Both late acts render into the same map, inventory, dialogue and reward components as the first three acts.
const Shell100=(()=>{
 const {max,round,ceil}=Math;
 let observer;
 const typeNames={event:'奇遇',dream:'异闻',battle:'挑战',treasure:'宝箱',elite:'精英',boss:'幕主',shop:'商铺',rest:'休整',gamble:'赌局'};
 function chart(act,rows,cursor,av,label,visit,home,extra,info,heal,skip){
  const fourth=act===4,row=rows[cursor],floor=row.f+(fourth?36:45),small=innerWidth<760;
  const FH=small?153:158,top=142,H=top+(rows.length-1)*FH+max(236,innerHeight*.46);
  const X=(r,j)=>50+(j-(r.nodes.length-1)/2)*(r.nodes.length===2?39:29);
  const Y=i=>top+(rows.length-1-i)*FH;
  let lines='',nodes='',floors='';
  const current=Y(cursor),theme=fourth?'第四幕 · 天骄塔':'第五幕 · 议会神殿';
  for(const [i,r] of rows.entries()){
   const up=rows[i+1],y=Y(i);
   if(r.kind==='gate')floors+='<div class="floorlbl '+(row.f===r.f?'cur':'')+'" style="top:'+y+'px"><b>'+(r.f+(fourth?36:45))+'</b>'+(fourth?Act84.cfg[r.f].scene:label(r)[1])+'</div>';
   for(const n of r.nodes){
    const j=n.j,x=X(r,j),[k,name,hint]=label(r,n),isAv=i===cursor&&av.includes(j),done=r.choice===j,isCur=done&&i===cursor-1;
    if(up)for(const p of n.next){
     const walked=done&&up.choice===p,nx=isCur&&av.includes(p);
     lines+='<line x1="'+x+'" y1="'+y+'" x2="'+X(up,p)+'" y2="'+Y(i+1)+'" stroke="'+(walked?'#ffd23c':nx?'#ffe08a':'#3a3452')+'" stroke-opacity="'+(walked?1:nx?.8:.7)+'" stroke-width="'+(walked?4:nx?3:2)+'" stroke-dasharray="'+(walked?'0':'4 6')+'" vector-effect="non-scaling-stroke"/>'
    }
    const text=(typeNames[k]||'')+' · '+name;
    nodes+='<div class="node '+k+(done?' done':'')+(isAv?' avail':'')+(isCur?' cur':'')+'" style="left:'+x+'%;top:'+y+'px" title="'+esc(hint||name)+'" '+(isAv?'data-route="'+j+'" tabindex="0" role="button"':'')+' aria-label="'+esc(text)+'">'+(NT[k]?.c||'')+'</div>'+
     '<span class="route100 '+(isAv?'open100':'')+(k==='boss'?' top100':'')+'" style="left:'+x+'%;top:'+y+'px">'+esc(name)+'</span>';
   }
  }
  const opts=av.map((j,i)=>{const [k,name,hint]=label(row,row.nodes[j]);return '<button type="button" data-road="'+j+'" class="option100"><b>'+(i+1)+'　'+esc(name)+'</b><span>'+esc(hint||typeNames[k])+'</span></button>'}).join('');
  const title=theme+'<span>第 '+floor+' 层 · '+(fourth?Act84.cfg[row.f].scene:label(row)[1])+'</span>';
  const tools='<div class="tools100"><button class="btn ghost" id="home99">回标题</button><a class="btn ghost" href="./foes.html?id='+(fourth?8:16)+'" target="_blank" rel="noopener">敌人图鉴</a>'+extra+'</div>';
  const el=setUI('<div class="map late100"><div class="mapscroll"><div class="maptitle">'+title+'</div><div class="mapinner" style="height:'+H+'px"><svg viewBox="0 0 100 '+H+'" preserveAspectRatio="none">'+lines+'</svg>'+floors+nodes+'</div></div>'+
   '<div class="side">'+tools+(info?'<div class="note100">'+esc(info)+'</div>':'')+opts+sideHtml()+'</div><button type="button" id="sidebtn" aria-expanded="false">行囊</button></div>');
  el.style.padding='0';el.style.display='block';
  const sc=el.querySelector('.mapscroll'),mp=el.querySelector('.map'),bag=el.querySelector('#sidebtn');
  const center=()=>{sc.scrollTop=max(0,current-sc.clientHeight*(innerHeight<460?.41:.54))};
  const toggle=()=>{const open=mp.classList.toggle('sideopen');bag.textContent=open?'收起':'行囊';bag.setAttribute('aria-expanded',String(!!open))};
  const select=j=>{if(UI.firstElementChild===el&&av.includes(j))visit(j)};
  for(const eln of el.querySelectorAll('[data-road],[data-route]')){
   eln.onclick=()=>select(+(eln.dataset.route??eln.dataset.road));
   if(eln.dataset.route!=null)eln.onkeydown=e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();eln.click()}}
  }
  bag.onclick=toggle;el.querySelector('#home99').onclick=home;
  if(heal)el.querySelector('#heal99').onclick=heal;
  if(skip)el.querySelector('#skip98').onclick=()=>{if(UI.firstElementChild===el)skip()};
  tMapBtn();center();observer?.disconnect?.();
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(()=>{if(el===UI.firstElementChild)center();else observer?.disconnect?.()});observer.observe(sc)}
  uiKey=e=>{if(e.repeat||UI.firstElementChild!==el)return;
   if(/^[123]$/.test(e.key))select(av[+e.key-1]);
   if(e.code==='Home')center();
   if(e.code==='Escape'&&mp.classList.contains('sideopen'))toggle()
  };
  requestAnimationFrame(()=>{if(el===UI.firstElementChild)center()})
 }
 function map4(t,av,label,info,visit,home,heal){
  const a=run.a84;
  const button='<button id="heal99" class="btn ghost" '+(a.rest||run.hp>=S.maxHp||run.crystals<75?'disabled':'')+'>'+(a.rest?'已用药':'回血 · 75 晶')+'</button>';
  return chart(4,t.rows,t.cursor,av,label,visit,home,button,info,heal)
 }
 function map5(paths,go,skip,home){
  const i=run.a98.i,rows=paths.map((_,f)=>({kind:'gate',f,choice:f<i?0:-1,nodes:[{j:0,next:f<8?[0]:[]}]}));
  const label=r=>[r.f===0?'event':r.f>=7?'boss':'elite',paths[r.f],['登上七号船','击毁四座炮台','冲开金锁','打开三道牢门','找齐三张金页','守城，护送船队','突破四席禁军','挑战白昼议长','第五席'][r.f]];
  return chart(5,rows,i,[0],label,go,home,'<button class="btn ghost" id="skip98">跳过本段</button>','',null,skip)
 }
 function prep(id,title,name,line,tip,back){
  const four=id<9;
  const v=setUI('<section class="panel prep100"><header><div class="sub">'+esc(title)+'</div><button class="btn ghost" id="'+(four?'back99':'exit98')+'">'+esc(back)+'</button></header>'+
   '<div class="brief100"><canvas aria-label="'+esc(name)+'"></canvas><div><div class="sub">'+Foes100.rank(id)+'</div><h2>'+esc(name)+'</h2><p>'+esc(line)+'</p><p class="cue100">'+esc(tip)+'</p></div></div>'+
   '<div class="stats100">生命 '+ceil(run.hp)+' / '+S.maxHp+'　护甲 '+round(S.armor)+'　伤害 ×'+S.dmg.toFixed(2)+'</div>'+
   '<div class="row"><button class="btn ghost" id="'+(four?'tal99':'bag98')+'">天赋囊 · '+esc(TAL[run.teq]?.n||'未装备')+'</button><button class="btn '+(four?'go99" id="go99':'next98')+'">'+(id===8?'挑战岳无疆':id===16?'挑战白昼':'进入战斗')+'</button></div></section>','dim');
  Actors100.face(v.querySelector('canvas'),id);return v
 }
 function loot(opts,title,i,exit,home){
  const v=setUI('<section class="panel loot100"><header><div class="sub">'+esc(title)+'</div><button id="exit98" class="btn ghost">'+exit+'</button></header><h2>选择一项强化</h2><p class="sub">本幕有效。'+(i===6?'下一战，白昼议长。':'')+'</p><div class="cards">'+opts.map(([name,desc],j)=>cardHtml({i:j,rar:j+1,name,desc,seal:['锋','甲','气'][j]}).replace('data-i=','data-pick=')).join('')+'</div></section>','dim');
  v.querySelector('#exit98').onclick=home;return v
 }
 return {map4,map5,prep,loot}
})();
