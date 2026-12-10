
// ===== v9 场景特殊怪物 + 宝箱 =====
const CHAMPS={
 1:{k:'ch1',n:'熔铁傀儡',d:'残骸里的废铁被虫液粘成了人形，浑身冒火',sc:1.9,r:32,spd:72,ab:['charge','pools'],col:'#ff8a3a',pool:'fire',sh:14},
 2:{k:'ch2',n:'噬地巨眼',d:'啃光这片土地的就是它',sc:3.4,r:38,spd:62,ab:['ring','summon'],col:'#c070ff',fly:16,minion:'swarm',sh:12},
 3:{k:'ch3',n:'腐菌母株',d:'被虫卵寄生的菌语族长老',sc:3.2,r:38,spd:46,ab:['pools','summon'],col:'#80ff60',pool:'spore',minion:'shell',sh:13},
 4:{k:'ch10',n:'暗河蜥人',d:'暗河里的蜥人，被虫液泡成了怪物',sc:1.7,r:30,spd:88,ab:['charge','pools'],col:'#50c0ff',pool:'water',sh:14},
 5:{k:'ch4',n:'劫货虫匪头目',d:'专抢禾星商队的货',sc:3.0,r:34,spd:86,ab:['bombs','charge'],col:'#ffc040',sh:13},
 6:{k:'ch11',n:'峡谷游骑',d:'躲在石头后面放冷箭的游骑',sc:2.6,r:26,spd:90,ab:['spears','bombs'],col:'#ffa050',bc:'#ffc080',keep:240,sh:11},
 7:{k:'ch5',n:'堕化岩甲卫',d:'被虫子占了身子的岩甲族矿工头，皮硬得像石头',sc:1.7,r:38,spd:52,ab:['slam','charge'],col:'#c8c0e0',armor:.6,sh:18},
 8:{k:'ch6',n:'霜裔猎手',d:'冰原上的猎人，枪尖带着寒气',sc:1.9,r:30,spd:96,ab:['spears','blink'],col:'#8ad8ff',bc:'#bfefff',keep:230,sh:12},
 9:{k:'ch12',n:'冰洞尸将',d:'冻在冰洞里的古代战士，被虫子唤醒了',sc:2.0,r:32,spd:55,ab:['slam','summon'],col:'#bfe8ff',armor:.75,minion:'swarm',sh:15},
 10:{k:'ch7',n:'雷蚀机兵',d:'信号塔的电都被它吸走了',sc:1.75,r:34,spd:82,ab:['storm','triple'],col:'#60fff0',sh:15},
 11:{k:'ch13',n:'失控护航机甲',d:'四阶护航舰上的机甲，驾驶员已经不在了',sc:2.6,r:30,spd:70,ab:['ring','charge'],col:'#60c8ff',sh:13},
 12:{k:'ch8',n:'赤鳞佣兵',d:'四阶赤鳞族的逃兵，收了虫族的钱',sc:1.8,r:30,spd:106,ab:['triple','spears'],col:'#ff5040',bc:'#ff8a6a',sh:12},
 13:{k:'ch14',n:'根须傀儡',d:'被母舰根须穿透的尸体，还在走',sc:1.7,r:30,spd:90,ab:['pools','triple'],col:'#c060ff',pool:'acid',sh:14},
 14:{k:'ch9',n:'孵巢祭司',d:'虫巢的守卫，靠卵囊源源不断地造兵',sc:1.9,r:30,spd:60,ab:['orbs','summon'],col:'#a0ff50',minion:'burster',keep:210,sh:12},
};
for(const f in CHAMPS){const c=CHAMPS[f];EVIS[c.k]={w:c.k+'_run',h:c.k+'_hit',d:c.k+'_death',sh:c.sh,col:c.col,fly:c.fly||0};}
const CH_WIND={charge:.75,triple:.5,pools:.6,ring:.6,summon:.8,bombs:.45,slam:.85,spears:.55,blink:.35,storm:.35,orbs:.6};
function spawnChamp(){const b=battle,c=CHAMPS[b.floor];if(!c)return;const p=spawnPos(300),f=DF(b.floor),hp0=Math.round((600+(b.floor-1)*92)/10)*10;
  const e={type:c.k,champ:true,cfg:c,big:true,x:p.x,y:p.y,vx:0,vy:0,kbx:0,kby:0,r:c.r,hp:hp0,maxHp:hp0,spd:c.spd,dmg:14+f*2,adm:16+f*2,xp:25,mass:20,anim:0,flash:0,slowT:0,ang:0,
    act:'walk',actT:2.2,abi:0,sc:c.sc,armor:c.armor,born:b.time,orbCd:0,auraCd:0,dead:false,name:`${c.n} · 场景异种`};
  b.enemies.push(e);b.champ=e;b.hz=b.hz||[];shake(12);sfx('boom');fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);
  msg(`${c.n}出现了！打死它会掉宝箱`,3.4,true);}
