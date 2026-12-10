
// ===== v12：20 个趣味设计 =====
// ---------- 19 武林传承（局外成长） ----------
const META_UP={hp:{n:'根骨',d:'开局生命上限 +10'},dmg:{n:'力道',d:'伤害 +5%'},cry:{n:'家底',d:'开局晶石 +30'},rr:{n:'悟性',d:'每局多 1 次重新推演'},ult:{n:'偷天',d:'偷天换日大招充能快 15%'}};
const META_COST=[30,70,120];
function metaGet(){try{const m=JSON.parse(localStorage.getItem('wlxcz_meta')||'{}');m.rep=m.rep||0;m.lv=m.lv||{};return m;}catch(e){return {rep:0,lv:{}};}}
function metaSet(m){try{localStorage.setItem('wlxcz_meta',JSON.stringify(m));}catch(e){}}
function metaLv(k){return metaGet().lv[k]||0;}
function applyMetaStart(){const m=metaGet();run.maxHpBase+=10*(m.lv.hp||0);run.crystals+=30*(m.lv.cry||0);run.rerolls=1+(m.lv.rr||0);run.metaDmg=.05*(m.lv.dmg||0);run.ultNeed=Math.round(70*(1-.15*(m.lv.ult||0)));run.evo={};computeStats();run.hp=S.maxHp;}
function metaAward(){if(!run)return '';if(run.metaGot==null){const win=run.floorsDone>=NF;run.metaGot=run.floorsDone*8+Math.floor(run.kills/25)+(win?60:0);const m=metaGet();m.rep+=run.metaGot;metaSet(m);}
  return `<p class="sub" style="color:var(--yellow)">武林声望 +${run.metaGot}。回到标题，在「武林传承」里换永久加成。</p>`;}
