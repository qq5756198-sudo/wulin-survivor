
// ===== v11：随机场景、5 种地图事件、20 个奇遇、15 件外星遗物、8 门新武功 =====
// ---- 场景每局随机：第 1 层迫降、最后一层母舰核心不变，中间打乱 ----
function sceneOrder(){const mid=[];for(let i=1;i<SCENES.length-1;i++)mid.push(i);return [0,...shuffle(mid),SCENES.length-1];}
function sceneIdx(f){f=Math.max(1,f||1);const o=run&&run.scenes;if(o&&o[f-1]!=null)return o[f-1];return ((f-1)%SCENES.length+SCENES.length)%SCENES.length;}
function sceneOf(f){return SCENES[sceneIdx(f)];}

// ---- 15 件外星遗物 ----
Object.assign(RELICS,{
  chonghou:{n:'虫后晶核',ic:'核',d:'击杀敌人时 6% 几率回复 3 生命',lore:'噬星族虫后体内结出的晶核，摸上去是温的，还在跳。'},
  yanjiaxin:{n:'岩甲护心石',ic:'岩',d:'护甲 +3，移速 -5%',lore:'岩甲族成年礼上发的护心石。他们说，戴上它的人就是石头做的兄弟。'},
  baonang:{n:'菌语孢囊',ic:'孢',d:'敌人死亡时 15% 几率炸出孢子，伤到周围的敌人',lore:'菌语族大婶塞给你的“小零食”，千万别打开吃。'},
  yiyan:{n:'万相义眼',ic:'眼',d:'暴击率 +8%，拾取范围 +25%',lore:'万相议长的探针残骸里抠出来的眼睛。装上之后，敌人的破绽会发光。'},
  suanpan:{n:'禾星算盘',ic:'算',d:'晶石获取 +25%，商队和黑市便宜 10%',lore:'禾二丫的传家宝，珠子是陨石磨的。她说借你，要算利息。'},
  tongxing:{n:'舰队通行证',ic:'证',d:'每场战斗开始时无敌 3 秒',lore:'四阶护航舰队的通行证。上面写着：持证者为“非战斗人员”。'},
  xinbiao:{n:'虫巢信标',ic:'标',d:'对精英、首领和场景霸主伤害 +20%',lore:'噬星族用来呼叫母舰的信标。反过来用，能听见它们的心跳。'},
  yinli:{n:'引力碎片',ic:'引',d:'武功范围 +12%',lore:'一块会把灰尘吸成一圈的黑石头。五阶文明拿它当镇纸。'},
  xiangwei:{n:'相位推进器',ic:'推',d:'移速 +10%，闪避冷却 -15%',lore:'从坠毁的侦察艇上拆下来的。绑在靴子上，一步能迈出半个身位。'},
  liaoya:{n:'噬星族骨刺',ic:'刺',d:'伤害 +12%，但受到的伤害 +2',lore:'精英虫子身上掰下来的骨刺。越用越嗜血。'},
  dianchi:{n:'等离子电池',ic:'电',d:'武功冷却 -10%',lore:'四阶战舰的备用电池。接在经脉上……别问为什么能接。'},
  xingsui:{n:'星髓药剂',ic:'髓',d:'生命上限 +30',lore:'六阶文明的军用药剂。说明书上写着“三阶生物禁用”。'},
  yinxin:{n:'反物质引信',ic:'信',d:'暴击伤害 +50%',lore:'一枚没炸的引信。暴击的时候，它会轻轻地“嗒”一声。'},
  nitai:{n:'拟态外壳',ic:'壳',d:'每场战斗一次：受到致命伤害时留 1 生命，并无敌 2 秒',lore:'镜像生物蜕下的壳，会替主人死一次。'},
  youti:{n:'虫巢幼体',ic:'幼',d:'每 7 秒向四周放出一圈震波',lore:'你从虫卵里抱出来的小东西。它认你当妈。'},
});
const ALIEN_RELICS=['chonghou','yanjiaxin','baonang','yiyan','suanpan','tongxing','xinbiao','yinli','xiangwei','liaoya','dianchi','xingsui','yinxin','nitai','youti','xingtu'];
function gainAlien(){const pool=ALIEN_RELICS.filter(r=>!R(r));return gainRelic(pool.length?pick(pool):'');}
function alienMsg(pre){const g=gainAlien();return g?`${pre}${RELICS[g].n}。${RELICS[g].lore}`:'外星遗物你都收齐了，换成了 60 晶石。';}
function applyV11(){
  if(R('yanjiaxin')){S.armor+=3;S.speed*=.95;}
  if(R('yiyan')){S.crit+=.08;S.magnet*=1.25;}
  if(R('suanpan'))S.crystalMul*=1.25;
  if(R('xinbiao'))S.bossMul*=1.2;
  if(R('yinli'))S.area*=1.12;
  if(R('xiangwei')){S.speed*=1.1;S.dashCd*=.85;}
  if(R('liaoya')){S.dmg*=1.12;S.armor-=2;}
  if(R('dianchi'))S.cd=Math.max(.45,S.cd*.9);
  if(R('xingsui'))S.maxHp+=30;
  if(R('yinxin'))S.critMul+=.5;
  const tl=L('taiji');if(tl)S.armor+=tl>=5?3:tl>=3?2:1;
}
function relicOnKill(e,noDrop){const b=battle;if(noDrop||!b)return;
  if(R('chonghou')&&Math.random()<.06){run.hp=Math.min(S.maxHp,run.hp+3);addNum(player.x,player.y-40,'+3',false);}
  if(R('baonang')&&!e.big&&Math.random()<.15)(b.spores||(b.spores=[])).push({x:e.x,y:e.y});}
function nitaiSave(){const b=battle;if(!R('nitai')||b.nitaiUsed)return false;b.nitaiUsed=true;run.hp=1;player.inv=2;msg('拟态外壳替你挡下了致命一击',2.5,true);
  puff(player.x,player.y-10,24,'#30c8e0',220,3,.6);b.parts.push({ring:true,x:player.x,y:player.y,r:8,R:120,life:.4,max:.4,col:'rgba(80,220,255,'});return true;}

