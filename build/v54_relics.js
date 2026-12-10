// ================= v54：春秋蝉遗物 +20（共 30 件），宿敌遗物 +20（共 50 件） =================
// 灵感来自别的肉鸽的经典机制（先苦后甜、赌倍率、存钱生息、随从、替身诱饵、回响、抽签、延迟成长……），全部改成武侠/春秋蝉/擂台的说法。
Object.assign(RELICS,{
 cq_hun:{n:'混沌经',ic:'混',d:'接下来 3 场战斗受到的伤害 +30%；熬过去之后，伤害永久 +25%',lore:'前世练岔了气的那一卷。先挨三场打，经脉自己会通。'},
 cq_yong:{n:'蝉蛹',ic:'蛹',d:'第一幕伤害 -20%；第二幕起伤害 +25%、生命上限 +40；第三幕起伤害 +50%',lore:'蝉要在土里埋很多年。出来的那个夏天，整片林子都是它的。'},
 cq_zui:{n:'醉蝉',ic:'醉',d:'每 6 秒重新摇一次醉意：伤害在 ×0.6 到 ×1.9 之间随机（头顶显示当前倍数）',lore:'泡在酒里的玉蝉。醉拳打出去，连你自己都不知道这一下多重。'},
 cq_ri:{n:'日晷',ic:'晷',d:'每场战斗前 15 秒伤害 +45%，之后 15 秒慢慢回落',lore:'日影刚落到刻度上的那一刻，出手最狠。'},
 cq_wu:{n:'止水',ic:'静',d:'每 5 秒没受伤，伤害 +8%（最多 +48%）；受伤清零',lore:'心如止水，水面越静，底下越深。'},
 cq_gu:{n:'前朝古钱',ic:'钱',d:'身上每有 100 晶石，伤害 +4%（最多 +40%）',lore:'有钱能使鬼推磨。也能使三阶推翻六阶。'},
 cq_li:{n:'利钱袋',ic:'袋',d:'每打赢一场，按身上晶石的 10% 生利息（最多 +60）',lore:'钱庄老板留下的袋子。放进去的晶石，自己会下崽。'},
 cq_jin:{n:'金蝉脱壳',ic:'壳',d:'冲刺时原地留下一个蝉壳（3 秒一次）：把附近小怪吸过去，1.2 秒后炸开',lore:'人已经走了，壳还站在那里替你挨打。'},
 cq_ding:{n:'定风珠',ic:'珠',d:'冲刺穿过的小怪定身 1.5 秒，大怪定身 0.4 秒',lore:'珠子一亮，连风都停在半空。'},
 cq_bai:{n:'百步穿杨',ic:'箭',d:'离目标越远伤害越高：超过 100 距离后每 100 距离 +10%（最多 +40%）',lore:'前世在城头上射落过一面帅旗。距离，从来不是问题。'},
 cq_huang:{n:'黄粱一梦',ic:'梦',d:'进第一场战斗时，梦里白练 4 级（立刻多 4 次三选一）；之后经验获取 -25%',lore:'一锅小米还没煮熟，你已经把半辈子的功夫练完了。'},
 cq_tian:{n:'天机签',ic:'签',d:'每层开打前抽一支签：大吉（本层伤害 +30%）、中吉（回满血）、小吉（+60 晶石）、凶（本层小怪血 +20%，打赢多拿 100 晶石）',lore:'签筒是春秋蝉从某座破庙里叼出来的。凶签反而最赚。'},
 cq_suo:{n:'锁魂铃',ic:'铃',d:'精英、异种、宿敌倒下时，魂被铃收走，绕着你转 20 秒，碰到的敌人受伤',lore:'铃一响，倒下的就站不起来了，只能跟着你走。'},
 cq_zi:{n:'子午钟',ic:'午',d:'每场战斗第 25 秒，钟响一声：全场小怪受到重击，大怪掉 6% 生命（首领 3%）',lore:'子午一到，钟必响。响给整个擂台听。'},
 cq_fan:{n:'反噬镜',ic:'镜',d:'受伤时，镜子把痛反射出去：身边敌人受到你这次掉血 ×5 的伤害',lore:'打你的人，会在镜子里先疼一下。'},
 cq_yu:{n:'玉蝉随从',ic:'蝉',d:'一只小玉蝉跟着你飞，每秒朝最近的敌人射一道光',lore:'春秋蝉的分身。小，但是记仇。'},
 cq_hua:{n:'化蝶',ic:'蝶',d:'生命上限 -25%；每场战斗第一次倒下时化蝶 4 秒（无敌、伤害翻倍），之后以 25% 生命落地',lore:'梁祝化的是蝶，你化的是不肯死的那一口气。'},
 cq_xiang:{n:'回响',ic:'响',d:'每次命中有 12% 几率回响：0.3 秒后同一个目标再挨一次（八成伤害）',lore:'山谷里打一拳，山会替你再打一拳。'},
 cq_zhe:{n:'惊蛰',ic:'蛰',d:'受伤后 3 秒内伤害 +35%，并且受伤后的无敌时间 +0.4 秒',lore:'春雷一响，冬眠的东西全醒了。被打一下，你也醒了。'},
 cq_zhong:{n:'旧冢',ic:'冢',d:'生命上限 -20；每打倒一个精英，额外得一件随机遗物',lore:'前世埋东西的地方。挖一次，出来一件。'},

 rv_huanming:{n:'换命帖',ic:'换',d:'每幕一次：宿敌闯场时如果你生命低于 70%，你和他交换生命比例',lore:'帖子上只有一行字：“你的命，我的命，换一换。”'},
 rv_yingdao:{n:'影子刀',ic:'刃',d:'宿敌在场时，每次冲刺都有一道影子从他背后砍一刀',lore:'你往左冲，刀从右边来。他到现在都没想明白。'},
 rv_toushi:{n:'偷师谱',ic:'谱',d:'每击败宿敌一次，随机一门武功 +1 重（每幕最多 2 次）',lore:'他每出一招，你就在谱上记一笔。记着记着，就成你的了。'},
 rv_touzi:{n:'赌徒骰子',ic:'骰',d:'宿敌每次来都下战书；赌约赢了再多 60 晶石',lore:'六面都是六。赌坊说这不合规矩，你说这是外星规矩。'},
 rv_jijiang:{n:'激将法',ic:'激',d:'宿敌开场 3 秒就忍不住闯场，而且气急败坏，生命 -15%',lore:'你只说了一句“六阶就这？”，他就从看台上跳下来了。'},
 rv_ciqing:{n:'刺青',ic:'刺',d:'宿敌在场时，你每挨一下，对他的伤害 +5%（本场，最多 +50%）',lore:'每挨一下，就往胳膊上刺一笔。刺满了，就是他的名字。'},
 rv_fenzang:{n:'分赃契',ic:'契',d:'宿敌遗物从三选一变成四选一',lore:'和赌坊签的契约：宿敌身上的东西，你先挑。'},
 rv_kouya:{n:'扣押令',ic:'押',d:'击败宿敌时，35% 几率扣下他的全部家当：+120 晶石',lore:'大会裁判亲手盖的章。扣的是他的，拿的是你的。'},
 rv_mianzi:{n:'面子',ic:'面',d:'击败宿敌时，观众气氛直接拉满，全场起立',lore:'在外星人的地盘上，最值钱的就是面子。你今天赢了全场的面子。'},
 rv_jigu:{n:'擂鼓',ic:'鼓',d:'宿敌在场时，你每斩杀 10 个小怪，鼓声就震掉宿敌 4% 生命',lore:'小怪倒一片，鼓响一声。鼓声越密，他脸越白。'},
 rv_jingxiang:{n:'镜像',ic:'像',d:'宿敌闯场 3 秒后，你的镜像从他背后现身夹击：打掉他 8% 生命，并定住 1.5 秒',lore:'他闯场的时候只看见了一个你。'},
 rv_zhuihun:{n:'追魂令',ic:'追',d:'宿敌时间到跑掉了，下一回他会带着上次剩下的血来（至少三成）',lore:'跑得了这一层，跑不了这一幕。'},
 rv_nilin:{n:'逆鳞',ic:'鳞',d:'宿敌发狂时，你回复 15% 生命，并震碎身边的弹幕',lore:'他被你打出了真火。真火烧不到你，反倒把你烤暖了。'},
 rv_taozhai:{n:'讨债簿',ic:'债',d:'宿敌在场时每 10 秒你收 10 晶石；打倒他时，已收的再多给一半',lore:'他欠的不只是晶石，还有面子。先收晶石。'},
 rv_qianji:{n:'牵机线',ic:'线',d:'宿敌在场时，你打小怪造成的伤害有 15% 顺着线传到他身上',lore:'一根看不见的线，一头缠着小怪，一头缠着他。'},
 rv_zhangu:{n:'战鼓',ic:'战',d:'宿敌在场时，武功冷却快 25%',lore:'他一出场，你的血就热了。'},
 rv_gepao:{n:'割袍',ic:'袍',d:'击败宿敌后，本层剩下的时间伤害 +20%',lore:'割了他半截袍子。拿在手里，像一面战旗。'},
 rv_banma:{n:'绊马索',ic:'索',d:'宿敌移动速度 -25%',lore:'他闯场的路上，总有一根绳子。'},
 rv_laoyin:{n:'擂台烙印',ic:'烙',d:'宿敌倒下的地方留下烙印 20 秒：站在里面伤害 +30%、每秒回 1% 生命',lore:'他倒下的那块地，从此是你的主场。'},
 rv_yangming:{n:'扬名帖',ic:'扬',d:'本局每击败宿敌一次，暴击率 +1%（最多 +15%）',lore:'每赢他一回，帖子就多传一个星系。'},
});
CQ.push('cq_hun','cq_yong','cq_zui','cq_ri','cq_wu','cq_gu','cq_li','cq_jin','cq_ding','cq_bai','cq_huang','cq_tian','cq_suo','cq_zi','cq_fan','cq_yu','cq_hua','cq_xiang','cq_zhe','cq_zhong');
for(const k of Object.keys(RELICS))if(k.startsWith('rv_')&&!RVR.includes(k))RVR.push(k);

