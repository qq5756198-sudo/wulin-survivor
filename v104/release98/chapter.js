// The campaign retains the complete fourth-act loadout. All trial data lives in vault98.
const Chapter98=(()=>{
 const {cos,sin,min,max,hypot,ceil,round,abs}=Math;
 ACTS[5]={n:'第五幕 · 向天问罪',start:'长明星'};
 const initial='wlxcz_act5',progress='wlxcz_act5_progress';
 const {read,write,valid,clearTransient}=Act84;
 const flows=[
  ['job','fix','wage','loot'],['hunt','gun','saved','loot'],['trial','court','loot'],
  ['tribute','cages','free','loot'],['truth','archive','old','loot'],
  ['trap','hold','brace','convoy','rise','loot'],['gate','guards','loot'],
  ['duel','white','palm','hand','fallen'],['offer','mirror','breakfast','shadow','answer','choice','unlock','turn','no','shop','coin','last','finish']
 ];
 const tasks={
  gun:['fleet','赫隆','七号船还在火线上。打掉四座炮台，再收拾赫隆。','金圈标出炮台，靠近后武功自动攻击。',2,38000,39],
  court:['court','裁决官','他判许照终身劳役。替她劈开三道枷锁。','冲刺穿过金锁，解除裁决官的护盾。',1,47000,43],
  cages:['court','万星监牢 · 典狱长','有三扇牢门。冲开一扇，就多一个人帮你。','冲刺撞开金锁，和逃出来的人并肩作战。',7,57000,46],
  archive:['atlas','篡史人','碑上的盘古少了半幅画。把真相拼回来。','拾取三张金页，再击败篡史人。',3,64000,48],
  hold:['atlas','压城神钉','三千六百座城正在往下掉。你只有一双手。','在青圈中累计支撑 12 秒，震碎神钉。',6,62000,46],
  convoy:['fleet','封锁舰队 · 督军','一万艘船，正在赶来。帮他们打通航道。','帝无咎与你并肩。避开交叉炮火，击败督军。',0,86000,51],
  guards:['throne','四席禁军统领','神殿就在前面。今天，给白昼送终。','敌人会连续突刺。和岳无疆、帝无咎一起突围。',5,96000,54],
  white:['throne','白昼议长','七阶 · 五席之一　　决战分三阶段，中途不回血。','躲开日轮。回溯时靠近金色太阳，按「偷」或 E。天黑后，小心连拳。',2,205000,63],
  shadow:['snow','心魔 · 历飞雨','如果有机会让一切重来，你真的舍得放手？','他会模仿你的武功。破开三重心魔，留意自己刚走过的位置。',6,80000,49]
 };
 const acts={
  fix:['port','一把铜把手','外头的开关坏了，里头的人也能走。','给七号船装上内把手'],
  hand:['throne','天下武功','白昼的拳头擦过耳边。就是现在。','打出最后一掌'],
  turn:['throne','第五张神座','五枚神印摆在眼前。只差你写下自己的名字。','砸碎五印，把门从里面打开'],
  coin:['diner','明天见','两碗面，八枚晶石。正好。','放下修门挣的八枚晶石']
 };
 const paths=['长明星','七号船','无罪','万星越狱','盘古','一万艘船','神殿','白昼','明天见'];
 let first=true,kit=1;
 function ok(r){
  return valid(r)&&r.act===5&&Array.isArray(r.map)&&r.map.length===9&&Number.isInteger(r.a98?.i)&&Number.isInteger(r.a98.j)&&!!flows[r.a98.i]?.[r.a98.j]
 }
 function make(r){
  const v=Act84.startFile(r);
  v.act=5;v.base=v.floorsDone=v.st61.f=44;v.scenes=[...r.scenes.slice(0,44)];
  while(v.scenes.length<44)v.scenes.push(v.scenes.length%34);
  v.scenes.push(24,26,17,31,19,21,33,30,34);
  v.map=flows.map((_,i)=>[{f:i,i:0,type:i>=7?'boss':'elite',x:.5,next:i===8?[]:[0],mod:null,gift:-1}]);
  v.a98={i:0,j:0,coins:0,choices:[]};v.tStealQ=[];v.tbag=v.tbag||[];delete v.weaver90;
  return v
 }
 function record(r){
  if(!valid(r)||!bestGet().champion84)return;
  write(initial,make(r));
  // A second Act IV victory must not erase an in-progress finale.
  if(!ok(read(progress)))write(progress,null);
  Save97.auto()
 }
 function entry(){const p=read(progress);return ok(p)?'第五幕 · 续第 '+(45+p.a98.i)+' 层':'第五幕 · 向天问罪'}
 function migrate(){
  if(!valid(read('wlxcz_act4')))Act84.revive(true);
  const r=read('wlxcz_act4');
  if(!valid(r))return;
  r.stat.dmg+=.39;r.stat.maxhp+=42;r.stat.armor+=4;r.stat.cd+=.06;
  r.level=max(36,r.level);r.crystals+=140;
  for(const id of ['arena84_0','arena84_1','arena84_6'])if(RELICS[id]&&!r.relics.includes(id))r.relics.push(id);
  if(!r.tbag?.length){r.tbag=['hui','c6','s9'];r.teq='hui';r.tch=80}
  r.legacy98=true;record(r)
 }
 function resume(reset=false){
  if(!bestGet().champion84||cleared77().length!==3)return showTitle();
  let p=reset?null:read(progress);
  if(!ok(p)&&!ok(read(initial)))migrate();
  const next=ok(p)?p:read(initial);
  if(!ok(next)){showTitle();toast('未找到可用的第四幕记录');return}
  battle=null;run=next;NF=9;computeStats();
  if(next!==p){run.hp=S.maxHp;run.start=run.st61.t0=Date.now()}
  map()
 }
 function testBuild(level,stage){
  battle=null;newRun();let r=run;
  r.route=0;r.line={1:0,2:0,3:0};r.bossPick={};r.cqDone=r.boonDone=true;r.xm=0;
  const end=stage!=='4',hard=level===0,top=level===2;
  r.skills=hard?{wrench:3,dugu:4,xianglong:4,jiuyang:3,lingbo:3,liumai:4}:
   {wrench:3,dugu:4,xianglong:4,jiuyang:4,lingbo:3,liumai:4,taiji:3};
  if(top)Object.assign(r.skills,{dugu:5,xianglong:5,liumai:5,taiji:5,jiuyang:5});
  Object.assign(r.stat,{dmg:hard?.55:top?1.13:end?.81:.5,cd:hard?.10:top?.32:end?.22:.16,armor:hard?4:top?16:end?9:6,maxhp:hard?65:top?172:end?118:86,crit:top?.24:.1});
  r.tbag=hard?['c7','c12']:top?['s12','s9','ren','xi','c9','hui']:['c6','hui','c9','s9'];
  r.teq=r.tbag[0];r.tch=100;r.level=end?38:29;r.crystals=190;
  if(end&&!hard)r.relics.push(...[0,1,3,6,7].map(i=>'arena84_'+i).filter(id=>RELICS[id]));
  return r
 }
 function jump(stage){
  if(!labMode98)return;
  const r=testBuild(kit,stage);
  if(stage==='4')return Act84.enter(r);
  const b=bestGet();b.champion84=1;bestSet(b);
  write(progress,null);record(r);
  if(stage==='52'){
   const p=read(initial);p.a98.i=7;p.a98.j=1;p.a98.coins=8;
   p.floorsDone=51;
   if(kit){p.stat.dmg+=.36;p.stat.maxhp+=36;p.stat.armor+=4}
   write(progress,p)
  }
  resume()
 }
 function lab(){
  if(!labMode98)return;
  if(first){first=false;if(labRoute98!=='test')return jump(labRoute98)}
  clearTransient();state='title';battle=null;
  const v=panel('throne','武林幸存者　／　V98','章节测试','本页使用临时存档，退出后不影响正式进度。','<div class="preset98" aria-label="选择配装">'+
   ['薄弱','均衡','强力'].map((n,i)=>'<button data-kit="'+i+'" aria-pressed="'+(kit===i)+'">'+n+'配装</button>').join('')+'</div>'+
   '<div class="paths98">'+[['4','第四幕','天骄战','第 36 层'],['5','第五幕','向天问罪','第 45 层'],['52','议长决战','挑战白昼','第 52 层']].map(([id,act,name,f])=>'<button data-jump="'+id+'"><small>'+act+'</small><strong>'+name+'</strong><span>'+f+'</span></button>').join('')+'</div>','返回正式版',()=>location.assign(location.pathname));
  for(const el of v.querySelectorAll('[data-kit]'))el.onclick=()=>{kit=+el.dataset.kit;for(const btn of v.querySelectorAll('[data-kit]'))btn.setAttribute('aria-pressed',String(+btn.dataset.kit===kit))};
  for(const el of v.querySelectorAll('[data-jump]'))el.onclick=()=>{if(v===UI.firstElementChild)jump(el.dataset.jump)};
  uiKey=e=>{if(!e.repeat&&/^[123]$/.test(e.key))v.querySelectorAll('[data-jump]')[+e.key-1].click()}
 }
 function frameArt(v,scene,key){
  const canvas=v.querySelector('canvas'),g=canvas.getContext('2d');
  let prev=-1000;
  const draw=t=>{
   if(v!==UI.firstElementChild)return;
   if(t-prev>61){
    prev=t;const wide=canvas.clientWidth||800,high=canvas.clientHeight||320;
    const d=min(window.devicePixelRatio||1,1600/wide,2);
    const w=round(wide*d),h=round(high*d);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    SceneArt98.draw(g,w,h,scene,t/1000);
    if(key==='white'||key==='rewind'||key==='night'||key==='palm'||key==='duel'||key==='hand'||key==='fallen'){
     const r=min(.262*h,.115*w);
     DayArt98.draw(g,w/2,h*.52,r,t/1000,key==='rewind'?2:['white','duel'].includes(key)?1:3,key==='fallen'||v.dataset.hit?'down':'idle',-1,0)
    }
   }
   requestAnimationFrame(draw)
  };
  draw(performance.now())
 }
 function panel(scene,label,title,intro,html,exit,quit,key){
  const v=setUI('<section class="sheet98"><header><span>'+label+'</span><button id="exit98">'+exit+'</button></header><div class="art98"><canvas aria-hidden="true"></canvas><div><h2>'+title+'</h2></div></div><article>'+(intro?'<p>'+intro+'</p>':'')+html+'</article></section>','screen98');
  v.querySelector('#exit98').onclick=quit;frameArt(v,scene,key);return v
 }
 function bind(v,cb){
  const btn=v.querySelector('.next98');
  btn.onclick=()=>{if(UI.firstElementChild===v&&!btn.disabled)cb()};
  uiKey=e=>{if(e.repeat||v!==UI.firstElementChild)return;if(e.code==='Escape')v.querySelector('#exit98').click();else if(['Enter','Space','NumpadEnter'].includes(e.code)){e.preventDefault();btn.click()}}
 }
 const title=()=> '第五幕　·　'+(45+run.a98.i)+' 层　／　'+paths[run.a98.i];
 const back=()=>labMode98?'测试后台':'存档退出';
 function talk(key,done,cut=false){
  state='story';const [scene,name,array]=Plot98[key];let j=0,locked=false;
  const advance=()=>{if(locked||v!==UI.firstElementChild)return;locked=true;done()};
  const v=panel(scene,key==='seal'?'尾声　／　三万年后':title(),name,'','<div class="say98" aria-live="polite"><b></b><p></p></div><footer><button id="prev98">上一句</button><span></span><button id="skip98">跳过本段</button><button class="next98">继续</button></footer>',cut?'跳过本段':back(),cut?advance:showTitle,key);
  v.classList.add('movie98');
  const line=v.querySelector('.say98'),prev=v.querySelector('#prev98'),next=v.querySelector('.next98');
  const paint=()=>{
   const [who,what]=array[j].split('|');line.querySelector('b').textContent=who;line.querySelector('p').textContent=what;
   line.dataset.hero=who==='历飞雨'?'yes':'no';prev.disabled=j===0;next.textContent=j===array.length-1?'下一段':'继续';
   v.querySelector('footer span').textContent=(j+1)+' / '+array.length
  };
  paint();prev.onclick=()=>{if(j>0){j--;paint()}};
  v.querySelector('#skip98').onclick=advance;
  if(cut)v.querySelector('#skip98').hidden=true;
  bind(v,()=>{if(j+1===array.length)return advance();j++;paint()});
  line.onclick=v.querySelector('.art98').onclick=()=>next.click()
 }
 function action(key){
  const [scene,name,text,act]=acts[key];
  const v=panel(scene,title(),name,text,'<button class="next98 full98">'+act+'</button>',back(),showTitle,key);
  bind(v,()=>{
   if(key==='fix')run.a98.coins=8;
   if(key==='coin')run.a98.coins=0;
   const smash=key==='turn'||key==='hand';
   sfx(smash?'palm':'lv');
   if(!slam(v,key))next()
  })
 }
 function slam(v,key){
  if(REDUCED||!v.animate||!['hand','turn'].includes(key))return false;
  v.dataset.hit=key;v.querySelector('.next98').disabled=true;
  v.querySelector('#exit98').disabled=true;
  const art=v.querySelector('.art98');
  for(let i=0;i<(key==='turn'?5:7);i++){
   const a=i*Math.PI*2/(key==='turn'?5:7)-Math.PI/2;
   const stamp=document.createElement('i');stamp.className='seal98 '+key;art.append(stamp);
   const pos=r=>'translate(-50%,-50%) translate('+round(cos(a)*r)+'px,'+round(sin(a)*r)+'px)';
   const radius=min(art.clientHeight*.3,art.clientWidth*.23);
   stamp.animate([{transform:pos(radius)+' rotate(45deg)',opacity:1},{transform:pos(radius*.65)+' rotate(135deg)',opacity:1,offset:.34},{transform:pos(radius*2.3)+' rotate(270deg) scale(.18)',opacity:0}],{duration:580,fill:'forwards',easing:'ease-out'})
  }
  const flash=art.animate([{filter:'brightness(1)'},{filter:'brightness(1.9)',offset:.27},{filter:'brightness(.45)'}],{duration:610,easing:'ease-out'});
  flash.onfinish=()=>{if(v===UI.firstElementChild)next()};
  return true
 }
 function save(){write(progress,run);Save97.auto()}
 function next(){
  const a=run.a98;
  a.j++;
  if(!flows[a.i][a.j]){
   run.pos.done=true;finishFloor82();run.st61.f=run.floorsDone;
   a.i++;a.j=0
  }
  map()
 }
 const current=()=>flows[run.a98.i][run.a98.j];
 function map(){
  clearTransient();battle=null;state='map';NF=9;
  run.pos=run.map[run.a98.i][0];computeStats();
  const key=current();
  if(key==='finish')return finish();
  save();
  if(Plot98[key])return talk(key,next);
  if(acts[key])return action(key);
  if(key==='loot')return loot();
  prep(key)
 }
 function prep(key){
  const [art,name,line,tip]=tasks[key];
  const v=panel(art,title(),name,line+(key==='gun'&&run.legacy98?'　旧存档已按第四幕配装补足战力。':''),'<div class="tip98">'+tip+'</div><div class="stats98"><span>生命 '+ceil(run.hp)+' / '+S.maxHp+'</span><span>护甲 '+round(S.armor)+'</span><span>伤害 ×'+S.dmg.toFixed(2)+'</span></div>'+
   '<footer><button id="bag98">天赋囊 · '+(TAL[run.teq]?.n||'未装备')+'</button><button class="next98">'+(key==='white'?'挑战白昼':'进入战斗')+'</button></footer>',back(),showTitle,key);
  v.querySelector('#bag98').onclick=tBagPanel;
  bind(v,()=>{save();startBattle(run.pos.type)})
 }
 function loot(){
  const i=run.a98.i,offers=['c9','hui','s9','ren','a6','s12','xi'];
  const talent=[...offers.slice(i),...offers.slice(0,i),'c6','c5','s10','s8','c7','jia'].find(k=>TAL[k]&&!run.tbag.includes(k));
  const opts=[
   ['磨锋','伤害加成 +12%，暴击率 +3%',()=>{run.stat.dmg+=.12;run.stat.crit+=.03}],
   ['铁衣','生命上限 +22，护甲 +2',()=>{run.stat.maxhp+=22;run.stat.armor+=2;run.hp+=22}],
   talent?['夺天 · '+TAL[talent].n,TAL[talent].pd+'，立即装备',()=>{run.tbag.push(talent);run.teq=talent;run.tch=max(100,run.tch||0)}]:
   ['调息','回复 45% 生命',()=>healPct(.45)]
  ];
  const v=panel(['port','fleet','court','court','atlas','fleet','throne'][i],title(),'三选一','本次强化保留到第五幕结束。'+(i===6?'下一战，白昼议长。':''),'<div class="paths98">'+opts.map(([h,d],k)=>'<button data-pick="'+k+'"><strong>'+h+'</strong><span>'+d+'</span></button>').join('')+'</div>',back(),showTitle);
  const all=v.querySelectorAll('[data-pick]');
  for(const el of all)el.onclick=()=>{
   if(UI.firstElementChild!==v)return;
   const id=+el.dataset.pick;opts[id][2]();run.a98.choices.push(id);
   computeStats();healPct(.18);if(i===6)run.hp=S.maxHp;sfx('lv');next()
  };
  uiKey=e=>{if(!e.repeat&&/^[123]$/.test(e.key))all[+e.key-1].click()}
 }
 function fail(b){
  if(b.settled98)return;b.settled98=true;b.dead=true;b.paused=true;
  state='over';clearTransient();
  const {key,phase}=b.a98,e=b.a84.e;
  const msg=key==='white'?['','尽量贴近白昼，见到红线再横向闪开。','靠近亮起的太阳，按 E 或「偷」。夺完七轮，回溯就会停止。','第一拳走位躲，留一次冲刺避开第二拳。'][phase]:tasks[key][3];
  const v=panel(tasks[key][0],title(),tasks[key][1]+' · 惜败','对手还剩 '+ceil(e.hp/e.maxHp*100)+'% 生命。'+msg,'<p>已保留战前存档，可重选装备天赋再战。</p><footer><button class="next98">重试本战</button></footer>',back(),showTitle,key);
  bind(v,()=>resume())
 }
 function reward(b){
  if(b.settled98||b.dead||!b.won)return;
  b.settled98=true;b.paused=true;run.tStealQ=[];run.crystals+=round((b.crystals+45)*S.crystalMul);
  b.tOn=false;battle=null;computeStats();healPct(.16);
  if(b.a98.key==='white')run.hp=S.maxHp;
  next()
 }
 function codex(bar){
  const bt=document.createElement('button');bt.className='btn ct ghost';bt.textContent='许长安';bar.appendChild(bt);
  bt.onclick=()=>memorial(showCodex)
 }
 function memorial(back){
  const v=panel('port','江湖名册　／　长明星','许长安','二阶文明　·　63 岁　·　运输船维修工','<div class="stats98"><span>击败 0</span><span>天赋 0</span><span>救下 273 人</span></div><p>他一辈子没学过武功，却在退休那天，教会了天下第一高手一件事。</p><button class="full98 next98">明天见</button>','返回',back);
  bind(v,back)
 }
 function finish(){
  state='over';run.st61.f=run.floorsDone=53;run.pos.done=true;
  const best=bestGet();best.free98=(best.free98||0)+1;best.floor=max(53,best.floor||0);
  bestSet(best);write(progress,null);st61Finish(run.st61,'clear');Tour97.completed();Save97.auto();
  const end=()=>{
   const v=panel('diner','第五幕　／　向天问罪　·　完','明天见','历飞雨　·　地球人　·　逍遥自在的小魔头','<footer><button id="xu98">名册 · 许长安</button><button class="next98">看完片尾</button></footer>',labMode98?'测试后台':'回到标题',showTitle);
   v.querySelector('#xu98').onclick=()=>memorial(end);
   bind(v,()=>talk('seal',showTitle,true))
  };
  end()
 }
 return {map,resume,entry,record,lab,fail,reward,codex,talk,tasks,current}
})();
