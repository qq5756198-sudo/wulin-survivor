// ================= v37：每幕三条随机故事线；宿敌掉外星遗物 =================
// ---------- 新宿敌（每条故事线 2 位，每幕共 6 位） ----------
Object.assign(RIVALS,{
 xue:{n:'妲茵',civ:'四阶 · 血蛭族',act:1,k:'r_xue',col:'#ff3050',bc:'#ff8090',sc:1.8,r:26,spd:118,ab:['charge','triple','pools','charge'],pool:'acid',d:'血蛭族的猎手，喝过三颗星的血',mode:['偷袭','乱入','抢怪'],
   ...RV_ONE('你的血，闻起来比四阶的还甜。','……我的牙，咬不动你？')},
 gui:{n:'夜枭',civ:'四阶 · 影族',act:1,k:'r_gui',col:'#9a6aff',bc:'#d0b0ff',sc:1.5,r:26,spd:112,ab:['blink','spears','blink','triple'],d:'护航舰队养的影族特工，专门处理“意外”',mode:['偷袭','偷袭','乱入'],
   ...RV_ONE('舰长让我来处理一个意外。就是你。','这个意外……处理不了。回去我怎么交代？')},
 yan:{n:'锻罗',civ:'五阶 · 熔核族',act:2,k:'r_yan',col:'#ff8030',sc:2.3,r:36,spd:84,ab:['slam','bombs','charge','slam'],d:'熔核族的铁匠战士，炎煌的打手',mode:['乱入','抢怪','乱入'],
   ...RV_ONE('炎煌大人说，决赛之前，先把你的骨头敲碎。','锤子……断了？这锤子是拿恒星核心打的！')},
 ling:{n:'茵',civ:'五阶 · 灵能族',act:2,k:'r_ling',col:'#ff80ff',sc:1.7,r:28,spd:98,ab:['orbs','blink','ring','orbs'],d:'灵能族的读心者，能看见你的下一招',mode:['偷袭','乱入','抢怪'],
   ...RV_ONE('我看见你的下一招了。……奇怪，你自己都还没想好。','读不到……你心里只有一片风雪。')}});
for(const k of ['xue','gui','yan','ling'])regV(RIVALS[k].k,14,RIVALS[k].col);

// ---------- 新精英（每条故事线 3 种，每幕共 9 种） ----------
Object.assign(XB,{
  x_bomb:{n:'爆囊',c:'#d0ff40',d:'每 6 秒往你身边扔三颗爆囊，死时炸一圈'},
  x_rally:{n:'号令冲锋',c:'#80b0ff',d:'每 8 秒让身边小兵冲锋：更快更痛'},
  x_snipe:{n:'锁定狙击',c:'#ff6070',d:'每 5 秒瞄准你开一枪，看到红线快躲'},
  x_firering:{n:'火环',c:'#ff7020',d:'每 7 秒在你身边点一圈火，只留一个缺口'},
  x_heal:{n:'圣焰祈祷',c:'#ffd060',d:'每 6 秒给身边的敌人回血，先打它'},
  x_lock:{n:'追踪飞弹',c:'#ff8060',d:'每 6 秒放出会拐弯的飞弹'}});
for(const k of ['x_bomb','x_rally','x_snipe','x_firering','x_heal','x_lock']){AFX[k]={n:XB[k].n,d:XB[k].d};AFX_COL[k]=XB[k].c;}
EL1.push(
  {id:'bomber',k:'e_bomber',n:'噬星族 · 爆囊工兵',d:'背着一串爆囊的工兵，死了也要炸你一下',sc:1.8,r:28,spd:80,ab:['bombs','charge','bombs','summon'],col:'#d0ff40',minion:'burster',keep:200,sh:13,x:'x_bomb'},
  {id:'marine',k:'e_marine',n:'四阶护航 · 陆战队长',d:'护航舰队的陆战队长，一声令下小兵都不要命',sc:1.9,r:32,spd:86,ab:['charge','spears','summon','slam'],col:'#80b0ff',bc:'#c0d8ff',minion:'shell',sh:15,x:'x_rally'},
  {id:'sniper',k:'e_sniper',n:'四阶护航 · 狙击手',d:'护航舰队的狙击手，从来不靠近',sc:1.6,r:26,spd:90,ab:['spears','blink','spears','triple'],col:'#ff6070',bc:'#ffb0b8',keep:300,sh:12,x:'x_snipe'});
