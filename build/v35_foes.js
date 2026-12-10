// ================= v35：商店涨价、每幕 6 种精英、宿敌每次不同、每幕 3 位首领 =================
function regV(k,sh,col,fly){EVIS[k]={w:k+'_run',h:k+'_hit',d:k+'_death',sh:sh||14,col:col||'#ffffff',fly:fly||0};}
function actN(){return A2()?2:1;}

// ---------- 1. 商店涨价：越往后越贵 ----------
{const _xp=xmPrice;xmPrice=function(){const f=gF();return _xp()*(1+.07*Math.max(0,f-3));};}
{const _rr=shopRerollCost;shopRerollCost=function(){return Math.round(_rr()*(1+.05*Math.max(0,gF()-3)));};}

// ---------- 2. 新的强敌增益（宿敌、精英、首领都可能带） ----------
Object.assign(AFX,{
  xing:{n:'星环',d:'两颗星核绕身旋转，碰到就痛'},
  lei:{n:'雷引',d:'每 7 秒在你脚下引三道天雷'},
  xi2:{n:'吸星',d:'每 9 秒把你往它身边拽'},
  fsh:{n:'分身',d:'半血时分出一个分身'},
  hao:{n:'号令',d:'每 12 秒叫来四个重甲亲卫'},
  mo:{n:'魔音',d:'每 10 秒震出一圈音波'}});
Object.assign(AFX_COL,{xing:'#ffe070',lei:'#80d0ff',xi2:'#b080ff',fsh:'#ff90e0',hao:'#ffb060',mo:'#ff60c0'});
PW_KEYS.push('xing','lei','xi2','fsh','hao','mo');

// ---------- 3. 专属增益（每种精英、每位首领各一个） ----------
const XB={
  x_blade:{n:'骨刃风暴',c:'#e8e0ff',d:'每 8 秒旋身甩出一圈骨刃'},
  x_acid:{n:'酸蚀',c:'#c0ff40',d:'走过的地方留下一路酸液'},
  x_brood:{n:'虫盾',c:'#c070ff',d:'身边小虫 12 只以上时，伤害 -40%'},
  x_ram:{n:'冲城',c:'#e0a050',d:'冲锋时刀枪不入'},
  x_stealth:{n:'隐匿',c:'#60f0e0',d:'每 7 秒隐身 2 秒，现身就是背刺'},
  x_split:{n:'孢子分裂',c:'#ff90d0',d:'半血时裂出两个孢子分身'},
  x_parry:{n:'见切',c:'#ffd0a0',d:'每 4 秒格开一次攻击并反击'},
  x_warp:{n:'曲速残影',c:'#ff70a0',d:'冲刺路线会烧起来'},
  x_heat:{n:'过热炮管',c:'#ffb040',d:'半血后出招快一倍'},
  x_wall:{n:'盾墙',c:'#d0d0e0',d:'不出招时伤害 -55%，趁它出招打'},
  x_mirror:{n:'镜像',c:'#fff0a0',d:'每 10 秒变出两个镜像'},
  x_turret:{n:'炮台',c:'#ffa040',d:'每 9 秒架一座炮台（最多 3 座）'},
  x_hive:{n:'母巢连心',c:'#a0ff60',d:'每 12 秒吐出一圈爆虫'},
  x_sac:{n:'卵囊供养',c:'#d0ff40',d:'卵囊还在时每秒回血、伤害 -40%，先砸卵囊'},
  x_drone:{n:'护盾无人机',c:'#80c0ff',d:'无人机还在时伤害 -60%，先打无人机'},
  x_champ:{n:'冠军威压',c:'#ff6a3a',d:'每 14 秒震出冲击波'},
  x_corona:{n:'日冕',c:'#ff8a30',d:'靠近它会被持续灼伤'},
  x_calc:{n:'演算',c:'#a0f0ff',d:'你伤害最高的武功打它只剩三成；每掉四分之一血重新演算'}};
for(const k in XB){AFX[k]={n:XB[k].n,d:XB[k].d};AFX_COL[k]=XB[k].c;}
function xGive(e,k){e.afx=(e.afx||[]).concat([k]);if(e.zhT==null)e.zhT=4;
  if(e.name&&e.name.indexOf(XB[k].n)<0)e.name+=' · '+XB[k].n;
  const b=battle;setTimeout(()=>{if(battle===b&&!e.dead)note(`专属 · ${XB[k].n}：${XB[k].d}`,XB[k].c);},2200);}
const xHas=(e,k)=>e&&e.afx&&e.afx.includes(k);

// ---------- 4. 精英：每幕 6 种 ----------
const EL1=[
  {id:'mantis',n:'噬星族 · 骨刃统领',d:'噬星族的前锋统领，一身骨刃',x:'x_blade'},
  {id:'acid',k:'e_acid',n:'噬星族 · 酸液督军',d:'背着酸囊督战的虫族军官，走到哪烂到哪',sc:1.8,r:30,spd:84,ab:['pools','triple','pools','charge'],col:'#c0ff40',pool:'acid',sh:14,x:'x_acid'},
  {id:'brood',k:'e_brood',n:'噬星族 · 虫群主宰',d:'躲在虫群后面的主宰，虫子越多它越硬',sc:1.9,r:30,spd:62,ab:['summon','orbs','summon','ring'],col:'#c070ff',minion:'swarm',keep:230,sh:13,x:'x_brood'},
  {id:'siege',k:'e_siege',n:'噬星族 · 甲壳攻城兽',d:'专门撞开护盾的攻城兽，冲起来什么都挡不住',sc:2.2,r:36,spd:70,ab:['charge','slam','charge','slam'],col:'#e0a050',armor:.8,sh:18,x:'x_ram'},
  {id:'shade',k:'e_shade',n:'噬星族 · 幽影刺客',d:'看不见的刺客，现身的时候刀已经到了',sc:1.7,r:28,spd:110,ab:['blink','triple','spears','blink'],col:'#60f0e0',bc:'#b0fff0',sh:12,x:'x_stealth'},
  {id:'spore',k:'e_spore',n:'噬星族 · 孢子巫母',d:'被虫族寄生的菌语族巫母，越打越多',sc:2.0,r:28,spd:74,ab:['ring','pools','orbs','ring'],col:'#ff90d0',pool:'spore',keep:200,sh:12,x:'x_split'}];