// ---- 8 门新武功 ----
Object.assign(SK,{
  yiyang:{n:'一阳指',ic:'一',k:'外功',max:5,seal:'gold',from:'一灯大师',
    d:['指尖射出一道纯阳指劲，贯穿一条线上的所有敌人','指劲更强','点得更快','一次点出两指','一阳大成：指劲贯穿全场，伤害大增']},
  liumai:{n:'六脉神剑',ic:'六',k:'外功',max:5,seal:'jade',from:'段誉',
    d:['向前方扇形射出三道无形剑气，可穿透一个敌人','四道剑气','剑气更利','五道剑气','六脉齐发：六道剑气，射得更快']},
  taiji:{n:'太极拳',ic:'太',k:'内功',max:5,seal:'ink',from:'张三丰',
    d:['护甲 +1。每隔几秒画一个太极圈，把身边的敌人推开、敌方弹丸化掉','圈更大，推得更远','护甲 +2，画圈更快','化掉的弹丸改为反弹回去伤敌','太极大成：护甲 +3，圈更大更狠']},
  zhemei:{n:'天山折梅手',ic:'梅',k:'外功',max:5,seal:'jade',from:'虚竹',
    d:['朝身边的敌人快速连抓三下','抓得更快','每下伤害更高','连抓四下','折梅大成：连抓五下，范围更大']},
  bangfa:{n:'打狗棒法',ic:'棒',k:'外功',max:5,seal:'jade',from:'洪七公',
    d:['绕身横扫一圈棒影，打退所有贴身的敌人','棒影更大','出棒更快','横扫两圈','天下无狗：横扫三圈，击退极强']},
  jiuyin:{n:'九阴白骨爪',ic:'爪',k:'外功',max:5,seal:'ink',from:'梅超风',
    d:['隔空一爪抓向生命最多的敌人，造成重伤','抓得更狠','每抓中一次回复 2 生命','一次抓两个','白骨大成：一次抓三个，伤害大增']},
  xixing:{n:'吸星大法',ic:'吸',k:'内功',max:5,seal:'ink',from:'任我行',
    d:['每隔一会吸取身边三个敌人的生命，化为己用','吸四个','吸得更多','范围更大，吸六个','吸星大成：吸八个，回血翻倍']},
  anran:{n:'黯然销魂掌',ic:'黯',k:'外功',max:5,seal:'gold',from:'杨过',
    d:['在敌群最密处拍下一记巨大掌印。生命越低，掌力越强','掌印更大','掌力更强','出掌更快','黯然大成：一次拍下两掌']},
});
SKILL_POOL.push('yiyang','liumai','taiji','zhemei','bangfa','jiuyin','xixing','anran');
COMBOS.push(['yiyang','liumai','段氏指剑'],['taiji','zhemei','以柔克刚'],['jiuyin','xixing','阴风吸髓'],['bangfa','anran','棒掌双绝']);

// 新招式的绘制对象
function segDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1;let t=((px-x1)*dx+(py-y1)*dy)/l2;t=clamp(t,0,1);return Math.hypot(px-x1-dx*t,py-y1-dy*t);}
function A_beam(o){o.kind='beam';o.t=0;o.hit=false;o.x2=o.x0+Math.cos(o.ang)*o.len;o.y2=o.y0+Math.sin(o.ang)*o.len;o.x=(o.x0+o.x2)/2;o.y=(o.y0+o.y2)/2;o.lc=o.col;o.lr=30;
  o.u=dt=>{o.t+=dt;o.la=1-o.t/o.life;if(!o.hit){o.hit=true;for(const e of battle.enemies){if(e.dead)continue;if(segDist(e.x,e.y,o.x0,o.y0,o.x2,o.y2)<o.w+e.r){dmgEnemy(e,o.dmg,Math.cos(o.ang),Math.sin(o.ang),90);puff(e.x,e.y-6,3,o.col,120,2,.3);}}}
    return o.t<o.life;};
  o.d=()=>{const k=o.t/o.life;ctx.save();ctx.lineCap='round';ctx.globalAlpha=(1-k)*.45;ctx.strokeStyle=o.col;ctx.lineWidth=o.w*2.2*(1-k*.5);ctx.beginPath();ctx.moveTo(o.x0,o.y0);ctx.lineTo(o.x2,o.y2);ctx.stroke();
    ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle=o.core;ctx.lineWidth=Math.max(2,o.w*.6*(1-k));ctx.beginPath();ctx.moveTo(o.x0,o.y0);ctx.lineTo(o.x2,o.y2);ctx.stroke();
    ctx.fillStyle=o.core;ctx.beginPath();ctx.arc(o.x0,o.y0,o.w*(1-k)+2,0,7);ctx.fill();ctx.restore();};
  return o;}
function A_qi(o){o.kind='qi';o.t=0;o.hit=new Set();o.lc='#9affe0';o.lr=12;
  o.u=dt=>{o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;
    for(const e of battle.enemies){if(e.dead||o.hit.has(e))continue;if(Math.hypot(e.x-o.x,e.y-o.y)<e.r+8){o.hit.add(e);dmgEnemy(e,o.dmg,o.vx,o.vy,70);if(o.hit.size>o.pierce)return false;}}
    return o.t<o.life;};
  o.d=()=>{const a=Math.atan2(o.vy,o.vx),L0=46,al=Math.min(1,(o.life-o.t)*6);ctx.save();ctx.translate(o.x,o.y);ctx.rotate(a);ctx.globalAlpha=al*.35;ctx.fillStyle='#60ffd0';
    ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-L0,-5);ctx.lineTo(-L0,5);ctx.closePath();ctx.fill();ctx.globalAlpha=al;ctx.fillStyle='#f0fff8';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-L0*.8,-1.6);ctx.lineTo(-L0*.8,1.6);ctx.closePath();ctx.fill();ctx.restore();};
  return o;}
function A_taiji(o){o.kind='taiji';o.t=0;o.lc='#d8d0ff';o.lr=40;
  o.u=dt=>{o.t+=dt;o.x=player.x;o.y=player.y;o.la=1-o.t/o.life;return o.t<o.life;};
  o.d=()=>{const k=o.t/o.life,r=o.R*(.35+.65*Math.min(1,k*3)),al=Math.min(1,(1-k)*2);ctx.save();ctx.translate(o.x,o.y+8);ctx.scale(1,.6);ctx.rotate(o.t*6);ctx.globalAlpha=al*.16;
    ctx.fillStyle='#14121c';ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,Math.PI/2);ctx.arc(0,r/2,r/2,Math.PI/2,-Math.PI/2,true);ctx.arc(0,-r/2,r/2,Math.PI/2,-Math.PI/2);ctx.fill();
    ctx.fillStyle='#f3ecd8';ctx.beginPath();ctx.arc(0,0,r,Math.PI/2,-Math.PI/2);ctx.arc(0,-r/2,r/2,-Math.PI/2,Math.PI/2,true);ctx.arc(0,r/2,r/2,-Math.PI/2,Math.PI/2);ctx.fill();
    ctx.globalAlpha=al*.75;ctx.strokeStyle='#c8b8ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.globalAlpha=al*.5;ctx.beginPath();ctx.arc(0,0,r*.5,o.t*9,o.t*9+2.4);ctx.stroke();ctx.restore();};
  return o;}
function A_line(o){o.kind='line';o.t=0;o.lc=o.col;o.lr=14;
  o.u=dt=>{o.t+=dt;o.x=o.e.x;o.y=o.e.y;o.la=1-o.t/o.life;return o.t<o.life;};
  o.d=()=>{const k=o.t/o.life;ctx.save();ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle=o.col;ctx.lineWidth=o.w||3;ctx.setLineDash([6,5]);ctx.lineDashOffset=-o.t*80;ctx.beginPath();ctx.moveTo(o.e.x,o.e.y-8);
    const mx=(o.e.x+player.x)/2,my=(o.e.y+player.y)/2-30;ctx.quadraticCurveTo(mx,my,player.x,player.y-14);ctx.stroke();ctx.restore();
    if(Math.random()<.5){const f=Math.random();battle.parts.push({x:o.e.x+(player.x-o.e.x)*f,y:o.e.y+(player.y-o.e.y)*f-10,vx:(player.x-o.e.x)*.8,vy:(player.y-o.e.y)*.8,life:.25,max:.25,size:2.5,col:o.col});}};
  return o;}
