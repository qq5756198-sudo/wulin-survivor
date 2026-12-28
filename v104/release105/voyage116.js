// V116 归舱与旅途。三条主线依旧由首战结算抽取，试玩使用独立的内存存档。
const Voyage116=(()=>{
 const book=/*SCENES116*/{};
 const fresh=()=>({heard:{},journal:[],road:{},jobs:{},done:{},seats:{},borrow:null});
 const data=()=>run.flags.voyage116||(run.flags.voyage116=fresh());
 const note=(t,s)=>{const j=data().journal;j.unshift([t,String(s||'').slice(0,144)]);if(j.length>32)j.pop()};
 const face=k=>'./art105/face/'+k+'.webp';
 const pic=(root,sel,path)=>{const img=root.querySelector(sel);if(img)Art105.load(img,path)};
 const cast=[
  ['禾二丫','船主 · 比武令','erya','她把比武令压在账本下，伸手来抢你手里的扳手。',[
   ['我在你船上干了多久？','禾二丫　整三年。头一天你把货舱门卸了，说想看看锁是怎么开的。','历飞雨　我后来装回去了。','禾二丫　对，装在了外头。我在里面过了一夜。'],
   ['扳手还给你？','禾二丫　我爹那把？你拿着吧。你刚上船时连自己家在哪儿都不知道，就认得它。','历飞雨　拿着它，我就记得下一步怎么出手。','禾二丫　行。下次别拿它给我剥核桃。'],
   ['押上所有的船，你不怕？','禾二丫　怕。所以你得活着回来，替我搬完这船货。','历飞雨　算加班吗？','禾二丫　算。你问我第三次了。']
  ]],
  ['地球代表团长','旧档案 · 雪山','tuan','团长摊开一张发黄的拓片。上面那人和你一样，左手虎口有道疤。',[
   ['这张悬赏令画的是我？','地球代表团长　武林各派联名通缉，外号天魔。你偷了他们多少门武功？','历飞雨　我看一遍就会。他们偏爱当着我的面打。','地球代表团长　那人家怎么少了三本秘籍？','历飞雨　……有三招没看清。'],
   ['为什么写着四百一十二年前？','地球代表团长　那年雪山落了火。几十个门派上山，到山脚时，通缉令还贴着。','历飞雨　后来呢？','地球代表团长　后来他们把赏金凑起来，找你。悬赏令上「捉拿」改成了「寻人」。'],
   ['地球第一的名牌呢？','地球代表团长　给你留着？','历飞雨　名牌写的谁？','地球代表团长　陆行舟。','历飞雨　那就别改了。给我另写张。搬货的，历飞雨。']
  ]],
  ['陆行舟','赛前留影 · 未播出','lu','留影停在他提笔之前。画面角落里，你正蹲在地上修一把椅子。',[
   ['他为什么看着我的手？','陆行舟　师傅，往左半寸。','历飞雨　螺丝往左就松了。','陆行舟　我说你的掌。刚才你接了我三招，椅子上的灰都没掉。','历飞雨　小声点。船主以为我只会搬货。'],
   ['重看签字前的十秒','陆行舟　借我个橘子。','历飞雨　你不怕死？','陆行舟　怕得要命。可我刚跟小石说，剥完这个我就回来。','画面里，陆行舟把剥了一半的橘子放进孩子手里。'],
   ['播放没播完的报名','陆行舟　地球，陆行舟。','画外音　行了，录好了。','陆行舟　等等，再录一个。替补也得报名。','历飞雨　地球，历飞雨。工钱另算啊。']
  ]],
  ['小石','橘子 · 玉蝉','xiaoshi','小石往你身边挪了挪，给你留出半个空箱子。',[
   ['想看看这只蝉吗？','小石　它怎么不叫？','历飞雨　它上次一叫，我端着一碗面从战国跑到了好几百年以后。','小石　那面凉了吧？','历飞雨　没凉。卖面的人找不着了。'],
   ['我以前也来过这儿吗？','小石　你怎么知道我要问这个？','历飞雨　我梦见过这艘船掉下去。好几回。','小石　那下一回，你早点叫醒我。我也能帮忙。'],
   ['那几枚硬币呢？','小石　留着请你吃面。妈妈问我，你姓什么？','历飞雨　姓历。','小石　她还问，你要不要葱？','历飞雨　要。多放点。']
  ]]
 ];
 function press(e,fn){if(e.repeat)return;if(e.code==='Escape'){e.preventDefault();fn()}else if(e.code==='Enter'||e.code==='Space'){e.preventDefault();const b=e.target?.closest?.('button');if(b&&b.isConnected)b.click()}}
 function home(done,who=-1,topic=-1){
  const owner=run,f=data(),person=cast[who],heard=f.heard;
  battle=null;state='story';clearUI();
  const has=(i,j)=>!!heard[i+'-'+j],count=i=>cast[i][4].filter((_,j)=>has(i,j)).length;
  const links=cast.map(([n,r],i)=>'<button class="crew116" data-who="'+i+'"><img alt=""><span><b>'+n+'</b><em>'+r+'</em><small>'+count(i)+' / 3</small></span></button>').join('');
  let panel='';
  if(person){
   const [n,r,k,desc,topics]=person,q=topics[topic];
   panel='<div class="talk116"><div class="bust116"><img alt="'+n+'"></div><article><small>'+r+'</small><h2>'+n+'</h2>'+
    (q?q.slice(1).map(s=>{const at=s.indexOf('　');return at>0?'<p><b>'+s.slice(0,at)+'</b>　'+s.slice(at+1)+'</p>':'<p class="aside116">'+s+'</p>'}).join(''):'<p>'+desc+'</p>')+
    '<div class="topics116">'+topics.map(([t],i)=>'<button data-topic="'+i+'" aria-pressed="'+(i===topic)+'">'+(has(who,i)?'✓　':'›　')+t+'</button>').join('')+'</div></article></div>'
  }else panel='<div class="crewrow116">'+links+'</div>';
  const v=setUI('<section class="dock116"><img class="bg116" alt=""><header><div><small>首战之后　／　禾星商船</small><h2>'+(person?'船舱旧话':'回舱，歇一会儿')+'</h2></div><span>'+(person?'':'想跟谁聊聊？随时可以出发。')+'</span></header>'+panel+
    '<footer>'+(person?'<button id="back116">‹ 回到船舱</button>':'')+(demo116?'<button id="try116">奇遇演练</button><button id="faces116">看立绘</button>':'')+'<button class="gold116" id="go116">继续上路　›</button></footer></section>','port116');
  pic(v,'.bg116','./art105/intro115/crew.webp');
  const valid=()=>owner===run&&UI.firstElementChild===v;
  if(!person)for(const b of v.querySelectorAll('[data-who]')){const i=+b.dataset.who;pic(b,'img',face(cast[i][2]));b.onclick=()=>{if(valid())home(done,i)}}
  else{
   pic(v,'.bust116 img',face(person[2]));
   for(const b of v.querySelectorAll('[data-topic]'))b.onclick=()=>{
    if(!valid())return;const i=+b.dataset.topic;
    heard[who+'-'+i]=1;if(!demo116)Save97.checkpoint(true);home(done,who,i)
   };
   v.querySelector('#back116').onclick=()=>{if(valid())home(done)}
  }
  if(demo116){v.querySelector('#try116').onclick=demoMenu;v.querySelector('#faces116').onclick=()=>gallery(0)}
  const leave=()=>{if(!valid())return;f.home=true;clearUI();if(!demo116)Save97.checkpoint(true);done()};
  v.querySelector('#go116').onclick=leave;
  uiKey=e=>press(e,()=>person?home(done):leave())
 }
 // 招式只占一个位置。首次冲刺施展，试炼、失败重试和临时分身不扣次数。
 const arts={
  鼓:['回声','震伤起步处的敌人'],影:['借势','接下来 1.8 秒必暴击'],铜:['护心','多 1.2 秒无敌'],
  步:['踏空','这次冲刺立刻冷却'],线:['断流','清掉身边的普通飞弹'],锁:['破阵','对最近的敌人打出一记重击'],
  秤:['回气','回复 8% 生命，满血则获得 1 秒无敌'],锤:['震山','向前方打出一记范围重锤']
 };
 const held=k=>'下一战首次冲刺 · '+arts[k][0]+'　'+arts[k][1];
 function enter(b){
  const f=run?.flags?.voyage116;if(!b||b.trial88||!f?.borrow||b.art116)return;
  b.art116={k:f.borrow}
 }
 function settle(b){
  if(!b?.won||b.dead||b.trial88||!b.art116||b.art116.settled)return;
  b.art116.settled=true;if(b.art116.used&&data().borrow===b.art116.k)data().borrow=null
 }
 function dash(b,p){
  const q=b.art116;if(!q||q.used||b.won||b.trial88)return;
  q.used=true;
  const x=p.x,y=p.y;
  function burst(u,v,r,c,m){b.flashes.push({x:u,y:v,r,col:c,life:.23,max:.23});tAoE(u,v,r,tPD()*m,c,false)}
  switch(q.k){
   case '鼓':burst(x,y,155,'#ffa95a',1.7);break;
   case '影':b.pcT=Math.max(b.pcT||0,b.time+1.8);break;
   case '铜':p.inv+=1.2;break;
   case '步':p.dashCd=0;break;
   case '线':for(let i=b.ebul.length-1;i>=0;i--){const t=b.ebul[i];if((t.r||0)<=10&&(t.x-x)**2+(t.y-y)**2<210*210)b.ebul.splice(i,1)}
    b.flashes.push({x,y,r:210,col:'#80e8dd',life:.22,max:.22});break;
   case '锁':{let d=Infinity,z=null;for(const t of b.enemies||[]){const r=(t.x-x)**2+(t.y-y)**2;if(!t.dead&&r<d){d=r;z=t}}
    if(z)burst(z.x,z.y,68,'#ffe297',2.6);else burst(x,y,155,'#ffe297',1.5);break}
   case '秤':if(run.hp>=S.maxHp)p.inv+=1;else healReward112(.08);break;
   case '锤':burst(x+95*p.ddx,y+95*p.ddy,117,'#ffa071',2);break
  }
 }
 function flags(){
  const f=run?.flags?.voyage116;if(!f)return '';
  const rows=[];
  if(f.borrow)rows.push(held(f.borrow));
  if(f.pending)rows.push('第 '+f.pending.due+' 层收到回信 · '+titles[f.pending.id]);
  if(f.epilogue)rows.push(f.epilogue);
  return rows.map(r=>'<div class="flagline">'+esc(r)+'</div>').join('')+(f.journal.length?'<details class="road113 journal116"><summary>船上见闻 · '+f.journal.length+'</summary>'+f.journal.map(([a,b])=>'<div><b>'+esc(a)+'</b>　'+esc(b)+'</div>').join('')+'</details>':'')
 }
 // 三个普通开局，各有独立的二、三回。后两回在过层后送到，不占地图原有节点。
 const titles={sprout:'汤锅里有人喊救命',kitchen:'一间不卖蘑菇的汤铺',fugitive:'另一个历飞雨',bench:'两个贼对一张欠条',lantern:'十九号，别回头',dawn:'你给谁留了灯'};
 const beginnings={mushroom:'sprout',bounty:'fugitive',refugee:'lantern'};
 const nextId={sprout:'kitchen',fugitive:'bench',lantern:'dawn'};
 const openers=Object.keys(beginnings);
 function first(pool){
  if(run.act!==1||gF()>6||data().begun)return null;
  const candidates=pool.filter(q=>openers.includes(q.id));return candidates.length&&(gF()>=5||Math.random()<.62)?pick(candidates):null
 }
 const pay=(t,k,n,line)=>{const a=Road113.plan(k,n);return {t,d:a.d,lane:a.lane,tag:a.tag,r:()=>{a.a();return line}}};
 function episode(id){
  const f=data(),j=f.jobs,invite=j.mushroom||'',kind=j.sprout||'',law=j.fugitive||'',rescue=j.lantern||'';
  const scripts={
   sprout:()=>[(/种/.test(invite)?'花盆里钻出一排举勺子的小家伙。':/认路/.test(invite)?'你教过路的蘑菇领来了一整队小厨子。':'你刚喝完汤，隔壁锅里就伸出一只手，递给你账单。')+'「我们是厨子！老板把汤和做汤的一起卖了。」大婶抄起锅盖就走，她也刚知道。','mushroom',[
    pay('趁换班，把它们藏进饭盒','silk',2,'饭盒里传出一声「借过」。最后一个小厨子挤进来，没忘记把葱带上。'),
    pay('把厨房搬到拍卖台，当众开火','fire',1,'老板喊了三次底价，客人只问一件事。「这个汤，能续吗？」')]],
   kitchen:()=>[/饭盒/.test(kind)?'第二天，二丫打不开饭盒了。里面装了个小铺面，连门口排队的客人都没落下。小厨子问你，第一锅送哪儿？':'拍卖台改成了灶台。老板跑了，留下满墙的卖身契。小厨子给你留了第一碗，问剩下的怎么办。','bento',[
    pay('给伤员送汤，碗不用还','tonic',3,'后来船上的病号都多了只碗。碗底刻着小厨子给自己取的名字。'),
    pay('给看守也送一碗，借钥匙开牢门','surge',1,'看守没说话。喝完那碗，碗底留下了一串钥匙。')]],
   fugitive:()=>[(/假人/.test(j.bounty)?'假人被退了回来，肚子里还藏着个小贼。':/翻倍/.test(j.bounty)?'赏金真翻了倍。榜上多了个和你同名的小贼。':'牢头说你刚才已经来过一次。拎出来一看，竟是个瘦小子。')+'「冒用天魔的名字能吓跑收债人。我娘治病的钱，都还了三回了。」','bounty',[
    pay('教他把扳手抡得像一点','edge',2,'他练了二十遍，先问你，下次收债人带刀怎么办。你又留下来教了一遍。'),
    pay('我当人质，你去偷账本','rush',1,'他抱着账本回来，捎带把牢头的午饭也偷了。「师父，吃不吃？」')]],
   bench:()=>[(/教他/.test(law)?'收债人一看见两把扳手，吓得把账本撂在门口。':'账本夹层里有两沓盖过印的收据。')+'每还一笔，名字就换个写法，债又从头算。小贼把火折子递给你。「娘说，这条街上家家都有一本。」','puppets',[
    pay('借天魔的名，给整条街开收据','counter',2,'「天魔已收讫。」你盖了两百次手印。小贼把最后一张给了自己。'),
    pay('把账本印成戏票，让家家都来看','page',2,'唱到第三场，台底下的收债人已经背得出自己的词了。')]],
   lantern:()=>[(/航标/.test(j.refugee)?'沿着你接的灯，第二艘难民船也找到了家。':/引擎/.test(j.refugee)?'你修好的引擎又响了。十九号把船开回了封锁线。':'十九号拿你的晶石买了一大捆缆绳，又折了回去。')+'尾舱一直在闪。「我爸还在后面。」前头没油了，后头还有人。','refugee',[
    pay('把我们的船横过来，挡探照灯','counter',2,'整条航道黑了一瞬。听不见引擎，只听见缆绳一点点绷紧。'),
    pay('全船开灯，冒充巡逻舰带路','thunder',2,'巡逻队冲你敬了个礼。二丫憋到拐过弯才敢笑。')]],
   dawn:()=>[(/横/.test(rescue)?'黑暗里拖出来的那条船，比十九号大了十倍。':'巡逻队送你一路，临走还替你开了闸。')+'父亲从救生舱挤出来，先扯起孩子的耳朵，接着抱了他很久。天亮前，还能跑最后一趟。','warship',[
    pay('带熟路的人回去，专接落单的','silk',3,'船回港，乘客一个也没少。孩子那支手电却留在了海上。'),
    pay('把船灯拆给小船，让他们自己开','blood',3,'港口问有几艘船回来。十九号数了两回都没数清，干脆把窗户打开了。')]]
  };
  const [text,art,opts]=scripts[id]();
  return {id,t:titles[id],text,art,make:()=>opts}
 }
 function due(){
  const p=run?.flags?.voyage116?.pending;
  if(!p||p.due>gF()||run.act>3||!run.pos||state==='over'||!titles[p.id])return false;
  return true
 }
 function mail(){
  const p=data().pending;delete data().pending;
  Quest88.show(showMap,episode(p.id))
 }
 // 同一局跨幕回访，按此前是留下物证还是交给别人的实际决定分流。
 const revisit={
  tower99_shade:['day','盲拳师替孩子们撑着你送的遮光布。','记者把井壁的旧照寄给了盲拳师。他用指尖摸过照片。'],
  tower99_forge:['iron','老铁匠认出你收的铁屑。「那是我家的门，右边还有个钉眼。」','老铁匠把旗舰的估价单贴上墙，旁边挂着一把标价更高的锤子。'],
  tower99_lamp:['rain','你带来的雨滴又动了。这一次，声音是从外面传进来的。','送过录音的家属都来了，岸上挤满了举手电的人。'],
  tower99_bridge:['skin','一只幼兽从你脚边钻过去。你认出了它蜕皮留下的那道白印。','搬展柜的货队在桥头等你。他们把展柜拆成了桥板。'],
  tower99_archive:['map','你把老邮差的星图摊开。九百年前的邮路，穿过这间密室。','老人收到的回信上，邮戳就是这间密室的门牌。']
 };
 const finalWord={
  kitchen:['我吃过那家汤铺的面。掌勺的还得踩着两张凳子。','门口的看守把钥匙留下后，自己也去端盘子了。'],
  bench:['我娘总说欠天魔一笔债。我叫她把那张收据翻过来。背面写着「两清」。','今晚演《两个天魔》，孩子们都抢着演拿扳手的那个。'],
  dawn:['我认得这条路。前面那盏小灯，是我儿子留的。','你们那年拆下来的船灯，现在还在我船头。']
 };
 function conclude(id,o,i,response){
  const f=data();f.jobs[id]=o.t;
  let tail='',story=typeof response==='string'&&response.length<150?response:'';
  if(beginnings[id]&&!f.begun&&run.act<=2){f.begun=id;f.pending={id:beginnings[id],due:gF()+2}}
  else if(nextId[id])f.pending={id:nextId[id],due:gF()+2};
  else if(finalWord[id]){f.ending=finalWord[id][i];f.endingId=id}
  if(f.pending&&(id===f.begun||nextId[id]))tail=(demo116?'下一回':'第 '+f.pending.due+' 层回信')+' · '+titles[f.pending.id];
  if(/\d+%|[+-]\d|[0-9] (?:晶石|点|生命)|身上没有变化|无事发生|无变化/.test(story)){
   const first=story.match(/^([^\d+\-]{5,70}?[。！？])/);story=first?first[1]:''
  }
  const wrote=responses[id]?.[i]||voices[o.t];
  if(wrote&&!id.startsWith('tower99_'))story=wrote;
  note(o.t,story||o.d);return {story,tail}
 }
 const voices={
  '答应抽血，留下探针':'探针在你胳膊上找了半天，嘀咕了一声「血管怎么还会躲？」',
  '反过来抽它一管':'万相人第一次知道，针管从这头看，格外粗。',
  '拆开它，学它怎么瞄准':'你盯着它的准星。它盯着你手里的扳手。最后它先眨了眼。',
  '拆下警报器当雷管':'警报器沉默了。博士也沉默了。「你知道咱俩离它有多近吗？」',
  '整舱寄回商队':'二丫回了四个大字。「运费到付？」',
  '收他们的引航费':'舰长给你转了钱，附言「把直播关了」。',
  '等他们贴近再超船':'对面还举着酒杯。你已经伸手替他把杯里的冰拿走了。',
  '签一半，先拿定金':'「历先生，名呢？」你把笔往桌上一搁。「尾款呢？」',
  '踩着合同借力':'一脚飞出会场。那份合同跟着追了你半条街。',
  '把手印按在传单背面':'背面印着招工启事。教徒看了一眼，喊你明早来上工。',
  '先吃鸡腿':'团长盯着你，一声没吭。你把藏在盒盖下的那只夹进了他碗里。',
  '连饭盒塞给团长':'他一直说不饿。你回头的工夫，连盒盖都舔干净了。',
  '一人一半，拿饭盒育苗':'芽冒出来那天，三个大人围着饭盒蹲了半小时。',
  '负重练步':'你练完第一圈，脚印底下就渗出了泉水。',
  '卖读数，留下重力环':'「发票上写普通手镯。别叫我家船主看见。」',
  '等重力翻转，再出第一拳':'老头连人带凳子飘起来，还不忘伸手把假发按住。',
  '冲进风眼捡整块的':'二丫把锅扣在你头上。「捡归捡，命得带回来。」',
  '用袖口兜住碎晶':'一路走一路响。回去一抖，半船人都来借你的衣服。',
  '数清雨点之间的空隙':'晶石雨过去，你衣服上连个洞都没有。二丫气坏了。她的锅漏了。',
  '把空卵壳嵌进护腕':'手腕贴着薄壳。好一会儿，你还能感觉到那阵心跳。',
  '把它换成出港船票':'船票上写着一人一宠。你刚想回头，寄养员已经把卵抱走了。',
  '撕掉通缉令':'地上飘着半张你的脸。一个小孩捡起来，管你要了个签名。',
  '多添两个零':'老板一看价钱，先把自家铺子的大门锁上了。',
  '写上自己的名字':'柜台那头沉默了半天。「你是来领奖，还是来上班？」',
  '卖出牢房图':'买图的人把钱塞给你，第一句问的是「哪间能晒到太阳？」',
  '醒来':'你睁开眼。审讯官还没醒。你替他把门从外面带上了。',
  '把坐标交给裁判':'裁判把坐标看了三遍。「这地方我认识。我昨天刚在那儿丢了钱包。」',
  '修好船身':'修船匠把最后一颗螺丝留给你。「下次路过，拧紧点。」',
  '改造扳手':'你试着把螺丝拧紧。螺丝没事，门掉了。',
  '借床睡会儿':'「说好只睡一会儿的。你打呼噜，大伙儿以为引擎又好了。」',
  '给他签个名':'他把票根小心对折。「别写给我，写给我们工棚。」',
  '教他一招':'老头打不快。你放慢动作，又打了一遍。看台上，一排人跟着你学。',
  '让他坐到前排去':'他从前排看了一眼，又回去叫工友了。「真的看得见脸！」',
  '让他等着':'蓝金很守信用，一直数到十。你已经买好票，坐下来看他找人了。',
  '留下修靶，拆走弹簧':'二丫拿走了那根多余的弹簧。扳手第一次有了个不用手开的开关。',
  '先把药送出去':'镖师终于松了手。你摊开掌心，里面多了个小小的「收」字印。',
  '撬开闸门':'机甲自己退了出来。驾驶舱里，蓝金把那声「谢谢」练了三遍。'
 };
 const responses={
  mushroom:['大婶把锅往回收了收。隔壁汤锅里，有谁咳嗽了一声。','花盆走了两步，停下来，等你给它指路。','它从碗沿跳下去。路过你鞋尖的时候，轻轻拍了两下。'],
  bounty:['「犯人呢？」「我。」「抓他的人呢？」「还是我。」','第二天，画像旁边又钉了一颗钉子。','第三天，假人自己走回来了。'],
  yanjia:['小杂役摸了摸甲片上的裂口。「先别丢。等我打好了，给你穿。」','两个护航兵跑得飞快。小杂役躲在柜台后面，悄悄给你比了个大拇指。','镜头转过来，护航兵赶快把手从孩子的兜里抽了出来。'],
  sig1:['杂音底下，有人一遍遍报同一组坐标。','通讯器暗了。歌声听不见了。'],
  sig2:['铁匣上的指印，跟你的拇指严丝合缝。','你拔下最后一根线。舱里的灯从远到近，全灭了。'],
  sig3:['拳打到一半，不用再看了。剩下那几招，手自己记得。','纸一折起来，背面露出一行熟悉的字。「又忘了？别急。」']
 };
 function receipt(event,o,i,response,tip,go){
  const r=conclude(event.id,o,i,response);
  if(event.id.startsWith('tower99_')||!r.story&&!r.tail){
   go();if(state!=='battle')toast(tip);return
  }
  const owner=run;state='event';
  const v=setUI('<article class="slip116"><small>'+esc(event.t)+'</small><h2>'+esc(o.t)+'</h2><p>'+esc(r.story)+'</p><div class="gain116">'+esc(tip)+'</div>'+(r.tail?'<div class="next116">'+esc(r.tail)+'</div>':'')+'<button class="gold116" id="ok">继续　›</button></article>','port116');
  const b=v.querySelector('#ok');b.onclick=()=>{if(!b.disabled&&UI.firstElementChild===v&&owner===run){b.disabled=true;clearUI();go()}};
  uiKey=e=>{if(!e.repeat&&['Enter','Space','Escape'].includes(e.code)){e.preventDefault();b.click()}}
 }
 const replies={
  q10:['双镜头里，一个人倒下，另一个人从看台上站了起来。','只剩一只镜头。二丫在镜头旁粘了一小片折起来的镜子。','二丫对着镜头试了三遍。最后一句，她把你也叫进画里。'],
  q11:['卵壳上有扇蓝门，门边站着个比门还高的你。','你把步法踩给小石看。他用蜡笔把每个脚印描了下来。','你守着他睡了半个时辰。醒来，他把梦里的那辆车画在了壳上。'],
  q12:['等到最后一盏灯熄灭，暗格自己弹开了。','商人拿走零件。二丫把留有字迹的外壳塞进了口袋。','团长一夜没合眼，替十二张收据编好了号。'],
  q20:['贵宾肯付钱。二丫拿第一笔钱买回一整箱旧镜头。','管理员拿钱堵你的嘴。你把那袋钱倒在了直播桌上。','一排贵宾交了座位费。后排的孩子也有了自己的小板凳。'],
  q21:['小石把卵壳收好了。门的旁边多了一条小路。','小石拿到见面礼，第一件事是去买一整盒蓝蜡笔。','体检官说漏了嘴。「这门我天天走，怎么可能在画里？」'],
  q22:['同一个章，既盖在拍卖单上，也盖在救援拒绝书上。','零式把越线那一帧放得很大。犯规的人站在裁判席。','你刚闭上眼，机器在桌子底下悄悄吐出了第二份底稿。'],
  q30:['今晚，地球上第一次有人看到未经剪辑的那一掌。','二丫包好了你的伤口，自己扛起了转播球。','记分台上的屏幕同时亮起。被删掉的名字回来了。'],
  q31:['门是从里面推开的。先出来的孩子替后一个人扶住了门。','玻璃碎了。第一个跑回来的人脱下外衣，垫住地上的碎片。','医师摘下工牌刷开了门。他最后一个走。'],
  q32:['十二个人站了起来。书记员只好再添了十一把椅子。','二丫把副本塞进账本。她从没把一页纸折得这么小心。','十二张收据拍在一排。第一个买家悄悄摘下了胸前的贵宾牌。']
 };
 function routeText(a,k,ev){
  const f=data(),last=f.road['q'+(a-1)+k];
  let line=ev.text;
  if(last!=null){
   if(a===2&&k===0&&last===1)line='二丫粘的镜片里映出几张贵宾的脸。只剩一只镜头，他们还在偷看。二丫笑了。「收他们多少钱？」';
   else if(a===2&&k===1&&last===1)line='体检官要买小石的画。他盯的不是押运车，是你踩在门外的那串脚印。';
   else if(a===2&&k===2&&last===1)line='读卡器没认出空壳。二丫把外壳上的编号抄进查档单，屏幕居然亮了。开幕日的记录就在眼前。';
   else line=replies['q'+(a-1)+k][last]+' '+line;
  }
  if(last!=null)line+='　旧约 · '+Road113.plan(carry[k][last],1).d;
  return line
 }
 const carry=[['silk','counter','fire'],['thunder','edge','tonic'],['blood','rush','surge']];
 function route(a,k,ev){
  const f=data(),id='q'+a+k,last=f.road['q'+(a-1)+k];
  return Road113.route(a,k,ev.pool).map((o,i)=>{
   // 上一幕选的物件决定谁能帮忙，每路都有即时、保命和进攻三种回报。
   const extra=last==null?null:Road113.plan(carry[k][last],1);
   return {...o,r:()=>{
    if(f.road[id]!=null)return '';
    o.r();if(extra)extra.a();f.road[id]=i;const reply=replies[id][i];note(o.t,reply);
    if(a===3)f.epilogue=reply;
    return reply+'　'+o.d+(extra?'　旧约 · '+extra.d:'')
   }}
  }).filter(o=>!o.need||o.need())
 }
 function echo(key,array){
  const f=run?.flags?.voyage116;if(!f)return array;
  const lines=[];
  if(key==='shop'&&f.heard['3-2'])lines.push('历飞雨|多放点葱。我答应过一个孩子。');
  if(key==='no'&&f.ending)lines.push('观众|'+f.ending);
  if(key==='no'&&f.epilogue)lines.push('禾二丫|'+['那段录像，今天换地球播给他们看了。','小石画的那扇门，又有人从里面推开了。','还记得那十二张收据？现在每张后面都签满了名字。'][routeK()]);
  const at=2;return lines.length?[...array.slice(0,at),...lines,...array.slice(at)]:array
 }
 // 玩家可在同一张事件页内动手，原有选择、二次确认、音量和键盘控制保持不变。
 function offer(v,id,mode='',act){
  const row=book[id];if(!row||!v)return;
  const [type,title]=row,owner=run,f=data(),fn=mode==='act',key=id+'@'+gF();
  const parent=mode==='seat'?v.querySelector('.body77'):fn?v.querySelector('.sheet98 article'):mode==='black'?v.querySelector('#leave')?.parentNode:mode==='ambush'?v.querySelector('#ok')?.parentNode:v.querySelector('.ft105');
  if(!parent||!parent.insertBefore)return;
  const btn=document.createElement('button');btn.className='play116';btn.type='button';
  btn.textContent=(fn?'亲手 · ':'◇ ')+title;
  if(f.done[key]&&!fn){btn.disabled=true;btn.textContent='✓ '+title}
  parent.insertBefore(btn,fn?v.querySelector('.next98'):mode==='seat'?null:parent.firstChild||null);
  if(fn){const b=v.querySelector('.next98');b.classList.add('quick116');b.textContent='直接完成'}
  const ok=parent.querySelector('.ok105');if(ok?.disabled)ok.textContent='先选择';
  parent.classList.add('hasPlay116');
  btn.onclick=e=>{
   e?.stopPropagation?.();
   if(owner!==run||UI.firstElementChild!==v||v.classList.contains('done105')||btn.disabled||v.inert)return;
   play(id,v,btn,(take)=>{
    if(owner!==run||v!==UI.firstElementChild||btn.disabled)return;
    if(!fn){
     f.done[key]=1;
     if(take)f.borrow=type;
     note(title,row[2]);btn.disabled=true;btn.textContent='✓ '+(take?arts[type][0]+' · 已学':title)
    }
    if(act)act()
   },fn)
  }
 }
 function play(id,v,btn,accept,finalAction=false){
  const [type,title,reply]=book[id],f=data(),previous=uiKey;
  const layer=document.createElement('div');layer.className='layer port116 mini116';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',title);
  let g=Hands116.create(type),closed=false,step=REDUCED,cursor=0,start=performance.now(),frame=0,turn=0;
  const owner=run,live=()=>!closed&&owner===run&&v===UI.firstElementChild&&layer.isConnected;
  UI.appendChild(layer);v.inert=true;
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
  function close(take){
   if(!live())return;closed=true;stop();v.inert=false;layer.remove();uiKey=previous;
   if(take!==undefined)accept(take);
   if(v===UI.firstElementChild)(btn.disabled?v.querySelector('.ok105:not(:disabled),[data-i],button:not(:disabled)'):btn)?.focus?.({preventScroll:true})
  }
  const button=(k,t,cls='')=>'<button type="button" class="'+cls+'" data-act="'+k+'">'+esc(t)+'</button>';
  function beat(i){
   if(type!=='鼓'||muted||!AC)return;
   const hit=()=>tone(i===1?155:345,64,.115,i===1?.13:.075,'sine');
   hit();if(i===2)setTimeout(()=>{if(live())hit()},110)
  }
  function swing(now){
   if(!live())return;
   const pin=layer.querySelector('.pin116');if(!pin||step||g.won)return;
   const time=(now-start)/(g.misses>=2?1580:1120);
   cursor=Math.round(10*(1-Math.abs(time%2-1)));
   pin.style.left=(cursor+.5)*100/11+'%';frame=requestAnimationFrame(swing)
  }
  const symbols={影:'拆　招',鼓:'听　声',线:'接　线',步:'身　法',秤:'分　量',锁:'合　印',铜:'拓　印',锤:'力　道',印:'五　印',钱:'付　账'};
  function draw(focus){
   stop();turn++;const stamp=turn;
   const win=g.won,has=f.borrow,meter=type==='锤',cards=g.paint(),show=finalAction?'':held(type);
   const tiles=cards.map(({label,lit,dim,cur,desc},i)=>'<button class="tile116 '+(lit?'lit116 ':'')+(cur?'here116 ':'')+'" data-push="'+i+'" aria-label="'+(i+1)+' '+esc(desc||label)+'" '+(dim||g.peek?'disabled':'')+'>'+esc(label)+'</button>').join('');
   const scale=meter?'<div class="gauge116">'+cards.map(x=>'<i class="'+(x.lit?'lit116':'')+'"></i>').join('')+'<span class="pin116" style="left:'+((cursor+.5)*100/11)+'%"></span></div>':'';
   const hand=meter?(step?button('left','←'):'')+button('strike','落锤','gold116')+(step?button('right','→'):'')+button('slow',step?'自动移动':'逐格瞄准'):g.peek?button('start',type==='影'?'开始还招':'开始敲','gold116'):g.type==='鼓'||g.type==='影'?button('start','再看一次'):type==='步'?button('undo','退一步'):'';
   const width=type==='影'||type==='钱'?4:type==='印'?5:3;
   const stage='<p class="instruction116">'+g.rule+'</p><div role="status" class="status116">'+g.status()+'</div>'+
    (meter?scale:'<div class="board116" data-t="'+type+'" style="--n:'+width+'">'+tiles+'</div>')+
    '<div class="hint116" aria-live="polite">'+esc(g.hint||show)+'</div><footer>'+hand+button('back','先不做')+'</footer>';
   const reward='<div class="vignette116">'+esc(reply)+'</div>'+(finalAction?'':'<div class="gain116">'+esc(show)+'</div>')+
    (has&&!finalAction?'<p class="instruction116">当前只带一式　'+esc(held(has))+'</p>':'')+
    '<footer>'+(!finalAction&&has&&has!==type?button('leave','保留'+arts[has][0]):'')+button('yes',finalAction?'继续　›':has===type?'已记住 · 返回':has?'换成'+arts[type][0]:'记住这一式','gold116')+'</footer>';
   layer.innerHTML='<section class="boardBox116"><small>'+symbols[type]+'　／　'+(win?'事后':'亲手试试')+'</small><h2>'+esc(title)+'</h2>'+(win?reward:stage)+'</section>';
   const all=layer.querySelectorAll('button');
   for(const b of all)b.onclick=e=>{
    e?.stopPropagation?.();if(!live()||stamp!==turn)return;
    const a=b.dataset.act;
    if(a==='back')return close();
    if(a==='yes'||a==='leave')return close(a==='yes');
    if(a==='start')g.remember();
    else if(a==='left')cursor=(cursor+10)%11;
    else if(a==='right')cursor=(cursor+1)%11;
    else if(a==='slow'){step=!step;start=performance.now()}
    else if(a==='undo'){const current=cards.findIndex(c=>c.cur);if(g.status().startsWith('已走 1 '))return;g.tap(current)}
    else {const t=a==='strike'?cursor:+b.dataset.push;g.tap(t);if(type==='鼓')beat(t);else sfx(g.won?'gem':'dash')}
    draw(a&&a!=='start'?'[data-act="'+a+'"]':b.dataset.push!=null?'[data-push="'+b.dataset.push+'"]':null)
   };
   const control=(focus&&layer.querySelector(focus))||layer.querySelector('button:not(:disabled)');
   if(control)control.focus({preventScroll:true});
   if(meter&&!step&&!win)swing(performance.now());
   if(type==='鼓'&&g.peek&&!win)for(const [i,n] of g.solution.entries())setTimeout(()=>{
    if(live()&&stamp===turn&&g.peek){beat(n);const b=layer.querySelector('[data-push="'+n+'"]');b?.classList.add('pulse116');setTimeout(()=>b?.classList.remove('pulse116'),265)}
   },360+i*480)
  }
  uiKey=e=>{
   if(!live()||e.repeat)return;
   if(e.code==='Escape'){e.preventDefault();return close(g.won?!f.borrow||finalAction:undefined)}
   if(e.code==='Enter'||e.code==='Space'){
    e.preventDefault();const t=e.target?.closest?.('button');
    if(t&&layer.contains(t))t.click();else layer.querySelector('[data-act="yes"],[data-act="start"],[data-act="strike"]')?.click()
   }else if(/^[1-9]$/.test(e.key))layer.querySelector('[data-push="'+(+e.key-1)+'"]')?.click()
  };
  draw()
 }
 function lead(id,text){
  const f=run.flags.voyage116;
  const old=revisit[id],entry=old&&f?.seats?.['seat77_'+old[0]];if(entry===0||entry===1)return old[entry+1]+text;
  if(id==='icecave'&&f?.heard?.['1-1'])return '冰里有人念着你的名字。团长给你看过的悬赏令，就冻在里面。「捉拿」那两个字，果然给人划了。';
  if(id==='tower99_stove'&&f?.endingId==='kitchen')return '你一闻就知道，那群小厨子来过了。'+text;
  if(id==='tower99_bounty'&&f?.endingId==='bench')return '欠条上的天魔手印，被人大大方方贴在了门口。'+text;
  if(id==='tower99_lamp'&&f?.endingId==='dawn')return '熟悉的手电信号亮了三下。十九号又回来了。'+text;
  if(id==='replay'&&f?.heard?.['2-2'])return '回放里，「地球，陆行——」又断了。这回你带着他赛前那段完整的报名。';
  if(id==='smith'&&f?.heard?.['0-1'])return '「这把扳手怎么缺了个口？」你想起二丫的叮嘱，把一小块核桃壳从缝里抠出来。';
  if(id==='bento'&&f?.heard?.['3-2'])return '小石往你那份饭里又撒了把葱。团长说不饿，肚子却响了三声。';
  return text
 }
 function gallery(index=0){
  clearUI();state='story';
  const names=['禾二丫','陆行舟','白昼议长'],who=['erya','lu','baizhou'][index];
  const v=setUI('<section class="dock116 faces116"><header><small>人物立绘　／　'+(index+1)+' · 3</small></header><div class="bigpic116"><img alt="'+names[index]+'"></div><footer>'+names.map((n,i)=>'<button data-art="'+i+'" class="'+(index===i?'gold116':'')+'">'+n+'</button>').join('')+'<button id="back116">返回</button></footer></section>','port116');
  pic(v,'.bigpic116 img',face(who));for(const b of v.querySelectorAll('[data-art]'))b.onclick=()=>gallery(+b.dataset.art);
  v.querySelector('#back116').onclick=()=>home(showRoute82);uiKey=e=>press(e,()=>home(showRoute82))
 }
 function preview(){
  if(!demo116)return;
  newRun();battle=null;run.pos=run.map[0][0];run.pos.done=true;run.boonDone=run.cqDone=run.scrollDone=run.packDone=true;cycle78.assign(run);finishFloor82();computeStats();home(showRoute82)
 }
 function demoMenu(){
  if(!demo116)return;
  state='story';battle=null;clearUI();
  const demos=['mushroom','bounty','refugee','replay','smith','mirror','bento','egg','sig1'];
  const v=setUI('<section class="slip116 menu116"><small>独立演练　／　不写入正式存档</small><h2>挑一段亲手试试</h2><p>每段故事从头开始。长故事会直接接到下一回。</p><div class="topics116">'+demos.map((k,i)=>'<button data-demo="'+k+'">'+(i<3?'三回 · ':'')+Quest88.by(k).t+'</button>').join('')+'</div><button id="back116" class="gold116">回到船舱</button></section>','port116');
  for(const b of v.querySelectorAll('[data-demo]'))b.onclick=()=>{
   const heard=data().heard;newRun();run.pos=run.map[0][0];run.pos.done=true;run.boonDone=run.cqDone=run.scrollDone=run.packDone=true;cycle78.assign(run);finishFloor82();run.crystals=200;run.hp=62;data().heard=heard;
   function next(){
    const f=data();if(f.pending){const id=f.pending.id;delete f.pending;return Quest88.show(next,episode(id))}
    if(run.flags.sig===1||run.flags.sig===2)return Quest88.show(next,Quest88.by('sig'+(run.flags.sig+1)));
    demoMenu()
   }
   Quest88.show(next,Quest88.by(b.dataset.demo))
  };
  const back=()=>home(showRoute82);v.querySelector('#back116').onclick=back;uiKey=e=>press(e,back)
 }
 function sun(g,im,t){
  const w=g.canvas.width,h=g.canvas.height,r=Math.min(w,h),m=REDUCED?0:Math.sin(t*1.6);
  g.save();g.setTransform(1,0,0,1,0,0);
  const light=g.createRadialGradient(w*.5,h*.39,r*.1,w*.5,h*.39,r*.55);
  light.addColorStop(0,'#ffdc8e');light.addColorStop(.52,'#dc702555');light.addColorStop(1,'#21192800');
  g.fillStyle=light;g.fillRect(0,0,w,h);
  g.drawImage(im,(w-h)/2,h*.006*m,h,h);
  if(!REDUCED){
   g.globalCompositeOperation='lighter';
   for(let n=0;n<15;n++){
    const step=(n*.429+t*.17)%1;
    g.fillStyle='rgba(255,189,85,'+Math.sin(step*Math.PI)*.63+')';
    g.beginPath();g.arc(((n*89)%100)/100*w,(1-step)*h,1+n%3,0,Math.PI*2);g.fill()
   }
  }
  g.restore()
 }
 let bust;
 function warrant(g,im,x,y,z){
  if(!bust){
   const c=document.createElement('canvas');c.width=c.height=520;const d=c.getContext('2d');
   d.drawImage(im,0,0,520,520);d.globalCompositeOperation='destination-in';
   const m=d.createLinearGradient(0,335,0,517);m.addColorStop(0,'#000');m.addColorStop(.47,'#000d');m.addColorStop(1,'#0000');
   d.fillStyle=m;d.fillRect(0,0,520,520);bust=c
  }
  const a=405*z;g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(bust,-a*.5,-a,a,a);g.restore()
 }
 return {sun,warrant,home,preview,offer,route,routeText,conclude,receipt,flags,lead,enter,settle,dash,first,due,mail,episode,echo,book,data,arts}
})();