function v54Big(e){const b=battle;return !!(e&&(e.big||e.champ||e.rvId||e===b.elite||e===b.boss));}
function v54Ring(x,y,R,col,life){battle.parts.push({ring:true,x,y,r:10,R,life:life||.4,max:life||.4,col});}

// ---------- 拿到时 ----------
{const _gr=gainRelic;gainRelic=function(id){const g=_gr.apply(this,arguments);try{if(g==='cq_hun')run.cqHunN=3;if(g==='cq_huang')run.cqHuang=4;if(g==='cq_yong'||g==='cq_hua'||g==='cq_zhong')computeStats();}catch(_){}return g;};}

// ---------- 数值 ----------
{const _cs=computeStats;computeStats=function(){_cs.apply(this,arguments);if(!run)return;const a=run.act||1,w=run.rvWins||0;
  if(R('cq_yong')&&a>=2)S.maxHp+=40;if(R('cq_hua'))S.maxHp=Math.round(S.maxHp*.75);if(R('cq_zhong'))S.maxHp-=20;
  if(R('rv_yangming'))S.crit+=Math.min(.15,.01*w);
  S.maxHp=Math.max(20,S.maxHp);if(run.hp>S.maxHp)run.hp=S.maxHp;};}
{const _gx=gainXp;gainXp=function(v){if(run&&R('cq_huang'))v*=.75;return _gx.call(this,v);};}

