// ================= v24：十个新奇遇，每个十种选择，每次随机抽三种 =================
const HAS=k=>!!run.skills[k];
const anyHas=ks=>ks.some(HAS);
function styleOpt(id,pre,hp){if(R(id)){run.crystals+=60;return pre+'可这件你已经有了，换成了 60 晶石。';}if(hp)hurtRaw(hp);gainRelic(id);return `${pre}得到了 ${RELICS[id].n}：${RELICS[id].d}。`;}
const styleNeed=id=>()=>!R(id)&&styleFit(id);
const gamble=(p,win,lose)=>Math.random()<p?win():lose();
const EV_POOL={
 dice:[
  {t:'押 60 晶石',d:'一半几率拿回 180 晶石，一半输光',r:()=>payOr(60,()=>gamble(.5,()=>{run.crystals+=180;return '骰子停在你押的那面。庄家脸都绿了：+180 晶石。';},()=>'骰子在最后一刻变了面。你记住了庄家的脸。'))},
  {t:'押 15 生命',d:'一半几率赢一件遗物，一半白挨一刀',r:()=>{hurtRaw(15);return gamble(.5,()=>{const g=gainRelic();return g?`你赢了。庄家把压箱底的东西推过来：${RELICS[g].n}。`:'你赢了，可他压箱底只剩 60 晶石。';},()=>'你输了，挨了一刀（-15 生命）。下次连本带利拿回来。');}},
  {t:'掀了他的桌子',d:'获得 25 晶石',r:()=>{run.crystals+=25;return '桌子翻了，骰子底下全是磁铁。地上的晶石你顺手捡了 25 块。';}},
  {t:'用弹指把骰子定住',d:'需要会弹指神通：必赢 150 晶石',need:()=>HAS('tanzhi'),r:()=>{run.crystals+=150;return '一粒石子弹过去，骰子停在半空，再也转不动。庄家哭着数了 150 晶石。';}},
  {t:'押上你的扳手',d:'七成几率扳手 +1 重，三成几率晶石清零',r:()=>gamble(.7,()=>{if(run.skills.wrench>=SK.wrench.max){run.crystals+=80;return '你赢了。扳手已经练到头，庄家只好赔 80 晶石。';}const lv=gainSkill('wrench',true);return `你赢了，还顺手偷看了他的手法。扳手到了第 ${lv} 重。`;},()=>{run.crystals=0;return '你输了，可扳手谁也拿不走。他只好拿走了你全部晶石。';})},
  {t:'替一阶的小孩押注',d:'失去 20 晶石，生命上限 +8',r:()=>payOr(20,()=>{run.maxHpBase+=8;computeStats();return '小孩赢了，抱着你的腿哭。你觉得心里暖了一下：生命上限 +8。';})},
  {t:'换你来坐庄',d:'获得 90 晶石，失去 10 生命',r:()=>{run.crystals+=90;hurtRaw(10);return '你坐庄，四阶的赌客输红了眼，动了手。你赢了 90 晶石，挂了点彩。';}},
  {t:'看穿骰子的花样',d:'暴击率 +4%',r:()=>{run.stat.crit+=.04;return '六个面怎么变，你看了三轮就看透了。眼力 +4%。';}},
  {t:'押全部晶石',d:'四成几率翻倍，六成输光',r:()=>{const c=run.crystals;if(c<10)return '你口袋里那点晶石，庄家都懒得收。';return gamble(.4,()=>{run.crystals+=c;return `翻倍了！+${c} 晶石。围观的四阶都闭上了嘴。`;},()=>{run.crystals=0;return '全没了。你笑了笑：钱是身外之物。';});}},
  {t:'把庄家的骰子收走',d:'暴击率 +3%',r:()=>{run.stat.crit+=.03;return '骰子揣进兜里，庄家不敢要回来。暴击率 +3%。';}}],
 zhaoqin:[
  {t:'上台',d:'打一场精英擂台（带词缀），赢了挑遗物',r:()=>{startBattle('elite');return false;}},
  {t:'在台下起哄',d:'获得 30 晶石',r:()=>{run.crystals+=30;return '你喊得最响。赤鳞族的赌客往你手里塞了 30 晶石，求你别喊了。';}},
  {t:'替岩甲族小石报名',d:'失去 10 生命，获得 70 晶石',r:()=>{hurtRaw(10);run.crystals+=70;return '小石上台三秒就被扔了下来，是你接住的（-10 生命）。公主觉得好笑，赏了 70 晶石。';}},
  {t:'站在台下不出手，只看',d:'随机一门武功 +1 重',r:()=>upRandSkill('擂主出了十二招，你记下了十一招。')},
  {t:'用一根手指把擂主推下台',d:'需要会一阳指：伤害 +6%',need:()=>HAS('yiyang'),r:()=>{run.stat.dmg+=.06;return '一指点在擂主胸口，他自己退下了台。全场安静。伤害 +6%。';}},
  {t:'跟公主讨价还价',d:'获得一件遗物，失去 40 晶石',r:()=>payOr(40,()=>{const g=gainRelic();return g?`公主嫌你烦，挑了一件扔给你：${RELICS[g].n}。`:'公主的宝贝你都有了，她把 40 晶石退给了你。';})},
  {t:'把擂台拆了当柴烧',d:'获得 45 晶石，移速 +4%',r:()=>{run.crystals+=45;run.stat.speed+=.04;return '跑得比赤鳞族护卫快。木头卖了 45 晶石，腿脚也活泛了。';}},
  {t:'当众宣布：这台子太矮',d:'生命上限 +12',r:()=>{run.maxHpBase+=12;computeStats();run.hp+=12;return '弹幕刷了一整屏“狂”。你挺直了腰：生命上限 +12。';}},
  {t:'挑战公主本人',d:'失去 20 生命，获得遗物 + 50 晶石',r:()=>{hurtRaw(20);run.crystals+=50;const g=gainRelic();return `公主的鞭子很快，你挨了两下（-20 生命）。她认输时把家传的东西和 50 晶石一起给了你${g?'：'+RELICS[g].n:''}。`;}},
  {t:'把吸星大法用在擂主身上',d:'需要会吸星大法：生命上限 +15，回满生命',need:()=>HAS('xixing'),r:()=>{run.maxHpBase+=15;computeStats();run.hp=S.maxHp;return '擂主的力气一点点流进你身体里。他站不住了，你精神百倍。';}}],
 blackdoc:[
  {t:'让他扎针',d:'生命上限 -10，随机一门武功 +1 重',r:()=>{run.maxHpBase-=10;computeStats();run.hp=Math.min(run.hp,S.maxHp);return upRandSkill('针扎进去的时候，你想起来一招。');}},
  {t:'买一贴止血膏',d:'花 30 晶石，回复 40% 生命',r:()=>payOr(30,()=>{healPct(.4);return '药膏凉丝丝的。郎中嘀咕：“三阶的也懂行。”';})},
  {t:'买一瓶来路不明的药',d:'花 50 晶石：随机加力道、身法或根骨',r:()=>payOr(50,()=>{const k=pick(['dmg','speed','maxhp']);STATS[k].a();computeStats();return `一口闷了。${STATS[k].n}涨了：${STATS[k].d}。`;})},
  {t:'让他看看你的蛊',d:'需要会蛤蟆功或天山折梅手：获得 毒心散',need:styleNeed('duxin'),r:()=>styleOpt('duxin','郎中看完脸都白了，把压箱底的毒药塞给你求你快走。')},
  {t:'换血',d:'失去 25 生命，回复速度变快（每场开局回 10% 生命）',r:()=>{hurtRaw(25);run.flags.bloodSwap=1;return '新血是外星的，热得发烫。以后每场开打你都会先回一口气。';}},
  {t:'教他认中原穴位',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '他学得很认真，付了 60 晶石学费。';}},
  {t:'点他的穴，自己动手治',d:'回满生命，生命上限 -5',r:()=>{run.maxHpBase-=5;computeStats();run.hp=S.maxHp;return '你点了他的穴，自己动手。手法糙了点，伤是好了。';}},
  {t:'把他的针全买下',d:'花 60 晶石：暴击伤害提高',r:()=>payOr(60,()=>{run.flags.needleCrit=1;return '外星针扎在要害上，暴击更疼了。';})},
  {t:'让他取出体内的冰碴',d:'失去 15 生命，武功冷却 -6%',r:()=>{hurtRaw(15);run.stat.cd+=.06;return '冰洞里带出来的冰碴子，取出来时还冒着寒气。内息顺了。';}},
  {t:'什么都不做，听他讲病人',d:'回复 15 生命',r:()=>{run.hp=Math.min(S.maxHp,run.hp+15);return '他说四阶的人病得最重，只是不肯看大夫。你听完睡了一觉。';}}],
 trapped:[
  {t:'砸了拖曳光束',d:'失去 15 生命，获得一件遗物',r:()=>{hurtRaw(15);const g=gainRelic();return g?`光束发生器被你一扳手砸烂了。二阶的人把传家宝塞给你：${RELICS[g].n}。`:'光束发生器被你砸烂了。他们凑了 60 晶石给你。';}},
  {t:'把画面发上直播',d:'获得 40 晶石，伤害 +3%',r:()=>{run.crystals+=40;run.stat.dmg+=.03;return '直播间炸了，四阶舰队灰溜溜地关了光束。打赏 40 晶石。';}},
  {t:'用乾坤大挪移把光束挪回去',d:'需要会乾坤大挪移：获得 摄魂铃',need:styleNeed('shehun'),r:()=>styleOpt('shehun','光束拐了个弯，把四阶舰长自己的船吊了起来。二阶的人送你一只铃。')},
  {t:'冲上四阶的船',d:'失去 25 生命，获得 120 晶石',r:()=>{hurtRaw(25);run.crystals+=120;return '舰桥上没人拦得住你。舰长交出 120 晶石赎回了他的椅子。';}},
  {t:'教二阶的人怎么反抗',d:'生命上限 +10',r:()=>{run.maxHpBase+=10;computeStats();run.hp+=10;return '他们学会了砸发生器的位置。你觉得这比打赢一场还痛快。';}},
  {t:'当没看见',d:'获得 20 晶石（从残骸里捡）',r:()=>{run.crystals+=20;return '你转身走了。走出很远，还能听到拍舷窗的声音。';}},
  {t:'要四阶给个说法',d:'随机一门武功 +1 重',r:()=>upRandSkill('你在频道里骂了三分钟。四阶舰长回了一句“三阶也配”。你气得出手比平时快。')},
  {t:'把二阶的船拖去禾星商队',d:'下次商队东西便宜两成',r:()=>{run.flags.fan=true;return '二阶的人成了禾二丫的新客人。禾二丫给你记了一笔人情。';}},
  {t:'用降龙掌把光束震断',d:'需要会降龙十八掌：伤害 +6%',need:()=>HAS('xianglong'),r:()=>{run.stat.dmg+=.06;return '一掌出去，光束像琴弦一样断了。伤害 +6%。';}},
  {t:'收下他们的星图',d:'拾取范围 +30%',r:()=>{run.stat.magnet+=.30;return '星图上标着这片星域所有晶石矿。你捡东西更顺手了。';}}],
 scout:[
  {t:'让他看看天花板',d:'暴击率 +5%',r:()=>{run.stat.crit+=.05;return '你一指弹碎了他的护盾，又弹碎了他的数据板。“天花板？”';}},
  {t:'收下他的名片',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '名片背面是 60 晶石的兑换码。他说等你输了，可以来五阶当陪练。';}},
  {t:'当着他的面重打一遍上一场',d:'随机一门武功 +1 重',r:()=>upRandSkill('这次你只用了一半时间。星探的笔停了。')},
  {t:'把他的数据改成“七阶”',d:'伤害 +5%，以后的精英更凶',r:()=>{run.stat.dmg+=.05;run.flags.scoutBuff=1;return '星探的报告传回五阶，所有人都在问七阶的地球人是谁。';}},
  {t:'问他五阶的弱点',d:'对精英和首领伤害 +10%',r:()=>{run.flags.bigHunt=1;return '他说漏了嘴：五阶的甲壳，关节处最薄。';}},
  {t:'让他陪你练一场',d:'失去 15 生命，护甲 +1',r:()=>{hurtRaw(15);run.stat.armor+=1;return '他的拳头很重。挨了几下，你知道怎么卸力了。';}},
  {t:'用凌波微步在他身边转三圈',d:'需要会凌波微步：移速 +7%',need:()=>HAS('lingbo'),r:()=>{run.stat.speed+=.07;return '他的仪器跟不上你。报告上写着：无法测量。';}},
  {t:'没收他的扫描仪',d:'获得遗物 星图残片（已有得 60 晶石）',r:()=>{if(R('xingtu')){run.crystals+=60;return '扫描仪拆了卖了 60 晶石。';}gainRelic('xingtu');return '扫描仪里有一块会发光的碎片：星图残片。';}},
  {t:'问他见没见过冰洞',d:'回复 20 生命，好像想起点什么',r:()=>{run.hp=Math.min(S.maxHp,run.hp+20);return '他说五阶档案里有一个冰洞坐标，就在地球。你没再问。';}},
  {t:'一句话也不说，转身就走',d:'获得 30 晶石，生命上限 +5',r:()=>{run.crystals+=30;run.maxHpBase+=5;computeStats();return '他追了你半条街，硬塞给你 30 晶石：“签个名吧。”';}}],
 gupool:[
  {t:'把手伸进去',d:'需要会毒功：失去 12 生命，获得 毒心散',need:styleNeed('duxin'),r:()=>styleOpt('duxin','池子里的东西咬了你一口，又松开了，像认出了老主人。',12)},
  {t:'舀一瓢带走',d:'需要会毒功和火功：获得 阴阳蛊',need:styleNeed('yinyang'),r:()=>styleOpt('yinyang','一瓢里冷热两只蛊，正打得难解难分。')},
  {t:'放一把火烧了蛊池',d:'获得 50 晶石，招式范围 +5%',r:()=>{run.crystals+=50;run.stat.area+=.05;return '池子烧干了，底下结着 50 晶石。';}},
  {t:'喝一口',d:'七成几率生命上限 +15，三成几率失去 25 生命',r:()=>gamble(.7,()=>{run.maxHpBase+=15;computeStats();run.hp+=15;return '一股热流从喉咙冲到脚底：生命上限 +15。';},()=>{hurtRaw(25);return '你吐了半天（-25 生命）。白驼山的东西果然不能乱喝。';})},
  {t:'用九阳神功把蛊逼出来',d:'需要会九阳神功：获得 圣火旗',need:styleNeed('liehuo'),r:()=>styleOpt('liehuo','蛊虫被烫得满池乱窜，池底露出一面烧了七百年的旗。')},
  {t:'把蛊卵卖给黑市',d:'获得 80 晶石',r:()=>{run.crystals+=80;return '黑市的人出价很爽快：80 晶石。';}},
  {t:'养一只在袖子里',d:'中毒和灼烧伤害 +20%',r:()=>{run.flags.guSleeve=1;return '它很乖，只咬别人。';}},
  {t:'用池水淬一遍扳手',d:'扳手 +1 重（满了得 60 晶石）',r:()=>{if(run.skills.wrench>=SK.wrench.max){run.crystals+=60;return '扳手已经练到头，淬下来一层毒渣卖了 60 晶石。';}const lv=gainSkill('wrench',true);return `扳手泛起绿光。扳手到了第 ${lv} 重。`;}},
  {t:'走开',d:'回复 10 生命',r:()=>{run.hp=Math.min(S.maxHp,run.hp+10);return '有些东西，不碰最好。';}},
  {t:'把直播镜头对准蛊池',d:'获得 40 晶石，伤害 +3%',r:()=>{run.crystals+=40;run.stat.dmg+=.03;return '观众吓坏了，打赏刷屏，让你快离开。';}}],
 icecave:[
  {t:'在冰里坐一会儿',d:'需要会寒气武功：获得 寒玉床碎片',need:styleNeed('hanyu'),r:()=>styleOpt('hanyu','冰很冷，你却觉得很熟悉。冰床的一角被你掰了下来。')},
  {t:'一拳把冰洞砸塌',d:'招式范围 +8%',r:()=>{run.stat.area+=.08;return '冰洞塌了。等我想起来，自己会回来拿。';}},
  {t:'顺着回声往里走',d:'失去 15 生命，想起一门新武功',r:()=>{hurtRaw(15);return newSkillMsg('越往里越冷。走到尽头，墙上刻着一套招式，是你自己的字迹。');}},
  {t:'在冰墙上刻下名字',d:'生命上限 +10',r:()=>{run.maxHpBase+=10;computeStats();run.hp+=10;return '历飞雨。刻完你才发现，墙上原本就有这三个字。';}},
  {t:'凿冰卖钱',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '这种冰在外星能卖好价钱：70 晶石。';}},
  {t:'用玉女素心剑削一面冰镜',d:'需要会玉女素心剑：暴击率 +5%',need:()=>HAS('yunv'),r:()=>{run.stat.crit+=.05;return '冰镜里的你，二十岁。剑意更准了。';}},
  {t:'冻一会儿，冷静冷静',d:'武功冷却 -6%',r:()=>{run.stat.cd+=.06;return '心静了，出手也快了。';}},
  {t:'把玉蝉放在冰上',d:'回满生命',r:()=>{run.hp=S.maxHp;return '玉蝉轻轻响了一声。你身上的伤，好像倒回了几天前。';}},
  {t:'带一块冰回船上',d:'每场战斗开局多 3 秒无敌',r:()=>{run.flags.iceGuard=1;return '那块冰一直不化，放在胸口很安心。';}},
  {t:'喊一声，听回声',d:'获得 30 晶石，移速 +3%',r:()=>{run.crystals+=30;run.stat.speed+=.03;return '回声喊的不是“历飞雨”，是另一个名字。你没听清，只捡到冰里的 30 晶石。';}}],
 puppets:[
  {t:'上台改戏',d:'需要会操控类武功：获得 摄魂铃',need:styleNeed('shehun'),r:()=>styleOpt('shehun','你接过提线，让五阶傀儡给地球傀儡磕了三个头。傀儡师把吃饭的家伙塞给你。')},
  {t:'学他的炼尸手法',d:'需要会白骨爪、吸星或乾坤：获得 炼尸丹',need:styleNeed('lianshi'),r:()=>styleOpt('lianshi','傀儡师的配方很粗糙，你改了两味药。')},
  {t:'拆了他的台子',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '傀儡师抱着钱箱跑了，落下 60 晶石。';}},
  {t:'让他照你的样子做一个傀儡',d:'每场战斗开局有一只傀儡替你打 8 秒',r:()=>{run.flags.puppetBuddy=1;return '傀儡做得不太像，太老了。你让他改年轻点。';}},
  {t:'坐在台下看完',d:'随机一门武功 +1 重',r:()=>upRandSkill('戏里五阶的那一招，破绽有三处。你记下了。')},
  {t:'剪断所有提线',d:'伤害 +5%',r:()=>{run.stat.dmg+=.05;return '傀儡软了一地。观众愣了半天，开始鼓掌。';}},
  {t:'买下整个戏班',d:'花 90 晶石：获得一件遗物',r:()=>payOr(90,()=>{const g=gainRelic();return g?`戏班的箱子里有件好东西：${RELICS[g].n}。`:'箱子里只剩一叠旧票，退了 90 晶石。';})},
  {t:'用太极把傀儡师自己转晕',d:'需要会太极拳：移速 +6%，生命上限 +6',need:()=>HAS('taiji'),r:()=>{run.stat.speed+=.06;run.maxHpBase+=6;computeStats();return '他转了十几圈，坐在地上发誓再也不演地球人了。';}},
  {t:'问傀儡师谁出的剧本',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '剧本是四阶舰队订的。你让傀儡师把稿费交出来：70 晶石。';}},
  {t:'当场演一出“三阶打五阶”',d:'失去 10 生命，伤害 +4%，生命上限 +6',r:()=>{hurtRaw(10);run.stat.dmg+=.04;run.maxHpBase+=6;computeStats();return '你演得太真，把傀儡打坏了，自己也挂了彩。全场叫好。';}}],
 replay:[
  {t:'指出他看漏的一招',d:'随机一门武功 +1 重',r:()=>upRandSkill('“第三帧。你看漏了。”主持席沉默了两秒。你自己也看了一遍，')},
  {t:'要出场费',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '回放用了你的脸，就得付钱。大会财务转来 70 晶石。';}},
  {t:'要求放慢十倍',d:'暴击率 +4%',r:()=>{run.stat.crit+=.04;return '放到最慢，全星域都看清了：那不是运气。';}},
  {t:'让他回放你被打中的那一下',d:'护甲 +1',r:()=>{run.stat.armor+=1;return '原来是左肋。以后不会了。';}},
  {t:'抢过话筒自己解说',d:'伤害 +5%',r:()=>{run.stat.dmg+=.05;return '“这一招叫偷天换日，你们学不会。”弹幕刷了十万条“狂”。';}},
  {t:'让他回放精英战',d:'对精英和首领伤害 +10%',r:()=>{run.flags.bigHunt=1;return '一帧一帧看下来，统领的破绽全在关节。';}},
  {t:'把镜头转向四阶观众席',d:'获得 50 晶石',r:()=>{run.crystals+=50;return '四阶的人在打哈欠。全星域都看见了。四阶的赞助商赔了 50 晶石了事。';}},
  {t:'不看了，去睡觉',d:'回复 30% 生命',r:()=>{healPct(.3);return '回放是给看客的。你睡得很香。';}},
  {t:'回放独孤九剑那一段',d:'需要会独孤九剑：获得 血饮刀',need:styleNeed('xueyin'),r:()=>styleOpt('xueyin','慢镜头里，剑尖每一下都带着血雾。主持送来一把刀，说这才配你。')},
  {t:'要他道歉',d:'七成几率得一件遗物，三成被罚 30 晶石',r:()=>gamble(.7,()=>{const g=gainRelic();return g?`曜衡没道歉，送来一件东西：${RELICS[g].n}。`:'曜衡没道歉，送来 60 晶石。';},()=>{run.crystals=Math.max(0,run.crystals-30);return '大会说你扰乱秩序，罚 30 晶石。你记下了。';})}],
 smith:[
  {t:'让他打磨扳手',d:'扳手 +1 重（满了得 60 晶石）',r:()=>{if(run.skills.wrench>=SK.wrench.max){run.crystals+=60;return '没什么可磨的了，老铁匠倒找你 60 晶石。';}const lv=gainSkill('wrench',true);return `磨了一夜，扳手亮得能照人。扳手到了第 ${lv} 重。`;}},
  {t:'花 80 晶石打一支锥子',d:'需要会破甲武功：获得 穿心锥',need:styleNeed('chuanxin'),r:()=>payOr(80,()=>styleOpt('chuanxin','锥子尖得能扎穿四阶战舰的装甲。'))},
  {t:'打一副暗器匣',d:'需要会眩晕或冰冻武功：花 70 晶石，获得 连环暗器匣',need:styleNeed('lianhuan'),r:()=>payOr(70,()=>styleOpt('lianhuan','机括一响，七根针连着出去。'))},
  {t:'做一具针灸铜人',d:'需要会眩晕武功：花 60 晶石，获得 针灸铜人',need:styleNeed('tongren'),r:()=>payOr(60,()=>styleOpt('tongren','铜人身上三百六十个穴位，你一个个点亮。'))},
  {t:'帮他抡锤',d:'失去 10 生命，力道 +8%',r:()=>{hurtRaw(10);run.stat.dmg+=.08;return '抡了一夜锤，虎口震裂了，力气长了。';}},
  {t:'打一副护腕',d:'花 50 晶石：护甲 +1',r:()=>payOr(50,()=>{run.stat.armor+=1;return '岩甲族的石料，硬得很。';})},
  {t:'问扳手的来历',d:'生命上限 +10',r:()=>{run.maxHpBase+=10;computeStats();run.hp+=10;return '老铁匠说，这种钢只有一个地方炼得出来：三千年前的地球。';}},
  {t:'把多余的晶石熔成刀坯',d:'花 40 晶石：招式范围 +8%',r:()=>payOr(40,()=>{run.stat.area+=.08;return '刀坯打成了一把阔背刀，你转手送了人，招式却记住了它的重量。';})},
  {t:'请他喝一杯石头茶',d:'回复 30% 生命',r:()=>{healPct(.3);return '茶是石头泡的，硌牙，但很暖。';}},
  {t:'让他给你锻一块护心镜',d:'失去 20 晶石，生命上限 +15',r:()=>payOr(20,()=>{run.maxHpBase+=15;computeStats();run.hp+=15;return '护心镜贴在胸口，凉凉的。';})}],
};
for(const ev of EVENTS)if(EV_POOL[ev.id])ev.pool=EV_POOL[ev.id];
// 每次进奇遇：从这个奇遇的十种选择里，抽三种当前能选的
{const _se=showEvent;showEvent=function(){for(const ev of EVENTS)if(ev.pool){const ok=ev.pool.filter(o=>!o.need||o.need());ev.o=shuffle(ok.slice()).slice(0,3);}return _se.apply(this,arguments);};}
// 新选择用到的效果
{const _cs=computeStats;computeStats=function(){_cs();if(!run)return;if(run.flags.needleCrit)S.critMul+=.3;if(run.flags.bigHunt)S.bossMul*=1.1;};}
{const _sb=startBattle;startBattle=function(kind){const r=_sb(kind);const b=battle;if(!b||!run)return r;
  if(run.flags.bloodSwap)healPct(.1);if(run.flags.iceGuard)player.inv=Math.max(player.inv,3);
  if(run.flags.puppetBuddy&&kind!=='boss')setTimeout(()=>{if(battle!==b)return;const p=player,e=spawnEnemy('shell',p.x+40,p.y);charm(e,8,1.5);e.puppet=1;note('戏班的傀儡跳出来替你打','#7fe8c4');},1500);
  return r;};}
{const _se2=spawnElite;spawnElite=function(){_se2();const e=battle.elite;if(e&&run.flags.scoutBuff){e.hp*=1.2;e.maxHp*=1.2;}};}
{const f=poison;poison=function(e,p,t,sp){return f(e,p*(run&&run.flags.guSleeve?1.2:1),t,sp);};}
{const f=burn;burn=function(e,p,mx){return f(e,p*(run&&run.flags.guSleeve?1.2:1),mx);};}
