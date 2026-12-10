// ================= v31：江湖名册（任务解锁 + 图鉴） =================
function cdx(){let c={};try{c=JSON.parse(localStorage.getItem('wlxcz_codex')||'{}');}catch(_){}c.q=c.q||{};c.st=c.st||{};c.seen=c.seen||{};for(const k of ['sk','relic','mon','ev','champ'])c.seen[k]=c.seen[k]||{};return c;}
let CDX=cdx();function cdxSave(){try{localStorage.setItem('wlxcz_codex',JSON.stringify(CDX));}catch(_){}}
function qd(){return run&&(run.q||(run.q={}));}
function qInc(k,n,life){const q=qd();if(q)q[k]=(q[k]||0)+(n||1);if(life){CDX.st[k]=(CDX.st[k]||0)+(n||1);}}
function lifeInc(k,n){CDX.st[k]=(CDX.st[k]||0)+(n||1);}
// ---- 新遗物：完成任务才会进入掉落池 ----
const NEW_RELICS={
 r_bixue:{n:'碧血丹心',ic:'丹',d:'生命低于 30% 时，伤害 +30%',lore:'袁崇焕的旧物，越到绝境越烫手。',ico:'yinxin'},
 r_chunqiu:{n:'春秋扇',ic:'扇',d:'冲刺冷却 -25%',lore:'一扇扇出去，光阴都慢了半拍。',ico:'xiangwei'},
 r_jinzhui:{n:'金蛇锥',ic:'锥',d:'暴击率 +8%',lore:'金蛇郎君的暗器，专打要害。',ico:'jinshe'},
 r_xuanbing:{n:'玄冰碧火酒',ic:'酒',d:'每场战斗开始回复 15% 生命',lore:'一口冰一口火，喝完浑身通泰。',ico:'hulu'},
 r_tiancan:{n:'天蚕丝甲',ic:'甲',d:'护甲 +2',lore:'刀枪不入的天蚕丝，穿在里面看不出来。',ico:'ruanwei'},
 r_daoqiao:{n:'屠龙刀鞘',ic:'鞘',d:'对精英、冠军和首领伤害 +25%',lore:'刀没了，鞘还在。鞘里还留着号令天下的杀气。',ico:'tulong'},
 r_xiangnang:{n:'九花香囊',ic:'囊',d:'拾取范围 +40%',lore:'桃花岛的香囊，晶石闻着味就飞过来。',ico:'baonang'},
 r_qishang:{n:'七伤拳谱',ic:'伤',d:'每斩杀一个敌人，回复 0.5 生命',lore:'先伤己再伤人。你偷学的时候把伤己那页撕了。',ico:'chonghou'},
 r_lvzhu:{n:'绿竹琴',ic:'琴',d:'偷天换日的武功暴涨多 3 秒',lore:'笑傲江湖曲谱的琴，弹起来手上的劲都顺了。',ico:'yuxiao'},
 r_tongmu:{n:'童姥令',ic:'令',d:'倒戈的小兵多打 50% 的时间',lore:'灵鹫宫的令牌，见令如见天山童姥。',ico:'xinbiao'}};