function A_bigpalm(o){o.kind='bigpalm';o.t=-o.delay;o.lc='#ffc860';o.lr=50;o.done=false;
  o.u=dt=>{o.t+=dt;o.la=o.t<0?.4:Math.max(0,1-o.t/.5);if(o.t>=0&&!o.done){o.done=true;shake(9);sfx('palm');
      for(const e of battle.enemies)if(!e.dead&&Math.hypot(e.x-o.x,e.y-o.y)<o.R+e.r)dmgEnemy(e,o.dmg,e.x-o.x,e.y-o.y,320);
      puff(o.x,o.y,26,'#c9a24a',260,4,.55);battle.parts.push({ring:true,x:o.x,y:o.y,r:10,R:o.R*1.15,life:.35,max:.35,col:'rgba(255,200,90,'});fxSpr('dust',o.x,o.y+10,o.R/40,16);}
    return o.t<.5;};
  o.d=()=>{const r=o.R;ctx.save();if(o.t<0){const k=1+o.t/o.delay;ctx.globalAlpha=.25+.35*k;ctx.strokeStyle='#ffc860';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(o.x,o.y,r,r*.8,0,0,7);ctx.stroke();ctx.setLineDash([]);
      ctx.translate(o.x,o.y-(1-k)*220);ctx.globalAlpha=.25+.6*k;}
    else{ctx.translate(o.x,o.y);ctx.globalAlpha=Math.max(0,1-o.t/.5);}
    ctx.scale(1,.8);ctx.fillStyle='rgba(255,205,90,.85)';ctx.beginPath();ctx.ellipse(0,0,r*.5,r*.58,0,0,7);ctx.fill();
    for(let i=0;i<4;i++){const xx=(-.39+i*.26)*r;ctx.beginPath();ctx.ellipse(xx,-r*.72,r*.1,r*.3,0,0,7);ctx.fill();}
    ctx.beginPath();ctx.ellipse(r*.58,-r*.12,r*.1,r*.28,-.7,0,7);ctx.fill();
    ctx.strokeStyle='rgba(120,70,10,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,r*.5,r*.58,0,0,7);ctx.stroke();ctx.restore();};
  return o;}
function densest(maxd){const b=battle,p=player;let best=null,bc=-1;for(let i=0;i<10;i++){const e=pick(b.enemies);if(!e||e.dead)continue;if(Math.hypot(e.x-p.x,e.y-p.y)>maxd)continue;let c=0;for(const o of b.enemies)if(!o.dead&&Math.abs(o.x-e.x)<100&&Math.abs(o.y-e.y)<100)c++;if(c>bc){bc=c;best=e;}}return best;}
function fireSkill2(id,lv){
  const b=battle,p=player,area=S.area;
  if(id==='yiyang'){const n=lv>=4?2:1,used=new Set();let any=false;
    for(let i=0;i<n;i++){const e=nearest(p.x,p.y,520,used);if(!e)break;used.add(e);any=true;const a=Math.atan2(e.y-(p.y-14),e.x-p.x);
      b.atks.push(A_beam({x0:p.x,y0:p.y-14,ang:a,len:(lv>=5?760:440)*area,w:9+lv,dmg:22+lv*9+(lv>=5?24:0),col:'#ffd860',core:'#fffbe0',life:.3}));}
    if(any){setPose('flick',aimDir(520),.16);sfx('slash');}return any?(lv>=3?1.5:1.8)-lv*.08:.3;}
  if(id==='liumai'){const e=nearest(p.x,p.y,480);if(!e)return .3;const n=[0,3,4,4,5,6][lv],a0=Math.atan2(e.y-p.y,e.x-p.x),sp=.2;
    for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*sp;b.atks.push(A_qi({x:p.x+Math.cos(a)*14,y:p.y-12+Math.sin(a)*14,vx:Math.cos(a)*720,vy:Math.sin(a)*720,dmg:10+lv*4+(lv>=3?5:0),pierce:1,life:.75}));}
    setPose('flick',a0,.16);sfx('slash');return lv>=5?1.0:1.55-lv*.08;}
  if(id==='zhemei'){const n=[0,3,3,3,4,5][lv],used=new Set();let any=false;
    for(let i=0;i<n;i++){const e=nearest(p.x,p.y,130*area,used.size<3?used:null);if(!e)break;used.add(e);any=true;const a=Math.atan2(e.y-p.y,e.x-p.x);
      setTimeout(()=>{if(battle!==b||b.won)return;setPose('slash',a,.12);b.atks.push(A_slash({ang:a,R:(86+lv*5)*area*(lv>=5?1.2:1),arc:1.25,dmg:8+lv*3+(lv>=3?5:0),knock:40,life:.13,col:'rgba(150,255,210,.6)',edge:'rgba(240,255,250,1)'}));fxSpr('claw',p.x+Math.cos(a)*50,p.y-8+Math.sin(a)*50,1,24,Math.cos(a)<0);sfx('slash');},i*85);}
    return any?(lv>=2?.85:1)-lv*.04:.2;}
  if(id==='bangfa'){const R0=(96+lv*10)*area;if(!nearest(p.x,p.y,R0+20))return .3;const n=lv>=5?3:lv>=4?2:1;
    for(let i=0;i<n;i++)setTimeout(()=>{if(battle!==b||b.won)return;const a=rand(0,6.28);setPose('wrench',a,.24);
      b.atks.push(A_slash({ang:a,R:R0,arc:6.28,dmg:12+lv*5,knock:lv>=5?520:280,life:.26,col:'rgba(120,220,110,.5)',edge:'rgba(230,255,200,.95)'}));sfx('slash');shake(2);},i*190);
    return 2.5-(lv>=3?.45:0)-lv*.08;}
  if(id==='jiuyin'){const n=lv>=5?3:lv>=4?2:1,cand=b.enemies.filter(e=>!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<480).sort((x,y)=>y.hp-x.hp).slice(0,n);if(!cand.length)return .3;
    for(const e of cand){dmgEnemy(e,30+lv*12+(lv>=5?25:0),e.x-p.x,e.y-p.y,60);fxSpr('claw',e.x,e.y-10,1.7,22,e.x<p.x);puff(e.x,e.y-8,8,'#b060ff',160,3,.4);
      b.atks.push(A_line({e,col:'#c080ff',w:3,life:.25}));if(lv>=3)run.hp=Math.min(S.maxHp,run.hp+2);}
    setPose('flick',Math.atan2(cand[0].y-p.y,cand[0].x-p.x),.16);sfx('hit');return 2.3-lv*.14;}
  if(id==='xixing'){const n=[0,3,4,4,6,8][lv],R0=(150+(lv>=4?45:0))*area,cand=b.enemies.filter(e=>!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<R0).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y)).slice(0,n);
    if(!cand.length)return .4;let heal=0;
    for(const e of cand){dmgEnemy(e,7+lv*3+(lv>=3?4:0),p.x-e.x,p.y-e.y,90);b.atks.push(A_line({e,col:'#9a6aff',w:5,life:.5}));heal+=lv>=3?1.1:.8;}
    heal=Math.min(heal,10)*(lv>=5?2:1);run.hp=Math.min(S.maxHp,run.hp+heal);addNum(p.x,p.y-44,'+'+Math.round(heal),false);return 2.1-lv*.1;}
  if(id==='anran'){const e=densest(420);if(!e)return .4;const low=1-run.hp/S.maxHp,dmg=(42+lv*15+(lv>=3?20:0))*(1+low*1.5),R0=(72+lv*10)*area;
    b.atks.push(A_bigpalm({x:e.x,y:e.y,R:R0,dmg,delay:.4}));
    if(lv>=5){const e2=densest(420);if(e2&&e2!==e)b.atks.push(A_bigpalm({x:e2.x,y:e2.y,R:R0,dmg,delay:.6}));}
    setPose('palm',Math.atan2(e.y-p.y,e.x-p.x),.35);return 4.4-(lv>=4?.9:0)-lv*.1;}
  return null;
}
function taijiPulse(lv){const b=battle,p=player,R0=(95+lv*12)*S.area*(lv>=5?1.25:1);
  b.atks.push(A_taiji({x:p.x,y:p.y,R:R0,life:.5}));sfx('palm');
  for(const e of b.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<R0+e.r)dmgEnemy(e,6+lv*3+(lv>=5?8:0),e.x-p.x,e.y-p.y,240+lv*45);
  for(const bl of b.ebul){if(bl.own||Math.hypot(bl.x-p.x,bl.y-p.y)>R0)continue;
    if(lv>=4){bl.own=true;bl.vx*=-1.3;bl.vy*=-1.3;bl.dmg=12+lv*4;bl.life=1.5;}else bl.life=0;puff(bl.x,bl.y,4,'#e8e0ff',60,2,.3);}}
