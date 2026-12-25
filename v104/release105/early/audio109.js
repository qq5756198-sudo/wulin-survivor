// 按钮的文字反映游戏音频状态。设备的系统音量、静音开关不由游戏改动。
const Audio109=(()=>{
 let target=null;
 function action(){
  if(muted||(!SET.vol&&!SET.mus)||AC?.state!=='running')return 'open';
  return SET.mus&&MUZ.fail>0&&MUZ.cur&&MUZ.cur!==MUZ.playing?'retry':'mute'
 }
 function label(){
  if(muted)return '游戏已静音';
  if(!SET.mus&&!SET.vol)return '音乐和音效音量均为零';
  if(!window.AudioContext&&!window.webkitAudioContext)return '当前浏览器不支持游戏音频';
  if(AC?.state!=='running')return '点按开启声音';
  if(!SET.mus)return '音乐音量为零';
  if(action()==='retry')return '配乐未加载，正在重试';
  if(!MUZ.src||MUZ.cur!==MUZ.playing)return '音乐加载中';
  return SET.vol?'音乐播放中':'音乐播放中，音效已关闭'
 }
 function render(){
  if(!target)return;
  const {button,status}=target;
  if(!button.isConnected){target=null;return}
  const a=action(),text=label();
  if(button.dataset.action!==a){
   button.dataset.action=a;
   const t=a==='mute'?'静音':a==='retry'?'重试音乐':'开启声音';
   button.querySelector('span').textContent=t;
   button.setAttribute('aria-label',t)
  }
  if(button.title!==text)button.title=text;
  if(status&&status.textContent!==text)status.textContent=text;
 }
 function change(a){
  if(a==='mute')muted=true;
  else{
   muted=false;
   if(!SET.vol&&!SET.mus){
    SET.vol=.8;SET.mus=.5;setSave();
    for(const [id,v] of [['svol',80],['smus',50]]){const el=document.getElementById(id);if(el)el.value=String(v)}
   }
   if(a==='retry')MUZ.wait89=0;
   Sound89.wake(true)
  }
  musicVol();mzTick();render()
 }
 function mount(root,settings=false){
  if(!root?.querySelector||!root.appendChild)return;
  if(root.querySelector('.snd109')?.classList?.contains?.('snd109'))return;
  const wrap=document.createElement('div');wrap.className='snd109';
  if(settings){wrap.classList.add('setrow');wrap.dataset.pg='1'}
  wrap.innerHTML=(settings?'<span role="status" id="snd109state"></span>':'')+
    '<button type="button" class="snd109button" data-audio109="1"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path class="wave" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="cross" d="m16 9 6 6m0-6-6 6"/></svg><span></span></button>';
  root.appendChild(wrap);
  const button=wrap.querySelector('button');
  target={button,status:settings?wrap.querySelector('#snd109state'):null};
  button.addEventListener('click',e=>{e.stopPropagation();change(button.dataset.action)});
  render();
  if(settings){
   for(const id of ['svol','smus']){
    const input=root.querySelector('#'+id);if(!input)continue;
    input.setAttribute('aria-label',id==='smus'?'音乐音量':'音效音量');
    input.addEventListener('input',()=>{
     if(+input.value>0)muted=false;
     Sound89.wake(true);musicVol();mzTick();render()
    })
   }
  }
 }
 setInterval(render,350);
 return {mount,change,render}
})();