const EL2=[
  {id:'kobr',base:0,x:'x_parry'},{id:'same',base:1,x:'x_warp'},{id:'kobg',base:2,x:'x_heat'},
  {id:'shield',k:'e_shield',n:'岩甲族 · 重盾卫',d:'四阶岩甲族的重盾卫，盾一立起来什么都打不进',sc:1.9,r:34,spd:64,ab:['slam','charge','slam','spears'],col:'#d0d0e0',bc:'#ffffff',sh:16,x:'x_wall'},
  {id:'mirror',k:'e_mirror',n:'光翼族 · 镜像术士',d:'光翼族的幻术师，台上永远不止一个她',sc:1.8,r:28,spd:90,ab:['orbs','blink','ring','orbs'],col:'#fff0a0',sh:13,x:'x_mirror'},
  {id:'eng',k:'e_eng',n:'机械族 · 炮台工程师',d:'四阶机械族的工程师，打一场架能盖一座炮楼',sc:1.7,r:28,spd:78,ab:['bombs','storm','bombs','spears'],col:'#ffa040',bc:'#ffd090',keep:250,sh:12,x:'x_turret'}];
for(const c of EL1)if(c.k)regV(c.k,c.sh,c.col);
for(const c of EL2)if(c.k)regV(c.k,c.sh,c.col);
for(const c of [...EL1,...EL2])if(c.k&&!ELITE2.includes(c))ELITE2.push(c); // 名册里能看到
function elPick(){const a=actN(),L=a===2?EL2:EL1;run.elBag=run.elBag||{};let bag=run.elBag[a];
  if(!bag||!bag.length)bag=run.elBag[a]=shuffle(L.map((_,i)=>i));return L[bag.pop()];}
{const _se=spawnElite;spawnElite=function(){const b=battle,c=elPick();
  if(c.id==='mantis'||c.base!=null){ // 原有精英：照旧生成，再加专属增益
    if(c.base!=null){const k0=ELITE2[c.base],save=ELITE2.slice();ELITE2.length=0;ELITE2.push(k0);try{_se();}finally{ELITE2.length=0;ELITE2.push(...save);}}
    else _se();
    const e=b.elite;if(e){e.title=e.name;xGive(e,c.x);}return;}
  const f=DF(b.floor),p=spawnPos(420);
  const hp=A2()?Math.round(2200*(1+.2*(f-10))*(b.mod==='burn'?1.5:1)):Math.round(950*(1+.16*(f-4))*(b.mod==='burn'?1.6:1));
  const e=mkChampLike(c,hp,p.x,p.y,{dmg:(A2()?16+f*1.6:14+f*1.4),adm:(A2()?18+f*2:16+f*1.8),noChest:true,name:`${c.n} · 精英`});
  b.enemies.push(e);b.elite=e;try{giveAfx(e,f>=(A2()?12:8)?2:1);}catch(_){}xGive(e,c.x);
  fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);b.msgs=b.msgs.filter(m=>!/精英擂台/.test(m.t));msg(`精英擂台：${c.n}`,3);
  dm([`【全场】${c.n.split(' · ')[1]}上台了`,'【赌坊】精英场，开盘','【禾星】大哥稳住！'],2);};}

// ---------- 5. 宿敌：每次都是不同的人；第一幕四阶，第二幕五阶 ----------
const RV_ONE=(h,l)=>({hi:[h,h,h,h],lose:[l,l,l,l]});
for(const k of Object.keys(RIVALS))delete RIVALS[k];
Object.assign(RIVALS,{
 lie:{n:'裂锋',civ:'四阶 · 赤鳞族',act:1,k:'r_lie',col:'#ff5a3a',bc:'#ffa070',sc:1.9,r:28,spd:116,ab:['triple','charge','blink','triple'],d:'赤鳞族年轻一辈的第一刀，护航舰队的随队剑士',mode:['乱入','偷袭','抢怪'],
   ...RV_ONE('三阶的杂工也想去大会？护航舰队的剑，先替大会验验货。','……刀被一把扳手磕飞了？回去谁都别说。')},
 ting:{n:'霆冲',civ:'四阶 · 雷鸣族',act:1,k:'r_ting',col:'#60c0ff',sc:1.5,r:28,spd:104,ab:['storm','triple','blink','storm'],d:'雷鸣族的雷枪手，出手比雷光还快',mode:['偷袭','乱入','抢怪'],
   ...RV_ONE('听说你一个人清了虫巢？雷鸣族最喜欢打“听说”。','雷……被你接住了？你的手不麻吗？')},
 lan:{n:'澜音',civ:'四阶 · 潮汐族',act:1,k:'r_lan',col:'#40e0d0',sc:1.7,r:28,spd:92,ab:['pools','ring','orbs','spears'],pool:'water',bc:'#a0fff0',keep:220,d:'潮汐族的歌者，一开口就是一场潮水',mode:['乱入','抢怪','偷袭'],
   ...RV_ONE('我的潮声能淹掉一座城。你，连一朵浪花都算不上。','……潮退了。你站的地方，一滴水都没沾。')},
 ying:{n:'鹰隼',civ:'四阶 · 铁羽族',act:1,k:'r_ying',col:'#e0b060',bc:'#ffe0a0',sc:1.6,r:28,spd:100,ab:['spears','bombs','blink','spears'],keep:240,d:'铁羽族的空降兵，从来不在地上打架',mode:['偷袭','乱入','抢怪'],
   ...RV_ONE('我在天上看了你三层。破绽，一共十七处。','十七处……全是你故意卖给我的？')},
 chixiao:{n:'赤霄',civ:'五阶 · 星焰族',act:2,k:'ch21',col:'#ff6a3a',sc:2.2,r:28,spd:120,ab:['blink','charge','triple','blink'],d:'星焰族的剑道天才，号称“五阶同辈无敌手”',mode:['乱入','偷袭','抢怪'],
   ...RV_ONE('三阶的？听说你在海选里挺能跳。今天我来教你，什么叫阶。','……你的剑比我快？不可能。是场地的问题。')},
 mujia:{n:'穆迦',civ:'五阶 · 岩甲族',act:2,k:'ch22',col:'#c8a070',sc:2.3,r:34,spd:80,ab:['slam','charge','ring','slam'],d:'岩甲族的重装斗士，一身甲能扛住恒星炮',mode:['乱入','抢怪','乱入'],
   ...RV_ONE('你就是那个三阶的？我的甲，你连道印子都留不下。','甲……裂了？这甲扛过恒星炮！')},
 yisela:{n:'伊瑟拉',civ:'五阶 · 光翼族',act:2,k:'ch16',col:'#c9a8ff',sc:2.1,r:28,spd:96,ab:['orbs','ring','summon','orbs'],d:'光翼族的星术师，最看不起“靠肉体打架的低等文明”',mode:['偷袭','乱入','抢怪'],
   ...RV_ONE('肉体凡胎，也配站在光幕底下？','……星阵被打散了？这不符合计算。我收回“凡胎”两个字。')},
 kalong:{n:'卡隆',civ:'五阶 · 机械族',act:2,k:'r_kalong',col:'#a0d8ff',sc:2.2,r:30,spd:86,ab:['charge','ring','storm','charge'],d:'机械族的重装试验机，来海选收集“低阶样本”',mode:['乱入','抢怪','偷袭'],
   ...RV_ONE('样本编号：三阶-地球。开始采集：疼痛阈值。','样本……反向采集了我？数据库拒绝写入。')}});