function champFrame(e){const c=e.cfg,t=battle.time;let s=SPR[c.k+'_run'],i=Math.floor(e.anim*1.6);
  if(e.act==='wind'){s=SPR[c.k+'_atk'];i=Math.floor((1-e.actT/CH_WIND[e.ab])*s.n*.5);}
  else if(e.act==='exec'){s=SPR[c.k+'_atk'];i=Math.floor(s.n*.5+t*14)%s.n;}
  return [s,clamp(i,0,999)%s.n];}
function champAI(e,dt,d,ux,uy){const b=battle,c=e.cfg,p=player,rage=e.hp<e.maxHp*.4;
  if(rage&&!e.rage){e.rage=true;msg(`${c.n}发狂了！`,2,true);shake(10);}
  const sp=e.spd*(rage?1.25:1);e.actT-=dt;
  if(e.act==='walk'){let tx=ux,ty=uy;if(c.keep){if(d<c.keep*.8){tx=-ux;ty=-uy;}else if(d<c.keep*1.15){tx=-uy;ty=ux;}}
    e.vx+=(tx*sp-e.vx)*Math.min(1,dt*4);e.vy+=(ty*sp-e.vy)*Math.min(1,dt*4);
    if(e.actT<=0){e.ab=c.ab[e.abi++%c.ab.length];e.act='wind';e.actT=CH_WIND[e.ab];e.ax=ux;e.ay=uy;e.cnt=3;champPrep(e);}}
  else if(e.act==='wind'){e.vx*=.85;e.vy*=.85;if(e.ab==='charge'||e.ab==='triple'){e.ax=lerp(e.ax,ux,.08);e.ay=lerp(e.ay,uy,.08);}
    if(e.actT<=0)champExec(e,ux,uy);}
  else if(e.act==='exec'){
    if(e.ab==='charge'||e.ab==='triple'){const l=Math.hypot(e.ax,e.ay)||1,v=e.ab==='charge'?640:760;e.vx=e.ax/l*v;e.vy=e.ay/l*v;
      puff(e.x,e.y,2,c.col,60,3,.3);
      if(c.pool==='fire'&&(e._tr=(e._tr||0)-dt)<=0){e._tr=.07;b.hz.push({k:'pool',x:e.x,y:e.y+8,r:24,t:.6,grow:.6,life:2.4,dmg:e.adm*.6,col:'#ff7a2a'});}}
    else{e.vx*=.8;e.vy*=.8;}
    if(e.actT<=0){if(e.ab==='triple'&&--e.cnt>0){e.act='wind';e.actT=.3;e.ax=ux;e.ay=uy;return;}e.act='walk';e.actT=rand(1.5,2.3)*(rage?.7:1);}}
}
function champPrep(e){const b=battle,p=player,c=e.cfg;
  if(e.ab==='bombs'){for(let i=0;i<4+(e.rage?2:0);i++){const a=rand(0,6.28),r=i?rand(50,130):0;b.hz.push({k:'bomb',sx:e.x,sy:e.y-30,x:p.x+Math.cos(a)*r+p.vx*.5,y:p.y+Math.sin(a)*r+p.vy*.5,r:58,t:-i*.12,land:1.15,dmg:e.adm});}}
  if(e.ab==='storm'){const n=e.rage?8:6;for(let i=0;i<n;i++){const a=rand(0,6.28),r=i?rand(60,170):0;b.hz.push({k:'storm',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:46,t:-i*.11,land:1.0,dmg:e.adm});}}
  if(e.ab==='blink'){puff(e.x,e.y,20,c.col,200,3,.4);}}