EL2.push(
  {id:'flamer',k:'e_flamer',n:'星焰族 · 火卫',d:'炎煌的亲卫，走到哪烧到哪',sc:1.9,r:32,spd:84,ab:['charge','pools','ring','charge'],col:'#ff7020',pool:'fire',sh:15,x:'x_firering'},
  {id:'priest',k:'e_priest',n:'星焰族 · 圣焰祭司',d:'给星焰族选手加持的祭司，台上的敌人都靠她续命',sc:1.6,r:30,spd:70,ab:['orbs','ring','blink','orbs'],col:'#ffd060',keep:240,sh:16,x:'x_heal'},
  {id:'hunter',k:'e_hunter',n:'机械族 · 猎杀者',d:'裁决者的猎犬，锁定了就不会放过',sc:2.1,r:28,spd:96,ab:['triple','storm','charge','spears'],col:'#ff8060',bc:'#ffc0a0',sh:12,x:'x_lock'});
for(const c of [...EL1,...EL2])if(c.k){if(!EVIS[c.k])regV(c.k,c.sh,c.col);if(!ELITE2.includes(c))ELITE2.push(c);}

// ---------- 故事线 ----------
const B=(who,t)=>({who,t}),SY=t=>({sys:true,who:'系 统',t});
const LINES={1:[
 {id:'mujian',n:'母舰之心',d:'噬星族母舰扎进了这颗星的地脉，四阶舰队先跑了。',boss:'jianhun',el:['mantis','siege','bomber'],rv:['ting','lan'],skin:null,beats:null},
 {id:'nvhuang',n:'吞星女皇',d:'虫群不是乱爬，是在排队。有一位女皇在发号施令。',boss:'queen',el:['acid','brood','spore'],rv:['ying','xue'],
  skin:{swarm:['m_larva','m_spider','m_grub'],shell:['m_dragon','m_shellw','m_hound'],spitter:['m_octo','m_eye'],burster:['m_ember','m_skull']},
  beats:{1:[SY('检测到异常：这颗星的虫群不是乱爬，是在“排队”。'),B('禾二丫','排队？虫子排什么队？'),B('历飞雨','有人在发号施令。找到它，拧下来。')],
   3:[B('菌语族长老','它们把吃下去的东西都往一个方向搬……搬给“女皇”。'),B('地球代表团长','噬星族有女皇？大会的资料里从来没写过。'),B('历飞雨','资料是四阶写的。他们没见过的东西，多了。')],
   5:[B('禾二丫','飞雨，地上这些卵……在动。它们是冲我们来的？'),SY('卵囊信号与宿主心跳同步。目标已锁定宿主。'),B('历飞雨','记住我了？好。省得我去找。')],
   8:[B('地球代表团长','护航舰队发来消息：女皇吞过七颗星，四阶都没打赢过。让我们原地等着。'),B('禾二丫','等什么？等着被吃吗……'),B('历飞雨','他们没打赢，是因为他们不是我。')],
   11:[B('岩甲族矿工','我的族人……都被拖进巢里了。'),B('历飞雨','带路。拖进去的，我一个一个拎出来。')],
   13:[SY('女皇的心跳就在下面。宿主，你确定要下去？'),B('历飞雨','我活了几百年，就没确定过什么。打了再说。')]}},
 {id:'heixia',n:'黑匣子',d:'迫降不是意外。护航舰队早就决定放弃三阶的船。',boss:'capt',el:['shade','marine','sniper'],rv:['lie','gui'],
  skin:{swarm:['m_snake','m_mouse','m_lizard'],shell:['m_rrep','m_ram','m_mole'],spitter:['m_rlz','m_eye','m_lamp'],burster:['m_skull','m_ember']},
  beats:{1:[B('地球代表团长','飞雨，迫降之前我截到一段护航舰队的通讯：“三阶的船，按计划放弃。”'),B('历飞雨','按计划？有意思。这一路，顺便查查是谁的计划。')],
   3:[B('禾二丫','这些虫子身上……怎么贴着四阶的编号牌？'),SY('编号属于四阶护航舰队“生物实验”序列。'),B('历飞雨','养虫子的，和放虫子的，是一伙人。')],
   5:[B('护航陆战队（通讯）','三阶的，停下。前面是封锁区。'),B('历飞雨','封谁？封我？你可以试试。')],
   8:[B('地球代表团长','找到一艘坠毁的护航舰。黑匣子里写着：遇到噬星族，“不得开火”。'),B('禾二丫','他们……是故意的？'),B('历飞雨','故意的。下令的人，我会让他亲口说出来。')],
   11:[SY('截获加密信号。发信方：护航舰长塞洛斯。内容：“清除目击者。”'),B('历飞雨','目击者，说的是我们。好，他来，我等着。')],
   13:[B('塞洛斯（通讯）','三阶的，你知道得太多了。下一层，就是你的坟。'),B('历飞雨','你的坟，我已经替你挑好地方了。')]}}],
 2:[
 {id:'haixuan',n:'海选',d:'垫底组一路往上打，决赛对手是四阶冠军戈萨。',boss:'gesa',el:['kobr','same','kobg'],rv:['mujia','yisela'],skin:null,beats:null},
 {id:'xingyan',n:'星焰压场',d:'星焰族赞助了本届海选，规矩由他们定。目标只有一个：三阶出局。',boss:'flame',el:['flamer','priest','shield'],rv:['chixiao','yan'],
  skin:{swarm:['m_lizard','m_moth','m_axo'],shell:['m_wyrm','m_rrep','m_bamb'],spitter:['m_rlz','m_kappa'],burster:['m_lava','m_ember']},
  beats:{16:[B('曜衡（主持）','临时通知：星焰族赞助本届海选。所有擂台的规矩，从今天起由星焰族定。'),B('地球代表团长','冲你来的，飞雨。'),B('历飞雨','冲我来的，向来都没回去过。')],
   18:[B('星焰族裁判','三阶选手，本场只许用一只手。'),B('历飞雨','行。一只手，够了。')],
   20:[B('禾二丫','赌坊在开盘，赌你第几层倒下……最高赔率押在下一层。'),B('历飞雨','替我押一注：押我。全押。')],
   22:[SY('检测到高温信号。五阶星焰族、正赛四强炎煌，已经到了会场。'),B('历飞雨','四强亲自来，给面子。')],
   24:[B('炎煌（光幕）','决赛的擂台，我已经替你烧好了。别让我等太久。'),B('历飞雨','等着。我去给你降降温。')]}},
 {id:'caijue',n:'裁决',d:'机械族的“裁决者”接管了海选，表现异常的选手会被判出局。',boss:'zero',el:['eng','hunter','mirror'],rv:['kalong','ling'],
  skin:{swarm:['m_mouse','m_snake','m_spider'],shell:['m_shellw','m_bamb','m_ram'],spitter:['m_eye','m_lamp'],burster:['m_skull']},
  beats:{16:[B('曜衡（主持）','本届海选引入机械族“裁决者”系统。表现异常的选手，将被判定出局。'),B('地球代表团长','异常？说的就是你。'),B('历飞雨','那就让它看看，什么叫真正的异常。')],
   18:[SY('检测到扫描。机械族正在记录宿主的每一招。'),B('历飞雨','记吧。记得越多，忘得越快。')],
   20:[B('机械族裁判','判定：三阶选手第 7 号招式违规，扣除积分。'),B('历飞雨','第 7 号？我自己都没数过。')],
   22:[B('禾二丫','飞雨，它们把你的录像拿去喂裁决者了……它在学你！'),B('历飞雨','学我？我教了几百年徒弟，没一个学全的。')],
   24:[B('零式（光幕）','演算完成。决赛，是你的出局仪式。'),B('历飞雨','仪式？好，我给你办得热闹点。')]}}]};