for(const k in RIVALS){const c=RIVALS[k];if(!EVIS[c.k])regV(c.k,14,c.col);}
rvPlan=function(){const a1=shuffle([3,4,5,6,7,8,9,10,11,12,13]).slice(0,3).sort((x,y)=>x-y),a2=shuffle([17,18,19,20,21,22,23]).slice(0,3).sort((x,y)=>x-y);
  const r1=shuffle(Object.keys(RIVALS).filter(k=>RIVALS[k].act===1)).slice(0,3),r2=shuffle(Object.keys(RIVALS).filter(k=>RIVALS[k].act===2)).slice(0,3);
  return {id:r1[0],ids:[...r1,...r2],fl:[...a1,...a2],n:0,done:false,ally:false};};
{const _rs=rvSpawn;rvSpawn=function(){const v=run.rv;if(v&&v.ids&&v.ids[v.n])v.id=v.ids[v.n];_rs.apply(this,arguments);const e=battle&&battle.rival;
  if(e&&!e._v35){e._v35=1;const c=RIVALS[v.id];if(c.act===2){e.hp*=1.15;e.maxHp*=1.15;}e.title=`宿敌 · ${c.n}`;}};}

// ---------- 6. 首领：每幕 3 位，每局随机遇到一位 ----------
const BX={
 queen:{act:1,n:'噬星族 · 母巢女皇 · 阿刻',sub:'噬星族 · 吞星者',k:'b_queen',x:'x_sac',ult:'万虫归巢',
   cfg:{k:'b_queen',n:'母巢女皇 · 阿刻',sc:1.5,r:56,spd:46,ab:['summon','pools','ring','orbs'],col:'#c0ff40',pool:'acid',minion:'burster',sh:30},
   pre:[{sys:true,who:'系 统',t:'警告：母舰深处有东西醒了。不是舰魂……生命信号比舰魂大一百倍。'},
     {who:'护航舰长（四阶）',t:'母巢女皇出巢了。……护航舰队，全体撤离。三阶的，你们自便。'},
     {who:'噬星族女皇 · 阿刻',t:'小小的三阶……你的星球，闻起来很好吃。'},
     {who:'噬星族女皇 · 阿刻',t:'我吞过七颗星。四阶的舰队见了我，都要绕着走。'},
     {who:'历飞雨',t:'七颗？那今天凑个整——第八颗，崩了你的牙。'},
     {sys:true,who:'系 统',t:'目标：母巢女皇。卵囊会不断供养她。宿主胜率 0.2%。'},
     {who:'历飞雨',t:'先砸蛋，再砸人。这道理三岁小孩都懂。'}],
   win:[{who:'噬星族女皇 · 阿刻',t:'不可能……七颗星都没做到的事……你是什么东西……'},
     {who:'历飞雨',t:'地球人。下辈子记清楚，别再闻错了。'},
     {who:'护航舰长（四阶）',t:'女皇……读数归零？被一个三阶的杂工……重新扫描！'},
     {t:'地球直播间的弹幕停了整整三秒，然后像决堤一样涌出来。'},
     {who:'曜衡（主持）',t:'三阶杀了一只女皇？……运气。海选见。'},
     {sys:true,who:'系 统',t:'检测到女皇脑中残留的指令印记：光。与护航舰黑匣子里的印记一致。'},
     {who:'历飞雨',t:'……有人在喂她吃星。好，那就从光开始查。'}],
   h2:'历飞雨一个人杀了虫族女皇',p:'吞过七颗星的母巢女皇出巢了。四阶舰队绕着走，三阶的搬货杂工先砸了她的卵，再拍碎了她的头。第一个想起来的人，是乔峰。',
   dm:['【噬星】女皇亲临！','【四阶】三阶的，跪吧','【赌坊】女皇赔率 1 赔 1.01','【禾星】大哥别冲啊！'],
   dmWin:['【全场】女皇死了？？','【四阶】……刚才谁说跪的','【赌坊】庄家跳楼了','【禾星】扳手侠！！！']},
 capt:{act:1,n:'四阶护航舰长 · 塞洛斯',sub:'四阶 · 护航舰队指挥官',k:'b_capt',x:'x_drone',ult:'轨道齐射',
   cfg:{k:'b_capt',n:'护航舰长 · 塞洛斯',sc:2.3,r:44,spd:74,ab:['spears','storm','charge','ring'],col:'#80c0ff',bc:'#c0e0ff',sh:22},
   pre:[{who:'护航舰长 · 塞洛斯（四阶）',t:'母舰已经停机了。剩下的，是目击者。'},
     {who:'地球代表团长',t:'你、你要干什么？我们是大会的参赛方！'},
     {who:'护航舰长 · 塞洛斯（四阶）',t:'“不得开火”的命令，你们看见了。看见的人，不能活着去大会。'},
     {who:'历飞雨',t:'所以下令的另有其人。你，只是条看门的狗。'},
     {who:'护航舰长 · 塞洛斯（四阶）',t:'三阶的嘴倒是硬。启动战甲，护航无人机全部展开。'},
     {sys:true,who:'系 统',t:'目标：四阶护航舰长。无人机护盾、轨道火力。宿主胜率 0.1%。'},
     {who:'历飞雨',t:'0.1？够了。我这辈子，从来不靠概率吃饭。'}],
   win:[{who:'护航舰长 · 塞洛斯（四阶）',t:'四阶的战甲……被一把扳手……'},
     {who:'历飞雨',t:'说吧。“不得开火”，是谁的命令？'},
     {who:'护航舰长 · 塞洛斯（四阶）',t:'你……不配知道光的名字……'},
     {t:'地球直播间的弹幕停了整整三秒，然后像决堤一样涌出来。'},
     {who:'曜衡（主持）',t:'……护航舰长失联。三阶地球，准时报到海选。'},
     {sys:true,who:'系 统',t:'检测到战甲核心印记：光。与护航舰黑匣子里的印记一致。'},
     {who:'历飞雨',t:'光。好。看门狗打完了，下回我去敲主人的门。'}],
   h2:'历飞雨拆了四阶护航舰长的战甲',p:'护航舰长回来灭口，四阶战甲加满天无人机。三阶的搬货杂工一架一架拍下无人机，再把舰长从战甲里拎了出来。第一个想起来的人，是乔峰。',
   dm:['【四阶】护航舰长亲自出手了','【星焰】三阶要没了','【赌坊】舰长赔率 1 赔 1.02','【禾星】那是我们的护航舰啊……'],
   dmWin:['【全场】舰长倒了？？','【四阶】战甲……被扳手拆了','【赌坊】又是三阶','【禾星】活该！！！']},
 flame:{act:2,n:'星焰族 · 正赛四强 · 炎煌',sub:'五阶 · 星焰族',k:'b_flame',x:'x_corona',ult:'超新星',
   cfg:{k:'b_flame',n:'星焰族 · 炎煌',sc:2.4,r:40,spd:96,ab:['charge','triple','pools','ring'],col:'#ff7a20',pool:'fire',sh:20},
   pre:[{who:'曜衡（主持）',t:'海选决赛，临时换人。五阶星焰族、上届正赛四强——炎煌，申请亲自下场。'},
     {who:'地球代表团长',t:'五阶的正赛选手下场打海选？！这不合规矩！'},
     {who:'曜衡（主持）',t:'议会批准了。规矩，是议会定的。'},
     {who:'星焰族 · 炎煌',t:'有人说三阶在海选里很能跳。我来看看，是谁弄脏了我们的擂台。'},
     {who:'历飞雨',t:'正赛四强？正好，省得我以后一个一个去找。'},
     {who:'星焰族 · 炎煌',t:'站在我面前还敢说话的三阶，你是第一个。也是最后一个。'},
     {sys:true,who:'系 统',t:'目标：炎煌。五阶，体表六千度，能引爆小型超新星。宿主胜率 0.9%。'},
     {who:'历飞雨',t:'六千度？当年练九阳神功的时候，比这烫。'}],
   win:[{who:'星焰族 · 炎煌',t:'……我的火，灭了？被一个三阶……'},
     {who:'历飞雨',t:'回去告诉星焰族：正赛四强，以后少一个。'}],
   h2:'三阶地球，海选冠军',p:'五阶的炎煌亲自下场，要在决赛里烧死三阶。超新星炸完，站着的是历飞雨。这一次想起来的，是华山之巅。',
   dm:['【星焰】四强亲自下场！','【五阶】海选打完了，散了吧','【赌坊】三阶赔率 1 赔 900','【禾星】议会这是要他的命……'],
   dmWin:['【全场】四强……输了？？','【星焰】这不可能','【赌坊】庄家已经跑了','【岩甲】恩人！！！']},
 zero:{act:2,n:'机械族 · 裁决者 · 零式',sub:'五阶 · 机械族',k:'b_zero',x:'x_calc',ult:'绝对演算',
   cfg:{k:'b_zero',n:'机械族 · 零式',sc:2.6,r:40,spd:84,ab:['storm','triple','ring','spears'],col:'#60e0ff',bc:'#c0ffff',sh:20},
   pre:[{who:'曜衡（主持）',t:'海选决赛。地球，对阵五阶机械族派来的“裁决者”——零式。'},
     {who:'机械族 · 零式',t:'演算开始。对象：三阶碳基个体。威胁等级：可忽略。'},
     {who:'机械族 · 零式',t:'你前面每一场的录像都已上传。你的每一招，我都演算过一万次。'},
     {who:'地球代表团长',t:'飞雨小心，它是专门来“裁决”海选的，赢了的都会被它判出局！'},
     {who:'历飞雨',t:'一万次？我出招的时候，自己都不知道下一招是什么。你算个什么。'},
     {sys:true,who:'系 统',t:'目标：零式。五阶战斗演算核心，会针对宿主伤害最高的武功。宿主胜率 0.0%。'},
     {who:'历飞雨',t:'零？好数字。等会儿它剩下的血，也是这个数。'}],
   win:[{who:'机械族 · 零式',t:'演算……错误。对象……不可……预测……'},
     {who:'历飞雨',t:'这就叫武功。你们的演算里，没有这两个字。'}],
   h2:'三阶地球，海选冠军',p:'机械族的裁决者算尽了你的每一招，还是算不到下一招。这一次想起来的，是华山之巅。',
   dm:['【机械】裁决者上线','【五阶】演算结果：三阶出局','【赌坊】三阶赔率 1 赔 1000','【禾星】它连飞雨哥的招都学了……'],
   dmWin:['【全场】裁决者……宕机了？？','【机械】演算错误演算错误','【赌坊】这盘没人押中','【光翼】把录像给我，现在']}};
