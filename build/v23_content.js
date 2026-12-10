// ================= v23：流派遗物与连锁、精英词缀与大虫潮、首领新招式、十个新奇遇、前世残卷 =================

// ---------- 1. 流派遗物 ----------
Object.assign(RELICS,{
  duxin:{n:'毒心散',ic:'毒',d:'中毒伤害 +30%；中毒的敌人死时炸出毒雾，传染身边 3 个敌人',lore:'欧阳锋炼废的一炉毒。废品也够毒死一船外星人。',st:'毒'},
  xueyin:{n:'血饮刀',ic:'饮',d:'流血最多多叠 3 层；身边每有 3 个流血的敌人，伤害 +5%（最多 +25%）',lore:'刀身是暗红的。不是锈，是喝够了血。',st:'血'},
  hanyu:{n:'寒玉床碎片',ic:'寒',d:'冰冻时间 +50%；打中被冻住的敌人时冰碎，冻伤身边一圈敌人',lore:'古墓里那张床的一角。你记得上面睡着很舒服。',st:'寒'},
  liehuo:{n:'圣火旗',ic:'焰',d:'灼烧伤害 +40%；烧着的敌人死时，火会跳到身边 2 个敌人身上',lore:'明教的旗。烧了七百年，还没灭。',st:'火'},
  shehun:{n:'摄魂铃',ic:'铃',d:'被你操控的小兵多替你打 50% 时间、伤害翻倍；操控结束时自爆',lore:'摇一下，外星虫子就分不清谁是主人了。',st:'控'},
  lianshi:{n:'炼尸丹',ic:'尸',d:'每打死 20 个敌人，下一个死掉的小兵会爬起来当傀儡，替你打 8 秒',lore:'白骨爪的门道，你偷来时顺手把配方也偷了。',st:'尸'},
  tongren:{n:'针灸铜人',ic:'穴',d:'眩晕、定身时间 +40%；打中眩晕中的敌人伤害 +25%',lore:'一阳指的练功铜人，穴位都被你点亮了。',st:'晕'},
  chuanxin:{n:'穿心锥',ic:'穿',d:'破甲效果 +50%',lore:'专破外星甲壳。四阶护航舰的装甲也挨过一锥。',st:'甲'},
  lianhuan:{n:'连环暗器匣',ic:'匣',d:'连锁：敌人被冻住或眩晕时，匣子自动补一发暗器',lore:'机括一响，七根针连着出去。',st:'连'},
  yinyang:{n:'阴阳蛊',ic:'蛊',d:'连锁：同时中毒和灼烧的敌人，毒火相攻，每秒额外掉血',lore:'一只冷，一只热，养在同一个罐子里。',st:'连'},
});
const STYLE_R=['duxin','xueyin','hanyu','liehuo','shehun','lianshi','tongren','chuanxin','lianhuan','yinyang'];
const STYLE_FOR={duxin:['hama','zhemei'],xueyin:['dugu','jiuyin'],hanyu:['yunv','zhemei'],liehuo:['jiuyang'],shehun:['qiankun','lingbo','taiji'],
  lianshi:['jiuyin','xixing','qiankun'],tongren:['xianglong','tanzhi','yiyang','bangfa','anran','taiji'],chuanxin:['wrench','liumai','bangfa','xianglong'],
  lianhuan:['yunv','xianglong','tanzhi','yiyang','bangfa','taiji'],yinyang:['hama','zhemei','jiuyang']};
function styleFit(r){return (STYLE_FOR[r]||[]).some(k=>run.skills[k]);}
// 随机拿遗物时，一半几率优先给配得上你武功的流派遗物
// 流派遗物只有学了对应武功才会进掉落池；学了的话一半几率优先给
const relicOk=r=>!STYLE_R.includes(r)||styleFit(r);
{const _g=gainRelic;gainRelic=function(id){if(!id&&run){const c=STYLE_R.filter(r=>!R(r)&&styleFit(r));
  if(c.length&&Math.random()<.5)id=pick(c);else{const pool=Object.keys(RELICS).filter(r=>!R(r)&&relicOk(r));if(!pool.length){run.crystals+=60;return null;}id=pick(pool);}}return _g(id);};}
