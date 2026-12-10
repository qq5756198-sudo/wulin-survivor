
// ================= v26：第二幕 · 海选（第 16–25 层）=================
// 幕：run.act / run.base（层号偏移）。地图层号 run.pos.f 仍从 0 起，真实层号用 gF()。
const ACTS={1:{n:'第一幕 · 启程',start:'迫降点'},2:{n:'第二幕 · 海选',start:'垫底组码头'}};
function gF(){return (run&&run.base||0)+(run&&run.pos?run.pos.f+1:1);}
function actName(){return ACTS[(run&&run.act)||1].n;}
function actStart(){return ACTS[(run&&run.act)||1].start;}
function A2(){return !!(run&&run.act===2);}
{const _n=newRun;newRun=function(){NF=15;_n();run.act=1;run.base=0;};}
sceneOrder=function(){const mid=[];for(let i=1;i<14;i++)mid.push(i);return [0,...shuffle(mid),14];};

// ---------- 地面：三种新地砖 ----------
const T26={
  arena(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#1a1418';g.fillRect(0,0,S,S);
    for(let y=0;y<S;y+=48)for(let x=0;x<S;x+=48){const h=hash(x,y);g.fillStyle=h<.33?'#211a1f':h<.66?'#1d171b':'#241c21';g.fillRect(x+1,y+1,46,46);
      g.fillStyle='#2e252b';g.fillRect(x+1,y+1,46,1);g.fillRect(x+1,y+1,1,46);g.fillStyle='#120d10';g.fillRect(x+1,y+46,46,1);g.fillRect(x+46,y+1,1,46);
      if(h>.82){g.fillStyle='#3a1414';g.fillRect(x+18,y+18,12,12);g.fillStyle='#6a2018';g.fillRect(x+20,y+20,8,8);g.fillStyle='#b0402a';g.fillRect(x+23,y+21,2,6);g.fillRect(x+21,y+23,6,2);}}
    g.fillStyle='#5a4a1c';for(let x=0;x<S;x+=4)g.fillRect(x,95,2,1);for(let y=0;y<S;y+=4)g.fillRect(95,y,1,2);
    for(let k=0;k<260;k++){g.fillStyle=pick(['#2a2026','#100c0e','#30262c']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}
    for(let k=0;k<6;k++){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(ri(0,S),ri(0,S),rand(8,18),rand(4,9),0,0,7);g.fill();}return c;},
  lava(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#17110f';g.fillRect(0,0,S,S);
    for(let k=0;k<30;k++){g.fillStyle=pick(['#1d1512','#120d0b','#221815']);g.beginPath();g.ellipse(ri(0,S),ri(0,S),rand(8,24),rand(5,14),0,0,7);g.fill();}
    for(let k=0;k<10;k++){let x=ri(0,S),y=ri(0,S),a=rand(0,6.28);for(let j=0;j<ri(18,46);j++){const X=((Math.round(x)%S)+S)%S,Y=((Math.round(y)%S)+S)%S;
        g.fillStyle='#5a1a08';g.fillRect(X-1,Y,3,1);g.fillStyle=j%5?'#d05010':'#ffb030';g.fillRect(X,Y,1,1);a+=rand(-.5,.5);x+=Math.cos(a);y+=Math.sin(a);}}
    for(let k=0;k<300;k++){g.fillStyle=pick(['#261b16','#0c0807']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}return c;},
  plaza(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#161a24';g.fillRect(0,0,S,S);
    for(let y=0;y<S;y+=32)for(let x=0;x<S;x+=64){const o=(y/32)%2?32:0,X=x+o;for(const ox of [0,-S]){g.fillStyle=hash(X,y)<.5?'#1b2030':'#1e2434';g.fillRect(X+ox+1,y+1,62,30);g.fillStyle='#262e42';g.fillRect(X+ox+1,y+1,62,1);g.fillStyle='#0e1118';g.fillRect(X+ox+1,y+30,62,1);}}
    g.fillStyle='#3a8ab0';for(let x=0;x<S;x+=2)g.fillRect(x,63,1,1);for(let y=0;y<S;y+=2)g.fillRect(127,y,1,1);
    g.fillStyle='#7ae0ff';g.fillRect(126,62,3,3);
    for(let k=0;k<220;k++){g.fillStyle=pick(['#20283a','#0c0f16']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}return c;}};
{const _st=sceneTile;sceneTile=function(k){if(!TILES2[k]&&T26[k])TILES2[k]=T26[k]();return _st(k);};}

// ---------- 程序画的新道具 ----------
Object.assign(D2,{
  pylon:pixelize(10,36,g=>{g.fillStyle='#2a2e3a';g.fillRect(3,6,4,30);g.fillStyle='#3a4050';g.fillRect(3,6,1,30);g.fillStyle='#ff5a3a';g.fillRect(2,2,6,5);g.fillStyle='#ffd070';g.fillRect(4,3,2,3);g.fillStyle='#14161c';g.fillRect(1,33,8,3);},['#2a2e3a','#3a4050','#ff5a3a','#ffd070','#14161c']),
  holo:pixelize(46,34,g=>{g.fillStyle='#14202c';g.fillRect(21,20,4,14);g.fillStyle='#0c3a50';g.fillRect(1,1,44,20);g.fillStyle='#2a8ab0';g.fillRect(1,1,44,1);g.fillRect(1,20,44,1);g.fillStyle='#7ae0ff';for(let i=0;i<5;i++)g.fillRect(5,5+i*3,ri(10,34),1);g.fillStyle='#ffd070';g.fillRect(36,5,6,6);},['#14202c','#0c3a50','#2a8ab0','#7ae0ff','#ffd070']),
  stand:pixelize(64,30,g=>{for(let r=0;r<4;r++){g.fillStyle=r%2?'#2a2230':'#342a3a';g.fillRect(r*4,r*7,64-r*8,7);g.fillStyle='#4a3c50';g.fillRect(r*4,r*7,64-r*8,1);
      for(let x=r*4+3;x<60-r*4;x+=6){g.fillStyle=pick(['#c06a4a','#6aa0c0','#c0b06a','#8a6ac0','#6ac08a']);g.fillRect(x,r*7-3,3,3);}}},['#2a2230','#342a3a','#4a3c50','#c06a4a','#6aa0c0','#c0b06a','#8a6ac0','#6ac08a']),
  flagR:pixelize(14,40,g=>{g.fillStyle='#3a3036';g.fillRect(1,0,2,40);g.fillStyle='#8a1a14';g.fillRect(3,2,10,18);g.fillStyle='#c0301e';g.fillRect(3,2,10,3);g.fillStyle='#ffb040';g.fillRect(6,8,4,6);g.fillStyle='#8a1a14';g.fillRect(3,20,4,4);g.fillRect(9,20,4,4);},['#3a3036','#8a1a14','#c0301e','#ffb040']),
  cage:pixelize(30,34,g=>{g.fillStyle='#1c1a22';g.fillRect(1,30,28,4);g.fillRect(1,0,28,4);g.fillStyle='#4a4656';for(let x=2;x<28;x+=5)g.fillRect(x,4,2,26);g.fillStyle='#7a2a8a';g.fillRect(9,14,12,10);g.fillStyle='#ffe8a0';g.fillRect(13,1,4,2);},['#1c1a22','#4a4656','#7a2a8a','#ffe8a0']),
  vent:pixelize(22,10,g=>{g.fillStyle='#120c0a';g.beginPath();g.ellipse(11,5,10,4,0,0,7);g.fill();g.fillStyle='#5a1a08';g.beginPath();g.ellipse(11,5,7,2.6,0,0,7);g.fill();g.fillStyle='#ff7a20';g.fillRect(7,4,8,2);g.fillStyle='#ffd040';g.fillRect(10,4,2,1);},['#120c0a','#5a1a08','#ff7a20','#ffd040']),
  brazier:pixelize(14,20,g=>{g.fillStyle='#3a3036';g.fillRect(5,8,4,12);g.fillStyle='#5a4a40';g.fillRect(1,6,12,4);g.fillStyle='#ff9a3a';g.fillRect(3,2,8,4);g.fillStyle='#ffe070';g.fillRect(6,0,2,4);},['#3a3036','#5a4a40','#ff9a3a','#ffe070']),
  console2:pixelize(24,18,g=>{g.fillStyle='#1a2420';g.fillRect(0,6,24,12);g.fillStyle='#2a3a34';g.fillRect(0,6,24,2);g.fillStyle='#40ff90';for(let i=0;i<4;i++)g.fillRect(3+i*5,10,3,2);g.fillStyle='#ff4040';g.fillRect(18,14,3,2);g.fillStyle='#0c3a2a';g.fillRect(3,0,18,6);},['#1a2420','#2a3a34','#40ff90','#ff4040','#0c3a2a'])});
Object.assign(PROP,{
  pylon:{i:'pylon',L:['#ff6a3a',34,.6],G:'blink',gc:'#ffb070',gy:31},
  holo:{i:'holo',L:['#40c0ff',44,.55],G:'pulse',gc:'#7ae0ff',gy:22},
  stand:{i:'stand'},
  flagR:{i:'flagR'},
  cage:{i:'cage',L:['#b050ff',30,.45],G:'pulse',gc:'#d090ff',gy:14},
  vent:{i:'vent',L:['#ff7020',40,.7,1],G:'fire',gc:'#ffb040'},
  brazier:{i:'brazier',L:['#ffa040',50,.8,1],G:'camp'},
  console2:{i:'console2',L:['#40ff90',22,.45],G:'blink',gc:'#40ff90',gy:12}});

// ---------- 第二幕十个场景（下标 15–24）----------
SCENES.push(
 {n:'垫底组码头',d:'万星大会最偏的泊位，紧挨着通风口',tile:'pad',amb:'#9a96b0',tint:'rgba(40,30,70,.08)',ember:'#ffd070',wx:'steam',blot:['rgba(0,0,0,.18)','rgba(60,40,20,.08)'],
  lm:[['cont',-110,-50],['contB',-80,-30],['crate2',-40,-20],['pylon',110,-40],['pylon',160,-40],['holo',130,60,1.2],['lamp',-70,40],['lamp',70,40],['barrel',-150,30]],
  small:[['crate2',3],['lamp',3],['barrel',2],['pylon',1]],big:[['cont',2],['contB',1],['holo',1]],
  m:['垫底组的第一场。给他们看看什么叫三阶','码头上全是来看笑话的','先把码头清干净，地球代表团要下船']},
 {n:'菌语温室擂台',d:'二阶菌语族的主场，空气里全是孢子',tile:'moss',amb:'#86a0b0',tint:'rgba(20,70,60,.10)',ember:'#a0ffd0',wx:'spore',blot:['rgba(0,0,0,.2)','rgba(40,100,80,.12)'],
  lm:[['mushT',-120,-30,2],['mushP',-70,-44,1.4],['mushS',-150,10,1.4],['holo',110,-50],['mushT',130,60,1.6],['stand',0,-110]],
  small:[['mushS',4],['plant',3],['mushP',2]],big:[['mushT',3],['stand',1]],
  m:['二阶对三阶，菌语族也想赢一回','孢子会让人头晕，别在雾里久站','温室擂台，打完记得给蘑菇们留条活路']},
 {n:'熔岩斗技场',d:'四阶赤鳞族的练兵场，地缝里淌着岩浆',tile:'lava',amb:'#c09080',tint:'rgba(140,40,10,.12)',ember:'#ffb060',wx:'ash',blot:['rgba(0,0,0,.2)','rgba(140,40,0,.12)'],
  lm:[['flagR',-120,-50],['flagR',120,-50],['vent',-60,30],['vent',80,-10],['brazier',-160,0],['brazier',160,0],['stand',0,-120]],
  small:[['vent',3],['brazier',1],['pebbles',2],['rock',2]],big:[['flagR',2],['boulder_b',1],['stand',1]],
  m:['赤鳞族说，这里是他们的地盘','地缝在冒火，别站在发红的地方','熔岩斗技场：四阶的兵，三阶的拳']},
 {n:'失重浮空擂台',d:'人造重力只有三成，一拳能把人打飞到看台上',tile:'core',amb:'#a090c8',tint:'rgba(60,30,120,.10)',ember:'#d0a0ff',wx:'rise',blot:['rgba(0,0,0,.2)','rgba(80,40,160,.10)'],
  lm:[['pylon',-130,-40],['pylon',130,-40],['pylon',-130,60],['pylon',130,60],['holo',0,-110,1.3],['crystal',-60,10,1.4],['crystal',70,20,1.2]],
  small:[['crystal',3],['pylon',1],['pebbles',2]],big:[['holo',1],['pylon',2]],
  m:['失重擂台：击退距离翻倍','轻功练到头，本来就不靠重力','把他们一个个拍出擂台']},
 {n:'冰晶观礼台',d:'高阶贵宾坐的看台，地上铺的是冻住的星光',tile:'icecave',amb:'#a0b4dc',tint:'rgba(40,80,160,.10)',ember:'#d8f0ff',wx:'snow',blot:['rgba(0,0,0,.18)','rgba(120,180,255,.08)'],
  lm:[['stand',-100,-100],['stand',100,-100],['icepil',-160,-20,1.3],['icepil',160,-20,1.3],['ice',-60,50,1.6],['ice',80,60,1.4],['holo',0,-60]],
  small:[['ice',3],['frozen',1],['snowrock',2]],big:[['icepil',2],['stand',1]],
  m:['贵宾席就在头顶，给他们表演点好的','冰晶在掉，抬头看','看台上的人在下注，赌你撑不过一分钟']},
 {n:'岩甲杂役通道',d:'大会的后勤通道，一阶岩甲族在这里干最累的活',tile:'rock',amb:'#9a90b0',tint:'rgba(40,30,70,.10)',ember:'#ffc080',wx:'motes',blot:['rgba(0,0,0,.22)','rgba(80,60,20,.08)'],
  lm:[['cart',-110,-30,1.4],['crate',-60,-24],['sacks',-150,-14],['ore1',120,-30,1.4],['lantern',-30,-46],['lantern',40,-46],['console2',140,50]],
  small:[['crate',3],['sacks',2],['ore2',2],['lantern',2],['pebbles',1]],big:[['cart',1],['boulder_g',1],['tallrock',1]],
  m:['杂役通道里有人在挨鞭子','四阶监工在找三阶的麻烦，正好','顺路把岩甲族的老乡护出去']},
 {n:'议会光幕广场',d:'五位议长的光幕就悬在头顶，整个广场亮得刺眼',tile:'plaza',amb:'#a8b8d8',tint:'rgba(60,90,160,.08)',ember:'#ffffff',wx:'motes',blot:['rgba(0,0,0,.14)','rgba(120,180,255,.06)'],
  lm:[['statue',-120,-50],['statue',120,-50],['pillar',-170,30],['pillar',170,30],['holo',0,-100,1.4],['arch',0,60,1.4]],
  small:[['lamp',3],['pillar',1],['pebbles',1]],big:[['statue',2],['pillar',2],['arch',1]],
  m:['光幕在扫描擂台，别被光扫到','五道目光都在看这里','在议长眼皮底下打一场']},
 {n:'后台机房',d:'大会的后台，到处是没人看守的控制台',tile:'grate',amb:'#80a8a0',tint:'rgba(0,70,50,.10)',ember:'#80ffb0',wx:'rain',blot:['rgba(0,0,0,.2)','rgba(20,80,60,.1)'],
  lm:[['console2',-110,-40],['console2',-70,-40],['console2',90,-40],['mast',-150,-10,1.6],['dish',140,40],['cage',30,60],['crate2',-60,50]],
  small:[['console2',2],['crate2',2],['debris',2],['dish',1]],big:[['mast',1],['cage',1],['contB',1]],
  m:['后台有人在改投放记录','控制台在放电，别靠太近','查清楚这些虫子是谁放进来的']},
 {n:'噬星族投放笼',d:'一排排打开的笼子，笼子上的封印还在发光',tile:'flesh',amb:'#a07c96',tint:'rgba(90,20,60,.12)',ember:'#d090ff',wx:'spore2',blot:['rgba(0,0,0,.2)','rgba(90,20,80,.12)'],
  lm:[['cage',-120,-40],['cage',-80,-46],['cage',-40,-40],['cage',100,-40],['cage',140,-46],['egg',60,50,1.4],['ggoo',-60,60,1.4]],
  small:[['cage',2],['egg',2],['ggoo',2],['bone',1]],big:[['cage',3],['pod',1]],
  m:['笼子是开着的，虫子一直在往外爬','有人把噬星族放进了会场','封印上是光的印记']},
 {n:'海选决赛擂台',d:'整颗星最大的擂台，七层看台座无虚席',tile:'arena',amb:'#b098a0',tint:'rgba(110,20,20,.10)',ember:'#ffb070',wx:'ash',blot:['rgba(0,0,0,.16)','rgba(120,30,20,.08)'],
  lm:Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2+.39;return ['pylon',Math.round(Math.cos(a)*240),Math.round(Math.sin(a)*140)+10,1.4];}),
  small:[['pebbles',2],['brazier',1]],big:[['flagR',2],['stand',1]],
  m:['海选决赛']});
const SC2=[15,16,17,18,19,20,21,22,23,24];

// ---------- 第二幕小怪 ----------
const MONS2=[
  {k:'m_rlz',n:'赤鳞族新兵',base:'spitter',sc:[15,17,24],tr:'volley',d:'四阶的新兵，一次扔三把飞刀',col:'#ff6040'},
  {k:'m_axo',n:'水族选手',base:'swarm',sc:[15,18],tr:'fast',d:'二阶水族，滑得很快',col:'#60d0ff'},
  {k:'m_mouse',n:'机房鼠',base:'swarm',sc:[15,22],tr:'zigzag',d:'在线缆之间乱窜',col:'#80d0e0'},
  {k:'m_fung',n:'菌语族选手',base:'shell',sc:[16],tr:'regen',d:'菌语族的选手，会自己长回来',col:'#e090ff'},
  {k:'m_bamb',n:'竹节族力士',base:'shell',sc:[16,20],tr:'armor',d:'一节一节的硬壳，每次少受 3 点伤害',col:'#a0e060'},
  {k:'m_kappa',n:'河童族喷手',base:'spitter',sc:[16,18],tr:'ring',d:'向四周喷一圈水弹',col:'#60e080'},
  {k:'m_lava',n:'熔岩火灵',base:'burster',sc:[17,24],tr:'firepool',d:'炸开后留下一摊岩浆',col:'#ff7020'},
  {k:'m_rrep',n:'赤鳞族重甲兵',base:'shell',sc:[17,20,24],tr:'armor',d:'披着鳞甲，每次少受 3 点伤害',col:'#ff7040'},
  {k:'m_wyrm',n:'赤鳞幼龙',base:'shell',sc:[17,24],tr:'charge',d:'低头蓄力，然后冲撞',col:'#ffb040'},
  {k:'m_moth',n:'光翼族选手',base:'swarm',sc:[18,21],tr:'blink',d:'翅膀一扇就不见了',col:'#fff080'},
  {k:'m_owl',n:'观礼台雪鸮',base:'swarm',sc:[18,19],tr:'zigzag',d:'贵宾养的宠物，绕着你飞',col:'#c0e0ff'},
  {k:'m_lamp',n:'光幕灯灵',base:'spitter',sc:[21,22],tr:'sniper',d:'光幕放出来的灯灵，远处狙击',col:'#ff70a0'},
  {k:'m_hound',n:'噬星猎犬',base:'shell',sc:[22,23],tr:'charge',d:'从笼子里放出来的猎犬',col:'#e070f0'},
  {k:'m_grub',n:'噬星幼虫 · 笼养',base:'swarm',sc:[23],tr:'fast',d:'笼子里养大的幼虫，更饿',col:'#f0d060'}];
for(const m of MONS2){MONS.push(m);MONK[m.k]=m;EVIS[m.k]={w:m.k+'_run',h:m.k+'_hit',d:m.k+'_death',sh:9,col:m.col,fly:m.tr==='blink'?6:0};}
// 旧怪也到第二幕来串场
for(const [k,ss] of [['m_frost',[19]],['m_wisp',[19]],['m_mole',[20]],['m_eye',[21,22]],['m_spider',[22]],['m_larva',[23]],['m_skull',[19]]]){const m=MONK[k];if(m)m.sc.push(...ss);}

// ---------- 第二幕场景异种（CHAMPS[16..24]）----------
Object.assign(CHAMPS,{
 16:{k:'ch15',n:'四阶督查官',d:'专门给垫底组扣分的督查官，身边跟着打手',sc:1.6,r:34,spd:70,ab:['spears','summon','charge'],col:'#ffb040',bc:'#ffe0a0',minion:'shell',sh:16},
 17:{k:'ch16',n:'菌语族大祭司',d:'菌语族最老的祭司，孢子一吹就是一片毒雾',sc:1.9,r:30,spd:58,ab:['pools','orbs'],col:'#ff90d0',pool:'spore',sh:13},
 18:{k:'ch17',n:'熔岩角斗士',d:'赤鳞族斗技场的老角斗士，踩过的地方都在冒火',sc:2.0,r:34,spd:80,ab:['charge','slam'],col:'#ff7020',pool:'fire',armor:.7,sh:15},
 19:{k:'ch18',n:'失重枪姬',d:'在失重擂台上长大的枪手，飘来飘去',sc:1.8,r:28,spd:96,ab:['blink','spears','blink','triple'],col:'#c090ff',bc:'#e0c0ff',sh:12},
 20:{k:'ch19',n:'冰晶卫士',d:'贵宾席的保镖，一挥手就是一场冰雹',sc:1.8,r:32,spd:70,ab:['storm','ring'],col:'#80d0ff',sh:14},
 21:{k:'ch20',n:'四阶监工',d:'在杂役通道里拿鞭子抽岩甲族的监工',sc:1.8,r:32,spd:84,ab:['bombs','charge','slam'],col:'#e0a060',sh:14},
 22:{k:'ch21',n:'光幕执法者',d:'议会光幕的执法者，出刀比光还快',sc:1.6,r:30,spd:100,ab:['triple','blink','triple'],col:'#ffe8a0',sh:14},
 23:{k:'ch22',n:'失控安保机甲',d:'后台的安保机甲，有人删了它的敌我识别',sc:2.7,r:32,spd:74,ab:['storm','triple','ring'],col:'#60ffa0',sh:13},
 24:{k:'ch23',n:'噬星驯兽师',d:'负责往笼子里塞虫子的驯兽师，身后跟着一群',sc:2.6,r:30,spd:66,ab:['summon','orbs','summon'],col:'#a0ff50',minion:'burster',keep:220,sh:12}});
for(const f of [16,17,18,19,20,21,22,23,24]){const c=CHAMPS[f];EVIS[c.k]={w:c.k+'_run',h:c.k+'_hit',d:c.k+'_death',sh:c.sh,col:c.col,fly:c.fly||0};}

// ---------- 场景剧情（第一次进入该场景时）----------
Object.assign(SCENE_STORY,{
 15:[{who:'禾二丫',t:'这就是万星大会？……我们的泊位怎么在通风口底下？'},{who:'地球代表团长',t:'垫底组都在这儿。旁边那几个是二阶的水族，对面是四阶赤鳞族的新兵营。'},{who:'赤鳞族新兵',t:'哟，地球来了。听说你们拆了一艘母舰？运气不错。'},{who:'历飞雨',t:'运气？那你们站近点。看看我的运气，能不能连着拆一个新兵营。'}],
 16:[{who:'菌语族长老',t:'恩、恩人？！是你！星港那天，是你救了我们全族的孢子……'},{who:'菌语族长老',t:'可规矩就是规矩，抽签抽到了，我们菌语族也得上台。我们……会手下留情的。'},{who:'历飞雨',t:'不必留。上了台，你们尽管打。打完了，我请你们喝汤。'}],
 17:[{who:'赤鳞族剑手',t:'又是你？在星港扣你们商队那次，算你们走运。'},{who:'赤鳞族剑手',t:'这里是赤鳞族的斗技场。四阶的地盘，三阶进来，得交过路费。'},{who:'历飞雨',t:'过路费我带着。（他把扳手在掌心转了一圈）你要现结，还是分期？'}],
 18:[{sys:true,who:'系 统',t:'检测到人造重力：0.3 倍。击退距离大幅提升。'},{who:'禾二丫',t:'哇我飘起来了！飞雨，你怎么站得这么稳？'},{who:'历飞雨',t:'轻功练到头，本来就不靠重力。……倒是对面那些，一拳下去，就不知道会飞到哪个看台上了。'}],
 19:[{who:'禾二丫',t:'头顶全是贵宾席……那是五阶、六阶？他们在拿我们下注！'},{who:'光翼族贵宾',t:'三阶的比赛，空气里都是土味。'},{who:'历飞雨',t:'低头看清楚。待会儿掉到你们面前的，可不是土。'}],
 20:[{who:'岩甲族矿工',t:'恩人！……我、我被派到大会来干杂活了。监工说一阶就是干活的命。'},{who:'历飞雨',t:'起来。上次我说过的话，还记得吗？'},{who:'岩甲族矿工',t:'“阶是别人给的，骨头是自己的。”……记得！我天天念！'},{who:'历飞雨',t:'那就站直了，看我替你把这句话，抽到监工脸上。'}],
 21:[{t:'广场正上方，五道光幕一字排开。光幕后面看不清人，只看得见光。'},{sys:true,who:'系 统',t:'检测到光的印记。与护航舰黑匣子、母舰核心残留的印记……相似度 61%。'},{who:'历飞雨',t:'（他抬头看了很久）……光。在哪片光后面，我早晚会找到。'}],
 22:[{who:'地球代表团长',t:'飞雨，你看这台控制台。投放记录：噬星族，三百只，投放时间——海选开赛前一小时。'},{who:'禾二丫',t:'投放？虫子不是闯进来的，是被人放进来的？！'},{sys:true,who:'系 统',t:'投放授权签名已被抹除。残留印记：光。'},{who:'历飞雨',t:'放虫子进来，让低阶在海选里自己死掉，名额就干净了。好算计。可惜，算漏了我。'}],
 23:[{who:'禾二丫',t:'这么多笼子……全是空的。'},{who:'地球代表团长',t:'笼子上的封印还亮着。这种封印，只有大会的高层才有权限。'},{who:'历飞雨',t:'把笼子拍照存档。等我站到光幕面前的那天，一张一张，摆到他们桌上。'}],
 24:[]});

// ---------- 剧情：第一幕通关 → 第二幕 ----------
const ACT2_PRO=[
  {t:'三天后，地球代表团的破船拖着禾星商队，终于停进了万星大会的港口。'},
  {t:'会场是一整颗被掏空的星球。七层环形看台一圈压着一圈，一阶坐在最下面，七阶坐在云里。最高处，是五道光幕。'},
  {who:'曜衡（主持）',t:'海选分组公布。三阶地球……垫底组。场地在通风口旁边，自己去找。'},
  {who:'曜衡（主持）',t:'另外，赤曜议长托我转告一句：三阶参赛，是在浪费场地。'},
  {t:'全场哄笑。地球直播间的弹幕，安静了很久。'},
  {who:'地球代表团长',t:'……飞雨，你都听见了。海选要连打十层擂台，积分上不去，地球连正赛的门都摸不到。'},
  {who:'禾二丫',t:'垫底组的摊位费比别人贵三倍！这是欺负人！'},
  {who:'历飞雨',t:'浪费场地？好。那我就把他们的场地，一层一层打穿。'},
  {sys:true,who:'系 统',t:'万星大会 · 海选开始。当前分组：垫底组。海选积分达到 30 升入普通组，达到 70 进入种子组。'},
  {who:'历飞雨',t:'种子组？我要的是冠军站的那个位置。'}];
const ACT2_RE=[
  {t:'春秋蝉振翅。光阴倒流，回到了海选开始的那一刻。'},
  {sys:true,who:'系 统',t:'春秋蝉 · 回溯至第二幕开头。武功、遗物、记忆，全部保留。'},
  {who:'曜衡（主持）',t:'海选分组公布。三阶地球……垫底组。'},
  {who:'历飞雨',t:'（这句话我听过了。下一句是“浪费场地”。）……这一次，换我先说：曜衡，给我留个前排的位子。'}];

// ---------- 海选积分与地位 ----------
const RANK2=[{n:'垫底组',need:0},{n:'普通组',need:30},{n:'种子组',need:70},{n:'海选冠军 · 正赛席位',need:9999}];
function rankOf(s){let r=0;for(let i=0;i<3;i++)if(s>=RANK2[i].need)r=i;return r;}
function addScore(n,why){if(!A2())return;run.score2=(run.score2||0)+n;if(battle)note(`海选积分 +${n}${why?' · '+why:''}`,'#ffd070');}
const RANK_UP={
  1:[{who:'曜衡（主持）',t:'……地球，海选积分 30。按规矩，从垫底组调入普通组。'},{who:'禾二丫',t:'摊位挪出通风口了！飞雨，商队能进四阶的货了！'},{who:'历飞雨',t:'普通组？位子是挪了。离我要坐的地方，还差得远。'},{sys:true,who:'系 统',t:'地位提升：普通组。禾星商队开放「四阶货架」。'}],
  2:[{who:'曜衡（主持）',t:'地球，海选积分 70，进入种子组。……座位调到第三排。'},{t:'看台上，几个四阶的选手默默把脚收了回去，给地球代表团让出了过道。'},{who:'地球代表团长',t:'种子组，前排……飞雨，地球上一次坐到前排，是什么时候？'},{who:'历飞雨',t:'从今天起，每一次。'},{sys:true,who:'系 统',t:'地位提升：种子组。每场战斗开局回复 10% 生命，战斗晶石 +20%，商队上架「冠军货」。'}]};
{const _sm=showMap;showMap=function(){NT.boss.n=A2()?'海选决赛':'虫巢母舰';
  if(A2()&&run&&!run.boonDone)run.boonDone=true;
  if(A2()&&state!=='story'){const r=rankOf(run.score2||0);if(r>(run.rank2||0)){run.rank2=r;state='story';clearUI();return dialog(RANK_UP[r],()=>{state='map';showMap();});}}
  return _sm.apply(this,arguments);};}
{const _sd=sideHtml;sideHtml=function(){let h=_sd.apply(this,arguments);if(A2()){const s=run.score2||0,r=run.rank2||0,nx=RANK2[r+1];
  h=h.replace('<div class="sec">',`<div class="rank2"><div class="r2h">海选 · ${RANK2[r].n}</div><div class="r2b"><i style="width:${nx&&nx.need<9999?Math.min(100,Math.round(s/nx.need*100)):100}%"></i></div><div class="r2s">积分 <b>${s}</b>${nx&&nx.need<9999?` / ${nx.need} 升入${nx.n}`:''}</div></div><div class="sec">`);}return h;};}

// ---------- 第二幕的星海奇遇（每个奇遇从选项池里抽 3 个）----------
const pickUp=()=>{const ks=Object.keys(run.skills).filter(k=>run.skills[k]<SK[k].max);if(!ks.length){run.crystals+=50;return '武功都已大成，换成了 50 晶石。';}const k=pick(ks),lv=gainSkill(k,true);return `${SK[k].n} 通到了第 ${lv} 重。`;};
const EV2=[
 {id:'a2seat',t:'垫底组的座位',ic:'座',text:'地球代表团的座位被安排在通风口正下方，热风吹得禾二丫的算盘直响。旁边两个四阶选手跷着脚，占了地球的半排位子。',
  pool:[{t:'请他们把脚收回去',d:'失去 10 生命，海选积分 +8',r:()=>{hurtRaw(10);addScore(8);return '四阶选手骂骂咧咧地站起来，又骂骂咧咧地坐了回去。脚收得很干净。积分 +8。';}},
    {t:'跟岩甲族的老乡挤一挤',d:'回复 25% 生命',r:()=>{healPct(.25);return '岩甲族的小杂役硬是给你腾出一块石头：“恩人坐！这块最凉快！”';}},
    {t:'把通风口拆了卖废铁',d:'获得 70 晶石',r:()=>{run.crystals+=70;return '扳手三下五除二，通风口的铜管进了禾二丫的货舱。+70 晶石。';}},
    {t:'在通风口下面睡一觉',d:'回复 40% 生命，海选积分 -3',r:()=>{healPct(.4);run.score2=Math.max(0,(run.score2||0)-3);return '你睡得很香，错过了一场点名。积分 -3，但伤好了大半。';}},
    {t:'对着镜头说一句“这排座位我包了”',d:'海选积分 +5，随机一门武功 +1 重',r:()=>{addScore(5);return '弹幕炸了。'+pickUp();}}]},
 {id:'a2bet',t:'星际盘口',ic:'赌',text:'赌坊的光屏上，地球的赔率是 1 赔 99。荷官笑眯眯地说：“三阶的朋友，要不要押自己一把？”',
  pool:[{t:'押自己 80 晶石',d:'六成概率翻三倍，四成全赔',need:()=>run.crystals>=80,r:()=>{run.crystals-=80;if(Math.random()<.6){run.crystals+=240;return '荷官的笑容僵住了。+240 晶石。';}return '这一把输了。荷官笑得更开心了。';}},
    {t:'举报这个盘口',d:'海选积分 +6，获得 30 晶石',r:()=>{addScore(6);run.crystals+=30;return '赌坊被罚停业半天。举报奖励 30 晶石，积分 +6。';}},
    {t:'把荷官的骰子偷了',d:'获得一件遗物',r:()=>{const g=gainRelic();return g?`骰子没偷到，顺手偷到了这个：${RELICS[g].n}。`:'什么也没偷到，只摸到 60 晶石。';}},
    {t:'押对手赢',d:'获得 60 晶石，海选积分 -5',r:()=>{run.crystals+=60;run.score2=Math.max(0,(run.score2||0)-5);return '你押了对手，然后把对手打趴下了。钱是庄家的，积分是裁判扣的。';}}]},
 {id:'a2gene',t:'赤鳞族医疗舱',ic:'医',text:'赤鳞族的医疗舱开着门，里面一排排基因强化针闪着红光。值班的医生打着瞌睡。',
  pool:[{t:'给自己来一针',d:'生命上限 +30，移动速度 -4%',r:()=>{run.maxHpBase+=30;run.stat.speed-=.04;computeStats();run.hp+=30;return '血管里像灌了岩浆。生命上限 +30，腿有点沉。';}},
    {t:'帮医生修好漏电的舱门',d:'回复满生命',r:()=>{run.hp=S.maxHp;return '医生醒来，愣了半天，硬是给你做了一套全身治疗。';}},
    {t:'把针剂顺走卖给禾二丫',d:'获得 90 晶石，失去 8 生命',r:()=>{run.crystals+=90;hurtRaw(8);return '跑的时候被舱门夹了一下。+90 晶石。';}},
    {t:'研究针剂的原理',d:'伤害 +6%',r:()=>{run.stat.dmg+=.06;return '四阶的基因强化，原来就是逼着身体透支。……内力也能这么用，只是不伤根。伤害 +6%。';}}]},
 {id:'a2fung',t:'菌语族被围',ic:'菌',text:'候场区里，几个赤鳞族选手把菌语族的小选手围在墙角，一根一根掰他们的菌盖玩。',
  pool:[{t:'出手',d:'失去 12 生命，海选积分 +10',r:()=>{hurtRaw(12);addScore(10);return '赤鳞族选手跑了。菌语族的小选手把一朵发光的小蘑菇塞进你手里：“谢、谢谢！”积分 +10。';}},
    {t:'只用一根手指',d:'需要弹指神通。积分 +12，弹指神通 +1 重',need:()=>HAS('tanzhi'),r:()=>{addScore(12);const lv=gainSkill('tanzhi',true);return `你弹了三下，赤鳞族选手倒了三个。弹指神通 · 第 ${lv} 重。`;}},
    {t:'给菌语族买药',d:'花 40 晶石，生命上限 +15，积分 +4',need:()=>run.crystals>=40,r:()=>{run.crystals-=40;run.maxHpBase+=15;computeStats();addScore(4);return '菌语族长老亲自来道谢，送了你一碗蘑菇汤。这次汤里没有东西在游。';}},
    {t:'当没看见',d:'无事发生',r:()=>'你走过去了。身后传来细细的哭声。'}]},
 {id:'a2ref',t:'裁判的黑哨',ic:'哨',text:'上一场的计分板上，地球的积分被裁判扣掉了一截，理由一栏写着：“三阶，疑似作弊。”',
  pool:[{t:'当众质问裁判',d:'失去 15 生命，海选积分 +12',r:()=>{hurtRaw(15);addScore(12);return '裁判的保镖拦了你一下，然后躺下了。曜衡亲自复核，积分加了回来，还多给了一点。';}},
    {t:'修好他“坏掉”的计分器',d:'积分 +6，获得 30 晶石',r:()=>{addScore(6);run.crystals+=30;return '扳手一拧，计分器恢复了正常。裁判的脸色比计分器还难看。';}},
    {t:'忍了，打下一场',d:'下一场战斗伤害 +25%',r:()=>{run.drill=true;return '你一句话没说，把扳手在手里攥得咯咯响。下一场，手会很重。';}},
    {t:'找团长去申诉',d:'积分 +4，回复 15% 生命',r:()=>{addScore(4);healPct(.15);return '团长跑了三个办公室，要回来一半。“地球的规矩是：能讲理，先讲理。”';}}]},
 {id:'a2cage',t:'通风管里的笼子',ic:'笼',text:'通风管深处藏着一个小笼子，笼门开着，封印还在发光。笼子底下压着半张投放单。',
  pool:[{t:'把投放单收好',d:'海选积分 +5，日后有用',r:()=>{addScore(5);run.flags.cageNote=true;return '投放单上只剩半个签名，看得出是一个“光”字的偏旁。';}},
    {t:'把笼子焊死',d:'下一场战斗敌人少 25%',r:()=>{run.flags.cageWeld=1;return '你用扳手把笼门拧成了麻花。这一条通风管，以后不会再爬出虫子了。';}},
    {t:'掏出笼底的晶核',d:'失去 10 生命，获得一件遗物',r:()=>{hurtRaw(10);const g=gainRelic();return g?`晶核咬了你一口。里面封着：${RELICS[g].n}。`:'晶核化成了 60 晶石。';}},
    {t:'顺着通风管往里摸',d:'获得 50 晶石和一次重新推演',r:()=>{run.crystals+=50;run.rerolls=(run.rerolls||0)+1;return '通风管尽头是大会的仓库。你拿了点“路费”。';}}]},
 {id:'a2press',t:'星际记者',ic:'记',text:'一群星际记者把你围住了：“地球选手！三阶打四阶，请问你凭什么？”',
  pool:[{t:'“凭我站在这里，你们坐在那里。”',d:'海选积分 +10，下一个精英更强',r:()=>{addScore(10);run.flags.pressHard=1;return '这句话当晚上了全星域的热搜。赤鳞族放话：下一场，派最狠的来。';}},
    {t:'“替我问问赤曜议长：场地，浪费了吗？”',d:'海选积分 +8，获得 40 晶石',r:()=>{addScore(8);run.crystals+=40;return '记者们愣了三秒，然后疯了一样往光幕那边跑。打赏的晶石雨点一样落下来。';}},
    {t:'推给禾二丫：“问她，她是我经纪人”',d:'商队这一幕打八五折',r:()=>{run.flags.he19=true;return '禾二丫对着镜头讲了一个小时禾星特产。商队的订单排到了下个月，她给你打了八五折。';}},
    {t:'一句话不说，转身走',d:'回复 20% 生命，暴击 +3%',r:()=>{healPct(.2);run.stat.crit+=.03;return '高手不解释。第二天的头条是：《地球选手，深不可测》。';}}]},
 {id:'a2train',t:'赤鳞族训练场',ic:'练',text:'隔着一道铁丝网，赤鳞族的新兵正在练曲速冲刺。教官的口令声震得地都在抖。',
  pool:[{t:'偷看一整晚',d:'随机一门武功 +1 重',r:()=>'【偷天换日】把曲速的发力路数记了下来，拆开，揉进了自己的招式里。'+pickUp()},
    {t:'翻进去切磋',d:'失去 18 生命，移动速度 +8%',r:()=>{hurtRaw(18);run.stat.speed+=.08;return '教官被你一扳手放倒之后，亲手教了你曲速步的起手。移速 +8%。';}},
    {t:'跟教官打个赌',d:'海选积分 +6，冷却 -5%',r:()=>{addScore(6);run.stat.cd+=.05;return '你赌他的新兵追不上你。他们追了一晚上。';}},
    {t:'把他们的训练假人拆回去',d:'获得 60 晶石',r:()=>{run.crystals+=60;return '四阶的训练假人，拆开全是好零件。+60 晶石。';}}]}];
function showEvent2(){
  const seen=run.evs||(run.evs=[]);const pool=EV2.filter(e=>!seen.includes(e.id));const ev=pick(pool);seen.push(ev.id);
  const ok=ev.pool.filter(o=>!o.need||o.need());const opts=shuffle(ok.slice()).slice(0,3);
  const el=setUI(`<div class="panel book"><canvas class="illus" width="330" height="110"></canvas><div class="sub" style="letter-spacing:.3em">海 选 奇 遇</div><h2>${esc(ev.t)}</h2><p>${esc(ev.text)}</p>
    <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:i?1:2,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o.d})).join('')}</div></div>`,'dim');paintIllus(el.querySelector('.illus'),ev.id);
  bindCards(el,i=>resultPanel(ev.t,opts[i].r()));}
{const _se=showEvent;showEvent=function(){if(A2()){const seen=run.evs||(run.evs=[]);if(EV2.some(e=>!seen.includes(e.id))&&Math.random()<.8)return showEvent2();}return _se.apply(this,arguments);};}

// ---------- 商队：四阶货架、冠军货 ----------
function shopExtra(){if(!A2())return [];const out=[],r=run.rank2||0;
  if(r>=1){out.push({n:'四阶货 · 曲速推进器',ic:'速',ik:'shop_salve',d:'移动速度 +8%，冷却 -4%',p:95,a:()=>{run.stat.speed+=.08;run.stat.cd+=.04;}});
    out.push({n:'四阶货 · 基因强化针',ic:'针',ik:'shop_pill',d:'生命上限 +30，并回复 30',p:85,a:()=>{run.maxHpBase+=30;computeStats();run.hp+=30;}});}
  if(r>=2){out.push({n:'冠军货 · 恒星核',ic:'核',ik:'shop_page',d:'伤害 +10%，暴击 +4%',p:150,a:()=>{run.stat.dmg+=.10;run.stat.crit+=.04;}});}
  return out;}

// ---------- 打脸片段与弹幕 ----------
const SLAPS2=[
  ['菌语族选手','二阶对三阶，我们菌语族也能赢一回吧？','……算了，我们还是回去种蘑菇吧。'],
  ['赤鳞族新兵','垫底组？给我们热身用的。','教官，热身……热到我脸上来了。'],
  ['四阶督查官','地球队，参赛服不合规，扣十分。','……扣分作废。请问参赛服在哪儿订的？'],
  ['赤鳞族解说','四阶对三阶，这一场没有悬念。','……悬念出现了，悬念把我们的人拍到了看台上。'],
  ['光翼族贵宾','空气里一股三阶的土味。','……我刚才说的是“泥土的芬芳”。'],
  ['星际赌坊','地球晋级概率：0.6%。','地球晋级概率已无法计算，系统请求停盘。'],
  ['赤鳞族剑手','又是你？星港那次算你运气好。','……运气这东西，原来能连着用这么多次。'],
  ['曜衡（主持）','垫底组的比赛，转播降到最低清晰度。','……导播，把信号调回最高清晰度。'],
  ['五阶观察员','三阶的数据，不值得开第二台记录仪。','开第三台。全部开。'],
  ['冠军亲卫','冠军大人说了，你连给他擦鞋都不配。','……冠军大人，鞋，您还是自己擦吧。']];
const DM2={start:[['【赤鳞】垫底组也敢上台？','【水族】我押四阶','【赌坊】地球 1 赔 99','【光翼】这是哪来的土包子','【岩甲】恩人加油！！','【禾星】历大哥冲！','【菌语】……我偷偷押了他'],
  ['【赤鳞】普通组？他怎么升上来的','【赌坊】地球赔率 1 赔 20','【岩甲】我就说！','【光翼】……是有点东西','【禾星】摊位挪出通风口啦','【五阶】开始记录地球的数据'],
  ['【赤鳞】种子组？？三阶？？','【赌坊】地球 1 赔 2','【光翼】我收回土味那句话','【岩甲】恩人坐前排了！！','【五阶】三台记录仪全开','【赤鳞】冠军大人会收拾他的']],
  win:['【赌坊】押四阶的又赔了','【岩甲】下一场还看他','【赤鳞】……他到底是不是三阶','【光翼】把他的比赛录像发我','【禾星】海选积分涨啦！','【菌语】我押对了！！']};
{const _sy=dmSync;dmSync=function(){_sy();if(A2()){DM.start=DM2.start[Math.min(2,run.rank2||0)];}};}
{const _sl=slapStart;slapStart=function(){if(!A2())return _sl();const b=battle;if(!b||b.kind==='boss')return;const used=run.slap2||(run.slap2=[]);
  const pool=SLAPS2.map((x,i)=>[x,i]).filter(([,i])=>!used.includes(i));if(!pool.length||Math.random()>(b.kind==='elite'?1:.6))return;
  const [x,i]=pick(pool);used.push(i);b.slap=[2,...x];const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[0],x[1]);};setTimeout(go,2600);};}