for(const id in BX){BX[id].id=id;regV(BX[id].k,BX[id].cfg.sh,BX[id].cfg.col);ELITE2.push({n:BX[id].n,d:'首领 · '+BX[id].sub});}
ELITE2.push({n:'噬星族 · 虫巢母舰 · 舰魂',d:'首领 · 第一幕'},{n:'赤鳞族 · 海选冠军 · 戈萨',d:'首领 · 第二幕'});
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.bossPick={1:pick(['jianhun','queen','capt']),2:pick(['gesa','flame','zero'])};return r;};}
function bPick(a){return run&&run.bossPick?run.bossPick[a]:(a===2?'gesa':'jianhun');}
const BOSS_PRE0=BOSS_PRE.slice(),VIC_PRE0=VICTORY_PRE.slice();
function setArr(A,L){A.length=0;A.push(...L);}
// 第一幕：开场对话、生成首领、胜利对话
{const _sb=startBattle;startBattle=function(kind){if(kind==='boss'&&run&&run.act!==2){const k=bPick(1);setArr(BOSS_PRE,BX[k]?BX[k].pre:BOSS_PRE0);}return _sb.apply(this,arguments);};}
{const _sp=spawnBoss;spawnBoss=function(){_sp.apply(this,arguments);const b=battle,e0=b.boss;if(!e0)return;const k=bPick(1),D=BX[k];
  if(!D){e0.hp*=1.5;e0.maxHp*=1.5;e0.title='虫巢母舰 · 舰魂';xGive(e0,'x_hive');e0.ultAt=[.35];e0.ultT=26;b.bxOrig=1;dm(['【噬星】舰魂出舰！','【四阶】护航舰都跑了，三阶还留着？','【赌坊】舰魂赔率 1 赔 1.05'],3);return;}
  const hp=e0.maxHp*1.7;e0.dead=true;b.enemies=b.enemies.filter(x=>x!==e0);bxSpawn(D,hp,e0.x,e0.y);};}
{const _m=msg;msg=function(t,d,big){if(typeof t==='string'&&battle&&battle.boss&&battle.boss.bx&&/^首领：(虫巢母舰|赤鳞族)/.test(t))return;return _m(t,d,big);};}
{const _v=victory;victory=function(){if(!A2()){const D=BX[bPick(1)];setArr(VICTORY_PRE,D?D.win:VIC_PRE0);}return _v.apply(this,arguments);};}
{const _su=setUI;setUI=function(html,cls){const el=_su(html,cls);try{if(el&&run&&typeof html==='string'){
    const D=html.indexOf('第 一 幕 · 启 程 · 完')>=0?BX[bPick(1)]:html.indexOf('第 二 幕 · 海 选 · 完')>=0?BX[bPick(2)]:null;
    if(D){const h=el.querySelector('h2'),p=el.querySelector('h2+p');if(h)h.textContent=D.h2;if(p)p.textContent=D.p;}}}catch(_){}return el;};}