// ---------- 打出去的伤害 ----------
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){const b=battle,p=player;let m=1;const h0=e?e.hp:0;
  try{if(b&&e&&!e.dead&&run){const t=b.time||0,a=run.act||1,isRv=e===b.rival||!!e.rvId;
    if(R('cq_hun')&&!(run.cqHunN>0))m*=1.25;
    if(R('cq_yong'))m*=a<=1?.8:a===2?1.25:1.5;
    if(R('cq_zui'))m*=b.cqZuiM||1;
    if(R('cq_ri'))m*=t<15?1.45:t<30?1+.45*(30-t)/15:1;
    if(R('cq_wu'))m*=1+Math.min(.48,Math.floor((t-(b.cqLastHurt??0))/5)*.08);
    if(R('cq_gu'))m*=1+Math.min(.4,Math.floor(((run.crystals||0)+(b.crystals||0))/100)*.04);
    if(R('cq_bai')){const d=Math.hypot(e.x-p.x,e.y-p.y);m*=1+Math.min(.4,Math.max(0,(d-100)/100)*.1);}
    if(R('cq_tian')&&b.cqTian==='大吉')m*=1.3;
    if(b.cqHuaT>0)m*=2;
    if(R('cq_zhe')&&b.cqZheT>t)m*=1.35;
    if(isRv&&R('rv_ciqing'))m*=1+Math.min(.5,(b.rvCiN||0)*.05);
    if(R('rv_gepao')&&b.rvGe)m*=1.2;
    if(R('rv_laoyin')&&(b.rvLy||[]).some(z=>z.t>0&&Math.hypot(p.x-z.x,p.y-z.y)<z.r))m*=1.3;
    if(R('cq_xiang')&&!b._cqEcho&&Math.random()<.12)(b.cqEcho=b.cqEcho||[]).push({e,base:base*.8,t:t+.3});}}catch(_){}
  const r=_de.call(this,e,base*m,...rest);
  try{if(b&&e&&run&&R('rv_qianji')&&!b._rvQj){const rv=b.rival;if(rv&&!rv.dead&&e!==rv&&!v54Big(e)){const d=Math.max(0,h0-(e.hp>0?e.hp:0));if(d>0&&isFinite(d)){b._rvQj=1;try{rawDmg(rv,d*.15,'#d0a0ff');}finally{b._rvQj=0;}}}}}catch(_){}
  return r;};}