// ---------- 第二幕的精英：赤鳞族三种，每次随机 ----------
const ELITE2=[
  {k:'kobr',n:'赤鳞族剑手',d:'四阶赤鳞族的剑手，会曲速闪身',sc:1.8,r:30,spd:104,ab:['blink','triple','charge','triple'],col:'#ff5a3a',bc:'#ff9a6a',sh:14},
  {k:'same',n:'赤鳞族曲速猎兵',d:'曲速冲刺的专家，冲完就扔飞矛',sc:2.6,r:28,spd:112,ab:['charge','spears','charge','blink'],col:'#ff3a8a',bc:'#ff9ac0',sh:12},
  {k:'kobg',n:'赤鳞族重炮手',d:'背着恒星炮的重炮手，站得远远地轰',sc:1.9,r:32,spd:74,ab:['bombs','orbs','ring','bombs'],col:'#ffb040',keep:250,sh:14}];
for(const c of ELITE2)EVIS[c.k]={w:c.k+'_run',h:c.k+'_hit',d:c.k+'_death',sh:c.sh,col:c.col,fly:0};
function mkChampLike(c,hp,x,y,extra){return Object.assign({type:c.k,champ:true,cfg:c,big:true,x,y,vx:0,vy:0,kbx:0,kby:0,r:c.r,hp,maxHp:hp,spd:c.spd,dmg:16,adm:18,xp:30,mass:20,anim:0,flash:0,slowT:0,ang:0,
  act:'walk',actT:2.2,abi:0,sc:c.sc,armor:c.armor,born:battle.time,orbCd:0,auraCd:0,dead:false,name:c.n},extra||{});}
{const _se=spawnElite;spawnElite=function(){if(!A2())return _se();const b=battle,f=DF(b.floor),p=spawnPos(420),c=pick(ELITE2);
  const hp=Math.round(2200*(1+.2*(f-10))*(b.mod==='burn'?1.5:1)*(run.flags.pressHard?1.25:1));if(run.flags.pressHard)run.flags.pressHard=0;
  const e=mkChampLike(c,hp,p.x,p.y,{dmg:16+f*1.6,adm:18+f*2,noChest:true,name:`${c.n} · 精英`});b.enemies.push(e);b.elite=e;
  try{giveAfx(e,f>=12?2:1);}catch(_){}
  fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);msg(`精英擂台：${c.n}`,3);};}
{const _sc=spawnChamp;spawnChamp=function(){_sc.apply(this,arguments);const e=battle&&battle.champ;if(A2()&&e&&!e._a2){e._a2=1;e.hp*=1.4;e.maxHp*=1.4;e.adm*=1.15;}};}
{const _dc=dropChest;dropChest=function(e,boss){if(e&&e.noChest)return;if(e&&e.boss2&&!boss)return;const r=_dc(e,boss);if(e&&e.boss2&&battle&&battle.chest)battle.chest.from='海选冠军戈萨';return r;};}
const STEALS2=[{n:'曲速 · 移速 +8%',ic:'速',a:()=>run.stat.speed+=.08},{n:'基因铠甲 · 护甲 +2',ic:'甲',a:()=>run.stat.armor+=2},{n:'恒星核 · 伤害 +10%',ic:'核',a:()=>run.stat.dmg+=.10},
  {n:'赤鳞 · 生命上限 +30',ic:'鳞',a:()=>{run.stat.maxhp+=30;run.hp+=30;}},{n:'竖瞳 · 暴击 +6%',ic:'瞳',a:()=>run.stat.crit+=.06},{n:'尾刃 · 范围 +10%',ic:'尾',a:()=>run.stat.area+=.10},{n:'战吼 · 冷却 -6%',ic:'吼',a:()=>run.stat.cd+=.06}];
{const _cs=chooseSteal;chooseSteal=function(b){if(!A2())return _cs(b);const keep=STEALS.slice();STEALS.length=0;STEALS.push(...STEALS2);try{return _cs(b);}finally{STEALS.length=0;STEALS.push(...keep);}};}