function updV11(dt){const b=battle,p=player;if(!b||b.won)return;
  const tl=L('taiji');if(tl){b.tjT=(b.tjT??1.2)-dt;if(b.tjT<=0){b.tjT=3.4-(tl>=3?.8:0);taijiPulse(tl);}}
  if(R('youti')){b.ytT=(b.ytT??3)-dt;if(b.ytT<=0){b.ytT=7;b.atks.push(A_ring({x:p.x,y:p.y,R:150*S.area,dmg:26+DF(b.floor)*4,knock:320,delay:.25}));}}
  if(b.spores&&b.spores.length){const L0=b.spores;b.spores=[];for(const s of L0){puff(s.x,s.y,14,'#7ae05a',180,3,.45);b.parts.push({ring:true,x:s.x,y:s.y,r:6,R:75,life:.3,max:.3,col:'rgba(120,230,90,'});
    for(const e of b.enemies)if(!e.dead&&Math.hypot(e.x-s.x,e.y-s.y)<75+e.r)dmgEnemy(e,16+DF(b.floor)*2,e.x-s.x,e.y-s.y,120);}}
}

// ---- 江湖旧梦：新武功的来路 ----
DREAMS.push(
  {id:'tianlong',who:'一灯大师 · 段誉',place:'大理天龙寺',ic:'灯',text:'天龙寺的古松下，老和尚和书生在下一盘没有终局的棋。老和尚抬起一根手指：“施主偷看了三十年，今日让你看个明白。”',
    o:()=>[{t:'看一灯大师的手指',...skillReward('yiyang')},{t:'看段公子的六根手指',...skillReward('liumai')}]},
  {id:'wudang',who:'张三丰',place:'武当山',ic:'张',text:'百岁老道在山门前慢慢地打拳，打完一遍，问你：“记住了几成？”你说一成都没记住。他哈哈大笑：“好，好，忘得干净。”',
    o:()=>[{t:'“再打一遍给我看”',...skillReward('taiji')},{t:'讨一杯武当的茶',d:'生命上限 +20，回满生命',r:()=>{run.maxHpBase+=20;computeStats();run.hp=S.maxHp;return '茶很苦，喝完浑身都通了。';}}]},
  {id:'meizhuang',who:'任我行',place:'西湖梅庄地牢',ic:'任',text:'地牢深处，一个披头散发的老人隔着铁栏抓住你的手腕。你的内力像水一样往外流。“好小子，敢来偷老夫的功夫？”',
    o:()=>[{t:'反过来吸他的',...skillReward('xixing')},{t:'甩开他，顺走墙上的钥匙',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '钥匙是纯金的。到了星海，它值 70 晶石。';}}]},
  {id:'jueqing',who:'杨过',place:'绝情谷',ic:'杨',text:'断臂的青年站在谷底，一身落寞。他看了你很久：“你也在等一个人？”你想不起来，但心口一阵发疼。',
    o:()=>[{t:'陪他喝一夜酒',...skillReward('anran')},{t:'接过他递来的重剑',...relicReward('xuantie')}]},
  {id:'junshan',who:'洪七公 · 虚竹',place:'君山丐帮大会',ic:'洪',text:'老叫花子啃着鸡腿，旁边一个小和尚正被一群丐帮弟子围着。老叫花子冲你挤眼：“帮那小和尚一把，教你两招。”',
    o:()=>[{t:'跟洪七公学棒法',...skillReward('bangfa')},{t:'跟小和尚学折梅手',...skillReward('zhemei')}]},
  {id:'heifeng',who:'梅超风',place:'桃花岛外',ic:'梅',text:'月光下，一个瞎眼的女人在沙滩上练爪，十根指甲白得发青。她忽然转头：“谁？”',
    o:()=>[{t:'站着不动，看清她的爪路',...skillReward('jiuyin')},{t:'悄悄退走，捡起她掉下的软鞭',d:'获得 55 晶石，回复 20% 生命',r:()=>{run.crystals+=55;healPct(.2);return '你一口气跑出三里地才停下。';}}]},
);

