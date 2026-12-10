// ================= v29：战场神坛和机关（每场随机 1–3 个） =================
const SHR={
 stele:{n:'武林碑',d:'站在碑前 3 秒，得一份本场加成',col:'#ffd23c',spr:['stele','hpillar','pylon']},
 beacon:{n:'挑衅信标',d:'碰一下：立刻引来一大群敌人，这场打赢多拿 60 晶石',col:'#ff5a5a',spr:['lamp','dish','holo']},
 pod:{n:'议会补给舱',d:'贴着它撬 2.5 秒才开，里面有补给',col:'#7fe8c4',spr:['crate2','pod','cont']},
 scroll:{n:'残缺秘籍',d:'捡了才知道：多半能让一门武功 +1 重，也可能走火入魔',col:'#c9a8ff',spr:[]},
 spring:{n:'灵泉',d:'站在里面持续回血，泉水会用完',col:'#60d8ff',spr:['wpool','goo','wpool']},
 cluster:{n:'外星晶簇',d:'碰一下拿一把晶石，但会惊动周围的虫子',col:'#c070ff',spr:['crystal','egg','crystal']},
 trap:{n:'暗器机关',d:'踩上去连炸三圈，把敌人引过去再踩',col:'#ff9a3c',spr:[]}};
const SHR_K=Object.keys(SHR);
function shrSkin(k){const s=SHR[k].spr;if(!s.length)return null;const b=battle,i=run.act===2?2:(sceneIdx(b.floor)%2);return s[Math.min(i,s.length-1)];}
function shrSpawn(){const b=battle,p=player;if(!b||b.kind==='boss'||b.shr)return;b.shr=[];
  const n=Math.random()<.4?1:Math.random()<.67?2:3,ks=shuffle(SHR_K.slice()).slice(0,n);
  ks.forEach((k,i)=>{const a=rand(0,6.28),d=rand(360,720);b.shr.push({k,x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d*.7,t:0,done:false,left:k==='spring'?.35:0,uses:k==='trap'?3:1,cd:0,born:b.time});});
  const names=ks.map(k=>SHR[k].n).join('、');note(`场上出现了：${names}`,'#ffe08a');}
const STELE_BUFF=[['伤害 +25%（本场）',b=>{b.shDmg=1.25;}],['移速 +20%（本场）',b=>{b.shSpd=1;computeStats();}],['回复 30% 生命',()=>healPct(.3)],['偷天换日：斩杀 +30，运气 +20 秒',b=>{b.ult=Math.min(run.ultNeed||100,(b.ult||0)+30);run.ultClock=Math.min(ULT_CD,(run.ultClock||0)+20);}]];
function shrRing(o,R,n){const b=battle;b.parts.push({ring:true,x:o.x,y:o.y,r:10,R,life:.35,max:.35,col:'rgba(255,170,80,'});
  for(const e of b.enemies)if(!e.dead&&e.charmT<=0&&Math.hypot(e.x-o.x,e.y-o.y)<R)dmgEnemy(e,(40+DF(b.floor)*9)*(e.big?.5:1),e.x-o.x,e.y-o.y,260);shake(5);sfx('boom');}
function updShr(dt){const b=battle,p=player;if(!b||b.won)return;if(!b.shr&&b.kind!=='boss'&&b.time>2.5)shrSpawn();if(!b.shr)return;
  for(const o of b.shr){if(o.done)continue;const d=Math.hypot(p.x-o.x,p.y-o.y);o.cd-=dt;
    if(o.k==='stele'){if(d<70){o.t+=dt;if(o.t>=3){o.done=true;const bf=pick(STELE_BUFF);bf[1](b);note(`武林碑：${bf[0]}`,'#ffd23c');stampFx('碑');puff(o.x,o.y-20,24,'#ffd23c',200,3,.6);}}else o.t=Math.max(0,o.t-dt*.5);}
    else if(o.k==='beacon'){if(d<50){o.done=true;b.shBeacon=1;const n=14+Math.floor(DF(b.floor)*1.2);for(let i=0;i<n;i++){const a=i/n*6.28;const e=spawnEnemy(pick(['swarm','swarm','shell','spitter']),p.x+Math.cos(a)*440,p.y+Math.sin(a)*330);e.born=b.time;}
      note('挑衅信标响了！敌人涌过来，打赢多拿 60 晶石','#ff5a5a');dm(['【赤鳞】他自己按了信标？','【赌坊】这人疯了','【禾星】大哥嫌怪少！'],3);shake(8);}}
    else if(o.k==='pod'){if(d<60){o.t+=dt;if(o.t>=2.5){o.done=true;const r=Math.random();
        if(r<.4){b.crystals=(b.crystals||0)+40;run.crystals+=0;note('补给舱：40 晶石（结算时到手）','#7fe8c4');}
        else if(r<.75){healPct(.25);note('补给舱：疗伤针，回复 25% 生命','#7fe8c4');}
        else{b.ult=Math.min(run.ultNeed||100,(b.ult||0)+30);note('补给舱：能量罐，偷天换日斩杀 +30','#7fe8c4');}
        puff(o.x,o.y-10,18,'#7fe8c4',220,3,.5);sfx('lv');}}else o.t=Math.max(0,o.t-dt);}
    else if(o.k==='scroll'){if(d<44){o.done=true;const ups=Object.keys(run.skills).filter(k=>run.skills[k]<SK[k].max);
        if(ups.length&&Math.random()<.65){const k=pick(ups);run.skills[k]++;if(window.qInc)qInc('scroll',1,true);computeStats();note(`残缺秘籍：${SK[k].n} +1 重（${run.skills[k]} 重）`,'#c9a8ff');addNum(p.x,p.y-40,SK[k].n+' +1',true);sfx('lv');}
        else{const v=Math.round(S.maxHp*.15);run.hp=Math.max(1,run.hp-v);addNum(p.x,p.y-40,'走火入魔',true);note(`残缺秘籍是假的！走火入魔，-${v} 生命`,'#ff6a6a');shake(6);}}}
    else if(o.k==='spring'){if(d<70&&o.left>0&&run.hp<S.maxHp){const h=Math.min(o.left,.06*dt);o.left-=h;run.hp=Math.min(S.maxHp,run.hp+S.maxHp*h);if(Math.random()<.3)puff(p.x,p.y,1,'#60d8ff',60,2,.4);}if(o.left<=0){o.done=true;note('灵泉干了','#60d8ff');}}
    else if(o.k==='cluster'){if(d<50){o.done=true;const v=ri(30,50);b.crystals=(b.crystals||0)+v;note(`外星晶簇：+${v} 晶石（结算时到手），惊动了虫群！`,'#c070ff');
      for(let i=0;i<8;i++){const a=rand(0,6.28),e=spawnEnemy('swarm',o.x+Math.cos(a)*160,o.y+Math.sin(a)*120);e.born=b.time;}puff(o.x,o.y-10,20,'#c070ff',220,3,.5);}}
    else if(o.k==='trap'){if(d<40&&o.cd<=0){o.cd=6;o.uses--;if(window.qInc)qInc('trap');for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!b.won)shrRing(o,120+i*70,i);},i*380);if(o.uses<=0)o.done=true;note('暗器机关：三连爆！','#ff9a3c');}}}}
