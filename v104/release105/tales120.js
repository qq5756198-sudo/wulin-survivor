// V120.3 事件回访。只读本局已经结算的选择。抽取、预览和读档不派送奖励。
const Tales120=(()=>{
 const book=()=>run?.flags?.voyage116;
 const jobs=()=>book()?.jobs||{};
 const finalScenes=[
  ['老许的工具箱','箱底剩下三样零件，刚好够你改一处。',[
   ['给扳手装簧片','dmg',9,'thunder',2,'旁白|舱门眼看又要合上。历飞雨把簧片卡进门缝。「慢点，一个个来。」'],
   ['把铜片缝进袖口','armor',2,'counter',3,'旁白|碎玻璃划过铜片。历飞雨伸手，替母女俩挡住了飞来的碎片。'],
   ['拿钢索做一副飞爪','speed',7,'returnStep',3,'旁白|飞爪勾住了两艘船。许照扶着钢索，让大伙儿一个一个过来。']]],
  ['谁来作证','法庭只肯让一个证人上去。许照把话筒递给你。',[
   ['放赫隆打赌的原声','crit',6,'edge',2,'旁白|法庭里响起了赫隆的笑声。他低下头，第一次没敢看旁听席。'],
   ['让船上的人自己说','maxhp',25,'tonic',2,'旁白|许照把话筒伸到身后。两百七十三个人，一人说了一句「我在」。'],
   ['我上去，给他们看枪口','area',10,'stoke',3,'历飞雨|这是他那把枪。枪口是我砸的，前头那六艘船可不是。']]],
  ['先开哪扇门','三道金锁。先把谁放出来帮忙？',[
   ['开铁匠那间，拆门','dmg',8,'fire',2,'旁白|铁匠们拆下第一扇门，抡着它撞开了第二扇。'],
   ['先接出医馆的人','armor',2,'tonic',3,'旁白|医馆的人用囚衣扎起担架。每抬出去一个，便空手跑回来两个。'],
   ['钻进送饭口，反着开','speed',7,'silk',3,'禾二丫|原来他们留了条送饭的路。今天这条路，专门往外送人。']]],
  ['地底的敲门声','石板下面有人在喊。广场还在落石。',[
   ['沿着裂纹一掌劈下去','area',11,'thunder',3,'旁白|裂缝一直通到石像背后。最后一批人爬了出来，手里还护着几张旧照片。'],
   ['我托着石板，你们走','maxhp',24,'counter',3,'许照|最后一个出来了。飞雨，手松开吧。'],
   ['顺着回声找通风口','crit',6,'returnStep',2,'旁白|通风口钻出一个灰头土脸的孩子。他指了指石像。「我在下面见过他的手。」']]],
  ['录像的最后十秒','旧录像只剩一格电。二丫问你要把它传给谁。',[
   ['给帝无咎看神钉的落点','crit',6,'edge',3,'帝无咎|录像里那一钉，我在船上试着挡了四百遍。'],
   ['把城底的支点发给矿工','armor',2,'blood',3,'岳无疆|图收到了。正中间那根梁，你腾个地方，老子也出把力。'],
   ['把逃生航线发给船队','speed',8,'stoke',3,'禾二丫|航线传到了。连没装炮的渔船都在往这边赶！']]],
  ['最后一趟货','通往神殿的路封死了。二丫把舵让给你。',[
   ['挂上撞角，走正门','dmg',9,'fire',2,'旁白|禁军还在列阵，船头的撞角已经顶到了他们的盾上。'],
   ['拆下舱门护住驾驶室','maxhp',26,'counter',2,'旁白|箭雨打得舱门直响。门里传来二丫的声音。「下船记得给我装回去！」'],
   ['关掉引擎，借敌舰的尾流','area',10,'returnStep',3,'旁白|敌舰一加速，顺带把禾家的船送到了禁军背后。']]],
  ['进殿前，留句话','舱门要开了。二丫按住通话键，等你开口。',[
   ['「替我数着，看他能挨几拳。」','dmg',10,'edge',2,'禾二丫|从第一拳开始算。回来的时候，咱俩对数。'],
   ['「八块钱收好，等我回来吃面。」','maxhp',30,'tonic',2,'旁白|二丫没拿那八枚晶石。她把历飞雨的口袋又扣紧了一格。'],
   ['「别断线，让大家都听听。」','speed',8,'counter',2,'旁白|白昼开口前，先听见了一万艘船上的呼吸声。']]]
 ];
 const display=(i)=>[finalScenes[i][0],finalScenes[i][1]+'　'+(i===6?'下一战，白昼议长。出战前回满。':'选后'+dose112(.18).label+'。')];
 function finalOptions(i,talent){
  const a=run.a98;
  const rows=finalScenes[i][2].map(([name,k,n,act,len],j)=>{
   const gift=k==='maxhp'?Road113.root(n):k==='crit'&&S.crit>.93?Road113.stat('dmg',9):Road113.stat(k,n);
   const buff=Road113.plan(act,len);
   return [name,'本幕 '+gift.d+'。'+buff.d,()=>{
    if(run.a98!==a||a.links120?.[i]!=null)return;
    (a.links120||(a.links120={}))[i]=j;gift.a();buff.a()
   }]
  });
  if(talent){
   const t=TAL[talent];
   rows[2]=['夺天 · '+t.n,t.pd+'，立即装备',()=>{if(a.links120?.[i]!=null)return;(a.links120||(a.links120={}))[i]=-1;run.tbag.push(talent);run.teq=talent;run.tch=Math.max(100,run.tch||0)}]
  }
  return rows
 }
 const slots={saved:[0,2],trial:[1,1],free:[2,0],truth:[3,1],brace:[4,6],gate:[5,1],duel:[6,1]};
 function echo(key,lines){
  const f=book(),j=jobs(),t=slots[key],q=run?.a98?.links120||{},out=lines.slice();
  if(t){
   const [i,pos]=t,which=q[i],say=finalScenes[i][2][which]?.[5];
   // 神钉被挑开之前不可提前揭示援军。
   if(say)out.splice(key==='brace'?[4,6,10][which]:key==='saved'?1:pos,0,say)
  }
  if(key==='trial'&&f?.ends?.ledger&&f.endingId!=='ledger')out.splice(1,0,'旁白|当年那个计分员把提前写好的判决推到镜头前。「又是开场之前就判完了。」');
  if(key==='rise'&&f?.ends?.stands&&f.endingId!=='stands')out.splice(1,0,'观众|'+f.ends.stands);
  if(key==='wage'&&j.tower99_forge==='给扳手开刃')out.splice(1,0,'老许|这扳手让好铁匠碰过。你还真舍得借啊。');
  if(key==='old'&&j.tower99_archive==='记住签名')out.splice(2,0,'历飞雨|暂停。看那道命令上的签名。跟地球晋阶那张纸上，一模一样。');
  if(key==='rise'&&j.tower99_lamp)out.splice(1,0,'旁白|十九号拖船朝你连闪两下灯，掉头去拖一艘熄了火的船。');
  if(key==='breakfast'&&j.tower99_stove==='把多的面做成干粮')out.splice(1,0,'旁白|怀里那包干粮硌了他一下。油纸上写着小满的字。');
  return out
 }
 function routeEnd(f,k){
  const last=f.road?.['q3'+k];
  const words=[
   ['地球那个频道还开着。有人问我，今天能不能播他女儿的第一场比赛。','这回我把转播球给扛回来了。你看，镜头里一个跪着的人都没有。','记分台上那些被划掉的名字，今天全签在新赛程上了。'],
   ['小石画的蓝门，孩子们又给它添了个把手。两边都能开。','那天铺在玻璃上的衣服洗干净了。小石说，得找着人还给他。','医师退给你的车费，我给孩子们包了辆车。你听，喊你上车呢。'],
   ['法庭来问，那十二把椅子还留不留。我说留着，明天坐原告。','你让我留的那份副本，我还夹在账本里。今天，终于能把它拿出来了。','十二张收据，十二笔寄存费。今天最后一笔到账了。大伙儿说拿它请你吃面。']
  ];
  return '禾二丫|'+(words[k]?.[last]||f.epilogue)
 }
 function net(k,b,c){
  const values=[[[6,0],[10,4],[15,6]],[[20,0],[35,1],[50,2]],[[4,0],[7,10],[10,20]]][k];
  const [x,y]=values[c].map((v,j)=>v-values[b][j]);
  return '本次增加 '+['伤害 +'+x+'%，暴击率 +'+y+' 个百分点','生命上限 +'+x+'，护甲 +'+y+(c===2?'，每战开场回复 10% 生命':''),'暴击率 +'+x+' 个百分点，对首领伤害 +'+y+'%'][k]
 }
 // 每条回访占用原有的事件位置。用选项文字匹配已发行的存档，不依赖随机洗过的按钮序号。
 // [来源, [[前一次决定, 眼前发生的事, 可用的新做法, 招式, 属性, 数值, 结果]]]
 const visits={
  smith:['yanjia',[
   ['救下小杂役','小杂役在炉前练习打甲。每捶三下，便把甲片往自己胸前比一比。','让他拿我的扳手试试','thunder','dmg',5,'第三下震得你虎口发麻。铁匠说「从今天起，你有工钱了。」'],
   ['摇响警铃引开护航兵','铺子门口挂着那只警铃。小杂役一瞧见你，赶紧把铃舌摘了。','拿铃舌做个翻腕钩','returnStep','speed',5,'你刚迈出去，钩子就把扳手拉了回来。小杂役笑了。「这回甩不掉我了吧？」'],
   ['贴出他们的搜身录像','小杂役把录像定在护航兵伸手那一下。「师傅，我就想学怎么拦这个。」','借护臂，给他喂两招','counter','armor',1,'第一回他退了半步。第二回，你低头找了半天扳手。']]],
  shadow88:['mirror',[
   ['把它骗进披风里','披风忽然拽了你一下。卖武功的那位，披风里也有一只手在拽他。','交换披风，让它俩过招','silk','speed',5,'两件披风滚成一团。你俩蹲在旁边，把最漂亮的几招学走了。'],
   ['和它对练','台上那人连你跟镜像对练时扭了脚都学了。','故意再崴一次，骗他出手','edge','crit',3,'他低头看你的脚，这一拳就没接住。台下有人喊「这个我买！」'],
   ['把它装进瓶子','你口袋里的瓶子哐哐直响。台上那人每动一下，它就撞一下。','打开瓶盖，叫它补完那一掌','rebut','area',6,'台下只看见一掌。冒牌货摸着脸。「怎么两边都疼？」']]],
  warrant88:['bounty',[
   ['自己抓自己，先拿现钱','柜台上新贴了张告示。「不得自己领自己的赏金。」','转给二丫代领','stoke','speed',4,'二丫在告示底下加了一行。「家属、东家另算。」'],
   ['先押个手印，两战后兑现','店家盯着那张手印，认出了你。柜台底下的刀已经出鞘了。','再按一个，震断他的刀','thunder','armor',1,'他连刀带鞘捧起来。「这也算工伤吧？」'],
   ['让假人顶我的班','假人坐在铺子门口，胸前别着一朵劳模红花。','替假人值一班','counter','area',6,'老板巡店走了两遍，才发现今天门口站的这个收过路钱。']]],
  a2press:['stream',[
   ['教观众拆招，等他们交作业','记者要你证明地球有人练武。屏幕上弹出第一份作业，紧跟着是第二百份。','连线最后一排，让他们教记者','returnStep','speed',6,'记者学完，连退几步。「我也能跟你们上课吗？」'],
   ['耍一套扳手','记者嫌你的扳手不算武功。直播间已经开始卖同款了。','请他用两只手接一下','thunder','dmg',5,'「两只手都接不住？」记者指着支架。「镜头接住了。」'],
   ['讲一段江湖往事','记者把昨天的故事剪了个结尾。画面里，天魔跪着求饶。','自己把后半段讲完','edge','area',6,'镜头往下一移。你当年弯腰捡的，正是那把要命的刀。']]],
  a2fung:['mushroom',[
   ['喝完汤，看看碗底有什么','小菌人端着一碗汤被堵在墙角。碗底传来两声熟悉的勺响。','把汤端平，借勺弹开他们','silk','cd',4,'勺子落回碗里。小菌人喝了一口。「咦，还热着。」'],
   ['给他一盆土，藏起来慢慢长','墙角的小菌人被围住了。脚下的花盆，跟你借出去的那个一样大。','把花盆接过来，换我挡路','counter','armor',1,'你挡住过道。身后，小菌人把花盆举过头顶，悄悄冲你比了个大拇指。'],
   ['拿筷子画条路，让他自己跑','墙角的小菌人看见你，拿筷子在地上画了条近路。','照着他画的路，反包围','returnStep','speed',5,'赤鳞人挤在死胡同里。「你们俩怎么跑到我们后面的？」']]],
  a2train:['duel',[
   ['拿扳手接招','上回跟你比剑那人，正拿扳手给教官演示自己怎么输的。','请他换回剑，这回我空手','rebut','armor',2,'教官低头看了看剑，又看了看扳手。「到底该禁哪一样？」'],
   ['偷看他的起手式','教官跟那个剑手起手一模一样。连捋袖子的习惯都没改。','趁他捋袖子，抢先一步','fire','speed',5,'他慢慢把袖子放下。「我师弟是不是也输在这儿？」'],
   ['替他卖下一场的票','剑手真的来了。票根背后还写着「赢了能打教官」。','替他守住这一场','blood','area',6,'剑手跑去叫教官。你听见他悄悄问了一句「这回能算我俩一队吗？」']]],
  e3_invite:['a2seat',[
   ['请他们把脚收回去','门外又伸出一双脚。鞋底上有你上回拿扳手敲出的两个坑。','敲敲门框，不必再动手','rebut','crit',4,'腿收得太快，一只鞋留在了门外。'],
   ['跟岩甲族的老乡挤一挤','六阶的宴席把你排到了门外。末席的老乡抬来一张石桌。','在门口开一桌','tonic','armor',1,'里面的菜没人动。外头加了三次凳子。'],
   ['把通风口拆了卖废铁','你被拦在门外。头顶一阵热风，那根卖掉的铜管又装回来了。','对着铜管，叫他们添副碗筷','thunder','area',7,'满堂宾客抬起头。声音从每个人的盘子底下传了出来。'],
   ['在通风口下面睡一觉','门外摆了把躺椅，椅背贴着你的名字。「这位贵客习惯睡着吃。」','假装睡着，听他们押谁输','counter','crit',3,'你翻了个身。刚刚说你撑不过一拳的人，悄悄把注改了。'],
   ['这排我包了','守门人只许你一个人进。你把包下那排座位的票根排在桌上。','让末席的人来点菜','stoke','cd',4,'菜单才传了半圈，天骄就追到门外。「各位，给我留个座！」']]],
  e3_probe:['wanxiang',[
   ['答应抽血，留下探针','袖里的旧探针突然说话了。「千藏，第十三管，这回你自己来抽。」','拆掉旧探针，退还样本','blood','speed',6,'两根针打了起来。你把袖子放下，再没人催你献血了。'],
   ['反过来抽它一管','见你拿出上回那管样本，千藏的探针立刻缩回了针头。','调换标签，把样本塞回去','returnStep','crit',3,'屏幕上跳出诊断。「千藏大人，您缺铁。」'],
   ['拆开它，学它怎么瞄准','千藏在偷录你的招式。准星往左偏半寸，跟你上回拆的那枚一样。','只往它瞄不准的地方走','silk','speed',6,'千藏收到了一段空擂台的录像。右下角有只手在挥。']]],
  e3_white:['a2cage',[
   ['焊死兽笼','白袍人抬来一只兽笼，指着门上那道焊疤。「这就是破坏大会的证据！」','让看守当众说出开笼时间','counter','dmg',5,'「历飞雨上台时。」他刚说完，身旁的白袍人已经走光了。'],
   ['掏出笼底的晶核','你口袋里的晶核忽然亮了。白袍人把遥控器藏到了背后。','把晶核塞进他的扩音器','thunder','area',7,'「放兽。」一声令下，看台上几千人一起转过了头。'],
   ['顺着通风管往里摸','白袍人说兽笼自己开的。你认出他的鞋，鞋底还沾着通风管里的油。','领着记者原路爬一趟','silk','speed',6,'镜头先钻出了管口。底下那人正给下一场比赛的兽笼上发条。']]],
  assist88:['e3_lanjin',[
   ['单挑蓝金','蓝金的机甲卡进了闸门。「先说好，刚才单挑我认输。这回能不能算咱俩一队？」','按刚才的节奏，合力撞门','returnStep','dmg',5,'你俩同时出手。门倒了。蓝金扶起你。「这回，咱俩算平手。」'],
   ['连护卫一起上','闸门压住了蓝金。两台被你打趴的护卫机，正拿仅剩的胳膊死死撑着门。','修好护卫机，让它们把人拉出来','counter','cd',5,'护卫机把蓝金往外一拔，顺手替他拍掉了屁股上的灰。'],
   ['让他等着','闸门压住了蓝金的机甲。他还在数。「一千零三……你总算来了。」','倒数三声，跟他一起掀','edge','speed',5,'你刚喊出三，他就跳了出来。「我再也不等你数完了。」']]],
  jail88:['flag88',[
   ['我来守旗','光墙后伸出一角熟悉的队旗。「替我们守过旗的，是你吧？」','把旗系在门轴上，里外一起拉','thunder','armor',2,'门倒下了。旗还立着。这回是他们跑在前头。'],
   ['扶他们下台','被你扶下台的选手举起缠着绷带的手。狱卒正压着他的出院单睡觉。','穿上白大褂，来接人复诊','returnStep','speed',6,'狱卒按了手印。你把出院单翻过来，背面多写了十二个人。'],
   ['卖掉对手的录像','一阶选手因为那场比赛坐了牢。买走你录像的人带着原片来翻案了。','让狱卒一帧一帧看完','edge','area',7,'看完最后一帧，狱卒把自己腰上的钥匙摘了下来。']]],
  void88:['cargo88',[
   ['偷货','星盗金库门口贴着一张失物启事。图上那箱货，你搬过。','拿空箱去领保管费','stoke','speed',5,'账房接过空箱子，伸手摸了摸底。「连垫子都偷了？」'],
   ['偷秘籍','箱子上画着半套招式。你偷来的那本秘籍上，正好有下半套。','试着把两招连起来','edge','cd',4,'两招接上，你从库门里直接打到了库门外。'],
   ['调换位置','星盗用你穿过的那套押运服当门锁。衣袖上还有个补丁。','假装换班，带走巡逻表','silk','crit',3,'巡逻表上只写了一条。「千万别让穿这身衣服的人进来。」']]]
 };
 function visit(id){
  const v=visits[id];if(!v)return null;
  const last=jobs()[v[0]];
  if(id==='e3_white'&&run.flags.cageNote)return null;
  if(id==='e3_probe'&&last==='答应抽血，留下探针'&&!run.flags.donor113)return null;
  return v[1].find(q=>q[0]===last)
 }
 function nextVisit(pool){
  const list=pool.filter(e=>visit(e.id));
  if(!list.length)return;
  // 稳定兑现曾经交手的蓝金。每幕也为初次相遇留位置。
  const f=book(),n=Object.keys(visits).filter(k=>f?.linked120?.[k]===run.act).length;
  return list.find(e=>e.id==='assist88')||list.find(e=>e.id==='e3_probe'&&run.flags.donor113)||(!n&&Math.random()<.73?pick(list):null)
 }
 const plain={
  yanjia:'护航兵把小杂役挣的三枚工钱倒进自己口袋。「查违禁品。」小杂役举起空口袋。「那你把不违禁的还我。」',
  pod:'漂流舱里闪着金光。扳手刚伸进去，警报就响了。二丫探头问「救生舱里，装的怎么是防贼的锁？」',
  fleet:'四阶舰长故意把尾气喷在你们的船头。「三阶的，别跟丢了！」二丫擦了擦屏幕。「他开着直播呢。」',
  stone:'一块陨石砸在甲板上。石头上插着一把剑，剑柄刻着「拔」。旁边一行小字，「拔不出来的，帮忙往前传一站」。',
  duel:'四阶剑手拿剑尖挑起你的扳手。「这也算兵器？」历飞雨摊开手。「本来不算。你先拿剑指着我，就算了。」',
  spring:'温泉边有两块牌子。「能泡」「别喝」。池里那个老头一边看你，一边往空壶里灌。',
  miner:'老矿工拿出最后一块护心石。「身上没钱？正好，镐子有两把。」他还给第二把镐子留了个座。',
  zealot:'信徒给你一份合同。签个名就能拿钱，底下写着「自废半招」。你问他是哪半招。他指指你的右手。',
  egg:'虫卵跟着你的心跳动。你憋了口气，它也跟着停了。二丫赶紧推了你一下。「你可别逗它了。」',
  warship:'残舰快沉了。船员已经撤完，救生艇还能拖一件东西走。军医和炮手一齐看向你。',
  seer:'盲眼学者在你额头敲了两下。里面也敲了两下。「关在里面的功夫，比你还想出来。」',
  bento:'二丫只抢到最后一份便当。团长刚说完不饿，肚子就叫了三声。二丫回头。「谁要说第四声，我可就开饭了。」',
  gravity:'重力翻了十倍。面前的老人却在练轻功。你趴在地上看了半天，发现他每隔三息就有一瞬不挨地。',
  tea:'石杯，石桌，茶也是石头泡的。岩甲人都在等你先喝。小孩指了指杯底。「喝不动就嚼。」',
  crystalrain:'晶石砸穿了船顶。二丫顶着锅冲出去，又把锅翻了过来。「今晚修船的钱，看天给不给了。」',
  envoy:'使者送来一张贵宾请柬。正面烫着金字「强者为尊」，背面手写着「第三回合，请按时倒地」。',
  swordtomb:'剑冢里，断剑全朝同一个方向倒着。守墓人只肯借你看一眼。「来拔剑的都挑好的，没人肯问谁把它们打断了。」',
  dice:'教官倒满一碗水。「拿稳，别让他们碰着你。想练脚力就把碗搁下。」旁边的修靶工也在招手。',
  zhaoqin:'公主把擂主踢了下去，扯掉「招亲」两个字。「我只叫人搭个擂台。谁替我定的亲？」',
  blackdoc:'郎中翻过门口那块「包治百病」的牌子，背面写着「不包治好」。他把针递过来。「怕的话，你先扎我。」',
  trapped:'四阶飞船拖走了一整座城。城里一个女人拍着玻璃，拼命指着岸边。岸上有辆没来得及上船的校车。',
  scout:'星探给你测了三遍战力，最后拆开了仪器。「奇怪，每回你一看见报价，数字就往上蹿。」',
  gupool:'一池毒蛊争着往你袖子里钻。养蛊人拎着个空罐子追过来。「你练的什么功？它们一整天没吃我的饵了。」',
  puppets:'台上演的是你输掉大赛，台下连挽联都写好了。傀儡举起扳手，迟迟不肯倒下。台后传来一句「它也不服」。',
  replay:'主持人把你挨揍的画面放了六次。你抬头看向他。「敢不敢再往后放一息？」',
  a2seat:'末席正对通风口。热风吹得二丫的算盘直响。两个四阶选手把脚架在空座上。「地球的？站着也看得见。」',
  a2bet:'教官把护卫机调到陪练档。「想练闪避就看红线。想把扳手抢回来，得拿出真本事。」',
  a2gene:'诊室门上贴着「强骨针，打一针顶两条腿」。门在漏电，医生拄着拐睡在里头。',
  a2fung:'赤鳞选手把小菌人堵在墙角，伸手要掰它的菌盖。「能再长的，怕什么？」小菌人往后缩。「长得回来，也会疼。」',
  a2cage:'通风管里藏着一排兽笼。投放单上，你的名字旁边写着「上台即开」。旁边一栏「意外事故」已经盖好了章。',
  a2press:'记者把话筒塞到你嘴边。「你们三阶凭什么坐前排？」他背后的大屏却在卖票，最贵的一场印着你的脸。',
  a2train:'教官说谁能在十二秒内打倒他，就把名字挂到墙上。墙上只有一块旧牌子，写着「还差一秒」。',
  e3_black:'商人把口袋翻过来，一间铺子掉在地上。你问他这么好的口袋怎么也卖。「上一位客人还在里面，自己挑呢。」',
  e3_bet:'修理工被两台护卫机堵在门外。「我的扳手还在里头！拿不回来，也帮我把它们引开一会儿。」',
  master88:'老人伸出一根手指。你身后的石栏已经断了。「二十秒。撑得住，我就记住你的名字。」',
  relay88:'桥断了。镖师扔过来最后一包药。你接住药，发现他自己胳膊上还插着两支箭。',
  furnace88:'炉门崩开，火灵直冲看台。守炉人拼命拉闸。把手烫得通红，他没松开。',
  runner88:'冠军背对终点。「我倒着跑，你也追不上。」发令员小声告诉你，前面有三条近道。',
  flag88:'一阶队的选手都倒了。裁判说，旗倒才算输。有只缠着绷带的手，死死把旗压在擂台边上。',
  jail88:'狱卒隔着光墙打盹。牢里一人指着他腰间的钥匙，另一人把牢房图塞给你。「别只开我们这一间。」',
  mind88:'审讯官钻进你的脑子，伸手去推一扇旧门。门上写着「天魔」。你从里面把门锁上了。',
  bell88:'开场锣迟迟不响。敲锣人拆开锣，掉出两张收条。「两边都买了先手。要不，锤给你？」',
  sky88:'修船匠瞧了瞧船，又瞧了瞧你。「船上七处漏风，你身上八处。说吧，先补哪儿？」',
  seat88:'前排空着一整排。检票员说「贵宾没来，那也得给贵宾空着」。栏杆外的人踮着脚，只看得到裁判的帽子。'
 };
 function lead(id,text){
  const prev=visit(id),j=jobs(),f=book();
  if(prev)return prev[1];
  if(id==='e3_lanjin'&&j.assist88==='放出求救录像')return '蓝金把你放过的求救录像关掉。「这回谁输了，谁就把原片挂在自己船上。」';
  if(id==='e3_lanjin'&&j.assist88==='找人拖走机甲')return '蓝金把拖船费收据递给你。「你叫的拖船，按斤收钱。今天这笔账，擂台上算。」';
  if(id==='bento'&&f?.heard?.['3-2'])return text;
  if(id==='seat88'&&f?.ends?.stands)return '四十个工友刚下夜班。你说好替他们留座，检票员却把一整排空座都标成了贵宾席。';
  if(id==='a2press'&&j.a2ref)return '记者攥着刚才的判罚单。「上面只准我问你一句，三阶凭什么坐前排？」红灯亮了，他却把单子翻了过来，背面全是他想问的。';
  if(id==='e3_invite')return '六阶天骄请你吃饭。二丫把请柬翻了两遍。「你是主宾。你的位置……怎么画在门外？」';
  if(id==='tower99_tunnel'&&run.a84?.tower99?.effects?.freed)return '燕九带着人撬开暗门。里面全是历届冠军的兵器，一件一张纸条。「赛后归还。」燕九笑了。「算算利息吧。」';
  if(id==='tower99_mine'&&j.tower99_chain==='把冠军证传上大屏')return '囚车边站满了攥着扳手的观众。你放上大屏的冠军证，一人印了一张。车里传来燕九的声音。「都来了？那就动手！」';
  if(id==='tower99_stove'&&f?.ends?.kitchen)return text.replace('有人来换过一百次汤','七个小厨子轮流来给她换热汤');
  if(id==='tower99_lamp'&&f?.ends?.dawn)return text.replace('十九号拖船停在岸边。你一眼就认出了船头的灯。','你认出了十九号船头的灯。');
  if(id==='tower99_archive'&&j.e3_white==='亮出投放单')return text+'封条和你揭穿的投放单上，盖的是同一枚章。';
  if(id==='tower99_lost'&&j.shadow88)return '招领处挂着十二把扳手。上回卖你绝学的那位悄悄挤过来。「先说好，这十一个可不是我教的。」';
  if(id==='tower99_once'&&j.blackdoc)return '当铺收了黑市郎中的账。'+text;
  return plain[id]||text
 }
 function linked(id){
  const row=visit(id);if(!row)return;
  const [,scene,t,key,attr,n,line120]=row;
  const {combine,plan,stat,gift}=Road113;
  const part=attr==='cd'&&S.cd<=.51?stat('area',7):attr==='crit'&&S.crit>.95?stat('dmg',5):stat(attr,n);
  const detach=id==='e3_probe'&&run.flags.donor113&&row[0]==='答应抽血，留下探针';
  const prize=detach?
   combine(t,gift('取消每战扣血和探针的伤害 +18%',()=>{if(run.flags.donor113){run.dmgBonus-=.18;delete run.flags.donor113}},'story','拆针'),stat('speed',7),plan('tonic',3)):
   combine(t,part,plan(key,2));
  return {...prize,line120,tag:'旧缘',link120:true}
 }
 // 旧梦只叙一段旧事。原有武功、背包与生平各自结算一次。
 const memories={
  yanmen:['两只酒碗没碰出声。他用枪尾在泥里补了最后一爪。','他把枪递来，自己腾出手，给孩子掖好衣角。','白马绕开了陷坑。怀里的孩子翻了个身，没醒。'],
  siguo:['酒是热的，剑是凉的。你学到第九剑，他已经在打呼噜。','他把最后一口分给了月亮。你接到一只空葫芦。','「你这剑也喝？」月光一晃，剑锋上多了三道酒痕。'],
  huashan:['桥抖了一下。牛受了惊，倒把车拉出来了。','车夫握紧缰绳，头一次不用怕那匹牛往前冲。','最后过桥的是车夫。他还倒回来一趟，把你也拉了过去。'],
  kaifeng:['令签穿过门环，落在案前。门里那人躲不开了。','老妇人把饼放在台阶上，空出两只手把状纸摊平。','令签钉住一角官袍。原来要走的人，才是被告。'],
  gumu:['剑尖点破衣领。你学会了这一剑，她却问你看见她的脚没有。','你退了半步，满街的喝彩声都被那条红绸卷了过去。','剑过人群，灯花没动。你这才看清她每一步落在哪里。'],
  guangming:['最后一个掉队的人坐上马背时，你已经不想问谁赢了。','小兵喝了水。你握着铜马，头一回觉得这买卖不亏。','终点空无一人。跑来的马背上，多了个睡熟的小兵。'],
  jianwu:['第一次，剑把鞘劈了。第二次，只听见一声轻响。','你拉住缰绳，剑已归鞘。他问你「这回看清我哪只脚先动了吗？」','尘土落下。两把剑，各回了对方的鞘。'],
  wuliang:['你跟到天亮。她从你身后拍了拍你的肩。「下一趟你在前面。」','你捡到一袋铜钱。追出去十里，马蹄印却在河边断了。','追兵全奔上游去了。芦苇里伸出一只手，管你要回靴子。'],
  xiangyang:['骂声从左边转到右边。你跟着老将军的棍子，堵住了三处城缺。','天亮时，老人把凳子搬了过来。「该你坐会儿了。」','头一排马停了。后面的骑兵只好下马，隔着荆条接着骂。'],
  tianlong:['你抬手清了碎石。老和尚叹了口气。「刚好够搭个灶。」','你挪了半尺。天亮一看，原来的位置压着一整块石头。','碎石落完，他轻轻弹了下指甲。最后一颗还藏在你领口。'],
  lanting:['第二十一道剑痕到纸边，停了。笔尖那滴墨也没掉下来。','你手腕磨得发酸。他指着砚台的弧线。「这回收得住了。」','一滴墨在袖上晕开。他铺开新纸，照着那道弧画了一笔。'],
  wudang:['你一掌推出去。转过身，手心多了片叶子。','你连喝了三杯。他把第四杯放到你掌心。「这回别急。」','走出山门，茶还是满的。那片叶子在杯里慢慢打转。'],
  meizhuang:['他笑着松开手。「你借得倒比我还狠。」','你到了院门口，才听见身后一句「杯子算你的，酒钱呢？」','第三回，他把酒壶都推了过来。「这利息，孤也付不起。」'],
  jueqing:['你们谁也没再问。船夫把灯留在了岸边。','戟压得你肩头一沉。他松了手，望向江的那一边。','酒香散了。岸上的人把缰绳交给船夫，请他把马也带走。'],
  junshan:['你把树栽回去。刚才躲得最远的那个，先跑过来扶住了树干。','和尚一觉醒来，发现你还坐在坑边。「好酒量，下回还来！」','他摔进树坑里，笑声先爬了出来。'],
  heifeng:['刀没出鞘。你的衣领已经被他捏住了。','你捡起钱袋。风一吹，袋底落出一张用不上的回程船票。','他转过身，刀柄刚好碰着你。「走这么近，当心伤了自己。」'],
  g3_gmd:['剑鞘一转，你把自己的拳劲收回了手里。','你俩在沙上换了位置。谁也没踩中那只水囊。','剑风扫过沙地，露出一条被埋了很久的路。'],
  g3_xy:['天快亮时，孩子学着他的样子，轻轻攥住了你的袖子。','你站到天亮。孩子在你背后偷偷量了量，自己还差多高。','火把越来越远。孩子在衣角上，一根根数你割断的弓弦。'],
  g3_wl:['洞口有两行脚印。再出来时，两行合成了一行。','水顺着石缝，绕过掌心又汇在一起。「看懂了？那咱们走。」','第九十九回她还在笑。第一百回，她也跟着你跑了起来。'],
  g3_tm:['你试着把手拿开。石上的掌印，比你现在的手小了一圈。','你一拳砸碎了石碑。醒来时，二丫正盯着自己裂开的舱板。','拆到最后一招，你停了手。那一掌要挡的，是身后的那个人。']
 };
 const sequels={
  g3_gmd:['jianwu',['这回裴旻把空剑鞘递给你。「上回你试过一遍。换你接我的拳。」','裴旻认出你牵过的马，顺手把缰绳交了过来。「这回别让它抢了戏。」','裴旻把两把剑鞘都摘下来。「今儿有沙，可不许再换我的剑。」']],
  g3_xy:['heifeng',['城头那人伸手便要抓你的衣领，你先把领子折了进去。他笑了。','你把那张船票递给他。他塞进孩子怀里。「这回用得上了。」','你踩着他的影子靠近。他没回头，只把手里的孩子交给你。']],
  g3_wl:['wuliang',['你走在前面。她守信，跟了你一路。','在山洞里，你刚要还钱，她就摆摆手。「掉的是买路钱，路你已经带到了。」','她脱了靴子放在脚边。「这回可别给我穿反了。」']]
 };
 function dreamLead(dr){
  const s=sequels[dr.id],z=s?.[1][book()?.dreams120?.[s[0]]];
  if(!z)return dr.text;
  return z+({g3_gmd:'沙漠里，你一拳打过去，拳劲被剑鞘原样送了回来。',g3_xy:'城下的火把一步步逼近。荆轲把匕首别在腰间。「替我护着这孩子。」',g3_wl:'她指了指洞里那行「百川归海」。「墙上的功夫我用不上，你要不要？」'})[dr.id]
 }
 function remember(t,s){
  const f=Voyage116.data(),log=f.journal||(f.journal=[]);log.unshift([t,s]);if(log.length>32)log.length=32
 }
 function dream(dr,arr){
  if(!memories[dr.id])return arr;
  const {plan,combine,stat,cash,life}=Road113;
  const seen=book()?.dreams120?.[dr.id];
  return arr.map((base,i)=>{
   let o=base;
   if(i===1&&['heifeng','g3_tm'].includes(dr.id))o=combine(o.t,cash(dr.id==='g3_tm'?60:55),life(.2,stat('speed',4)),plan('stoke',2));
   if(i===1&&['meizhuang','wuliang'].includes(dr.id))o=combine(o.t,cash(dr.id==='meizhuang'?70:60),plan(dr.id==='meizhuang'?'counter':'returnStep',3));
   if(i===1&&dr.id==='siguo'&&R('hulu'))o=combine(o.t,cash(50),life(1,plan('tonic',3)),plan('silk',2));
   if(i===2&&dr.id==='meizhuang')o={...o,t:'借他一口气，算上利息'};
   if(i===2&&dr.id==='g3_wl')o=combine(o.t,stat('speed',6),plan('lens',2),plan('silk',2));
   if(i===0&&dr.id==='g3_tm')o={...o,d:'随机练功 1 次，练满换 50 晶石。解锁天魔旧事'};
   if(i===0&&seen===0&&!/大成|已满/.test(o.d)&&dr.id!=='g3_tm')o={...o,t:'接着练 · '+dr.who};
   // 重复梦见同一人时，旧招的第三项变为新的用法。
   if(i===2&&seen===2)o=combine('倒着走一遍，找出破绽',stat('area',7),plan('returnStep',2),plan('rebut',2));
   const line=i===2&&seen===2?'练到一半，你忽然明白，那天对方为什么肯让你赢半招。':memories[dr.id][i];
   return {...o,r:()=>{
    const before=Quest88.snap(),raw=o.r();computeStats();run.hp=clamp(run.hp,1,S.maxHp);
    const f=Voyage116.data();(f.dreams120||(f.dreams120={}))[dr.id]=i;
    const m=DREAM_MEM.find(([who])=>who===dr.who);
    if(m)memAdd(m[1]);
    if(!memGet().includes('cqc'))memAdd('cqc');
    const delta=Quest88.summary(before,'');
    const tip=delta?delta+(o.wait?' · '+o.wait:''):o.d||raw;
    remember(dr.who+' · '+o.t,line+'　'+tip);
    return line+'　'+tip
   }}
  })
 }
 // 一次性行动。避免让已触顶的奖励和无法支付的代价挤掉其他走法。
 const beats={
  '撬开闸门':'闸门弹开。蓝金把扳手递回来。「上塔的时候，左边留给我。」',
  '放出求救录像':'机甲脱险后，蓝金把通话切了。下一条消息只有两个字。「等着。」',
  '找人拖走机甲':'蓝金掏了拖船费。二丫把多收的那笔递给你。「介绍费。」',
  '拿扳手接招':'剑手抽了三回。剑还在你扳手里。「这下算兵器了吗？」',
  '挑战公主':'台下又喊了声「招亲」。公主朝你一指。「刚才喊的，上来跟他打。」',
  '接他一指':'老人抬起第二根手指，要了支笔。「历飞雨。哪个历？」',
  '挑战教官':'教官摘下墙上的旧牌子，翻到背面，工工整整写下了你的名字。',
  '护送镖师':'他进了医馆，坚决不肯躺下。直到柜台里有人接过你手上的药。',
  '和冒牌货过招':'他对着淤青揉了半天。「师父，这招之前怎么没教？」',
  '追上他':'第三次拦住他的时候，他终于肯转身，朝前跑了一回。',
  '单挑蓝金':'蓝金把倒计时按停，瞪着那几个数字。「再来。别把秒表卖给记者。」',
  '连护卫一起上':'两台护卫机一起报错。「保护目标，倒得比我们还快。」',
  '三步过阵':'第三道红线擦过脚后跟。陪练把靶子翻过来，给你看背后的三道刮痕。',
  '滴水不洒':'十五秒过去，碗里的水一滴没少。教官自己接过去，倒洒了半碗。',
  '抢回扳手':'护卫机认输了。你把扳手还给修理工，问他还有没有这样趁手的。',
  '打散火灵':'火星落了一地。守炉人捡了一颗，点着炉旁的小灶。「吃了再走？」',
  '我来守旗':'裁判弯下腰，量了量旗角和地面之间的距离。「还差一寸。算你们赢。」',
  '破门救人':'门开了。最先跑出去的人没有逃，跑去替对面牢房开门了。',
  '让他在记忆里追你':'他追过了雪山。回过头，进来的门已经在你手里。',
  '守住心神':'审讯官扶着门框退了出去。这回，他没再管你要钥匙。',
  '我先出手':'锤落在锣上。声音还没传到台下，你已经跨过中线。',
  '让他三招':'到第三招，原来等着看你挨打的人，已经站起来替你数了。',
  '把锣租给看台':'满场一人敲了一下。裁判跑来问，到底开了多少场。',
  '请他们全坐前排':'最后一个人坐下前，先替后面的小孩把帽子摘了。',
  '把票根留给自己':'背面印着所有冠军的站位。你折起票根，把脚朝左挪了半步。',
  '回末席歇一会':'看台有人让出半张凳子。你坐下来，终于看清了台下那排脚。',
  '亮出投放单':'镜头转向白袍人。他刚想喊关掉，身后已经响起几十声快门。',
  '去':'你把杯子倒扣在桌上。「酒里放了东西。下回记得给我上两份下酒菜。」',
  '回一句“末席也挺好”':'你把请柬折成一张凳子。坐在门外，照样吃完了一整桌菜。',
  '给它看一招':'探针把镜头凑得太近。最后一帧是你的指关节。',
  '收下他的名片':'背面还留着一枚指印。看来你是第一个拿到他真名的人。',
  '当众宣布：这台子太矮':'公主一拍栏杆。「你把他们打趴下，站上去就够高了。」',
  '这排我包了':'镜头转过来，一整排都在学你抡扳手。你悄悄给脚下那排人腾了腾地方。',
  '喝了':'杯底咯嘣一声。茶师松了口气。「还好，碎的是杯子。」',
  '砸了拖曳光束':'城刚停稳，司机就打开了车门。孩子们背着书包，一个接一个往家跑。',
  '跟岩甲族的老乡挤一挤':'他们真给你挤了个座。坐下来才发现，最凉的那块石头是人家的膝盖。',
  '让他等着':'蓝金数完十秒，回头一看。你已经买了张前排票，等着看他找你。',
  '喊裁判来':'裁判在拖时间。你让他站到镜头前，他跑得比谁都快。',
  '把笼底的晶核拆下来':'晶核上刻着选手的名字。上一个名字还没擦干净。'
 };
 function options(e,rows,full){
  const {plan,combine,stat,extra,cash,life,root,bleed,classify,gift,skill,spend}=Road113;
  const id=e.id,follow=linked(id),tower=id.startsWith('tower99_'),f=run.flags;
  const a=run.a84?.tower99?.effects||{};
  if(id==='e3_white'&&f.cageNote){
   const stand=gift('积分 +10',()=>{addScore(10);f.exposed88=true},'score','冲榜');
   rows=[
    {...combine('亮出投放单',stand,plan('stoke',3),stat('area',6)),tag:'作证'},
    {...combine('拿投放单换钥匙，带看守走侧门',stat('speed',6),plan('returnStep',3),life(.28,plan('counter',2))),line120:'看守把钥匙塞到你手里。「就说从我这儿偷的。」出了侧门，他才摘下工牌。'},
    {...combine('照着签名，去领他们的装备',gift('得六阶遗物',()=>Quest88.rare(),'item','宝物'),plan('edge',2)),line120:'库管对了两回签名，把箱子交给你。「签收人？」你指了指白袍人。「请他来。」'}
   ]
  }
  const change=(o)=>{
   const k=o.k,t=o.t,swap=(...parts)=>({...o,...combine(t,...parts)});
   if(k==='blackdoc4')return swap(bleed(25),gift('之后每场开战回复 10% 生命',()=>{run.flags.bloodSwap=1},'heal','换血'));
   if(k==='blackdoc8')return swap(bleed(15),S.cd>.51?stat('cd',6):stat('speed',7),plan('silk',2));
   if(k==='trapped0')return swap(bleed(15),gift('得随机遗物',()=>gainRelic(),'item','宝物'),plan('rush'));
   if(k==='trapped3')return swap(bleed(25),cash(98),plan('surge',2));
   if(k==='scout5')return swap(bleed(15),stat('armor',2),plan('thunder',2));
   if(k==='icecave2')return swap(bleed(15),gift('想起新武功，栏满改为练功 1 次，练满换 50 晶石',()=>newSkillMsg(''),'skill','学招'),plan('silk',2));
   if(k==='a2fung0')return swap(bleed(12),gift('积分 +10，第三幕可获救一次',()=>{addScore(10);run.flags.rescue88=1},'story','援手'),plan('thunder',2));
   if(k==='a2cage2')return swap(bleed(10),gift('得随机遗物',()=>gainRelic(),'item','宝物'),cash(20));
   if(k==='e3_probe3')return swap(bleed(10),skill(),plan('edge',2));
   if(k==='puppets6')return swap(spend(90),gift('得随机遗物',()=>gainRelic(),'item','戏班'),plan('returnStep',2));
   if(k==='puppets5')return extra(o,plan('silk',2));
   if(k==='smith6')return swap(root(10),plan('lens',3));
   if(k==='smith4')return swap(bleed(10),stat('dmg',8),plan('thunder'));
   if(k==='a2seat4')return swap(skill(),plan('stoke',2));
   if(k==='a2seat3')return swap(life(.40,plan('blood',2)),plan('surge'));
   if(k==='a2gene0')return swap(root(22),plan('counter',2));
   if(k==='a2gene2')return swap(bleed(8),cash(92),plan('rush'));
   if(k==='a2gene3')return extra(o,plan('rebut',2));
   if(k==='zhaoqin3'||k==='replay0'||k==='puppets4')return extra(o,plan('stoke',2));
   if(k==='a2fung2')return {...o,line120:'小菌人掏出药盒。里面有两份。他把写着你名字的那份揣进了怀里。'};
   if(k==='a2cage1'&&gF()>=22)return {...swap(plan('silk',3),stat('armor',2)),k:'lock120'};
   if(k==='a2cage3')return extra(o,plan('returnStep'));
   if(k==='e3_black0')return swap(spend(120),gift('六阶遗物（集齐换 150 晶石）',Quest88.rare,'item','六阶'),plan('counter',2));
   if(k==='e3_black3')return {...o,d:o.d.replace('扣 25% 生命','扣生命上限的 25%（至少留 1 点）')};
   if(k==='a2press2'&&gF()>=22)return {...o,k:'interview120',line120:'二丫把话筒递给价钱最高的那个。「这位，先给钱，后提问。」'};
   if(k==='a2press0'&&gF()<22)return {...swap(bleed(10),gift('积分 +10',()=>addScore(10),'score','冲榜'),plan('fire',2)),line120:'记者试着站上擂台。你替他挡下第一块飞石。「现在知道凭什么了？」'};
   if(k==='e3_invite0')return {...o,d:o.d.replace('失去 15% 生命','损失生命上限的 15%（至少留 1 点）')};
   if(k==='e3_white0')return {...o,d:o.d.replace('失去 10% 生命','损失生命上限的 10%（至少留 1 点）')};
   if(k==='e3_probe0')return swap(root(20),plan('counter',2));
   if(k==='e3_probe2'&&gF()>=32)return swap(gift('积分 +8',()=>addScore(8),'score','冲榜'),stat('crit',5));
   if(k==='a2seat0')return swap(bleed(10),gift('积分 +10',()=>addScore(10),'score','冲榜'),plan('counter',2));
   if(id==='assist88'&&t==='撬开闸门')return swap(bleed(12),gift('蓝金驾驶机甲支援第四幕',()=>{run.flags.mech88=true},'story','结盟'),plan('counter'));
   if(id==='assist88'&&t==='放出求救录像')return {...o,d:o.d.replace('下场蓝金来讨说法','下场多一个敌人蓝金')};
   if(id==='e3_lanjin'&&t==='单挑蓝金')return extra(o,plan('blood',2));
   if(id==='mind88'&&t==='让他看一段旧梦')return swap(bleed(10),skill(2));
   if(id==='seat88'&&t==='回末席歇一会')return swap(life(.5,root(16)),plan('blood',3),plan('counter'));
   if(id==='sky88'&&t==='改造扳手')return swap(stat('dmg',7),plan('edge',2));
   if(id==='tower99_forge'&&t==='给扳手开刃')return swap(bleed(8),stat('dmg',7),plan('rebut',2));
   if(id==='tower99_stove'&&t==='替她把面送上去'&&(a.brace||f.guard88))return {...swap(root(16),plan('silk',2),gift('替小满送面',()=>{run.a84.tower99.effects.noodles=true},'story','约定')),line120:'你给她留了张字条。「交给我。一滴不洒。」'};
   if(id==='tower99_tunnel'&&t==='把兵器还给活人'&&a.freed)return {...swap(stat('dmg',6),plan('fire',2)),line120:'燕九把兵器一件件递了出去。最后那根铁棍，他给自己留着。'};
   if(id==='tower99_auction'&&t==='把拍卖师也挂上去')return extra(o,stat('speed',5));
   if(id==='tower99_bridge'&&t==='我来转，倒着转')return extra(o,stat('speed',5));
   if(id==='tower99_chain'&&t==='追押运官')return extra(o,plan('edge',2));
   if(id==='tower99_lamp'&&t==='把我的炮拆给你'&&f.burst88)return swap(stat('area',7),plan('stoke',3));
   if(id==='tower99_clash'&&t==='守到他们走远'&&run.hp>=S.maxHp)return {...swap(cash(84),plan('silk',3)),d:'撑过 13 秒，'+combine(t,cash(84),plan('silk',3)).d,line120:'船灯闪了三下。人齐了。'};
   if(id==='tower99_years'&&t==='看清楚我怎么死的'&&(a.brace||f.guard88))return swap(plan('counter',2),plan('edge',2));
   if(id==='tower99_fight'&&t==='只抢领头那台')return {...swap(cash(50),plan('tonic',2)),d:'12 秒内击破一台护卫机，'+combine(t,cash(50),plan('tonic',2)).d,line120:'护卫机认出自己看守的盘缠。它掉头去追扣钱的人了。'};
   if(tower&&o.d.includes('开局蓄满偷天换日')&&(a.charge||(run.ultSave>=run.ultNeed&&run.ultClock>=ULT_CD)))return swap(plan('returnStep',2),plan('stoke',2));
   if(id==='tower99_once'&&t==='把演算账单撕了')return swap(plan('tonic',2),plan('edge',2));
   if(id==='tower99_bounty'&&t==='先拿钱，让他们追'&&f.pay88)return {...swap(stat('speed',6),plan('edge',2)),t:'沿着旧脚印，甩掉新来的猎人',line120:'新来的猎人追着先前那两个讨赏钱去了。'};
   if(tower&&o.trial&&/随机已学武功/.test(o.d)&&o.trial.key==='mind')return extra(o,plan('edge',2));
   if(id==='tower99_mine'&&t==='跟着敲击声救人')return extra(o,plan('counter',2));
   if(id==='tower99_ferry'&&t==='拆成三盏船灯')return extra(o,stat('area',6));
   if(id==='tower99_archive'&&t==='抢出四页原件')return extra(o,stat('dmg',4));
   if(id==='tower99_lost'&&t==='揪出卖假货的')return extra(o,plan('rebut',2));
   if(id==='tower99_rain'&&t==='给她穿针'&&a.thread)return {...swap(root(20),plan('counter',3)),t:'给她穿针，补好旧伤',d:'11 秒内穿过三个针眼，'+combine(t,root(20),plan('counter',3)).d,line120:'「你还有一条线，留着。伤口我先缝好了。」'};
   if(id==='tower99_borrow'&&t==='再来一遍')return extra(o,plan('fire',2));
   if(id==='tower99_mirror'&&t==='明年太久了')return extra(o,plan('blood',2));
   if(id==='bell88'&&t==='我先出手'&&f.burst88)return swap(stat('area',6),plan('edge',2));
   if(id==='bell88'&&t==='让他三招'&&(a.brace||f.guard88))return swap(stat('armor',1),plan('blood',3));
   return o
  };
  const seen=new Set(),list=rows.map(change).map((row,i)=>{
   let o=row;
   if(run.v58pA===gF()&&o.pick120==null&&!e.part120)o={...o,d:o.d.replace(/积分 \+(\d+)(?![\d（])/g,(_,n)=>'积分 +'+Math.ceil(+n/2)+'（减半）')};
   if(o.tag==='专属'){
    const cap={'醉仙九剑 · 一剑破局':['dugu','醉仙'],'血气方刚 · 吞日':['jiuyang','血气'],'扑朔迷离步 · 借道':['lingbo','步法'],'飞剑归鞘 · 换位':['qiankun','归鞘']}[o.t];
    if(cap&&L(cap[0])>=SK[cap[0]].max)o={...o,d:o.d.replace(cap[1]+' +1 重','已满重，晶石 +60')};
   }
   if(!o.line120&&beats[o.t])o={...o,line120:beats[o.t]};
   if(!full&&seen.has(o.d))o=extra(o,stat('speed',4+i));
   seen.add(o.d);return classify(o)
  });
  if(follow&&!tower){
   if(full||list.length<3)list.push(follow);
   else{
    const candidates=list.map((o,i)=>({o,i})).filter(x=>!x.o.trial&&!['专属','证据'].includes(x.o.tag));
    const best=candidates.find(x=>x.o.lane===follow.lane)||candidates.find(x=>x.o.lane!=='heal')||candidates[0];
    if(best)list[best.i]=follow
    else if(list.some(o=>o.trial)&&list.filter(o=>o.trial).length>1)list[list.findIndex(o=>o.trial)]=follow
   }
  }
  return list
 }
 return {net,routeEnd,lead,options,finalOptions,echo,display,visits,nextVisit,dream,dreamLead,remember}
})();