// ---- 20 个星海奇遇（其中“旧时代的信号”三连） ----
function upRandSkill(pre){const ks=Object.keys(run.skills).filter(k=>k!=='wrench'&&run.skills[k]<SK[k].max);if(!ks.length){if(skillCount()<6&&SKILL_POOL.some(x=>!run.skills[x]))return newSkillMsg(pre);run.crystals+=50;return `${pre}可你会的武功都已大成，换成了 50 晶石。`;}const k=pick(ks),lv=gainSkill(k,true);return `${pre}${SK[k].n}通到了第 ${lv} 重。`;}
function newSkillMsg(pre){const un=SKILL_POOL.filter(x=>!run.skills[x]);if(un.length&&skillCount()<6){const k=pick(un);gainSkill(k,true);return `${pre}你想起了 ${SK[k].n}（${SK[k].k}，记忆来自 ${SK[k].from}）。`;}return upRandSkill(pre);}
const relicOr=(id,alt)=>R(id)?alt:`获得遗物 ${RELICS[id].n}：${RELICS[id].d}`;
function giveRelic(id,pre){const g=gainRelic(id);return g?`${pre}得到了 ${RELICS[id].n}。${RELICS[id].lore}`:`${pre}东西你已经有了，换成了 50 晶石。`;}
EVENTS.push(
  // 三连：旧时代的信号
  {id:'sig1',chain:1,t:'旧时代的信号',ic:'讯',text:'通讯器里忽然串进一段极旧的地球信号，夹着沙沙的古琴声。你听出来了，是《笑傲江湖》。信号源就在这颗星球上。',
    o:[{t:'记下信号坐标',d:'这条线索之后还会出现（奇遇 1 / 3）',r:()=>{run.flags.sig=1;return '你把坐标刻在扳手柄上。琴声断断续续，像有人在很远的地方等你。';}},
       {t:'关掉通讯器',d:'回复 10 生命',r:()=>{run.hp=Math.min(S.maxHp,run.hp+10);return '你关掉了它，睡了个好觉。';}}]},
  {id:'sig2',chain:2,req:'sig1',t:'坠落的探测器',ic:'探',text:'坐标的尽头是一台锈穿的探测器，外壳上刻着四个汉字：华夏 · 寻星。舱里有一只上了锁的铁匣，还有一块没耗尽的能源核心。',
    o:[{t:'撬开铁匣',d:'一门武功 +1 重，线索继续（奇遇 2 / 3）',r:()=>{run.flags.sig=2;return upRandSkill('匣子里是一卷帛书，字迹被星尘磨掉了大半。你读了几行，');}},
       {t:'拆走能源核心',d:'获得 70 晶石，线索继续（奇遇 2 / 3）',r:()=>{run.flags.sig=2;run.crystals+=70;return '能源核心卖了 70 晶石。铁匣你也顺手背走了，里面好像是一卷书。';}}]},
  {id:'sig3',chain:3,req:'sig2',t:'帛书的最后一页',ic:'帛',text:'篝火边，你终于读出帛书的最后一页。字迹是你自己的：“若有一日我忘了自己是谁，便看此页。吾名历飞雨，偷天换日，一生所学，尽在此中。”',
    o:[{t:'读下去',d:'觉醒一门新武功，生命上限 +20 并回满（奇遇 3 / 3）',r:()=>{run.maxHpBase+=20;computeStats();run.hp=S.maxHp;run.flags.sig=3;return newSkillMsg('后面密密麻麻全是你当年偷来的招式。');}},
       {t:'把这页撕下来收好',d:'获得一件遗物和 60 晶石（奇遇 3 / 3）',r:()=>{run.crystals+=60;run.flags.sig=3;const g=gainRelic();return g?`帛书夹层里掉出一件东西：${RELICS[g].n}。${RELICS[g].lore}`:'夹层里只有一叠晶石票子。';}}]},
  {id:'refugee',t:'一阶难民船',ic:'难',text:'一艘一阶文明的难民船在求援，舷窗上贴满了孩子的脸。四阶护航舰从旁边开过去，连减速都没有。',
    o:[{t:'分 40 晶石给他们',d:'失去 40 晶石（不够就全给），直播间感动，随机一门武功 +1 重',r:()=>{run.crystals=Math.max(0,run.crystals-40);return upRandSkill('孩子们隔着舷窗冲你挥手。地球直播间刷了一整屏“飞雨哥”。你心头一热，');}},
       {t:'帮他们修好引擎',d:'失去 15 生命，获得一件外星遗物',r:()=>{hurtRaw(15);return alienMsg('船长塞给你一件传家宝：');}}]},
  {id:'duel',t:'四阶剑手的挑衅',ic:'剑',text:'护航舰队的一名四阶剑手拔出光剑，冲你勾了勾手指：“三阶的扳手兄，过两招？”',
    o:[{t:'接招',d:'失去 14 生命，偷学他的剑意：伤害 +8%',r:()=>{hurtRaw(14);run.stat.dmg+=.08;run.stolen.push('光剑剑意 · 伤害 +8%');return '你挨了一剑，他挨了一扳手。他捂着脑袋走了，你记住了他的剑路。';}},
       {t:'不理他',d:'无事发生',r:()=>'弹幕骂你怂。你不在乎。'}]},
  {id:'spring',t:'菌语林的温泉',ic:'泉',text:'菌丝深处冒出一眼温泉，水面浮着发光的孢子。菌语族说，泡一泡能长寿。',
    o:[{t:'泡一会',d:'回复 50% 生命',r:()=>{healPct(.5);return '泡得骨头都酥了。';}},
       {t:'喝一大口泉水',d:'生命上限 +12，回复 12 生命',r:()=>{run.maxHpBase+=12;computeStats();run.hp=Math.min(S.maxHp,run.hp+12);return '一股热流冲进丹田。';}}]},
  {id:'miner',t:'流浪的岩甲老矿工',ic:'矿',text:'一个岩甲族老矿工蹲在路边，面前摆着一块会唱歌的石头：“60 晶石，不讲价。”',
    o:[{t:'买下',d:run=>run.crystals>=60?(R('yanjiaxin')?'花 60 晶石（已有护心石，换成生命上限 +15）':'花 60 晶石，获得遗物 岩甲护心石'):'晶石不够，他送你一块小的：回复 10 生命',r:()=>{if(run.crystals<60){run.hp=Math.min(S.maxHp,run.hp+10);return '老矿工摆摆手，塞给你一块小石头。暖暖的。';}run.crystals-=60;if(R('yanjiaxin')){run.maxHpBase+=15;computeStats();return '你已经有一块了。两块石头一起唱歌，生命上限 +15。';}return giveRelic('yanjiaxin','石头唱着歌，');}},
       {t:'帮他挖一会矿',d:'失去 10 生命，获得 45 晶石',r:()=>{hurtRaw(10);run.crystals+=45;return '你一扳手下去，挖出一窝晶石。老矿工笑得石头脸都裂了。';}}]},
  {id:'stream',t:'地球直播间点歌',ic:'播',text:'地球直播间的在线人数破了十亿。弹幕齐刷：“飞雨哥来一个！”',
    o:[{t:'耍一套扳手',d:'获得 50 晶石打赏',r:()=>{run.crystals+=50;return '打赏刷屏，禾二丫在旁边帮你数晶石，数到手软。';}},
       {t:'讲一段江湖往事',d:'暴击率 +4%',r:()=>{run.stat.crit+=.04;return '讲着讲着，你自己也想起了一些东西。出手更准了。';}}]},
  {id:'zealot',t:'白昼议长的信徒',ic:'昼',text:'一个白袍信徒拦住你，手里捧着一份“白昼净化协议”：“签了它，白昼议长保你们地球升到四阶。”协议的最后一行字很小，看不清。',
    o:[{t:'按手印',d:'获得 80 晶石，但伤害 -5%',r:()=>{run.crystals+=80;run.stat.dmg-=.05;return '后来你才看清最后一行：“签约文明自愿接受净化”。手上的印子怎么也洗不掉。';}},
       {t:'当面撕了',d:'失去 12 生命，移速 +6%',r:()=>{hurtRaw(12);run.stat.speed+=.06;return '护卫扑上来，你一路打一路跑。跑着跑着，脚下更轻了。白袍信徒在后面喊：“议长会记住你的！”';}}]},
  {id:'egg',t:'还在跳的虫卵',ic:'卵',text:'噬星族的巢穴边上，一枚虫卵还在一下一下地跳。里面的小东西隔着卵壳冲你叫。',
    o:[{t:'带走孵化',d:R=>'获得遗物 虫巢幼体（已有则得 50 晶石）',r:()=>giveRelic('youti','卵壳裂开，一只小虫子爬到你肩膀上，蹭了蹭你。你')},
       {t:'踩碎',d:'获得 25 晶石',r:()=>{run.crystals+=25;return '卵里有一颗小晶石。';}}]},
  {id:'warship',t:'四阶战舰残骸',ic:'骸',text:'一艘四阶战舰断成两截，舰桥还在冒烟。武器舱和医疗舱的门都开着。',
    o:[{t:'拆武器舱',d:'获得一件外星遗物',r:()=>alienMsg('你在一堆零件里翻出：')},
       {t:'拆医疗舱',d:'回满生命',r:()=>{run.hp=S.maxHp;return '医疗舱还能用。你躺进去，伤全好了。';}}]},
  {id:'seer',t:'盲眼的万相学者',ic:'盲',text:'一个双眼蒙着布的万相学者摸了摸你的额头：“你的过去被人锁起来了。我能撬开一点缝。”',
    o:[{t:'让他撬',d:'失去 10 生命，觉醒一门新武功',r:()=>{hurtRaw(10);return newSkillMsg('头疼得像要裂开。疼过之后，');}},
       {t:'算了',d:'他送你一句话，回复 15 生命',r:()=>{run.hp=Math.min(S.maxHp,run.hp+15);return '“锁你的人，就坐在议会最高的那把椅子上。”他说完就走了。';}}]},
  {id:'bento',t:'禾二丫的便当',ic:'饭',text:'禾二丫塞给你一盒便当，耳朵通红：“多、多做了一份，不吃就扔了！”',
    o:[{t:'吃',d:'回复 30% 生命',r:()=>{healPct(.3);return '禾星菜原来这么好吃。';}},
       {t:'留给团长',d:'团长感动，塞给你 35 晶石',r:()=>{run.crystals+=35;return '团长吃得眼泪汪汪。禾二丫三天没理你。';}}]},
  {id:'gravity',t:'重力异常区',ic:'重',text:'前面一片空地，重力是平常的五倍。连虫子都绕着走。',
    o:[{t:'顶着重力练功',d:'失去 15 生命，移速 +6%',r:()=>{hurtRaw(15);run.stat.speed+=.06;return '练完出来，你觉得自己快要飞起来了。';}},
       {t:'绕路',d:'无事发生',r:()=>'你绕了一大圈。'}]},
  {id:'mirror',t:'镜像生物',ic:'镜',text:'一团液态金属模仿着你的样子，一招一式地出手，连扳手都学得一模一样。',
    o:[{t:'和它对练',d:'武功范围 +8%',r:()=>{run.stat.area+=.08;return '打了半天，你从它身上看到了自己的破绽。';}},
       {t:'把它装进瓶子',d:'60% 获得遗物 拟态外壳，否则失去 12 生命',r:()=>{if(Math.random()<.6)return giveRelic('nitai','它挣扎了一会，蜕下一层壳跑了。你');hurtRaw(12);return '它从瓶子里钻出来，糊了你一脸。-12 生命。';}}]},
  {id:'bounty',t:'星港赏金榜',ic:'赏',text:'星港赏金榜上挂着一张画像，画得很丑，但确实是你：“三阶杂工，扰乱赛事，悬赏 200 晶石。”',
    o:[{t:'去领自己的赏金',d:'失去 20 生命，获得 80 晶石',r:()=>{hurtRaw(20);run.crystals+=80;return '赏金所的保安不太同意。打了一架之后，他们同意了。';}},
       {t:'把画像揭下来留着',d:'获得 20 晶石',r:()=>{run.crystals+=20;return '画像背面钉着一枚晶石。';}}]},
  {id:'tea',t:'岩甲族的茶会',ic:'茶',text:'岩甲族长老请你喝矿物茶，茶杯是石头，茶也是石头。',
    o:[{t:'喝了',d:'护甲 +1',r:()=>{run.stat.armor+=1;return '牙差点崩了。但皮好像也硬了一点。';}},
       {t:'给他们讲地球',d:'岩甲族成了你的粉丝（商队八折），已是粉丝则得 30 晶石',r:()=>{if(run.flags.fan){run.crystals+=30;return '长老们听得入迷，凑了 30 晶石给你。';}run.flags.fan=true;return '长老们听完，当场成立了“历飞雨后援会”。以后禾星商队给你打八折。';}}]},
  {id:'crystalrain',t:'晶石风暴',ic:'晶',text:'天上下起了晶石雨，一颗颗砸在地上叮当响。',
    o:[{t:'冲出去捡',d:'失去 10 生命，获得 40–70 晶石',r:()=>{hurtRaw(10);const n=ri(40,70);run.crystals+=n;return `你顶着晶石雨捡了 ${n} 颗，头上起了几个包。`;}},
       {t:'躲着捡点边角',d:'获得 15 晶石',r:()=>{run.crystals+=15;return '捡了一小把。';}}]},
  {id:'envoy',t:'玄穹议会的使者',ic:'议',text:'议会的使者递来一张请柬：“议会注意到了你。比赛之后，五位议长想见见地球的代表。”',
    o:[{t:'收下请柬',d:R=>'获得遗物 舰队通行证（已有则得 50 晶石）',r:()=>giveRelic('tongxing','请柬背面夹着一张通行证。你')},
       {t:'当着镜头撕掉',d:'直播间沸腾：伤害 +6%',r:()=>{run.stat.dmg+=.06;return '弹幕炸了。使者的脸绿了。你觉得浑身是劲。';}}]},
  {id:'swordtomb',t:'外星剑冢',ic:'冢',text:'一道峡谷里插满了外星兵器，每一把都在嗡嗡作响，像在等新主人。',
    o:[{t:'挑一把最亮的',d:'失去 10 生命，获得一件遗物',r:()=>{hurtRaw(10);const g=gainRelic();return g?`兵器认主时咬了你一口。你得到了：${RELICS[g].n}。${RELICS[g].lore}`:'兵器都不认你，你只捡到 60 晶石。';}},
       {t:'只拿最钝的那把',d:'武功范围 +8%',r:()=>{run.stat.area+=.08;return '最钝的那把最重。挥了一路，力气大了。';}}]},
);
function evDesc(o){return typeof o.d==='function'?o.d(run):o.d;}
function showEvent(){
  const seen=run.evs||(run.evs=[]);const ok=e=>!e.req||(seen.includes(e.req)&&!seen.includes(e.id));
  // 解锁了的连环奇遇优先出现
  const chain=EVENTS.filter(e=>e.chain>1&&ok(e)&&!seen.includes(e.id));
  let pool=EVENTS.filter(e=>!seen.includes(e.id)&&!e.req);
  if(!pool.length)pool=EVENTS.filter(e=>!e.chain&&e.id!=='wanxiang'&&e.id!=='yanjia');
  const ev=chain.length&&Math.random()<.75?chain[0]:pick(pool);seen.push(ev.id);
  const sub=ev.chain?`星 海 奇 遇 · 旧时代的信号 ${ev.chain} / 3`:'星 海 奇 遇';
  const el=setUI(`<div class="panel book"><canvas class="illus" width="330" height="110"></canvas><div class="sub" style="letter-spacing:.3em">${sub}</div><h2>${esc(ev.t)}</h2><p>${esc(ev.text)}</p>
    <div class="cards">${ev.o.map((o,i)=>cardHtml({i,rar:ev.chain?3:(i?1:2),seal:sealHtml(ev.ic,'alien'),name:o.t,desc:evDesc(o)})).join('')}</div></div>`,'dim');paintIllus(el.querySelector('.illus'),ev.id);
  bindCards(el,i=>resultPanel(ev.t,ev.o[i].r()));
}

