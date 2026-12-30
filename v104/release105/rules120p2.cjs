'use strict';
// Kept after the V104→120 compatibility patches so old memory and route IDs still work.
module.exports=js=>{
 function one(from,to){
  if(js.split(from).length!==2)throw Error('V120.2 missing or ambiguous: '+from.slice(0,60));
  js=js.replace(from,()=>to)
 }
 function lines(start,end,source){
  const at=js.indexOf(start),to=js.indexOf(end,at+start.length);
  if(at<0||to<at)throw Error(start);
  one(js.slice(at,to),source+'\n  ')
 }
 one('window.__wl={version:120,patch:1','window.__wl={version:120,patch:2');
 one('<span>V120.1</span>','<span>V120.2</span>');
 one('武林幸存者　／　V120.1','武林幸存者　／　V120.2');
 one("const heading=ev.chain?","const heading=ev.part120?'船上来信 '+ev.part120+'/3':Voyage116.canStart(id)?'支线 1/3':ev.chain?");
 one("if(qStage()===2){b.boss.hp", "if(qStage()===2||run?.flags?.voyage116?.road?.['q3'+routeK()]!=null){b.boss.hp");
 // A signature, not a cipher or a minigame.
 js=js.replaceAll('解密的黑匣子','盖章的黑匣子').replaceAll('解开密码','调出签收单')
   .replaceAll('黑匣子解密进度：12%。剩下的部分，需要更高一级的密钥。','护航舰只留了第一份军令。其余副本在上一级裁判席。')
   .replaceAll('更高一级？那就一级一级往上打，打到拿钥匙的人面前。','那就往上打，找签字的人。')
   .replaceAll('拼好卵壳，找出逃生门','顺着蓝门去接孩子').replaceAll('你把两片拼起来，发现画里的孩子都在往同一扇门跑。','画里的孩子都在往同一扇门跑。');
 
 one("need:['zwj'],hint:'想起裴旻'","need:['well120'],hint:'想起霍去病'");
 one('帛书压在一只铁匣下。','舱里只剩一只铁匣和一块快没电的电池。');
 // No impossible visits even when older saves enter via the regular event pool.
 one("const [text,art,options]=tales[id]();","let [text,art,options]=tales[id]();\n  if(id==='ferry'&&!run.flags.voyage116?.jobs?.tower99_borrow)text='摆渡人把三点青火交到你手里。「我从赤曜那儿偷的。前头要搜船，帮我带过关，船钱就免了。」';");
 one("opt('撬开三道锁','12 秒内碰到三把锁。","opt('冲过看守，带燕九走','12 秒内冲过三处关卡，顺序不限。");
 one("race('拆锁','锁',12,'jailer')","race('救人','门',12,'jailer')");
 // The new memories use their own IDs. Existing dream/achievement IDs are stable.
 lines("{id:'huashan',who:","{id:'gumu',who:",
  "{id:'huashan',who:'张飞',place:'三国 · 当阳桥',ic:'吼',text:'桥那头是追兵，桥这头还剩一辆牛车。车轮陷在桥板里。张飞把长矛往地上一插。「你嗓门大，还是力气大？」',\n"+
  "    o:()=>[{t:'和他一起吼，替牛车争口气',...skillReward('hama')},{t:'抬车轮，叫车夫把缰绳甩过来',...Road113.practice('armor',2,'counter')}]},\n"+
  "  {id:'kaifeng',who:'包青天',place:'北宋 · 开封府',ic:'堂',text:'衙役要赶走卖饼的老妇人。包青天一签打偏了门闩。「她告的是你，你急着关什么门？」你在梁上接住了第二支签。',\n"+
  "    o:()=>[{t:'照他的手法，把令签送回去',...skillReward('tanzhi')},{t:'跳下梁，护送老妇人进堂',...Road113.practice('speed',6,'stoke')}]},");
 lines("{id:'guangming',who:","{id:'wuliang',who:",
  "{id:'guangming',who:'霍去病',place:'大汉 · 大漠',ic:'霍',text:'你抢在霍去病前面抵达水井。等了半天，他牵着两匹马才来。另一匹上坐着掉队的小兵。「比谁先到，还是比谁带回来的人多？」',\n"+
  "    o:()=>[{t:'回去接人，学他换气的法子',...skillReward('jiuyang')},{t:'把井绳接长，给马群打水',...Road113.practice('armor',2,'tonic')}]},\n"+
  "  {id:'jianwu',who:'裴旻',place:'大唐 · 军营',ic:'鞘',text:'裴旻把剑高高抛起。一匹受惊的马冲过来，他让开半步，没抬头，剑正落回鞘里。「偷看半天，看见我哪只脚先动了吗？」',\n"+
  "    o:()=>[{t:'借剑试一次，记住归鞘的角度',...skillReward('qiankun')},{t:'不接剑，去追那匹马',...Road113.practice('speed',6,'returnStep')}]},");
 lines("{id:'tianlong',who:","{id:'wudang',who:",
  "{id:'tianlong',who:'达摩',place:'北魏 · 嵩山',ic:'禅',text:'你趴在石壁后偷看了三天。老和尚往后一指，一小块石头落在你脚边。「施主，换个地方。这块快塌了。」',\n"+
  "    o:()=>[{t:'学他那一指，替他清掉碎石',...skillReward('yiyang')},{t:'挪个位置，坐到天亮',...Road113.practice('armor',2,'rebut')}]},\n"+
  "  {id:'lanting',who:'王羲之',place:'东晋 · 兰亭',ic:'永',text:'王羲之搁下笔。案上写了二十个「永」，地上也有二十道剑痕。他抬头看你。「最后这一捺，你怎么总收不住？」',\n"+
  "    o:()=>[{t:'把剑当笔，再写一遍',...skillReward('liumai')},{t:'放下剑，替他磨一砚墨',...Road113.practice('crit',4,'edge')}]},");
 lines("{id:'hy',era:","{id:'gj',era:",
  "{id:'hy',era:'北宋 · 开封府',who:'包青天',ti:'门没关上',L:['你偷学飞签那天，开封府的门一直开到天黑。',['历飞雨','一个卖饼的，值得你坐到这会儿？'],['包青天','我明天还坐这儿。她明天得出摊。']]},\n"+
  "  {id:'bridge120',era:'三国 · 当阳桥',who:'张飞',ti:'小声点',L:['追兵退了。张飞弯下腰，蹑手蹑脚走过翻修的桥。',['历飞雨','刚才那声吼呢？'],['张飞','车里那娃娃，好容易才哄睡。']]},\n"+
  "  {id:'well120',era:'大汉 · 大漠',who:'霍去病',ti:'来回',L:[['历飞雨','我先到的，怎么还算我输？'],['霍去病','你那袋水只够跑过去。'],['历飞雨','那你怎么回来的？'],['霍去病','我带了两袋。另一袋给你了。']]},\n"+
  "  {id:'ink120',era:'东晋 · 兰亭',who:'王羲之',ti:'最后一捺',L:['写到第二十一个永字，你手里的剑终于停住了。',['王羲之','这次怎么停住的？'],['历飞雨','再往前一寸，就得赔你的桌子了。']]}," );
 one("['张飞','hy']","['张飞','bridge120'],['霍去病','well120'],['王羲之','ink120']");
 one('谁拽着他的袖子，谁就跟着一起掉过去。所以他惹的麻烦，总是一次来两个。','每到一个地方，他都得重新找吃的。上回赊的账，想还也找不到铺子了。');
 one('包青天和张飞两个打一个','车里那娃娃，好容易才哄睡');
 one("const M=MEMS.find(m=>m.id==='hy');const newMem=memAdd('hy');","const memory120=['gj','zwj','fqy'][routeK()]||'hy';const M=MEMS.find(m=>m.id===memory120);const newMem=memAdd(memory120);");
 one("signal(b,'小石送来护心甲')","signal(b,'岩甲娃送来护心甲')");
 one("need:['dy'],hint:'想起花木兰'","need:['ink120'],hint:'想起王羲之'");
 one("need:['lhc'],hint:'想起李白'","hint:'借命大法'");
 one("need:['fqy'],hint:'在江湖旧梦里想起达摩'","need:['lhc'],hint:'在江湖旧梦里想起李白'");
 one("title:'旗舰值多少钱',f:10,last:13,d:'护甲 +1'","title:'旗舰值多少钱',f:10,last:13,d:'护甲 +2'");
 one("if(R('seat77_iron'))S.armor+=1;","if(R('seat77_iron'))S.armor+=2;");
 one("title:'救出培养舱里的幼兽',f:26,last:32,d:'每秒回复 0.15 点生命'","title:'救出培养舱里的幼兽',f:26,last:32,d:'每秒回复 0.25 点生命'");
 one("if(R('seat77_skin'))S.regen+=.15;","if(R('seat77_skin'))S.regen+=.25;");
 one("title:'隔壁那封九百年前的信',f:30,last:33,d:'移动速度 +4%'","title:'隔壁那封九百年前的信',f:30,last:33,d:'移动速度 +6%'");
 one("if(R('seat77_map'))S.speed*=1.04;","if(R('seat77_map'))S.speed*=1.06;");
 one("#tale77 .go77:first-child{","#tale77 .go77{");
 one("你有最后一块遮光布，记者出 30 晶石买它。","记者盯着你手里的黑布。「借我遮一下镜头，拍完照就还，付你三十。」");
 one("['卖给记者','记者付了钱，借黑布遮光，拍清了井壁上的旧照。']","['借记者拍下证据','记者拍清了井壁上的旧照，付了钱，又替孩子把布钉在井口。']");
 one("老人认出了父亲的字。「寄信时，我们相隔九万光年。」","老人认出了父亲的字。「我进休眠舱那天，他说信比我先到。」");
 one("{t:'顺手牵走他那匹铜马',...relicReward('shenghuo')}","{t:'贴着剑锋换位，让他扑空',...Road113.practice('speed',7,'returnStep')}");
 one("{t:'把井绳接长，给马群打水',...Road113.practice('armor',2,'tonic')}","{t:'拿水袋换他鞍上那匹小铜马',...relicReward('shenghuo')}");
 one("yanjia0:'「等我打好这副甲！」'","yanjia0:'岩甲娃会在第二幕送来护心甲'");
 one("他背上还捆着一把荆条，说是要去给人赔不是。","城门后堆满了荆条，兵卒正把它们扎成拒马。");
 one("接过他背上那捆荆条","接过荆条，替他守住门洞");
 one("北宋 · 五台山下","北宋 · 汴京菜园");
 one("柜台里坐着个满头白发的历飞雨。「借吧。反正还钱的总是我。」他把账本翻到最后一页。你已经签过七次了。","当铺对着你照了一下，柜台上投出一个白发苍苍的你。「本钱只借一天，利息能算七十年。」影子朝你挤眼。「还钱的又不是你。」");
 one("opt('再签一次'","opt('签了，先借一回'");
 one("老人叹了口气。「第八次。」","机器吐出一张欠条。影子又白了两根眉毛。");
 one("击败账本里爬出的自己","击败当铺投出的追债人");
 one("opt('今天我来还'","opt('只买药，不赊账'");
 one("老人拿回了第一个十年。","掌柜找了半天，才在柜台底下翻出一盒没写利息的药。");
 one("你打了一套拳。镜子里的你多打了一式，还嫌弃地摇了摇头。「这招，明年你才学得会。」","陪练镜录完你的拳，自己推演出最后一招。镜子里的你嫌弃地摇了摇头。「照你这么练，明年才能打出来。」");
 one("years:['dream','明天的我','一封来自明日的战报'","years:['dream','还没打就输了','庄家忘了收起底稿'");
 one("一张明天的战报掉在你脚边。","庄家在散发明天的战报。");
 one("翻到背面，赔率一赔八。落款是你自己。","翻到背面，赔率一赔八。连补刀的人站在哪儿都标出来了。");
 one("锁被打开了一半。锁上的印记，是一道光。","禁援令和拍卖单上，盖着同一道光印。");
 one("黑匣子最后一段被加密。加密印记：一道光。","护航舰令末尾的印记，是一道光。");
 one("光？一个四阶舰长，用不起这种锁。","光？四阶舰长可没资格盖这个章。");
 one("三阶选手携带四阶军用黑匣子，判定：违禁品。","三阶选手私存四阶军令，判定：违规。");
 one("违禁？里面装的是你们上头的命令，当然违禁。","你们上头能下这道命令，我连抄一份都不行？");
 one("这里有黑匣子的密钥……要不要试一试？","读卡器里有同一份命令，谁签的都记着！");
 one("把卵壳捏碎","教他几步保命的身法");
 one("卵壳碎了，里面飘出一缕奇怪的信号，被你一掌拍散。小石哭了半天。","小石把你教的脚印描在了壳上。");
 one("小石（门后）","小石（门口）");
 one("6:'赤曜一掌拍下，你从他手指缝里偷来一星火。',7:'火种过了禁门。打败岳无疆，再替他打开五道锁。'","6:run.flags.voyage116?.jobs?.tower99_borrow?'从练功房带出来的青火，还在袖口跳。':'赤曜封了渡口。船夫却还留着一条船。',7:run.flags.voyage116?.jobs?.tower99_ferry?'火种过了禁门。只剩岳无疆和他身上的五道锁。':'渡口被甩在身后。山顶上，岳无疆还在等。'");
 one("3:'四百多年前，地球早就够格晋阶。是白昼亲笔划掉了它。'","3:o.id==='archive'?'四百多年前，地球就够格晋阶。有人把那个准字划掉了。':'擂台底下全是旧卷宗。封皮印着你熟悉的地球。'");
 one("2:'盲拳师教你的第一件事，是别被太阳晃了眼。'","2:o.id==='shade'?'盲拳师说，别被太阳晃了眼。':'你从三轮太阳底下走了出来。'");
 one("yanjia0:'岩甲娃会在第二幕送来护心甲'","yanjia0:(o.d.includes('商队八折')?'商队八折 · ':'')+'岩甲娃第二幕送来护心甲',a2press2:'本幕商队八五折',a2cage1:'下场非首领战小怪减少',tea1:'商队八折'");
 if(/Voyage116\.offer|Hands116|SCENES116|class="play116|包青天 · 张飞|霍去病 · 裴旻|达摩 · 王羲之/.test(js))throw Error('V120.2 stale scene');
 return js
};