// 精英战利品：只出能用上的遗物，三件里至少一件是配得上你武功的流派遗物
function relicPick3(){const all=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicOk(r)));const fit=all.filter(r=>STYLE_R.includes(r));
  const out=all.slice(0,3);if(fit.length&&!out.some(r=>fit.includes(r)))out[out.length>2?2:out.length]=fit[0];return out.filter((r,i)=>r&&out.indexOf(r)===i);}

// 状态加成
{const f=poison;poison=function(e,p,t,sp){if(R('duxin')){p*=1.3;sp=true;}return f(e,p,t,sp);};}
{const f=bleed;bleed=function(e,n,p,mx){return f(e,n,p,mx+(R('xueyin')?3:0));};}
{const f=burn;burn=function(e,p,mx){if(R('liehuo'))p*=1.4;const r=f(e,p,mx);if(R('liehuo'))e.fireSp=1;return r;};}
{const f=chill;chill=function(e,need,ft,vf){return f(e,need,(ft||0)*(R('hanyu')?1.5:1),vf);};}
{const f=stun;stun=function(e,t){const was=e.stunT>0;f(e,t*(R('tongren')?1.4:1));if(!was&&e.stunT>0)chainShot(e);};}
{const f=vuln;vuln=function(e,s,t,mx){if(R('chuanxin')){s*=1.5;mx*=1.5;}return f(e,s,t,mx);};}
{const f=charm;charm=function(e,t,p){if(R('shehun')){t*=1.5;p=(p||1)*2;}const ok=f(e,t,p);if(ok&&R('shehun'))e.shBoom=1;return ok;};}

// 连锁：暗器匣
function chainShot(e){const b=battle;if(!b||!R('lianhuan')||e.dead||e.charmT>0)return;if((b.chainCd||0)>b.time)return;b.chainCd=b.time+.18;
  b.atks.push(A_line({e,col:'#ffe060',w:2,life:.22}));rawDmg(e,(10+DF(b.floor)*1.8)*S.dmg,'#ffe060');puff(e.x,e.y-6,5,'#ffe060',160,2,.25);}

// 伤害修正：铁甲词缀、穴位铜人、寒玉碎冰
{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){if(!e||e.dead)return _d(e,base,kx,ky,knock);
  let m=1;if(e.afx&&e.afx.includes('tie')&&!(e.vulnT>0))m*=.5;if(R('tongren')&&e.stunT>0)m*=1.25;
  const fz=e.frozenT>0;const r=_d(e,base*m,kx,ky,knock);
  if(fz&&R('hanyu')&&!e.dead&&!e._shat){e._shat=1;setTimeout(()=>{if(e)e._shat=0;},400);const b=battle;
    b.parts.push({ring:true,x:e.x,y:e.y,r:8,R:80,life:.3,max:.3,col:'rgba(170,230,255,'});puff(e.x,e.y,10,'#bfefff',200,3,.35);
    for(const o of b.enemies)if(o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<80){rawDmg(o,(8+DF(b.floor)*1.5)*S.dmg,'#bfefff');if(!o.dead)o.slowT=Math.max(o.slowT||0,1.5);}}
  return r;};}
{const _m=dmgMulV12;dmgMulV12=function(){let m=_m();const b=battle;if(b&&R('xueyin')&&b.bleedN)m*=1+Math.min(.25,Math.floor(b.bleedN/3)*.05);return m;};}

// 死亡连锁：烈火跳火、炼尸丹、虫潮计数
{const _k=killEnemy;killEnemy=function(e,noDrop){if(!e||e.dead)return _k(e,noDrop);const b=battle;
  const fire=e.fireSp&&e.buT>0,big=isBig(e);_k(e,noDrop);if(noDrop||!b)return;
  if(e.tide&&b.tide&&e.tide===b.tide.id)b.tide.dead++;
  if(fire){const ns=b.enemies.filter(o=>o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<140).slice(0,2);
    for(const o of ns){burn(o,e.buP||3,2);b.atks.push(A_line({e:o,col:'#ff9a30',w:2,life:.25}));}}
  if(R('lianshi')&&!big){b.lsN=(b.lsN||0)+1;if(b.lsN>=20&&!e.puppet){b.lsN=0;raisePuppet(e);}}};}