// ---- 5 种地图事件节点 ----
Object.assign(NT,{treasure:{c:'宝',n:'遗迹宝箱'},altar:{c:'祭',n:'外星祭坛'},gamble:{c:'赌',n:'星际赌坊'},black:{c:'黑',n:'黑市'},ambush:{c:'伏',n:'虫潮伏击'}});
Object.assign(ICONS,{
 treasure:['............','..XXXXXXXX..','.X........X.','X..........X','XXXXXXXXXXXX','X....OO....X','X....OO....X','X..........X','X..........X','XXXXXXXXXXXX','............','............'],
 altar:['.....X......','....XX......','....XXX.....','...XXXX.....','....XX......','.OOOOOOOOOO.','..X......X..','..X.XXXX.X..','..X......X..','..X......X..','.OOOOOOOOOO.','............'],
 gamble:['............','.XXXXXXXXXX.','.X........X.','.X.XX..XX.X.','.X.XX..XX.X.','.X........X.','.X........X.','.X.XX..XX.X.','.X.XX..XX.X.','.X........X.','.XXXXXXXXXX.','............'],
 black:['....XXXX....','...XXXXXX...','..XXXXXXXX..','..XX.XX.XX..','..XXXXXXXX..','...XXXXXX...','..XXXXXXXX..','.XXXXOOXXXX.','.XXXOOOOXXX.','XXXXXOOXXXXX','XXXXXXXXXXXX','............'],
 ambush:['X...X...X...','.X...X...X..','..X...X...X.','...X...X...X','............','.....XX.....','.....XX.....','.....XX.....','.....XX.....','............','.....XX.....','.....XX.....'],
});
const NODE_COL={battle:'#e8e4f4',elite:'#ff4d5a',dream:'#ffd23c',event:'#b47cff',shop:'#4fe08a',rest:'#7ff8ff',boss:'#ff4d5a',treasure:'#ffb040',altar:'#ff70c0',gamble:'#40e0c0',black:'#9a8aff',ambush:'#ff6a3a'};
const LEGEND_T=['battle','elite','dream','event','shop','rest','treasure','altar','gamble','black','ambush','boss'];
function installIcons(){const r=document.documentElement.style;for(const k in NODE_COL)r.setProperty('--ic-'+k,`url(${iconURL(k,NODE_COL[k])})`);}
function rollType(f){const w=[['battle',40],['dream',15],['event',14]];if(f>=3)w.push(['elite',13]);if(f>=2)w.push(['shop',6]);if(f>=3)w.push(['rest',6]);
  if(f>=2){w.push(['treasure',4]);w.push(['gamble',4]);}if(f>=3){w.push(['altar',4]);w.push(['ambush',6]);}if(f>=4)w.push(['black',4]);return wpick(w);}
