
// ================= v42：第三幕 · 天赋、六阶遗物、正赛奇遇、旧梦、弹幕、打脸、商队、结局 =================
// ---------- SS 天赋：三位首领各一个（偷不走） ----------
for(const r of [
  ['ss_wd','SS','维度锁','绫空：把擂台边界折到四成大小，碰到就被弹回并受伤','','','p','—'],
  ['ss_wx','SS','武学解析','第七号：仿你的招、抽你的武功，改造场每 5 秒随机改写你一次','','','p','—'],
  ['ss_xl','SS','星链束缚','墨衡：星链把你往他身边拽，往反方向跑 3 秒才能挣断','','','p','—']]){TAL_RAW.push(r);TAL[r[0]]={id:r[0],t:r[1],n:r[2],d:r[3],leg:r[4],br:r[5],k:r[6],pd:r[7],ns:1};}
{const _ts=tSpec;tSpec=function(e){if(!A3())return _ts(e);const b=battle,role=tRole(e),x=typeof xm==='function'?xm():0;
  if(role==='boss')return ['SS','S','S','S','S','S','A','A','A','B'];
  const ch=role==='elite'&&e!==b.elite;let n=ch?6:role==='rival'?ri(7,9):ri(6,8);if(role!=='rival'&&x===0&&!ch)n=Math.max(6,n-1);n=Math.min(10,n+Math.floor(x/3));
  const roll=w=>{let r=Math.random();for(const [t,p] of w){if((r-=p)<0)return t;}return w[w.length-1][0];};
  const s=['S'];while(s.length<n)s.push(roll(b.floor>=31?[['A',.45],['B',.35],['S',.20]]:[['A',.45],['B',.43],['S',.12]]));
  return s.sort((p,q)=>'SABC'.indexOf(p)-'SABC'.indexOf(q));};}

// ---------- 六阶遗物 ----------
Object.assign(RELICS,{
  z3_zhezhi:{n:'折纸护符',ic:'折',d:'每 20 秒自动躲开一次伤害',lore:'虚灵族小孩折的护身符，折痕里藏着一层维度。'},
  z3_luopan:{n:'黑洞罗盘',ic:'盘',d:'每 5 秒在最近的敌人脚下放一个小黑洞，把周围小怪吸过去并造成伤害',lore:'渊衡族观测员的罗盘，指针永远指着最重的地方。'},
  z3_cell:{n:'育形族再生细胞',ic:'胞',d:'每场战斗开始回复 15% 生命',lore:'一小瓶会自己分裂的细胞。别问它是从谁身上取的。'},
  z3_canpian:{n:'维度残片',ic:'残',d:'冲刺时留下一道残影，0.6 秒后炸开，伤害周围敌人',lore:'一块折不平的空间碎片，揣在怀里会有回声。'},
  z3_fachui:{n:'渊衡法槌碎片',ic:'槌',d:'暴击时在敌人身上压出一口小重力井，吸住小怪并造成伤害',lore:'首席法官的法槌崩下来的一角，还记得落下的分量。'},
  z3_zhenguan:{n:'第七号的针管',ic:'管',d:'击败精英、异种或宿敌后，30 秒内伤害 +30%',lore:'抽过你血的那支针管。现在轮到你用它了。'},
  z3_yijiao:{n:'绫空的衣角',ic:'衣',d:'移速 +15%；受到攻击时有 20% 只打中你的影子',lore:'一角虚灵的衣袖，摸上去像摸着一层薄薄的夜色。'},
  z3_lanjin:{n:'蓝金战术模块',ic:'模',d:'所有敌人攻击的预警时间延长 30%',lore:'五阶机械族天才蓝金扔过来的模块。附言：别输给别人。'},
  beiming:{n:'北冥真气',ic:'冥',d:'生命上限 +20；每击杀 12 个敌人回复 2% 生命',lore:'无量山的石洞里，玉像脚下刻着四个字：百川归海。'}});