// 第二幕：换掉戈萨的开场
{const _bs=boss2Start;boss2Start=function(){const k=bPick(2),D=BX[k];if(!D){const r=_bs.apply(this,arguments);run._gesa=1;return r;}
  const b=battle;b.paused=true;b.hz=b.hz||[];run.boss2Seen=(run.boss2Seen||0)+1;
  dialog(D.pre,()=>{b.paused=false;player.needRelease=true;const p=spawnPos(380);
    const hp=Math.round(19000*(1+.03*Math.max(0,run.level-30)));bxSpawn(D,hp,p.x,p.y);});};}
{const _bw=boss2Win;boss2Win=function(){const D=BX[bPick(2)];run._b2alt=D||null;try{return _bw.apply(this,arguments);}finally{run._b2alt=null;}};}
{const _dl=dialog;dialog=function(lines,done){const D=run&&run._b2alt;if(D&&Array.isArray(lines)&&lines.some(l=>l&&/戈萨/.test((l.who||'')+(l.t||'')))){
    const keep=lines.filter(l=>!/戈萨|降龙十八掌。回去/.test((l.who||'')+(l.t||'')));lines=[...D.win,...keep];}return _dl.call(this,lines,done);};}
// 戈萨：开场后加专属增益和绝招
{const _u=upd26Boss;upd26Boss=function(dt){const e=battle.boss;if(e&&e.boss2&&!e._v35){e._v35=1;e.title='赤鳞族 · 海选冠军 · 戈萨';e.sub='四阶 · 赤鳞族冠军';xGive(e,'x_champ');e.ultAt=[.3];e.ultT=28;e.xcT=8;
    dm(['【赤鳞】冠军！冠军！','【四阶】三阶的，跪着下台吧','【赌坊】冠军赔率 1 赔 1.03'],3);}return _u.apply(this,arguments);};}

function bxSpawn(D,hp,x,y){const b=battle,c={...D.cfg},f=DF(b.floor);
  const e=mkChampLike(c,hp,x,y,{bx:D.id,mass:99,dmg:A2()?26:20,adm:A2()?30+f*1.2:22+f*1.4,xp:0,name:D.n,title:D.n,sub:D.sub,ultAt:[.66,.33],ultT:30,noChest:false});
  b.enemies.push(e);b.boss=e;xGive(e,D.x);shake(16);fxSpr('ring',e.x,e.y,4,14);puff(e.x,e.y,40,c.col,300,5,.7);sfx('boom');
  if(D.id==='queen')bxSacs(e,3);if(D.id==='capt')bxDrones(e,3);if(D.id==='zero')bxCalc(e,true);
  msg('首领：'+D.n,3);dm(D.dm,4);return e;}
{const _dc=dropChest;dropChest=function(e,boss){if(e&&e.bx&&!boss)return;const r=_dc.apply(this,arguments);if(e&&e.bx&&battle&&battle.chest&&BX[e.bx])battle.chest.from=BX[e.bx].cfg.n;return r;};}
{const _ca=champAI;champAI=function(e,dt,d,ux,uy){if(e.busy>0){e.busy-=dt;e.vx*=.85;e.vy*=.85;e.act='walk';return;}return _ca(e,dt,d,ux,uy);};}

// 首领小零件：卵囊、无人机、演算
function bxSacs(e,n){const b=battle;for(let i=0;i<n;i++){const a=i/n*6.28+rand(0,1),R0=rand(260,340),m=spawnEnemy('shell',e.x+Math.cos(a)*R0,e.y+Math.sin(a)*R0*.7);
  m.spd=0;m.hp=m.maxHp=Math.round(e.maxHp*.045);m.sk='m_larva';m.sc=2.2;m.sac=e;m.dmg=6;m.xp=6;m.armor=null;m.born=b.time;}
  note('卵囊在供养女皇，先砸卵囊！','#d0ff40');}
function bxDrones(e,n){const b=battle;e.drones=[];for(let i=0;i<n;i++){const m=spawnEnemy('spitter',e.x,e.y);m.spd=0;m.hp=m.maxHp=Math.round(e.maxHp*.04);m.sk='m_eye';m.sc=1.6;m.drone=e;m.da=i/n*6.28;m.xp=6;m.born=b.time;e.drones.push(m);}
  note('护盾无人机展开，先打无人机！','#80c0ff');}
function bxCalc(e,first){const top=rvTopSkill();e.calcSk=top;
  if(top)setTimeout(()=>{if(battle&&!e.dead){note(`零式演算：${SK[top].n}打它只剩三成伤害`,'#a0f0ff');if(!first)council('机械族 · 零式',`演算更新。${SK[top].n}，已破解。`);}},first?2600:200);}