// ---------- 受伤 ----------
{const _h=hurt;hurt=function(d){const b=battle,p=player;try{if(b&&run&&!b.won&&!(p.inv>0)&&R('cq_hun')&&run.cqHunN>0)d*=1.3;}catch(_){}
  const hp0=run.hp,r=_h.call(this,d);
  try{if(b&&run.hp<hp0){const t=b.time||0,L=hp0-Math.max(0,run.hp);b.cqLastHurt=t;
    if(R('cq_zhe')){b.cqZheT=t+3;p.inv+=.4;}
    if(R('cq_fan')&&L>0){v54Ring(p.x,p.y,220,'rgba(200,230,255,',.35);for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<220)dmgEnemy(o,L*5,o.x-p.x,o.y-p.y,180);}
    if(b.rival&&!b.rival.dead&&R('rv_ciqing'))b.rvCiN=Math.min(10,(b.rvCiN||0)+1);}}catch(_){}return r;};}
// 化蝶：每场第一次倒下
{const _ns=nitaiSave;nitaiSave=function(){if(_ns())return true;const b=battle;
  if(b&&R('cq_hua')&&!b.cqHua){b.cqHua=1;b.cqHuaT=4;run.hp=1;player.inv=4.2;try{cqSaveFx('#ffb0e8');}catch(_){}msg('化蝶！',2.5,true);shake(10);v54Ring(player.x,player.y,260,'rgba(255,170,230,',.6);return true;}
  return false;};}

// ---------- 击杀 ----------
{const _k=killEnemy;killEnemy=function(e,noDrop){const b=battle,was=e&&e.dead;const r=_k.apply(this,arguments);try{if(!b||!e||was||noDrop)return r;
  if(R('cq_suo')&&e!==b.boss&&(e.champ||e===b.elite||e.rvId||e.big)){(b.cqSouls=b.cqSouls||[]).push({t:20,a:rand(0,6.28),k:0});note('锁魂铃：收了一个魂','#c0b0ff');}
  if(R('cq_zhong')&&e===b.elite&&!b.cqZhong){b.cqZhong=1;setTimeout(()=>{try{const g=gainRelic();if(g)note(`旧冢：挖出「${RELICS[g].n}」`,'#e0c080');}catch(_){}},600);}
  if(R('rv_jigu')&&b.rival&&!b.rival.dead&&!v54Big(e)){b.rvJg=(b.rvJg||0)+1;if(b.rvJg%10===0){const rv=b.rival;rawDmg(rv,rv.maxHp*.04,'#ffd080');addNum(rv.x,rv.y-60,'擂鼓',true);sfx('boom');}}}catch(_){}return r;};}

