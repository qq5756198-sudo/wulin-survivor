// V116 归舱与旅途。三条主线依旧由首战结算抽取，试玩使用独立的内存存档。
const Voyage116=(()=>{

 const fresh=()=>({heard:{},journal:[],road:{},jobs:{},done:{},seats:{},borrow:null});
 const data=()=>run.flags.voyage116||(run.flags.voyage116=fresh());
 const note=(t,s)=>{const j=data().journal;j.unshift([t,String(s||'').slice(0,144)]);if(j.length>32)j.pop()};
 const face=k=>'./art105/face/'+k+'.webp';
 const pic=(root,sel,path)=>{const img=root.querySelector(sel);if(img)Art105.load(img,path)};
 const cast=[
  ['禾二丫','禾星商船 · 船主','erya','她数完人头，才把手里的账本合上。「还好。你这份工钱，我还得接着付。」',[
   ['我在你船上干了多久？','禾二丫　整三年。头一天你把货舱门卸了，说想看看锁是怎么开的。','历飞雨　我后来装回去了。','禾二丫　对，装在了外头。我在里面过了一夜。'],
   ['扳手还给你？','禾二丫　我爹那把？你拿着吧。你刚上船时连自己家在哪儿都不知道，就认得它。','历飞雨　拿着它，我就记得下一步怎么出手。','禾二丫　行。下次别拿它给我剥核桃。'],
   ['押上所有的船，你不怕？','禾二丫　怕。所以你得活着回来，替我搬完这船货。','历飞雨　算加班吗？','禾二丫　算。你问我第三次了。']
  ]],
  ['地球代表团长','旧档案 · 雪山','tuan','团长摊开一张发黄的拓片。上面那人和你一样，左手虎口有道疤。',[
   ['这张悬赏令画的是我？','地球代表团长　武林各派联名通缉，外号天魔。你偷了他们多少门武功？','历飞雨　我看一遍就会。他们偏爱当着我的面打。','地球代表团长　那人家怎么少了三本秘籍？','历飞雨　……有三招没看清。'],
   ['为什么写着四百一十二年前？','地球代表团长　那年雪山落了火。几十个门派上山，到山脚时，通缉令还贴着。','历飞雨　后来呢？','地球代表团长　后来他们把赏金凑起来，找你。悬赏令上「捉拿」改成了「寻人」。'],
   ['地球第一的名牌呢？','地球代表团长　给你留着？','历飞雨　名牌写的谁？','地球代表团长　陆行舟。','历飞雨　那就别改了。给我另写张。搬货的，历飞雨。']
  ]],
  null, // 旧档 2-* 已退役，保留小石原来的 3-* 进度。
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
  const links=cast.map((row,i)=>{if(!row)return '';const [n,r]=row;return '<button class="crew116" data-who="'+i+'"><img alt=""><span><b>'+n+'</b><em>'+r+'</em><small>'+count(i)+' / 3</small></span></button>'}).join('');
  let panel='';
  if(person){
   const [n,r,k,desc,topics]=person,q=topics[topic];
   panel='<div class="talk116"><div class="bust116"><img alt="'+n+'"></div><article><small>'+r+'</small><h2>'+n+'</h2>'+
    (q?q.slice(1).map(s=>{const at=s.indexOf('　');return at>0?'<p><b>'+s.slice(0,at)+'</b>　'+s.slice(at+1)+'</p>':'<p class="aside116">'+s+'</p>'}).join(''):'<p>'+desc+'</p>')+
    '<div class="topics116">'+topics.map(([t],i)=>'<button data-topic="'+i+'" aria-pressed="'+(i===topic)+'">'+(has(who,i)?'✓　':'›　')+t+'</button>').join('')+'</div></article></div>'
  }else panel='<div class="crewrow116">'+links+'</div>';
  const v=setUI('<section class="dock116"><img class="bg116" alt=""><header><div><small>首战之后　／　禾星商船</small><h2>'+(person?'船舱旧话':'回舱，歇一会儿')+'</h2></div><span>'+(person?'':'想跟谁聊聊？随时可以出发。')+'</span></header>'+panel+
    '<footer>'+(person?'<button id="back116">‹ 回到船舱</button>':'')+(demo116?'<button id="try116">奇遇演练</button><button id="faces116">看表情</button>':'')+'<button class="gold116" id="go116">继续上路　›</button></footer></section>','port116');
  pic(v,'.bg116','./art105/bg-shop.webp');
  const valid=()=>owner===run&&UI.firstElementChild===v;
  if(!person)for(const b of v.querySelectorAll('[data-who]')){const i=+b.dataset.who;pic(b,'img',i===0?Mood118.file('smile'):face(cast[i][2]));b.onclick=()=>{if(valid())home(done,i)}}
  else{
   pic(v,'.bust116 img',who===0?Mood118.file(['smile','calm','worry'][topic]||'smile'):face(person[2]));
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
 // 仅兼容旧存档已携带的招式。招式只占一个位置。首次冲刺施展，试炼、失败重试和临时分身不扣次数。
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
 // 船上来信在原地图层间交付，起点与回信都按稳定的决定编号记录。
 const chapters={
  mushroom:[1,'sprout','kitchen'],bounty:[1,'fugitive','bench'],refugee:[1,'lantern','dawn'],
  a2ref:[2,'whistle','ledger'],e3_fan:[3,'nightshift','stands']
 };
 const titles={sprout:'厨房少了七个人',kitchen:'这一锅谁先喝',fugitive:'另一个历飞雨',bench:'一笔债，还了三回',lantern:'十九号又掉头了',dawn:'船上还差一个',whistle:'少了一息',ledger:'他吹的第一声哨',nightshift:'只卖半张的票',stands:'第一排的空位'};
 const openings={
  mushroom:'大婶递给你一碗菌汤。碗边趴着个拇指大的小厨子，拿勺子轻轻敲了两下。「慢点喝，我有事求你。」',
  bounty:'悬赏榜上画着你，下面写着「天魔，活捉」。你刚想撕，掌柜又贴了一张。一模一样的脸，矮了你两个头。',
  refugee:'十九号拖船停在封锁线外。老船长刚才回去找失散的小船，把大儿子留在驾驶位。少年捏着一把断线。「我只学过怎么开，没学过怎么等。」',
  a2ref:'你一脚还在界内，哨声先响了。计分员低着头说「三阶，脚离地就算出界」。旁边的四阶选手还在天上飞。',
  e3_fan:'一个岩甲族老工人坐了七天货船，从围栏外递来一块石头。「帮我在这儿签一下。我答应班里的人，带个真见过你的东西回去。」'
 };
 const nextId={},ownerOf={};
 for(const [seed,[a,b,c]] of Object.entries(chapters)){nextId[b]=c;ownerOf[b]=ownerOf[c]=seed}
 const oldDecisions={
  mushroom:['趁热喝，碗底也别剩','把那朵想跑的菇种下去','蘸点汤，教它认路'],
  bounty:['自己抓自己，当场交人','留着画像，等悬赏翻倍','把画像贴到假人背上'],
  refugee:['分给他们 40 晶石','帮他们修好引擎','把手电连成航标'],
  sprout:['趁换班，把它们藏进饭盒','把厨房搬到拍卖台，当众开火'],
  fugitive:['教他把扳手抡得像一点','我当人质，你去偷账本'],
  lantern:['把我们的船横过来，挡探照灯','全船开灯，冒充巡逻舰带路']
 };
 const decision=(f,id)=>f?.picks?.[id]??oldDecisions[id]?.indexOf(f?.jobs?.[id])??-1;
 const started=(f,a)=>!!(f?.started?.[a]||a===1&&f?.begun);
 function canStart(id){
  const f=run.flags.voyage116,a=run.act;
  return chapters[id]?.[0]===a&&!started(f,a)&&!f?.pending&&gF()<=[0,10,20,29][a]
 }
 function first(pool){
  const a=run.act;
  if(![1,2,3].includes(a))return null;
  const seeds=pool.filter(q=>canStart(q.id));
  return seeds.length&&(gF()>=[0,5,19,28][a]||Math.random()<[0,.60,.48,.55][a])?pick(seeds):null
 }
 const branches={
  sprout:{
   art:'mushroom',
   paths:[
    ['你把碗翻给禾二丫看。小厨子指着七个被划掉的名字。「老板说他们辞了工。可我听见冷库里有人在剁葱。」','拿值班表去后门，冒充接夜班的','silk','门一开，七个小脑袋齐齐探出来。「接班的怎么这么高？」','把值班表贴上拍卖台，请老板点名','edge','掌柜刚说没人，冷库里就响起七声「到」。'],
    ['花盆一路晃到货栈。小厨子掀开土，指给你看七串脚印。尽头是一箱「会做饭的蘑菇」，明早拍卖。','用空花盆换箱子，从后门运走','returnStep','守卫还在给空盆浇水。七个厨子已经在你袖里吵谁先洗澡。','连箱子搬上台，让买家尝尝手艺','counter','汤一出锅，有人问一碗多少钱。掌柜抢着答，小厨子先把勺子拿了回去。'],
    ['认过路的小厨子跑回来了。「路找到了，可老板说，出门要先还清路费。」七名厨工欠的路费，每天都比工钱多一块。','让他们跟着送菜车从后门出去','blood','门卫只点了七棵菜。出门后，每棵菜都朝他鞠了一躬。','上台替他们要工钱，按天算利息','fire','你从第一天念起。念到今天，厨房和铺面都赔给了七名厨工。']
   ]
  },
  kitchen:{
   art:'bento',paths:[
    ['你从后门带出来的厨子，在二丫船上支起了灶。第一锅刚好够七碗。掌勺的踮脚看了眼伤员舱，又看了眼正在出发的护卫队。','给伤员留饭，碗不用还','tonic','伤员往碗底刻上自己的名字。第二天，七只碗都回来了，每只里头都多了个鸡蛋。','把汤熬成膏，给护卫一人揣一块','stoke','天亮时，护卫带回了六把小勺子。厨子说少了一把，你偷偷把袖里的也交了。'],
    ['拍卖台上摆了七把小凳子。现在谁想雇厨子，得先问他们自己。第一笔工钱到了，掌勺的把账本推给你。','凑本钱，买条送饭的小船','pay','船开张那天，第一碗送给了你。二丫把运费单塞过来。「你说的，工钱一分不能少。」','把台子租给他们，晚上开夜校','page','第一课是算工钱。第二课是怎么把赖账的人从门口扔出去。你教的。']
   ]
  },
  fugitive:{
   art:'bounty',paths:[
    ['牢头送来赏金。隔壁伸过一只小手，递来三张一模一样的收据。「他们收了我娘三回药钱。我报了你的名，他们就把我抓来了。」','教他抡扳手，来人就敲门框','rebut','他照着敲了一遍。门框倒了。你俩一起走了出去。','你在牢里拖时间，让他去拿总账','returnStep','他抱着账本回来，顺手把牢头的午饭也拿了。「师父，吃不吃？」'],
    ['等悬赏兑现的工夫，小个子的「天魔」被拖了进来。「我娘的药钱还了三遍。他们怕天魔，我就借了你的名。」','把扳手递给他，教他摆个架势','edge','小贼学得挺快。讨债的扭头就跑，你追出去问他要回了门板。','让悬赏铺把两份工钱记进总账','counter','掌柜摊开账本，你按住左边，小贼按住右边。「成交。连本子一起。」'],
    ['假人刚挂上城门，就有人给它磕头。「天魔老爷，借我个名字。收债的说我娘还差第四遍药钱。」','教他抡扳手，省得下次还得借','thunder','他嫌扳手太沉。你把柄锯短一半，收债的退了三步。','让假人坐镇，咱俩去翻总账','silk','收债人陪着假人喝了三壶茶。你俩扛着账本，打他身后过了三遍。']
   ]
  },
  bench:{
   art:'puppets',paths:[
    ['小贼抡起扳手，没砸人。他把三张收据钉在门上。隔壁也拿来三张，接着是整条街。收债人喊「我只认当家人的手印！」','拿出我的悬赏令，叫他认这个手印','counter','「天魔已收讫。」你按到两手通红。最后一张收据上，小贼偷偷写了两个字。师父。','每家教一招，收一张收据当学费','page','第一天来了两百个徒弟。第二天来退学费的只有收债人。他跟你学最早，差点没认出来。'],
    ['你们拿来的总账里，一个名字换三个写法，一笔债就能收三回。小贼问「烧了？」隔壁推开窗。「先等下，我还没抄完。」','把每一页分给街坊抄写','lens','收债人挨家撕账。撕到街口才发现，每家手里拿的都是抄本。','拿总账排出戏，头排留给收债人','pay','唱到第三场，底下的人都会背了。轮到收债人登台，全场一起喊「这一遍，给过了！」']
   ]
  },
  lantern:{
   art:'refugee',paths:[
    ['新缆绳用上了。十九号刚挂住父亲的船，探照灯就扫了过来。巡逻队喊「拖几艘，交几份钱！」','横过船身挡住灯，把两船拴在一起','counter','少年把绳结打了三遍。他爹在对面骂「一个结就够啦！」声音抖得厉害。','把缆绳系上巡逻舰，借它拖回港','returnStep','巡逻队一路替你开道。靠岸时父亲从舱口探头问「这趟算谁救谁？」'],
    ['修好的引擎又响了。少年把船开回去，他爹守着一整排没了动力的小船。「别跟我学，快走！」','熄灯，等巡逻舰过去再一口气拉走','stoke','引擎热得发红。最后一艘刚靠岸，少年就冲进了他爹怀里。','把引擎开到最响，引巡逻舰去错码头','thunder','巡逻舰追着你跑了两圈。少年趁机把整排小船拖回了港。'],
    ['一排手电亮起来。最后那盏打着转，少年一看就笑了。「我爸那只，开关坏了。」两束探照灯正往那边扫。','把手电压低，沿着暗礁领路','silk','最后一条船擦着礁石靠岸。他爹还握着手电，手掌上烫出了个圈。','让手电排成巡逻队的队形','edge','巡逻队对着手电敬了个礼。二丫一直憋到船进港才敢笑。']
   ]
  },
  dawn:{
   art:'warship',paths:[
    ['你们摸黑进了港。父亲挨个点名，数到最后，自己又往船上走。少年一把拉住他。「还差那个守灯的，对吧？这回咱俩去。」','我去换班，叫守灯的上船吃饭','rebut','换班时，他抓着灯杆不撒手。「我离开这儿，他们往哪开？」你把灯举得比塔还高。','把灯装到船头，连人一起接走','returnStep','老人下船后一直往回看。灯也跟着回头。少年正站在船头，来回转那盏灯给他看。'],
    ['巡逻队要封港。少年隔着玻璃数船号，指着灯塔说「少一个」。他爹低头看了半天。「那人没船号，来这儿看灯三十年了。」','把我的船号让给他，我自己游回来','blood','守灯人第一次拿到船票。你上岸那会儿，他正把一件干衣服捂在胸口。','向全港借一盏灯，亮到他上船','stoke','窗户一扇接一扇亮了。守灯人上船时抬手挡了下眼。「原来从这边看，这么亮啊。」']
   ]
  },
  whistle:{
   art:'a2ref',paths:[
    ['计分员跑来替班。他把值班裁判的哨子塞给你。「我吹得再准，屏幕都比我快一息。明天轮到我弟上场。」','让他站到场里，我替他吹一次','rebut','你还没吹，屏上先亮了红字。全场盯着你鼓起来的腮帮子。你把气咽了回去。','把哨子挂到转播球上，全场都能听','stoke','头一遍大伙儿没听明白。第二遍，全场跟着你，把那一息数了出来。'],
    ['计分器修好了。里头夹着两张判罚单，连明天谁输都填好了。计分员戳着第二张。「这是我弟。明天是他第一场。」','让他弟站到界外，偏不进场','counter','倒数还没完，屏幕就判他出界。弟弟笑了。「这算我上过场了吗？」','把明天的单子提前投上大屏','fire','从第一排到最后一排，每个认出自己名字的人都站了起来。'],
    ['团长把回执带了回来。上头的判罚时间，比开赛早了一息。计分员把明天的表也拿来了。「我弟明天上。他输得比你还早。」','团长留在场边，替他弟计一次时','silk','表针还没走，分已经扣了。团长没说话，举起了手里的两块表。','请每排观众都替他弟计时','edge','裁判让他交出计时器。计分员指了指看台。「你得带个大点的袋子来。」']
   ]
  },
  ledger:{
   art:'replay',paths:[
    ['场边那一幕被拍了下来。裁判改口说是计分员吹早了，要吊销他的执照。计分员在衣服上擦了擦手，把哨子递给了弟弟。','把原片交给弟弟，让他自己申诉','page','弟弟没告状。他让裁判看着画面，吹一声比判罚更早的哨。裁判试了八次。','买下场边这张桌，雇他给我们计时','lens','他头一次给地球计时，哨子吹得比谁都响。二丫一看，咱们真出界了。'],
    ['看台上的人一直没散。裁判答应给地球补分，只要计分员说他那天按错了键。他弟从后排挤过来，小声说「哥，我可以明年再打」。','把话筒递给计分员','seed','「我没按错。」就四个字。弟弟在台下比了个手势。明天那场，照打。','留下这段话，给别队翻案当证人','pay','补发的奖金装了整整一车。他们分给你一份，纸袋上写着「证人，算你误工」。']
   ]
  },
  nightshift:{
   art:'e3_fan',paths:[
    ['老工人把签名拓了四十份。背面都是同一张票。他低着头问检票员「我们轮流进去，一个人只看一拳，行不行？」','把签名印在袖口，轮流跟我进场','returnStep','第一个人跟你走了三步就往回跑。「快换人，我看了两拳！」','把我的签名卖给前排，换张幕布','silk','前排拿到了签名，围栏外挂起了一整面白布。放映员从值班室搬出了凳子。'],
    ['应援袋底下有张排班表。四十个工友分一张票，最短的那班只够看八秒。你找到老工人。「你排第几？」他往背面指了指。空的。','让他们跟我走选手通道，算陪练','rebut','检票员问你哪来四十个陪练。「我学的招多。不服？从头给你打一遍。」','把转播球架到夜班食堂去','fire','第一拳打出去，锅铲和饭勺一起敲在桌上。连禾二丫也吓了一跳。'],
    ['老工人把你教的那一招练给工友看。有人问接下来呢。他把空口袋一翻。「票只够看一拳。」','把四十个人都写进弟子名册','blood','守卫拦住最后一人。「他怎么比你大？」你说「那我拜他。师父，请进。」','在工棚外墙上放慢一遍给他看','edge','整面墙上映出一只拳头。老工人往旁边挪了两步，给身后的人让出来。']
   ]
  },
  stands:{
   art:'a2seat',paths:[
    ['四十个人都进来了。第一排却空着一个座。老工人站在最后，说他在下面喊了半辈子，一坐下就使不上劲。','去最后一排，跟他换个位置','counter','「这回看清了？」他摇了摇头。「近了才看见，你每回打完，手都在抖。」','把椅子挪到后排，教他们一起发力','stoke','老工人喊了一声起。四十双脚同时落地。台上的对手下意识往后退了半步。'],
    ['工棚里还在放你的拳。老工人叫人停了一下。「这一帧倒回去。谁在台底下托着？」是四十个补擂台的工人，一个都没进过镜头。','镜头再低一点，让家里人认认脸','rebut','有人冲着镜头挥手，身旁的人把他那块板也顶住了。就这一会儿，他两只手都空了。','先停一场，我下去给他们换班','tonic','你把擂台托上肩。头顶传来四十个声音，吵着谁坐第一排。']
   ]
  }
 };
 function episode(id){
  const f=data(),def=branches[id],seed=ownerOf[id],prior=nextId[id]?seed:chapters[seed][1];
  const i=decision(f,prior);
  const [text,t,k,msg,u,l,answer]=def.paths[i]||def.paths[0];
  const turn=(title,key,line,pick)=>{
   const p=Road113.plan(key,['pay','page','seed','oath','lens'].includes(key)?2:3);
   return {t:title,d:p.d,lane:p.lane,tag:p.tag,wait:p.wait,pick120:pick,line120:line,r:()=>{p.a();return line}}
  };
  return {id,t:titles[id],text,art:def.art,part120:nextId[id]?2:3,make:()=>[turn(t,k,msg,0),turn(u,l,answer,1)]}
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
  tower99_forge:['iron','老铁匠认出你收的铁屑。「拆了三辈子船，赤曜那只手套还没拆完。」','老铁匠把旗舰的估价单贴上墙，旁边挂着一把标价更高的锤子。'],
  tower99_lamp:['rain','你带来的雨滴又动了。这一次，声音是从外面传进来的。','送过录音的家属都来了，岸上挤满了举手电的人。'],
  tower99_bridge:['skin','一只幼兽从你脚边钻过去。你认出了它蜕皮留下的那道白印。','搬展柜的货队在桥头等你。他们把展柜拆成了桥板。'],
  tower99_archive:['map','你把老邮差的星图摊开。九百年前的邮路，穿过这间密室。','老人收到的回信上，邮戳就是这间密室的门牌。']
 };
 const witness={
  kitchen:[['我就是当年送饭的。碗给我吧，底下还刻着你的名呢。','七个厨子里，我最矮。今天给你带了把长勺。'],['第一碗汤的运费，二丫还没付清呢。','我们教会了三条街的人算工钱。这回，轮到跟他们算了。']],
  bench:[['你按的手印还在。师父，这回换我来签。','那天我排在第二百个。后来，我也收了个徒弟。'],['抄本还在。整条街一人一页，谁也烧不完。','听，台下都会背了。这一遍，给过了！']],
  dawn:[['灯我接回来了。这一班，我站。','船头那盏灯还在。老头还是爱回头看。'],['你游回来的那天，我给你捂了件衣服，今天也带来了。','守灯三十年。那天，头一回有人为我点灯。']],
  ledger:[['后来他吹到第九次，才肯认错。','飞雨，你脚踩线了。对，跟上回一样。'],['我弟那天输了。可那一场，他打满了。','那车奖金我送完了。今天，来给你做个证。']],
  stands:[['今天你的手没抖。我坐第一排，看得清。','四十个人，一个也没少。等你喊起。'],['我娘看见我了。她说下回再多挥两下。','那天坐第一排的是我。这回换我来托。']]
 };
 function conclude(id,o,i,response){
  const f=data(),pick=o.pick120??i;
  f.jobs[id]=o.t;(f.picks||(f.picks={}))[id]=pick;
  let tail='',story=typeof response==='string'&&response.length<150?response:'';
  if(canStart(id)){
   const [act,next]=chapters[id];
   (f.started||(f.started={}))[act]=id;
   if(act===1)f.begun=id;
   f.pending={id:next,due:gF()+2}
  }else if(nextId[id]&&(!f.pending||f.pending.id===id))f.pending={id:nextId[id],due:gF()+2};
  else if(witness[id]){
   const seed=ownerOf[id],path=decision(f,chapters[seed][1]);
   const line=witness[id][path]?.[pick]||story;
   (f.ends||(f.ends={}))[id]=line;
   // 第一次相遇保留到终幕，其余结局留在见闻和相应的塔层。
   if(!f.ending){f.ending=line;f.endingId=id}
  }
  if(f.pending&&(f.pending.id===chapters[id]?.[1]||f.pending.id===nextId[id]))tail=(demo116?'下一回':'第 '+f.pending.due+' 层来信')+' · '+titles[f.pending.id];
  if(/\d+%|[+-]\d|[0-9] (?:晶石|点|生命)|身上没有变化|无事发生|无变化/.test(story)){
   const first=story.match(/^([^\d+\-]{5,70}?[。！？])/);story=first?first[1]:''
  }
  const wrote=o.line120||voices[o.t]||responses[o.k];
  if(wrote&&!id.startsWith('tower99_'))story=wrote;
  if(story===o.d)story='';
  note(o.t,[story,o.d].filter(Boolean).join('　'));return {story,tail}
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
  yanjia0:'小杂役摸摸甲片的裂口。「先别丢。等我打好了，给你穿。」',
  sig10:'琴声底下，传来地球探测器报出的坐标。二丫把航向调了半格。',
  sig11:'电池接上去，甲板亮了。你把频道留给值夜的人。「哪天听到这首曲子，叫我。」',
  sig20:'铁匣里的字，跟你从前写在扳手柄上的一模一样。',
  sig21:'拆下电池，机身里滑出一卷旧纸。二丫接住它。「怎么跟你写的欠条一个字迹？」',
  sig30:'拳打到一半，不用再看了。剩下那几招，手自己记得。',
  sig31:'你把这页塞进贴身口袋。背面还有一行字。「又忘了？别急。」',
  e3_fold0:'推车师傅问装哪辆车。你掀了掀自己的口袋。',
  e3_fold1:'你把扳手放上传送带。回来时，木柄上多了一排出手的指印。',
  e3_fold2:'你朝里面伸出手。里面也有只手伸了出来。',
  e3_fold3:'开工铃一响，工友们替你在打卡机上多按了一下。',
  a2cage0:'值班表上列着下一批开笼的日子。每一场，都是低阶对高阶。',
  a2cage1:'铁门刚刚焊死，里面就传来一阵撞击。看守压低了声音。「快走，这回我没看见。」',
  e3_white2:'白袍人看见笼子上的签名，脱口而出「谁让你把我的名字也抄了？」'
 };

 const towerReplies={
  '把演算账单撕了':'账单没了，柜台上的白头发一根根黑了回去。机器问你要不要再算一遍。',
  '挑两把轻的，左右开弓':'两把扳手往腰间一别，冒牌货都低头数自己的手。',
  '拿披风做帆，载他们过桥':'船一靠岸，孩子把披风叠好，认认真真写了张借条。',
  '帮她把硬币装回去':'你替她把口袋扎紧。转身时，她把拍卖槌也塞了进去。',
  '去船尾挡飞弹':'十九号掉头了两次，第二次是来接你的。',
  '把线头系在脚踝上':'婆婆一拉，你正好躲过了当头一棍。',
  '敲块镜片，盯住他的破绽':'每次出拳，镜子里的你都会先看一眼自己的右肩。',
  '把多的面做成干粮':'小满往油纸上写了几个字。「饿了再拆。你也一样。」',
  '把炉火借来炼掌':'你把火压到最小，没吵醒小满。面汤一直冒着热气。',
  '拿假战报去换庄家的底单':'名单背后有一行小字。「不肯照打的，下场就别让他上台。」',
  '不抢车，拆走避雷针':'雷一响，追捕队扔下整车的盘缠，跑得一个比一个快。',
  '贴着船底躲进盲区':'等你爬回船上，才发现船夫给你留了条干毛巾。',
  '拿矿锤敲断车轴':'囚车停了。看守下车查轮子，车里的人终于等到了机会。',
  '跟着师父再跑十里':'他不问你跟不跟得上。每到岔口，拐杖都会多敲一下。',
  '记住师父收拳的瞬间':'你闭眼跟了一遍。师父没回头。「左手再低一点。」',
  '把封条裁成护腕':'红笔划掉的「准」字，正好压在掌心。',
  '让火顺着脚印烧':'追兵绕着地上的火脚印跑了三圈。你早换了双鞋。',
  '藏在摆渡人的影子里':'搜身灯掠过船头。摆渡人凑到你耳边。「下回记得把扳手也收好。」',
  '把断兵器熔成护心甲':'铁匠把每件兵器上的名字都留下了。穿上有点沉。'
 };
 function receipt(event,o,i,response,tip,go){
  const r=conclude(event.id,o,i,response);
  if(event.id.startsWith('tower99_')){
   const q=run.a84?.tower99?.busy;
   if(q&&!q.note)q.note=towerReplies[o.t]||o.t+'。'+o.d;
   go();if(state!=='battle')toast(tip);return
  }
  if(!r.story&&!r.tail){
   go();if(state!=='battle')toast(tip);return
  }
  const owner=run;state='event';
  const v=setUI('<article class="slip116"><small>'+esc(event.t)+'</small><h2>'+esc(o.t)+'</h2><p>'+esc(r.story)+'</p><div class="gain116">'+esc(tip)+'</div>'+(r.tail?'<div class="next116">'+esc(r.tail)+'</div>':'')+'<button class="gold116" id="ok">继续　›</button></article>','port116');
  const b=v.querySelector('#ok');b.onclick=()=>{if(!b.disabled&&UI.firstElementChild===v&&owner===run){b.disabled=true;clearUI();go()}};
  uiKey=e=>{if(!e.repeat&&['Enter','Space','Escape'].includes(e.code)){e.preventDefault();b.click()}}
 }
 const actions={
  q10:['留着两个镜头，谁动手都录清楚','拆一个镜头换盘缠','让二丫试播，我在后头歇会儿'],
  q11:['替小石收好，让他画个护身符','教小石踩着脚印躲人','送他回舱，我来守夜'],
  q12:['整只带走，趁断电看清盖章的人','冒着余火拆零件，把外壳留给二丫','请团长代存，趁换班喘口气'],
  q20:['把频道租给贵宾，钱拿来修镜头','挤进快关上的门，追讨欠款和积分','让偷看的补票，给后排留一份'],
  q21:['不卖，让小石把门边的路画全','收看画钱，画留在小石手里','坐下来，问他怎么知道那扇门'],
  q22:['把两份盖章的命令一起带走','请零式调回放，替地球补分','交给团长复印，我先歇会儿'],
  q30:['借货箱开个口子，让地球自己播','让二丫先裹好我的伤，再送录像','把落选者的名单送回记分台'],
  q31:['照小石的记号，带孩子们出去','拿肩撞碎玻璃，先给孩子垫条路','找值班医师开门，找他要车费'],
  q32:['把十二个人都请上证人席','送一份副本给二丫，回去包扎','替地球把多收的寄存费要回来']
 };
 const replies={
  q10:['一个镜头对着台上，一个对着看台。二丫问，要是有人掐了一个呢？你把扳手递给她。「这回你知道找谁了。」','只剩一只镜头。二丫在镜头旁粘了一小片折起来的镜子。','二丫对着镜头试了三遍。最后一句，她把你也叫进画里。'],
  q11:['卵壳上有扇蓝门，门边站着个比门还高的你。','你把步法踩给小石看。他用蜡笔把每个脚印描了下来。','你守着他睡了半个时辰。醒来，他把梦里的那辆车画在了壳上。'],
  q12:['断电时，印章显了出来。两道相反的军令，盖的是同一个章。','商人拿走零件。二丫把留有字迹的外壳塞进了口袋。','团长抄好军令，把原件寄存在码头。换班时，他把保管回执塞进你手心。'],
  q20:['贵宾肯付钱。二丫拿第一笔钱买回一整箱旧镜头。','门夹伤了你的肩。管理员补回地球的积分。临走时，你顺走了那张欠费回执。','一排贵宾交了座位费。后排的孩子也有了自己的小板凳。'],
  q21:['小石把卵壳交给你。门的旁边多了一条小路。','小石拿到见面礼，第一件事是去买一整盒蓝蜡笔。','体检官说漏了嘴。「这门我天天走，怎么可能在画里？」'],
  q22:['同一个章，既盖在拍卖单上，也盖在救援拒绝书上。','零式把越线那一帧放得很大。犯规的人站在裁判席。','机器又吐出一张纸。团长捡起来一看，后面还连着十一张地球的收据。'],
  q30:['今晚，地球上第一次有人看到未经剪辑的那一掌。','二丫包好了你的伤口，自己扛起了转播球。','记分台上的屏幕同时亮起。被删掉的名字回来了。'],
  q31:['门是从里面推开的。先出来的孩子替后一个人扶住了门。','玻璃碎了。第一个跑出来的人脱下外衣，垫住地上的碎片。','医师刷开了门。他最后一个走，把口袋里的车费留给了你。'],
  q32:['十二个人站了起来。书记员只好再添了十一把椅子。','二丫把副本塞进账本。她从没把一页纸折得这么小心。','书记员退给你一笔寄存费。十二张收据拍在一排。第一个买家悄悄摘下了胸前的贵宾牌。']
 };
 // 各路拿到的都是副本。上幕由谁保管、如何带出来，决定下一幕可用的手段。
 const follow={
  q20:[
   ['备用镜头拍到贵宾席也在播我们的比赛。二丫抄下三排座号。「嘴上说咱们造假，怎么还偷看？」','拿双机位对账，追讨转播费',1,'silk'],
   ['你卖了备用镜头。二丫粘的那片镜片倒映出一屋子贵宾。原来他们在偷看直播。「这回收他们多少钱？」','拿镜片拍下的座号收钱',2,'counter'],
   ['有贵宾在跟着二丫背试镜词，连她念错的字都一样。偷接直播的线就在椅背底下。','请二丫开播，当场收订金',0,'fire']
  ],
  q21:[
   ['体检官盯着卵壳上的蓝门，开价一万。小石把手捂在画上。「这扇门在押运车的后头，他怎么知道？」','请小石把车标描清，留下原画',0,'thunder'],
   ['体检官开价买画。他盯的却是小石照着你的步法画的脚印。你故意踩错一步，他立刻喊「门在另一头！」','照他指的方向追问下去',2,'edge'],
   ['小石画完梦里的押运车，体检官就来买画，连车里有几排座位都知道。小石站到你身后，悄悄摇头。','先收看画钱，画还归小石',1,'tonic']
  ],
  q22:[
   ['黑匣子断了电。二丫接上裁判席的读卡器。同一枚章，盖在开赛名单上，也盖在禁止救援的命令上。','把盖着同一个章的两道命令带走',0,'blood'],
   ['你卖了零件，读卡器认不出空壳。二丫把壳上的编号抄进查档单。值班员递来一叠当日判罚记录。','凭编号调出越线那一帧',1,'rush'],
   ['团长把保管回执往桌上一放。「想收走证据？行，先给我一份盖章的副本。」值班员开始一张张复印。','等团长拿到最后一张',2,'surge']
  ],
  q30:[
   ['频道被掐了，付费的贵宾先闹起来了。一箱麦子正往外运。二丫盯着箱上的红灯。「他们敢断直播，敢断送饭吗？」','接上货箱，让付费观众转播',0,'stoke'],
   ['管理员封了直播，却忘了收回那张欠费回执。二丫发现印章也能开货运频道。一箱麦子正要出港。','用回执把名单送到记分台',2,'returnStep'],
   ['后排的孩子把小板凳垫在脚下，踮起脚在货箱上写了地址。二丫抱着药箱挤上货车。「先把手伸出来，放录像我来。」','让她包扎，把地址交给她',1,'rebut']
  ],
  q31:[
   ['小石沿路贴了蓝门的画。门口一双旧鞋还在动，鞋里藏了孩子的脚。「别喊，医师在对面。」','照画推开蓝门，带孩子们走',0,'counter'],
   ['小石用见面礼买的蓝蜡笔派上用场了。玻璃上全是往外跑的小人。最后那个，指着你脚边的消防锤。','照小石画的箭头砸开玻璃',1,'returnStep'],
   ['你还记得体检官说漏嘴的那条路。尽头是值班室。医师手里攥着工牌，门里有人轻声叫他爸爸。','让医师自己刷开那扇门',2,'rebut']
  ],
  q32:[
   ['团长递上登记章，书记员退回来十二张收据。「只能填一名买主。」历飞雨把椅子一张张拖开。「他们把地球卖了十二回，你叫谁出去？」','把十二名买主全部请上证人席',0,'stoke'],
   ['裁判席的回放里有十二个买主。二丫一眼认出其中一个，刚才在门外出钱要她销毁副本。','先给二丫送一份副本',1,'counter'],
   ['最后一张复印件是寄存单。同一颗地球，寄存费却收了十二笔。买主追到庭上，都说自己才是头一个。','让十二个人当庭出示缴费单',2,'edge']
  ]
 };
 function routeText(a,k,ev){
  const last=data().road['q'+(a-1)+k],link=follow['q'+a+k]?.[last];
  const line=link?link[0]:ev.text;
  const shared={'q20':'二丫查到一条偷接直播的线。','q21':'有人要买小石的画。','q22':'团长找到裁判席那台读卡器。','q30':'货箱底下有条没断的转播线。','q31':'二丫找到了关孩子的那间病房。','q32':'书记员数了数，地球竟然有十二个买主。'};
  const scene=link?line:(a===1?line:shared['q'+a+k]||line);
  return scene+(link?'　上回相助 · '+Road113.plan(link[3],2).d:'')+(a===3?'　任选一路，第三幕首领生命 −10%。':'')
 }
 function route(a,k,ev){
  const f=data(),id='q'+a+k,last=f.road['q'+(a-1)+k],link=follow[id]?.[last];
  const owner=run;
  return Road113.route(a,k,ev.pool).map((o,i)=>{
   const extra=link?Road113.plan(link[3],2):null,t=link&&link[2]===i?link[1]:actions[id]?.[i]||o.t;
   const d=i===0&&!QCH[k].some(z=>R(z))?o.d.replace(/^.*?升级为 /,'获得遗物 '):o.d;
   return {...o,t,d,r:()=>{
    if(run!==owner||f.road[id]!=null)return '';
    o.r();if(extra)extra.a();f.road[id]=i;
    const reply=replies[id][i];note(t,reply);
    if(a===3)f.epilogue=reply;
    return reply+'　'+d+(extra?'　上回相助 · '+extra.d:'')
   }}
  }).filter(o=>!o.need||o.need())
 }

 function echo(key,array){
  const f=run?.flags?.voyage116;if(!f)return array;
  const lines=[];
  if(key==='shop'&&f.heard['3-2'])lines.push('历飞雨|多放点葱。我答应过一个孩子。');
  if(key==='no'&&f.ending)lines.push('观众|'+f.ending);
  if(key==='no'&&f.epilogue)lines.push('禾二丫|'+['还记得被掐掉的那几秒吗？今天，地球自己开了频道。','小石画的那扇门，又有人从里面推开了。','还记得那十二张收据？现在每张后面都签满了名字。'][routeK()]);
  const at=2;return lines.length?[...array.slice(0,at),...lines,...array.slice(at)]:array
 }
 function lead(id,text){
  const f=run.flags.voyage116;
  if(openings[id]){
   if(canStart(id))return openings[id];
   // 同幕已经有一段来信，后遇的同类事件当场收束。
   return ({mushroom:'小厨子的新汤出锅了。「喝汤、带菌种，还是教我认路？我想把外卖送到擂台边。」',refugee:'十九号拖船的引擎坏了。少年站在驾驶位，想把最后两艘小船带进港。',bounty:'星港赏金榜上贴着你的丑像。悬赏只认这张脸，抓人的倒可以是任何人。',a2ref:'你一脚还在界内，哨声先响了。看台上连对手都在喊「再判一次！」',e3_fan:'一个岩甲族老工人举着石头刻的灯牌。「飞雨，能给夜班的兄弟们留点纪念吗？」'})[id]
  }
  if(id==='sig3')return (decision(f,'sig2')===1?'二丫把探测器吐出的纸卷烘干，递给你。':'你捋平铁匣里的旧纸。')+'这是地球人寄向星海的手稿副本，字却是你写的。「要是哪天想不起自己是谁，记住这几个字。你叫历飞雨。」翻过来，背面全是你偷来的招。';
  if(id==='e3_fold')return '货运工朝身后指了指。「这一间仓库，叠了三层。门只开十秒。想要工钱、找人练手，还是去碰那只会咬人的箱子？」';
  if(id==='e3_white'&&!run.flags.cageNote)return '白袍人拎着一只空兽笼，要你对着镜头谢他救命。你看了一眼笼门。「这手印，怎么是朝外开的？」';
  if(id==='e3_lanjin'&&run.flags.mech88)return '蓝金把修好的机甲停在你面前。「那天你救我。今天练习赛，我不会放水。」';
  if(id==='assist88'&&f?.jobs?.e3_lanjin)return '蓝金的机甲半边卡在闸门下。上回叫你单挑的那只手，现在举着一把扳手等你接。';
  const ended=k=>f?.ends?.[k]||f?.endingId===k;
  const old=revisit[id],entry=old&&f?.seats?.['seat77_'+old[0]];
  let pre=entry===0||entry===1?old[entry+1]:'';
  if(id==='tower99_stove'&&ended('kitchen'))pre+='汤锅旁垫着七把小凳子。你认得。';
  if(id==='tower99_bounty'&&ended('bench'))pre+='墙上还贴着两张悬赏令，一大一小。小的那张，有人添了两撇胡子。';
  if(id==='tower99_lamp'&&ended('dawn'))pre+='十九号拖船停在岸边。你一眼就认出了船头的灯。';
  if(id==='seat88'&&ended('stands'))pre+='四十个工友刚下夜班。';
  if(id==='tower99_archive'&&ended('ledger'))pre+='计分员在封皮上圈了一行日期。「这份判罚，也是提前写好的。」';
  if(id==='icecave'&&f?.heard?.['1-1'])return '冰里有人念着你的名字。团长给你看过的悬赏令，就冻在里面。「捉拿」那两个字，果然给人划了。';
  if(id==='smith'&&f?.heard?.['0-1'])return '「这把扳手怎么缺了个口？」你想起二丫的叮嘱，把一小块核桃壳从缝里抠出来。';
  if(id==='bento'&&f?.heard?.['3-2'])return '小石往你那份饭里又撒了把葱。团长说不饿，肚子却响了三声。';
  return pre+text
 }

 function gallery(index=0){
  clearUI();state='story';
  const names=['日常','交易','开心','担心'],who=['calm','trade','smile','worry'][index];
  const v=setUI('<section class="dock116 faces116"><header><small>禾二丫　／　'+(index+1)+' · 4</small></header><div class="bigpic116"><img alt="禾二丫" title="'+names[index]+'"></div><footer>'+names.map((n,i)=>'<button data-art="'+i+'" class="'+(index===i?'gold116':'')+'">'+n+'</button>').join('')+'<button id="back116">返回</button></footer></section>','port116');
  pic(v,'.bigpic116 img',Mood118.file(who));for(const b of v.querySelectorAll('[data-art]'))b.onclick=()=>gallery(+b.dataset.art);
  v.querySelector('#back116').onclick=()=>home(showRoute82);uiKey=e=>press(e,()=>home(showRoute82))
 }
 function preview(){
  if(!demo116)return;
  newRun();battle=null;run.pos=run.map[0][0];run.pos.done=true;run.boonDone=run.cqDone=run.scrollDone=run.packDone=true;cycle78.assign(run);finishFloor82();computeStats();if(new URLSearchParams(location.search).get('stories')==='1')demoMenu();else home(showRoute82)
 }
 function demoMenu(){
  if(!demo116)return;
  state='story';battle=null;clearUI();
  const demos=['mushroom','bounty','refugee','a2ref','e3_fan','sig1','smith','mirror','bento'];
  const v=setUI('<section class="slip116 menu116"><small>独立演练　／　不写入正式存档</small><h2>挑一段江湖往事</h2><p>长故事会直接接到下一回。重选同一段，看看另一条路。</p><div class="topics116">'+demos.map((k,i)=>'<button data-demo="'+k+'">'+(i<6?'三回 · ':'')+esc(({a2ref:'哨声比人快',e3_fan:'只卖半张的票'})[k]||Quest88.by(k).t)+'</button>').join('')+'</div><button id="back116" class="gold116">回到船舱</button></section>','port116');
  for(const b of v.querySelectorAll('[data-demo]'))b.onclick=()=>{
   const heard=data().heard;newRun();run.pos=run.map[0][0];run.pos.done=true;run.boonDone=run.cqDone=run.scrollDone=run.packDone=true;cycle78.assign(run);finishFloor82();run.crystals=200;run.hp=62;data().heard=heard;
   const stage=chapters[b.dataset.demo]?.[0]||1;run.act=stage;run.base=[0,0,15,25][stage];run.score2=0;computeStats();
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
 const portraits=new WeakMap();
 function bustArt(g,im,x,y,z){
  let bust=portraits.get(im);
  if(!bust){
   const c=document.createElement('canvas');c.width=c.height=520;const d=c.getContext('2d');
   d.drawImage(im,0,0,520,520);d.globalCompositeOperation='destination-in';
   const m=d.createLinearGradient(0,335,0,517);m.addColorStop(0,'#000');m.addColorStop(.47,'#000d');m.addColorStop(1,'#0000');
   d.fillStyle=m;d.fillRect(0,0,520,520);bust=c;portraits.set(im,c)
  }
  const a=405*z;g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(bust,-a*.5,-a,a,a);g.restore()
 }
 return {sun,bustArt,home,preview,canStart,route,routeText,conclude,receipt,flags,lead,enter,settle,dash,first,due,mail,episode,echo,data,arts}
})();