// 每帧：流血计数、阴阳蛊、摄魂铃自爆、精英词缀、大虫潮、首领新招式
{const _u=updateEnemies;updateEnemies=function(dt){const b=battle,p=player;
  const was=[];for(const e of b.enemies)if(!e.dead&&e.charmT>0&&e.shBoom)was.push(e);
  _u(dt);if(b.won)return;
  let bn=0;
  for(const e of b.enemies){if(e.dead)continue;
    if(e.blT>0&&Math.abs(e.x-p.x)<420&&Math.abs(e.y-p.y)<320)bn++;
    if(e.poT>0&&e.buT>0&&R('yinyang')){e.yyA=(e.yyA||0)+dt;if(e.yyA>=.5){e.yyA-=.5;puff(e.x,e.y-8,3,'#ff60d0',90,2,.3);rawDmg(e,(4+DF(b.floor)*1.2)*S.dmg,'#ff60d0');if(e.dead)continue;}}
    if(e.afx)updAfx(e,dt);}
  b.bleedN=bn;
  for(const e of was)if(!e.dead&&!(e.charmT>0)){e.shBoom=0;b.parts.push({ring:true,x:e.x,y:e.y,r:8,R:90,life:.3,max:.3,col:'rgba(127,232,196,'});puff(e.x,e.y,14,'#7fe8c4',220,3,.4);
    for(const o of b.enemies)if(o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<90)rawDmg(o,(14+DF(b.floor)*2)*S.dmg,'#7fe8c4');killEnemy(e,false);}
  updTide(dt);updBossX(dt);};}

// ---------- 4. 精英词缀 ----------
const AFX={tie:{n:'铁甲',d:'普通伤害减半，破甲或持续伤害能克它'},regen:{n:'再生',d:'每秒回复 2% 生命，流血、中毒、灼烧时停止'},
  kuang:{n:'狂暴',d:'生命掉到一半后更快、更痛'},zhao:{n:'召唤',d:'每 7 秒召来一群小虫'},ji:{n:'疾风',d:'移动快四成'},fen:{n:'裂甲',d:'生命掉到一半时裂出两只重甲虫'}};
function giveAfx(e,n){const ks=shuffle(Object.keys(AFX)).slice(0,n);e.afx=ks;e.zhT=4;
  if(ks.includes('ji'))e.spd*=1.4;
  e.name=(e.name||'')+' · '+ks.map(k=>AFX[k].n).join(' · ');
  setTimeout(()=>{if(battle&&!e.dead)note('精英词缀 · '+ks.map(k=>`${AFX[k].n}：${AFX[k].d}`).join('；'),'#ff9a8a');},600);}
function updAfx(e,dt){const b=battle,a=e.afx;
  if(a.includes('regen')&&!(e.blT>0||e.poT>0||e.buT>0)&&e.hp<e.maxHp){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.02*dt);if(Math.random()<dt*4)puff(e.x,e.y-10,2,'#60ff90',60,2,.4);}
  if(a.includes('kuang')&&!e.kuangOn&&e.hp<e.maxHp*.5){e.kuangOn=1;e.spd*=1.35;e.dmg*=1.3;if(e.adm)e.adm*=1.3;msg((e.cfg?e.cfg.n:'精英')+'狂暴了！',2.2,true);shake(10);}
  if(a.includes('zhao')){e.zhT-=dt;if(e.zhT<=0){e.zhT=7;const n=5+Math.min(5,Math.floor(DF(b.floor)/2));for(let i=0;i<n;i++){const g=rand(0,6.28);spawnEnemy('swarm',e.x+Math.cos(g)*(e.r+20),e.y+Math.sin(g)*(e.r+20));}puff(e.x,e.y,16,'#b070ff',200,3,.4);}}
  if(a.includes('fen')&&!e.fenOn&&e.hp<e.maxHp*.5){e.fenOn=1;msg('裂甲！甩出两只重甲虫',2.2);for(let i=0;i<2;i++){const s=spawnEnemy('shell',e.x+(i?40:-40),e.y);s.hp*=3;s.maxHp*=3;s.sc=1.3;s.dmg*=1.3;}shake(8);}}
{const f=spawnElite;spawnElite=function(){f();const e=battle.elite;if(e)giveAfx(e,battle.floor>=8?2:1);};}
{const f=spawnChamp;spawnChamp=function(){f();const e=battle.champ;if(e&&!e.afx&&battle.floor>=6&&Math.random()<.6)giveAfx(e,1);};}