// ---------- 打赢一场 ----------
{const _w=winBattle;winBattle=function(){const b=battle;
  try{if(b&&!b.won&&run){const e=b.rival;if(e&&!e.dead&&b.kind!=='boss'&&R('rv_zhuihun'))run.rvLeft={id:e.rvId,pct:Math.max(.3,e.hp/e.maxHp)};}}catch(_){}
  const was=b&&b.won;const r=_w.apply(this,arguments);
  try{if(b&&!was&&b.won&&run){
    if(run.cqHunN>0&&R('cq_hun')){run.cqHunN--;note(run.cqHunN?`混沌经：还要熬 ${run.cqHunN} 场`:'混沌经：经脉通了，伤害永久 +25%','#c0a0ff');}
    if(R('cq_li')){const g=Math.min(60,Math.round((run.crystals||0)*.1));if(g>0){run.crystals+=g;note(`利钱袋：利息 +${g} 晶石`,'#ffd23c');}}
    if(R('cq_tian')&&b.cqTian==='凶'){run.crystals+=100;note('天机签·凶：熬过去了，+100 晶石','#ffd23c');}}}catch(_){}return r;};}

// ---------- 开打 ----------
{const _sb=startBattle;startBattle=function(kind){const r=_sb.apply(this,arguments);const b=battle;try{if(b&&run){
  if(run.cqHuang>0){const n=run.cqHuang;run.cqHuang=0;run.level+=n;b.pendingLv=(b.pendingLv||0)+n;note(`黄粱一梦：梦里练了 ${n} 级`,'#ffd890');}
  if(R('cq_tian')){const x=Math.random(),k=x<.3?'大吉':x<.55?'中吉':x<.8?'小吉':'凶';b.cqTian=k;
    if(k==='中吉')run.hp=S.maxHp;if(k==='小吉')run.crystals+=60;
    setTimeout(()=>{if(battle===b)msg(`天机签 · ${k}：${{大吉:'本层伤害 +30%',中吉:'生命回满',小吉:'+60 晶石',凶:'本层小怪更硬，打赢多拿 100 晶石'}[k]}`,3,true);},900);}
  if(b.rvDueF&&R('rv_touzi'))b.rvWgAsk=1;
  if(b.rvDueF&&R('rv_jijiang'))b.rvAt=3;}}catch(err){console.error(err);}return r;};}
// 凶签：本层新刷的小怪血 +20%
{const _sp=spawnEnemy;spawnEnemy=function(){const e=_sp.apply(this,arguments);try{const b=battle;if(e&&b&&b.cqTian==='凶'&&!v54Big(e)){e.hp*=1.2;e.maxHp*=1.2;}}catch(_){}return e;};}

