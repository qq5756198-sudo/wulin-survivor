// ================= v44：30 件新遗物（10 件春秋蝉，开局三选一） =================
Object.assign(RELICS,{
 // ---- 春秋蝉带来的遗物（只在开局三选一出现） ----
 cq_tui:{n:'蝉蜕',ic:'蜕',d:'每场战斗第一次受到致命伤时，光阴倒流：生命回到 3 秒前，并无敌 1.5 秒',lore:'春秋蝉蜕下的一层壳。穿上它，死过的那三秒就不算数。'},
 cq_ying:{n:'昨日之影',ic:'影',d:'每 6 秒，2 秒前的你在原地现身，震出一圈气劲伤害周围敌人',lore:'过去的你还没走远，顺手帮现在的你打一架。'},
 cq_ji:{n:'前世记忆',ic:'忆',d:'拿到时，等级最低的武功 +1 重；之后每进入新的一幕，再 +1 重',lore:'春秋蝉每振一次翅，就有一段功夫从前世回来。'},
 cq_ming:{n:'蝉鸣',ic:'鸣',d:'每击杀 40 个敌人，蝉鸣一声：全场小怪受到伤害并减速 3 秒',lore:'一声蝉鸣，整片战场慢了半拍。'},
 cq_lou:{n:'光阴漏',ic:'漏',d:'战斗中每过 20 秒，伤害 +6%（最多 +30%）',lore:'沙漏里漏下来的不是沙，是别人的光阴。'},
 cq_ni:{n:'逆流',ic:'逆',d:'每次冲刺回复 1.5% 生命',lore:'往回冲一步，伤口也跟着往回长一点。'},
 cq_zhi:{n:'停摆的怀表',ic:'表',d:'每 18 秒，时间停止 1.5 秒：敌人和弹幕全部定住，你照常出手',lore:'春秋蝉停在表盘上的那一刻，指针再也没动过。'},
 cq_lie:{n:'蝉翼裂纹',ic:'裂',d:'生命上限 -15%；生命第一次掉到 25% 以下时，无敌 1 秒，之后 6 秒伤害翻倍（每场一次）',lore:'翅膀上又多了一道裂纹。每一道，都是一次差点没回来。'},
 cq_tou:{n:'偷来的光阴',ic:'偷',d:'每升 4 级，多得 1 次重新推演；生命上限 +10',lore:'那只蝉本来就是偷来的。偷来的光阴，用着最不心疼。'},
 cq_lun:{n:'轮回印',ic:'轮',d:'每一幕第一次倒下时，满血站起来（每幕一次）',lore:'额头上一道淡淡的印子。这一幕的死，已经有人替你记过账了。'},
 // ---- 其他新遗物（进普通遗物池） ----
 v4_jiu:{n:'女儿红',ic:'酒',d:'生命低于 50% 时，伤害 +20%',lore:'埋了十八年的酒，越喝越不怕疼。'},
 v4_dou:{n:'旧斗笠',ic:'笠',d:'站着不动 1 秒后，受到的伤害 -30%',lore:'压低帽檐，雨就淋不到眼睛。'},
 v4_ling:{n:'风铃',ic:'铃',d:'每跑出一段路，脚下炸开一圈气劲',lore:'挂在剑柄上，跑得越快，响得越凶。'},
 v4_zhen:{n:'绣花针',ic:'针',d:'暴击率 +8%',lore:'东方不败用过的那种。据说。'},
 v4_tie:{n:'铁布衫',ic:'铁',d:'护甲 +2，移动速度 -5%',lore:'穿上像背了一口锅，可锅底是真的硬。'},
 v4_bei:{n:'背水',ic:'背',d:'生命上限 -30，伤害 +18%',lore:'船都烧了，只能往前。'},
 v4_pen:{n:'聚宝盆',ic:'盆',d:'晶石获取 +25%',lore:'禾二丫做梦都想要的东西。'},
 v4_xi:{n:'灵犀',ic:'犀',d:'拾取范围 +60%',lore:'心有灵犀，经验球自己会找过来。'},
 v4_lu:{n:'丹炉',ic:'炉',d:'每场战斗胜利后回复 8% 生命',lore:'打完一架，炉子里的丹刚好出炉。'},
 v4_lian:{n:'连环计',ic:'环',d:'每击杀一个敌人，3 秒内伤害 +1%（最多 +25%）',lore:'一环扣一环，杀得越快越停不下来。'},
 v4_kai:{n:'开山斧',ic:'斧',d:'对生命高于 80% 的敌人伤害 +30%',lore:'第一斧最重。'},
 v4_duan:{n:'断魂刀',ic:'断',d:'对生命低于 25% 的敌人伤害 +35%',lore:'剩一口气的，最好别让他喘过来。'},
 v4_tiao:{n:'心跳',ic:'跳',d:'受伤后 3 秒内，暴击率 +30%',lore:'疼一下，脑子反倒清醒了。'},
 v4_hu:{n:'外星微缩反应堆',ic:'堆',d:'武功冷却 -8%',lore:'四阶舰队的备用电池，塞进丹田里正合适。'},
 v4_xx:{n:'吸星残页',ic:'吸',d:'击败精英、异种或宿敌时，回复 10% 生命',lore:'只剩半页，吸不了内力，吸点血还行。'},
 v4_yao:{n:'火药桶',ic:'桶',d:'精英、异种、宿敌倒下时，炸开一圈大爆炸',lore:'霹雳堂的老手艺，外星人也没见过。'},
 v4_gong:{n:'守宫砂',ic:'砂',d:'每场战斗第一次受到的伤害无效',lore:'一点朱砂，替你挨第一下。'},
 v4_mi:{n:'迷踪步',ic:'踪',d:'冲刺后 1 秒内，伤害 +25%',lore:'人还没站稳，刀已经到了。'},
 v4_qin:{n:'焦尾琴',ic:'琴',d:'每 10 秒奏响一声：回复 2% 生命，震退身边的敌人',lore:'琴尾烧焦了一截，声音反而更透。'},
 v4_yue:{n:'弯月刀',ic:'月',d:'招式范围 +12%',lore:'刀背像一弯新月，扫过去就是一片。'}});