// ---------- 场景机关 ----------
const HAZ2={
  15:{n:'码头吊臂会往下扔货箱',t:9,f:b=>{for(let i=0;i<3;i++){const a=rand(0,6.28),r=i?rand(60,160):0;b.hz.push({k:'bomb',sx:player.x+rand(-200,200),sy:player.y-500,x:player.x+Math.cos(a)*r+player.vx*.4,y:player.y+Math.sin(a)*r+player.vy*.4,r:56,t:-i*.15,land:1.2,dmg:14+DF(b.floor)});}}},
  16:{n:'孢子雾会让人掉血',t:7,f:b=>{for(let i=0;i<2;i++){const a=rand(0,6.28),r=rand(40,170);b.hz.push({k:'pool',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:60,t:0,grow:.9,life:4.5,dmg:6+DF(b.floor)*.4,col:'#80ffb0'});}}},
  17:{n:'地缝会喷岩浆',t:6,f:b=>{for(let i=0;i<3;i++){const a=rand(0,6.28),r=i?rand(80,200):rand(0,40);b.hz.push({k:'pool',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:46,t:0,grow:.8,life:3,dmg:8+DF(b.floor)*.5,col:'#ff6a1a'});}}},
  18:{n:'失重：你的击退距离翻倍',t:0,f:null},
  19:{n:'看台上会掉冰晶',t:8,f:b=>{for(let i=0;i<5;i++){const a=rand(0,6.28),r=i?rand(60,190):0;b.hz.push({k:'storm',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:44,t:-i*.1,land:1.05,dmg:12+DF(b.floor)});}}},
  20:{n:'头顶的矿车会翻下来',t:10,f:b=>{const x0=player.x+rand(-60,60),y0=player.y+rand(-60,60);b.hz.push({k:'wave',x:x0,y:y0,r:0,t:-.7,v:240,R:300,dmg:12+DF(b.floor),col:'#e0b070'});fxSpr('dust',x0,y0,2,18);}},
  21:{n:'光幕会扫过擂台',t:7,f:b=>{const a=rand(0,6.28),d=520,sx=player.x-Math.cos(a)*d,sy=player.y-Math.sin(a)*d;b.lasers.push({x:sx,y:sy,ang:a,t:0,warn:1.2,fire:.35,len:1100,w:34,dmg:16+DF(b.floor),hit:false});}},
  22:{n:'控制台会放电',t:7,f:b=>{for(let i=0;i<4;i++){const a=rand(0,6.28),r=i?rand(70,180):0;b.hz.push({k:'storm',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:46,t:-i*.12,land:1.0,dmg:12+DF(b.floor)});}}},
  23:{n:'笼子会一排排打开',t:11,f:b=>{const a=rand(0,6.28),n=8+Math.floor(DF(b.floor)/2);msg('笼门开了！',1.6);for(let i=0;i<n;i++){const m=spawnEnemy(i%3?'swarm':'shell',player.x+Math.cos(a)*440+rand(-60,60),player.y+Math.sin(a)*440+rand(-60,60));m.sk=i%3?'m_grub':'m_hound';m.tr=i%3?'fast':'charge';m.tT=rand(1,3);}}}};
{const _sb=startBattle;startBattle=function(kind){const r=_sb.apply(this,arguments);const b=battle;if(!b||!A2())return r;
  b.hpS=run.hp;b.hz=b.hz||[];
  if(kind==='battle')b.dur=Math.min(b.dur,58+(DF(b.floor)-10)*2.4);
  if(run.flags.cageWeld&&kind!=='boss'){b.weld=true;run.flags.cageWeld=0;}
  if((run.rank2||0)>=2&&kind!=='boss')healPct(.10);
  const si=sceneIdx(b.floor),hz=HAZ2[si];if(hz&&kind!=='boss'){b.haz=hz;b.hazT=hz.t*.8;setTimeout(()=>{if(battle===b&&!b.won)note('场景机关：'+hz.n,'#ff9a72');},3800);}
  return r;};}
{const _sp=spawnEnemy;spawnEnemy=function(type,x,y){const b=battle,e=_sp(type,x,y);if(b&&b.weld&&x===undefined&&Math.random()<.25&&b.enemies[b.enemies.length-1]===e){b.enemies.pop();e.dead=true;}return e;};}
function upd26(dt){const b=battle;if(!b||b.won||b.paused)return;
  if(b.haz&&b.haz.f){b.hazT-=dt;if(b.hazT<=0){b.hazT=b.haz.t*rand(.85,1.15);b.hz=b.hz||[];b.haz.f(b);}}
  if(b.boss&&b.boss.boss2)upd26Boss(dt);}
{const _u=updateBattle;updateBattle=function(dt){const b=battle,s18=A2()&&b&&sceneIdx(b.floor)===18&&b.kind!=='boss';const k0=S.knock;if(s18)S.knock=k0*2;try{_u(dt);}finally{if(s18)S.knock=k0;}if(A2()&&battle===b)upd26(dt);};}
// 积分：胜利时结算
{const _w=winBattle;winBattle=function(){const b=battle,was=b&&b.won;_w.apply(this,arguments);if(!b||was||!A2()||b.kind==='boss')return;
  let n=b.kind==='elite'?15:8,why=[];if(b.hpS!=null&&run.hp>=b.hpS-S.maxHp*.12){n+=4;why.push('几乎没受伤');}if(b.champ&&b.champ.dead){n+=5;why.push('打死异种');}
  run.score2=(run.score2||0)+n;setTimeout(()=>{if(battle===b)note(`海选积分 +${n}${why.length?'（'+why.join('、')+'）':''}`,'#ffd070');},900);
  if((run.rank2||0)>=2)b.crystals=Math.round(b.crystals*1.2)+6;
  dm(DM2.win,2);};}