function curLine(a){a=a||actN();const L=LINES[a],k=run&&run.line?run.line[a]:0;return L[k]||L[0];}
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.line={1:ri(0,2),2:ri(0,2)};
  run.bossPick={1:LINES[1][run.line[1]].boss,2:LINES[2][run.line[2]].boss};run.rv=rvPlan();run.elBag={};return r;};}
// 宿敌：每幕两位，各不相同，来自本幕故事线
rvPlan=function(){const a1=shuffle([3,4,5,6,7,8,9,10,11,12,13]).slice(0,2).sort((x,y)=>x-y),a2=shuffle([17,18,19,20,21,22,23]).slice(0,2).sort((x,y)=>x-y);
  const l1=run&&run.line?LINES[1][run.line[1]]:LINES[1][0],l2=run&&run.line?LINES[2][run.line[2]]:LINES[2][0];
  const r1=shuffle(l1.rv.slice()),r2=shuffle(l2.rv.slice());return {id:r1[0],ids:[...r1,...r2],fl:[...a1,...a2],n:0,done:false,ally:false};};
// 精英：只出本幕故事线的 3 种，轮完再重复
elPick=function(){const a=actN(),L=a===2?EL2:EL1,ids=curLine(a).el,pool=L.filter(c=>ids.includes(c.id));run.elBag=run.elBag||{};let bag=run.elBag[a];
  if(!bag||!bag.length)bag=run.elBag[a]=shuffle(pool.map(c=>c.id));const id=bag.pop();return pool.find(c=>c.id===id)||pool[0];};
