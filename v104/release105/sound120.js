// V120.1. Keep a single context and music source across app switches. A user
// gesture can retry immediately after an OS or browser autoplay interruption.
const Sound89=(()=>{
 let wired=null,pending=null,attempt=-Infinity,away=false,sleeping=null;
 const hidden=()=>away||document.hidden;
 function active(){return AC?.state==='running'&&!hidden()}
 function restore(ctx){
  if(ctx!==AC||!active())return;
  pending=null;attempt=-Infinity;
  if(audioBus()){musicVol();mzTick();Audio109.render()}
 }
 function wake(gesture=false,release=false){
  if(hidden())return;
  try{
   if(AC?.state==='closed'){
    if(!gesture)return;
    AC=SFXG=MUSG=NOISE=null;
    MUZ.cur=MUZ.playing=MUZ.src=MUZ.g=MUZ.volume89=MUZ.req89=null;
    MUZ.wait89=0
   }
   if(!AC&&gesture)audioInit();
   const ctx=AC;if(!ctx)return;
   if(wired!==ctx){
    wired=ctx;pending=null;attempt=-Infinity;
    ctx.addEventListener?.('statechange',()=>{
     if(ctx!==AC)return;
     if(hidden()){if(ctx.state==='running')sleep();return}
     if(ctx.state==='running')restore(ctx);
     else if(ctx.state!=='closed')wake();
     Audio109.render()
    })
   }
   if(ctx.state==='running'){if(!SFXG)restore(ctx);return}
   const t=performance.now();
   if(!gesture&&t-attempt<1400)return;
   if(pending&&t-attempt<(gesture?55:1400)&&!(release&&!pending.release))return;
   attempt=t;
   const token={release};pending=token;
   let task;
   try{task=ctx.resume()}catch(_){pending=null;return}
   if(ctx.state==='running')restore(ctx);
   Promise.resolve(task).then(()=>{
    if(pending!==token||AC!==ctx)return;
    pending=null;
    if(hidden())sleep();else restore(ctx)
   },()=>{if(pending===token)pending=null})
  }catch(err){wlErr(err,'sound120')}
 }
 function sleep(){
  const ctx=AC;
  if(!ctx||ctx.state!=='running'||sleeping===ctx)return;
  const done=()=>{if(sleeping===ctx)sleeping=null;if(ctx===AC&&!hidden()){attempt=-Infinity;wake()}};
  sleeping=ctx;
  try{Promise.resolve(ctx.suspend()).then(done,done)}catch(_){done()}
 }
 function enter(){away=false;attempt=-Infinity;if(!document.hidden)wake()}
 function leave(){away=true;pending=null;sleep()}
 for(const ev of ['pointerdown','pointerup','touchend','keydown','click']){
  addEventListener(ev,e=>{
   if(e.repeat||active()&&SFXG||e.target?.closest?.('[data-audio109]'))return;
   wake(true,ev==="pointerup"||ev==="touchend")
  },{capture:true,passive:true})
 }
 addEventListener('focus',()=>wake());
 addEventListener('pagehide',leave);addEventListener('pageshow',enter);
 document.addEventListener('visibilitychange',()=>document.hidden?leave():enter());
 document.addEventListener('freeze',leave);document.addEventListener('resume',enter);
 return {wake,active,hidden,enter,leave}
})();
function fxReady120(){
 return !!(SET.vol&&!muted&&Sound89.active()&&audioBus())
}