// 绝招
function bxUlt(e){const b=battle,p=player,id=e.bx||(e.boss2?'gesa':'jianhun'),f=DF(b.floor);
  const name={queen:'万虫归巢',capt:'轨道齐射',flame:'超新星',zero:'绝对演算',gesa:'恒星坠落',jianhun:'母舰主炮'}[id];
  stampFx(name);shake(20);sfx('boom');msg(`绝招 · ${name}！`,2.6,true);
  const L={queen:['都回来吧，我的孩子们。','你闻到了吗？这是你的星球，被吃掉的味道。'],capt:['轨道火力，坐标锁定。','三阶的，抬头看看天。'],
    flame:['看清楚了，三阶。这，才是五阶的火！','星焰族的光，你一辈子只能见一次。'],zero:['演算完成。所有退路，已被计算。','你的每一步，都在我的公式里。'],
    gesa:['星辰之力，给我落！','跪下！赤鳞族的恒星，砸碎你！'],jianhun:['（母舰主炮充能的轰鸣盖过了一切）','（舰魂的核心亮得刺眼）']}[id];
  council(e.title||e.name,pick(L));
  setTimeout(()=>{if(battle===b)council('历飞雨',pick(['就这？','绝招？我年轻时一天见八百个。','声势不小。可惜，打不中。','来，再大点声。']));},2600);
  if(id==='queen'){e.busy=2.4;for(let w=0;w<3;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const n=22,o=rand(0,1);for(let i=0;i<n;i++){const a=(i+o)/n*6.28,m=spawnEnemy(i%4?'swarm':'burster',p.x+Math.cos(a)*430,p.y+Math.sin(a)*430*.75);m.born=b.time;}
      for(let i=0;i<3;i++){const a=rand(0,6.28),r=rand(40,160);b.hz.push({k:'pool',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:50,t:0,grow:.8,life:4,dmg:e.adm*.7,col:'#c0ff40'});}},w*1300);
    if(e.hp<e.maxHp*.5&&!e.sac2){e.sac2=1;bxSacs(e,3);}}
  else if(id==='capt'){e.busy=3;for(let w=0;w<3;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;for(let i=0;i<6;i++){const a=rand(0,6.28),r=i?rand(60,220):0;b.hz.push({k:'storm',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:52,t:-i*.08,land:1.0,dmg:e.adm});}
      const a0=rand(0,3.14);for(const da of [0,Math.PI/2])b.lasers.push({x:player.x-Math.cos(a0+da)*560,y:player.y-Math.sin(a0+da)*560,ang:a0+da,t:0,warn:1.1,fire:.35,len:1120,w:30,dmg:e.adm*1.1,hit:false});},w*1100);
    if(e.hp<e.maxHp*.5&&!e.dr2){e.dr2=1;bxDrones(e,4);}}
  else if(id==='flame'){e.busy=3.4;const safe=[];for(let i=0;i<3;i++){const a=rand(0,6.28),r=rand(170,300);safe.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r*.75});}
    b.nova={t:0,dur:3.2,x:e.x,y:e.y,safe,r:78,e};note('超新星要炸了！躲进蓝色的“日蚀之影”！','#80d0ff');}
  else if(id==='zero'){e.busy=3.2;for(let w=0;w<2;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;const vert=w===1,o=rand(-40,40);for(let i=-2;i<=2;i++){
      const off=i*130+o;b.lasers.push(vert?{x:player.x+off,y:player.y-560,ang:Math.PI/2,t:0,warn:1.0,fire:.35,len:1120,w:30,dmg:e.adm,hit:false}:{x:player.x-560,y:player.y+off,ang:0,t:0,warn:1.0,fire:.35,len:1120,w:30,dmg:e.adm,hit:false});}},w*1500);}
  else if(id==='gesa'){for(let i=0;i<10;i++){const a=rand(0,6.28),r=i?rand(50,230):0;b.hz.push({k:'bomb',sx:e.x,sy:e.y-40,x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:64,t:-i*.1,land:1.2,dmg:e.adm*1.1});}
    for(let w=0;w<2;w++)b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:-w*.5,v:280,R:460,dmg:e.adm*.9,col:'#ff6a3a'});}
  else if(id==='jianhun'){e.stun=Math.max(e.stun||0,2.4);const a0=Math.atan2(p.y-e.y,p.x-e.x);for(let w=0;w<3;w++)setTimeout(()=>{if(battle!==b||e.dead||b.won)return;for(let k=0;k<6;k++){const a=a0+w*.35+k*Math.PI/3;b.lasers.push({x:e.x,y:e.y,ang:a,t:0,warn:.9,fire:.4,len:1200,w:34,dmg:30+f*2,hit:false});}},w*900);}
  dm(['【全场】绝招！！','【赌坊】这下三阶要完','【禾星】大哥躲开啊！','【五阶】结束了'],3);}