// ---------- 第二幕首领：赤鳞族 · 海选冠军 · 戈萨 ----------
const BOSS2_CFG={k:'kobb',n:'赤鳞族 · 海选冠军 · 戈萨',sc:2.5,r:52,spd:70,ab:[],col:'#ff4a2a',sh:26};
EVIS.kobb={w:'kobb_run',h:'kobb_hit',d:'kobb_death',sh:26,col:'#ff4a2a',fly:0};
const BOSS2_PRE=[
  {who:'曜衡（主持）',t:'海选决赛。垫底组升上来的地球，对阵四阶赤鳞族、上一届海选冠军——戈萨。'},
  {who:'赤鳞族冠军 · 戈萨',t:'三阶的杂工，也配站上决赛擂台？'},
  {who:'赤鳞族冠军 · 戈萨',t:'规矩我来定：跪下认输，我让你爬着下台。'},
  {who:'地球代表团长',t:'飞雨，打不过就认输，命比名次要紧！'},
  {who:'历飞雨',t:'团长，你看错了。今天要跪的，不是我。'},
  {sys:true,who:'系 统',t:'目标：戈萨。四阶基因战士，曲速跳跃，恒星能源。宿主胜率 4.7%。'},
  {who:'历飞雨',t:'比上回高。看来系统也学乖了。'}];