function drawShrLo(){const b=battle;if(!b||!b.shr)return;for(const o of b.shr){if(o.done&&o.k!=='trap'&&o.k!=='stele')continue;const q=w2l(o.x,o.y);o._q=q;
  const sk=shrSkin(o.k),im=sk&&propImg(sk);
  if(o.k==='trap'){LC.strokeStyle=o.done?'#4a3a30':'#ff9a3c';LC.lineWidth=1;LC.beginPath();LC.ellipse(q.x+.5,q.y+.5,14,6,0,0,7);LC.stroke();LC.fillStyle=o.done?'#2a2020':'#5a3010';LC.fillRect(q.x-6,q.y-2,12,4);continue;}
  if(o.k==='scroll'){const bob=Math.round(Math.sin(b.time*3)*1.5);LC.drawImage(shadowTex(5),q.x-5,q.y-1);LC.fillStyle='#d8c8a0';LC.fillRect(q.x-5,q.y-10+bob,10,7);LC.fillStyle='#8a6a40';LC.fillRect(q.x-6,q.y-10+bob,1,7);LC.fillRect(q.x+5,q.y-10+bob,1,7);LC.fillStyle='#5a4a8a';LC.fillRect(q.x-3,q.y-8+bob,6,1);LC.fillRect(q.x-3,q.y-6+bob,4,1);continue;}
  if(o.k==='spring'){LC.fillStyle=`rgba(80,200,255,${.25+o.left})`;LC.beginPath();LC.ellipse(q.x,q.y,22,9,0,0,7);LC.fill();}
  if(im){LC.drawImage(shadowTex(9),q.x-9,q.y-2);LC.globalAlpha=o.done?.45:1;LC.drawImage(im,Math.round(q.x-im.width/2),Math.round(q.y-im.height));LC.globalAlpha=1;}}}
function drawShrGlow(){const b=battle;if(!b||!b.shr)return;for(const o of b.shr){if(o.done||!o._q)continue;const q=o._q,c=SHR[o.k].col;
  glow(q.x,q.y-10,12+Math.sin(b.time*4+o.x)*3,c,.5);if(o.k==='stele'||o.k==='pod'){EC.strokeStyle=c;EC.globalAlpha=.6;EC.beginPath();EC.ellipse(q.x+.5,q.y+.5,o.k==='stele'?35:30,o.k==='stele'?14:12,0,0,7);EC.stroke();EC.globalAlpha=1;}}}
function drawShrHud(){const b=battle;if(!b||!b.shr||state!=='battle')return;const F=hudF();
  for(const o of b.shr){if(o.done)continue;const S0=SHR[o.k],q=w2l(o.x,o.y),x=q.x*PX,y=q.y*PX;
    if(x>-40&&x<W+40&&y>-40&&y<H+40){let t=S0.n;if(o.k==='stele'&&o.t>0)t+=` ${o.t.toFixed(1)}/3`;if(o.k==='pod'&&o.t>0)t+=` 撬开 ${Math.round(o.t/2.5*100)}%`;if(o.k==='spring')t+=` ${Math.round(o.left/.35*100)}%`;
      txt(t,x,y-(o.k==='scroll'||o.k==='trap'?24:58)*PX/ (PX>2?1.5:1),F,S0.col,'center');}
    else edgeArrow(o.x,o.y,S0.n,S0.col);}}
{const _l=drawV12Lo;drawV12Lo=function(){_l();try{drawShrLo();}catch(_){}};}
{const _g=drawV12Glow;drawV12Glow=function(){_g();try{drawShrGlow();}catch(_){}};}
{const _h=drawHUD12;drawHUD12=function(){_h();try{drawShrHud();}catch(_){}};}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{updShr(dt);}catch(e){console.error(e);}};}
{const _d=dmgMulV12;dmgMulV12=function(){const m=_d.apply(this,arguments);return battle&&battle.shDmg?m*battle.shDmg:m;};}
{const _c=computeStats;computeStats=function(){const r=_c.apply(this,arguments);if(battle&&battle.shSpd&&S)S.speed*=1.2;return r;};}
{const _w=winBattle;winBattle=function(){const b=battle;if(b&&!b.won&&b.shBeacon){b.crystals=(b.crystals||0)+60;}return _w.apply(this,arguments);};}
