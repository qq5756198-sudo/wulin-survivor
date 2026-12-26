// V113 只在事件确认后发放奖励。存档只保留有限的计数，不保存回调或战斗对象。
const Road113=(()=>{
 const effects={
  thunder:['响雷','每战前 3 次冲刺在起点震伤近敌'],
  silk:['流云袖','每战前 3 次冲刺扫掉周围普通飞弹'],
  blood:['回春步','每战前 2 次完美闪避各回 9% 生命'],
  edge:['藏锋','每战前 2 次冲刺后，2 秒内必暴击'],
  counter:['反震甲','每战挡一次伤害，震伤近敌'],
  fire:['抢先手','开场 8 秒伤害 +40%'],
  surge:['偷天换日','开场大招充满'],
  rush:['借风','开场 5 秒无敌'],
  tonic:['救命汤','每战受伤后首次低于半血，回 18% 生命'],
  pay:['镖银','领 128 晶石'],
  page:['拆招','随机练功 2 次（无可学时每次换 50 晶石）'],
  seed:['养根','生命和上限各 +24'],
  oath:['背水一战','本局伤害加成 +10%'],
  lens:['瞄准镜','本局暴击率 +6%'],
  box:['旧箱','领一件随机遗物和 35 晶石']
 };
 const late=new Set(['pay','page','seed','oath','lens','box']);
 const list=()=>run?.flags?.road113||[];
 const reg=(key,len=1)=>{
  const shelf=run.flags.road113||(run.flags.road113=[]);
  const prior=!late.has(key)&&shelf.find(q=>q.key===key);
  if(prior)prior.left+=len;
  else shelf.push({key,left:len});
 };
 // 临近终局，不把结算放在打完最后一仗之后。第四幕按实际剩余擂台计算。
 const left=()=>run.act===4?Math.max(1,9-(run.a84?.next||0)):run.act===5?1:Math.max(1,35-gF());
 function plan(key,n=1){
  const due=late.has(key),remaining=left();
  // 开场状态已由其他事件保证时，预览和实收一起改成另一种收益。
  const tower=run.a84?.tower99?.effects;
  if(key==='surge'&&(tower?.charge||((run.ultSave||0)>=(run.ultNeed||100)&&(run.ultClock||0)>=ULT_CD)))return plan('thunder',Math.max(n,2));
  if(key==='rush'&&(run.flags.guard88||tower?.brace))return plan('counter',Math.max(n,2));
  if(key==='fire'&&run.flags.burst88)return plan('edge',n);
  if(due&&(remaining<=1||run.act===3&&gF()>=32)){
   const fallback={seed:'counter',box:'edge',pay:'surge',page:'fire',lens:'edge',oath:'fire'};
   return plan(fallback[key],1)
  }
  const [name,detail]=effects[key],old=!due&&list().find(x=>x.key===key);
  const count=Math.min(n,Math.max(1,remaining-(due?1:old?.left||0)));
  if(!due&&old&&old.left>=remaining)return stat(({edge:'crit',silk:'speed',fire:'area',blood:'speed',rush:'armor',counter:'armor',surge:'cd',thunder:'area',tonic:'armor'})[key],['tonic','counter','rush'].includes(key)?2:key==='edge'?4:6);
  const d=due?('再胜 '+count+' 场，'+detail):((old?'续 '+count+' 战':count===1?'下战':'接下来 '+count+' 战')+' · '+(count===1?detail.replace(/^每战/,''):detail));
  return {d,wait:d,a:()=>reg(key,count),lane:due?'future':'tempo',tag:due?'后劲':name}
 }
 function flags(){
  const a=list(),blood=run?.flags?.donor113?'<div class="flagline">探针 · 伤害 +18%，开局扣 6% 生命</div>':'';if(!a.length)return blood;
  return blood+'<details class="road113"><summary>奇遇回报 · '+a.length+' 项</summary>'+a.map(({key,left})=>{
    const [n,d]=effects[key]||['旧约',''];
    return '<div><b>'+n+'</b>　'+(late.has(key)?'再胜 '+left+' 场':'余 '+left+' 战')+' · '+d+'</div>'
  }).join('')+'</details>'
 }
 function enter(b){
  if(!b||b.trial88||b.road113||!list().length)return;
  const v=b.road113={};
  for(const {key} of list())if(!late.has(key))v[key]=true;
  if(v.fire){if(b.burst88)v.thunder=true;b.burst88=true}
  if(v.rush){if(player.inv>=5)v.counter=true;player.inv=Math.max(5,player.inv)}
  if(v.surge){b.ult=run.ultNeed||100;run.ultClock=ULT_CD}
 }
 function shock(b,p,color,power){
  const r=132;
  tAoE(p.x,p.y,r,tPD()*power,color,false)
 }
 function dash(b,p){
  const q=b.road113;if(!q||b.trial88||b.won)return;
  q.moves=(q.moves||0)+1;if(q.moves>3)return;
  if(q.edge&&q.moves<=2)b.pcT=Math.max(b.pcT||0,b.time+2);
  if(q.silk){
   for(let j=b.ebul.length-1;j>=0;j--){
    const u=b.ebul[j];if((u.r||0)<=10&&(u.x-p.x)**2+(u.y-p.y)**2<=155*155)b.ebul.splice(j,1)
   }
   b.flashes.push({x:p.x,y:p.y,r:155,col:'#73eedf',life:.18,max:.18})
  }
  if(q.thunder)shock(b,p,'#ffc35e',1.25)
 }
 function dodge(b){
  const q=b.road113;if(!q?.blood||b.trial88||b.won||(q.evades||0)>=2)return;
  q.evades=(q.evades||0)+1;healReward112(.09)
 }
 function block(b,p){
  const q=b.road113;if(!q?.counter||b.trial88||b.won)return false;
  q.counter=false;p.inv=Math.max(p.inv,.75);shock(b,p,'#f4d893',1.5);return true
 }
 function took(b){
  const q=b.road113;if(!b.won&&q?.tonic&&!b.trial88&&run.hp>0&&run.hp<S.maxHp*.5){
   q.tonic=false;healReward112(.18);puff(player.x,player.y,9,'#74dfae',88,2,.24)
  }
 }
 function settle(b){
  if(!b?.road113||!b.won||b.dead||b.trial88||b.road113.paid)return;
  b.road113.paid=true;
  const due=[];
  run.flags.road113=list().filter(q=>{
   if(--q.left>0)return true;
   if(late.has(q.key))due.push(q.key);
   return false
  });
  if(!due.length)return;
  const before=Got105.snap();
  for(const key of due){
   if(key==='pay')run.crystals+=128;
   if(key==='page'){upRandSkill('');upRandSkill('')}
   if(key==='seed'){run.stat.maxhp+=24;run.hp+=24}
   if(key==='oath')run.stat.dmg+=.10;
   if(key==='lens')run.stat.crit+=.06;
   if(key==='box'){gainRelic();run.crystals+=35}
  }
  computeStats();
  const result=Got105.diff(before,Got105.snap()).map(v=>v[0]).join('，');
  if(result)Got105.show('奇遇兑现',result,{verb:'',ms:3500})
 }
 // 每种收益共用预览和实际执行，事件可以组合一笔现款与一个有期限的约定。
 const gift=(d,a,lane,tag)=>({d,a,lane,tag});
 const cash=n=>gift('晶石 +'+n,()=>{run.crystals+=n},'cash','现拿');
 const root=n=>gift('生命和上限各 +'+n,()=>{run.stat.maxhp+=n;run.hp+=n},'guard','强身');
 const skill=(n=1)=>gift(n===1?'随机武功升 1 重':'随机武功升 '+n+' 次',()=>{for(let i=0;i<n;i++)upRandSkill('')},'skill','学招');
 const stat=(k,n)=>gift(({dmg:'伤害加成',area:'范围',speed:'移速',cd:'冷却',crit:'暴击率',armor:'护甲'})[k]+(k==='cd'?' -':' +')+n+(k==='armor'?'':'%'),()=>{run.stat[k]+=k==='armor'?n:n/100},k==='armor'?'guard':k==='speed'?'move':'attack','本局');
 function life(p,fallback=plan('tonic')){
  const d=dose112(p);
  return d.gain>=Math.min(12,Math.round(S.maxHp*.08))?gift('立即回 '+d.gain+' 生命',()=>healReward112(p),'heal','急救'):fallback
 }
 const spend=n=>gift('花 '+n+' 晶石',()=>{run.crystals-=n},'cost','交易');
 const bleed=n=>gift('失去 '+n+' 生命',()=>hurtRaw(n),'cost','冒险');
 
 function combine(t,...parts){
  const seen=new Set();
  const a=parts.filter(Boolean).map(p=>{
   if(p.wait&&seen.has(p.wait))return stat('area',6);
   if(p.wait)seen.add(p.wait);
   return p
  });
  const main=a.find(x=>x.lane==='heal')||a.find(x=>x.wait)||a.find(x=>x.lane!=='cost')||a[0];
  const d=a.map(x=>x.d).join('，');
  return {t,d,lane:main.lane,tag:main.tag,wait:a.filter(x=>x.wait).map(x=>x.wait).join('；'),
   r:()=>{for(const x of a)x.a();return d}
  }
 }
 const lane=o=>o.lane||(o.trial?'trial':/获救|复活|追踪|查出|专属|证据|携带|支援/.test(o.d)?'story':/回满|回复|回到/.test(o.d)?'heal':/遗物|天赋|得.*令|护身/.test(o.d)?'item':/上限 \+|护甲|无敌/.test(o.d)?'guard':/升|武功|学会|新招/.test(o.d)?'skill':/伤害|暴击|冷却|范围/.test(o.d)?'attack':/移速|冲刺/.test(o.d)?'move':/积分/.test(o.d)?'score':/晶石/.test(o.d)?'cash':'story');
 function extra(o,...parts){
  if(!o)return o;
  const add=combine(o.t,...parts);
  return {...o,d:o.d.replace(/[，。]$/,'')+'，'+add.d,wait:add.wait,lane:add.wait?add.lane:lane(o),tag:o.tag||(add.wait?add.tag:undefined),
   r:()=>{const msg=o.r();add.r();return msg}}
 }
 function swap(o,...parts){return {...o,...combine(o.t,...parts)}}
 function classify(o){
  const kind=o.trial?'trial':lane(o);
  const labels={trial:'挑战',story:'因缘',skill:'学招',cash:'现拿',guard:'防守',move:'身法',item:'宝物',score:'冲榜',attack:'进攻',heal:'急救',tempo:'助战',future:'后劲'};
  return {...o,lane:kind,tag:o.trial?'挑战':o.tag||labels[kind]||'奇遇'}
 }
 // 每段特殊剧情用原来的条件和标记。只在奖励过弱、重复或无法兑现时重组。
 function small(id,raw){
  const [a,b,c]=raw,more=(t,...g)=>combine(t,...g);
  switch(id){
   case 'yanjia':return [a,more('摇响警铃引开护航兵',cash(65),plan('counter',2)),more('贴出他们的搜身录像',plan('oath',3))];
   case 'wanxiang':return [
    more('答应抽血，留下探针',gift('本局伤害加成 +18%，每战开局扣 6% 生命，至少留 1 点',()=>{run.dmgBonus+=.18;run.flags.donor113=true},'attack','献血')),
    more('反过来抽它一管',life(.38,root(12)),plan('fire',2)),
    more('拆开它，学它怎么瞄准',plan('lens',2),cash(24))];
   case 'pod':return [extra(a,cash(18)),more('拆下警报器当雷管',plan('thunder',2),cash(28)),more('整舱寄回商队',plan('pay',2))];
   case 'mushroom':return [
    more('趁热喝，碗底也别剩',life(.42,root(12)),plan('tonic')),
    more('把那朵想跑的菇种下去',plan('seed',2)),
    more('蘸点汤，教它认路',plan('blood',3),stat('speed',3))];
   case 'fleet':return [extra(a,plan('rush')),more('收他们的引航费',cash(75)),more('等他们贴近再超船',stat('speed',4),plan('edge',2))];
   case 'stone':return [a,extra(b,plan('edge')),more('把陨铁打成一面小盾',plan('counter',3))];
   case 'sig1':return [a,{...more('关掉通讯器，拆出电池',gift('放弃追踪',()=>{run.flags.sig=-1},'story','因缘'),cash(55),plan('surge')),k:'sig11'}];
   case 'sig2':return [extra(a,plan('edge',2)),extra(b,plan('silk'))];
   case 'sig3':return [a,extra(b,plan('edge',2))];
   case 'refugee':return [...raw.map(o=>o.k==='refugee0'?extra(o,plan('counter')):o),more('把手电连成航标',stat('speed',4),plan('silk',2))];
   case 'duel':return [extra(a,cash(25)),b,more('替他卖下一场的票',cash(58),plan('rush'))];
   case 'spring':return [more('下水泡到天亮',life(.5,plan('rush')),plan('silk')),extra(b,stat('armor',1)),more('带一壶，受伤再喝',plan('tonic',3))];
   case 'miner':return [run.crystals<60?more('替他把小石头磨成扣子',root(10),plan('counter')):extra(a,plan('counter')),
    more('抡扳手挖矿',bleed(10),cash(90)),more('认下半条矿脉',plan('box',3))];
   case 'stream':return [extra(a,plan('thunder')),extra(b,cash(12)),more('教观众拆招，等他们交作业',plan('page',3))];
   case 'zealot':return [more('签一半，先拿定金',cash(120),gift('伤害加成 -3%',()=>{run.stat.dmg-=.03},'attack','交易')),
    more('踩着合同借力',stat('speed',6),plan('edge')),more('把手印按在传单背面',plan('counter',2),life(.2,stat('armor',1)))];
   case 'egg':return [R('youti')?more('让幼虫教它找吃的',plan('box',2)):a,more('把空卵壳嵌进护腕',stat('armor',1),plan('counter',2)),more('把它换成出港船票',cash(80))];
   case 'warship':return [a,run.hp<S.maxHp*.65?extra(b,plan('silk')):more('拖走医疗舱',plan('tonic',3)),more('拆下舰首撞角',stat('area',5),plan('thunder',2))];
   case 'seer':return [a,more('请他教我听声辨位',stat('speed',4),plan('blood',2)),more('先留一半，等我自己解',plan('lens',2))];
   case 'bento':return [more('先吃鸡腿',life(.4,plan('rush')),plan('fire')),more('连饭盒塞给团长',cash(35),plan('counter',2)),more('一人一半，拿饭盒育苗',plan('seed',2))];
   case 'gravity':return [more('负重练步',stat('speed',7),plan('blood')),more('卖读数，留下重力环',cash(50),plan('thunder')),more('等重力翻转，再出第一拳',plan('edge',3),stat('crit',2))];
   case 'mirror':return [a,extra(b,cash(35)),more('把它骗进披风里',plan('silk',3),stat('speed',3))];
   case 'bounty':return [more('自己抓自己，当场交人',bleed(12),cash(110)),more('留着画像，等悬赏翻倍',plan('pay',2)),more('把画像贴到假人背上',plan('counter',2),plan('fire'))];
   case 'tea':return [extra(a,root(10)),run.flags.fan?more('请老朋友续杯',cash(52),plan('rush')):extra(b,cash(25)),more('向茶师学滚水烫盏',plan('thunder',3),life(.16,stat('area',3)))];
   case 'crystalrain':return [more('冲进风眼捡整块的',bleed(10),cash(94)),more('用袖口兜住碎晶',cash(32),plan('silk',3)),more('数清雨点之间的空隙',plan('lens',2))];
   case 'envoy':return [R('tongxing')?more('用过期请柬换通行费',cash(75),plan('rush')):a,b,more('拿请柬当战书',plan('oath',3))];
   case 'swordtomb':return [...raw.map(o=>o.k==='swordtomb0'?extra(o,plan('surge')):o.k==='swordtomb1'?extra(o,plan('thunder',2)):o),...(raw.length<3?[more('把碎剑炼成铁布衫',stat('armor',2),plan('counter',2))]:[])];
   case 'dice':case 'a2bet':case 'e3_bet':
    return [a,b,more('留下修靶，拆走弹簧',cash(42),plan('thunder',2))];
   default:return null
  }
 }
 // 大型选项池按原选项编号设计，条件不满足的招式不进入候选。
 function poolOne(id,o){
  const k=o.k;
  if(!k){
   if(id==='a2fung'&&!o.tag)return swap(o,cash(64),plan('counter',2));
   if(id==='e3_white'&&!o.tag)return swap(o,life(.35,plan('rush')),plan('blood',2));
   if(id==='e3_black'&&!o.t.startsWith('卖出'))return swap(o,cash(68),plan('edge',2));
   if(id==='e3_lanjin')return o.trial?(o.trial.foes===1?extra(o,plan('counter',2)):o):swap(o,life(.38,plan('tonic',2)),plan('surge'));
   return o
  }
  const plus=(...p)=>extra(o,...p),redo=(...p)=>swap(o,...p);
  switch(k){
   case 'zhaoqin1':return redo(cash(45),plan('silk',2));
   case 'zhaoqin2':return redo(bleed(10),plan('pay',2),cash(18));
   case 'zhaoqin5':return plus(plan('counter'));
   case 'zhaoqin7':return plus(plan('fire'));
   case 'blackdoc0':return plus(plan('edge',2));
   case 'blackdoc1':return redo(spend(30),life(.45,root(12)),plan('tonic',2));
   case 'blackdoc2':return plus(plan('silk'));
   case 'blackdoc6':return run.hp>S.maxHp*.68?redo(root(12),plan('edge')):plus(plan('rush'));
   case 'blackdoc7':return plus(plan('edge',2));
   case 'blackdoc9':return redo(life(.2,stat('armor',1)),plan('seed',3));
   case 'trapped4':return plus(plan('counter',2));
   case 'trapped5':return {...redo(cash(40),plan('silk',2)),t:'悄悄换掉押运船的弹药'};
   case 'trapped7':return run.flags.fan?redo(cash(60),plan('fire')):plus(cash(30));
   case 'scout3':return plus(plan('oath',2));
   case 'scout4':case 'replay5':return run.flags.bigHunt>=2?redo(plan('lens',2),cash(22)):o;
   case 'scout5':return plus(plan('thunder',2));
   case 'scout8':return plus(plan('page',3));
   case 'scout9':return redo(cash(45),root(9));
   case 'gupool3':return plus(plan('blood',3));
   case 'gupool6':return plus(plan('fire',2));
   case 'gupool8':return {...redo(life(.28,plan('silk')),plan('counter',2)),t:'拿空瓶做一只护心镜'};
   case 'icecave3':return plus(plan('blood',2));
   case 'icecave7':return run.hp>S.maxHp*.68?redo(plan('tonic',3)):o;
   case 'icecave8':return run.flags.iceGuard?redo(plan('counter',3)):plus(cash(22));
   case 'puppets2':return redo(cash(35),plan('thunder',2));
   case 'puppets3':return plus(plan('rush'));
   case 'puppets6':return plus(plan('pay',2));
   case 'puppets8':return redo(cash(45),stat('crit',3));
   case 'replay3':return plus(plan('counter',2));
   case 'replay6':return redo(cash(35),plan('edge',2));
   case 'replay7':return redo(life(.4,plan('tonic',2)),plan('silk'));
   case 'replay9':return plus(plan('fire'));
   case 'smith1':case 'smith2':case 'smith3':return plus(plan('edge',2));
   case 'smith5':return redo(spend(50),stat('armor',2),plan('counter',2));
   case 'smith6':return plus(plan('oath',3));
   case 'smith7':return plus(plan('thunder',2));
   case 'smith8':return redo(life(.35,stat('armor',1)),plan('fire'));
   case 'smith9':return plus(plan('rush'));
   case 'a2seat0':return plus(plan('counter',2));
   case 'a2seat1':return redo(life(.25,plan('tonic')),stat('armor',2));
   case 'a2seat3':return run.hp>S.maxHp*.78?redo(plan('surge'),plan('edge')):plus(plan('surge'));
   case 'a2gene1':return run.hp>S.maxHp*.7?redo(plan('tonic',3),cash(25)):o;
   case 'a2fung0':return plus(plan('thunder',2));
   case 'a2fung2':return plus(plan('seed',2));
   case 'a2ref2':return plus(plan('edge'));
   case 'a2ref3':return plus(plan('counter',run.hp>=S.maxHp?3:1));
   case 'a2cage1':return plus(plan('silk',2));
   case 'a2cage2':return plus(cash(20));
   case 'a2press0':return plus(plan('oath',2));
   case 'a2press3':return run.hp>=S.maxHp?redo(stat('crit',3),plan('tonic',2)):o;
   case 'a2press2':return plus(cash(55),plan('rush'));
   case 'a2train3':return plus(plan('thunder'));
   case 'e3_black0':return plus(plan('box',2));
   case 'e3_black2':return plus(plan('edge',2));
   case 'e3_black3':return plus(plan('surge'));
   case 'e3_fold0':return plus(plan('thunder',2));
   case 'e3_fold2':return plus(plan('counter',2));
   case 'e3_fold3':return redo(life(.4,plan('tonic',2)),stat('armor',1));
   case 'e3_probe0':return plus(plan('counter',2));
   case 'e3_probe2':return plus(plan('lens',2));
   case 'e3_probe3':return plus(plan('edge',2));
   case 'e3_fan0':return redo(life(.4,plan('rush')),plan('silk',2));
   case 'e3_fan1':return plus(plan('fire'));
   case 'e3_fan3':return plus(plan('tonic',run.hp>=S.maxHp?3:2));
   case 'e3_invite0':return plus(plan('oath',2));
   case 'e3_invite3':return redo(life(.3,root(12)),plan('counter',2));
   case 'e3_white0':return plus(plan('edge',2));
   case 'e3_white1':return plus(plan('box',2));
   case 'e3_white2':return plus(plan('blood',2))
  }
  return o
 }
 function mixPool(e,orig,full){
  const id=e.id;
  let group=orig.filter(Boolean).map(o=>poolOne(id,o)).filter(Boolean);
  if(full)return group;
  if(group.length<=3)return group;
  // 有线索时优先兑现。其余名额先挑不同用途，再填同类。保留至少一条无代价的路。
  const cost=o=>o.trial||/花\s*\d|失去|损失|生命\s*-|失败|输掉|生命上限\s*-|交出/.test(o.d);
  const proof=group.find(o=>o.tag==='证据'||o.k==='a2cage0');
  const special=group.filter(o=>o.tag==='专属');
  const lead=proof||(special.length?pick(special):null);
  const need=run.hp<S.maxHp*.45&&group.find(o=>lane(o)==='heal'&&!cost(o));
  const result=[];
  function take(o){if(o&&!result.includes(o)&&result.length<3)result.push(o)}
  take(lead);take(need);
  const random=shuffle(group.slice());
  const flavor=o=>o.trial?'trial':lane(o)==='tempo'?o.tag:lane(o);
  const diff=o=>!result.includes(o)&&!result.some(a=>flavor(a)===flavor(o));
  for(const o of random)if(diff(o))take(o);
  for(const o of random)take(o);
  if(result.every(cost)){
   const free=random.find(o=>!cost(o)&&!result.includes(o));
   if(free)result[result.length-1]=free
  }
  return result
 }
 function named(id,list){
  const [a,b,c]=list;
  switch(id){
   case 'master88':return [a,extra(b,plan('edge',2)),swap(c,cash(75),plan('counter',2))];
   case 'warrant88':return [extra(a,plan('silk',2)),extra(b,plan('fire')),c];
   case 'relay88':return [a,extra(b,plan('seed',2)),extra(c,plan('rush',2))];
   case 'shadow88':return [a,extra(b,plan('edge',2)),extra(c,plan('blood',2))];
   case 'cargo88':return [a,extra(b,plan('silk')),c];
   case 'furnace88':return list.map(o=>o.trial?extra(o,plan('fire',2)):o.t==='拉下闸门'?extra(o,root(14),plan('counter',2)):o.t==='卖掉炉渣'?extra(o,plan('thunder',2)):o);
   case 'runner88':return list.map(o=>o.t==='收下主办方的路费'?extra(o,plan('silk',2)):o.t==='留在起点休息'?swap(o,life(.35,root(14)),plan('counter')):o);
   case 'flag88':return [a,extra(b,plan('counter')),extra(c,plan('edge',2))];
   case 'jail88':return list.map(o=>o.trial?extra(o,plan('thunder',2)):o.t==='偷配钥匙'?extra(o,plan('box',2)):o.t==='卖出牢房图'?extra(o,plan('rush')):o);
   case 'mind88':return list.map(o=>o.trial&&R('beiming')?{...o,t:'让他在记忆里追你',d:'撑过 15 秒，获得随机遗物和 1 次武功提升',r:()=>{gainRelic();upRandSkill('')}}:o.t==='醒来'?swap(o,life(.4,plan('surge')),plan('silk',2)):o);
   case 'assist88':return [extra(a,plan('counter')),extra(b,plan('edge',2)),extra(c,plan('rush'))];
   case 'void88':return [a,extra(b,plan('thunder',2)),c];
   case 'bell88':return [extra(a,plan('edge')),extra(b,plan('blood',2)),extra(c,plan('silk'))];
   case 'sky88':return [a,b,swap(c,life(.65,plan('rush')),plan('tonic',2))];
   case 'seat88':return list.map(o=>o.t==='回末席歇一会'?swap(o,life(.4,root(15)),plan('counter',2)):o)
  }
  return list
 }
 function tower(id,arr){
  const [a,b,c]=arr;
  const third=(t,...p)=>[a,b,combine(t,...p)];
  switch(id){
   case 'chain':return [a,b,extra(c,plan('counter',2))];
   case 'once':return [run.hp<S.maxHp*.6?extra(a,plan('rush')):combine('替白发的我撕掉账本',plan('tonic',2),plan('edge')),b,c&&extra(c,plan('silk'))];
   case 'forge':return [extra(a,plan('silk')),extra(b,plan('thunder')),c];
   case 'lost':return third('挑两把轻的，左右开弓',plan('edge',2),stat('speed',3));
   case 'bridge':return [extra(a,plan('rush')),extra(b,plan('thunder')),combine('拿披风做帆，载他们过桥',stat('speed',4),plan('silk',2))];
   case 'auction':return [a,extra(b,plan('fire')),combine('帮她把硬币装回去',life(.35,plan('rush')),plan('silk',2))];
   case 'lamp':return [a,extra(b,plan('surge')),combine('去船尾挡飞弹',plan('silk',3),stat('armor',1))];
   case 'rain':return third('把线头系在脚踝上',plan('blood',3),stat('speed',5));
   case 'bounty':return [extra(a,plan('edge')),extra(b,plan('counter',2)),extra(c,plan('silk',2),stat('speed',3))];
   case 'mirror':return third('敲块镜片，盯住他的破绽',stat('crit',4),plan('counter',2));
   case 'stove':return [a,run.hp<S.maxHp*.72?extra(b,plan('tonic')):combine('把多的面做成干粮',plan('tonic',3)),combine('把炉火借来炼掌',stat('area',5),plan('thunder',2))];
   case 'years':return third('揪住算命的，替我改个死法',plan('blood',2),plan('counter'));
   case 'fight':return [extra(a,plan('edge')),extra(b,plan('counter',2)),combine('不抢车，拆走避雷针',plan('thunder',3),stat('area',4))];
   case 'clash':return third('贴着船底躲进盲区',plan('blood',2),stat('armor',1));
   case 'mine':{
    const chase=run.hp<S.maxHp*.8?extra(b,plan('rush')):swap(b,plan('tonic',3),stat('speed',4));
    if(run.hp>=S.maxHp*.8)chase.d='躲过 10 秒追捕，'+chase.d;
    return [a,chase,combine('拿矿锤敲断车轴',plan('thunder',2),cash(40))]
   }
   case 'shade':return [a,run.flags.quick88?combine('跟着师父再跑十里',plan('edge',2),stat('speed',4)):b,combine('记住师父收拳的瞬间',plan('counter',2),stat('crit',3))];
   case 'archive':return third('把封条裁成护腕',plan('counter',2),root(10));
   case 'borrow':return third('让火顺着脚印烧',plan('thunder',2),plan('edge'));
   case 'ferry':return [extra(a,plan('rush')),extra(b,plan('silk',2)),combine('藏在摆渡人的影子里',plan('counter'),plan('blood',2))];
   case 'tunnel':return [run.a84?.tower99?.effects?.freed?extra(a,plan('fire',2)):a,b,combine('把断兵器熔成护心甲',stat('armor',2),plan('counter',2))];
   default:return arr
  }
 }
 function choices(e,raw,full=false){
  let arr=raw.filter(Boolean);
  if(e.id.startsWith('tower99_'))arr=tower(e.id.slice(8),arr);
  else arr=small(e.id,arr)||(e.make?named(e.id,arr):mixPool(e,arr,full));
  arr=arr.filter(Boolean);
  if(arr.length<2)arr.push(combine('留在一旁练身法',stat('speed',4),plan('silk',2)));
  return (full?arr:arr.slice(0,3)).map(o=>{
   if((run.act===3&&gF()>=32||run.act===4&&left()<=2)&&!o.trial&&!o.wait&&/^(获得 |晶石 \+|拿到观众送来的 )\d+([ 　]晶石)?。?$/.test(o.d))o=extra(o,plan('edge'));
   return classify(o)
  })
 }
 function commission(id){
  const bonus={
   seat77_day:[plan('oath',2),plan('surge')],seat77_iron:[plan('thunder',2)],
   seat77_rain:[plan('page',2)],seat77_skin:[plan('tonic',3)],seat77_map:[plan('edge',2)]
  };
  return combine('委托报酬',cash(30),...bonus[id])
 }
 // 同一条线仍然保留完整遗物链，也允许玩家为这一局的打法放弃它。
 function route(a,k,opts){
  const additions={
   10:[[plan('silk',2)],[plan('counter',2)]],
   11:[[plan('thunder',2)],[plan('seed',2)]],
   12:[[plan('box',2)],[plan('edge',3)]],
   20:[[plan('page',2),plan('rush')],[plan('lens',2)]],
   21:[[plan('fire',2)],[plan('counter',3)]],
   22:[[plan('edge',3)],[plan('oath',2)]],
   30:[[plan('counter',3),plan('blood',3)],[plan('oath',2),plan('edge',2)]],
   31:[[plan('page',2),plan('fire',3)],[plan('counter',3),plan('blood',3)]],
   32:[[plan('counter',3),plan('surge')],[plan('page',2),plan('edge',3)]]
  };
  return opts.map((o,i)=>{
   if(i===0)return o;
   const parts=[...additions[a*10+Number(k)][i-1]];
   let d=a===3&&Number(k)===2&&i===1?juryText112():o.d;
   if(/回复/.test(d)&&run.hp>=S.maxHp){
    parts.push(plan('tonic',2));
    d=d.replace(/^回复[^，]*(?:，可回 \d+ 点)?，?/,'').replace(/，?回复[^，]*$/,'')
   }
   const bonus=combine(o.t,...parts);
   return {...o,d:(d?d+'，':'')+bonus.d,r:()=>{
    const msg=o.r();bonus.r();
    return (msg||'')+'　'+bonus.d
   }}
  })
 }
 function dream(dr,opts){
  const turns={
   yanmen:()=>combine('跑在白马前面，替他开路',plan('thunder',3),plan('edge',2),stat('speed',5)),
   siguo:()=>combine('让他往剑鞘里灌酒',plan('fire',3),plan('surge')),
   huashan:()=>combine('赌一把，两招都接',plan('counter',3),stat('armor',2)),
   gumu:()=>combine('跟着红绸学躲剑',plan('silk',3),plan('blood',3)),
   guangming:()=>combine('跟着骑兵练突阵',plan('edge',3),stat('crit',5)),
   wuliang:()=>combine('倒穿她的靴子，骗过追兵',plan('silk',3),stat('speed',7)),
   xiangyang:()=>combine('把荆条拧成弓弦',stat('area',9),plan('edge',2)),
   tianlong:()=>combine('接住落下的墨点',plan('counter',2),plan('page',2)),
   wudang:()=>combine('学他怎么把茶端稳',stat('cd',5),plan('blood',3)),
   meizhuang:()=>combine('借他半条命，收三回利息',plan('tonic',3),plan('seed',2)),
   jueqing:()=>combine('把酒坛踢进敌阵',plan('thunder',3),stat('dmg',7)),
   junshan:()=>combine('撂倒他，再扶他起来',plan('rush',3),plan('oath',2)),
   heifeng:()=>combine('跟着影子贴身走',plan('edge',3),stat('cd',5)),
   g3_gmd:()=>combine('试一回万剑开道',plan('silk',3),plan('surge',2)),
   g3_xy:()=>combine('趁黑割断追兵的弓弦',plan('counter',3),plan('fire',2)),
   g3_wl:()=>combine('在石壁前练百次折返',plan('blood',3),plan('lens',2),stat('speed',5)),
   g3_tm:()=>combine('这回，我自己拆自己的招',plan('page',2),plan('edge',2))
  };
  const opt=turns[dr.id];if(!opt)return opts;
  const out=opts.map((o,i)=>{
   if(/已经大成|已有此物|已学满|已经学会|已满，换成/.test(o.d)){
    const p=i===0?plan('edge',2):plan('counter',3);
    return {...o,d:o.d+'，'+p.d,r:()=>{const msg=o.r();p.a();return msg+'　'+p.d}}
   }
   if(i!==1||!['wuliang','meizhuang','heifeng','g3_tm'].includes(dr.id))return o;
   const p=plan(dr.id==='wuliang'||dr.id==='meizhuang'?'box':'oath',2);
   return {...o,d:o.d+'，'+p.d,r:()=>{const msg=o.r();p.a();return msg+'　'+p.d}}
  });
  return [...out,opt()].slice(0,3)
 }
 function facility(illus,opts){
  const out=opts.slice();
  if(illus==='treasure'){
   out[1]=combine('撬下箱盖，做一面盾',cash(50),life(.22,stat('armor',1)),plan('counter'));
   if(out.length<3)out.push(combine('照着箱底的机关练一遍',plan('page',2)))
  }
  if(illus==='altar'){
   out[0]=combine('献血，在掌心烙下符文',bleed(Math.round(S.maxHp*.2)),skill(),plan('edge',2));
   out[out.length-1]=combine('一扳手砸了它',cash(50),plan('thunder',2));
   if(out.length<3)out.push(combine('留一盏灯给后来的人',plan('seed',2)))
  }
  return out
 }
 function rest(opts){
  if(run.hp>S.maxHp*.88){
   const p=plan('tonic',2);opts[0]={ic:'息',n:'留药',d:p.d,a:()=>{p.a();return p.d}}
  }
  if(opts.length===2){
   const p=plan('edge',2);opts.push({ic:'步',n:'磨步',d:p.d,a:()=>{p.a();return p.d}})
  }
 }
 return {choices,flags,commission,route,dream,facility,rest,enter,dash,dodge,block,took,settle,plan};
})();
