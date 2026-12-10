// ================= v19：春秋蝉、扳手、台下反应、打脸回响、光幕、系统口吻 =================
const HOST19='曜衡（主持）';
function cicGet(){const m=metaGet();return m.cic||{n:0,wins:0,last:null};}
function cicSet(c){const m=metaGet();m.cic=c;metaSet(m);}

// ---- 春秋蝉：倒下即重来，记忆保留 ----
const CIC_SYS=[
  '检测到蛊虫：春秋蝉。宿主身死，光阴倒流，记忆保留。',
  '春秋蝉 · 第二次。宿主心率正常。……宿主好像已经习惯了。',
  '春秋蝉 · 第三次。记忆库多出一行旧记录：这只蝉，是当年从别人手里偷来的。',
  '春秋蝉 · 第四次。旧记录：“偷天换日，偷的是武功。春秋蝉，偷的是光阴。”',
  '春秋蝉 · 第五次。旧记录：“它陪我在冰洞里睡了几百年，一次都没叫过。”',
  '春秋蝉 · 第六次。旧记录：“能用春秋蝉的人，命都很硬。”'];
const CIC_MORE=['春秋蝉振翅。光阴倒流。','春秋蝉 · 又一次。记忆完好。','春秋蝉 · 宿主请注意：蝉翼上的裂纹，又多了一道。','春秋蝉振翅。……这一次，别再死在同一个地方。'];
const CIC_HE=['飞雨，你昨晚说梦话，喊了一晚上“乔大哥”。','你又在梦里数数，数到第几层了？','你刚才醒过来的第一句话是“这次走左边”。左边是哪儿？','你手心那只玉蝉，刚才是不是动了一下？','飞雨，你看我的眼神怪怪的，好像我们很久没见了。','你怎么知道我要说什么？……你又在笑什么？'];
function cicWhere(l){if(!l)return null;
  if(l.kind==='boss')return '舰魂。下一次，先拆它的护盾。';
  if(l.kind==='elite')return '那只大家伙先出哪只手，我已经记住了。';
  if(l.f<=3)return `第 ${l.f} 层就倒了……这次别那么急。`;
  if(l.f<=8)return `第 ${l.f} 层。路我记得，这次换一条走。`;
  return `第 ${l.f} 层，差一点。这一次，走得更远。`;}
function rebirthLines(c){const L0=[];
  L0.push({t:c.n?'光阴倒流。历飞雨猛地睁开眼：自己还坐在货舱里，飞船还没迫降，掌心的玉蝉微微发烫。':'春秋蝉又振了一次翅膀。光阴倒流，回到了出发之前。'});
  if(c.n)L0.push({sys:true,who:'系 统',t:c.n<=CIC_SYS.length?CIC_SYS[c.n-1]:pick(CIC_MORE)});
  const w=cicWhere(c.last);if(w)L0.push({who:'历飞雨',t:w});
  L0.push({who:'禾二丫',t:CIC_HE[(c.n+c.wins)%CIC_HE.length]});
  L0.push({who:'地球代表团长',t:'飞雨，到了会场少说话，多搬货。打进正赛，我替你调冰洞的档案。'});
  L0.push({who:'历飞雨',t:`（这句话，我已经听了 ${c.n+c.wins+1} 遍了。）`});
  return L0;}