const BOSS2_KNEEL=[
  {who:'赤鳞族冠军 · 戈萨',t:'够了。跪下！'},
  {t:'整座擂台的重力翻了十几倍，地板一寸一寸往下陷。看台上有人站了起来，等着看三阶的人跪下去。'},
  {sys:true,who:'系 统',t:'警告：四阶重力场。宿主双腿负重十二倍。目标展开基因铠甲，常规伤害降至 20%。'},
  {who:'历飞雨',t:'……腿是沉了点。手，还没沉。'},
  {sys:true,who:'系 统',t:'检索记忆库……亢龙有悔，力从地起。站稳别动，真气蓄得最快。蓄满一掌，打三掌，把他拍出擂台。'}];
const ARENA_R=400;
function boss2Start(){const b=battle;b.paused=true;b.hz=b.hz||[];run.boss2Seen=(run.boss2Seen||0)+1;
  dialog(BOSS2_PRE,()=>{b.paused=false;player.needRelease=true;const p=spawnPos(380);
    const hp=Math.round(12000*(1+.04*Math.max(0,run.level-30)));
    const e=mkChampLike(BOSS2_CFG,hp,p.x,p.y,{boss2:true,mass:99,r:52,dmg:24,adm:24,xp:0,phase:1,patT:2.2,pat:0,stun:0,kneel:false,palms:0,charge:0,name:BOSS2_CFG.n});
    b.enemies.push(e);b.boss=e;msg('首领：'+BOSS2_CFG.n,3);shake(16);fxSpr('ring',e.x,e.y,4,14);puff(e.x,e.y,40,'#ff6a3a',300,5,.7);});}
{const _ca=champAI;champAI=function(e,dt,d,ux,uy){if(e.boss2)return boss2AI(e,dt,d,ux,uy);return _ca(e,dt,d,ux,uy);};}
function boss2AI(e,dt,d,ux,uy){const b=battle,p=player;
  if(e.stun>0){e.stun-=dt;e.vx*=.9;e.vy*=.9;e.act='walk';e.dmg=0;return;}e.dmg=24;
  if(e.claw)return;
  if(e.warp){const w=e.warp;w.t+=dt;if(w.t<w.wind){e.vx*=.8;e.vy*=.8;e.act='wind';return;}
    const k=Math.min(1,(w.t-w.wind)/.18),nx=lerp(w.x0,w.x1,k),ny=lerp(w.y0,w.y1,k);
    if((w.tr=(w.tr||0)-dt)<=0){w.tr=.03;b.ghosts.push({x:e.x,y:e.y,fx:e.face||1,life:.3,boss2:true});b.hz.push({k:'pool',x:e.x,y:e.y+8,r:30,t:0,grow:.35,life:1.6,dmg:e.adm*.5,col:'#ff5a2a'});}
    e.x=nx;e.y=ny;e.vx=e.vy=0;e.act='exec';
    if(Math.hypot(p.x-e.x,p.y-e.y)<e.r+16&&!w.hit){w.hit=true;hurt(e.adm*1.2);}
    if(k>=1){if(--w.n>0){const a=Math.atan2(p.y-e.y,p.x-e.x),L0=Math.hypot(p.x-e.x,p.y-e.y)+160;e.warp={t:0,wind:e.p3?.38:.5,n:w.n,x0:e.x,y0:e.y,x1:e.x+Math.cos(a)*L0,y1:e.y+Math.sin(a)*L0};sfx('dash');}
      else{e.warp=null;e.act='walk';}}
    return;}
  const sp=(e.p3?1.35:1)*(e.kneel?.55:1)*e.spd;e.act='walk';
  e.vx+=((d>200?ux:-ux*.3)*sp-e.vx)*Math.min(1,dt*3);e.vy+=((d>200?uy:-uy*.3)*sp-e.vy)*Math.min(1,dt*3);
  if(e.phase===1&&e.hp<e.maxHp*.55&&!e.kneel&&!e.out){startKneel(e);return;}
  e.patT-=dt;if(e.patT>0)return;
  const moves=e.kneel?['sun','claw','sun','summon']:e.p3?['warp','sun','warp','summon','claw']:['warp','sun','claw','summon'];
  const m=moves[e.pat++%moves.length];e.patT=(e.p3?1.6:e.kneel?2.8:2.3);
  if(m==='warp'){const a=Math.atan2(p.y-e.y,p.x-e.x),L0=Math.hypot(p.x-e.x,p.y-e.y)+160;e.ab='charge';e.warp={t:0,wind:.6,n:e.p3?3:2,x0:e.x,y0:e.y,x1:e.x+Math.cos(a)*L0,y1:e.y+Math.sin(a)*L0};sfx('dash');note('曲速突进！','#ff8a6a');}
  else if(m==='sun'){const n=e.p3?5:3,a0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.42;b.ebul.push({x:e.x,y:e.y-30,vx:Math.cos(a)*125,vy:Math.sin(a)*125,r:15,dmg:e.adm,life:1.7,sun:true,cb:'#ffb040'});}sfx('boom');}
  else if(m==='claw'){e.ab='triple';e.act='wind';e.actT=.45;e.ax=ux;e.ay=uy;e.cnt=3;e.claw=true;}
  else if(m==='summon'){const n=e.p3?8:6;for(let i=0;i<n;i++){const a=i/n*6.28,mm=spawnEnemy(i%2?'spitter':'shell',e.x+Math.cos(a)*90,e.y+Math.sin(a)*90);mm.sk=i%2?'m_rlz':'m_rrep';mm.tr=i%2?'volley':'armor';if(mm.tr==='armor')mm.armor=3;mm.born=b.time;}
    puff(e.x,e.y,24,'#ff6a3a',220,4,.5);note('冠军亲卫上台了','#ff8a6a');}}
