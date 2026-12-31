// ================= V127：选项牌上画的，就是它说的那件事 =================
// 给武功、给遗物的牌画那门武功、那件遗物（在 40-ui.js 里认）。别的选项以前只看一个字猜图，猜不着就画问号。
// 现在 own 一条一条写明，by 按得到的好处兜底（老存档里能偷的天赋也走这里）。
const Option127=(()=>{
 const own={
  // 江湖旧梦：每人三条。头两条多半给武功遗物，练满了、已经有了的时候才用到这里
  '接过酒碗，一饮而尽':'wine-bottle','“兄弟，你那杆枪借我看看。”':'spear-feather','跑在白马前面，替他开路':'horse-head',
  '喝！顺便把剑招记下':'broadsword','把葫芦收好，留着路上喝':'sake-bottle','让他往剑鞘里灌酒':'wine-bottle',
  '和他一起吼，替牛车争口气':'shouting','抬车轮，叫车夫把缰绳甩过来':'spinning-wheel','扛起最后一块桥板，护人过河':'wood-beam',
  '照他的手法，把令签送回去':'gavel','跳下梁，护送老妇人进堂':'radial-balance','跟着那枚令签，追出衙门':'footsteps',
  '硬接这一剑，记住剑路':'broadsword','后退，顺手捡起地上那条红绸':'spinning-ribbons','跟着红绸学躲剑':'ribbon',
  '回去接人，学他换气的法子':'life-buoy','拿水袋换他鞍上那匹小铜马':'horse-head','让出坐骑，徒步跑完这趟':'run',
  '借剑试一次，记住归鞘的角度':'scabbard','不接剑，去追那匹马':'horse-head','借着马蹄扬起的沙，反手弹剑':'winged-sword',
  '再追一夜，偷她的步法':'footsteps','算了，顺走她掉下的钱袋':'swap-bag','倒穿她的靴子，骗过追兵':'walking-boot',
  '陪他守城，学他的棍法':'bo','接过荆条，替他守住门洞':'r-ruanwei','扎一排荆棘，等骑兵撞上来':'thrown-daggers',
  '学他那一指，替他清掉碎石':'pointing','挪个位置，坐到天亮':'meditation','背对山壁，听声闪开碎石':'stone-pile',
  '把剑当笔，再写一遍':'quill-ink','放下剑，替他磨一砚墨':'pestle-mortar','用衣袖接住那滴墨':'water-drop',
  '推他一把':'open-palm','讨一杯武当的茶':'teapot','学他怎么把茶端稳':'radial-balance',
  '反过来借他的':'vortex','甩开他，顺走桌上的金杯':'trophy','借他一口气，算上利息':'abacus','借他半条命，收三回利息':'abacus',
  '陪他喝一夜酒':'beer-stein','接过他递来的大戟':'halberd','把酒坛踢进敌阵':'wine-bottle',
  '学他怎么把人收服':'folded-paper','什么也不学，陪他喝到天亮':'wine-bottle','撂倒他，再扶他起来':'shaking-hands',
  '站着不动，看清他这一抓':'claw-slashes','悄悄退走，捡起他掉下的钱袋':'swap-bag','跟着影子贴身走':'shadow-follower',
  '接着偷，偷他的飞剑归鞘':'scabbard','贴着剑锋换位，让他扑空':'shadow-follower','试一回万剑开道':'crossed-swords',
  '守到天亮，记下他留下的那一抓':'claw-slashes','把孩子护在身后，一步不退':'checked-shield','趁黑割断追兵的弓弦':'bow-arrow',
  '跟着她学扑朔迷离步':'footsteps','照着石壁学百川诀':'waves','在石壁前练百次折返':'run',
  '沿着手印走一遍掌法':'open-palm','不看了，醒来打架':'fist','这回，我自己拆自己的招':'mirror-mirror','倒着走一遍，找出破绽':'anticlockwise-rotation',
  // 打坐、行囊、天骄战、降将
  '留药':'covered-jar','磨步':'boot-prints','演武':'mailed-fist','雪山里冻出来的筋骨':'biceps','疾步 · 移速 +6%':'walking-boot',
  '洗髓':'heart-plus','磨锋':'broadsword','调息':'meditation','现在就交给巡审官':'gavel',
  // 宝箱和祭坛
  '直接打开':'open-treasure-chest','撬下箱盖，做一面盾':'crowbar','花 40 晶石请禾二丫来开':'shaking-hands','照着箱盖上的剑痕练一遍':'broadsword',
  '献血，在掌心烙下符文':'blood','献上 50 晶石':'crystal-cluster','一扳手砸了它':'spanner','留一盏灯给后来的人':'lantern-flame',
  // 第五幕，每一战之前
  '给扳手装簧片':'spanner','把铜片缝进袖口':'sewing-needle','拿钢索做一副飞爪':'lasso',
  '放赫隆打赌的原声':'sound-waves','让船上的人自己说':'microphone','我上去，给他们看枪口':'crosshair',
  '开铁匠那间，拆门':'anvil','先接出医馆的人':'medical-pack','钻进送饭口，反着开':'bowl-of-rice',
  '沿着裂纹一掌劈下去':'open-palm','我托着石板，你们走':'biceps','顺着回声找通风口':'sound-waves',
  '给帝无咎看神钉的落点':'bullseye','把城底的支点发给矿工':'mining','把逃生航线发给船队':'compass',
  '挂上撞角，走正门':'rhinoceros-horn','拆下舱门护住驾驶室':'exit-door','关掉引擎，借敌舰的尾流':'rocket-thruster',
  '「替我数着，看他能挨几拳。」':'fist','「八块钱收好，等我回来吃面。」':'coins','「别断线，让大家都听听。」':'radio-tower'
 };
 const gain=[
  [/不会被拉扯|被控制/,'rock'],[/黑洞|重力井|裂隙|吸过来|吞掉/,'vortex'],[/天雷|闪电/,'lightning-trio'],[/手雷|追踪雷|连环炸|爆炸|炸开/,'time-bomb'],
  [/毒雾|毒池|中毒/,'poison-gas'],[/抗毒/,'covered-jar'],[/陨石/,'burning-meteor'],[/耀斑/,'sun'],[/岩浆|片火/,'burning-dot'],[/寒|冰|冻住/,'snowflake-2'],
  [/倒戈|号令/,'evil-minion'],[/献祭/,'sword-altar'],[/分身|身影|影子|星影/,'shadow-follower'],[/瞬移|连闪/,'cloak'],[/换位/,'cycle'],[/导弹/,'rocket-thruster'],[/轨道炮|浮游炮/,'satellite'],
  [/星核|卫星/,'planet-core'],[/回旋刃/,'crescent-blade'],[/反震|尖刺装甲/,'r-ruanwei'],[/地刺|裂地|震地|反击/,'stone-pile'],[/万箭/,'bow-arrow'],[/剑气|剑光|连砍|砍伤/,'crossed-swords'],
  [/号角/,'hunting-horn'],[/魔音/,'sound-waves'],[/尖啸|嘲讽/,'shouting'],[/锁住/,'andromeda-chain'],[/关在/,'bird-cage'],[/眩晕/,'light-bulb'],[/减速|变慢/,'slow-blob'],[/冲锋|突进/,'rhinoceros-horn'],
  [/护盾|护心镜/,'checked-shield'],[/晶石/,'coins'],[/复活|致命伤/,'heart-plus'],[/变成生命|的血|每杀一个敌人回/,'blood'],[/换气|回复|时回|[每]秒回/,'heart-beats'],[/生命上限|最大生命/,'heart-plus'],
  [/低于 30% 的敌人|狙杀|对强敌/,'bullseye'],[/受伤|受到(的)?伤害 -|不掉血|护甲/,'chest-armor'],[/敌人受到伤害/,'aura'],[/暴击/,'bullseye'],[/移速|闪避|冲刺/,'walking-boot'],[/冷却|出招快/,'pocket-watch'],[/范围/,'crosshair'],[/伤害/,'fist']
 ];
 const by=t=>{for(const [r,n] of gain)if(r.test(t))return n;return null};
 return {own,by}
})();