for(const k in NEW_RELICS){const r=NEW_RELICS[k];RELICS[k]={n:r.n,ic:r.ic,d:r.d,lore:r.lore};if(SPRITE_DATA['ico_'+r.ico]&&!SPRITE_DATA['ico_'+k])SPRITE_DATA['ico_'+k]=SPRITE_DATA['ico_'+r.ico];}
const RELIC_LOCK={};
function relicUnlocked(r){return !RELIC_LOCK[r]||!!CDX.q[RELIC_LOCK[r]];}
{const _d=dmgMulV12;dmgMulV12=function(){let m=_d.apply(this,arguments);if(run&&R('r_bixue')&&run.hp<S.maxHp*.3)m*=1.3;return m;};}
{const _c=computeStats;computeStats=function(){const r=_c.apply(this,arguments);if(run&&S){if(R('r_chunqiu')&&S.dashCd)S.dashCd*=.75;if(R('r_jinzhui'))S.crit+=.08;if(R('r_tiancan'))S.armor+=2;if(R('r_xiangnang')&&S.magnet)S.magnet*=1.4;}return r;};}
{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){if(e&&run&&R('r_daoqiao')&&isBig(e))base*=1.25;return _d(e,base,kx,ky,knock);};}
{const _c=charm;charm=function(e,t,p){if(run&&R('r_tongmu'))t*=1.5;const ok=_c(e,t,p);if(ok)qInc('ch');return ok;};}
// ---- 记数 ----
{const f=poison;poison=function(e,p,t,sp){qInc('po');return f(e,p,t,sp);};}
{const f=bleed;bleed=function(e,n,p,mx){qInc('bl');return f(e,n,p,mx);};}
{const f=burn;burn=function(e,p,mx){qInc('bu');return f(e,p,mx);};}
{const f=stun;stun=function(e,t){qInc('stn');return f(e,t);};}
{const f=chill;chill=function(e,need,ft,vf){const was=e.frozenT>0;const r=f(e,need,ft,vf);if(!was&&e.frozenT>0)qInc('fz');return r;};}
{const f=perfectDodge;perfectDodge=function(){qInc('pd');return f.apply(this,arguments);};}
{const f=ultFire;ultFire=function(){const b=battle;const was=b&&b.surge;const r=f.apply(this,arguments);if(b&&!was&&b.surge)qInc('ult');return r;};}
{const f=killEnemy;killEnemy=function(e,noDrop){const was=e&&!e.dead;const r=f(e,noDrop);if(was&&e.dead&&!noDrop&&battle){lifeInc('kills');if(battle.surge)qInc('sk');if(e===battle.elite)qInc('elite');}return r;};}
{const f=slapWin;slapWin=function(){const b=battle;if(b&&b.slap&&b.kind!=='boss')qInc('slap');return f();};}
{const f=winBattle;winBattle=function(){const b=battle,was=b&&b.won;const r=f.apply(this,arguments);if(b&&!was&&b.won){if(b.lastHurtT==null)qInc('nohit');if(run.hp<S.maxHp*.1)qInc('lowwin');
   if(b.shr)qInc('shr',b.shr.filter(o=>o.done).length);setTimeout(qCheck,400);}return r;};}
{const f=gameOver;gameOver=function(){lifeInc('deaths');const r=f.apply(this,arguments);setTimeout(qCheck,300);return r;};}
{const f=victory;victory=function(){run.a1win=1;run.a1t=Date.now()-run.start;lifeInc('a1win');qCheck();return f.apply(this,arguments);};}
{const f=boss2Win;boss2Win=function(){run.a2win=1;lifeInc('a2win');qCheck();return f.apply(this,arguments);};}
{const f=showShop;showShop=function(){run._shopC=run.crystals;return f.apply(this,arguments);};}
{const f=showMap;showMap=function(...a){if(run&&run._shopC!=null){qInc('spend',Math.max(0,run._shopC-run.crystals));run._shopC=null;}qCheck();seenSync();return f.apply(this,a);};}
{const f=fuseGain;fuseGain=function(o){const r=f(o);if(o.t==='fuse')qInc('fuse');else qInc('dual');qCheck();return r;};}
{const f=monIntro;monIntro=function(m){CDX.seen.mon[m.k]=1;cdxSave();return f(m);};}
function seenSync(){if(!run)return;for(const k in run.skills)CDX.seen.sk[k]=1;for(const k of run.relics)CDX.seen.relic[k]=1;for(const k of (run.evs||[]))CDX.seen.ev[k]=1;cdxSave();}
{const f=showEvent2;showEvent2=function(){const r=f.apply(this,arguments);try{const h=UI.querySelector('h2');const e=EV2.find(x=>h&&x.t===h.textContent);if(e){CDX.seen.ev[e.id]=1;cdxSave();}}catch(_){}return r;};}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);const b=battle;if(b&&!b._cs&&b.time>1){b._cs=1;for(const e of b.enemies)if(e.champ&&e.cfg&&e.cfg.n)CDX.seen.champ[e.cfg.n]=1;}if(b&&b.time>1&&((b._cs2=(b._cs2||0)+dt)>3)){b._cs2=0;for(const e of b.enemies)if(e.champ&&e.cfg&&e.cfg.n&&!e.rival)CDX.seen.champ[e.cfg.n]=1;}};}
// ---- 50 个任务 ----
const SKN=()=>Object.keys(run.skills).filter(k=>k!=='wrench'&&!SK[k].fuse);
const Q5=()=>SKN().filter(k=>run.skills[k]>=5).length;
const QN=(k)=>(run&&run.q&&run.q[k])||0;
const QUESTS=[
 ['k1','初出茅庐','累计斩杀 500 个敌人',()=>(CDX.st.kills||0)>=500,{rep:20}],
 ['k2','杀星降世','累计斩杀 2000 个敌人',()=>(CDX.st.kills||0)>=2000,{relic:'r_qishang'}],
 ['k3','万人敌','累计斩杀 5000 个敌人',()=>(CDX.st.kills||0)>=5000,{rep:80}],
 ['k4','屠尽星海','累计斩杀 10000 个敌人',()=>(CDX.st.kills||0)>=10000,{rep:150}],
 ['k5','一局八百','一局斩杀 800 个敌人',()=>run.kills>=800,{rep:50}],
 ['f5','崭露头角','一局走到第 5 层',()=>gF()>=5,{rep:15}],
 ['f10','渐入佳境','一局走到第 10 层',()=>gF()>=10,{rep:30}],
 ['f15','直捣虫巢','一局走到第 15 层',()=>gF()>=15,{relic:'r_xuanbing'}],
 ['a1','第一幕通关','打败虫巢母舰',()=>!!run.a1win,{rep:60}],
 ['a2','海选冠军','打败海选决赛的戈萨',()=>!!run.a2win,{rep:120}],
 ['lv20','打通任督','一局境界到第 20 重',()=>run.level>=20,{rep:30}],
 ['lv30','经脉全开','一局境界到第 30 重',()=>run.level>=30,{rep:60}],
 ['s5','一门大成','一局把一门武功练到五重',()=>Q5()>=1,{rep:20}],
 ['s55','三门大成','一局三门武功同时五重',()=>Q5()>=3,{relic:'r_jinzhui'}],
 ['s6','博采众长','一局同时会六门武功（不算扳手）',()=>SKN().length>=6,{rep:30}],
 ['cb','双剑合璧','一局凑齐一组组合技',()=>COMBOS.some(c=>run.skills[c[0]]&&run.skills[c[1]]),{rep:20}],
 ['evo','化境','一局让一门武功化境',()=>run.evo&&Object.keys(run.evo).some(k=>run.evo[k]),{rep:40}],
 ['fu1','合璧初成','第一次练成合璧绝学',()=>QN('fuse')>=1,{rep:40}],
 ['fu2','双璧','一局练成两招合璧绝学',()=>QN('fuse')>=2,{relic:'r_lvzhu'}],
 ['fu6','合璧图谱','累计发现 6 种合璧绝学',()=>Object.keys(metaGet().fuseSeen||{}).length>=6,{rep:100}],
 ['dual','双修','一局练成一次双修',()=>QN('dual')>=1,{rep:25}],
 ['po','万毒之宗','一局让敌人中毒 300 次',()=>QN('po')>=300,{rep:30}],
 ['bl','血染擂台','一局让敌人流血 300 次',()=>QN('bl')>=300,{relic:'r_bixue'}],
 ['bu','烈火焚星','一局让敌人灼烧 200 次',()=>QN('bu')>=200,{rep:30}],
 ['fz','冰封千里','一局冻住 50 个敌人',()=>QN('fz')>=50,{rep:30}],
 ['stn','点穴手','一局让敌人定身或眩晕 150 次',()=>QN('stn')>=150,{rep:30}],
 ['ch','号令群豪','一局让 30 个敌人倒戈',()=>QN('ch')>=30,{relic:'r_tongmu'}],
 ['u3','偷天三次','一局用 3 次偷天换日',()=>QN('ult')>=3,{rep:40}],
 ['u100','暴涨百杀','偷天换日暴涨期间累计斩杀 100 个',()=>QN('sk')>=100,{rep:40}],
 ['sh5','四处看看','一局触发 5 个神坛或机关',()=>QN('shr')>=5,{relic:'r_xiangnang'}],
 ['trap','机关大师','一局踩响暗器机关 6 次',()=>QN('trap')>=6,{rep:30}],
 ['scr','秘籍收藏家','累计读对 3 本残缺秘籍',()=>(CDX.st.scroll||0)>=3,{rep:40}],
 ['rv1','你记住了','打败一次宿敌',()=>(run.rvBeat||0)>=1,{rep:25}],
 ['rv2','收服','把宿敌收为帮手',()=>!!(run.rv&&run.rv.ally),{rep:60}],
 ['rv3','当众打脸','当众羞辱宿敌',()=>QN('shame')>=1,{rep:60}],
 ['sl5','改口大会','一局让 5 个外星人当场改口',()=>QN('slap')>=5,{rep:40}],
 ['nh','滴水不漏','一场战斗一滴血不掉',()=>QN('nohit')>=1,{rep:30}],
 ['el3','精英猎手','一局打败 3 个精英',()=>QN('elite')>=3,{relic:'r_daoqiao'}],
 ['cry','富甲一方','一局手上攒到 500 晶石',()=>run.crystals>=500,{rep:30}],
 ['spd','一掷千金','一局在商队花掉 400 晶石',()=>QN('spend')>=400,{relic:'r_tiancan'}],
 ['xm1','压住心魔','压一重心魔通关第一幕',()=>!!run.a1win&&(run.xm||0)>=1,{rep:60}],
 ['xm5','心魔五重','压五重心魔通关第一幕',()=>!!run.a1win&&(run.xm||0)>=5,{rep:150}],
 ['xm10','魔头本色','压十重心魔通关第一幕',()=>!!run.a1win&&(run.xm||0)>=10,{rep:300}],
 ['pd','凌波无影','一局极限闪避 20 次',()=>QN('pd')>=20,{relic:'r_chunqiu'}],
 ['low','绝境翻盘','生命低于 10% 时赢下一场',()=>QN('lowwin')>=1,{rep:40}],
 ['wr','一把扳手走天下','只用扳手走到第 5 层',()=>gF()>=5&&SKN().length===0,{rep:60}],
 ['seed','种子选手','海选升入种子组',()=>(run.rank2||0)>=2,{rep:50}],
 ['fast','速通','15 分钟内通关第一幕',()=>!!run.a1win&&run.a1t<15*60000,{rep:80}],
 ['die5','屡败屡战','累计倒下 5 次',()=>(CDX.st.deaths||0)>=5,{rep:30}],
 ['all','江湖传说','完成 40 个江湖名册任务',()=>Object.keys(CDX.q).length>=40,{rep:300}]];