// ---------- 4. 大虫潮 ----------
function bigTide(b,f){const id=(b.tideN=(b.tideN||0)+1),n=Math.min(110,Math.round(36+f*6));b.tide={id,n,dead:0,t0:b.time,done:false};
  stampFx('虫潮');shake(10);sfx('boom');msg('大虫潮！清掉它们有赏',3,true);
  for(let i=0;i<n;i++){const ring=i%2,a=i/n*Math.PI*2*(ring?1:1)+ring*.13,R0=ring?560:430;const e=spawnEnemy('swarm',player.x+Math.cos(a)*R0,player.y+Math.sin(a)*R0);e.tide=id;}
  if(Math.random()<.5)setTimeout(()=>{if(battle===b)dm(['虫潮来了','三阶的要被淹了吧','这么多虫子','我押它撑不过十秒'],3);},600);}
function updTide(dt){const b=battle,T=b.tide;if(!T||T.done)return;const el=b.time-T.t0;
  if(T.dead>=T.n*.85){T.done=true;const cr=Math.round(20+DF(b.floor)*4);b.crystals+=cr;stampFx('清场');shake(8);note(`清场！${Math.round(el)} 秒扫平虫潮：+${cr} 晶石`,'#ffe08a');
    dm(['清场了？？','一个三阶把虫潮扫了','这是三阶？','主持你倒是说句话啊'],3);}
  else if(el>16){T.done=true;}}

// ---------- 5. 首领新招式：蓄力冲锋、潮汐安全区、虫巢陨星 ----------
{const _b=bossAI;bossAI=function(e,dt,d,ux,uy){const b=battle;
  if(e.chg){const c=e.chg;c.t+=dt;
    if(c.t<c.warn){e.vx*=.8;e.vy*=.8;return;}
    if(c.t<c.warn+c.dur){e.vx=Math.cos(c.ang)*c.v;e.vy=Math.sin(c.ang)*c.v;if(Math.random()<.7)b.ghosts.push({x:e.x,y:e.y,mantis:false,ang:c.ang,life:.2});return;}
    e.chg=null;e.vx*=.2;e.vy*=.2;shake(8);return _b(e,dt,d,ux,uy);}
  if(e.stun>0||e.shield||(e.phase===1&&e.hp<e.maxHp*.5))return _b(e,dt,d,ux,uy);
  if(e.patT-dt<=0){e.nx=(e.nx||0)+1;if(e.nx%2===0){e.patT=bossPer(e);
      const pool=e.p3?['charge','tide','meteor']:e.phase===2?['charge','tide']:['charge'];let m=pick(pool);if(m===e.lastX&&pool.length>1)m=pick(pool.filter(x=>x!==m));e.lastX=m;bossMove(e,m);return;}}
  return _b(e,dt,d,ux,uy);};}
function bossMove(e,m){const b=battle,p=player;
  if(m==='charge'){const n=e.p3?2:1;e.chg={t:0,warn:e.p3?.7:.95,dur:.55,v:e.p3?980:860,ang:Math.atan2(p.y-e.y,p.x-e.x),left:n-1};msg('舰魂蓄力冲锋！闪开红线',1.6);sfx('boom');}
  else if(m==='tide'){const safe=[];const n=e.p3?2:3;for(let i=0;i<n;i++){const a=rand(0,6.28),r=rand(150,280);safe.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r});}
    b.bz=b.bz||[];b.bz.push({k:'tide',x:p.x,y:p.y,safe,r:78,t:0,warn:e.p3?1.6:2,dmg:28});msg('虫巢潮汐！躲进白圈',2,true);shake(6);}
  else if(m==='meteor'){b.hz=b.hz||[];for(let i=0;i<8;i++){const a=rand(0,6.28),r=i?rand(40,200):0;b.hz.push({k:'bomb',sx:e.x,sy:e.y-240,x:p.x+Math.cos(a)*r+p.vx*.4,y:p.y+Math.sin(a)*r+p.vy*.4,r:56,t:-i*.14,land:1.1,dmg:20});}msg('虫巢陨星！',1.6);}}
