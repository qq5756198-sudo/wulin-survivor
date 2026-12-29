'use strict';
module.exports=ctx=>{
 const {rep,read,here}=ctx;
 function section(from,to,code){
  const i=ctx.js.indexOf(from),j=ctx.js.indexOf(to,i+from.length);
  if(i<0||j<0||ctx.js.indexOf(from,i+1)!==-1)throw Error('V120.1 '+from);
  ctx.js=ctx.js.slice(0,i)+code+ctx.js.slice(j)
 }
 const boot='bootWulin().catch(window.WLStart.fail);';
 rep(boot,read(here('smooth120.js'))+'\n'+boot);
 rep('window.__wl={version:120,patch:0','window.__wl={version:120,patch:1');
 rep('<span>V120</span>','<span>V120.1</span>');
 rep('武林幸存者　／　V120','武林幸存者　／　V120.1');

 // Frame pacing. Only change the number of pixels painted; leave game time,
 // pointer coordinates, collision, target acquisition and enemy limits alone.
 rep('let W=0,H=0,DPR=1,PX=3','let render120=0,W=0,H=0,DPR=1,PX=3');
 rep("return q==='low'?1:Math.min(2,d||1,Math.max(1,Math.sqrt(4000000/(w*h))))",
 "if(q==='low')return 1;\n const native=Math.min(2,d||1,Math.max(1,Math.sqrt(4000000/(w*h))));\n if(!render120)return native;\n const touch=!!TOUCH?.dev,hard=render120===2;\n const area=touch?(hard?700000:1050000):(hard?2050000:3200000);\n return Math.min(native,hard?1.35:1.75,Math.max(touch?1:.8,Math.sqrt(area/(w*h))))");
 rep('function resize(){if(size119())vignette=null}',"function resize(){if(!size119())return false;vignette=null;return true}");
 rep('for(const c of [lo,lit,em])size(c,lw,lh);',
 "size(lit,lw,lh);\n  if(force){size(lo,lw,lh);size(em,lw,lh)} // density() allocates these once at the final render scale");
 rep('if(c.width!==w||c.height!==h){c.width=w;c.height=h}if(!g.sharp105)', 'if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;if(!g.sharp105)');
 rep('if(lo.width!==w||lo.height!==h){lo.width=w;lo.height=h}', 'if(lo.width!==w)lo.width=w;if(lo.height!==h)lo.height=h');
 rep('if(plane.width!==w||plane.height!==h){plane.width=w;plane.height=h}', 'if(plane.width!==w)plane.width=w;if(plane.height!==h)plane.height=h');
 rep("Perf85.busy||QUAL==='low'?1.6:3.5,Math.sqrt(2850000/(LW*LH))",
 "render120===2?1.25:Perf85.busy||b.hold89>b.time||QUAL==='low'?1.6:render120?2:3.5,Math.sqrt(2850000/(LW*LH))");
 rep('if(b&&Perf85.busy)b.hold89=b.time+2;', 'if(b&&(Perf85.busy||render120))b.hold89=b.time+2;');
 rep("if(Perf85.busy&&!gray)return Perf85.composite();","if((Perf85.busy||render120)&&!gray)return Perf85.composite();");
 rep("if(QUAL!=='low'&&!p.save&&battle.enemies.length<85)","if(QUAL!=='low'&&render120<2&&!p.save&&battle.enemies.length<85)");
 rep('if(!ter||ter.key!==key||w!==ter.w','if(!ter||ter.k!==k||ter.key!==key||w!==ter.w');
 rep('ter={c,items,key,x,y,w,h,kx:','ter={c,items,key,x,y,w,h,k,kx:');
 rep("document.addEventListener('visibilitychange',p.reset);addEventListener('resize',p.reset);",
 "document.addEventListener('visibilitychange',p.reset); // Ground keys include dimensions. Walk poses survive resizing.");
 rep("document.addEventListener('visibilitychange',()=>{ter=null});addEventListener('resize',()=>{ter=null});",
 "document.addEventListener('visibilitychange',()=>{ter=null});");
 rep("const k=name+col+s;let c=icons.get(k);","const k=name+col+s+'/'+DPR;let c=icons.get(k);");
 rep('Field87.reflect();Perf85.tick(now-last);', "if(document.hidden){last=now;requestAnimationFrame(frame);return}\n  let shown=false;\n  Field87.reflect();Smooth120.watch(now-last);Perf85.tick(now-last);");
 rep('if(Perf85.redraw(battle,now))drawBattle();\n    }else drawBackdrop(tt);',
 "if(Perf85.redraw(battle,now)){drawBattle();shown=true}\n    }else if(Smooth120.backdrop(now)){drawBackdrop(tt);shown=true}\n    Smooth120.count(now,shown);");
 section('{let n=0,t0=performance.now(),last=0;const tick=t=>','// 设置面板',"FPSD.style.display='none';\n");
 rep('function tcTick(){','let nextLabels120=0;function tcTick(now=performance.now()){');
 rep('if(show!==_tcShow){_tcShow=show;', 'if(show!==_tcShow){nextLabels120=0;_tcShow=show;');
 rep("if(show){const k=ultK(),u=TC.querySelector('#tcu');","if(show&&now>=nextLabels120){nextLabels120=now+40;const k=ultK(),u=TC.querySelector('#tcu');");
 // Skip only off-camera decorative work. Trails, combat indicators and all
 // pickup logic continue to run. Reuse a draw-order buffer, never sort the sim.
 rep('function drawBattle(){', 'const order120=[];\nfunction drawBattle(){');
 rep('const list=b.enemies.slice();list.push(null);', 'const list=order120;list.length=0;for(const e of b.enemies)list.push(e);list.push(null);');
 rep('}if(b.twin)Weave90.draw(b);','order120.length=0}if(b.twin)Weave90.draw(b);');
 rep('const q=w2l(g.x,g.y);Ground105.gem(LC,g.k,q.x,q.y+Math.sin(t*5+g.x)*1.2);','const q=w2l(g.x,g.y);if(q.x>=-10&&q.x<=LW+10&&q.y>=-10&&q.y<=LH+10)Ground105.gem(LC,g.k,q.x,q.y+Math.sin(t*5+g.x)*1.2);');
 rep('pp=w2l(q.x,q.y);LC.globalAlpha=Math.min(1,k*1.5);', 'pp=w2l(q.x,q.y);if(pp.x< -10||pp.y< -10||pp.x>LW+10||pp.y>LH+10)continue;LC.globalAlpha=Math.min(1,k*1.5);');
 rep('function tTipAt(cx,cy){const cv=document.querySelector(\'canvas\');if(!cv||!T_BOX.length)return null;', 'function tTipAt(cx,cy){if(!cv||!T_BOX.length)return null;');
 rep("addEventListener('mousemove',e=>{if(state!=='battle'){TTIP.style.display='none';return;}tTipShow(tTipAt(e.clientX,e.clientY),e.clientX,e.clientY);});",
 "let hover120=false,mx120=0,my120=0;addEventListener('mousemove',e=>{if(!T_BOX.length&&TTIP.style.display!=='block')return;mx120=e.clientX;my120=e.clientY;if(hover120)return;hover120=true;requestAnimationFrame(()=>{hover120=false;if(state!=='battle'||battle?.paused){TTIP.style.display='none';return}tTipShow(tTipAt(mx120,my120),mx120,my120)})},{passive:true});");
 // The joystick updates its movement vector on every event. Its DOM thumb
 // needs at most one composited change before the next screen refresh.
 rep('let id=null,ox=0,oy=0,radius=40;', 'let id=null,ox=0,oy=0,radius=40,dirty=false,tx=0,ty=0;\n function put(){dirty=false;if(id!==null)kn.style.transform="translate3d("+tx+"px,"+ty+"px,0)"}');
 rep("kn.style.transform='translate('+(dx*k)+'px,'+(dy*k)+'px)';","tx=dx*k;ty=dy*k;if(!dirty){dirty=true;requestAnimationFrame(put)}");
 section('if(SET.roam97){\n   const p=pads119','  st.classList.add(\'act\');move(e);',[
 "const p=pads119(W,H,safe73,SET),r=p.stick/2;",
 "  if(SET.roam97){",
 "   const a=SET.left97?W-safe73.r-p.zone:safe73.l;",
 "   ox=clamp(e.clientX,a+r,a+p.zone-r);oy=clamp(e.clientY,safe73.t+r,H-safe73.b-r);",
 "   st.style.setProperty('--moveX97',ox+'px');st.style.setProperty('--moveY97',oy+'px')",
 "  }else{ox=SET.left97?W-safe73.r-p.mid:safe73.l+p.mid;oy=H-safe73.b-p.stickBottom}",
 "  radius=Math.max(34,Math.min(42,p.stick*.38));",""
 ].join('\n'));
 rep("for(const k of ['size','rise','stick','mid','stickBottom','edge','steal','talent','second','zone']){\n  styles.setProperty('--'+k+'119',p[k]+'px')",
 "for(const k of ['size','rise','stick','mid','stickBottom','edge','steal','talent','second','zone']){\n  const name='--'+k+'119',value=p[k]+'px';if(styles.getPropertyValue?.(name)!==value)styles.setProperty(name,value)");
 rep("const before=W>=H;\n  resize();applyMob();insets73();",
 "const before=W>=H;\n  if(resize()){Smooth120.rest();applyMob()}\n  insets73();");
 rep("addEventListener('resize',()=>{try{fitPanel(UI.firstElementChild);}catch(e){wlErr(e,10)}});","// Resizing is handled by request119, including browser UI and fullscreen changes.");
 rep('settle119=setTimeout(()=>fitDeck105(UI.firstElementChild),90)',
 "settle119=setTimeout(()=>{try{const el=UI.firstElementChild;if(el){fitPanel(el);fitDeck105(el)}}catch(e){wlErr(e,10)}},90)");
 // Short keyboard taps can start and end between the same two frames.
 rep("const keys={};let uiKey=null;","const keys={};let uiKey=null,dash120=null;\nfunction flushDash120(){dash120=null}\naddEventListener('blur',flushDash120);addEventListener('pagehide',flushDash120);document.addEventListener('visibilitychange',flushDash120);");
 rep("keys[e.code]=true; audioInit();","if(!e.repeat&&(e.code==='Space'||e.code==='ShiftLeft'||e.code==='ShiftRight')&&!uiKey&&tcBattleActive()&&!keys.Space&&!keys.ShiftLeft&&!keys.ShiftRight){dash120={b:battle,until:performance.now()+85};if(player)player.needRelease=false}\n  keys[e.code]=true; audioInit();");
 rep("const dashKey=!frozen90&&(keys.Space||keys.ShiftLeft||keys.ShiftRight);","const tap120=dash120?.b===b&&performance.now()<=dash120.until;dash120=null;const dashKey=!frozen90&&(tap120||keys.Space||keys.ShiftLeft||keys.ShiftRight);");
 rep("function showPause(){\n  showPauseBase();","function showPause(){\n  flushDash120();showPauseBase();");
 // Audio lifecycle, transport and suppression of stale asynchronous decodes.
 section('const Sound89=(()=>{','function mzTick(){',read(here('sound120.js')));
 rep('if(!AC||document.hidden)return;\n  if(AC.state', 'if(!AC||Sound89.hidden())return;\n  if(AC.state');
 rep('AC&&!muted&&audioBus()','fxReady120()',5);
 rep('if(!AC||muted||!audioBus())return;', 'if(!fxReady120())return;');
 rep("function musicVol(){if(!SFXG)return;SFXG.gain.value=muted?0:SET.vol;}",
 "function musicVol(){if(!SFXG)return;const a=SFXG.gain,v=muted?0:SET.vol;if(a.v120===v)return;a.v120=v;if(a.setTargetAtTime)a.setTargetAtTime(v,AC.currentTime,.009);else a.value=v;}");
 rep("AC=new (window.AudioContext||window.webkitAudioContext)();",
 "const A=window.AudioContext||window.webkitAudioContext;try{AC=new A({latencyHint:'interactive'})}catch(_){AC=new A()}");
 rep('MUZ.req89===want)return;', 'MUZ.req89?.id===want)return;');
 rep('MUZ.req89=want;\n  muLoad(want).then(()=>{', "const request=MUZ.req89={id:want},owner=AC;\n  muLoad(want).then(()=>{");
 rep("if(MUZ.cur===want&&AC?.state==='running'&&!document.hidden&&!muted&&SET.mus>0&&MUZ.playing!==want)",
 "if(owner===AC&&MUZ.req89===request&&MUZ.cur===want&&Sound89.active()&&!muted&&SET.mus>0&&MUZ.playing!==want&&muWant()===want)");
 rep('if(MUZ.cur!==want)return;\n    if(MUZ.raw)', 'if(owner!==AC||MUZ.req89!==request||MUZ.cur!==want)return;\n    if(MUZ.raw)');
 rep('if(MUZ.req89===want)MUZ.req89=null','if(owner===AC&&MUZ.req89===request)MUZ.req89=null');
 rep("if(MUZ.lru.length<=2)break;", "if(MUZ.lru.length<=(TOUCH.dev?1:2))break;");
 rep("MUZ.g=g;MUZ.playing=id;s.onended=", "MUZ.g=g;MUZ.playing=id;if(TOUCH.dev){for(const k of MUZ.lru)if(k!==id)delete MUZ.buf[k];MUZ.lru=[id]}s.onended=");
 rep("MUSG.gain.setTargetAtTime(vol,AC.currentTime,.16);","MUSG.gain.setTargetAtTime(vol,AC.currentTime,vol===0?.018:.1);");
 rep("const p=muRaw(id).then(ab=>new Promise((res,rej)=>{const q=AC.decodeAudioData",
 "const p=muRaw(id).then(ab=>new Promise((res,rej)=>{if(Sound89.hidden()||muted||!SET.mus||MUZ.cur!==id){res(null);return}const q=AC.decodeAudioData");
 rep('.then(buf=>{MUZ.buf[id]=buf;', '.then(buf=>{if(!buf){delete MUZ.loading[id];return null}MUZ.buf[id]=buf;');
 rep("addEventListener('keydown',e=>{if(e.code==='KeyM')setTimeout(musicVol,0);});","// Audio109 updates both buses when the shortcut is used.");
};