for(const q of QUESTS)if(q[4].relic)RELIC_LOCK[q[4].relic]=q[0];
function qCheck(){if(!run)return;let any=false;for(const q of QUESTS){if(CDX.q[q[0]])continue;let ok=false;try{ok=q[3]();}catch(_){}
  if(ok){CDX.q[q[0]]=1;any=true;const rw=q[4];let t='';if(rw.rep){const m=metaGet();m.rep+=rw.rep;metaSet(m);t=`武林声望 +${rw.rep}`;}if(rw.relic)t=`新遗物「${RELICS[rw.relic].n}」加入掉落池`;
    const s=`江湖名册 · ${q[1]}：${t}`;if(state==='battle'&&battle&&!battle.paused)note(s,'#ffd23c');else toast(s);}}
  if(any)cdxSave();}
// ---- 名册界面 ----
let CDX_TAB='q';
function showCodex(){seenSync();const tabs=[['q','任务'],['sk','武功'],['relic','遗物'],['mon','外星人'],['ev','奇遇']];
  const done=Object.keys(CDX.q).length;let body='';
  if(CDX_TAB==='q')body=`<div class="cdxq">${QUESTS.map(q=>{const ok=CDX.q[q[0]],rw=q[4];return `<div class="cq ${ok?'ok':''}"><b>${ok?'✓':'○'} ${esc(q[1])}</b><span>${esc(q[2])}</span><em>${rw.relic?'解锁遗物 · '+esc(RELICS[rw.relic].n):'声望 +'+rw.rep}</em></div>`;}).join('')}</div>`;
  else if(CDX_TAB==='sk')body=`<div class="cdxg">${Object.keys(SK).map(k=>{const s=SK[k],ok=CDX.seen.sk[k]||k==='wrench';return `<div class="cg ${ok?'':'lock'}"><span class="cgi">${ok?s.ic:'？'}</span><b>${ok?esc(s.n):'？？？'}</b><small>${ok?esc(s.from||''):(s.fuse?'合璧绝学':'未遇见')}</small></div>`;}).join('')}</div>`;
  else if(CDX_TAB==='relic')body=`<div class="cdxg">${Object.keys(RELICS).map(k=>{const r=RELICS[k],ok=CDX.seen.relic[k],lk=!relicUnlocked(k);return `<div class="cg ${ok?'':'lock'}"><span class="cgi">${ok?r.ic:lk?'锁':'？'}</span><b>${ok?esc(r.n):lk?'未解锁':'？？？'}</b><small>${ok?esc(r.d):lk?'完成名册任务解锁':'还没拿到过'}</small></div>`;}).join('')}</div>`;
  else if(CDX_TAB==='mon'){const champs=[...Object.values(CHAMPS||{}),...(typeof ELITE2!=='undefined'?ELITE2:[]),...Object.values(RIVALS).map(r=>({n:r.n,d:r.civ+' · '+r.d}))];
    body=`<div class="cdxg">${MONS.map(m=>{const ok=CDX.seen.mon[m.k];const s=SPRITE_DATA[m.k+'_run'];return `<div class="cg ${ok?'':'lock'}"><span class="cgi spr" style="${s?`background-image:url(${s.src});background-size:${s.n*100}% 100%;`:''}${ok?'':'filter:brightness(0)'}"></span><b>${ok?esc(m.n):'？？？'}</b><small>${ok?esc(m.d):'还没遇见'}</small></div>`;}).join('')}
     ${champs.map(c=>{const ok=CDX.seen.champ[c.n];return `<div class="cg ${ok?'':'lock'}"><span class="cgi">${ok?'冠':'？'}</span><b>${ok?esc(c.n):'？？？'}</b><small>${ok?esc(c.d||''):'强敌 · 还没交手'}</small></div>`;}).join('')}</div>`;}
  else{const evs=[...EVENTS,...(typeof EV2!=='undefined'?EV2:[])];body=`<div class="cdxg">${evs.map(e=>{const ok=CDX.seen.ev[e.id];return `<div class="cg ${ok?'':'lock'}"><span class="cgi">${ok?(e.ic||'遇'):'？'}</span><b>${ok?esc(e.t):'？？？'}</b><small>${ok?esc((e.text||'').slice(0,28))+'…':'还没遇上'}</small></div>`;}).join('')}</div>`;}
  const el=setUI(`<div class="panel glass cdxp"><div class="sub" style="letter-spacing:.3em">江 湖 名 册</div><h2>任务 ${done} / ${QUESTS.length}</h2>
   <div class="cdxt">${tabs.map(t=>`<button class="btn ${CDX_TAB===t[0]?'':'ghost'} ct" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>${body}
   <div class="row" style="margin-top:12px"><button class="btn" id="cback">返回</button></div></div>`,'dim');
  el.querySelectorAll('.ct').forEach(b=>b.addEventListener('click',()=>{CDX_TAB=b.dataset.t;showCodex();}));
  el.querySelector('#cback').addEventListener('click',showTitle);uiKey=e=>{if(e.code==='Escape')showTitle();};el.classList.add('scrolly');const pn=el.querySelector('.panel');const fx=()=>{if(pn){pn.style.zoom=mobSmall()?'.9':'';pn.style.maxHeight='none';}};fx();requestAnimationFrame(()=>requestAnimationFrame(fx));setTimeout(fx,60);}
{const _st=showTitle;showTitle=function(...a){const r=_st.apply(this,a);const row=UI.querySelector('.row');if(row&&!row.querySelector('#cdx')){
  const b=document.createElement('button');b.className='btn ghost';b.id='cdx';b.textContent='江湖名册';b.addEventListener('click',showCodex);const s=row.querySelector('#set');row.insertBefore(b,s||null);}return r;};}
