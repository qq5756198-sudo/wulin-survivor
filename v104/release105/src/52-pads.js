// ================= V105：右下角的闪、偷、夺 =================
// 三个按钮从头到尾都在。还不能用时，按下去会说清楚差什么
const Pads105=(()=>{
 const box=document.createElement('div');box.id='say105';box.setAttribute('role','status');document.body.appendChild(box);let tm=0;
 function say(h,s){box.textContent='';const b=document.createElement('b'),p=document.createElement('span');b.textContent=h;p.textContent=s;box.append(b,p);box.classList.remove('on');void box.offsetWidth;box.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>box.classList.remove('on'),3200)}
 const hide=()=>{clearTimeout(tm);box.classList.remove('on')};
 // 夺：把偷来的天赋打开
 const use=tUse;tUse=function(){
  const b=battle;if(!b||b.paused||b.won||b.twin?.down===1)return use.apply(this,arguments);
  const T=run.teq&&TAL[run.teq];
  if(!T){say('夺天天赋：还没有','打赢精英或首领后，可以偷走它的一门天赋。有了以后，按这里开启。');return}
  if(T.k==='p'&&b.tOn){say('夺天：'+T.n+'（已开启）',T.pd+'。这一场一直有效。');return}
  const need=TNEED[T.t],have=run.tch||0;
  if(T.k!=='p'&&have<need){say('夺天：'+T.n+'　'+have+'/'+need,T.pd+'。打小怪攒夺天值，攒满再按。');return}
  const r=use.apply(this,arguments);say('夺天：'+T.n,T.pd+(T.k==='p'?'。这一场一直有效。':'。'));return r};
 // 偷：没攒满时说明还差多少
 const u=TC.querySelector('#tcu');if(u)u.addEventListener('pointerdown',()=>{const b=battle;if(!tcBattleActive()||!b||b.surge||ultReady())return;
  const need=run.ultNeed||100,n=Math.floor(Math.min(need,b.ult||0)),w=Math.max(0,Math.ceil(ULT_CD-(run.ultClock||0)));
  say('偷天换日　'+n+'/'+need,(n<need?'还差 '+(need-n)+' 点，打怪就涨。':'')+(w>0?'还要等 '+w+' 秒。':'')+'攒满后按一下，全部武功暴涨 '+ultDur()+' 秒。')});
 return {say,hide}
})();