// ---------- 宿敌出场 / 倒下 ----------
{const _rs=rvSpawn;rvSpawn=function(){const r=_rs.apply(this,arguments);const b=battle,p=player;try{const e=b&&b.rival;if(e&&!e._v54){e._v54=1;const a=run.act||1;
  if(R('rv_zhuihun')&&run.rvLeft&&run.rvLeft.id===e.rvId){e.hp=e.maxHp*run.rvLeft.pct;note(`追魂令：${(RIVALS[e.rvId]||{}).n||'宿敌'}带着上回的伤来了`,'#ff9a72');}
  run.rvLeft=null;
  if(R('rv_jijiang')){e.hp*=.85;}
  if(R('rv_banma'))e.spd*=.75;
  if(R('rv_huanming')){run.rvHm=run.rvHm||{};const pc=run.hp/S.maxHp;if(!run.rvHm[a]&&pc<.7){run.rvHm[a]=1;const ep=e.hp/e.maxHp;e.hp=e.maxHp*pc;run.hp=Math.round(S.maxHp*ep);msg('换命帖：命，换过来了',2.6,true);v54Ring(p.x,p.y,200,'rgba(255,80,80,',.5);}}
  if(R('rv_jingxiang'))b.rvJxT=(b.time||0)+3;}}catch(err){console.error(err);}return r;};}
{const _rd=rvDefeat;rvDefeat=function(e){const b=battle,W=b&&b.wg,ok0=W&&W.ok;const r=_rd.apply(this,arguments);try{if(!b||!run)return r;const a=run.act||1;
  if(R('rv_touzi')&&W&&ok0==null&&W.ok===true)b.crystals=(b.crystals||0)+60;
  if(R('rv_toushi')){run.rvTs=run.rvTs||{};if((run.rvTs[a]||0)<2){const ks=Object.keys(run.skills).filter(k=>k!=='wrench'&&SK[k]&&run.skills[k]<SK[k].max);if(ks.length){run.rvTs[a]=(run.rvTs[a]||0)+1;const k=pick(ks);gainSkill(k,true);setTimeout(()=>note(`偷师谱：${SK[k].n} +1 重`,'#ffd23c'),500);}}}
  if(R('rv_kouya')&&Math.random()<.35){b.crystals=(b.crystals||0)+120;msg('扣押令：+120 晶石',2.2,true);}
  if(R('rv_mianzi')&&!(b.standT>0))b.hype=100;
  if(R('rv_taozhai')&&b.rvTz)b.crystals=(b.crystals||0)+Math.round(b.rvTz*.5);
  if(R('rv_gepao'))b.rvGe=1;
  {const E=e||b.rival;if(R('rv_laoyin')&&E)(b.rvLy=b.rvLy||[]).push({x:E.x,y:E.y,r:110,t:20});}}catch(err){console.error(err);}return r;};}