// 小怪：故事线自己的一批外星人
{const _sk=skinEnemy;skinEnemy=function(e){const r=_sk.apply(this,arguments);try{const b=battle;if(!b||e.big||e.champ)return r;const S0=curLine().skin;
  if(S0&&S0[e.type]&&Math.random()<.55){const k=pick(S0[e.type]),m=MONS.find(x=>x.k===k&&x.base===e.type)||MONS.find(x=>x.k===k);if(!m||!EVIS[m.k])return r;
    if(e.sk!==m.k){if(e.tr==='armor')e.armor=null;e.sk=m.k;e.tr=m.tr;e.tT=rand(1,3);e.ph=rand(0,6.28);if(m.tr==='fast'&&e._fast!==1){e._fast=1;e.spd*=1.35;e.hp*=.75;e.maxHp*=.75;}
      if(m.tr==='armor')e.armor=3;if(m.base==='shell')e.sc=1.15;const seen=run.seenM||(run.seenM={});if(!seen[m.k]){seen[m.k]=1;monIntro(m);}}}}catch(_){}return r;};}
// 剧情：故事线有自己的节点就替换场景剧情；第一层先报故事线名字
{const _ss=sceneStory;sceneStory=function(){const b=battle;if(!b||b.kind==='boss'||!run)return _ss.apply(this,arguments);const Ln=curLine(),st=run.story||(run.story={});
  if(!Ln.beats){const f0=A2()?16:1;if(b.floor===f0&&!st['L'+f0]){st['L'+f0]=1;}return _ss.apply(this,arguments);}
  const L0=Ln.beats[b.floor],key='b'+b.floor;if(!L0||st[key])return;st[key]=1;b.paused=true;
  setTimeout(()=>{if(battle!==b)return;dialog(L0,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});},60);};}

// ---------- 宿敌掉外星遗物：打完挑一件 ----------
{const _rd=rvDefeat;rvDefeat=function(e){const r=_rd.apply(this,arguments);run.rvRelic=(run.rvRelic||0)+1;
  setTimeout(()=>note('宿敌掉了几件外星遗物，这场打完挑一件','#ffd23c'),1800);return r;};}