function enterNode(nd){
  run.pos=nd;nd.done=true;clearUI();
  ({battle:()=>startBattle('battle'),elite:()=>startBattle('elite'),boss:()=>startBattle('boss'),dream:showDream,event:showEvent,shop:showShop,rest:showRest,
    treasure:showTreasure,altar:showAltar,gamble:showGamble,black:showBlack,ambush:startAmbush})[nd.type]();
}
function choicePanel(sub,title,text,ic,illus,opts){
  const el=setUI(`<div class="panel book"><canvas class="illus" width="330" height="110"></canvas><div class="sub" style="letter-spacing:.3em">${sub}</div><h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:o.rar||(i?1:2),seal:o.seal||sealHtml(ic,'alien'),name:o.t,desc:o.d})).join('')}</div></div>`,'dim');
  paintIllus(el.querySelector('.illus'),illus);
  bindCards(el,i=>resultPanel(title,opts[i].r()));
}
function showTreasure(){
  const opts=[{t:'直接打开',d:'七成：外星遗物 + 20 晶石。三成：中机关，失去 12% 生命，得 40 晶石',rar:3,r:()=>{if(Math.random()<.7){run.crystals+=20;return alienMsg('箱盖弹开，金光一闪。另得 20 晶石。你拿到了：');}hurtRaw(Math.round(S.maxHp*.12));run.crystals+=40;return '箱子是个陷阱，喷了你一脸毒雾。你在碎片里扒出 40 晶石。';}},
    {t:'用扳手小心地撬',d:'稳妥：获得 35–55 晶石，回复 10% 生命',r:()=>{const n=ri(35,55);run.crystals+=n;healPct(.1);return `箱子里没什么宝贝，只有 ${n} 晶石和一包能吃的干粮。`;}}];
  if(run.crystals>=40)opts.push({t:'花 40 晶石请禾二丫来开',d:'必得一件外星遗物',rar:3,r:()=>{run.crystals-=40;return alienMsg('禾二丫捣鼓了半天：“开了！工钱 40。”箱子里躺着：');}});
  choicePanel('遗 迹 宝 箱','外星遗迹里的宝箱','一座半埋在沙里的外星遗迹，门口的石台上摆着一只宝箱。箱盖上的纹路一明一暗，像在呼吸。','宝','treasure',opts);
}
function showAltar(){
  const opts=[{t:'献上鲜血',d:`失去 ${Math.round(S.maxHp*.2)} 生命，随机一门武功 +1 重`,rar:3,r:()=>{hurtRaw(Math.round(S.maxHp*.2));return upRandSkill('血渗进符文，祭坛亮了。一股陌生的力量灌进经脉，');}}];
  if(run.crystals>=50)opts.push({t:'献上 50 晶石',d:'获得一件外星遗物',rar:3,r:()=>{run.crystals-=50;return alienMsg('晶石化成了光。祭坛中间升起一件东西：');}});
  opts.push({t:'一扳手砸了它',d:'失去 8 生命，获得 30 晶石',r:()=>{hurtRaw(8);run.crystals+=30;return '祭坛碎了，碎片里全是晶石。远处好像有什么东西尖叫了一声。';}});
  choicePanel('外 星 祭 坛','噬星族的血色祭坛','一座噬星族的祭坛立在荒地中央，表面的符文认出了你身上的“偷天换日”，开始低声吟唱。','祭','altar',opts);
}
function showGamble(){
  const opts=[];
  if(run.crystals>=30)opts.push({t:'押 30 晶石',d:'五成机会翻倍，五成血本无归',r:()=>{if(Math.random()<.5){run.crystals+=30;return '骰子停在了你押的那面。荷官的六只手同时僵住了。+30 晶石。';}run.crystals-=30;return '荷官笑嘻嘻地把晶石扫走了。-30 晶石。';}});
  opts.push({t:'押上气血',d:'失去 25% 当前生命；45% 赢得一件外星遗物',rar:3,r:()=>{hurtRaw(Math.round(run.hp*.25));if(Math.random()<.45)return alienMsg('你赢了。荷官不情愿地推过来一件压箱底的宝贝：');return '你输了，气血被抽走了一截。荷官说：“欢迎下次光临。”';}});
  opts.push({t:'用偷天换日出千',d:'60% 赢走 80 晶石；40% 被识破，挨一顿揍（失去 15 生命）',r:()=>{if(Math.random()<.6){run.crystals+=80;return '你把骰子换了个面，谁也没看见。+80 晶石。';}hurtRaw(15);return '五阶的荷官眼睛比你快。你被扔出了赌坊。-15 生命。';}});
  opts.push({t:'看看就走',d:'无事发生',r:()=>'你在门口看了一会热闹，走了。'});
  choicePanel('星 际 赌 坊','六只手的荷官','一艘改装货船里灯火通明。五阶的荷官伸出六只手搓着骰子：“三阶的？押什么都欢迎。”','赌','gamble',opts);
}
function showBlack(){
  const disc=R('suanpan')?.9:1,un=SKILL_POOL.filter(k=>!run.skills[k]);
  const items=[];
  shuffle(ALIEN_RELICS.filter(r=>!R(r))).slice(0,2).forEach(r=>items.push({n:RELICS[r].n,ic:RELICS[r].ic,d:RELICS[r].d,p:ri(95,125),a:()=>gainRelic(r),relic:r}));
  items.push({n:'狂暴血清',ic:'血',d:'伤害 +12%，但生命上限 -15',p:50,a:()=>{run.stat.dmg+=.12;run.maxHpBase-=15;computeStats();}});
  items.push({n:'六阶止血凝胶',ic:'胶',d:'回复 60% 生命',p:45,a:()=>healPct(.6)});
  if(un.length&&skillCount()<6){const k=pick(un);items.push({n:`来路不明的秘籍 · ${SK[k].n}`,ic:SK[k].ic,d:`封皮是外星皮革做的。读了能想起 ${SK[k].n}（${SK[k].k}）`,p:95,a:()=>gainSkill(k,true)});}
  items.forEach(it=>it.p=Math.round(it.p*disc));const sold=new Set();
  function render(){
    const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">黑 市</div><h2>不问来路的摊子</h2>
      <p class="sub">兜帽里的商人压低声音：“都是从护航舰队仓库里‘捡’的，出了门别说认识我。”${disc<1?'（禾星算盘，九折）':''}</p>
      <div style="font-family:var(--font-brush);font-size:24px">你有晶石 <span style="color:var(--alien)">${run.crystals}</span>　生命 ${Math.ceil(run.hp)} / ${S.maxHp}</div>
      ${items.map((it,i)=>`<div class="shopitem rar${it.relic?3:2} ${sold.has(i)?'sold':run.crystals<it.p?'poor':''}">${it.relic?relicSeal(it.relic):sealHtml(it.ic,'alien')}<div class="info"><div class="nm">${esc(it.n)}</div><div class="ds">${esc(it.d)}</div></div><div class="price">${sold.has(i)?'已售':it.p+' 晶'}</div><button class="btn ghost" data-buy="${i}" ${sold.has(i)||run.crystals<it.p?'disabled style="opacity:.35"':''}>买</button></div>`).join('')}
      <div class="row" style="margin-top:18px"><button class="btn" id="leave">离开黑市</button></div></div>`,'dim');
    el.querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.buy,it=items[i];if(sold.has(i)||run.crystals<it.p)return;run.crystals-=it.p;it.a();computeStats();sold.add(i);sfx('gem');render();}));
    el.querySelector('#leave').addEventListener('click',nodeDone);
    uiKey=e=>{if(e.code==='Escape')nodeDone();const n=parseInt(e.key,10);if(n>=1&&n<=items.length){const b=el.querySelector(`[data-buy="${n-1}"]`);if(b&&!b.disabled)b.click();}};
  }
  render();
}
function startAmbush(){startBattle('battle');const b=battle;b.ambush=true;b.dur=Math.round(b.dur*.75);b.msgs.length=0;msg('虫潮伏击！敌人多得多，撑过去有重赏',3.4,true);}
function ambushReward(b,got){
  const m=alienMsg('伏击的虫群退了，虫堆里埋着一件东西：');healPct(.15);
  const el=setUI(`<div class="panel" style="max-width:680px"><div class="sub" style="letter-spacing:.3em">虫 潮 伏 击 · 胜</div><h2>你撑过了伏击</h2>
    <div class="statsgrid"><div>斩杀<b>${b.kills}</b></div><div>晶石<b style="color:var(--alien)">+${got}</b></div><div>生命<b>${Math.ceil(run.hp)} / ${S.maxHp}</b></div></div>
    <p>${esc(m)}</p><p class="sub">回复了 15% 生命。</p>${danmuHtml()}<div class="row"><button class="btn" id="ok">继续上路</button></div></div>`,'dim');
  const ok=el.querySelector('#ok');ok.addEventListener('click',nodeDone);uiKey=e=>{if(e.code==='Enter'||e.code==='Space')nodeDone();};setTimeout(()=>ok.focus(),30);
}
// 奇遇 / 地图事件插图
function illusX(id,g,W0,H0,put,hero){
  const P=(k,x,sc)=>{const im=propImg(k);if(im)g.drawImage(im,Math.round(x-im.width*(sc||1)/2),Math.round(H0-12-im.height*(sc||1)),Math.round(im.width*(sc||1)),Math.round(im.height*(sc||1)));};
  const map={treasure:()=>{hero(60);put('chest',0,170,false,1.4);},altar:()=>{hero(50);P('hpillar',165);P('fire',165,.8);},gamble:()=>{hero(60);put('eye_fly',1,170,true,1.6);P('lantern',230);},
    black:()=>{hero(60);P('cont',180,.8);put('skel_walk',0,240,true);},ambush:()=>{hero(W0/2);put('gob_run',1,60,false);put('gob_run',3,250,true);},
    egg:()=>{hero(60);P('egg',170);},warship:()=>{hero(50);P('wreck',180);},sig2:()=>{hero(50);P('wreck2',180);},sig1:()=>{hero(60);P('dish',180);},sig3:()=>{hero(70);P('fire',160);},seer:()=>{hero(60);put('eye_fly',0,180,true,1.4);},spring:()=>{hero(70);P('wpool',180);},
    tea:()=>{hero(60);P('lamp',170);},duel:()=>{hero(70);put('skel_walk',1,200,true);},miner:()=>{hero(60);P('cart',180);},refugee:()=>{hero(60);P('hull',190);}};
  if(!map[id])return false;map[id]();return true;}

// 战斗中的光源（新招式）
function lightV11(a){if(!a.lc)return;const q=w2l(a.x,a.y);light(q.x,q.y,a.lr||16,a.lc,.6*(a.la==null?1:Math.max(0,a.la)));}
