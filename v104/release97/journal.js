const Journal97=(()=>{
 const doc=document.documentElement;
 function layout(){
  doc.classList.toggle('left97',!!SET.left97);
  doc.classList.toggle('roam97',!!SET.roam97);
  doc.style.setProperty('--base97',({s:'62px',m:'73px',l:'84px'})[SET.size97]||'73px');
  doc.style.setProperty('--rise97',({low:'14px',normal:'30px',high:'55px'})[SET.pad97]||'30px');
  doc.classList.toggle('quiet97',!!SET.soft97);
  if(SET.noChat97)document.querySelector('#dm')?.remove()
 }
 layout();
 function title(el,row,go,add,set){
  add('records97','武学与存档',()=>book('forms'),set);
  const d=Save97.saved();
  if(d){
   const floor=(d.r.floorsDone||d.r.base||0)+1;
   const resume=add('resume97','继续第 '+floor+' 层 · '+paths77[d.r.route].name,Save97.resume,document.querySelector('#meta'));
   resume.title='从上一次结算继续，保留武功、血量和遗物';
  }
  const n=document.createElement('div');n.className='foot97';
  n.innerHTML='<span>V97</span>　<button type="button">适龄提示与健康游戏</button>';
  n.querySelector('button').onclick=()=>book('about');
  el.querySelector('.title')?.appendChild(n)
 }
 function book(page='forms'){
  if(Duo90.main()||Duo90.guest())return;
  state='journal97';battle=null;TOUCH.reset();
  const sections={forms:'异星合招',records:'宿敌与来信',save:'进度迁移',about:'游戏说明'};
  const content=page==='save'?Save97.html():page==='records'?Tour97.records()+Story97.progress():page==='forms'?Fusion97.book():
   '<section class="notes97"><strong>地球，陆行——</strong><p>万星大会正在直播。地球选手连名字都没来得及报完，就被四阶精英打倒了。现在轮到你，一个搬货的杂工。手边只有一把扳手。</p>'+
   '<h3>怎么打</h3><p>方向键或摇杆走位，武功自动施展。空格或「闪」冲刺。击败强敌后，在天赋囊里装备异星天赋，用 Q 或「夺」发动。蓄满后，用 E 或「偷」发动偷天换日。满足武功和天赋条件时，异星合招自动触发。</p>'+
   '<p>每次先打同一场货舱战，拿到宝箱后揭晓本局航线。三份证物收齐，第四幕开启。走过的路和遇见的人，都会留下痕迹。</p>'+
   '<h3>适龄与健康提示</h3><p>建议 12 周岁及以上体验。含虚构武侠对战、闪光及快速移动画面。对闪光或晃动敏感可在设置中减少特效并关闭震动。请合理安排时间，注意休息，未成年人请在监护人指导下游戏。TapTap 版本的实名与防沉迷由平台管理。</p>'+
   '<h3>进度和联机</h3><p>本机保存角色进度与设置。删除浏览器数据前请备份迁移码。双人模式会向同房间玩家传输游戏画面和操作，同舟结束后房间数据停止更新。请勿公开房间码。</p>'+
   '<h3>制作与鸣谢</h3><p>字体使用缝合像素字体 Fusion Pixel 的子集（SIL OFL 1.1）。部分图标来自 Game-icons.net 创作者社区，经 Iconify 收录并由本作转换、着色（CC BY 3.0）。游戏配乐使用 FluidR3 GM 音色渲染。</p>'+
   (Save97.standalone?'<p>使用 TapTap 登录时，平台凭证发往游戏服务端核验。开启云同步后，进度写入平台云存档，可在进度迁移页关闭同步。</p>':'')+'</section>';
  const nav=Object.entries(sections).map(([k,v])=>'<button data-page="'+k+'" aria-pressed="'+(k===page)+'">'+v+'</button>').join('');
  const el=setUI('<section class="ledger97"><header><div><small>历飞雨　／　万星大会</small><h2>武学与存档</h2></div><button id="goHome97" class="btn ghost">返回</button></header><nav>'+nav+'</nav><main tabindex="0">'+content+'</main></section>','cover97');
  el.querySelector('#goHome97').onclick=showTitle;
  el.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>book(b.dataset.page));
  if(page==='save')Save97.controls(el);
  const area=el.querySelector('textarea');
  if(area)area.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')area.blur()};
  uiKey=e=>{if(e.code==='Escape')showTitle()};
  el.querySelector('main').focus({preventScroll:true})
 }
 function configure(back){
  const panel=UI.querySelector('.setp');if(!panel)return;
  const current=panel.closest('.panel');
  current.classList.add('settings97');
  const root=document.createElement('section');root.className='settingsExtra97';
  function pick(id,title,options,def){
    const line=document.createElement('div');line.className='row97';
    const lab=document.createElement('span');lab.textContent=title;line.append(lab);
    function draw(){
     [...line.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',String((SET[id]??def)===options[i][0])))
    }
    for(const [value,text] of options){
     const b=document.createElement('button');b.textContent=text;b.type='button';
     b.onclick=()=>{SET[id]=value;setSave();layout();draw()};line.append(b)
    }
    draw();root.append(line)
  }
  pick('digits97','伤害数字',[['all','全部'],['crit','暴击和受伤'],['off','关闭']],'all');
  pick('noChat97','观众弹幕',[[false,'淡色'],[true,'关闭']],false);
  pick('noShake97','击败强敌震动',[[false,'开启'],[true,'关闭']],false);
  pick('soft97','重击反馈',[[false,'标准'],[true,'柔和']],false);
  pick('adapt97','密集特效减弱',[[true,'自动'],[false,'关闭']],true);
  pick('left97','手机摇杆',[[false,'左侧'],[true,'右侧']],false);
  pick('roam97','摇杆位置',[[false,'固定'],[true,'跟随落指']],false);
  pick('size97','按键大小',[['s','小'],['m','中'],['l','大']],'m');
  pick('pad97','操作区高度',[['low','低'],['normal','中'],['high','高']],'normal');
  const nav=panel.querySelector('#sback')?.parentElement;panel.insertBefore(root,nav||null);
  if(nav)nav.classList.add('return97')
 }
 return {title,book,configure}
})();