function rvRelicPick(after){run.rvRelic=Math.max(0,(run.rvRelic||0)-1);const pool=relicPick3(),c=RIVALS[run.rv.id]||{n:'宿敌',civ:''};
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">宿 敌 · 战 利 品</div><h2>${esc(c.n)}留下的外星遗物</h2>
    <p class="sub">${esc(c.civ)}的${esc(c.n)}走得匆忙，身上几件东西掉在了擂台上。挑一件：</p>
    <div class="cards">${pool.map((r,i)=>cardHtml({i,rar:3,seal:relicSeal(r),name:RELICS[r].n,tag:'遗物 · '+(RELICS[r].lore||''),desc:RELICS[r].d})).join('')||'<p>什么也没剩下。</p>'}</div>
    ${pool.length?'':'<button class="btn" data-i="0">继续</button>'}</div>`,'dim');
  bindCards(el,i=>{if(pool[i])gainRelic(pool[i]);clearUI();after();});}
{const _sm=showMap;showMap=function(...a){if(run&&run.rvRelic>0&&state!=='over'){rvRelicPick(()=>showMap(...a));return;}return _sm.apply(this,a);};}

// ---------- 新精英的专属机制 ----------
function v37Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;b.hz=b.hz||[];
  for(const e of b.enemies){if(e.dead||!e.afx)continue;const a=e.afx;
    if(a.includes('x_bomb')){e.bmT=(e.bmT??3)-dt;if(e.bmT<=0){e.bmT=6;for(let i=0;i<3;i++){const g=rand(0,6.28),r=i?rand(50,140):0;b.hz.push({k:'bomb',sx:e.x,sy:e.y-30,x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:56,t:-i*.15,land:1.1,dmg:(e.adm||16)*.9});}}}
    if(a.includes('x_rally')){e.raT=(e.raT??4)-dt;if(e.raT<=0){e.raT=8;let n=0;for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<320&&!(o._ral>0)){o._ral=4;o._rs=o.spd;o.spd*=1.45;o.dmg*=1.3;n++;}
      if(n){msg('冲锋！',1.2);puff(e.x,e.y,16,'#80b0ff',220,3,.4);}}}
    if(a.includes('x_snipe')){e.snT=(e.snT??3)-dt;if(e.snT<=0){e.snT=5;const g=Math.atan2(p.y-e.y,p.x-e.x);b.lasers.push({x:e.x,y:e.y,ang:g,t:0,warn:.95,fire:.25,len:1300,w:18,dmg:(e.adm||18)*1.4,hit:false});}}
    if(a.includes('x_firering')){e.frT=(e.frT??3)-dt;if(e.frT<=0){e.frT=7;const gap=rand(0,6.28),n=10;for(let i=0;i<n;i++){const g=gap+(i+.5)/(n+1)*6.28;b.hz.push({k:'pool',x:p.x+Math.cos(g)*170,y:p.y+Math.sin(g)*170*.75,r:36,t:0,grow:.7,life:3.6,dmg:(e.adm||18)*.6,col:'#ff6010'});}}}
    if(a.includes('x_heal')){e.heT=(e.heT??3)-dt;if(e.heT<=0){e.heT=6;let n=0;for(const o of b.enemies)if(o!==e&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<320&&o.hp<o.maxHp){o.hp=Math.min(o.maxHp,o.hp+o.maxHp*(o.big?.08:.3));n++;puff(o.x,o.y,4,'#ffd060',100,2,.3);}
      if(n)b.flashes.push({x:e.x,y:e.y,r:320,col:'#ffd060',life:.25,max:.25});}}
    if(a.includes('x_lock')){e.lkT=(e.lkT??3)-dt;if(e.lkT<=0){e.lkT=6;const g0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<5;i++){const g=g0+(i-2)*.5;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(g)*150,vy:Math.sin(g)*150,r:7,dmg:(e.adm||18)*.7,life:4.5,home:1,cb:'#ff8060'});}}}}
  for(const o of b.enemies)if(o._ral>0){o._ral-=dt;if(o._ral<=0){o.spd=o._rs||o.spd;o.dmg/=1.3;}}
  for(const bl of b.ebul)if(bl.home&&bl.life>0){const tg=Math.atan2(p.y-bl.y,p.x-bl.x),cur=Math.atan2(bl.vy,bl.vx);let d=tg-cur;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;
    const ng=cur+Math.max(-1.6*dt,Math.min(1.6*dt,d)),sp=Math.min(260,Math.hypot(bl.vx,bl.vy)+40*dt);bl.vx=Math.cos(ng)*sp;bl.vy=Math.sin(ng)*sp;}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{v37Upd(dt);}catch(err){console.error(err);}};}
// 爆囊工兵死时炸一圈
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{if(e&&!was&&e.afx&&e.afx.includes('x_bomb')&&battle){const b=battle;
  for(let i=0;i<8;i++){const g=i/8*6.28;b.hz.push({k:'bomb',sx:e.x,sy:e.y-30,x:e.x+Math.cos(g)*130,y:e.y+Math.sin(g)*130*.75,r:50,t:-.1,land:.9,dmg:(e.adm||16)*.8});}}}catch(_){}return r;};}