function updBossX(dt){const b=battle,p=player;if(!b.bz||!b.bz.length)return;
  b.bz=b.bz.filter(z=>{z.t+=dt;if(z.k==='tide'){if(z.t>=z.warn&&!z.done){z.done=true;const ok=z.safe.some(s=>Math.hypot(p.x-s.x,p.y-s.y)<z.r);
        shake(16);sfx('boom');puff(p.x,p.y,24,'#c060ff',300,4,.5);if(!ok)hurt(z.dmg);else note('躲开了！','#bfffe0');
        for(const o of b.enemies)if(!o.dead&&!isBig(o)&&!z.safe.some(s=>Math.hypot(o.x-s.x,o.y-s.y)<z.r)&&Math.hypot(o.x-z.x,o.y-z.y)<700)rawDmg(o,9999,'#c060ff');}
      return z.t<z.warn+.5;}return false;});}
// 冲锋第二段（狂化时连冲两次）
{const _b2=bossAI;bossAI=function(e,dt,d,ux,uy){const c=e.chg;const r=_b2(e,dt,d,ux,uy);
  if(c&&!e.chg&&c.left>0){e.chg={t:0,warn:.45,dur:.5,v:c.v,ang:Math.atan2(player.y-e.y,player.x-e.x),left:c.left-1};}return r;};}
{const _df=drawChampFx;drawChampFx=function(){_df();const b=battle,t=b.time,e=b.boss;
  if(e&&!e.dead&&e.chg&&e.chg.t<e.chg.warn){const c=e.chg,k=c.t/c.warn,L0=c.v*c.dur;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(c.ang);
    ctx.fillStyle=`rgba(255,50,50,${.12+k*.18+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r*.8,L0,e.r*1.6);ctx.strokeStyle='rgba(255,90,70,.85)';ctx.lineWidth=3;ctx.strokeRect(0,-e.r*.8,L0,e.r*1.6);ctx.restore();}
  for(const z of b.bz||[]){if(z.k!=='tide')continue;const k=Math.min(1,z.t/z.warn);
    if(!z.done){ctx.save();ctx.fillStyle=`rgba(150,40,220,${.10+k*.22+Math.sin(t*24)*.04})`;ctx.beginPath();ctx.ellipse(z.x,z.y,700,700*.6,0,0,7);ctx.fill();
      ctx.fillStyle=`rgba(255,255,255,${.16+Math.sin(t*12)*.06})`;for(const s of z.safe){ctx.beginPath();ctx.ellipse(s.x,s.y,z.r,z.r*.6,0,0,7);ctx.fill();}
      ctx.strokeStyle=`rgba(255,255,255,${.7+Math.sin(t*12)*.25})`;ctx.lineWidth=4;
      for(const s of z.safe){ctx.beginPath();ctx.ellipse(s.x,s.y,z.r,z.r*.6,0,0,7);ctx.stroke();}
      ctx.strokeStyle='rgba(255,80,220,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(player.x,player.y-70,26,-Math.PI/2,-Math.PI/2+k*6.283);ctx.stroke();ctx.restore();}
    else{const a=1-(z.t-z.warn)/.5;ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.fillStyle='rgba(220,90,255,.45)';ctx.beginPath();ctx.ellipse(z.x,z.y,700,420,0,0,7);ctx.fill();ctx.restore();}}};}
{const _w=winBattle;winBattle=function(){const b=battle;if(b){b.bz=[];if(b.boss)b.boss.chg=null;}return _w.apply(this,arguments);};}

// ---------- 6. 十个新奇遇 ----------
function styleGive(tag,pre,hp){const c=STYLE_R.filter(r=>!R(r)&&RELICS[r].st===tag);if(hp)hurtRaw(hp);if(!c.length){run.crystals+=60;return pre+'可这一类的宝贝你都有了，换成了 60 晶石。';}
  const g=gainRelic(c[0]);return `${pre}得到了 ${RELICS[g].n}：${RELICS[g].d}。`;}
function payOr(n,ok){if(run.crystals<n)return `你摸了摸口袋，晶石不够 ${n}。对方把你请了出去。`;run.crystals-=n;return ok();}
EVENTS.push(
  {id:'dice',t:'万相族的骰子局',ic:'骰',text:'星港后巷，一个万相族庄家摇着六面都会变的骰子：“三阶的，敢不敢押？押中翻三倍。”围观的四阶在笑，等着看你输光。',
    o:[{t:'押 60 晶石',d:'一半几率拿回 180 晶石，一半几率输光',r:()=>payOr(60,()=>{if(Math.random()<.5){run.crystals+=180;return '骰子还没停，你的扳手已经敲在桌上。它停在你押的那面。庄家脸都绿了：+180 晶石。';}return '骰子在最后一刻变了面。你记住了庄家的脸。';})},
       {t:'押 15 生命',d:'一半几率赢一件遗物，一半几率白挨一刀',r:()=>{hurtRaw(15);if(Math.random()<.5){const g=gainRelic();return g?`你赢了。庄家把压箱底的东西推过来：${RELICS[g].n}。`:'你赢了，可他压箱底只剩 60 晶石。';}return '你输了，挨了一刀（-15 生命）。下次我会连本带利拿回来。';}},
       {t:'掀了他的桌子',d:'获得 25 晶石，直播间叫好',r:()=>{run.crystals+=25;return '桌子翻了，骰子滚了一地，底下全是磁铁。地上的晶石你顺手捡了 25 块。';}}]},
  {id:'zhaoqin',t:'赤鳞族公主比武招亲',ic:'擂',text:'赤鳞族公主在星港搭了个擂台：“谁打赢台上那只统领，台下的宝贝随便挑。三阶的就别上来丢人了。”',
    o:[{t:'上台',d:'打一场精英擂台（带词缀），赢了挑遗物',r:()=>{startBattle('elite');return false;}},
       {t:'在台下起哄',d:'获得 30 晶石',r:()=>{run.crystals+=30;return '你喊得最响。公主瞪了你一眼，赤鳞族的赌客却往你手里塞了 30 晶石，求你别喊了。';}}]},
  {id:'blackdoc',t:'黑市郎中',ic:'医',text:'一个看不出是哪族的郎中，袖子里藏着一排针：“我能把你脑子里忘掉的招式扎出来。代价嘛，要你一点血。”',
    o:[{t:'扎吧',d:'生命上限 -10，随机一门武功 +1 重',r:()=>{run.maxHpBase-=10;computeStats();run.hp=Math.min(run.hp,S.maxHp);return upRandSkill('针扎进去的时候，你想起来一招。');}},
       {t:'只买一贴止血膏',d:'花 30 晶石，回复 40% 生命',r:()=>payOr(30,()=>{healPct(.4);return '药膏凉丝丝的。郎中嘀咕：“三阶的也懂行。”';})}]},
  {id:'trapped',t:'被困的二阶文明',ic:'救',text:'一艘二阶文明的小船被四阶的拖曳光束吊在半空，船上的人在拍舷窗。四阶的舰长广播：“这是大会的事，三阶的别管。”',
    o:[{t:'砸了拖曳光束',d:'失去 15 生命，获得一件遗物',r:()=>{hurtRaw(15);const g=gainRelic();return g?`光束发生器被你一扳手砸烂了。二阶的人把传家宝塞给你：${RELICS[g].n}。四阶舰长在频道里一句话也没说。`:'光束发生器被你砸烂了。二阶的人没什么能给的，凑了 60 晶石。';}},
       {t:'把这段画面发上直播',d:'获得 40 晶石，伤害 +3%',r:()=>{run.crystals+=40;run.stat.dmg+=.03;return '直播间炸了，打赏刷了 40 晶石。四阶舰队灰溜溜地关了光束。';}}]},
  {id:'scout',t:'五阶的星探',ic:'探',text:'一个五阶星探拦住你：“你的数据我看了。运气不错，可惜三阶的天花板就在那儿。”',
    o:[{t:'当场让他看看天花板',d:'暴击率 +5%',r:()=>{run.stat.crit+=.05;return '你一指弹碎了他身边的护盾，又弹碎了他手里的数据板。“天花板？”星探的记录笔掉在了地上。';}},
       {t:'收下他的名片',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '名片背面是 60 晶石的兑换码。他说等你输了，可以来五阶当陪练。';}}]},
  {id:'gupool',t:'噬星族的蛊池',ic:'蛊',text:'虫巢深处有一池冒泡的绿水，里面的东西还活着。你认得这种气味。当年在白驼山闻过。',
    o:[{t:'把手伸进去',d:'失去 12 生命，获得一件毒系流派遗物',r:()=>styleGive('毒','池子里的东西咬了你一口，又松开了，像认出了老主人。',12)},
       {t:'舀一瓢带走',d:'获得遗物 阴阳蛊（已有则得 60 晶石）',r:()=>{if(R('yinyang')){run.crystals+=60;return '你已经有一罐了，这瓢换了 60 晶石。';}gainRelic('yinyang');return '一瓢里冷热两只蛊，正打得难解难分。得到了 阴阳蛊。';}}]},
  {id:'icecave',t:'冰洞的回声',ic:'冰',text:'这颗星的冰原底下，有一个和雪山里一模一样的冰洞。你走进去，回声在喊你的名字。',
    o:[{t:'在冰里坐一会儿',d:'获得遗物 寒玉床碎片（已有则得 60 晶石）',r:()=>{if(R('hanyu')){run.crystals+=60;return '你坐了一会儿，在冰缝里抠出 60 晶石。';}gainRelic('hanyu');return '冰很冷，你却觉得很熟悉。冰床的一角被你掰了下来：寒玉床碎片。';}},
       {t:'一拳把冰洞砸塌',d:'招式范围 +8%',r:()=>{run.stat.area+=.08;return '冰洞塌了。不管里面藏着什么，等我想起来，自己会回来拿。';}}]},
  {id:'puppets',t:'万相族的傀儡戏班',ic:'偶',text:'一个万相族傀儡师在星港演戏，台上的傀儡演的是“三阶地球人被五阶一招打趴”。观众笑成一片。',
    o:[{t:'上台改戏',d:'获得一件控制系流派遗物',r:()=>{const c=['shehun','lianshi'].filter(r=>!R(r));if(!c.length){run.crystals+=60;return '傀儡都被你演坏了，傀儡师赔了 60 晶石。';}const g=gainRelic(c[0]);return `你接过提线，让五阶傀儡给地球傀儡磕了三个头。全场安静了。傀儡师把吃饭的家伙塞给你：${RELICS[g].n}。`;}},
       {t:'拆了他的台子',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '台子塌了，傀儡师抱着钱箱跑了，落下 60 晶石。';}}]},
  {id:'replay',t:'主持席的慢镜头',ic:'放',text:'曜衡在全星域回放你上一场的慢镜头，一帧一帧地解说：“这一招，是运气。”',
    o:[{t:'对着镜头指出他看漏的一招',d:'随机一门武功 +1 重',r:()=>upRandSkill('“第三帧。你看漏了。”主持席沉默了两秒。你自己也看了一遍，')},
       {t:'要出场费',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '回放用了你的脸，就得付钱。大会财务很不情愿地转来 70 晶石。';}}]},
  {id:'smith',t:'岩甲族的铁匠铺',ic:'铁',text:'岩甲族老铁匠盯着你的扳手看了很久：“这东西……不是这个时代打的。”',
    o:[{t:'让他打磨扳手',d:'扳手 +1 重（满了则得 60 晶石）',r:()=>{if(run.skills.wrench>=SK.wrench.max){run.crystals+=60;return '老铁匠摸了半天，说没什么可磨的了，倒找你 60 晶石。';}const lv=gainSkill('wrench',true);return `老铁匠磨了一夜，扳手亮得能照人。扳手到了第 ${lv} 重。`;}},
       {t:'花 80 晶石打一支锥子',d:'获得遗物 穿心锥',r:()=>{if(R('chuanxin'))return '你已经有一支了。老铁匠请你喝了杯石头茶。';return payOr(80,()=>{gainRelic('chuanxin');return '锥子打好了，尖得能扎穿四阶战舰的装甲。得到了 穿心锥。';});}}]},
);
{const _rp=resultPanel;resultPanel=function(title,m){if(m===false)return;return _rp(title,m);};}

// ---------- 7. 前世残卷 ----------
const SCROLLS=[
  {id:'none',ic:'扳',n:'空手上路',d:'不带残卷，只有扳手。多拿 40 晶石',a:()=>{run.crystals+=40;}},
  {id:'xianglong',ic:'龙',n:'降龙残卷',d:'开局 降龙十八掌 2 重；生命上限 -15',a:()=>{run.maxHpBase-=15;}},
  {id:'hama',ic:'蛤',n:'毒经残卷',d:'开局 蛤蟆功 2 重；开局没有晶石',a:()=>{run.crystals=0;}},
  {id:'dugu',ic:'剑',n:'独孤残卷',d:'开局 独孤九剑 2 重；护甲 -1',a:()=>{run.stat.armor-=1;},need:['fqy'],hint:'在江湖旧梦里想起风清扬'},
  {id:'yunv',ic:'玉',n:'玉女残卷',d:'开局 玉女素心剑 2 重；移速 -6%',a:()=>{run.stat.speed-=.06;},need:['xln','yg'],hint:'想起小龙女或杨过'},
  {id:'jiuyang',ic:'阳',n:'九阳残卷',d:'开局 九阳神功 2 重；武功冷却 +8%',a:()=>{run.stat.cd-=.08;},need:['zwj'],hint:'想起张无忌'},
  {id:'tanzhi',ic:'指',n:'弹指残卷',d:'开局 弹指神通 2 重；生命上限 -10',a:()=>{run.maxHpBase-=10;},need:['hy'],hint:'想起黄药师'},
  {id:'liumai',ic:'脉',n:'六脉残卷',d:'开局 六脉神剑 2 重；生命上限 -15',a:()=>{run.maxHpBase-=15;},need:['dy'],hint:'想起段誉'},
  {id:'xixing',ic:'吸',n:'吸星残卷',d:'开局 吸星大法 2 重；生命上限 -20',a:()=>{run.maxHpBase-=20;},need:['lhc'],hint:'想起令狐冲'},
  {id:'jiuyin',ic:'阴',n:'九阴残卷',d:'开局 九阴白骨爪 2 重；每场战斗开始失去 5% 生命',a:()=>{run.flags.jyScroll=1;},wins:1,hint:'通关一次'},
];
function scrollOpen(s){if(!s.need&&!s.wins)return true;let m={};try{m=metaGet()||{};}catch(e){}const mem=m.mem||[];
  if(s.need&&s.need.some(x=>mem.includes(x)))return true;let w=0;try{w=cicGet().wins||0;}catch(e){}return s.wins&&w>=s.wins;}
function showScroll(next){state='story';const open=SCROLLS.filter(scrollOpen),locked=SCROLLS.filter(s=>!scrollOpen(s));
  const el=setUI(`<div class="panel book scrollp"><div class="sub" style="letter-spacing:.3em">前 世 残 卷</div><h2>带哪一卷上路</h2><p>冰洞里醒来时，你脑子里还剩几卷残缺的武功。挑一卷，先练熟它。</p>
    <div class="cards">${open.map((s,i)=>cardHtml({i,rar:s.id==='none'?1:3,seal:sealHtml(s.ic,'gold'),name:s.n,desc:s.d})).join('')}</div>
    ${locked.length?`<p class="scrlock">还有 ${locked.length} 卷没找回：${locked.map(s=>`${s.n}（${s.hint}）`).join('、')}</p>`:''}</div>`,'dim');
  bindCards(el,i=>{const s=open[i];if(!s)return;run.scroll=s.id;s.a();if(SK[s.id]){gainSkill(s.id,true);gainSkill(s.id,true);}computeStats();run.hp=S.maxHp;next();});}
{const _sb=showBoon;showBoon=function(){if(run&&!run.scrollDone){run.scrollDone=1;return showScroll(()=>_sb());}return _sb();};}
{const _sb2=startBattle;startBattle=function(kind){const r=_sb2(kind);if(run.flags.jyScroll&&battle)run.hp=Math.max(1,run.hp-S.maxHp*.05);return r;};}
