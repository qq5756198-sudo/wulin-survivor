// V120.1. Render scale is independent of PX, world size, collision and simulation dt.
const Smooth120=(()=>{
 let sample=0,bad=0,weight=0,n=0,stable=0,settling=0;
 let backdropAt=-Infinity,scene=null,menu=null,screen='',lastMode=-1;
 let meter=0,frames=0;
 function clear(){sample=bad=weight=n=0}
 function rest(){
  clear();stable=0;settling=360;backdropAt=-Infinity;frames=meter=0
 }
 function setLevel(next){
  if(render120===next)return;
  render120=next;rest();resize()
 }
 // Require a sustained run of slow frames. Do not react to a single asset load,
 // the tab returning from the background, or a resize animation.
 function watch(ms){
  if(!battle||state!=='battle'||SET.adapt97===false||QUAL==='low'){
   setLevel(0);clear();stable=0;return
  }
  if(battle.paused||battle.scene78||document.hidden||ms<=0||ms>180){rest();return}
  if(settling>0){settling-=ms;return}
  sample+=ms;n++;weight+=Math.min(45,ms);
  if(ms>22)bad++;
  if(sample<540||n<9)return;
  const costly=bad*3>=n&&weight>n*20;
  if(costly){
   stable=0;
   if(render120<2)setLevel(render120+1)
  }else if(bad*10<=n&&weight<n*18.8){
   stable+=sample;
   if(stable>=4600&&render120)setLevel(render120-1)
  }else stable=0;
  clear()
 }
 // Animate the menu at 30 Hz even on 120/144 Hz screens. Never throttle combat,
 // and always draw the very first frame after a scene, tab or size change.
 function backdrop(now){
  const name=Scene105.name,el=UI.firstElementChild,target=W+'x'+H+'@'+DPR;
  const interval=REDUCED?100:1000/30;
  const change=name!==scene||menu!==el||screen!==target||now<backdropAt-interval-1;
  if(!change&&now+.6<backdropAt)return false;
  scene=name;menu=el;screen=target;
  backdropAt=change||now-backdropAt>interval?now+interval:backdropAt+interval;
  return true
 }
 // Count actual presented game frames, not the refresh rate of a separate RAF.
 function count(now,drawn){
  const mode=+!!SET.fps;
  if(lastMode!==mode){lastMode=mode;FPSD.style.display=mode?'block':'none';meter=now;frames=0}
  if(!mode||document.hidden)return;
  if(!meter||now-meter>1500){meter=now;frames=0}
  frames+=+drawn;
  if(now-meter<500)return;
  const f=frames*1000/(now-meter);window.__fps=f;
  let extra='';
  if(battle?.enemies){let live=0;for(const e of battle.enemies)if(!e.dead)live++;extra=' · 敌 '+live}
  FPSD.textContent=Math.round(f)+' FPS · '+({high:'高',mid:'中',low:'低'}[QUAL]||'中')+'画质'+extra;
  meter=now;frames=0
 }
 function reenter(){
  rest();last=performance.now();
  for(const k in keys)keys[k]=false;
  if(!document.hidden)request119()
 }
 document.addEventListener('visibilitychange',reenter);
 addEventListener('pageshow',reenter);
 addEventListener('pagehide',reenter);
 return {watch,rest,backdrop,count}
})();