function champExec(e,ux,uy){const b=battle,p=player,c=e.cfg,a0=Math.atan2(uy,ux);e.act='exec';e.actT=.35;
  switch(e.ab){
  case 'charge':e.actT=.5;sfx('dash');break;
  case 'triple':e.actT=.26;sfx('dash');break;
  case 'pools':{const col={spore:'#80ff50',water:'#50b0ff',acid:'#c060ff'}[c.pool]||'#ff7a2a';for(let i=0;i<(e.rage?5:3);i++){const a=rand(0,6.28),r=i?rand(70,150):0;b.hz.push({k:'pool',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:50,t:0,grow:.8,life:4,dmg:e.adm*.8,col});}break;}
  case 'ring':{const n=e.rage?24:18;for(let w=0;w<2;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;for(let i=0;i<n;i++){const a=(i+w*.5)/n*Math.PI*2;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(a)*175,vy:Math.sin(a)*175,r:6,dmg:e.adm*.8,life:4.5,boss:true});}},w*380);break;}
  case 'summon':{const n=5+Math.floor(DF(b.floor)/2);for(let i=0;i<n;i++){const a=i/n*6.28;const m=spawnEnemy(c.minion||'swarm',e.x+Math.cos(a)*e.r*1.5,e.y+Math.sin(a)*e.r*1.5);m.born=b.time;}puff(e.x,e.y,24,c.col,220,4,.5);e.actT=.5;break;}
  case 'slam':{shake(14);sfx('boom');fxSpr('dust',e.x,e.y+20,2.4,18);for(let w=0;w<(e.rage?3:2);w++)b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:-w*.45,v:270,R:440,dmg:e.adm,col:c.col});e.actT=.5;break;}
  case 'spears':{for(let w=0;w<(e.rage?3:2);w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const a1=Math.atan2(player.y-e.y,player.x-e.x);for(let i=-2;i<=2;i++){const a=a1+i*.2;b.ebul.push({x:e.x,y:e.y-14,vx:Math.cos(a)*330,vy:Math.sin(a)*330,r:7,dmg:e.adm*.7,life:2.6,cb:c.bc||c.col});}},w*300);break;}
  case 'blink':{const a=rand(0,6.28);e.x=p.x+Math.cos(a)*170;e.y=p.y+Math.sin(a)*170;e.vx=e.vy=0;puff(e.x,e.y,20,c.col,200,3,.4);fxSpr('smoke',e.x,e.y,1.6,18);e.act='walk';e.actT=.35;e.abi=0;break;}
  case 'storm':e.actT=.6;break;
  case 'orbs':{for(let i=0;i<(e.rage?7:5);i++){const a=a0+(i-2)*.5;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:8,dmg:e.adm*.7,life:5,home:1,cb:c.col});}e.actT=.5;break;}
  }}
function updChampFx(dt){const b=battle,p=player;
  if(b.kind==='battle'&&!b.champDone&&!b.won&&b.time>Math.max(8,b.dur*.22)){b.champDone=true;spawnChamp();}
  for(const bl of b.ebul)if(bl.home){const a=Math.atan2(p.y-bl.y,p.x-bl.x),cur=Math.atan2(bl.vy,bl.vx);let da=Math.atan2(Math.sin(a-cur),Math.cos(a-cur));const na=cur+clamp(da,-1.6*dt,1.6*dt),v=Math.hypot(bl.vx,bl.vy);bl.vx=Math.cos(na)*v;bl.vy=Math.sin(na)*v;}
  if(b.hz&&b.hz.length){b.hz=b.hz.filter(h=>{h.t+=dt;if(b.won)return false;const dd=Math.hypot(p.x-h.x,p.y-h.y);
    if(h.k==='pool'){if(h.t>h.grow&&dd<h.r)hurt(Math.round(h.dmg));if(Math.random()<.15)b.parts.push({x:h.x+rand(-h.r,h.r)*.7,y:h.y+rand(-h.r,h.r)*.4,vx:0,vy:-rand(20,50),life:.6,max:.6,size:2,col:h.col});return h.t<h.grow+h.life;}
    if(h.k==='bomb'||h.k==='storm'){if(h.t>=h.land&&!h.done){h.done=true;if(dd<h.r)hurt(Math.round(h.dmg));shake(h.k==='bomb'?7:5);
        if(h.k==='bomb'){fxSpr('boom',h.x,h.y,1.8,22);puff(h.x,h.y,14,'#ffb040',220,3,.4);}else{fxSpr('thunder',h.x,h.y-30,2.2,20);puff(h.x,h.y,10,'#a0fff8',200,2.5,.35);}sfx('boom');}
      return h.t<h.land+.3;}
    if(h.k==='wave'){if(h.t<0)return true;h.r=h.t*h.v;if(!h.hit&&Math.abs(dd-h.r)<18){h.hit=true;hurt(Math.round(h.dmg));}return h.r<h.R;}
    return false;});}
  // 宝箱
  const c=b.chest;if(c&&!c.opened){c.t+=dt;if(c.t>.6&&(Math.hypot(p.x-c.x,p.y-c.y)<40||(b.won&&b.wonT>1.4)))openChest();}
}
function dropChest(e,boss){const b=battle;b.chest={x:e.x,y:e.y+e.r*.6,t:0,opened:false,boss,from:boss?'虫巢母舰':e.cfg.n};
  setTimeout(()=>{if(battle===b&&!b.won)msg('宝箱掉出来了！走过去打开',2.6);},700);}