// ---------- 7. 每帧：专属增益、新增益、首领绝招 ----------
function v35Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;b.hz=b.hz||[];
  for(const e of b.enemies){if(e.dead)continue;
    if(e.drone){const o=e.drone;if(o.dead){killEnemy(e,true);continue;}e.da+=dt*1.4;e.x=o.x+Math.cos(e.da)*150;e.y=o.y+Math.sin(e.da)*110;e.vx=e.vy=0;continue;}
    if(e.mirOf&&e.mirOf.dead){killEnemy(e,true);continue;}
    const a=e.afx;if(!a||!a.length)continue;
    if(a.includes('x_blade')){e.xbT=(e.xbT??4)-dt;if(e.xbT<=0){e.xbT=8;const n=12,o=rand(0,1);for(let i=0;i<n;i++){const g=(i+o)/n*6.28;b.ebul.push({x:e.x,y:e.y,vx:Math.cos(g)*230,vy:Math.sin(g)*230,r:7,dmg:e.dmg*.8,life:3,blade:true});}sfx('dash');}}
    if(a.includes('x_acid')&&Math.hypot(e.vx,e.vy)>20){e.xaT=(e.xaT||0)-dt;if(e.xaT<=0){e.xaT=.35;b.hz.push({k:'pool',x:e.x,y:e.y+8,r:26,t:.6,grow:.6,life:3,dmg:(e.adm||e.dmg)*.45,col:'#a0ff30'});}}
    if(a.includes('x_stealth')){e.stT=(e.stT??5)-dt;if(e.invis>0){e.invis-=dt;if(e.invis<=0){const g=rand(0,6.28);e.x=p.x+Math.cos(g)*120;e.y=p.y+Math.sin(g)*90;puff(e.x,e.y,18,'#60f0e0',200,3,.4);
        e.act='wind';e.ab='triple';e.actT=.3;const dx=p.x-e.x,dy=p.y-e.y,l=Math.hypot(dx,dy)||1;e.ax=dx/l;e.ay=dy/l;e.cnt=3;msg('背刺！',1.2);}}
      else if(e.stT<=0){e.stT=7;e.invis=2.2;puff(e.x,e.y,20,'#60f0e0',200,3,.4);}}
    if(a.includes('x_split')&&!e.spl&&e.hp<e.maxHp*.5){e.spl=1;for(let i=0;i<2;i++)bxCopy(e,.2,.7,'孢子分身',i?60:-60);msg('孢子分裂！',1.8);}
    if(a.includes('fsh')&&!e.fshOn&&e.hp<e.maxHp*.5){e.fshOn=1;bxCopy(e,.35,.8,'分身',70);msg((e.title||'强敌')+'分出了一个分身！',1.8);}
    if(a.includes('x_parry')){if(!e.parry){e.paT=(e.paT??2)-dt;if(e.paT<=0)e.parry=1;}}
    if(a.includes('x_warp')&&e.act==='exec'&&e.ab==='charge'){e.xwT=(e.xwT||0)-dt;if(e.xwT<=0){e.xwT=.06;b.hz.push({k:'pool',x:e.x,y:e.y+8,r:24,t:.5,grow:.5,life:2.2,dmg:(e.adm||16)*.55,col:'#ff4a8a'});}}
    if(a.includes('x_heat')&&e.hp<e.maxHp*.5&&e.act==='walk')e.actT-=dt;
    if(a.includes('x_mirror')){e.mrT=(e.mrT??5)-dt;if(e.mrT<=0){e.mrT=10;const alive=b.enemies.filter(o=>!o.dead&&o.mirOf===e).length;
      for(let i=alive;i<Math.min(4,alive+2);i++){const m=bxCopy(e,.06,1,'镜像',rand(-120,120));m.mirOf=e;m.dmg*=.6;m.adm*=.6;}puff(e.x,e.y,24,'#fff0a0',220,3,.5);}}
    if(a.includes('x_turret')){e.tuT=(e.tuT??4)-dt;if(e.tuT<=0){e.tuT=9;const alive=b.enemies.filter(o=>!o.dead&&o.turret===e).length;
      if(alive<3){const m=spawnEnemy('spitter',e.x+rand(-40,40),e.y+rand(-30,30));m.spd=0;m.hp=m.maxHp=Math.round(e.maxHp*.08);m.sk='m_lamp';m.sc=1.8;m.turret=e;m.dmg*=1.6;m.shootT=1;m.xp=4;m.born=b.time;note('炮台架起来了','#ffa040');}}}
    if(a.includes('x_hive')){e.hvT=(e.hvT??6)-dt;if(e.hvT<=0){e.hvT=12;for(let i=0;i<6;i++){const g=i/6*6.28,m=spawnEnemy('burster',e.x+Math.cos(g)*e.r*1.3,e.y+Math.sin(g)*e.r*1.3);m.kbx=Math.cos(g)*240;m.kby=Math.sin(g)*240;}}}
    if(a.includes('x_champ')&&!e.kneel){e.xcT=(e.xcT??8)-dt;if(e.xcT<=0){e.xcT=14;b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:0,v:280,R:460,dmg:e.adm*.8,col:'#ff6a3a'});shake(8);}}
    if(a.includes('x_corona')){const d=Math.hypot(p.x-e.x,p.y-e.y);e.coT=(e.coT||0)-dt;if(d<170&&e.coT<=0&&!(p.dashT>0)){e.coT=.5;hurt(Math.round((e.adm||20)*.22));puff(p.x,p.y-10,6,'#ff8a30',120,2,.3);}}
    if(a.includes('x_calc')){const k=Math.floor((1-e.hp/e.maxHp)/.25);if(k>(e.calcN||0)){e.calcN=k;bxCalc(e,false);}}
    if(a.includes('xing')){e.xgA=(e.xgA||0)+dt*2.4;e.xgT=(e.xgT||0)-dt;for(let i=0;i<2;i++){const g=e.xgA+i*Math.PI,ox=e.x+Math.cos(g)*130,oy=e.y+Math.sin(g)*95;
      if(e.xgT<=0&&Math.hypot(p.x-ox,p.y-oy)<30&&!(p.dashT>0)){e.xgT=.6;hurt(Math.round((e.dmg||16)*.8));}}}
    if(a.includes('lei')){e.leT=(e.leT??4)-dt;if(e.leT<=0){e.leT=7;for(let i=0;i<3;i++){const g=rand(0,6.28),r=i?rand(50,140):0;b.hz.push({k:'storm',x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:44,t:-i*.12,land:1.0,dmg:(e.adm||e.dmg)*.8});}}}
    if(a.includes('xi2')){e.x2T=(e.x2T??5)-dt;if(e.x2T<=0){e.x2T=9;e.pullT=1.2;note('吸星！它在把你往身边拽','#b080ff');}
      if(e.pullT>0){e.pullT-=dt;if(!(p.dashT>0)){const dx=e.x-p.x,dy=e.y-p.y,l=Math.hypot(dx,dy)||1;if(l>90){p.x+=dx/l*170*dt;p.y+=dy/l*170*dt;}}if(Math.random()<dt*20)puff(p.x,p.y,1,'#b080ff',80,2,.3);}}
    if(a.includes('hao')){e.haT=(e.haT??6)-dt;if(e.haT<=0){e.haT=12;for(let i=0;i<4;i++){const g=i/4*6.28,m=spawnEnemy('shell',e.x+Math.cos(g)*80,e.y+Math.sin(g)*80);m.hp*=2.5;m.maxHp*=2.5;m.armor=.6;m.sc=1.2;m.born=b.time;}puff(e.x,e.y,16,'#ffb060',200,3,.4);}}
    if(a.includes('mo')){e.moT=(e.moT??5)-dt;if(e.moT<=0){e.moT=10;b.hz.push({k:'wave',x:e.x,y:e.y+10,r:0,t:0,v:250,R:420,dmg:(e.adm||e.dmg)*.7,col:'#ff60c0'});}}}
  // 首领绝招：血量门槛 + 计时
  const e=b.boss;if(e&&!e.dead&&e.ultAt&&!(e.kneel)&&!(e.shield)){e.ultT-=dt;const th=e.ultAt[0];
    if(((th!=null&&e.hp<e.maxHp*th)||e.ultT<=0)&&b.time-(e.ultLast||-99)>8){e.ultLast=b.time;if(th!=null&&e.hp<e.maxHp*th)e.ultAt.shift();e.ultT=30;bxUlt(e);}}
  // 卵囊供养 / 超新星
  if(e&&!e.dead&&xHas(e,'x_sac')){const n=b.enemies.filter(o=>!o.dead&&o.sac===e).length;e.sacN=n;if(n>0)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.008*n/3*dt);}
  if(e&&!e.dead&&xHas(e,'x_drone'))e.droneN=b.enemies.filter(o=>!o.dead&&o.drone===e).length;
  const N=b.nova;if(N){N.t+=dt;if(N.t>=N.dur&&!N.done){N.done=true;const inS=N.safe.some(s=>Math.hypot(p.x-s.x,(p.y-s.y)/.75)<N.r);
      shake(30);b.hitstop=.2;sfx('boom');b.flashes.push({x:N.x,y:N.y,r:900,col:'#ffb040',life:.4,max:.4});
      if(!inS&&!(p.dashT>0))hurt(Math.round((N.e.adm||30)*2.6));for(const o of b.enemies)if(!o.dead&&!o.big)rawDmg(o,9999,'#ffb040');}
    if(N.t>N.dur+.6)b.nova=null;}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{v35Upd(dt);}catch(err){console.error(err);}};}