const CQ=['cq_tui','cq_ying','cq_ji','cq_ming','cq_lou','cq_ni','cq_zhi','cq_lie','cq_tou','cq_lun'];
{const _ru=relicUnlocked;relicUnlocked=function(r){if(CQ.includes(r))return false;return _ru(r);};}
{const _gr=gainRelic;gainRelic=function(id){if(!id&&run){const pool=Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&r!=='beiming'&&!CQ.includes(r)&&!(typeof QALL!=='undefined'&&QALL.includes(r))&&(A3()||!RELICS3.includes(r)));
  if(pool.length)id=pick(pool);else{run.crystals+=60;return null;}}const g=_gr(id);if(g==='cq_ji')cqJi();return g;};}
function cqJi(){const ks=Object.keys(run.skills).filter(k=>k!=='wrench'&&SK[k]&&run.skills[k]<SK[k].max);if(!ks.length)return;ks.sort((a,b)=>run.skills[a]-run.skills[b]);gainSkill(ks[0],true);
  setTimeout(()=>{try{note(`前世记忆：${SK[ks[0]].n} +1 重`,'#ffd23c');}catch(_){}},400);}

// ---------- 开局：春秋蝉三选一 ----------
function cqPick(after){const pool=shuffle(CQ.filter(r=>!R(r))).slice(0,3);if(!pool.length)return after();
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">春 秋 蝉 · 振 翅</div><h2>光阴带回来的东西</h2>
    <p class="sub">掌心的玉蝉轻轻振了一下翅膀。几样不属于这一世的东西，落在了你面前。挑一件：</p>
    <div class="cards">${pool.map((r,i)=>cardHtml({i,rar:4,seal:relicSeal(r),name:RELICS[r].n,tag:'春秋蝉遗物 · '+RELICS[r].lore,desc:RELICS[r].d})).join('')}</div></div>`,'dim');
  bindCards(el,i=>{gainRelic(pool[i]);computeStats();run.hp=S.maxHp;clearUI();after();});}
{const _sm=showMap;showMap=function(...a){if(run&&run.boonDone&&!run.cqDone&&state!=='over'){run.cqDone=true;return cqPick(()=>showMap(...a));}return _sm.apply(this,a);};}
// 每进入新的一幕：前世记忆再 +1；轮回印重置
for(const nm of ['startAct2','startAct3']){const f=window[nm];if(typeof f!=='function')continue;window[nm]=function(){if(run){run.cqLun=0;if(R('cq_ji'))cqJi();}return f.apply(this,arguments);};}

// ---------- 数值 ----------
{const _cs=computeStats;computeStats=function(){_cs.apply(this,arguments);if(!run)return;
  if(R('cq_lie'))S.maxHp=Math.round(S.maxHp*.85);if(R('cq_tou'))S.maxHp+=10;if(R('v4_bei'))S.maxHp-=30;
  if(R('v4_zhen'))S.crit+=.08;if(R('v4_tie')){S.armor+=2;S.speed*=.95;}if(R('v4_bei'))S.dmg*=1.18;if(R('v4_pen'))S.crystalMul*=1.25;
  if(R('v4_xi'))S.magnet*=1.6;if(R('v4_hu'))S.cd=Math.max(.4,S.cd*.92);if(R('v4_yue'))S.area*=1.12;
  S.maxHp=Math.max(20,S.maxHp);if(run.hp>S.maxHp)run.hp=S.maxHp;};}

// ---------- 打出去的伤害 ----------
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){try{const b=battle,p=player;if(b&&e&&!e.dead&&run){let m=1;const t=b.time||0;
  if(R('cq_lou'))m*=1+Math.min(.30,Math.floor(t/20)*.06);
  if(R('cq_lie')&&b.cqLieT>t)m*=2;
  if(R('v4_jiu')&&run.hp<S.maxHp*.5)m*=1.2;
  if(R('v4_lian')&&b.v4Lian)m*=1+Math.min(.25,b.v4Lian.filter(x=>x>t-3).length*.01);
  if(R('v4_kai')&&e.hp>e.maxHp*.8)m*=1.3;
  if(R('v4_duan')&&e.hp<e.maxHp*.25)m*=1.35;
  if(R('v4_mi')&&b.v4DashT>t-1)m*=1.25;
  if(R('v4_tiao')&&b.v4HurtT>t-3&&Math.random()<.3)m*=S.critMul;
  base*=m;}}catch(_){}return _de.call(this,e,base,...rest);};}

// ---------- 受到的伤害 ----------
{const _h=hurt;hurt=function(d){try{const b=battle,p=player;if(b&&!b.won&&run&&!(p.inv>0)){
  if(R('v4_gong')&&!b.v4Gong){b.v4Gong=1;p.inv=.6;addNum(p.x,p.y-30,'守宫砂',false);return;}
  if(R('v4_dou')&&(b.v4Still||0)>=1)d*=.7;}}catch(_){}
  const hp0=run.hp,r=_h.apply(this,arguments);try{const b=battle;if(b&&run.hp<hp0){b.v4HurtT=b.time;
    if(R('cq_lie')&&!b.cqLie&&run.hp>0&&run.hp<S.maxHp*.25){b.cqLie=1;player.inv=Math.max(player.inv,1);b.cqLieT=b.time+6;msg('蝉翼裂纹：伤害翻倍！',2.5,true);}}}catch(_){}return r;};}
// 保命遗物触发时：清掉身边弹幕、震开敌人，画面明显
function cqSaveFx(col){const b=battle,p=player;b.ebul=(b.ebul||[]).filter(q=>Math.hypot(q.x-p.x,q.y-p.y)>420);if(b.v55)b.v55=b.v55.filter(h=>h.k!=='met'&&h.k!=='mark'&&h.k!=='safe'&&h.k!=='cross');
  for(const o of b.enemies)if(!o.dead){const d=Math.hypot(o.x-p.x,o.y-p.y)||1;if(d<300&&!o.big){o.kbx=(o.kbx||0)+(o.x-p.x)/d*900/(o.mass||1);o.kby=(o.kby||0)+(o.y-p.y)/d*900/(o.mass||1);o.stunT=Math.max(o.stunT||0,1);}}
  b.flashes.push({x:p.x,y:p.y,r:1200,col,life:.5,max:.5});b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:300,life:.6,max:.6,col:'rgba(160,255,210,'});b.slowT=Math.max(b.slowT||0,.5);shake(12);try{vib([60,40,60]);}catch(_){}}
// 致命伤：蝉蜕倒流 / 轮回印
{const _ns=nitaiSave;nitaiSave=function(){if(_ns())return true;const b=battle;
  if(R('cq_tui')&&!b.cqTui){b.cqTui=1;const h=(b.cqHist||[]).find(x=>x.t>=b.time-3.2);run.hp=Math.max(Math.round(S.maxHp*.5),h?h.hp:0);player.inv=2.5;if(h){player.x=h.x;player.y=h.y;}cqSaveFx('#9fffd0');
    msg('蝉蜕：光阴倒流三秒',2.5,true);puff(player.x,player.y-10,30,'#9fffd0',240,3,.7);return true;}
  if(R('cq_lun')&&!run.cqLun){run.cqLun=1;run.hp=S.maxHp;player.inv=3;cqSaveFx('#ffd23c');msg('轮回印：这一幕的死，已经记过账了',3,true);shake(10);
    b.parts.push({ring:true,x:player.x,y:player.y,r:10,R:220,life:.5,max:.5,col:'rgba(255,210,60,'});return true;}
  return false;};}

// ---------- 击杀 ----------
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{const b=battle;if(!b||!e||was||noDrop)return r;
  if(R('v4_lian')){(b.v4Lian=b.v4Lian||[]).push(b.time);if(b.v4Lian.length>40)b.v4Lian.shift();}
  const big=e.champ||e===b.elite||e===b.rival||e.rvId||e.big;
  if(big&&R('v4_xx')){run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.1);addNum(player.x,player.y-40,'+血',false);}
  if(big&&R('v4_yao')&&e!==b.boss){b.flashes.push({x:e.x,y:e.y,r:240,col:'#ff9040',life:.3,max:.3});shake(10);sfx('boom');
    for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<240)dmgEnemy(o,90,o.x-e.x,o.y-e.y,300);}
  if(R('cq_ming')){b.cqMing=(b.cqMing||0)+1;run.cqMingN=(run.cqMingN||0)+1;if(run.cqMingN%40===0){msg('蝉鸣',1.5,true);b.flashes.push({x:player.x,y:player.y,r:900,col:'#9fffd0',life:.35,max:.35});
    for(const o of b.enemies)if(!o.dead&&!o.big){o.slowT=3;o.cqSlow=3;dmgEnemy(o,45,0,0,0);}}}}catch(_){}return r;};}

// ---------- 打赢 ----------
{const _w=winBattle;winBattle=function(){const b=battle,was=b&&b.won;const r=_w.apply(this,arguments);try{if(b&&!was&&R('v4_lu')){run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.08);}}catch(_){}return r;};}

// ---------- 每帧 ----------
function v44Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused||!run)return;const t=b.time||0;
  // 记录位置和生命（蝉蜕、昨日之影用）
  b.cqHT=(b.cqHT||0)-dt;if(b.cqHT<=0){b.cqHT=.1;(b.cqHist=b.cqHist||[]).push({t,x:p.x,y:p.y,hp:run.hp});if(b.cqHist.length>40)b.cqHist.shift();}
  // 冲刺
  if(p.dashT>0&&!b.v4Dashing){b.v4Dashing=1;b.v4DashT=t;if(R('cq_ni'))run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.015);}else if(p.dashT<=0)b.v4Dashing=0;
  // 站着不动
  const mv=Math.hypot(p.vx||0,p.vy||0);b.v4Still=mv<20?(b.v4Still||0)+dt:0;
  // 风铃
  if(R('v4_ling')){b.v4Run=(b.v4Run||0)+mv*dt;if(b.v4Run>650){b.v4Run=0;b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:130,life:.3,max:.3,col:'rgba(160,230,255,'});
    for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<130)dmgEnemy(o,22,o.x-p.x,o.y-p.y,160);}}
  // 昨日之影
  if(R('cq_ying')){b.cqYT=(b.cqYT??3)-dt;if(b.cqYT<=0){b.cqYT=6;const h=(b.cqHist||[]).find(x=>x.t>=t-2.05);if(h){fxSpr('ring',h.x,h.y,2.2,14);b.ghosts.push({x:h.x,y:h.y,fx:p.fx,life:.6});
    b.parts.push({ring:true,x:h.x,y:h.y,r:10,R:170,life:.4,max:.4,col:'rgba(159,255,208,'});for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-h.x,o.y-h.y)<170)dmgEnemy(o,40,o.x-h.x,o.y-h.y,220);}}}
  // 焦尾琴
  if(R('v4_qin')){b.v4Q=(b.v4Q??5)-dt;if(b.v4Q<=0){b.v4Q=10;run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.02);b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:160,life:.35,max:.35,col:'rgba(255,220,150,'});
    for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-p.x,o.y-p.y)<160){const l=Math.hypot(o.x-p.x,o.y-p.y)||1;o.kbx=(o.kbx||0)+(o.x-p.x)/l*500/(o.mass||1);o.kby=(o.kby||0)+(o.y-p.y)/l*500/(o.mass||1);}}}
  // 蝉鸣减速
  for(const o of b.enemies)if(o.cqSlow>0){o.cqSlow-=dt;o.slowT=Math.max(o.slowT||0,.2);}
  // 偷来的光阴
  if(R('cq_tou')){const n=Math.floor(run.level/4);if(run.cqTouLv==null)run.cqTouLv=n;if(n>run.cqTouLv){run.rerolls=(run.rerolls||0)+(n-run.cqTouLv);run.cqTouLv=n;note('偷来的光阴：重新推演 +1','#9fffd0');}}
  // 停摆的怀表
  if(R('cq_zhi')){b.cqZT=(b.cqZT??9)-dt;if(b.cqZT<=0){b.cqZT=18;b.cqFreeze=1.5;msg('时间停止',1.4,true);b.flashes.push({x:p.x,y:p.y,r:1200,col:'#c0e8ff',life:.3,max:.3});}}}
{const _ub=updateBattle;updateBattle=function(dt){const b=battle;if(b&&b.cqFreeze>0&&!b.paused&&!b.won){b.cqFreeze-=dt;
    const es=b.enemies.map(e=>[e,e.x,e.y]),bs=(b.ebul||[]).map(x=>[x,x.x,x.y,x.life]);player.inv=Math.max(player.inv,.12);_ub(dt);
    for(const [e,x,y] of es){e.x=x;e.y=y;}for(const [x,a,c,l] of bs){x.x=a;x.y=c;if(l!=null)x.life=l;}try{v44Upd(dt);}catch(err){console.error(err);}return;}
  _ub(dt);try{v44Upd(dt);}catch(err){console.error(err);}};}