// ---------- 每帧 ----------
function v54Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused||!run||state!=='battle')return;const t=b.time||0,rv=b.rival,rvOn=rv&&!rv.dead;
  // 醉蝉
  if(R('cq_zui')){b.cqZuiT=(b.cqZuiT??0)-dt;if(b.cqZuiT<=0){b.cqZuiT=6;b.cqZuiM=Math.round(rand(.6,1.9)*10)/10;b.nums.push({x:p.x,y:p.y-60,v:'醉 ×'+b.cqZuiM.toFixed(1),crit:b.cqZuiM>=1.4,life:1.4});}}
  // 冲刺
  const dashNow=p.dashT>0;if(dashNow&&!b.v54Dash){b.v54Dash=1;b.v54DashN=(b.v54DashN||0)+1;
    if(R('cq_jin')&&t>=(b.cqJinCd||0)){b.cqJinCd=t+3;(b.cqShells=b.cqShells||[]).push({x:p.x,y:p.y,t:1.2});}
    if(R('rv_yingdao')&&rvOn)(b.rvYd=b.rvYd||[]).push(t+.25);}
  else if(!dashNow)b.v54Dash=0;
  if(dashNow&&R('cq_ding'))for(const o of b.enemies){if(o.dead||o._cqDing===b.v54DashN)continue;if(Math.hypot(o.x-p.x,o.y-p.y)<(o.r||15)+40){o._cqDing=b.v54DashN;if(v54Big(o))o.v54Hold=Math.max(o.v54Hold||0,.4);else o.stunT=Math.max(o.stunT||0,1.5);addNum(o.x,o.y-30,'定',false);}}
  // 蝉壳
  if(b.cqShells)b.cqShells=b.cqShells.filter(s=>{s.t-=dt;for(const o of b.enemies)if(!o.dead&&!v54Big(o)&&Math.hypot(o.x-s.x,o.y-s.y)<260){o.x+=(s.x-o.x)*Math.min(1,dt*3);o.y+=(s.y-o.y)*Math.min(1,dt*3);}
    if(s.t<=0){v54Ring(s.x,s.y,200,'rgba(255,210,90,',.4);shake(6);sfx('boom');for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-s.x,o.y-s.y)<200)dmgEnemy(o,tPD()*2.2,o.x-s.x,o.y-s.y,260);return false;}return true;});
  // 影子刀
  if(b.rvYd&&b.rvYd.length){b.rvYd=b.rvYd.filter(T=>{if(t<T)return true;if(rvOn){b.ghosts.push({x:rv.x-30,y:rv.y,fx:1,life:.5});b.flashes.push({x:rv.x,y:rv.y,r:120,col:'#a0a0ff',life:.2,max:.2});dmgEnemy(rv,tPD()*3,0,0,0);}return false;});}
  // 回响
  if(b.cqEcho&&b.cqEcho.length){const due=b.cqEcho.filter(q=>t>=q.t);b.cqEcho=b.cqEcho.filter(q=>t<q.t);b._cqEcho=1;try{for(const q of due)if(!q.e.dead){dmgEnemy(q.e,q.base,0,0,0);addNum(q.e.x,q.e.y-40,'响',false);}}finally{b._cqEcho=0;}}
  // 锁魂
  if(b.cqSouls)b.cqSouls=b.cqSouls.filter(s=>{s.t-=dt;s.a+=dt*2.6;s.x=p.x+Math.cos(s.a)*95;s.y=p.y+Math.sin(s.a)*70;s.k-=dt;
    if(s.k<=0){s.k=.5;for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-s.x,o.y-s.y)<70)dmgEnemy(o,tPD()*.6,o.x-s.x,o.y-s.y,80);}return s.t>0;});
  // 子午钟
  if(R('cq_zi')&&!b.cqZi&&t>=25){b.cqZi=1;msg('子午钟响',2,true);shake(12);sfx('boom');b.flashes.push({x:p.x,y:p.y,r:1400,col:'#ffe0a0',life:.4,max:.4});
    for(const o of b.enemies){if(o.dead)continue;if(v54Big(o))rawDmg(o,o.maxHp*(o===b.boss?.03:.06),'#ffd080');else dmgEnemy(o,tPD()*4,0,0,0);}}
  // 玉蝉随从
  if(R('cq_yu')){b.cqYuA=(b.cqYuA||0)+dt*2;b.cqYuX=p.x+Math.cos(b.cqYuA)*46;b.cqYuY=p.y-50+Math.sin(b.cqYuA*1.7)*10;b.cqYuT=(b.cqYuT??1)-dt;
    if(b.cqYuT<=0){let g=null,gd=420;for(const o of b.enemies){if(o.dead||o.charmT>0)continue;const d=Math.hypot(o.x-b.cqYuX,o.y-b.cqYuY);if(d<gd){gd=d;g=o;}}
      if(g){b.cqYuT=1;(b.cqBeams=b.cqBeams||[]).push({x:b.cqYuX,y:b.cqYuY,tx:g.x,ty:g.y,life:.18});dmgEnemy(g,tPD()*.7,g.x-p.x,g.y-p.y,60);}else b.cqYuT=.3;}}
  if(b.cqBeams)b.cqBeams=b.cqBeams.filter(q=>(q.life-=dt)>0);
  // 化蝶
  if(b.cqHuaT>0){b.cqHuaT-=dt;if(Math.random()<.5)puff(p.x+rand(-30,30),p.y-20+rand(-20,20),1,'#ffb0e8',90,2,.5);if(b.cqHuaT<=0){run.hp=Math.max(run.hp,Math.round(S.maxHp*.25));note('化蝶落地','#ffb0e8');}}
  // 宿敌在场
  if(rvOn){
    if(R('rv_taozhai')){b.rvTzA=(b.rvTzA||0)+dt;if(b.rvTzA>=10){b.rvTzA-=10;b.crystals=(b.crystals||0)+10;b.rvTz=(b.rvTz||0)+10;addNum(p.x,p.y-50,'+10 晶',false);}}
    if(R('rv_zhangu')&&b.skillT)for(const k in b.skillT)if(b.skillT[k]>0)b.skillT[k]-=dt*.25;
    if(R('rv_nilin')&&rv.rage&&!b.rvNl){b.rvNl=1;healPct(.15);b.ebul=(b.ebul||[]).filter(q=>Math.hypot(q.x-p.x,q.y-p.y)>400);v54Ring(p.x,p.y,400,'rgba(120,220,255,',.5);msg('逆鳞：弹幕全碎了',2,true);}
    if(b.rvJxT&&t>=b.rvJxT){b.rvJxT=0;b.ghosts.push({x:rv.x+40,y:rv.y,fx:-1,life:.8});b.flashes.push({x:rv.x,y:rv.y,r:160,col:'#c0e0ff',life:.3,max:.3});rawDmg(rv,rv.maxHp*.08,'#c0e0ff');rv.stunT=Math.max(rv.stunT||0,1.5);rv.v54Hold=1.5;msg('镜像夹击！',1.8,true);}
}
  // 定身（大怪不吃普通眩晕，这里直接按住位置）
  for(const o of b.enemies)if(o.v54Hold>0&&!o.dead){o.v54Hold-=dt;if(o.v54HX==null){o.v54HX=o.x;o.v54HY=o.y;}o.x=o.v54HX;o.y=o.v54HY;if(o.v54Hold<=0)o.v54HX=null;}
  // 擂台烙印
  if(b.rvLy){b.rvLy=b.rvLy.filter(z=>{z.t-=dt;if(Math.hypot(p.x-z.x,p.y-z.y)<z.r)run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.01*dt);return z.t>0;});}}
{const _ub=updateBattle;updateBattle=function(dt){const r=_ub.apply(this,arguments);try{v54Upd(dt);}catch(err){console.error(err);}return r;};}