function bxCopy(e,hpK,scK,nm,dx){const b=battle;if(!e.cfg||!e.cfg.ab)return {};const c={...e.cfg};const m=mkChampLike(c,Math.round(e.maxHp*hpK),e.x+dx,e.y+rand(-30,30),{dmg:e.dmg,adm:e.adm,noChest:true,name:nm,sc:(e.sc||c.sc||1)*scK,_pw:1,xp:6});
  b.enemies.push(m);puff(m.x,m.y,16,c.col||'#fff',200,3,.4);return m;}

// 伤害修正：专属增益
function v35Mul(e){if(!e||!e.afx)return 1;let m=1;const b=battle;
  if(e.invis>0)return 0;
  if(xHas(e,'x_ram')&&e.act==='exec'&&e.ab==='charge')return 0;
  if(xHas(e,'x_parry')&&e.parry){e.parry=0;e.paT=4;addNum(e.x,e.y-e.r-20,'见切',true);puff(e.x,e.y,12,'#ffd0a0',220,3,.3);
    const a0=Math.atan2(player.y-e.y,player.x-e.x);for(let i=-1;i<=1;i++){const g=a0+i*.25;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(g)*320,vy:Math.sin(g)*320,r:7,dmg:(e.adm||16)*.6,life:2.4,blade:true});}return 0;}
  if(xHas(e,'x_brood')){let n=0;for(const o of b.enemies)if(!o.dead&&!o.big&&Math.abs(o.x-e.x)<260&&Math.abs(o.y-e.y)<260&&++n>=12)break;if(n>=12)m*=.6;}
  if(xHas(e,'x_wall')&&e.act==='walk')m*=.45;
  if(xHas(e,'x_sac')&&e.sacN>0)m*=.6;
  if(xHas(e,'x_drone')&&e.droneN>0)m*=.4;
  if(xHas(e,'x_calc')&&e.calcSk&&CUR_SK===e.calcSk)m*=.3;
  return m;}
{const _d=dmgEnemy;dmgEnemy=function(e,base,...r){const m=v35Mul(e);if(m===0)return;return _d.call(this,e,base*m,...r);};}
{const _r=rawDmg;rawDmg=function(e,d,...r){const m=v35Mul(e);if(m===0)return;return _r.call(this,e,d*m,...r);};}

// ---------- 8. 画面：隐身、星环、卵囊连线、无人机护盾、日冕、超新星 ----------
{const _de=drawEnemyLo;drawEnemyLo=function(e){if(e&&e.invis>0){LC.save();LC.globalAlpha=.16;try{_de(e);}finally{LC.restore();}return;}return _de.apply(this,arguments);};}
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;const t=b.time;
  for(const e of b.enemies){if(e.dead||!e.afx)continue;
    if(e.afx.includes('xing'))for(let i=0;i<2;i++){const g=(e.xgA||0)+i*Math.PI,ox=e.x+Math.cos(g)*130,oy=e.y+Math.sin(g)*95;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#ffb020';ctx.beginPath();ctx.arc(ox,oy,30,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(ox,oy,14,0,7);ctx.fill();ctx.restore();}
    if(e.afx.includes('x_corona')){ctx.save();ctx.globalAlpha=.18+Math.sin(t*8)*.06;ctx.fillStyle='#ff6a10';ctx.beginPath();ctx.ellipse(e.x,e.y,170,170*.6,0,0,7);ctx.fill();ctx.globalAlpha=.6;ctx.strokeStyle='#ffb040';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.lineDashOffset=-t*30;ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.afx.includes('x_wall')&&e.act==='walk'){const a=Math.atan2(player.y-e.y,player.x-e.x);ctx.save();ctx.strokeStyle='rgba(220,220,240,.75)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(e.x,e.y,e.r*1.6,a-.8,a+.8);ctx.stroke();ctx.restore();}
    if(e.parry){ctx.save();ctx.globalAlpha=.6+Math.sin(t*14)*.3;ctx.strokeStyle='#ffe0b0';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y-e.r,10,0,7);ctx.stroke();ctx.restore();}
    if(e.pullT>0){ctx.save();ctx.strokeStyle='rgba(176,128,255,.6)';ctx.lineWidth=4;ctx.setLineDash([8,8]);ctx.lineDashOffset=t*60;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(player.x,player.y);ctx.stroke();ctx.setLineDash([]);ctx.restore();}}
  const e=b.boss;if(e&&!e.dead){
    if(e.sacN>0){ctx.save();ctx.strokeStyle=`rgba(200,255,60,${.35+Math.sin(t*6)*.15})`;ctx.lineWidth=3;for(const o of b.enemies)if(!o.dead&&o.sac===e){ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(e.x,e.y);ctx.stroke();}ctx.restore();}
    if(e.droneN>0){ctx.save();ctx.globalAlpha=.2+Math.sin(t*5)*.06;ctx.fillStyle='#60a0ff';ctx.beginPath();ctx.ellipse(e.x,e.y-e.r*.6,e.r*2.2,e.r*2.2*.8,0,0,7);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#a0d0ff';ctx.lineWidth=2;ctx.stroke();ctx.restore();}}
  const N=b.nova;if(N){const k=Math.min(1,N.t/N.dur);ctx.save();
    if(!N.done){ctx.globalAlpha=.10+k*.22;ctx.fillStyle='#ff7010';ctx.beginPath();ctx.ellipse(N.x,N.y,900*k,900*k*.6,0,0,7);ctx.fill();
      for(const s of N.safe){ctx.globalAlpha=.35+Math.sin(t*10)*.1;ctx.fillStyle='#2050c0';ctx.beginPath();ctx.ellipse(s.x,s.y,N.r,N.r*.75,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle='#a0d8ff';ctx.lineWidth=4;ctx.stroke();}
      ctx.globalAlpha=1;ctx.strokeStyle='#ffd040';ctx.lineWidth=5;ctx.beginPath();ctx.arc(player.x,player.y-70,26,-Math.PI/2,-Math.PI/2+k*6.283);ctx.stroke();}
    else{ctx.globalAlpha=Math.max(0,1-(N.t-N.dur)/.6);ctx.fillStyle='#fff0c0';ctx.fillRect(player.x-2000,player.y-2000,4000,4000);}
    ctx.restore();}};}
// 原版精英词缀只从老的 6 种里抽，强敌增益和专属增益另算
{const AFX0=['tie','regen','kuang','zhao','ji','fen'];const _g=giveAfx;giveAfx=function(e,n){const hid={};for(const k of Object.keys(AFX))if(!AFX0.includes(k)){hid[k]=AFX[k];delete AFX[k];}
  try{return _g.call(this,e,n);}finally{Object.assign(AFX,hid);}};}
