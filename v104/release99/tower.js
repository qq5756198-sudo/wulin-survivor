// V99. Each numbered encounter keeps its old world floor, even across intermediate stops.
const Tower99=(()=>{
 const {min,max,round,ceil,floor,cos,sin,PI}=Math;
 const routes=[0,1,3,4,6,7,8],split=[1,2,3,6,7];
 const fallback=[null,'mine','shade','archive',null,null,'borrow','ferry',null];
 const s99=()=>run.a84.tower99,roll=xs=>shuffle([...xs]);
 const effects=()=>s99().effects;
 const info={
  chain:['event','黑牢来信','救人或追拿押运官','seal'],
  once:['event','借命当铺','把明天的血借给今天','snow'],
  forge:['event','两头的锤','锤头两面，各有妙用','court'],
  lost:['event','失物招领','你的扳手被人拿去领赏了','port'],
  bridge:['event','收桥的人','过一座会消失的桥','fleet'],
  auction:['event','一块钱的星球','拍卖台下有人在加价','court'],
  lamp:['event','逆行灯船','救下的船会再回来','fleet'],
  rain:['event','缝天婆婆','卖几针，能把天缝住','atlas'],
  bounty:['event','悬赏我自己','让猎人带着赏金上门','snow'],
  mirror:['dream','镜中偷拳','镜子里的你会多打一招','snow'],
  stove:['dream','一碗不凉的面','有人等他回家吃饭','diner'],
  years:['dream','明天的我','一封来自明日的战报','snow'],
  bell88:['event','迟到的开场锣','替擂台定一次规矩','court'],
  sky88:['event','云海修船铺','修船，还是修你？','port'],
  seat88:['event','空着的前排','给老朋友留张票','throne'],
  shop:['shop','禾星商队','花晶石买秘籍和遗物','port'],
  rest:['rest','打坐','调息、演武或推演武功','snow'],
  treasure:['treasure','遗迹宝箱','开箱取宝','port'],
  fight:['battle','追捕队','击破护卫机，夺回晶石','fleet'],
  clash:['battle','断后','掩护最后一艘船撤离','fleet'],
  dice:['gamble','地下擂台','拿身法和武功赢彩头','throne'],
  mine:['battle','押运隧道','赶上囚车，截住押运看守','atlas'],
  shade:['dream','盲拳师','听声偷学一门功夫','snow'],
  archive:['event','藏书暗层','从火里抢回旧卷宗','atlas'],
  borrow:['battle','偷火','潜入赤曜的练功房','throne'],
  ferry:['event','摆渡人','把火种藏在哪里？','fleet'],
  tunnel:['treasure','钥匙密道','开囚车暗门，直达三阳殿','atlas']
 };
 const make=(f,kind,names)=>({f,kind,nodes:names.map((id,j)=>({id,j,next:[]})),choice:-1});
 function link(row,next){
  const size=row.nodes.length,n=next.nodes.length;
  for(const [j,o] of row.nodes.entries()){
   const lo=floor(j*n/size),hi=ceil((j+1)*n/size)-1;
   o.next=Array.from({length:hi-lo+1},(_,k)=>k+lo);
   if(size===2&&n===2&&(j===row.cross||o.id==='arena'))o.next=[0,1];
   if(n===2&&next.kind==='gate'&&(size===3||o.id==='arena'||size===2)&&!o.next.includes(next.nodes.findIndex(k=>k.id==='arena')) )o.next=[0,1]
  }
 }
 function generate(r){
  const rows=[],bag=roll(['once','forge','lost','bridge','auction','rain','bounty','years','mirror','bell88','sky88','seat88']);
  const shops=roll(['shop','treasure','rest']),trials=roll(['fight','dice','clash']);
  function add(row){
   row.cross=ri(0,1);rows.push(row);
   if(rows.length>1)link(rows[rows.length-2],row)
  }
  for(let f=0;f<9;f++){
   if(routes.includes(f)){
    const group=({
     0:['chain',pick(['treasure','fight']),pick(['years','bell88','mirror'])],
     1:['shop',null,'fight'],
     3:[shops[0],null,trials[0]],
     4:['lamp','rest',null],
     6:[shops[1],null,trials[1]],
     7:[shops[2],null,trials[2]],
     8:['stove','shop','rest']
    })[f];
    if(f===0)bag.splice(bag.indexOf(group[2]),1);
    add(make(f,'stop',roll(group.map(k=>k||bag.pop()))))
   }
   add(make(f,'gate',split.includes(f)?roll(['arena',fallback[f]]):['arena']))
  }
  const cursor=rows.findIndex(row=>row.f===r.a84.next);
  for(const row of rows.slice(0,cursor)){
   row.choice=row.kind==='gate'?row.nodes.findIndex(n=>n.id==='arena'):-2
  }
  return {rows,cursor,from:cursor,effects:{},last:'',version:99}
 }
 function prepare(){
  const a=run.a84;
  if(!a.tower99||a.tower99.version!==99||!Array.isArray(a.tower99.rows)||a.tower99.rows[a.tower99.cursor]?.f!==a.next){
   a.tower99=generate(run);
   // Old saves were written just before their scripted encounter. Do not force any replay.
   if(a.next>0)a.tower99.last='已接续第 '+(36+a.next)+' 层，武功和遗物都在。'
  }
  const t=s99();t.busy=null;
  if(t.effects.key){
   const row=t.rows.find(r=>r.kind==='gate'&&r.f===1);
   const lane=row.nodes.find(n=>n.id==='mine');
   if(lane&&row.nodes.length===2)row.nodes.push({id:'tunnel',j:2,next:[0,1]});
   const prev=t.rows[t.rows.indexOf(row)-1];for(const n of prev.nodes)n.next=[0,1,2]
  }
 }
 function open(t=s99()){
  const row=t.rows[t.cursor],prev=t.rows[t.cursor-1];
  if(!row)return [];
  if(t.cursor===t.from||!prev||prev.choice<0)return row.nodes.map(n=>n.j);
  return prev.nodes[prev.choice].next.slice()
 }
 function step(j,text=''){
  const t=s99(),row=t.rows[t.cursor];if(!row||row.choice>=0||!Number.isInteger(j)||!row.nodes[j])return false;
  if(t.wide){
   const future=t.rows.slice(t.cursor).find((r,i)=>t.rows[t.cursor+i+1]?.nodes.length>1);
   if(future)for(const p of future.nodes)p.next=t.rows[t.rows.indexOf(future)+1].nodes.map(n=>n.j);
   delete t.wide
  }
  row.choice=j;t.last=text;t.cursor++;t.busy=null;
  return true
 }
 function won(i){
  const t=s99();if(!t)return;
  const row=t.rows[t.cursor];
  if(row?.f===i&&row.kind==='gate')step(row.nodes.findIndex(n=>n.id==='arena'));
  if(t.effects.inBet){run.crystals+=135;t.effects.bet=false;t.effects.inBet=false}
  if(t.effects.debt){run.crystals=max(0,run.crystals-t.effects.debt);t.effects.debt=0}
 }
 function complete(){
  const t=run?.a84?.tower99,q=t?.busy;
  if(!q||q.step!==t.cursor)return false;
  const row=t.rows[t.cursor],o=row.nodes[q.j];if(!o)return false;
  const name=info[o.id][1],a=run.a84;
  if(row.kind==='gate'){
   run.pos=run.map[row.f][0];run.pos.done=true;finishFloor82();a.next++;a.rest=false;
   a.past=({1:'从牢底传来一声咳嗽。有人在替整座塔承重。',2:'盲拳师教你的第一件事，是别被太阳晃了眼。',3:'四百多年前，地球早就够格晋阶。是白昼亲笔划掉了它。',6:'赤曜一掌拍下，你从他手指缝里偷来一星火。',7:'火种过了禁门。打败岳无疆，再替他打开五道锁。'})[row.f]
  }
  if(run._shopC!=null){if(run._shopC>run.crystals)qInc('spend',run._shopC-run.crystals);run._shopC=null}
  if(!step(q.j,q.note||(row.kind==='gate'?a.past:'已走过「'+name+'」。')))return false;
  clearUI();Act84.map();return true
 }
 function home(){Act84.write('wlxcz_act4_progress',run);Save97.auto();showTitle()}
 function heal(){
  const a=run.a84;if(a.rest||run.crystals<75||run.hp>=S.maxHp)return;
  run.crystals-=75;a.rest=true;healPct(.3);sfx('lv');Act84.map()
 }
 function join(b){
  const t=s99();if(!t)return;
  const a=t.effects,s=b.a84;
  if(a.freed&&s.i>=1)Act84.addAlly(s,'燕九','r_ting',-84,70);
  if(a.escort&&s.i===4){Act84.addAlly(s,'七号拖船','e_eng',-102,-56);player.inv=max(player.inv,4)}
  if(a.rival&&s.i===5){s.e.hp=ceil(s.e.hp*.84);a.rival=false}
  if(a.map&&s.i===8){s.e.hp=ceil(s.e.hp*.90);a.map=false}
  if(a.brace){a.brace=false;player.inv=max(5,player.inv)}
  if(a.bet&&!a.inBet){a.inBet=true;hurtRaw(ceil(S.maxHp*.1))}
  if(a.charge||(a.peak&&s.i===8)){a.charge=false;b.ult=run.ultNeed;run.ultClock=ULT_CD}
 }
 function saveLife(b){
  const a=run?.a84?.tower99?.effects;
  if(!a?.thread||b.dead||b.won)return false;
  a.thread--;run.hp=ceil(S.maxHp*.30);player.inv=2.2;puff(player.x,player.y,23,'#87ffff',180,4,.55);return true
 }
 function arena(f){
  const c=Act84.cfg[f],t=s99(),a=t.effects;
  let echo='';
  if(f===1&&a.freed)echo='燕九拎着半截锁链赶来了。「上回你撬我的锁，这回我来砸他的门。」';
  if(f===4&&a.escort)echo='黑暗中亮起三盏船灯。「认得我们吗？跟着灯走！」';
  if(f===5&&a.rival)echo='帝无咎扔下了金甲。「你替我修了枪，我也不能占你便宜。」';
  if(f===8&&a.noodles)echo='岳无疆摸到碗底刻着的字，忽然笑了。「小满还记得我不吃葱啊。」';
  const v=setUI('<section class="ring84 start99" style="--glow:'+c.hi+';--dark:'+c.lo+'"><header><b>第 '+c.f+' 层 · '+c.scene+'</b><button id="back99">返回塔图</button></header><div class="brief84"><figure><img alt="" src="'+Act84.poster(c)+'"><figcaption>'+c.role+'</figcaption></figure><article><small>'+c.scene+'</small><h2>'+c.n+'</h2><p>'+(echo||c.line)+'</p><div class="goal84">'+c.tip+'</div></article></div><div class="prep84"><b>生命 '+ceil(run.hp)+' / '+S.maxHp+'</b><span>晶石 '+run.crystals+'</span><button id="tal99">天赋囊</button><button class="go99" id="go99">'+(f===8?'挑战岳无疆':'上阵')+'</button></div></section>','sky84');
  const ok=v.querySelector('#go99');
  v.querySelector('#back99').onclick=Act84.map;v.querySelector('#tal99').onclick=tBagPanel;
  ok.onclick=()=>{
   if(UI.firstElementChild!==v||state!=='map'||ok.disabled)return;
   ok.disabled=true;Act84.write('wlxcz_act4_progress',run);
   run.pos=run.map[f][0];run.pos.gift=-1;
   startBattle(run.pos.type)
  };
  uiKey=e=>{if(e.repeat)return;if(e.code==='Escape')Act84.map();else if(e.key==='1')ok.click();else press77(e,ok)}
 }
 function visit(j){
  const t=s99(),row=t.rows[t.cursor];
  if(state!=='map'||t.busy||!row||!open().includes(j))return;
  const o=row.nodes[j];if(o.id==='arena')return arena(row.f);
  t.busy={step:t.cursor,j,note:''};clearUI();state='event';
  const fn={rest:showRest,shop:showShop,treasure:showTreasure,dice:showGamble}[o.id];
  if(fn)return fn();
  if(['bell88','sky88','seat88'].includes(o.id))return Quest88.show(nodeDone,Quest88.by(o.id));
  story(o.id)
 }

 function setTrial(b,z,enemy){
  if(z.key==='race'){
   const x=min(205,VW*.32),y=min(146,VH*.265);
   const marks=z.mark99==='锁'?[[-1,-.72],[1,-.72],[0,1]]:z.mark99==='灯'?[[-.88,.68],[0,-1],[.88,.68]]:z.mark99==='卷'?[[1,0],[.25,-1],[-1,.1],[-.22,1]]:[[-1,.36],[0,-1],[1,.36]];
   z.items=marks.map(([a,c])=>({x:x*a,y:y*c}));
   if(z.guards99)z.targets.push(enemy(b,z.guards99,0,Quest88.power()*4,z.guards99));
   if(z.mark99==='灯')for(const q of z.items){q.home=q.x;q.base=q.y}
   z.wave=.9
  }
  if(z.name99&&z.targets.length)z.targets[0].name=z.targets[0].n=z.name99
 }
 function hazards(b,z){
  if(z.mark99==='灯')for(const [i,q] of z.items.entries())if(!q.got){q.x=q.home+cos(i*2+b.time*1.6)*31;q.y=q.base+sin(i*2+b.time*1.3)*20}
  if(!z.wave||b.time<z.wave)return;
  const a=(floor(z.wave)%2?PI/2:0)+(z.mark99==='卷'?PI*.24:0);
  b.lasers.push({x:player.x-320*cos(a),y:player.y-320*sin(a),ang:a,t:0,warn:.91,fire:.2,len:640,w:18,dmg:ceil(S.maxHp*.12),hit:false});
  z.wave+=1.69
 }
 function marker(g,x,y,k){g.fillStyle='#fff6ac';g.fillText(k,x,y)}
 function verdict(z,ok){
  if(!ok){
   z.loss99='失去 '+(z.lose||ceil(S.maxHp*.10))+' 点生命，至少留 1 点。可继续上塔。';
   if(s99()?.busy)s99().busy.note=z.o.t+'没成功。下一条路，还能自己选。'
  }
 }
 function story(id){
  const a=effects(),v=s99(),f=run.a84.next;
  const opt=(t,d,fn,echo,trial)=>({t,d,r:()=>{fn();s99().busy.note=echo||d},tag:trial?'挑战':'',trial});
  const race=(title99,mark99,dur,guards99)=>({key:'race',title99,dur,lose:10,foes:0,freeOrder99:true,mark99,guards99});
  const duel=(title99,key,dur,name99,foes=1)=>({key,title99,dur,name99,foes,lose:10});
  const cash=n=>()=>{run.crystals+=n},recover=p=>()=>healPct(p);
  const steal=()=>Quest88.talent(['s12','s9','ren','xi','guard85','range85','foot85'].filter(k=>TAL[k]));
  const bonus=()=>{run.flags.burst88=true},crack=()=>{a.brace=true};
  const retreat=()=>opt('先喘口气','回复少量生命，继续上塔',recover(.12));
  const tales={
   chain:()=>['铁门底下塞出一张冠军证。背面用血写着「我叫燕九。赢了，他们就把我锁这儿了。」门外，有人正带着钥匙往楼上跑。','bounty',[
    opt('撬开三道锁','12 秒内碰到三把锁。燕九从第 37 层起并肩作战。',()=>{a.freed=true},'燕九拎起半截铁链。「下回再拿冠军，我知道该砸谁了。」',race('拆锁','锁',12,'jailer')),
    opt('追押运官','14 秒内击倒他。第 37 层多一条藏宝密道。',()=>{a.key=true},'搜到一串钥匙。第 37 层墙后，亮起第三条路。',duel('夺钥匙','jailer',14,'押运官')),
    opt('把冠军证传上大屏','拿到观众送来的 65 晶石。',cash(65),'看台静了几秒。随后，有人扔下来第一把扳手。')
   ]],
   once:()=>['柜台里坐着个满头白发的历飞雨。「借吧。反正还钱的总是我。」他把账本翻到最后一页。你已经签过七次了。','spring',[
    opt('再签一次','立刻回满血。下次擂台获胜扣 95 晶石，不够就扣到零。',()=>{run.hp=S.maxHp;a.debt=95},'老人叹了口气。「第八次。」'),
    opt('把签名那页偷走','击败账本里爬出的自己，获得一次擂台复活机会。',()=>{a.thread=(a.thread||0)+1},'白发的你摸了摸头发。「嘿，黑回来了。」',duel('击败旧影','shadow',15,'白发历飞雨')),
    opt('今天我来还','付 25 晶石，生命上限和当前生命各加 16。',()=>{run.crystals-=25;run.stat.maxhp+=16;run.hp+=16},'老人拿回了第一个十年。')
   ].filter((_,i)=>i!==2||run.crystals>=25)],
   forge:()=>['老铁匠说，锤头这边修兵器，那边修脾气。墙上挂着一杆折断的长枪，枪尾刻着「帝无咎」。','forge',[
    f<=4?opt('把他的枪修好','帝无咎卸甲迎战，第 41 层开局少 16% 生命。',()=>{a.rival=true},'枪托下压着一张纸条。「欠你一件金甲。」'):opt('给帝无咎打副护腕','下场擂台开局无敌 5 秒。',crack,'「我挡头一轮。你放心出招。」'),
    opt('给扳手开刃','磨去 8 点生命，所有武功伤害加成提高 6%。',()=>{hurtRaw(8);run.stat.dmg+=.06},'「好家伙，修船的比打仗的还锋利。」'),
    opt('试试另一头','撑过 10 秒试锤，偷学一门天赋。',steal,'挨完这顿，连铁匠的运气法也学会了。',duel('避开锤风','mind',10,'老铁匠'))
   ]],
   lost:()=>['招领处挂着十二把一模一样的扳手。你刚伸手，十二个「历飞雨」同时喊了声「我的！」','mirror',[
    opt('揪出卖假货的','18 秒内摆平两个冒牌货。获得 110 晶石。',cash(110),'冒牌货嘀咕着分了账。你这才发现，自己也拿了两份。',duel('打假','shadow',18,'假历飞雨',2)),
    opt('拿走最旧的那把','下一场擂台开局蓄满偷天换日。',()=>{a.charge=true},'手柄上还刻着那道歪歪扭扭的「历」字。')
   ]],
   bridge:()=>['桥收了一半。桥头坐着个孩子，一边摇绞盘，一边背「每放跑一个人，就扣我爹一年的工钱」。','warship',[
    opt('我来转，倒着转','11 秒内踩亮三处桥钉。打开下一处分岔的所有去路。',()=>{v.wide=true},'孩子把绞盘往江里一扔。「爹，下工啦！」',race('接桥','钉',11)),
    opt('找工头领工钱','击败工头，取回 90 晶石。',cash(90),'孩子揣起欠条，回去给他爹报信了。',duel('讨工钱','guard',14,'工头'))
   ]],
   auction:()=>['一颗住着八百万人的星球，起拍一块晶石。后排有个老太太，正把一辈子攒的硬币倒在桌上。「我想买回我家。」','zhaoqin',[
    opt('把地契递给她','躲过守卫，抢到三枚契印。她把族里的护身线送给你。擂台濒死复活一次。',()=>{a.thread=(a.thread||0)+1},'她转身就把地契撕了。「省得下回又被谁捡去卖。」',race('夺契','印',12,'guard')),
    opt('把拍卖师也挂上去','打败拍卖师，拿走 95 晶石。',cash(95),'历飞雨敲了三次锤。「没人要。流拍。」',duel('砸场','hunter',14,'拍卖师')),
    retreat()
   ]],
   lamp:()=>['所有战舰都在往外逃，只有一艘破拖船往回开。「七号，你不要命了？」那头说「我弟还没上船。」','warship',[
    opt('替七号点灯','12 秒内追上三盏漂动的航灯。万舰海多一名援军，开局无敌 4 秒。',()=>{a.escort=true},'「七号收到了。兄弟俩都在，待会儿见。」',race('点灯','灯',12,'guard')),
    opt('把我的炮拆给你','下场擂台开局 8 秒内伤害提高 40%。',bonus,'七号朝你鸣了两声笛。炮管还在发烫。'),
    retreat()
   ]],
   rain:()=>['一位老婆婆抓住你衣角，朝天上比了比。「你看这天裂得，刚好够我穿两针。你帮我拽住线头。」','tea',[
    opt('给她穿针','11 秒内穿过三个针眼。擂台濒死时回到 30% 生命一次。',()=>{a.thread=(a.thread||0)+1},'婆婆剪断线头，在你心口悄悄多缝了一针。',race('穿针','眼',11)),
    opt('把衣服补一补','护甲加 2。',()=>{run.stat.armor+=2},'她补好了你袖子里藏钱的那道暗袋。')
   ]],
   bounty:()=>['你走进悬赏铺，摘了自己的画像。「人我带来了。钱呢？」老板往门后一指，两名猎人同时拔刀。','bounty',[
    opt('先拿钱，让他们追','下场擂台两名猎人加入敌方。赢了拿 130 晶石。',()=>{run.flags.pursuit88=(run.flags.pursuit88||0)+1;run.flags.pay88=130},'两道脚步声一路跟到擂台。'),
    opt('关门，私下谈','18 秒内打赢两名猎人，拿 80 晶石。',cash(80),'老板数了三次钱才肯开门。',duel('夺赏','hunter',18,'猎人',2)),
    opt('卖个签名就走','获得 25 晶石。',cash(25),'你把画像翻过来，签了老板的名字。')
   ]],

   mirror:()=>['你打了一套拳。镜子里的你多打了一式，还嫌弃地摇了摇头。「这招，明年你才学得会。」','mirror',[
    opt('明年太久了','15 秒内击倒镜像，偷学一门天赋。',steal,'历飞雨抹掉嘴角的血。「还真是我教得好。」',duel('破镜','shadow',15,'镜中人')),
    opt('跟着它打半套','下一场擂台开局蓄满偷天换日。',()=>{a.charge=true},'镜子碎了。你的手还在往下打。')
   ]],
   stove:()=>['小满端着一碗面，在台阶上睡着了。有人来换过一百次汤。碗底写着六个字「爷爷，不放葱了」。','tea',[
    opt('替她把面送上去','带着面见岳无疆。他会认出那只碗。下场擂台开局无敌 5 秒。',()=>{a.noodles=true;crack()},'你把碗端平。最后一段路，一滴汤也没洒。'),
    opt('再煮一碗，我陪她等','回复 55% 生命。',recover(.55),'「我爷爷也这样，吃完了才问多少钱。」')
   ]],
   years:()=>['一张明天的战报掉在你脚边。「天魔历飞雨，在第 '+(f+36)+' 层身亡。」翻到背面，赔率一赔八。落款是你自己。','bounty',[
    opt('押自己一把','下场擂台开局生命少 10%，赢下擂台拿 135 晶石。',()=>{a.bet=true},'你给死讯打了个叉。「先把钱备好。」'),
    opt('看清楚我怎么死的','下场擂台开局无敌 5 秒。',crack,'你记下了那一刀会从哪儿来。')
   ]],
   fight:()=>['追捕队拖着一车没收的盘缠。领头那台护卫机问你「失主姓名？」历飞雨看了看满车的银子。「都姓历。」','duel',[
    opt('连车一起劫','18 秒内击破两台护卫机。获得 115 晶石。',cash(115),'车底还有一笔运费。你也拿了。',duel('截车','guard',18,'追捕队',2)),
    opt('只抢领头那台','12 秒内击破一台护卫机。获得 60 晶石。',cash(60),'「这点，够买碗面了。」',duel('夺回盘缠','guard',12,'护卫机'))
   ]],
   clash:()=>['渡船超载了一个人。船夫问「谁肯留下？」你把他推回舱里，扳手往肩上一扛。「你留下，谁开船？」','warship',[
    opt('守到他们走远','撑过 13 秒追兵，获得 95 晶石，回复 20% 生命。',()=>{run.crystals+=95;healPct(.2)},'船灯在远处眨了三下。人齐了。',duel('守住渡口','escort',13,'追兵',2)),
    opt('斩断缆绳，送船一程','下一场擂台开局 8 秒内伤害提高 40%。',bonus)
   ]],
   mine:()=>['囚车在脚下轰隆作响。车厢里有人用指节敲了三下，正好和狱主开门的节奏一样。','bounty',[
    opt('跟着敲击声救人',a.freed?'击倒看守，救下囚车里的人。获得 55 晶石。':'击倒看守，救下燕九一行，获得 55 晶石。',()=>{a.freed=true;run.crystals+=55},a.freed?'燕九在山道上接应，带着囚车里的人撤了出去。':'铁门开了。燕九把锁链扛在肩上，跟你上了三阳殿。',duel('解开铁门','jailer',15,'押运看守')),
    opt('给囚车换个方向','躲过 10 秒追捕，回复 30% 生命。',recover(.30),'车厢里挤满了冠军。最老的一个，已经忘了自己赢过谁。',duel('调头','escort',10,'追兵',2))
   ]],
   shade:()=>['三轮太阳照得人睁不开眼。一位盲拳师却在替人带路。「你们看得见的，怎么反倒不敢走了？」','duel',[
    opt('闭眼接招','撑过 12 秒，偷学一门天赋。若已学全，得 160 晶石。',steal,'他一收拳，你跟着也收了。「小子，你偷得真快。」',duel('躲过拳风','mind',12,'盲拳师')),
    opt('给师父带个路','冲刺冷却缩短 10%。',()=>{run.flags.quick88=true},'没走几步，你就被他落在后面。')
   ]],
   archive:()=>['卷宗上记着四百一十二年前那一战。地球人打退了虫群。晋阶那栏写着「准」。有人又拿红笔添了个「不」字。','forge',[
    opt('抢出四页原件','14 秒内收集四页，拿到封印图。岳无疆开局少 10% 生命。',()=>{a.map=true},'背面画着五道锁，每把锁的钥匙都在议长手上。',race('抢卷','卷',14,'fire')),
    opt('记住签名','白昼亲笔。下一场擂台开局蓄满偷天换日。',()=>{a.charge=true},'「白昼。好，你的字我认得了。」')
   ]],
   borrow:()=>['练功房里有一只手，反复演练同一招。你照着打了一遍，手心多了点青火。隔壁传来赤曜的声音。「谁在学我？」','forge',[
    opt('再来一遍','打散火灵，偷学一门天赋。',steal,'赤曜赶到时，墙上只剩一枚比他还正的掌印。',duel('降伏火灵','fire',15,'火灵')),
    opt('把火藏进扳手','下一场擂台开局 8 秒内伤害提高 40%。',bonus,'「借点火，回头还你。」')
   ]],
   ferry:()=>['摆渡人指着关口的搜身灯。「赤曜在找那点火。查到了，咱俩都走不了。」他嘴上说着，船却没停。','warship',[
    opt('拆成三盏船灯','12 秒内收回三点青火。见岳无疆时偷天换日蓄满。',()=>{a.peak=true},'摆渡人提起一盏空灯。「你看，谁还没有个火种？」',race('收火','灯',12,'fire')),
    opt('我来引开搜身灯','撑过 11 秒。获得 75 晶石。',cash(75),'船夫塞给你一把零钱。「他们问起，就说你没见过我。」',duel('引走追兵','flag',11,'巡查兵',2))
   ]],
   tunnel:()=>['钥匙插进去，石墙翻了个面。牢里挂着历届冠军的兵器，每件都贴着同一张纸条。「赛后归还。」','forge',[
    opt('把兵器还给活人','燕九带着兵器归队，之后的擂台加入战斗。',()=>{a.freed=true},'燕九抓起一根旧铁棍。「说是赛后，等了三十年。」'),
    opt('拿走狱主的私藏','获得 140 晶石。',cash(140),'私藏上了三把锁。你刚好有三把钥匙。')
   ]]
  };
  const [text,art,options]=tales[id]();
  return Quest88.show(nodeDone,{id:'tower99_'+id,t:info[id][1],text,art,scene99:info[id][3],make:()=>options})
 }

 let watch;
 const types={event:'奇遇',dream:'异闻',battle:'挑战',treasure:'宝箱',elite:'精英',boss:'幕主',shop:'商铺',rest:'休整',gamble:'赌局'};
 const hues={event:'#ffce71',dream:'#dfb5ff',battle:'#ffa082',treasure:'#ffe381',elite:'#ff8b83',boss:'#ffcf63',shop:'#83e7ef',rest:'#81efb9',gamble:'#e4adfe'};
 function label(row,o){
  if(o.id!=='arena')return info[o.id];
  const c=Act84.cfg[row.f],id='arena84_'+row.f;
  return [row.f===8?'boss':'elite',c.n,row.f===8?'击破五锁，解救百年守擂人':c.scene+' · 可夺'+RELICS[id].n,'court']
 }
 function equipment(){
  const el=setUI('<section class="panel gear99"><div class="row"><h2>武功与遗物</h2><button class="btn" id="back99">回到塔图</button></div><div class="list99">'+skillRows()+relicRows()+'</div></section>','dim');
  el.querySelector('#back99').onclick=Act84.map;uiKey=e=>{if(e.code==='Escape')Act84.map()}
 }
 function perks(a){
  return [a.freed&&'燕九同行',a.key&&run.a84.next<2&&'密道已开',a.escort&&run.a84.next<=4&&'七号来援',a.thread&&('护身线 ×'+a.thread),a.debt&&'欠款 '+a.debt,a.bet&&'押注 135',a.rival&&'无咎卸甲',a.noodles&&'小满的面',a.map&&'封印图',a.peak&&'塔顶蓄力',a.brace&&'先手护身',a.charge&&'绝招就绪',run.flags.pursuit88&&'猎人追踪'].filter(Boolean).join(' · ')
 }
 function draw(){
  const t=s99(),row=t.rows[t.cursor],av=open(),a=run.a84,progress=perks(effects());
  const gap=(innerHeight<=460?107:127),top=101,Ht=top+(t.rows.length-1)*gap+175;
  const X=(r,j)=>50+(j-(r.nodes.length-1)/2)*(r.nodes.length===2?39:29);
  const Y=i=>top+(t.rows.length-1-i)*gap;
  const stars=Array.from({length:9},(_,i)=>'<i class="'+(a.next===i?'here':a.next>i?'went':'')+'">'+(i+36)+'</i>').join('');
  let lines='',points='',ticks='';
  for(const [i,r] of t.rows.entries()){
   const up=t.rows[i+1],now=i===t.cursor,y=Y(i);
   if(r.kind==='gate')ticks+='<div class="tick99 '+(row.f===r.f?'this99':'')+'" style="top:'+y+'px"><span>'+(36+r.f)+'</span></div>';
   for(const n of r.nodes){
    const j=n.j,x=X(r,j),[k,name,hint]=label(r,n),ok=now&&av.includes(j),done=r.choice===j;
    for(const p of n.next){
     const x2=X(up,p),y2=Y(i+1);
     const past=done&&up.choice===p,ready=done&&i===t.cursor-1&&av.includes(p),out=ok;
     const d='M'+x+' '+y+' L'+x2+' '+y2;
     lines+='<path vector-effect="non-scaling-stroke" d="'+d+'" class="'+(past?'gold':ready?'live':out?'possible':'')+'"/>'
    }
    const cls=(ok?' lit99':'')+(done?' done99':'')+(i<t.cursor&&!done?' skipped99':'')+(i===t.cursor-1&&done?' last99':'')+(k==='boss'?' peak99':'');
    const text=types[k]+' · '+name;
    points+='<button type="button" class="pin99'+cls+'" aria-label="'+(36+r.f)+'层 '+text+'" style="left:'+x+'%;top:'+y+'px;--tone:'+hues[k]+';--ico:var(--ic-'+k+')" '+(ok?'data-route="'+j+'"':'disabled')+'><i></i><span>'+esc(name)+'</span>'+(done?'<u>✓</u>':ok?'<u>'+(av.indexOf(j)+1)+'</u>':'')+'</button>'
   }
  }
  let hint=t.last||a.past||'证物打开了旧货门。铁门背后，有人问你「来换班的？」';
  const hero=Act84.cfg[row.f],prompt=row.kind==='gate'?(av.length>1?'上擂台，或走暗路':'登上擂台'):'选一条路往上走';
  const overview=av.map(j=>[j,row.nodes[j].next.map(k=>t.rows[t.cursor+1]?.nodes[k]).filter(Boolean)]);
  const cards=av.map((j,ii)=>{
   const n=row.nodes[j],[k,name,d]=label(row,n);
   const routesAhead=overview[ii][1],up=t.rows[t.cursor+1];
   const detail=up?.nodes.length>1&&routesAhead.length<up.nodes.length?'往 '+routesAhead.map(next=>label(up,next)[1]).join(' / '):'';
   return '<button type="button" data-road="'+j+'" class="road99" style="--tone:'+hues[k]+';--ico:var(--ic-'+k+')"><i></i><span><b>'+esc(name)+'</b><em>'+types[k]+'</em><small>'+esc(d)+'</small>'+(detail?'<small class="target99">'+esc(detail)+'</small>':'')+'</span><u>'+(ii+1)+'</u></button>'
  }).join('');
  const el=setUI('<main class="tower99"><header class="head99"><h1><small>第四幕</small>天骄塔</h1><nav aria-label="爬塔进度">'+stars+'</nav><button id="home99">回标题</button></header>'+
   '<section class="field99"><canvas aria-hidden="true" width="1100" height="670"></canvas><div class="scroll99" tabindex="0" aria-label="向上滑动查看塔顶"><div class="chart99" style="height:'+Ht+'px"><div class="top99">负天台 · 塔顶</div><svg viewBox="0 0 100 '+Ht+'" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg>'+ticks+points+'<div class="start99label">一号旧货门</div></div></div><button id="loc99">回到第 '+(row.f+36)+' 层</button></section>'+
   '<aside class="side99"><div class="status99"><span>生命 <b>'+ceil(run.hp)+' / '+S.maxHp+'</b></span><span>晶石 <b>'+run.crystals+'</b></span></div>'+
   '<div class="hp99"><i style="width:'+clamp(run.hp*100/S.maxHp,0,100)+'%"></i></div>'+
   '<div class="caption99"><b>第 '+(36+row.f)+' 层</b><span>'+hero.scene+'</span></div>'+
   '<p class="note99">'+esc(hint)+'</p>'+(progress?'<div class="buff99">'+esc(progress)+'</div>':'')+
   '<div class="pick99">'+prompt+'</div><div class="roads99">'+cards+'</div>'+
   '<footer><button id="gear99">武功遗物</button><button id="tal99">天赋囊</button><button id="heal99" '+(a.rest||run.hp>=S.maxHp||run.crystals<75?'disabled':'')+'>'+(a.rest?'已用药':'回血 · 75 晶')+'</button></footer></aside></main>','layer99');
  const q=x=>el.querySelector(x),sc=q('.scroll99'),cv=q('canvas'),loc=q('#loc99');
  SceneArt98.draw(cv.getContext('2d'),1100,670,(['court','atlas','throne','snow','fleet','court','atlas','throne','diner'])[row.f],0);
  const position=()=>{sc.scrollTop=max(0,Y(t.cursor)-min(sc.clientHeight*.67,sc.clientHeight-76));loc.hidden=true};
  position();
  if(typeof ResizeObserver!=='undefined'){watch?.disconnect?.();watch=new ResizeObserver(()=>{if(el===UI.firstElementChild)position()});watch.observe(sc)}
  sc.onscroll=()=>{const d=Y(t.cursor)-sc.scrollTop;loc.hidden=d>34&&d<sc.clientHeight-42};
  loc.onclick=position;
  const select=j=>{if(UI.firstElementChild===el)visit(j)};
  for(const n of el.querySelectorAll('[data-route],[data-road]')){
   const j=+(n.dataset.route??n.dataset.road);
   n.onclick=()=>select(j);
   const hi=v=>{for(const k of el.querySelectorAll('[data-route="'+j+'"],[data-road="'+j+'"]'))k.classList.toggle('hover99',v)};
   n.onmouseenter=n.onfocus=()=>hi(true);n.onmouseleave=n.onblur=()=>hi(false)
  }
  q('#home99').onclick=home;q('#gear99').onclick=equipment;q('#tal99').onclick=tBagPanel;q('#heal99').onclick=heal;
  uiKey=e=>{if(e.repeat||UI.firstElementChild!==el)return;if(e.key>='1'&&e.key<='3')select(av[Number(e.key)-1]);if(e.code==='Home')position()};
  requestAnimationFrame(()=>{if(el===UI.firstElementChild)position()})
 }
 return {prepare,generate,draw,open,visit,complete,won,join,saveLife,verdict,marker,setTrial,hazards,info};
})();