// ---------- 画面 ----------
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;try{const t=b.time||0;
  for(const s of b.cqShells||[]){ctx.globalAlpha=.85;ctx.fillStyle='#e8c060';ctx.beginPath();ctx.ellipse(s.x,s.y-14,9,15,0,0,6.28);ctx.fill();ctx.globalAlpha=.25+.2*Math.sin(t*20);ctx.strokeStyle='#ffd890';ctx.lineWidth=2;ctx.beginPath();ctx.arc(s.x,s.y,260*(s.t/1.2),0,6.28);ctx.stroke();}
  for(const s of b.cqSouls||[]){if(s.x==null)continue;ctx.globalAlpha=.75;ctx.fillStyle='#b0a0ff';ctx.beginPath();ctx.arc(s.x,s.y-20,9+2*Math.sin(t*8+s.a),0,6.28);ctx.fill();ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(s.x,s.y-20,20,0,6.28);ctx.fill();}
  if(R('cq_yu')&&b.cqYuX!=null){ctx.globalAlpha=.95;ctx.fillStyle='#9fffd0';ctx.beginPath();ctx.ellipse(b.cqYuX,b.cqYuY,6,9,0,0,6.28);ctx.fill();ctx.globalAlpha=.5;ctx.fillStyle='#e0fff0';const w=4+3*Math.abs(Math.sin(t*30));ctx.beginPath();ctx.ellipse(b.cqYuX-7,b.cqYuY-3,w,3,-.5,0,6.28);ctx.ellipse(b.cqYuX+7,b.cqYuY-3,w,3,.5,0,6.28);ctx.fill();}
  for(const q of b.cqBeams||[]){ctx.globalAlpha=Math.min(1,q.life*6);ctx.strokeStyle='#9fffd0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.tx,q.ty-14);ctx.stroke();}
  for(const z of b.rvLy||[]){ctx.globalAlpha=.18+.06*Math.sin(t*4);ctx.fillStyle='#ff9a40';ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.72,0,0,6.28);ctx.fill();ctx.globalAlpha=.6;ctx.strokeStyle='#ffb060';ctx.lineWidth=2;ctx.stroke();}
  ctx.globalAlpha=1;}catch(_){ctx.globalAlpha=1;}};}
// 第三幕宿敌：六阶遗物两件 + 宿敌遗物一件（分赃契再多一件六阶）
function v54Rv3Pool(){const a=relic3Pick(R('rv_fenzang')?3:2);const rv=shuffle(RVR.filter(r=>!R(r)&&!a.includes(r)));if(rv.length)a.push(rv[0]);return a;}

{const _sb=startBattle;startBattle=function(kind){const r=_sb.apply(this,arguments);try{const b=battle;if(b&&run){const L=[];if(R('cq_tui'))L.push('蝉蜕');if(R('cq_hua'))L.push('化蝶');if(R('cq_lun')&&!run.cqLun)L.push('轮回印');
  if(L.length)setTimeout(()=>{if(battle===b)note(`保命就绪：${L.join('、')}（倒下时自动触发）`,'#9fffd0');},1600);}}catch(_){}return r;};}