function startKneel(e){const b=battle;e.kneel=true;e.armor=.2;e.charge=0;b.paused=true;for(const bl of b.ebul)bl.life=0;b.hz=[];
  stampFx('跪 下');shake(24);sfx('boom');
  dialog(BOSS2_KNEEL,()=>{b.paused=false;player.needRelease=true;b.kneelT=0;msg('站稳别动，蓄满真气 → 亢龙有悔！（还差 3 掌）',6,true);});}
function upd26Boss(dt){const b=battle,e=b.boss,p=player;if(!e||e.dead)return;
  // 曲速/三连斩的爪击判定（复用异种的 triple 执行逻辑）
  if(e.claw&&e.act!=='wind'&&e.act!=='exec')e.claw=false;
  if(e.claw){e.actT-=dt;if(e.act==='wind'){e.vx*=.85;e.vy*=.85;if(e.actT<=0){e.act='exec';e.actT=.26;sfx('dash');}}
    else if(e.act==='exec'){const l=Math.hypot(e.ax,e.ay)||1;e.vx=e.ax/l*780;e.vy=e.ay/l*780;puff(e.x,e.y,2,'#ff4a2a',60,3,.3);
      if(e.actT<=0){if(--e.cnt>0){const dx=p.x-e.x,dy=p.y-e.y,dd=Math.hypot(dx,dy)||1;e.act='wind';e.actT=.3;e.ax=dx/dd;e.ay=dy/dd;}else{e.claw=false;e.act='walk';}}}}
  // 恒星炮：飞完炸成一圈
  for(const bl of b.ebul)if(bl.sun&&bl.life<=dt*1.5&&!bl.popped){bl.popped=true;const n=e.p3?12:9;for(let i=0;i<n;i++){const a=i/n*6.28;b.ebul.push({x:bl.x,y:bl.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:6,dmg:e.adm*.6,life:2.6,boss:true});}fxSpr('boom',bl.x,bl.y,1.6,22);}
  // 跪下：重力场
  if(e.kneel){b.kneelT=(b.kneelT||0)+dt;const R0=340,dd=Math.hypot(p.x-e.x,p.y-e.y),inF=dd<R0;
    if(inF&&p.dashT<=0){p.x-=p.vx*dt*.55;p.y-=p.vy*dt*.55;}
    const moving=keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight;
    e.charge=Math.min(1,e.charge+dt*(moving?.11:.9));
    if(e.charge>=1&&dd<720)kneelPalm(e);}}