function showMeta(){const m=metaGet();
  const el=setUI(`<div class="panel" style="max-width:760px"><div class="sub" style="letter-spacing:.3em">武 林 传 承</div><h2>声望 ${m.rep}</h2><p class="sub">每局结束都会攒下声望，倒下也算。加成永久生效。</p>
    ${Object.entries(META_UP).map(([k,u],i)=>{const lv=m.lv[k]||0,c=META_COST[lv];return `<div class="shopitem rar${lv>=3?4:2} ${lv>=3?'sold':m.rep<c?'poor':''}">${sealHtml(u.n[0],'gold')}<div class="info"><div class="nm">${u.n} · ${lv} / 3</div><div class="ds">${u.d}</div></div><div class="price">${lv>=3?'已满':c+' 声望'}</div><button class="btn ghost" data-up="${k}" ${lv>=3||m.rep<c?'disabled style="opacity:.35"':''}>修习</button></div>`;}).join('')}
    <div class="row" style="margin-top:18px"><button class="btn" id="back">返回</button></div></div>`,'dim');
  el.querySelectorAll('[data-up]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.up,m2=metaGet(),lv=m2.lv[k]||0,c=META_COST[lv];if(lv>=3||m2.rep<c)return;m2.rep-=c;m2.lv[k]=lv+1;metaSet(m2);sfx('lv');showMeta();}));
  el.querySelector('#back').addEventListener('click',showTitle);uiKey=e=>{if(e.code==='Escape')showTitle();};}

// ---------- 10 开局传承三选一 ----------
function showBoon(){
  const all=[
    {ic:'觉',n:'残存的记忆',d:'随机觉醒一门武功（第 1 重）',a:()=>{const k=pick(SKILL_POOL.filter(x=>!run.skills[x]));gainSkill(k,true);return `你想起了 ${SK[k].n}。`;}},
    {ic:'遗',n:'舱底的怪东西',d:'获得一件随机外星遗物',a:()=>{const g=gainAlien();return g?`你得到了 ${RELICS[g].n}。`:'';}},
    {ic:'晶',n:'团长的私房钱',d:'获得 120 晶石，但生命上限 -15',a:()=>{run.crystals+=120;run.maxHpBase-=15;computeStats();run.hp=Math.min(run.hp,S.maxHp);return '团长：“省着点花。”';}},
    {ic:'骨',n:'雪山里冻出来的筋骨',d:'生命上限 +25',a:()=>{run.maxHpBase+=25;computeStats();run.hp=S.maxHp;return '骨头咯咯作响。';}},
    {ic:'悟',n:'一夜没睡',d:'多 2 次重新推演，另得 40 晶石',a:()=>{run.rerolls+=2;run.crystals+=40;return '你把记忆里的招式翻来覆去想了一夜。';}},
  ];
  const opts=shuffle(all).slice(0,3);
  const el=setUI(`<div class="panel book"><div class="sub" style="letter-spacing:.3em">迫 降 之 后</div><h2>收拾行囊</h2><p>飞船残骸还在冒烟。出发之前，你只来得及带上一样东西。</p>
    <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:3,seal:sealHtml(o.ic,'gold'),name:o.n,desc:o.d})).join('')}</div></div>`,'dim');
  bindCards(el,i=>{opts[i].a();computeStats();showMap();});
}

// ---------- 7 战场词缀 / 8 燃烧精英 / 9 迷雾节点 ----------
const MODS={xue:{n:'血月',c:'血',d:'敌人血量 +40%，结算晶石翻倍'},chao:{n:'狂潮',c:'潮',d:'敌人多五成，经验 +50%'},kuang:{n:'富矿',c:'矿',d:'敌人掉晶石的几率翻三倍'},
  su:{n:'速战',c:'速',d:'时间短三成，敌人更快，结算晶石 +50%'},bao:{n:'宝藏',c:'宝',d:'场景异种必掉大宝箱'},burn:{n:'燃烧',c:'燃',d:'精英更强，打赢多得一件外星遗物'}};
NT.fogq={c:'?',n:'迷雾'};
ICONS.fogq=['............','..XXXXXXX...','.X.......X..','.X.XXXX..X..','..X....X.X..','.......X.X..','.....XX..X..','....X...X...','....X..X....','............','....XX......','....XX......'];
NODE_COL.fogq='#8a85a6';LEGEND_T.splice(LEGEND_T.length-1,0,'fogq');
function assignV12(){run.map.forEach((row,f)=>row.forEach(nd=>{if('mod' in nd)return;nd.mod=null;nd.fog=false;
  if(nd.type==='battle'&&f>=1&&Math.random()<.35)nd.mod=pick(['xue','chao','kuang','su','bao']);
  else if(nd.type==='elite'&&Math.random()<.4)nd.mod='burn';
  else if(!['battle','elite','boss'].includes(nd.type)&&f>=2&&f<NF-2&&Math.random()<.3)nd.fog=true;}));}
function nodeT(nd){return nd.fog&&!nd.done&&!reachable().includes(nd)?'fogq':nd.type;}
function nodeLbl(nd){if(nodeT(nd)==='fogq')return `?<span class="lbl">迷雾 · 走近才看得清</span>`;const m=nd.mod&&MODS[nd.mod];
  return `${NT[nd.type].c}<span class="lbl">${NT[nd.type].n}${m?' · '+m.n+'：'+m.d:''}</span>`;}
function modBadge(nd){const m=nd.mod&&MODS[nd.mod];if(!m||nd.done||nodeT(nd)==='fogq')return '';return `<i class="modb" title="${m.n}：${m.d}" style="left:calc(${nd.x*100}% + 26px);top:${nd._y-28}px">${m.c}</i>`;}

// ---------- 战斗开局 ----------
function startV12(){const b=battle,nd=run.pos;b.mod=nd&&nd.mod||null;
  if(b.mod==='su'&&b.kind==='battle')b.dur=Math.round(b.dur*.7);
  if(run.drill){b.drill=true;run.drill=false;}
  b.ult=b.ult||run.ultKeep||0;b.v12=true;
  if(b.kind==='battle'&&Math.random()<.45){const kill=Math.random()<.55;b.bounty=kill?{k:'kill',need:Math.round(35+DF(b.floor)*5),lim:35,t0:3}:{k:'nohit',need:20};}
  if(b.kind==='battle'&&Math.random()<.6)b.supAt=b.dur*rand(.35,.55);
  setTimeout(()=>{if(battle!==b)return;if(b.mod)note(`战场词缀 · ${MODS[b.mod].n}：${MODS[b.mod].d}`);
    if(b.bounty)setTimeout(()=>{if(battle===b)msg(b.bounty.k==='kill'?`悬赏：${b.bounty.lim} 秒内斩杀 ${b.bounty.need} 只`:`悬赏：连续 ${b.bounty.need} 秒不受伤`,3);},1800);
    if(b.drill)note('演武的手感还在：本场伤害 +25%');if(Math.random()<.5)dm(DM.start,2);},900);}

// ---------- 伤害倍率：4 背水一战 / 3 杀意 / 14 演武 ----------
function dmgMulV12(){const b=battle;if(!b||!b.v12)return 1+(run.metaDmg||0);let m=1+(run.metaDmg||0);
  if(run.hp<S.maxHp*.3)m*=1.25;if(b.rageT>b.time)m*=1.2;if(b.drill)m*=1.25;return m;}
function critV12(){const b=battle;return b&&b.pcT>b.time;}

// ---------- 击杀：1 大招充能 / 3 连斩杀意 / 5 稀有掉落 ----------
function v12Kill(e,noDrop){const b=battle;if(noDrop||!b)return;
  b.ult=Math.min(run.ultNeed||70,(b.ult||0)+(e.big?10:1));
  const s=b.streak||0;for(const th of [30,60,100])if(s>=th&&(b.strHit||0)<th){b.strHit=th;b.rageT=b.time+6;note(`${th} 连斩！杀意：伤害 +20%，持续 6 秒`);dm(DM.streak,3);
    if(th>=100)for(let i=0;i<10;i++)b.gems.push({x:player.x+rand(-120,120),y:player.y+rand(-120,120),v:3,k:'cry',fly:false,vx:0,vy:0});}
  if(!e.big){const r=Math.random();if(r<.006)dropV12(e,'meat');else if(r<.009)dropV12(e,'vac');else if(r<.015)dropV12(e,'gold');}}
function dropV12(e,k){const b=battle,s=SPR['ico_drop_'+k];if(s&&!GEMS[k])GEMS[k]=s.fr[0];if(!GEMS[k])return;b.gems.push({x:e.x,y:e.y,v:0,k,fly:false,vx:0,vy:0});}
function pickV12(g){const b=battle;if(g.k==='meat'){run.hp=Math.min(S.maxHp,run.hp+25);addNum(player.x,player.y-44,'+25',false);note('烤星兽肉！回复 25 生命');return true;}
  if(g.k==='vac'){for(const o of b.gems)o.fly=true;note('吸星珠：满地的晶石都飞过来了');sfx('lv');return true;}
  if(g.k==='gold'){b.crystals+=15;note('禾星金杯：+15 晶石');return true;}return false;}

// ---------- 2 极限闪避 ----------
function perfectDodge(){const b=battle,p=player;if(!b||(b.pdT||0)>b.time)return;b.pdT=b.time+1.2;b.pcT=b.time+2.5;b.hitstop=Math.max(b.hitstop,.12);
  b.ult=Math.min(run.ultNeed||70,(b.ult||0)+8);addNum(p.x,p.y-50,'极限闪避',true);fxSpr('ring',p.x,p.y,2,20);
  if(!b.pdOnce){b.pdOnce=true;note('极限闪避！接下来 2.5 秒必定暴击');dm(DM.dodge,2);}}

// ---------- 1 偷天换日（大招） ----------
function ultFire(){const b=battle,p=player;b.ult=0;stampFx('偷天换日');shake(18);b.hitstop=.28;sfx('boom');
  b.flashes.push({x:p.x,y:p.y,r:900,col:'#ffe08a',life:.35,max:.35});b.parts.push({ring:true,x:p.x,y:p.y,r:20,R:560,life:.5,max:.5,col:'rgba(255,224,138,'});
  const dmg=70+DF(b.floor)*12;for(const e of b.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<700)dmgEnemy(e,e.big?dmg*1.5:dmg,e.x-p.x,e.y-p.y,420);
  for(const bl of b.ebul){bl.own=true;bl.vx*=-1.4;bl.vy*=-1.4;bl.dmg=20;bl.life=1.5;}
  for(const k in b.skillT)b.skillT[k]=0;
  dm(DM.ult,4);if(!run.ultSeen){run.ultSeen=true;council('白昼议长','……三阶文明，偷到了我们的东西？查。');}}

// ---------- 6 补给空投 / 18 悬赏 ----------
function updV12(dt){const b=battle,p=player;if(!b||!b.v12||b.won)return;
  if((keys.KeyE||keys.KeyQ)&&b.ult>=(run.ultNeed||70))ultFire();
  if(b.supAt&&!b.sup&&b.time>b.supAt){const a=rand(0,6.28);b.sup={x:p.x+Math.cos(a)*220,y:p.y+Math.sin(a)*170,t:0,got:false};note('禾星补给舱空投！去捡');}
  const s=b.sup;if(s&&!s.got){s.t+=dt;if(s.t>.9&&Math.hypot(p.x-s.x,p.y-s.y)<46){s.got=true;sfx('lv');puff(s.x,s.y,20,'#ffd070',200,3,.5);
    const r=pick(['heal','rage','cry','ult']);
    if(r==='heal'){healPct(.3);note('补给：急救包，回复 30% 生命');}else if(r==='rage'){b.rageT=b.time+8;note('补给：禾星辣酱，8 秒内伤害 +20%');}
    else if(r==='cry'){b.crystals+=40;note('补给：一袋晶石，+40');}else{b.ult=Math.min(run.ultNeed||70,b.ult+Math.round((run.ultNeed||70)*.5));note('补给：能量罐，偷天换日充能 +50%');}}}
  const bt=b.bounty;if(bt&&!bt.done&&!bt.fail){
    if(bt.k==='kill'){if(bt.base==null&&b.time>=bt.t0)bt.base=b.kills;if(bt.base!=null){bt.got=b.kills-bt.base;if(bt.got>=bt.need)bountyWin(bt);else if(b.time-bt.t0>bt.lim){bt.fail=true;note('悬赏失败：时间到了');}}}
    else{const since=b.time-(b.lastHurtT||0);bt.got=Math.min(bt.need,since);if(since>=bt.need)bountyWin(bt);}}
  if(run.hp<S.maxHp*.3&&!b.lowSeen){b.lowSeen=true;dm(DM.low,3);note('背水一战：生命低于 30%，伤害 +25%');}
  if(b.champ&&!b._chS){b._chS=true;dm(DM.champ,2);}
  if(b.champ&&b.champ.dead&&!b._chD){b._chD=true;dm(DM.champKill,3);if(!run.champSeen){run.champSeen=true;council('万相议长','这只异种我们养了很久。你倒是下得去手。');}}}
function bountyWin(bt){const b=battle;bt.done=true;b.crystals+=40;b.ult=Math.min(run.ultNeed||70,b.ult+15);note('悬赏完成：+40 晶石，大招充能 +15');dm(DM.bounty,2);}

// ---------- 16 直播弹幕 / 17 议长点评 ----------
const DM={start:['开播了开播了','飞雨哥今天打几层','前排兜售扳手','岩甲族老哥报到','禾二丫呢？','今天也要打脸四阶'],
  streak:['杀疯了！！！','这连斩我截图了','四阶的看见没','手速是真的快','扳手战神 YYDS','这才叫幸存者','护航舰队在哪？笑死'],
  low:['稳住啊！！','别死别死别死','快吃药！','血条要没了','我心跳比他快','禾二丫已经哭了'],
  champ:['那是什么东西','好大一只','这还是一关的怪吗','跑啊！','我赌他打得过'],champKill:['异种被干掉了！','宝箱！宝箱！','这也行？？','三阶打赢了五阶的怪'],
  dodge:['刚才那是什么身法','擦着躲过去了','极限操作','我反应过来他已经躲完了'],ult:['偷！天！换！日！','全屏了全屏了','这是什么招？？','议长们坐不住了','武侠小说是纪录片实锤'],
  bounty:['悬赏到手','赚翻了','禾二丫：记账记账']};
function dm(pool,n){if(!pool)return;let box=document.getElementById('dm');if(!box){box=document.createElement('div');box.id='dm';const u=document.getElementById('ui');document.body.insertBefore(box,u);}
  const cols=['#fff','#ffd23c','#7fe8c4','#c9a8ff','#ff8a72'];shuffle(pool.slice()).slice(0,n||2).forEach((t,i)=>{const s=document.createElement('span');s.textContent=t;
    dm.lane=((dm.lane||0)+1+Math.floor(Math.random()*2))%5;s.style.top=(8+dm.lane*36)+'px';s.style.color=cols[Math.floor(Math.random()*cols.length)];s.style.animationDelay=(i*.45)+'s';box.appendChild(s);setTimeout(()=>s.remove(),8500);});}
function council(who,t){let c=document.getElementById('cn');if(c)c.remove();c=document.createElement('div');c.id='cn';c.innerHTML=`<div class="cn-h">${esc(who)}</div><div class="cn-t">${esc(t)}</div>`;document.body.appendChild(c);
  setTimeout(()=>c.classList.add('out'),4600);setTimeout(()=>c.remove(),5200);}

// ---------- 画面：补给舱、大招条、悬赏、增益 ----------
function drawV12Lo(){const b=battle,s=b&&b.sup;if(!s||s.got)return;const im=propImg('crate2'),q=w2l(s.x,s.y),drop=s.t<.9?Math.round((1-s.t/.9)*90):0;
  LC.drawImage(shadowTex(9),q.x-9,q.y-2);if(im)LC.drawImage(im,Math.round(q.x-im.width/2),Math.round(q.y-im.height-drop));
  if(drop>0){LC.fillStyle='rgba(255,220,140,.5)';LC.fillRect(q.x,q.y-drop-60,1,60);}}
function drawV12Glow(){const b=battle,s=b&&b.sup;if(!s||s.got)return;const q=w2l(s.x,s.y);glow(q.x,q.y-8,12+Math.sin(b.time*5)*3,'#ffd070',.6);
  EC.fillStyle='rgba(255,224,138,.35)';EC.fillRect(q.x,q.y-60,1,50);}
function drawHUD12(){const b=battle;if(!b||!b.v12||state!=='battle')return;const F=hudF(),Z=F/24,need=run.ultNeed||70,k=Math.min(1,(b.ult||0)/need);
  const ss=Math.round(56*Z),w=Math.round(330*Z),x=16*Z,y=H-ss-30*Z-34*Z;
  SC.fillStyle='rgba(8,6,16,.85)';SC.fillRect(x,y,w,14*Z);SC.fillStyle=k>=1?(Math.floor(b.time*6)%2?'#ffe08a':'#ffb03c'):'#c9a24a';SC.fillRect(x+2*Z,y+2*Z,(w-4*Z)*k,10*Z);
  SC.strokeStyle=k>=1?'#ffe08a':'#3a3452';SC.lineWidth=2;SC.strokeRect(x+1,y+1,w-2,14*Z-2);
  txt(k>=1?'按 E · 偷天换日！':`偷天换日 ${Math.floor(k*100)}%`,x+w+10*Z,y+13*Z,F,k>=1?'#ffe08a':'#a8a2c0','left');
  const bt=b.bounty;if(bt){const t=bt.done?'悬赏完成 ✓':bt.fail?'悬赏失败':bt.k==='kill'?`悬赏 · 斩杀 ${bt.got||0} / ${bt.need}　剩 ${Math.max(0,Math.ceil(bt.lim-(b.time-bt.t0)))} 秒`:`悬赏 · 不受伤 ${Math.floor(bt.got||0)} / ${bt.need} 秒`;
    txt(t,W/2,118*Z,F,bt.done?'#7fe8c4':bt.fail?'#8a85a6':'#ffd23c','center');}
  const tags=[];if(run.hp<S.maxHp*.3)tags.push(['背水一战 +25%','#ff5a5a']);if(b.rageT>b.time)tags.push([`杀意 +20% · ${Math.ceil(b.rageT-b.time)}`,'#ff9a3c']);if(b.pcT>b.time)tags.push(['必定暴击','#ffe08a']);if(b.drill)tags.push(['演武 +25%','#7fe8c4']);if(b.mod)tags.push([`词缀 · ${MODS[b.mod].n}`,'#c9a8ff']);
  tags.forEach((t,i)=>txt(t[0],16*Z,140*Z+i*30*Z,F,t[1],'left'));}

// ---------- 11 升级：重新推演 / 放弃换晶石；12 武功化境 ----------
const EVO_D={yunv:'飞剑 +2 柄',jiuyang:'回血翻倍',lingbo:'闪避率 +8%',taiji:'太极圈快 40%'};
function evoOK(k){if(k==='wrench'||!run.evo||run.evo[k]||run.skills[k]<SK[k].max)return false;const c=comboOf(k);if(!c)return false;const pt=c[0]===k?c[1]:c[0];return !!run.skills[pt];}
function levelChoices(){
  const opts=[];
  for(const k in run.skills)if(run.skills[k]<SK[k].max)opts.push({t:'up',k,w:k==='wrench'?.5:3});
  for(const k in run.skills)if(evoOK(k))opts.push({t:'evo',k,w:5});
  if(skillCount()<6)for(const k of SKILL_POOL)if(!run.skills[k])opts.push({t:'new',k,w:1.6});
  for(const k in STATS)opts.push({t:'stat',k,w:.9});
  const out=[];while(out.length<3&&opts.length){let s=0;for(const o of opts)s+=o.w;let r=Math.random()*s,i=0;for(;i<opts.length;i++){r-=opts[i].w;if(r<=0)break;}out.push(opts.splice(Math.min(i,opts.length-1),1)[0]);}
  return out;
}
function openLevelUp(){
  const b=battle;b.paused=true;sfx('lv');
  if(!run.systemOn){run.systemOn=true;
    dialog([{sys:true,who:'系 统',ic:'系',t:'检测到宿主濒临死亡。'},{sys:true,who:'系 统',ic:'系',t:'偷天换日 · 记忆库，启动。'},{sys:true,who:'系 统',ic:'系',t:'解锁：降龙十八掌 · 第一重。'},{sys:true,who:'系 统',ic:'系',t:'斩杀攒满充能后，按 E 释放「偷天换日」。'},{who:'历飞雨',ic:'历',t:'……这一掌，我好像打过很多次。'}],
      ()=>{gainSkill('xianglong');b.pendingLv--;stampFx('降龙');if(b.pendingLv>0)openLevelUp();else resume();});
    return;}
  const ch=levelChoices();
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">打 通 经 脉 · 第 ${run.level-b.pendingLv+1} 重</div><h2>偷天换日 · 有所悟</h2>
    <div class="cards">${ch.map((o,i)=>{
      if(o.t==='stat'){const s=STATS[o.k];return cardHtml({i,rar:1,seal:sealHtml(s.ic,''),name:s.n,tag:'经脉',desc:s.d});}
      const s=SK[o.k];
      if(o.t==='evo'){const c=comboOf(o.k),pt=c[0]===o.k?c[1]:c[0];return cardHtml({i,rar:4,seal:sealHtml(s.ic,'gold'),name:`${s.n} · 化境`,tag:`合璧 ${SK[pt].n} · 武功进化`,desc:EVO_D[o.k]?`化境：${EVO_D[o.k]}`:'化境：出招快 40%，招式脱胎换骨'});}
      const lv=run.skills[o.k]||0,cb=comboOf(o.k),partner=cb&&(cb[0]===o.k?cb[1]:cb[0]),cbOn=cb&&run.skills[partner];
      return cardHtml({i,rar:o.t==='new'?3:(lv+1>=s.max?4:2),seal:sealHtml(s.ic,s.seal),name:s.n,tag:o.t==='new'?`${s.k} · 新觉醒 · ${s.from}`:`${s.k} · ${lv}重 → ${lv+1}重${lv+1>=s.max?' · 大成，凑齐组合可化境':''}`,desc:s.d[lv],combo:cb?(cbOn?`${cb[2]} · 伤害 +12%`:`${cb[2]} · 差${SK[partner].n}`):null});}).join('')}</div>
    <div class="row lvbtns" style="margin-top:16px"><button class="btn ghost" id="rr" ${run.rerolls>0?'':'disabled style="opacity:.35"'}>重新推演（R · 剩 ${run.rerolls||0} 次）</button><button class="btn ghost" id="skip">放下不练，换 15 晶石（S）</button></div></div>`,'dim');
  const done=()=>{computeStats();b.pendingLv--;clearUI();if(b.pendingLv>0)openLevelUp();else resume();};
  bindCards(el,i=>{const o=ch[i];if(o.t==='stat')STATS[o.k].a();else if(o.t==='evo'){run.evo[o.k]=true;stampFx('化境');dm(['化境了！！','这招变了','进化！'],2);}else gainSkill(o.k);done();});
  const rr=()=>{if(run.rerolls>0){run.rerolls--;openLevelUp0();}},sk=()=>{b.crystals+=15;done();};
  el.querySelector('#rr').addEventListener('click',rr);el.querySelector('#skip').addEventListener('click',sk);
  const k0=uiKey;uiKey=e=>{if(e.code==='KeyR')rr();else if(e.code==='KeyS')sk();else k0(e);};
}
function openLevelUp0(){battle.paused=true;openLevelUp();}
function applyV12(){if(!run.evo)return;if(run.evo.jiuyang)S.regen*=2;if(run.evo.lingbo)S.dodge+=.08;if(run.evo.yunv)S.proj+=0;}
function evoCd(id){return run.evo&&run.evo[id]?.6:1;}

// ---------- 13 商队刷新 ----------
function shopRerollCost(){if(run._rrPos!==run.pos){run._rrPos=run.pos;run.shopRr=0;}return 20+15*run.shopRr;}

// ---------- 15 精英：偷学三选一 ----------
const STEALS=[{n:'骨刃 · 伤害 +8%',ic:'刃',a:()=>run.stat.dmg+=.08},{n:'魂火 · 暴击 +5%',ic:'火',a:()=>run.stat.crit+=.05},{n:'骨盾 · 护甲 +1',ic:'盾',a:()=>run.stat.armor+=1},{n:'疾步 · 移速 +6%',ic:'步',a:()=>run.stat.speed+=.06},
  {n:'虫鸣 · 冷却 -5%',ic:'鸣',a:()=>run.stat.cd+=.05},{n:'甲壳 · 生命上限 +20',ic:'壳',a:()=>{run.stat.maxhp+=20;run.hp+=20;}},{n:'复眼 · 范围 +8%',ic:'眼',a:()=>run.stat.area+=.08}];
function chooseSteal(b){const opts=shuffle(STEALS.slice()).slice(0,3);state='reward';
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">偷 天 换 日</div><h2>挑一样它的本事偷走</h2><p class="sub">统领的尸体还在抽搐。【偷天换日】能从它身上偷走一样东西。</p>
    <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:3,seal:sealHtml(o.ic,'alien'),name:o.n,desc:'偷来的外星本事，永久生效'})).join('')}</div></div>`,'dim');
  bindCards(el,i=>{b.stealPick=opts[i];endBattle();});}

// ---------- 20 宝箱老虎机 ----------
function chestRolls(boss){const r=Math.random();if(boss)return r<.25?5:3;return r<.12?5:r<.45?3:2;}
