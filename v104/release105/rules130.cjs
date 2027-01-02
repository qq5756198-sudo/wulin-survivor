'use strict';
// Last build pass. Fail a build if a previous version changed an integration point.
module.exports=function optimize130(js,html,speed,packs){
 const put=(a,b,n=1)=>{
  const s=js.split(a);
  if(s.length!==n+1)throw Error('V130 anchor '+s.length+' '+a.slice(0,100));
  js=s.join(b)
 };
 const cut=(a,b,v)=>{
  const i=js.indexOf(a),j=js.indexOf(b,i+a.length);
  if(i<0||j<0||js.indexOf(a,i+1)>=0)throw Error('V130 range '+a);
  js=js.slice(0,i)+v+'\n'+js.slice(j)
 };
 put("// 先把用得到的地面贴图备好\nfor(const s of new Set(SCENES.map(s=>s.tile)))Ground105.tile(s);Ground105.tile('tower');Ground105.tile('temple');","// V130 Stage120 and Land117 warm the current map, never all 22 tiles on the title.");
 // Stream a small version of the existing boot screen first. The same nodes stay
 // mounted. Move the rest of the stylesheet tree to the head in a single operation.
 const i=html.indexOf('<style id="base105">'),j=html.indexOf('</head><body>'),q=html.indexOf('<script>\nwindow.WLStart=');
 if(i<0||j<=i||q<=j||html.slice(i,j).replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,'').trim())throw Error('Review page style order');
 const critical='<style id="race130">html,body{margin:0;background:#100b10;color:#ffdda2}#boot{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:500;text-align:center;background:radial-gradient(ellipse at 50% 32%,#351918,#100b10 76%);font:14px system-ui}#boot img{height:clamp(88px,21vh,152px);width:auto;filter:drop-shadow(0 6px 14px #000c)}#boot h1{margin:0 0 6px;font:700 clamp(32px,8vw,58px)/1.7 serif;letter-spacing:.08em}#boot .loadLine{height:6px;width:min(66vw,300px);background:#160e0f;box-shadow:0 0 0 1px #96703c;overflow:hidden}#boot .loadLine b{display:block;width:26%;height:100%;background:#e8bf74;animation:step130 1.5s ease-in-out infinite alternate}@keyframes step130{to{transform:translateX(280%)}}@media(prefers-reduced-motion:reduce){#boot .loadLine b{animation:none}}</style>';
 html=html.slice(0,i)+critical+html.slice(j,q)+
  '<template id="paper130">'+html.slice(i,j)+'</template><script>(function(){var t=document.getElementById("paper130");document.head.appendChild(t.content);t.remove();document.getElementById("race130").remove()})()</script>\n'+html.slice(q);
 // Replace only the game-page bootstrap. The separate art books retain their own loader.
 const pre=html.match(/,l=h\?\[.*?\]:\[.*?\];l\.forEach/);
 if(!pre)throw Error('V130 preload header');
 html=html.replace(pre[0],()=>',l=h?'+JSON.stringify(['front','skin'].map(k=>'art105/pack/'+packs[k][0]))+
  ':["art105/hero-title.webp","art105/bg-title.webp"];l.forEach');
 html=html.replace('rel="preload" as="script" href="./wulin-', 'rel="preload" as="script" fetchpriority="high" href="./wulin-');
 // Don't let CSS start four parallel direct font downloads on script-pack mirrors.
 const faces=html.match(/<style id="base105">((?:@font-face\{[^}]+\})+)/);
 if(!faces)throw Error('V130 font rules');
 html=html.replace(faces[0],'<style id="base105">').replace('</head>',()=>
  '<script>if(!/(^|\\.)githack\\.com$/.test(location.hostname)&&!/[?&]packs=1/.test(location.search)){var wlFont130=document.createElement("style");wlFont130.textContent='+JSON.stringify(faces[1])+';document.head.appendChild(wlFont130)}</script></head>');
 put('version:129,','version:130,',2);
 for(const a of ['<span>V129</span>','武林幸存者　／　V129','武林幸存者　·　V129'])put(a,a.replace('V129','V130'));
 put('const cv=document.getElementById(',speed+'\nconst cv=document.getElementById(');
 put("m.set(n,i);Art105.load(i,'./art105/'+n+'.webp')","m.set(n,i);Speed130.request(i,n)");
 put("Art105.pack('icon').then(vars","Art105.pack('front').then(vars");
 put("const s=document.createElement('script');s.async=true;s.src='./art105/pack/'","const s=document.createElement('script');s.async=true;if(['icon','face','font','kai'].includes(k))s.fetchPriority='low';s.src='./art105/pack/'");
 put('function unpack(k){','async function unpack(k){');
 put('for(const f in o){let a;', 'let batch130=0;for(const f in o){if(++batch130%22===0)await new Promise(r=>setTimeout(r,0));let a;');
 put('await script(k,n);unpack(k);return','await script(k,n);await unpack(k);return');
 cut('// ================= V105：开场等图、之后在后台补图','// ================= V105：主角骨骼贴图','');
 cut('async function bootWulin(){','// 《地球不卖》三线。',[
  'async function bootWulin(){',
  " const motionID=new URLSearchParams(location.search).get('motion');",
  " const motion=motionID!==null&&/^\\d{1,3}$/.test(motionID)&&+motionID<144;",
  ' const direct=landDemo117||demo116||labMode98||motion;',
  ' if(direct){await Promise.all([Speed130.front(),Speed130.prepare()])}else await Speed130.front();',
  ' if(landDemo117)Land117.gallery();else if(demo116)Voyage116.preview();else if(preview115)startRunBase();else showTitle();',
  ' if(motion)openGallery74(+motionID);',
  ' last=performance.now();requestAnimationFrame(frame);window.WLStart.done();Speed130.visible();',
  ' if(!direct)Speed130.afterPaint();',
  '}'].join('\n'));
 put('function startRun(...a){','function startRun(...a){Speed130.warm();');
 put('function showMap(...a){','function showMap(...a){\n  if(Speed130.wait(()=>showMap(...a)))return;');
 put("x.addEventListener('click',fn);row.insertBefore", "x.addEventListener('click',/^(?:gallery74|cdx|resume97|re[2345])$/.test(id)?function(e){if(!Speed130.wait(()=>fn.call(this,e)))fn.call(this,e)}:fn);row.insertBefore");
 put("if(e.repeat&&uiKey)return;","if(Speed130.stopping){if(e.code==='Enter'||e.code==='Space')Speed130.retry();e.preventDefault();return}if(e.repeat&&uiKey)return;");
 put('function frame(now){\n  if(document.hidden)', 'function frame(now){\n  if(Speed130.diagnostic)Speed130.tick(now);\n  if(battle&&Speed130.blocked)Speed130.wait(()=>{});\n  if(document.hidden||Speed130.stopping)');
 put('window.__wl={version:130,patch:0,','window.__wl={version:130,patch:0,get loading(){return Speed130.times},');
 // All 135 enemy codes already use Art74 or Actors100. Keep frame counts, dimensions,
 // anchors, role aliases and a real drawable fallback for callers outside combat.
 const entry=js.match(/^const SPRITE_DATA=(\{.*\});$/m);
 if(!entry)throw Error('SPRITE_DATA');
 const data=JSON.parse(entry[1]);let count=0;
 for(const [key,v] of Object.entries(data)){
  if(!/_(?:run|walk|idle|hit|death|cast|atk|fly|shield)$/.test(key)||/^(?:hero|fx|ico|pj|pr)_/.test(key))continue;
  delete v.src;v.rig130=true;count++
 }
 if(count!==352)throw Error('Review sprite roles before changing the atlas '+count);
 put(entry[0],'const SPRITE_DATA='+JSON.stringify(data)+';');
 put("const entries=Object.entries(SPRITE_DATA).filter(([k])=>k[0]!=='_');",
  "const entries=Object.entries(SPRITE_DATA).filter(([k,v])=>{if(v.rig130){Art74.register(k,v);return false}return k[0]!=='_'});");
 put('start+=48){','start+=12){');
 put('entries.slice(start,start+48).map(decode)','entries.slice(start,start+12).map(decode)');
 put('if(start%96===0)await new Promise(r=>setTimeout(r,0));','if(start+12<entries.length)await new Promise(r=>setTimeout(r,0));');
 put('if(!s||SPR[nk+suf])continue;','if(!s||SPR[nk+suf])continue;\n    if(s.rig130){const v=SPRITE_DATA[nk+suf]={...SPRITE_DATA[bk+suf]};Art74.register(nk+suf,v);continue}');
 put('if(!s||!s.fr||s._ol)continue;','if(!s||s.rig130||!s.fr||s._ol)continue;');
 put('if(!s||s.id72||','if(!s||s.rig130||s.id72||');
 cut('  // First encounters and the bestiary use CSS spritesheets.','  portrait();if(!HERO_FC)', '  // Art74 owns both the bestiary and first-encounter icons.');
 put('src:icon(id),n:1,fw:120,fh:120','get src(){return icon(id)},n:1,fw:120,fh:120');
 put('if(icons.has(id))return icons.get(id);',"if(!ready)return '';if(icons.has(id))return icons.get(id);");
 put(' function setupIcons(){',[
  ' function register(key,v){',
  "  const stem=key.slice(0,key.lastIndexOf('_')).replace(/^bodr$/,'bod');",
  "  const id=roles.get(stem)??rivals.get(stem)??bySprite.get(key)??bySprite.get(stem+'_run')??bySprite.get(stem+'_walk')??bySprite.get(stem+'_fly');",
  "  if(id==null)throw Error('未登记的角色 '+key);",
  '  const frames=[];',
  '  for(let i=0;i<v.n;i++)Object.defineProperty(frames,i,{enumerable:true,configurable:true,get(){',
  "   const c=mk(v.fw,v.fh),g=c.getContext('2d');",
  '   if(!ready)return c;',
  '   const draw=()=>paint(g,id,v.ax,v.ay,Math.min(v.fw,v.fh)*.95,false,i*.12,i*.8,.8,0,0,0,0,1);',
  "   draw();c.addEventListener('contextrestored',draw);Object.defineProperty(frames,i,{value:c});return c",
  '  }});',
  '  SPR[key]={...v,fr:frames,_w:null,actor130:id}',
  ' }',
  ' function setupIcons(){'].join('\n'));
 put('return {dot80,actors,idOf,draw,release','return {register,dot80,actors,idOf,draw,release');
 // Keep the order of every pair and RNG call. The grid never outlives its arena.
 put('const G=new Map(),cs=48,stride85=', 'const {G,free:pool130}=Speed130.grid(b),cs=48,stride85=');
 put('if(!c)G.set(k,c=[]);','if(!c)G.set(k,c=pool130.pop()||[]);');
 cut('  // 粒子\n  b.parts=b.parts.filter(q=>','  if(b.stamp){b.stamp.life-=dt;',[
  '  // 只压紧展示队列，不重排敌人、掉落物或子弹。',
  '  Speed130.age(b.parts,dt,1);Speed130.age(b.nums,dt,2);Speed130.age(b.decals,dt);',
  '  Speed130.age(b.ghosts,dt);Speed130.age(b.flashes,dt);for(const e of b.enemies)if(e.sq>0)e.sq-=dt;',
  '  Speed130.age(b.msgs,dt);'].join('\n'));
 // Never approximate a windup or an active attack. Keep old walk frames alive for reuse.
 put("budget=8;p.save=save||QUAL==='low';","p.save=save||QUAL==='low';budget=p.save||render120?3:6;");
 put('if(poses.size>=216)poses.delete(poses.keys().next().value);',[
  'if(poses.size>=216){const old=poses.keys().next().value;c=poses.get(old);poses.delete(old);',
  '         const q=c.getContext("2d");if(q.reset)q.reset();else c.width=96',
  '       }'].join('\n'));
 put('c=mk(96,96);const a=c.getContext("2d"),v=step*Math.PI/6;',[
  "if(!c){c=mk(96,96);c.addEventListener('contextrestored',()=>{if(poses.get(c.pose130)===c)poses.delete(c.pose130)})}",
  '       c.pose130=key;const a=c.getContext("2d"),v=step*Math.PI/6;'].join('\n'));
 put("c.addEventListener('contextrestored',()=>poses.delete(key));",'');
 // Avoid synchronising the two canvases as often on healthy devices. Context, focus,
 // visibility and failed probe paths still force fast recovery.
 put('nextCheck=now+1500;', 'nextCheck=now+(SC.isContextLost?4700:1500);');
 put('if(ok){bad=0;return}', 'if(ok){bad=0;if(hd.isContextLost)next=now+4300;return}');
 // Cache color ramps independently of the bounded effect texture cache.
 put('const cache=new Map();let bytes=0;const CAP=26e6;', 'const cache=new Map(),pal130=new Map();let bytes=0;const CAP=26e6;');
 put('if(k){try{const R=ramp(k).map(hx),L=new Uint8Array(768),st=[0,.4,.75,1],ink=', 'if(k){try{const ink=');
 put('for(let i=0;i<256;i++){const v=ink?', "const pkey=k+(ink?'|ink':'|lit');let L=pal130.get(pkey);if(!L){L=new Uint8Array(768);const R=ramp(k).map(hx),st=[0,.4,.75,1];for(let i=0;i<256;i++){const v=ink?");
 put('L[i*3+2]=q[2]}','L[i*3+2]=q[2]}if(pal130.size>=96)pal130.delete(pal130.keys().next().value);pal130.set(pkey,L)}');
 put("let sample=0,bad=0,weight=0,n=0,stable=0,settling=0;","let sample=0,bad=0,weight=0,n=0,stable=0,settling=0,stalls130=0;");
 put("clear();stable=0;settling=360;backdropAt=-Infinity;frames=meter=0","clear();stalls130=0;stable=0;settling=360;backdropAt=-Infinity;frames=meter=0");
 put("setLevel(0);clear();stable=0;return","setLevel(0);clear();stalls130=0;stable=0;return");
 put("if(battle.paused||battle.scene78||document.hidden||ms<=0||ms>180){rest();return}","if(battle.paused||battle.scene78||document.hidden||!(ms>0)||ms>2400){rest();return}\n  // A single slow upload or tab wake is harmless. Sustained stalls formerly reset\n  // both samplers forever on slow WebViews. Change backing stores, never world units.\n  if(ms>=80){\n   if(++stalls130>=3){stable=0;clear();if(render120!==2)setLevel(2);return}\n   if(ms>180){clear();stable=0;return}\n  }else stalls130=0;");
 put("const area=touch?(hard?700000:1050000):(hard?2050000:3200000);","const area=touch?(hard?520000:1050000):(hard?1120000:2850000);");
 put("Math.max(touch?1:.8,Math.sqrt(area/(w*h)))","Math.max(touch?1:hard?.7:.85,Math.sqrt(area/(w*h)))");
 put("p.save=save||QUAL==='low';budget=p.save||render120?3:6;","p.save=save||render120===2||QUAL==='low';budget=p.save||render120?3:6;");
 put("const pad=72,k=Math.max(1,Math.min(PX*DPR,2.5,Math.sqrt(2600000/((w+144)*(h+144)))));","const pad=72,k=render120===2||QUAL==='low'?1:Math.max(1,Math.min(PX*DPR,render120?1.65:2.5,Math.sqrt(2600000/((w+144)*(h+144)))));");
 put("if(Speed130.diagnostic)Speed130.tick(now);","const measured130=Speed130.diagnostic?performance.now():0;");
 put("Smooth120.count(now,shown);","Smooth120.count(now,shown);if(Speed130.diagnostic)Speed130.tick(now,shown,performance.now()-measured130);");
 put("function reenter(){\n  rest();last=performance.now();","function reenter(){\n  rest();Speed130.resetMeter();last=performance.now();");
 return {js,html}
};