function kneelPalm(e){const b=battle,p=player;e.charge=0;b.msgs=[];e.palms++;const a=Math.atan2(e.y-p.y,e.x-p.x);setPose('palm',a,.5);
  stampFx(e.palms>=3?'亢龙有悔 · 出界':'亢龙有悔');shake(e.palms>=3?30:18);b.hitstop=e.palms>=3?.32:.16;sfx('boom');sfx('palm');
  b.atks.push(A_palm({x:p.x,y:p.y-8,vx:Math.cos(a)*420,vy:Math.sin(a)*420,r:90,dmg:0,knock:0,life:.7}));
  const dmg=Math.round(e.maxHp*(e.palms>=3?.12:.06));e.hp-=dmg;e.flash=.3;addNum(e.x,e.y-e.r-10,dmg,true);e.stun=e.palms>=3?3.2:.9;
  puff(e.x,e.y,60,'#ffd070',380,5,.8);puff(e.x,e.y,30,'#ff6a3a',300,3,.6);
  for(const o of b.enemies)if(!o.big&&!o.dead)dmgEnemy(o,80,o.x-p.x,o.y-p.y,600);for(const bl of b.ebul)bl.life=0;
  if(e.palms<3){const kb=260;e.x+=Math.cos(a)*kb;e.y+=Math.sin(a)*kb;msg(`还差 ${3-e.palms} 掌！`,2.5,true);dm(['【赤鳞】冠军被推开了？？','【岩甲】一掌！','【赌坊】冠军赔率在动','【光翼】重力场里还能出掌？'],2);}
  else{e.kneel=false;e.armor=null;e.out=true;e.phase=2;e.p3=true;const kb=ARENA_R+260;e.ox=e.x;e.oy=e.y;e.x=Math.cos(a)*(ARENA_R+70);e.y=Math.sin(a)*(ARENA_R+70)*.55;
    b.ringOut={t:0,x0:e.ox,y0:e.oy,x1:e.x,y1:e.y};
    dm(['【全场】出界！！！','【赤鳞】冠军……被拍出擂台了','【赌坊】庄家破产','【岩甲】恩人！！！','【光翼】把录像给我，现在','【禾星】跪下的是谁啊？？'],6);
    setTimeout(()=>{if(battle===b&&!e.dead){council('曜衡（主持）','……戈萨，出界。按规矩，比赛继续。');note('戈萨爬回擂台，发狂了！','#ff5a5a');}},1600);}
  if(e.hp<=0)killEnemy(e);}
{const _dk=drawChampFx;drawChampFx=function(){_dk.apply(this,arguments);const b=battle;if(!b)return;const t=b.time;
  for(const e of [b.elite,b.boss]){if(!e||e.dead||!e.champ||e===b.champ)continue;
    if(e.act==='wind'&&(e.ab==='charge'||e.ab==='triple'||e.claw)){const a=Math.atan2(e.ay,e.ax);ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);ctx.fillStyle=`rgba(255,60,60,${.12+Math.sin(t*30)*.05})`;ctx.fillRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.strokeStyle='rgba(255,90,70,.7)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,e.ab==='charge'?330:220,e.r*2);ctx.restore();}
    if(e.act==='wind'&&e.ab==='slam'&&!e.boss2){const k=1-e.actT/CH_WIND.slam;ctx.strokeStyle=`rgba(255,80,80,${.3+k*.5})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y+10,60+k*40,(60+k*40)*.55,0,0,7);ctx.stroke();}
    if(e.boss2&&e.warp&&e.warp.t<e.warp.wind){const w=e.warp,a=Math.atan2(w.y1-w.y0,w.x1-w.x0),L0=Math.hypot(w.x1-w.x0,w.y1-w.y0);ctx.save();ctx.translate(w.x0,w.y0);ctx.rotate(a);ctx.fillStyle=`rgba(255,80,40,${.15+Math.sin(t*34)*.06})`;ctx.fillRect(0,-e.r*.8,L0,e.r*1.6);ctx.strokeStyle='rgba(255,150,80,.85)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r*.8,L0,e.r*1.6);ctx.restore();}
    if(e.boss2&&e.kneel){const R0=340;ctx.save();ctx.globalAlpha=.16+Math.sin(t*3)*.04;ctx.fillStyle='#6a1a8a';ctx.beginPath();ctx.ellipse(e.x,e.y,R0,R0*.55,0,0,7);ctx.fill();ctx.globalAlpha=.7;ctx.strokeStyle='#c060ff';ctx.lineWidth=3;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t*40;ctx.stroke();ctx.setLineDash([]);
      for(let i=0;i<10;i++){const a=i/10*6.28+t*.4,rr=R0*(1-((t*.5+i*.1)%1));ctx.globalAlpha=.5;ctx.fillStyle='#e0a0ff';ctx.fillRect(e.x+Math.cos(a)*rr-2,e.y+Math.sin(a)*rr*.55-2,4,4);}ctx.restore();}}
  for(const bl of b.ebul)if(bl.sun){ctx.save();ctx.globalAlpha=.3;ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r*2.2,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#ffe070';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(bl.x,bl.y,bl.r*.45,0,7);ctx.fill();ctx.restore();}
  // 蓄力圈
  const e=b.boss;if(e&&e.boss2&&e.kneel&&!e.dead){const p=player,k=e.charge;ctx.save();ctx.lineWidth=6;ctx.strokeStyle='rgba(20,10,30,.7)';ctx.beginPath();ctx.arc(p.x,p.y-30,46,0,7);ctx.stroke();
    ctx.strokeStyle=k>=.98?'#ffffff':'#ffd070';ctx.beginPath();ctx.arc(p.x,p.y-30,46,-Math.PI/2,-Math.PI/2+k*Math.PI*2);ctx.stroke();ctx.restore();}};}
function drawArena26(b){const q=w2l(0,0),t=b.time,R=ARENA_R/WU;LC.save();LC.translate(q.x,q.y);LC.scale(1,.55);
  LC.strokeStyle='rgba(255,120,60,.55)';LC.lineWidth=2;LC.beginPath();LC.arc(0,0,R,0,7);LC.stroke();
  LC.strokeStyle='rgba(255,200,120,.25)';LC.lineWidth=1;LC.beginPath();LC.arc(0,0,R-6,0,7);LC.stroke();LC.beginPath();LC.arc(0,0,R*.35,0,7);LC.stroke();
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2+t*.03;LC.fillStyle=i%2?'rgba(255,90,40,.7)':'rgba(255,210,120,.7)';LC.fillRect(Math.round(Math.cos(a)*R)-1,Math.round(Math.sin(a)*R)-1,3,3);}
  LC.restore();}
// 出界动画：首领沿弧线飞出去，落地再爬回来
{const _de=drawEnemyLo;drawEnemyLo=function(e){const b=battle;if(e&&e.boss2&&b.ringOut&&b.ringOut.t<1.4){const r=b.ringOut;r.t+=1/60;const k=Math.min(1,r.t/.9);
    const x=lerp(r.x0,r.x1,k),y=lerp(r.y0,r.y1,k)-Math.sin(k*Math.PI)*260;const sx=e.x,sy=e.y;e.x=x;e.y=y;_de(e);e.x=sx;e.y=sy;
    if(k>=1&&!r.land){r.land=true;shake(22);fxSpr('dust',e.x,e.y+20,3,16);puff(e.x,e.y,40,'#8a7a5a',300,5,.6);sfx('boom');}return;}
  return _de.apply(this,arguments);};}
function boss2Win(){const b=battle;state='story';b.paused=true;run.floorsDone=25;run.rank2=3;
  const bs=bestGet();bs.act2=(bs.act2||0)+1;bs.floor=Math.max(bs.floor||0,25);bestSet(bs);
  const M=MEMS.find(m=>m.id==='hy');const newMem=memAdd('hy');
  const lines=[
    {t:'戈萨在擂台外面躺了很久，一直没爬起来。'},
    {who:'曜衡（主持）',t:'……海选冠军：三阶，地球。'},
    {t:'看台最底层，一阶岩甲族先站了起来。然后是二阶菌语族，然后是禾星人。最后，四阶看台上也有人站了起来。'},
    {who:'赤鳞族冠军 · 戈萨',t:'你那一掌……不是能量。我的扫描什么都读不出来。那到底是什么？'},
    {who:'历飞雨',t:'降龙十八掌。回去告诉你们族里的人：三阶的地球，惹不起。'},
    {sys:true,who:'系 统',t:'记忆碎片解封：南宋 · 华山之巅。'},
    ...(M?M.L.map(t=>({mem:true,who:'黄药师（回忆）',t})):[]),
    {who:'历飞雨',t:'东邪西毒两个打一个，那会儿我都没跪。今天，更不会。'},
    {who:'地球代表团长',t:'飞雨……后台那批笼子，我让人查到底了。封印上是光的印记，和护航舰黑匣子里的那个，一模一样。'},
    {who:'地球代表团长',t:'噬星族不是闯进会场的。是有人，故意放进来的。'},
    {who:'历飞雨',t:'光。……第三次了。不管你躲在哪片光后面，我都会把你揪出来。'},
    {sys:true,who:'系 统',t:'地位提升：地球 · 垫底组 → 正赛席位。禾星商队获准进入四阶货区。'},
    {t:'会场最高处，五道光幕里，有一道比别的都亮，亮了很久。'}];
  dialog(lines,()=>{state='over';
    const el=setUI(`<div class="panel" style="max-width:720px"><div class="sub" style="letter-spacing:.3em">第 二 幕 · 海 选 · 完</div><h2>三阶地球，海选冠军</h2>
      <p>垫底组出发，一路打穿十层擂台。四阶冠军让他跪下，他用一记亢龙有悔把冠军拍出了擂台。这一次想起来的，是华山之巅。</p>
      <p class="sub">下一幕：正赛。五阶机械族的天才蓝金，已经在擂台对面等着了。（第三幕还没做，这一版到此为止）</p>
      ${runStats()}<div class="row" style="margin-top:18px"><button class="btn" id="again">再来一局</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
    el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);});}
{const _v=victory;victory=function(){if(A2())return boss2Win();return _v.apply(this,arguments);};}