function chestRewards(boss){const f=DF(battle.floor),out=[];const cr=ri(30,50)+f*8+(boss?60:0);run.crystals+=cr;out.push({seal:sealHtml('晶','alien'),name:`晶石 × ${cr}`,desc:'噬星族体内结出来的晶石，禾二丫最爱收这个',rar:1});
  const pool=[['heal',3],['stat',2],['book',3],['relic',boss?99:2]];const got=new Set();
  for(let n=0;n<(boss?3:2);n++){const left=pool.filter(([k])=>!got.has(k));const k=wpick(left,Math.random());got.add(k);
    if(k==='heal'){const h=Math.round(S.maxHp*.4);run.hp=Math.min(S.maxHp,run.hp+h);out.push({seal:icoSeal('shop_pill','jade','丸'),name:'九花玉露丸',desc:`回复 ${h} 点生命`,rar:2});}
    else if(k==='stat'){const sk=pick(Object.keys(STATS)),s=STATS[sk];s.a();computeStats();out.push({seal:sealHtml(s.ic,''),name:`${s.n}丹`,desc:`服下后 ${s.d}`,rar:2});}
    else if(k==='book'){const un=SKILL_POOL.filter(x=>!run.skills[x]),up=Object.keys(run.skills).filter(x=>x!=='wrench'&&run.skills[x]<SK[x].max);
      if(un.length&&skillCount()<6){const x=pick(un);gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍 · ${SK[x].n}`,desc:`想起来了：${SK[x].n}（${SK[x].k}）`,rar:3});}
      else if(up.length){const x=pick(up),lv=gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍残页 · ${SK[x].n}`,desc:`${SK[x].n} 通到了第 ${lv} 重`,rar:3});}
      else{run.crystals+=60;out.push({seal:sealHtml('晶','alien'),name:'晶石 × 60',desc:'武功都已大成，秘籍换成了晶石',rar:1});}}
    else{const r=gainRelic();if(r)out.push({seal:relicSeal(r),name:RELICS[r].n,desc:RELICS[r].d,rar:4});else out.push({seal:sealHtml('晶','alien'),name:'晶石 × 60',desc:'遗物都收齐了，换成了晶石',rar:1});}}
  computeStats();return out;}
function openChest(){const b=battle,c=b.chest;c.opened=true;c.openT=b.time;b.paused=true;sfx('lv');shake(6);puff(c.x,c.y-10,30,'#ffd070',240,3,.6);
  const items=chestRewards(c.boss);
  const el=setUI(`<div class="panel chestp"><div class="sub" style="letter-spacing:.3em">宝 箱</div><h2>${esc(c.from)}留下的宝箱</h2>
    <div class="cards">${items.map((o,i)=>cardHtml({i,rar:o.rar,seal:o.seal,name:o.name,desc:o.desc})).join('')}</div>
    <div class="row" style="margin-top:18px"><button class="btn" id="ok">收下</button></div></div>`,'dim');
  let done=false;const go=()=>{if(done)return;done=true;resume();};el.querySelector('#ok').addEventListener('click',go);el.querySelectorAll('.card').forEach(c=>c.addEventListener('click',go));uiKey=e=>{if(e.code==='Enter'||e.code==='Space')go();};setTimeout(()=>el.querySelector('#ok').focus(),30);}
// ---- 画面 ----
function drawChest(){const b=battle,c=b.chest,s=SPR.chest;if(!c||!s)return;const q=w2l(c.x,c.y),bob=c.opened?0:Math.round(Math.abs(Math.sin(b.time*3))*-2);
  const drop=c.t<.4?Math.round((1-c.t/.4)*30):0;LC.drawImage(shadowTex(9),q.x-9,q.y-2);drawSpr(LC,s,c.opened?1:0,q.x,q.y+bob-drop,false,1);c._q={x:q.x,y:q.y+bob-drop};}
function drawChestGlow(){const b=battle,c=b.chest;if(!c||!c._q)return;const q=c._q,t=b.time;
  if(!c.opened){glow(q.x,q.y-8,14+Math.sin(t*4)*3,'#ffd070',.55);if(Math.random()<.3)b.parts.push({x:c.x+rand(-14,14),y:c.y+rand(-10,6),vx:0,vy:-rand(30,60),life:.6,max:.6,size:2,col:'#ffe08a'});
    EC.fillStyle='#ffe08a';const y=Math.round(q.y-34+Math.sin(t*5)*2);EC.fillRect(q.x-1,y,3,1);EC.fillRect(q.x,y+1,1,2);}
  else if(t-c.openT<1.2)glow(q.x,q.y-10,30*(1-(t-c.openT)/1.2),'#fff0b0',.8);}
