// V120. Keep the V116 world grid, art and light definitions. Test modes change
// only drawing in the isolated atlas, never the run or its random sequence.
const Stage120=(()=>{
 const {min,max,sin,cos,abs,PI,floor}=Math;
 const views=[['116','旧景 116'],['119','现景 119'],['120','优化 120']];
 const prefer=landDemo117?new URLSearchParams(location.search).get('look'):'120';
 let mode=views.some(([k])=>k===prefer)?prefer:'120';
 const select=n=>{if(landDemo117&&views.some(([k])=>k===n))mode=n;return mode};
 const temple=id=>id>=35&&id<=52;
 const taskKeys=['gun','court','cages','archive','hold','convoy','guards','white','shadow'];
 const alt={54:17,55:26,56:23,57:14,58:14,59:24,61:34,62:34,63:24};
 // Landmark clusters for places with no separate early-game art. Keep them
 // beyond the fighter's feet. These are not pickups or extra collisions.
 const variants={
  53:[4,[['hut',0,-89,1.3],['lantern',-39,-74,1.2],['lantern',39,-74,1.2],['sacks',102,65],['barrel',-112,46]]],
  54:[17,[['wreck2',-156,-39,1.22],['fire',-99,-17],['vent',142,50],['hull',118,62],['brazier',134,-75]]],
  55:[26,[['mast',-164,26,1.35],['hull',-127,44],['crystal',-100,-68,1.3],['wreck2',142,-29],['pylon',164,77]]],
  56:[22,[['cage',-144,-35,1.35],['cage',-99,-32],['cage',128,78,1.3],['ruin',145,-45],['lamp',-106,46]]],
  57:[13,[['eggP',-178,-54,1.8],['egg',-146,-60,1.4],['tendril',-157,88,1.7],['pod',156,88,1.4],['tendril',172,-63,2],['egg',141,-69,1.4]]],
  58:[11,[['console2',-170,-48,1.5],['console2',170,-48,1.5],['holo',0,-104,1.25],['lamp',-171,76],['lamp',171,76]]],
  59:[24,[['cart',-198,-75],['cage',-160,-94],['flagR',178,-90],['flagR',-196,110],['cart',189,115,1.3]]],
  60:[9,[['hull',-114,-60,1.3],['crate2',-88,-53,1.3],['lamp',-94,60],['lamp',94,60],['console2',111,-62,1.3]]],
  61:[28,[['pod',-188,-75,1.8],['pod',-152,-96,1.25],['pod',191,110,1.65],['console2',178,-97],['tendril',-198,117,1.7]]],
  62:[34,[['stand',-121,-116],['stand',121,-116],['flagR',-206,-48],['flagR',206,-48],['holo',0,-122,1.4]]],
  63:[22,[['console2',-175,-86],['console2',175,-86],['holo',0,-125,1.5],['pylon',190,86],['pylon',-190,86]]],
  64:[3,[['arch',-125,-34,1.65],['stalag',-161,-44],['ruin',140,67,1.4],['wpool',95,64,1.5]]],
  65:[4,[['cart',-120,52,1.25],['barrel',-89,58],['mast',116,-44,1.72],['hull',135,-28],['lantern',77,-25]]]
 };
 // Preserve the original islands of detail, shifting the closest props away
 // from the spawn and keeping negative space through the centre.
 const first=[
  ['wreck',-127,-34,1.13],['fire',-176,-21,.96],['debris',-72,-25,1.03],
  ['crate2',-85,65],['hull',121,67,1.12],['debris',100,76],['debris',133,-67,.85]
 ];
 const mine=[['arch',-126,-24,1.57],['ore1',-90,-12,1.28],['ore2',-155,-11,1.36],['tallrock',-172,-43],['crystal',-81,-33,1.25],['cart',120,67,1.12],['ore3',143,72],['crystal',129,-51,1.32]];
 const palettes={};
 function original(p){
  const i=p.id;
  if(mode==='116'&&alt[i]!=null)return SCENES[alt[i]];
  return SCENES[i]||SCENES[variants[i]?.[0]??0]
 }
 function recipe(p){
  if(mode!=='120')return original(p);
  if(palettes[p.id])return palettes[p.id];
  const base=original(p),o=variants[p.id];
  const lm=(o?o[1]:p.id===0?first:p.id===6?mine:base.lm).map(([k,x,y,s=1])=>{
   const m=PROPS105.m[k];
   if(!m)return [k,x,y,s];
   // Origin is the foot, not the centre of the sprite.
   if(abs(x)<48+m[4]*s*.5&&y>-55&&y-m[5]*s<35){
    if(y< -31)y=-60;else if(abs(x)<32&&y>0)y=42+m[5]*s;
    else x=(x<0?-1:1)*(51+m[4]*s*.5)
   }
   return [k,x,y,s]
  });
  const sc={...base,lm,id120:p.id,n:p.name,tile:o?p.tile:base.tile,polish120:true};
  return palettes[p.id]=sc
 }
 function daisColor(p){
  const id=p.id;if(id<44)return Act84.cfg[id-35];
  const i=Chapter98.tasks[taskKeys[id-44]][4],c=Act84.cfg[i];
  return id===51?{hi:'#ffdc76',lo:'#53233f'}:id===52?{hi:'#cfa8ff',lo:c.lo}:c
 }
 const material=p=>temple(p.id)?(p.id>=44?'temple':'tower'):recipe(p).tile;
 const sheet=p=>mode==='119'?Floor118.sheet(p):Ground105.tile(material(p));
 const warm=p=>{sheet(p);if(mode==='119')Ground105.tile(p.tile)};
 function tint(p,elite){
  if(mode==='119')return {amb:'#ede9ff',tint:'rgba(10,8,24,.03)'};
  if(temple(p.id))return {amb:'#e3dff5',tint:'transparent'};
  const sc=recipe(p);
  return {amb:sc.amb,tint:elite?(mode==='116'?'rgba(120,10,30,.12)':'rgba(89,17,36,.065)'):sc.tint}
 }
 // Wear beside the mine entrance, double grooves ending at the abandoned
 // cart, and short streaks behind the hull. Only painted on cache misses.
 function traces(g,sc,x,y){
  const id=sc.id120;
  if(![0,6,10,20].includes(id))return;
  g.save();g.translate(x,y);g.lineCap='round';g.lineJoin='round';
  function stroke(a,b,c,d,e,f,w,ink){
   g.strokeStyle=ink;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke()
  }
  if(id===6||id===20){
   if(id===20){g.scale(-1,-1);g.translate(-10,-36)}
   for(const y of [-5,5]){
    stroke(120,66+y,179,69+y,237,119+y,2.4,'#09091773');
    stroke(121,65+y,179,68+y,227,111+y,.8,'#9786af59')
   }
  }else{
   for(let i=0;i<4;i++){
    const y=-45+i*4;
    stroke(-153,y,-216,y-13,-260-17*hash(i,2),y-43,1.8+i*.8,'#110c118c');
    stroke(-158,y+2,-224,y-16,-259,y-43,.8,'#d0784742')
   }
  }
  g.restore()
 }
 function tower(g,p,c,x,y,w,h){
  const G=Ground105,id=p.id;
  G.fill(g,material(p),x-w/2,y-h/2,w,h);
  G.mood({amb:c.lo},g,x,y,w,h);
  g.globalCompositeOperation='soft-light';g.globalAlpha=.3;g.fillStyle=c.lo;g.fillRect(0,0,w,h);
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  G.dais(g,w/2-x,h/2-y,266,.72,c.hi,c.lo);
  if(mode==='120'){
   // Shallow inlays in the original stone, level with its outer groove.
   g.save();g.translate(w/2-x,h/2-y);g.scale(1,.72);
   const count=[8,6,3,4,3,2,12,3,5,4,3,3,3,12,4,4,7,2][id-35];
   for(let i=0;i<count;i++){
    g.save();g.rotate(i*2*PI/count);
    g.beginPath();g.arc(0,0,231,-PI/2-.082,-PI/2+.082);g.strokeStyle='#080916a3';g.lineWidth=5;g.stroke();
    g.strokeStyle=c.hi;g.globalAlpha=.27;g.lineWidth=1.2;g.stroke();g.restore()
   }
   g.restore()
  }
  g.fillStyle='rgba(9,8,18,.06)';g.fillRect(0,0,w,h)
 }
 function paint(g,p,x,y,w,h,c){
  g.save();
  try{
   g.globalAlpha=1;g.globalCompositeOperation='source-over';
   g.fillStyle='#15121e';g.fillRect(0,0,w,h);
   if(mode==='119'){Floor118.paint(g,p,x,y,w,h,Ground105.fill,Ground105.prop);return []}
   if(temple(p.id)){tower(g,p,c||daisColor(p),x,y,w,h);return []}
   const sc=recipe(p);
   if(!ok105(sheet(p))||!ok105(img105('props'))){
    Ground105.fill(g,sc.tile,x-w/2,y-h/2,w,h);return []
   }
   return terrain85(sc,g,x,y,w,h)
  }finally{g.restore()}
 }
 // Keep the old centre clear. Objective lights sit in the stonework rather
 // than adding another full-size circle under the playable warning areas.
 function live(g,b,p,x=CX,y=CY,w=LW,h=LH){
  if(mode==='119'){if(b)Floor118.live(g,b,p);return}
  if(mode!=='120'||!temple(p.id))return;
  const id=p.id,s=b?.a84,z=b?.a98;
  g.save();g.translate(w/2-x,h/2-y);
  const night=id===51&&z?.phase>=3;
  if(id===51&&z){
   g.globalAlpha=night?.28:min(.205,(z.stolen||0)*.03);
   g.fillStyle='#100d24';g.fillRect(x-w/2,y-h/2,w,h);g.globalAlpha=1
  }
  g.scale(1,.72);
  const n=({39:3,42:3,43:5,48:12,51:7})[id];
  if(n){
   const done=({39:s?.cores,42:s?.locks,43:s?.opened,48:floor(z?.braced||0)})[id]||0;
   for(let i=0;i<n;i++){
    g.save();g.rotate(i*2*PI/n);
    const dim=id===51&&(night||z?.suns?.[i]?.got);
    g.fillStyle=dim?'#100e20bb':id===51?'#ffde86c4':i<done?'#7bebdbc9':'#87849c5c';
    g.beginPath();g.moveTo(-5,-231);g.lineTo(0,-239);g.lineTo(5,-231);g.lineTo(0,-223);g.closePath();g.fill();g.restore()
   }
  }
  g.restore()
 }
 // Variations in speed and depth are stable. Drawing never advances gameplay RNG.
 const drift=Array.from({length:124},(_,i)=>({x:hash(i,113),y:hash(45,i),d:.68+hash(i,8)*.6,s:hash(98,i)*2*PI}));
 const wrap=(a,n)=>a-floor(a/n)*n;
 const lateWeather=['motes','drip','ash','firefly','drip','snow','rise','ash','motes','ash','motes','drip','motes','spore','dust','motes','ash','snow'];
 function air(b,t,g=EC,w=LW,h=LH,x=CX,y=CY,p=Land117.here(b)){
  if(mode==='119'||REDUCED||Perf85.busy||!(w>0&&h>0))return;
  const late=temple(p.id),sc=late?null:recipe(p);
  const weather=late?lateWeather[p.id-35]:sc.wx,o=WX[weather]||WX.motes;
  const sparse=QUAL==='low'||SET.soft97||b?.enemies?.length>42;
  const intensity=mode==='116'?1:late?.28:.57;
  const n=min(drift.length,Math.round(o.n*min(1.45,max(.42,w*h/144000))*intensity*(sparse?.42:1)));
  const glints=o.gl||weather==='firefly';
  g.save();g.fillStyle=o.col;
  for(let i=0;i<n;i++){
   const e=drift[i],d=e.d,r=e.s+t*.86;
   const u=wrap(e.x*w-x*.29*d+t*o.vx*d+sin(r)*(o.sway||0),w);
   const v=wrap(e.y*h-y*.26*d+t*o.vy*d,h);
   const a=o.a*(o.blink?max(0,sin(r)):1)*(.74+.23*cos(r))*(mode==='116'?.95:.72);
   if(a<.018)continue;
   g.globalAlpha=a;
   if(o.len){g.fillRect(u,v,weather==='dust'?3.4:1,weather==='dust'?.78:min(4,o.len*d))}
   else if(glints&&e.d>1&&!sparse){g.drawImage(lightTex(o.col),u-2.2,v-2.2,4.4,4.4)}
   else{const size=d>1?1.35:.9;g.fillRect(u,v,size,size)}
  }
  if(o.emb||mode==='116'){
   g.fillStyle=o.emb?sc?.ember||p.color:'#dbd4ef';
   for(let i=0;i<(sparse?4:late?6:mode==='116'?24:10);i++){
    const e=drift[120-i];
    g.globalAlpha=.2+.16*cos(e.s+t);
    g.fillRect(wrap(e.x*w-x*.18+sin(e.s+t)*5,w),wrap(e.y*h-y*.18-t*9*e.d,h),1,1)
   }
  }
  g.restore()
 }
 // Static gallery uses the same painter, crop and character rig. No game
 // globals (camera, canvas, random, timers, run) are changed by this sample.
 function sample(g,p,w,h){
  const G=Ground105,items=paint(g,p,0,0,w,h);
  const th=tint(p,false),x=w*.5,y=h*.5;
  g.save();g.fillStyle=th.tint;g.fillRect(0,0,w,h);
  live(g,null,p,0,0,w,h);
  const light=layerCanvas(Math.ceil(w),Math.ceil(h)),a=light.getContext('2d');
  a.fillStyle=th.amb;a.fillRect(0,0,w,h);a.globalCompositeOperation='lighter';
  function pool(x,y,r,col,alpha){a.globalAlpha=alpha;a.drawImage(lightTex(col),x-r,y-r,r*2,r*2)}
  pool(x,y-14,100,'#ffcf96',.95);pool(x,y-4,26,'#ffffff',.35);
  for(const d of items){
   const L=d.def?.L;if(L)pool(d.x,d.y-min(d.h*.5,20),L[1],L[0],L[2]);
   if(d.type==='crystal')pool(d.x,d.y-8,36,'#9a6ae0',.7);
   if(d.type==='debris')pool(d.x,d.y-4,40,'#ff8a3a',.55)
  }
  g.globalCompositeOperation='multiply';g.drawImage(light,0,0);
  g.globalCompositeOperation='lighter';
  for(const d of items){
   if(!d.def?.G)continue;
   const burn=['fire','camp','wreckfire'].includes(d.def.G);
   const a=d.x+(d.def.G==='wreckfire'?d.w*.32:0),b=d.y-(d.def.gy?d.def.gy*d.s:d.h*.5),r=burn?15:8;
   g.globalAlpha=burn?.55:.32;g.drawImage(lightTex(burn?'#ff9839':d.def.gc||p.color),a-r,b-r,2*r,2*r)
  }
  g.globalAlpha=1;air(null,1.28,g,w,h,0,0,p);
  g.globalCompositeOperation='source-over';
  if(HERO105?.ready&&g.canvas?.width>0){
   g.drawImage(G.softTex(),x-19,y+8,38,12);
   Hero76.paint(g,x,y+15,56,false,1.28,0,0,0,-1,0)
  }
  g.restore()
 }
 function controls(){
  return '<div class="views120" role="group" aria-label="比较战场画面">'+views.map(([k,label])=>'<button type="button" data-look="'+k+'" aria-pressed="'+(mode===k)+'">'+label+'</button>').join('')+'</div>'
 }
 function visible(d){
  if(d.x< -65||d.y< -40||d.x>LW+65||d.y>LH+d.h+25)return false;
  if(mode!=='120'||!player)return true;
  // Stop foreground sparks from passing over the player or the active shrine.
  const px=player.x/WU-CX+LW*.5,py=player.y/WU-CY+LH*.5;
  if(abs(px-d.x)<d.w*.45+16&&abs(py-(d.y-d.h*.5))<d.h*.5+24)return false;
  const o=battle?.shr89||battle?.shr?.[0];
  if(!o||o.done)return true;
  const near=v=>abs(v.x/WU-CX+LW*.5-d.x)<30&&abs(v.y/WU-CY+LH*.5-d.y)<35;
  return !near(o)&&(!o.other||!near(o.other))
 }
 return {get mode(){return mode},visible,select,controls,paint,live,recipe,tint,air,traces,sheet,warm,sample,material}
})();