// ---------- 进入第二幕 / 春秋蝉回到第二幕开头 ----------
function startAct2(){if(!run)return;
  run.act=2;run.base=15;NF=10;run.pos=null;run.map=genMap();run.scenes=run.scenes.slice(0,15).concat([15,...shuffle([16,17,18,19,20,21,22,23]),24]);
  run.score2=0;run.rank2=0;run.evs=run.evs||[];run.metaGot=null;run.caravanLock=0;computeStats();run.hp=S.maxHp;battle=null;
  saveAct2();state='story';clearUI();dialog(ACT2_PRO,()=>{state='map';showMap();});}
function saveAct2(){try{localStorage.setItem('wlxcz_act2',JSON.stringify(run));}catch(e){}}
function loadAct2(){try{const s=localStorage.getItem('wlxcz_act2');return s?JSON.parse(s):null;}catch(e){return null;}}
function resumeAct2(){const r=loadAct2();if(!r)return startRun();run=r;NF=10;battle=null;computeStats();run.hp=S.maxHp;run.start=Date.now();run.metaGot=null;
  clearUI();state='story';dialog(ACT2_RE,()=>{state='map';showMap();});}
{const _go=gameOver;gameOver=function(){const a2=A2();const r=_go.apply(this,arguments);if(a2&&loadAct2()){const b=battle;setTimeout(()=>{if(battle!==b)return;const row=document.querySelector('#ui .panel .row');if(!row||row.querySelector('#re2'))return;
    const bt=document.createElement('button');bt.className='btn';bt.id='re2';bt.textContent='春秋蝉 · 回到第二幕开头';row.prepend(bt);bt.addEventListener('click',resumeAct2);
    const ag=row.querySelector('#again');if(ag){ag.classList.add('ghost');ag.textContent='从第一层重来';}uiKey=e=>{if(e.code==='Enter')resumeAct2();};setTimeout(()=>bt.focus(),30);},2350);}return r;};}
{const _ti=showTitle;showTitle=function(){const r=_ti.apply(this,arguments);try{if(loadAct2()){const row=document.querySelector('#ui .title .row');if(row&&!row.querySelector('#re2')){const bt=document.createElement('button');bt.className='btn ghost';bt.id='re2';bt.textContent='春秋蝉 · 从第二幕再来';row.appendChild(bt);bt.addEventListener('click',resumeAct2);}}
  const a=document.querySelector('#ui .title .act');const bs=bestGet();if(a&&bs.wins)a.textContent=bs.act2?'第 二 幕 · 海 选 · 已通关':'第 二 幕 · 海 选';}catch(e){}return r;};}