function drawChampAura(){const b=battle,e=b.champ;if(!e||e.dead||!e._q)return;const q=e._q,t=b.time,c=e.cfg;EC.globalAlpha=.55+Math.sin(t*5)*.15;EC.strokeStyle=c.col;EC.lineWidth=1;
  EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,c.sh*1.8+Math.sin(t*4)*2,c.sh*.6,0,0,7);EC.stroke();EC.globalAlpha=1;
  if(Math.random()<.5)b.parts.push({x:e.x+rand(-24,24),y:e.y+rand(-10,24),vx:0,vy:-rand(30,80),life:.7,max:.7,size:rand(2,3),col:c.col});
  if(e.rage)glow(q.x,q.y-20,20,c.col,.25+Math.sin(t*10)*.1);
  const y=Math.round((q.top||q.y-50)-10+Math.sin(t*4)*2);EC.fillStyle=c.col;EC.fillRect(q.x-2,y,5,1);EC.fillRect(q.x-1,y+1,3,1);EC.fillRect(q.x,y+2,1,1);}
// 在世界层（发光、加法混合）画招式预警、地面危险区、弹幕
function drawChampFx(){const b=battle,t=b.time;const e=b.champ;
  if(e&&!e.dead&&e.act==='wind'&&(e.ab==='charge'||e.ab==='triple')){const a=Math.atan2(e.ay,e.ax);ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);ctx.fillStyle=`rgba(255,60,60,${.12+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.strokeStyle='rgba(255,90,70,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.restore();}
  if(e&&!e.dead&&e.act==='wind'&&e.ab==='slam'){const k=1-e.actT/CH_WIND.slam;ctx.strokeStyle=`rgba(255,80,80,${.3+k*.5})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+10,60+k*40,(60+k*40)*.55,0,0,7);ctx.stroke();}
  for(const h of b.hz||[]){
    if(h.k==='pool'){const g=Math.min(1,h.t/h.grow),fade=Math.min(1,(h.grow+h.life-h.t)*2);ctx.globalAlpha=fade;
      if(h.t<h.grow){ctx.strokeStyle='rgba(255,70,70,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.fillStyle='rgba(255,60,60,.12)';ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*g,h.r*.55*g,0,0,7);ctx.fill();}
      else{ctx.fillStyle=h.col;ctx.globalAlpha=fade*(.22+Math.sin(t*6+h.x)*.05);ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.fill();ctx.globalAlpha=fade*.7;ctx.strokeStyle=h.col;ctx.lineWidth=2;ctx.stroke();}
      ctx.globalAlpha=1;}
    else if(h.k==='bomb'||h.k==='storm'){if(h.t<0)continue;const k=Math.min(1,h.t/h.land),col=h.k==='bomb'?'255,140,60':'120,255,240';
      if(!h.done){ctx.strokeStyle=`rgba(${col},${.5+Math.sin(t*20)*.2})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.fillStyle=`rgba(${col},.15)`;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*k,h.r*.55*k,0,0,7);ctx.fill();
        if(h.k==='bomb'){const bx=lerp(h.sx,h.x,k),by=lerp(h.sy,h.y,k)-Math.sin(k*Math.PI)*160;wspr('pj_bomb',t*12,bx,by,1.4,t*8,1);}}
      else if(h.k==='storm'){const a=1-(h.t-h.land)/.3;ctx.strokeStyle=`rgba(200,255,250,${a})`;ctx.lineWidth=5;ctx.beginPath();let x=h.x,y=h.y-420;ctx.moveTo(x,y);while(y<h.y){y+=40;x=h.x+rand(-14,14);ctx.lineTo(x,Math.min(y,h.y));}ctx.stroke();}}
    else if(h.k==='wave'&&h.t>=0){const a=1-h.r/h.R;ctx.strokeStyle=h.col;ctx.globalAlpha=a;ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.55,0,0,7);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.globalAlpha=1;}}
  for(const bl of b.ebul){if(!bl.cb)continue;const a=Math.atan2(bl.vy,bl.vx);ctx.save();ctx.translate(bl.x,bl.y);ctx.rotate(a);ctx.fillStyle=bl.cb;ctx.globalAlpha=.35;ctx.beginPath();ctx.ellipse(-6,0,bl.home?14:20,bl.home?9:6,0,0,7);ctx.fill();
    ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(0,0,bl.home?6:9,bl.home?6:3,0,0,7);ctx.fill();ctx.restore();}}