const RELICS3=['z3_zhezhi','z3_luopan','z3_cell','z3_canpian','z3_fachui','z3_zhenguan','z3_yijiao','z3_lanjin'];
function relic3Pick(n){return shuffle(RELICS3.filter(r=>!R(r))).slice(0,n);}
{const _ru=relicUnlocked;relicUnlocked=function(r){if(RELICS3.includes(r)||r==='beiming')return false;return _ru(r);};}
{const _gr=gainRelic;gainRelic=function(id){if(!id&&run){const pool=Object.keys(RELICS).filter(r=>!R(r)&&r!=='beiming'&&(A3()||!RELICS3.includes(r)));if(pool.length)id=pick(pool);}return _gr(id);};}
function relic3Choose(tag,txt,after){const pool=relic3Pick(3);if(!pool.length){run.crystals+=120;return after();}
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">${esc(tag)}</div><h2>六阶遗物 · 三选一</h2><p class="sub">${esc(txt)}</p>
    <div class="cards">${pool.map((r,i)=>cardHtml({i,rar:4,seal:relicSeal(r),name:RELICS[r].n,tag:'六阶遗物 · '+RELICS[r].lore,desc:RELICS[r].d})).join('')}</div></div>`,'dim');
  bindCards(el,i=>{gainRelic(pool[i]);clearUI();after();});}

// ---------- 正赛奇遇（第三幕 80% 遇到） ----------
const rnd3=()=>{const g=relic3Pick(1)[0];if(!g){run.crystals+=80;return '六阶的东西你都有了，换成了 80 晶石。';}gainRelic(g);return `得到了 ${RELICS[g].n}。${RELICS[g].lore}`;};
const EV3=[
 {id:'e3_lanjin',t:'蓝金的挑衅',ic:'蓝',text:'休息区的屏幕上弹出一条私信。发信人：五阶机械族，正赛种子，蓝金。“末席？行。别在遇到我之前就输了。”',
  pool:[{t:'回一句“排队”',d:'正赛积分 +6，获得 30 晶石',r:()=>{addScore(6);run.crystals+=30;return '对面沉默了三秒，回了一个“？”。看台上已经有人截图了。积分 +6。';}},
    {t:'约他私下过两招',d:'失去 20% 生命，随机一门武功 +1 重',r:()=>{hurtRaw(Math.round(S.maxHp*.2));return '机房后面打了一刻钟，两个人都没占到便宜。'+pickUp();}},
    {t:'收下他顺手扔来的东西',get d(){return relicOr('z3_lanjin','获得 100 晶石');},r:()=>{if(R('z3_lanjin')){run.crystals+=100;return '又是一个模块。你转手卖了 100 晶石。';}return giveRelic('z3_lanjin','“拿着，省得你死得太快。”');}},
    {t:'当众把私信念出来',d:'正赛积分 +10，失去 10 生命',r:()=>{addScore(10);hurtRaw(10);return '全场哄笑，笑的是蓝金。他的粉丝往你身上扔了个罐头。积分 +10。';}},
    {t:'不理他，去睡一觉',d:'回复 30% 生命',r:()=>{healPct(.3);return '你睡得很香。蓝金又发了七条私信。';}}]},
 {id:'e3_black',t:'六阶黑市',ic:'市',text:'天穹环背面有一条不在地图上的走廊，六阶的商贩在这里卖不能上台面的东西。一个虚灵族商人冲你招手：“三阶？稀客。”',
  pool:[{t:'买一只“维度口袋”',d:'花 120 晶石，获得一件六阶遗物',need:()=>run.crystals>=120,r:()=>{run.crystals-=120;return rnd3();}},
    {t:'卖掉一件旧遗物',d:'随机失去一件遗物，获得 200 晶石',need:()=>run.relics.length>0,r:()=>{const k=pick(run.relics);run.relics=run.relics.filter(x=>x!==k);computeStats();run.crystals+=200;return `${RELICS[k].n}换了 200 晶石。商人捧着它看了很久：“三阶的东西……做工不错。”`;}},
    {t:'买对手的情报',d:'花 60 晶石，正赛积分 +12',need:()=>run.crystals>=60,r:()=>{run.crystals-=60;addScore(12);return '情报上写着下一场对手的三个破绽。积分 +12。';}},
    {t:'顺手牵羊',d:'一半可能白拿一件六阶遗物，一半可能被抓：失去 25% 生命、积分 -5',r:()=>{if(Math.random()<.5)return '你的手比他的眼睛快。'+rnd3();hurtRaw(Math.round(S.maxHp*.25));run.score2=Math.max(0,(run.score2||0)-5);return '你被六阶的保安按在地上打了一顿。积分 -5。';}},
    {t:'转身就走',d:'无事发生',r:()=>'有些东西，偷了也不值。'}]},
 {id:'e3_fold',t:'折叠的储物间',ic:'折',text:'一扇门后面是个储物间。你走进去三步，发现门在你前面；再走三步，门在你头顶。这个房间被人折了起来。',
  pool:[{t:'往左边走',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '左边堆着一箱没人要的晶石。+60。';}},
    {t:'往右边走',d:'随机一门武功 +1 重',r:()=>'右边的墙上全是别人的剑痕。你看了一会儿，'+pickUp()},
    {t:'往“里面”走',d:'一半可能找到六阶遗物，一半可能失去 20% 生命',r:()=>{if(Math.random()<.5)return '最里面那一层，躺着一件东西。'+rnd3();hurtRaw(Math.round(S.maxHp*.2));return '你被折进了墙里，费了好大劲才爬出来。';}},
    {t:'原地坐下打坐',d:'回复 35% 生命',r:()=>{healPct(.35);return '房间折来折去，你坐着不动，反倒最安稳。';}}]},
 {id:'e3_bet',t:'黑洞赌桌',ic:'赌',text:'渊衡族开的赌桌，桌子正中吊着一颗拇指大的黑洞，押上去的东西会被吸进去。庄家说：“赢了，吐出三倍。”',
  pool:[{t:'押 50 晶石',d:'一半可能赢 150，一半可能输掉',need:()=>run.crystals>=50,r:()=>{run.crystals-=50;if(Math.random()<.5){run.crystals+=150;return '黑洞吐出来三倍。+150。';}return '黑洞打了个嗝。50 晶石没了。';}},
    {t:'把晶石全押上',d:'四成可能翻三倍，六成全输',need:()=>run.crystals>0,r:()=>{const n=run.crystals;run.crystals=0;if(Math.random()<.4){run.crystals=n*3;return `全场惊呼。${n*3} 晶石。`;}return '全没了。禾二丫在后面捂住了眼睛。';}},
    {t:'押自己的血',d:'失去 20% 生命，六成可能两门武功各 +1 重',r:()=>{hurtRaw(Math.round(S.maxHp*.2));if(Math.random()<.6)return '黑洞尝了一口你的血，吐出来两段记忆。'+pickUp()+pickUp();return '黑洞把血吞了，什么也没吐。';}},
    {t:'一掌掀了赌桌',d:'正赛积分 +8，获得 40 晶石，失去 10% 生命',r:()=>{addScore(8);run.crystals+=40;hurtRaw(Math.round(S.maxHp*.1));return '黑洞滚到了地上，庄家追着它跑了半条走廊。积分 +8。';}}]},
 {id:'e3_probe',t:'万相的探针',ic:'针',text:'那架探针又来了。比上次大了一圈，表面多了一层会呼吸的血肉。“原件。让我扫一下，就一下。”',
  pool:[{t:'让它扫',d:'生命上限 +30，伤害 -4%',r:()=>{run.maxHpBase+=30;run.stat.dmg-=.04;computeStats();run.hp+=30;return '探针扫过你全身，留下一层暖洋洋的东西。你觉得自己被“改良”了一点。';}},
    {t:'一扳手砸了它',d:'获得 80 晶石',r:()=>{run.crystals+=80;return '血肉探针在地上扭了两下，不动了。禾二丫捏着鼻子把零件捡走了。';}},
    {t:'反过来扫它',d:'正赛积分 +10',r:()=>{addScore(10);return '你把探针翻过来，对着镜头念出它的编号。看台上有人倒吸了一口凉气。积分 +10。';}},
    {t:'给它看一招',d:'随机一门武功 +1 重，失去 10 生命',r:()=>{hurtRaw(10);return '探针看完，发出一阵很长的嗡鸣，像是在笑。'+pickUp();}}]},
 {id:'e3_fan',t:'岩甲族老粉',ic:'岩',text:'天穹环最底层的杂役通道里，一个一阶岩甲族举着自己用石头刻的灯牌。“恩人！我坐了七天的货船来看你！”',
  pool:[{t:'给他签个名',d:'回复 40% 生命',r:()=>{healPct(.4);return '他哭得像块被雨淋透的石头。你也不知道为什么，浑身轻松了不少。';}},
    {t:'收下应援礼包',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '礼包里是岩甲族全族凑的晶石，用石头一样的纸包着。+70。';}},
    {t:'教他一招',d:'正赛积分 +8，生命上限 +15',r:()=>{addScore(8);run.maxHpBase+=15;computeStats();run.hp+=15;return '他学得很慢，可一招也没忘。直播间刷了一整屏的“师父”。积分 +8。';}},
    {t:'让他坐到前排去',d:'正赛积分 +5，回复 20% 生命',r:()=>{addScore(5);healPct(.2);return '六阶的人皱着眉给一个一阶让了座。积分 +5。';}}]},
 {id:'e3_invite',t:'天骄邀约',ic:'骄',text:'一封烫金的请柬送到了地球的休息区：六阶的几位天骄候补，请“末席的那位”过去喝一杯。',
  pool:[{t:'去',d:'正赛积分 +15，失去 15% 生命',r:()=>{addScore(15);hurtRaw(Math.round(S.maxHp*.15));return '酒是毒酒，你喝完了，还把杯子倒扣在桌上。全场安静。积分 +15。';}},
    {t:'不去，让他们过来',d:'正赛积分 +8，获得 40 晶石',r:()=>{addScore(8);run.crystals+=40;return '没人过来。但第二天，有人往地球的摊位上送了一箱晶石。';}},
    {t:'带上禾二丫一起去',d:'获得 100 晶石',r:()=>{run.crystals+=100;return '你喝酒，禾二丫推销。走的时候，六阶天骄们每人买了一把扳手。';}},
    {t:'回一句“末席也挺好”',d:'回复 25% 生命',r:()=>{healPct(.25);return '你在末席上睡了一个好觉。';}}]},
 {id:'e3_white',t:'白袍信徒',ic:'袍',text:'走廊尽头站着几个穿白袍的人，各个文明的都有。他们手拉着手，低声念着同一句话：“光照之处，皆为秩序。”',
  pool:[{t:'听他们念完',d:'随机一门武功 +1 重，失去 10% 生命',r:()=>{hurtRaw(Math.round(S.maxHp*.1));return '念的东西你一句也没信。可念到最后，你想起了一点别的。'+pickUp();}},
    {t:'抢过他们的经书',d:'获得 60 晶石，正赛积分 -3',r:()=>{run.crystals+=60;run.score2=Math.max(0,(run.score2||0)-3);return '经书的封皮是真金的。里面一个字都没有，只有一个光的印记。';}},
    {t:'问一句：“光，是谁？”',d:'正赛积分 +5',r:()=>{addScore(5);return '为首的人笑了：“光，就是光。”你注意到，他白袍的领口，绣着和笼子封条上一样的印记。积分 +5。';}},
    {t:'绕开走',d:'无事发生',r:()=>'你绕开了他们。身后的念诵声，一直跟到了走廊尽头。'}]}];
function showEvent3(){const seen=run.evs||(run.evs=[]);const pool=EV3.filter(e=>!seen.includes(e.id));const ev=pick(pool);seen.push(ev.id);
  const ok=ev.pool.filter(o=>!o.need||o.need());const opts=shuffle(ok.slice()).slice(0,3);
  const el=setUI(`<div class="panel book"><canvas class="illus" width="330" height="110"></canvas><div class="sub" style="letter-spacing:.3em">正 赛 奇 遇</div><h2>${esc(ev.t)}</h2><p>${esc(ev.text)}</p>
    <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:i?1:2,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o.d})).join('')}</div></div>`,'dim');try{paintIllus(el.querySelector('.illus'),ev.id);}catch(_){}
  bindCards(el,i=>resultPanel(ev.t,opts[i].r()));}
{const _se=showEvent;showEvent=function(){if(A3()){const seen=run.evs||(run.evs=[]);if(EV3.some(e=>!seen.includes(e.id))&&Math.random()<.8)return showEvent3();}return _se.apply(this,arguments);};}

// ---------- 江湖旧梦（第三幕） ----------
MEMS.push({id:'tm3',era:'不详 · 四百年前',who:'历飞雨',ti:'天魔',L:['那一年，各派各族给他列了十七条罪名，刻在一块碑上。','偷学、夺宝、闯山门、废武功……十六条，条条属实。','第十七条写着：私放天外来客，祸乱人间。','他看完碑，笑了一声：“前十六条我认。最后一条，我不后悔。”']});
const DREAMS3=[
 {id:'g3_gmd',ln:0,who:'张无忌',place:'光明顶',ic:'张',text:'光明顶的风很大。少年教主站在圣火台前，掌心的力道一转，把你打出的一拳原样送了回来。“你偷我的招，我挪你的力。今天谁先停手？”',
  o:()=>[{t:'接着偷，偷他的乾坤大挪移',...skillReward('qiankun')},{t:'顺手摘下圣火台上的令牌',...relicReward('shenghuo')}]},
 {id:'g3_xy',ln:1,who:'郭靖',place:'襄阳城头',ic:'郭',text:'城下是望不到头的火把。郭靖把一张弓递给你，又把身后一个孩子往你身边推了推：“兄台，这孩子交给你。守城的，都是兄弟。”',
  o:()=>[{t:'守到天亮，记下黄蓉教的爪法',...skillReward('jiuyin')},{t:'把孩子护在身后，一步不退',d:'生命上限 +40，并回满生命',r:()=>{run.maxHpBase+=40;computeStats();run.hp=S.maxHp;return '天亮的时候，孩子在你背后睡着了。你身上多了几道疤，心里多了一点什么。';}}]},
 {id:'g3_wl',ln:2,who:'段誉',place:'无量山石洞',ic:'段',text:'你追着那书生追进了一个石洞。洞里有一尊玉像，玉像脚下刻着字：“百川归海。”书生回头冲你作揖：“兄台，这功夫我不会用，你要不要？”',
  o:()=>[{t:'跟着他的步子学凌波微步',...skillReward('lingbo')},{t:'照着石壁学北冥神功',...relicReward('beiming')}]},
 {id:'g3_tm',ln:-1,who:'历飞雨',place:'天魔之名',ic:'魔',text:'梦里有一块碑，碑上刻着十七条罪名，落款处写着两个字：天魔。你认得那笔迹，是你自己的。',
  o:()=>[{t:'把十七条一条一条看完',d:'想起一门武功，并记入「前世」',r:()=>{const n=memAdd('tm3');return newSkillMsg('碑上的字一个一个亮了起来。')+(n?' 前世里多了一段：天魔。':'');}},
    {t:'不看了，醒来打架',d:'获得 60 晶石，回复 20% 生命',r:()=>{run.crystals+=60;healPct(.2);return '你一拳砸碎了那块碑。醒来的时候，拳头还是热的。';}}]}];
{const _sd=showDream;showDream=function(){if(A3()){const seen=run.dreams||(run.dreams=[]),ln=run.line?run.line[3]:0;const pool=DREAMS3.filter(d=>(d.ln===-1||d.ln===ln)&&!seen.includes(d.id));
    if(pool.length&&Math.random()<.75){const dr=pick(pool);seen.push(dr.id);const opts=dr.o(),fc=faceFor(dr.who);
      const el=setUI(`<div class="panel book">${fc?`<div class="portrait" style="background-image:url(${fc})"></div>`:''}<div class="sub" style="letter-spacing:.3em">江 湖 旧 梦 · ${esc(dr.place)}</div><h2>${esc(dr.who)}</h2>
        <p>${esc(dr.text)}</p><p class="sub">【系统】记忆碎片松动。选一个，偷天换日会替你记住。</p>
        <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:2,seal:null,name:o.t,desc:o.d})).join('')}</div></div>`,'dim');
      bindCards(el,i=>{const m=opts[i].r();resultPanel(dr.who,m);});return;}}return _sd.apply(this,arguments);};}

// ---------- 打脸片段、弹幕 ----------
const SLAPS3=[
  ['虚灵族选手','三阶？我折一下手指，你就在另一层了。','……我的手指，被他掰回来了。'],
  ['渊衡族法警','三阶被告，原地站好，等候宣判。','……宣判：三阶胜。我自己去领罚。'],
  ['育形族研究员','样本请保持安静，不要乱动。','样本……把研究员按进了培养槽。'],
  ['六阶贵宾','末席的比赛，也配占主屏？','……把主屏给他。全部给他。'],
  ['虚灵族解说','这一场，三阶撑不过一次折叠。','……他把折叠，拍成了一张平纸。'],
  ['渊衡族陪审员','根据引力法，三阶不得站在六阶面前。','……引力好像出了问题。他站得比谁都稳。'],
  ['星焰族看客','海选冠军？海选那种地方，谁都能赢。','……正赛他也赢了。我收回。'],
  ['机械族记录员','建模完成。三阶个体的上限，已经锁定。','上限……数值溢出。重新建模。'],
  ['育形族护士','打完这场，记得来抽血。','……他说，下回让我们排队。'],
  ['六阶裁判','三阶选手，你的招式不在规则里。','……规则已更新：他的招式，算规则。']];
{const _sl=slapStart;slapStart=function(){if(!A3())return _sl();const b=battle;if(!b||b.kind==='boss')return;const used=run.slap3||(run.slap3=[]);
  const pool=SLAPS3.map((x,i)=>[x,i]).filter(([,i])=>!used.includes(i));if(!pool.length||Math.random()>(b.kind==='elite'?1:.6))return;
  const [x,i]=pick(pool);used.push(i);b.slap=[2,...x];const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[0],x[1]);};setTimeout(go,2600);};}
const DM3={start:[['【虚灵】三阶也进正赛了？','【渊衡】末席，记录在案','【育形】样本编号已生成','【赌坊】地球 1 赔 300','【岩甲】恩人又上台了！！','【禾星】正赛摊位挂上啦','【星焰】……他就是打赢海选的那个？'],
  ['【虚灵】中席？他怎么挤进来的','【赌坊】地球 1 赔 40','【渊衡】六阶看台为三阶让座，史无前例','【育形】样本估值上调','【岩甲】中席！！中席！！','【机械】开始重新建模'],
  ['【虚灵】天骄候补……三阶？','【赌坊】地球 1 赔 3','【渊衡】请记录员念全名','【育形】……这不是样本','【岩甲】恩人的名字被念出来了！！','【星焰】我押他']],
  win:['【赌坊】押六阶的又赔了','【虚灵】把这一层维度折起来存档','【渊衡】判定：三阶胜','【育形】数据库拒绝写入','【岩甲】下一场还看他','【禾星】正赛积分涨啦！']};
{const _sy=dmSync;dmSync=function(){_sy();if(A3())DM.start=DM3.start[Math.min(2,run.rank2||0)];};}
{const _dm=dm;dm=function(pool,n){if(A3()&&pool&&Array.isArray(pool)){if(pool===DM2.win)pool=DM3.win;
    if(run.line&&run.line[3]===0&&!run.foldTorn){pool=pool.filter(s=>!/【(禾星|岩甲|地球)】/.test(s));if(!pool.length||Math.random()<.25)pool=pool.concat(['【系统】地球频道：信号中断']);}}return _dm(pool,n);};}

// ---------- 商队：六阶货架、天骄货 ----------
{const _sx=shopExtra;shopExtra=function(){if(!A3())return _sx();const out=[],r=run.rank2||0;
  out.push({n:'六阶货 · 维度口袋',ic:'袋',ik:'shop_page',d:'随机一件六阶遗物',p:280,a:()=>{const g=relic3Pick(1)[0];if(g)gainRelic(g);else run.crystals+=120;}});
  if(r>=1){out.push({n:'六阶货 · 维度推进器',ic:'速',ik:'shop_salve',d:'移动速度 +10%，冷却 -4%',p:170,a:()=>{run.stat.speed+=.10;run.stat.cd+=.04;}});
    out.push({n:'六阶货 · 再生凝胶',ic:'胶',ik:'shop_pill',d:'生命上限 +40，并回复 40',p:160,a:()=>{run.maxHpBase+=40;computeStats();run.hp+=40;}});}
  if(r>=2)out.push({n:'天骄货 · 黑洞核心',ic:'核',ik:'shop_page',d:'伤害 +12%，暴击 +5%',p:240,a:()=>{run.stat.dmg+=.12;run.stat.crit+=.05;}});
  return out;};}

// ---------- 首领战胜利 → 第三幕结尾 ----------
function boss3Win(){const b=battle;state='story';if(b)b.paused=true;run.floorsDone=35;run.rank2=3;
  const bs=bestGet();bs.act3=(bs.act3||0)+1;bs.floor=Math.max(bs.floor||0,35);bestSet(bs);
  const id=bPick(3)||line3().boss,D=B3[id]||B3.lingkong,M=MEMS.find(m=>m.id===D.mem);memAdd(D.mem);
  const memL=[{sys:true,who:'系 统',t:`记忆碎片解封：${M?M.era:'旧时代'}。`},...(M?M.L.map(t=>({mem:true,who:D.memWho,t})):[]),{who:'历飞雨',t:D.memEnd}];
  dm(D.dmWin,4);
  dialog([...D.win,...memL],()=>relic3Choose('首 领 · 战 利 品',`${D.short}身上的六阶遗物掉了一地。挑一件带走：`,()=>{
    const end=[id==='tianmo'?{who:'万相（探针）',t:'第七号失败了。那么，原件更值得收藏。'}:{t:'光幕深处，有人轻轻笑了一声。很轻，可整条天穹环的灯都暗了一下。'},
      {sys:true,who:'系 统',t:'封印权限分析：光的印记，权限高于七阶。整个大会，只有五个席位有这个权限。'},
      {t:'会场最高处的五道光幕里，有一道暗了一下，又亮了回来。'},
      {who:'地球代表团长',t:'飞雨……他们一直盯着地球，到底在怕什么？'},
      {who:'历飞雨',t:'怕三万年前那位回来。'},
      {t:'他没说出口的是：议长们记得上帝，却从没听说过“天魔”。'},
      {who:'曜衡（主持）',t:'天骄战名单：……地球，历飞雨。'},
      {t:'地球代表团的座位，被挪到了第一排。'},
      {sys:true,who:'系 统',t:'警告：噬星族主巢正在接近天穹环。'},
      {t:'最高处，赤曜议长的光幕第一次亮了。'},
      {who:'赤曜议长',t:'天骄战照常进行。'},
      {who:'历飞雨',t:'照常？行，那就照常打。'}];
    state='story';clearUI();dialog(end,()=>{state='over';
      const el=setUI(`<div class="panel" style="max-width:720px"><div class="sub" style="letter-spacing:.3em">第 三 幕 · 天 穹 正 赛 · 完</div><h2>${esc(D.h2)}</h2><p>${esc(D.p)}</p>
        <p class="sub">下一幕：天骄战。噬星族的主巢正在逼近天穹环，议长们终于开始看他了。（第四幕还没做，这一版到此为止）</p>
        ${runStats()}<div class="row" style="margin-top:18px"><button class="btn" id="again">再来一局</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
      el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);});}));}