function startRun(){
  newRun();battle=null;clearUI();state='story';
  const c=cicGet();
  dialog(c.n||c.wins?rebirthLines(c):PROLOGUE,()=>showMap());
}
function gameOver(){
  const b=battle;b.paused=true;b.dead=true;state='over';
  const c=cicGet();c.n=(c.n||0)+1;c.last={f:run.pos.f+1,kind:b.kind};cicSet(c);
  setTimeout(()=>{if(battle!==b)return;
    const first=c.n===1;
    const el=setUI(`<div class="panel" style="max-width:680px"><div class="sub" style="letter-spacing:.3em">春 秋 蝉 · 第 ${c.n} 次</div><h2>你倒在了第 ${run.pos.f+1} 层</h2>
      <p>${first?'掌心那只谁也掰不开的玉蝉，忽然振了一下翅膀。虫群、星港、迫降的飞船，像退潮一样往回流。耳边只剩一个声音：“春秋蝉。光阴倒流，记忆保留。”':'春秋蝉又振了一次翅膀。光阴倒流，回到迫降之前。打过的仗、认过的路，全都还记得。'}</p>${runStats()}
      <div class="row" style="margin-top:18px"><button class="btn" id="again">春秋蝉 · 重来</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
    el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);
    uiKey=e=>{if(e.code==='Enter')startRun();};setTimeout(()=>el.querySelector('#again').focus(),30);
  },2200);
}
{const _v=victory;victory=function(){const c=cicGet();c.wins=(c.wins||0)+1;c.last=null;cicSet(c);return _v();};}

// ---- 扳手：剑招从扳手上走出来 ----
{const _g=gainSkill;gainSkill=function(id,silent){const isNew=!run.skills[id];const r=_g(id,silent);
  if(isNew&&['dugu','yunv','liumai'].includes(id)){const t=`他下意识握紧扳手，${SK[id].n}从扳手上走了出来。`;if(battle)setTimeout(()=>note(t,'#ffd0a0'),300);}
  return r;};}

// ---- 系统口吻：从冷冰冰到他本人 ----
function sysStage(){const f=battle?battle.floor:(run&&run.pos?run.pos.f+1:1);return f<=5?0:f<=10?1:2;}
function sysHead(){return ['偷天换日 · 解锁','偷天换日 · 有所悟','想起来了'][sysStage()];}
const SYSV=[['系统：检测到可解锁武学，请宿主选择。','系统：记忆库读取中……','系统：经脉打通进度更新。','系统：请宿主在三项中选择一项。'],
  ['系统：记忆库读取中……（这招当年我偷了三天。）','系统：请宿主选择。……选左边那个，别犹豫。','系统：解锁。……嗯，手感回来了。','系统：经脉打通。（这条经脉，当年被黄老邪打断过。）'],
  ['这些本来就是我的东西，挑一样拿回来。','当年满江湖追着我要的，就是这几页。','别急，一招一招想。我有的是光阴。','不用叫我“宿主”了。我想起来了，我就是我。']];
function sysVoice(){return pick(SYSV[sysStage()]);}

// ---- 台下的人看你怎么打 ----
const SLAP_ECHO=['刚才那二十秒的话，就当我没说过。','星图上地球那一块，我已经描粗了。描了三遍。','我们的幼虫……拒绝出场。','孩子，饿不饿？大婶给你留了孢子饼。','四阶护航舰申请跟在你后面。保证不挡道。','赌坊宣布：以后地球的场次，不开盘了。',
  '这一场，由我亲自报幕：地球，历飞雨。','……能不能教我那一招？我可以再低一次头。','评估报告写到第十二版了，还在写。','他的数据，我看了一整晚。','岩甲族全体，给地球让出前排。','这层的怪是我们准备的。下一层……不准备了。','……（曜衡这一次，没有说“三阶”两个字。）'];
const MORPH_REACT={qiaofeng:['赤鳞族解说','那一掌……我们的护盾读数，直接归零。'],yangguo:['岩甲族观众','那个独臂的影子是谁？我想要签名。'],linghu:['星际赌坊','剑招没有一招重复，赔率算不出来了！'],longnv:['菌语族大婶','好俊的姑娘……等等，那是他变的？'],wuji:['五阶观察员','我们的炮火……被他原样挪回来了？']};
{const _s=slapStart;slapStart=function(){const b=battle;if(!b)return;b.hp0=run.hp;b.hpMin=run.hp;
  const f=b.floor;
  if(f===5&&!run.lc5){run.lc5=1;setTimeout(()=>{if(battle===b)note('会场最高处的光幕，亮了一下。','#f0e6ff');},1500);}
  if(f===10&&!run.lc10){run.lc10=1;setTimeout(()=>{if(battle===b)note('光幕后面，有人换了个坐姿。','#f0e6ff');},1500);}
  const sf=run.slapF||(run.slapF={}),ec=run.slapEcho||(run.slapEcho={});
  const due=Object.keys(sf).filter(i=>!ec[i]&&f-sf[i]>=2);
  if(b.kind!=='boss'&&due.length&&Math.random()<.5){const i=pick(due);ec[i]=1;const x=SLAPS[i];
    const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[1],SLAP_ECHO[i]);};setTimeout(go,2600);return;}
  _s();if(b.slap){const i=SLAPS.indexOf(b.slap);if(i>=0)sf[i]=f;}};}
{const _u=updV14;updV14=function(){const b=battle;if(b&&!b.won&&b.hpMin!=null&&run.hp<b.hpMin)b.hpMin=run.hp;return _u();};}
{const _f=ultFire;ultFire=function(){const r=_f.apply(this,arguments);const b=battle;if(b&&b.morph)(b.morphIds||(b.morphIds=[])).push(b.morph.id);return r;};}
{const _w=winBattle;winBattle=function(){const b=battle;const was=b&&b.won;_w();if(!b||was||b.kind==='boss')return;
  const delay=b.slap?2400:500;let who=null,t=null;
  const mids=b.morphIds||[];
  if(mids.length&&(b.kind==='elite'||(b.champ&&b.champ.dead))){[who,t]=MORPH_REACT[mids[mids.length-1]]||[];}
  else if(b.hp0!=null&&b.hpMin>=b.hp0-.5&&b.floor>=2){who=HOST19;t=pick(['三阶选手，零损伤。记录员，再核对一遍。','……零损伤。这一场的数据，单独存档。','一滴血都没掉？谁给他评的三阶？']);}
  else if(b.lowSeen&&b.cbSeen){who='禾二丫';t=pick(['吓死我了！下次别让我看这种！','我刚才连遗书都想好了……你就不能打得轻松点？']);}
  if(who)setTimeout(()=>council(who,t),delay);
  if(b.kind==='elite'&&Math.random()<.5)setTimeout(()=>{if(battle===b)note('光幕闪了一下。','#f0e6ff');},900);};}
if(DM14&&DM14.win)DM14.win.push('【禾星】扳手侠！扳手侠！','【岩甲】那把扳手我也想要一把');

// ---- 禾二丫看你身上带了什么 ----
const HE_RELIC={dagou:'这根破棍子你当宝贝？……行吧，看着是挺顺手。',yuxiao:'你还会吹箫？吹一个听听。……算了，别吹了。',hulu:'酒葫芦里的酒，记得分我一口。',yitian:'这把剑看着比我们整艘船都值钱。卖不卖？',tulong:'屠龙刀？这名字一听就不好卖。',
  ruanwei:'这件刺猬似的衣服，你穿着不扎吗？',xuantie:'这么重的剑你也背得动？你到底是不是搬货的？',heimu:'黑木令？我总觉得拿着它的人，以前都不是好人。',xingtu:'星图残片！……上面那颗星，好像是地球？',suanpan:'你拿我们禾星的算盘干什么？你会打吗？',chonghou:'虫后的晶核，你就这么揣兜里？',yanjiaxin:'岩甲族把护心石都送你了？他们可从来不送人东西。',tongxing:'四阶舰队的通行证，你从哪儿弄来的？'};
const HE_HI=['你这次来得好快，好像早知道我在这儿。','又见面了。……我怎么觉得，我们见过很多次了？','今天的货都是好货，你随便挑。','扳手还是不卖？行，我就问问。'];
{const _sh=showShop;showShop=function(){const r=_sh.apply(this,arguments);try{
  const ks=run.relics.filter(k=>HE_RELIC[k]);const t=ks.length&&Math.random()<.7?HE_RELIC[pick(ks)]:pick(HE_HI);
  const p=document.querySelector('#ui .panel');if(p&&!p.querySelector('.hesay')){const d=document.createElement('p');d.className='hesay';d.style.cssText='font-size:24px;color:#ffe08a;margin:0 0 10px';d.textContent='禾二丫：'+t;const h=p.querySelector('h2');h?h.after(d):p.prepend(d);}
}catch(e){}return r;};}

// ================= v19b：货舱（局间落脚处）、第一幕低谷、回忆碎片与生平 =================
const CAMP={
  he:{n:'禾二丫',talks:[
    [['禾二丫','你又盯着我看。我脸上有麦子？'],['历飞雨','没有。就是觉得，你活着挺好的。'],['禾二丫','……啊？什么意思？']],
    [['禾二丫','我们禾星人一辈子就种麦子、跑商队。三阶里最没用的就是我们。'],['历飞雨','能把货从一颗星运到另一颗星，就不是没用。']],
    [['禾二丫','我小时候想当护航舰长，因为他们的船最亮。'],['禾二丫','现在不想了。他们跑得也最快。']],
    [['禾二丫','飞雨，你那只玉蝉，能不能让我摸一下？'],['历飞雨','不行。'],['禾二丫','小气！……它刚才是不是叫了一声？']],
    [['禾二丫','我算过了。你每次出发前，都会先摸一下扳手，再摸一下玉蝉。'],['历飞雨','你算这个干什么？'],['禾二丫','做生意的人，什么都要算。']],
    [['禾二丫','不管你到底是什么人……你是我的朋友。这个不用算。']]],
    idle:['今天的晶石行情不错，打完记得来卖。','扳手还是不卖？行，我就问问。']},
  tz:{n:'地球代表团长',talks:[
    [['地球代表团长','我年轻时也想当英雄。后来发现，外交官能救的人更多。'],['历飞雨','那你后悔吗？'],['地球代表团长','每天都后悔。']],
    [['地球代表团长','档案的事我记着。三阶的申请，可能要排一百年的队。'],['地球代表团长','……我会排的。']],
    [['地球代表团长','你有没有觉得，四阶舰队那道“不得开火”的命令，不像是四阶自己下的？'],['历飞雨','像谁下的？'],['地球代表团长','像一个从来不用自己动手的人。']],
    [['地球代表团长','地球直播间昨天在线破了一亿。一半人在骂你，一半人在骂骂你的人。'],['历飞雨','那挺热闹。']],
    [['地球代表团长','飞雨，你打架的时候，跟平时像两个人。哪个才是你？'],['历飞雨','都是。']],
    [['地球代表团长','如果有一天，你想起来自己以前不是什么好人……'],['地球代表团长','地球还是你的家。']]],
    idle:['少说话，多搬货。……算了，你现在想说什么就说吧。','注意安全。地球的脸要紧，你的命更要紧。']},
  yj:{n:'小石（岩甲族）',talks:[
    [['岩甲族小石','我叫小石，一阶。我……偷偷溜上你们的船了。'],['历飞雨','下次走正门。']],
    [['岩甲族小石','我们岩甲族的皮是石头做的，被打了也不疼。'],['岩甲族小石','……其实有一点疼。']],
    [['岩甲族小石','我给你做了一面旗子，上面写着“扳手侠”。您看行吗？'],['历飞雨','收起来。'],['岩甲族小石','……那我挂我自己房间。']],
    [['岩甲族小石','一阶的人，从来没人记得名字。'],['岩甲族小石','你记得我叫小石。']],
    [['岩甲族小石','我长大了也想用扳手。我的手是石头做的，应该拿得动。'],['历飞雨','拿得动。记住，扳手要握紧，心要放松。']],
    [['岩甲族小石','不管你变成几阶，我都是你的第一个粉丝。']]],
    idle:['今天的旗子我又擦了一遍。','加油！扳手侠！']}};
function campGet(){const m=metaGet();return m.camp||{he:0,tz:0,yj:0,runs:0};}
function campSet(c){const m=metaGet();m.camp=c;metaSet(m);}
function showCamp(){state='story';clearUI();const cp=campGet();const rid=run.start;
  const btn=k=>{const C=CAMP[k],has=cp[k]<C.talks.length&&cp['r_'+k]!==rid;return `<button class="btn ghost camp-b" data-k="${k}">${C.n}${has?'<span class="campnew">新</span>':''}</button>`;};
  const el=setUI(`<div class="panel" style="max-width:760px"><div class="sub" style="letter-spacing:.3em">迫 降 之 前</div><h2>禾星商船 · 货舱</h2>
    <p style="font-size:24px">离迫降还有一点时间。货箱上坐着几个熟悉的人。</p>
    <div class="row" style="justify-content:center;flex-wrap:wrap;gap:12px">${btn('he')}${btn('tz')}${btn('yj')}</div>
    <div class="row" style="justify-content:center;margin-top:16px"><button class="btn ghost" id="life">历飞雨生平</button><button class="btn" id="go">出 发</button></div></div>`,'dim');
  el.querySelectorAll('.camp-b').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k,C=CAMP[k],c2=campGet();let L0;
    if(c2[k]<C.talks.length&&c2['r_'+k]!==rid){L0=C.talks[c2[k]];c2[k]++;c2['r_'+k]=rid;campSet(c2);}else L0=[[C.talks[0][0][0],pick(C.idle)]];
    dialog(L0.map(([w,t])=>({who:w,t})),showCamp);}));
  el.querySelector('#life').addEventListener('click',()=>showLife(showCamp));
  const depart=()=>{clearUI();dialog([{who:'禾二丫',t:'哎？窗外那一大片是什么？'},{who:'地球代表团长',t:'噬星族！全员抓稳，准备迫降！'},{who:'历飞雨',t:'知道了。扳手在我这儿。'}],()=>showMap());};
  const go=el.querySelector('#go');go.addEventListener('click',depart);uiKey=e=>{if(e.code==='Enter')depart();};setTimeout(()=>go.focus(),30);}
function startRun(){
  newRun();battle=null;clearUI();state='story';
  const c=cicGet();
  if(c.n||c.wins)dialog(rebirthLines(c),showCamp);else dialog(PROLOGUE,()=>showMap());
}

// ---- 第一幕低谷：商队被扣 ----
const LOW_IN=[
  {who:'禾二丫',t:'飞雨！赤鳞族的人把我们的商船扣了！'},
  {who:'赤鳞族剑手',t:'禾星商队偷了我们的晶石。人赃并获。'},
  {who:'禾二丫',t:'我没有！那箱晶石是他们自己塞进货舱的！'},
  {who:'地球代表团长',t:'四阶说你偷，三阶就是偷。这就是大会的规矩。'},
  {who:'赤鳞族剑手',t:'想赎人？再赢两场擂台，拿赏金来换。三阶的，赢得了吗？'},
  {who:'历飞雨',t:'两场。你把账算好，到时候别赖。'}];
const LOW_OUT=[
  {who:'赤鳞族剑手',t:'……两场都赢了？行，人和船，你们带走。'},
  {who:'禾二丫',t:'飞雨！我、我还以为这次商队完了……'},
  {who:'历飞雨',t:'晶石的事，我会查清楚。是谁塞进去的，迟早还回去。'},
  {who:'禾二丫',t:'从今天起，商队的东西，你一律八五折！……这次是真的，不是听错。'}];
{const _sm=showMap;showMap=function(){
  if(run&&run.pos&&run.pos.f+1>=7&&!run.low19&&state!=='story'){run.low19=1;run.caravanLock=2;state='story';clearUI();return dialog(LOW_IN,()=>_sm());}
  if(run&&run.caravanLock===0&&!run.low19done){run.low19done=1;run.flags.he19=true;state='story';clearUI();return dialog(LOW_OUT,()=>_sm());}
  return _sm.apply(this,arguments);};}
{const _w2=winBattle;winBattle=function(){const b=battle,was=b&&b.won;_w2();if(b&&!was&&run.caravanLock>0&&b.kind!=='boss'){run.caravanLock--;setTimeout(()=>{if(battle===b)note(run.caravanLock?`商队还被扣着，再赢 ${run.caravanLock} 场。`:'赎金够了！商队可以回来了。','#7fe8c4');},1200);}};}
{const _sh2=showShop;showShop=function(){if(run.caravanLock>0){state='event';
  const el=setUI(`<div class="panel" style="max-width:640px"><h2>禾星商队 · 被扣</h2><p style="font-size:24px">商船停在赤鳞族的泊位上，舱门贴着封条。禾二丫隔着舷窗冲你挥手。</p><p style="font-size:24px">再赢 ${run.caravanLock} 场擂台，才能把商队赎回来。</p><div class="row"><button class="btn" id="ok">继续上路</button></div></div>`,'dim');
  const ok=el.querySelector('#ok');ok.addEventListener('click',nodeDone);uiKey=e=>{if(e.code==='Enter'||e.code==='Space')nodeDone();};setTimeout(()=>ok.focus(),30);return;}
  return _sh2.apply(this,arguments);};}

// ---- 回忆碎片与历飞雨生平 ----
const MEMS=[
  {id:'qf',era:'北宋 · 雁门关',who:'乔峰',ti:'一天一夜',L:['雁门关外，两个人从日出打到日落，又从日落打到天亮。','“痛快！你这偷学的毛病，什么时候能改？”乔峰把酒碗递了过来。','那一夜他第一次觉得，偷来的掌法，也可以不丢它的脸。']},
  {id:'dy',era:'北宋 · 大理',who:'段誉',ti:'追不上的人',L:['“你别追了！我不会武功！”那书生一边喊，一边走出了谁也看不懂的步子。','他追了三天三夜，没追上。','后来他想明白了：步子是偷不来的，得自己走。']},
  {id:'hy',era:'南宋 · 华山之巅',who:'黄药师',ti:'两个打一个',L:['东邪和西毒难得联手，只为了围一个偷了各派绝学的小贼。','三百招之后，弹指神通和蛤蟆功，都在他手里走了一遍。','黄药师冷笑：“你偷得了招，偷不了心。”']},
  {id:'gj',era:'南宋 · 襄阳',who:'郭靖',ti:'城头',L:['蒙古大军压城那一夜，城头多了一个不该在那儿的魔头。','郭靖没有赶他走，只递给他一张弓：“守城的，都是兄弟。”','那是他唯一一次，没偷任何东西就走了。']},
  {id:'xln',era:'南宋 · 终南山',who:'小龙女',ti:'半套剑法',L:['古墓外，一个白衣女子只出了一剑，他就退了十步。','“走吧。你学去的，只有半套。”','另外半套，要两个人一起练。他没有那个人。']},
  {id:'yg',era:'南宋 · 绝情谷',who:'杨过',ti:'等一个人',L:['“你偷了一辈子的东西，有没有一样，是想还的？”独臂的年轻人问他。','他答不上来。','杨过等了十六年。他后来等了几百年。']},
  {id:'zwj',era:'元末 · 光明顶',who:'张无忌',ti:'谁也没赢',L:['光明顶上，两个人一个挪，一个偷，打了整整一天。','“你挪我的力，我偷你的招，这么打下去没完。”','张无忌笑了：“那就不打了，喝酒去。”']},
  {id:'fqy',era:'明 · 思过崖',who:'风清扬',ti:'偷看',L:['他趴在崖顶偷看了三天，风清扬早就知道。','“看了这么久，看懂了几成？”','“一成。”“够诚实。剩下的，靠你自己去破。”']},
  {id:'lhc',era:'明 · 衡山',who:'令狐冲',ti:'酒友',L:['“你也是被正道追着砍的？巧了，我也是。”','两个被追杀的人，在衡山城的屋顶上喝光了三坛酒。','令狐冲说：“江湖上最好的东西，都是偷着喝的。”']},
  {id:'cqc',era:'不详 · 苗疆',who:'历飞雨',ti:'春秋蝉',L:['那只蝉原本在一个老蛊师手里，据说能让人带着记忆，回到过去。','他偷了。老蛊师追出十里，最后停下来叹了口气。','“偷吧。它会让你后悔很多次，又回来很多次。”']},
  {id:'df',era:'明 · 黑木崖',who:'东方不败',ti:'宿怨',L:['……（这段记忆被封得很深。）','只想起一根绣花针，和一句“你偷不走我”。']},
  {id:'ice',era:'清初 · 雪山',who:'历飞雨',ti:'天外陨火',L:['天上落下来的不是火，是虫子。','正道、邪道、朝廷、江湖，那一夜都站在同一座山上。','最后站着的只有他。他把自己的记忆“换”了出去，然后在冰里睡着了。'],need:'通关第一幕 3 次'}];
function memGet(){const m=metaGet();return m.mem||[];}
function memAdd(id){const m=metaGet();m.mem=m.mem||[];if(m.mem.includes(id))return false;m.mem.push(id);metaSet(m);return true;}
function memDialog(M){return [{sys:true,who:'系 统',t:`记忆碎片：${M.era} · ${M.ti}`},...M.L.map(t=>({mem:true,who:M.who==='历飞雨'?'历飞雨（回忆）':M.who+'（回忆）',t}))];}
{const _sd=showDream;showDream=function(){const args=arguments,self=this;const have=memGet();
  const pool=MEMS.filter(M=>!M.need&&M.id!=='qf'&&!have.includes(M.id));
  if(pool.length&&Math.random()<.8){const M=pick(pool);memAdd(M.id);state='story';clearUI();return dialog(memDialog(M),()=>_sd.apply(self,args));}
  return _sd.apply(self,args);};}
{const _v2=victory;victory=function(){memAdd('qf');if((cicGet().wins||0)>=3)memAdd('ice');return _v2();};}
function showLife(back){state='story';const have=memGet();
  const rows=MEMS.map(M=>{const on=have.includes(M.id);return `<div class="lifer ${on?'on':''}" ${on?`data-id="${M.id}" role="button" tabindex="0"`:''}><div class="lifee">${M.era}</div><div class="lifet">${on?`${M.ti} · ${M.who}`:'？？？'}</div><div class="lifeh">${on?'点开回看':M.need?('还没想起来 · '+M.need):'还没想起来 · 在江湖旧梦里找'}</div></div>`;}).join('');
  const el=setUI(`<div class="panel" style="max-width:820px"><div class="sub" style="letter-spacing:.3em">已 想 起 ${have.length} / ${MEMS.length}</div><h2>历飞雨生平</h2><div class="lifel">${rows}</div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="bk">返回</button></div></div>`,'dim');
  el.querySelectorAll('.lifer.on').forEach(r=>r.addEventListener('click',()=>{const M=MEMS.find(x=>x.id===r.dataset.id);dialog(memDialog(M),()=>showLife(back));}));
  el.querySelector('#bk').addEventListener('click',back);uiKey=e=>{if(e.code==='Escape'||e.code==='Enter')back();};}
{const _st=showTitle;showTitle=function(){const r=_st.apply(this,arguments);try{const row=document.querySelector('#ui .title .row');if(row&&!row.querySelector('#life')){const b=document.createElement('button');b.className='btn ghost';b.id='life';b.textContent='历飞雨生平';b.addEventListener('click',()=>showLife(showTitle));row.appendChild(b);}}catch(e){}return r;};}
