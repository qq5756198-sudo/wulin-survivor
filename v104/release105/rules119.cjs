'use strict';
module.exports=ctx=>{
 const {rep,read,here}=ctx;
 const section=(from,to,next)=>{
  const i=ctx.js.indexOf(from),j=ctx.js.indexOf(to,i+from.length);
  if(i<0||j<0||ctx.js.indexOf(from,i+1)!==-1)throw Error('V119 段落不匹配 '+from);
  ctx.js=ctx.js.slice(0,i)+next+ctx.js.slice(j)
 };
 // Initial layout comes before vignette, settings and touch setup. Only handle
 // subsequent browser events once per animation frame.
 section('function resize(){DPR=Math.min','const rand=(a,b)',"function resize(){if(size119())vignette=null}\n");
 rep("addEventListener('resize',resize);resize();","size119(true);");
 section('// 手机上的画面比例：像素放大倍数','// 触屏时把',`function mobPX(){if(TOUCH.dev)resize()}
addEventListener('resize',request119);
addEventListener('orientationchange',orientation119);
`);
 section('function goFull(){const d=document.documentElement;','// ---------- 小屏排版',"function goFull(){full119()}\n\n");
 rep("addEventListener('resize',()=>qualDPR());setTimeout(qualDPR,0);","qualDPR();");
 rep("for(const e of ['resize','orientationchange','pageshow','fullscreenchange'])addEventListener(e,()=>{requestAnimationFrame(insets73)});",
     "for(const e of ['pageshow','fullscreenchange','webkitfullscreenchange'])addEventListener(e,request119);");
 rep("window.visualViewport.addEventListener('resize',insets73);","window.visualViewport.addEventListener('resize',request119);");
 rep("safe73[k]=parseFloat(s['padding'+p])||0;","safe73[k]=parseFloat(s['padding'+p])||0;\n controls119();");
 rep("doc.classList.toggle('quiet97',!!SET.soft97);","doc.classList.toggle('quiet97',!!SET.soft97);if(TOUCH.dev)controls119();");
 rep("addEventListener('resize',()=>setTimeout(()=>fitDeck105(UI.firstElementChild),80));","// fitDeck105 is scheduled by request119.");
 // The pause button works with keyboard, mouse or touch. Holding the stick
 // while a second finger presses a skill still releases each finger separately.
 rep("if(!TOUCH.dev)return false;\n if(e.target?.closest?.('#tc button'))return true;",
     "if(e.target?.closest?.('#tc button'))return true;\n if(!TOUCH.dev)return false;");
 rep("if(SET.roam97){st.style.setProperty('--moveX97',clamp(e.clientX,47,W-47)+'px');st.style.setProperty('--moveY97',clamp(e.clientY,47,H-47)+'px')}",`if(SET.roam97){
   const p=pads119(W,H,safe73,SET),r=p.stick/2;
   const a=safe73.l+(SET.left97?W-safe73.l-safe73.r-p.zone:0);
   st.style.setProperty('--moveX97',clamp(e.clientX,a+r,a+p.zone-r)+'px');
   st.style.setProperty('--moveY97',clamp(e.clientY,safe73.t+r,H-safe73.b-r)+'px');
   st.classList.add('act')
  }`);
 rep("const btn=TC.querySelector('#tcp');","const btn=TC.querySelector('#tcp');btn.title='暂停（Esc）';btn.setAttribute('aria-keyshortcuts','Escape P');");
 rep('const b=battle,show=TOUCH.dev&&tcBattleActive()&&!UI.querySelector(\'.panel,.dlg,.card,.tk\');',`const b=battle,active=!!(b&&tcBattleActive()&&(!UI.firstElementChild||!UI.querySelector('.panel,.dlg,.card,.tk,.pg105,.vnlayer')));
  const show=TOUCH.dev&&active,desk=active&&!TOUCH.dev;
  if(desk!==_desk119){_desk119=desk;TC.classList.toggle('desk119',desk)}
  `.trim());
 rep('let _tcShow=null;', 'let _tcShow=null,_desk119=false,_charge119=-1;');
 rep("u.style.setProperty('--k',(k*100).toFixed(0)+'%');","const pc=Math.round(k*100);if(pc!==_charge119){_charge119=pc;u.style.setProperty('--k',pc+'%')}");
 rep("if(Elite114.modern())return put(mob73tal,Elite114.display(b).label);","if(Elite114.modern())return;");
 rep("if(show){const k=ultK(),u=TC.querySelector('#tcu');tcLabels73(b,k);","if(show){const k=ultK(),u=TC.querySelector('#tcu');tcLabels73(b,k);if(Elite114.modern())Elite114.pad(TC.querySelector('#tcq'),b);");
 rep("setInterval(()=>{if(Elite114.modern())return Elite114.pad(q,battle);","setInterval(()=>{if(!_tcShow||Elite114.modern())return;q.pad119=null;");
 const boot='bootWulin().catch(window.WLStart.fail);';
 rep(boot,read(here('viewport119.js'))+'\n'+boot);
};
