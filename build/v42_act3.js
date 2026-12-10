
// ================= v42：第三幕 · 天穹正赛（第 26–35 层）=================
// 第三幕沿用第二幕的大部分系统（A2() 在第三幕也为真），用 A3() 区分第三幕自己的东西。
function A3(){return !!(run&&run.act===3);}
A2=function(){return !!(run&&run.act>=2);};
actN=function(){return (run&&run.act)||1;};
ACTS[3]={n:'第三幕 · 天穹正赛',start:'天穹环码头'};

// ---------- 素材：用现有素材调色，做出六阶文明的新面孔 ----------
const RC3=[];function rc3(nk,bk,flt){RC3.push([nk,bk,flt]);}
function v3Recolor(){for(const [nk,bk,flt] of RC3)for(const suf of ['_run','_hit','_death','_atk']){const s=SPR[bk+suf];if(!s||SPR[nk+suf])continue;
    const fr=s.fr.map(c=>{const o=mk(c.width,c.height),g=o.getContext('2d');g.filter=flt;g.drawImage(c,0,0);return o;});
    SPR[nk+suf]={...s,fr,_w:null,_g:null};
    if(suf==='_run'&&SPRITE_DATA[bk+suf]){try{const st=mk(s.fw*s.n,s.fh),g=st.getContext('2d');fr.forEach((c,i)=>g.drawImage(c,i*s.fw,0));SPRITE_DATA[nk+suf]={...SPRITE_DATA[bk+suf],src:st.toDataURL()};}catch(_){}}}}
{const _ls=loadSprites;loadSprites=function(){return _ls.apply(this,arguments).then(r=>{try{v3Recolor();}catch(e){console.error(e);}return r;});};}
function rk3(k,base,flt,sh,col,fly){rc3(k,base,flt);regV(k,sh,col,fly);}

// ---------- 地面：三种新地砖 ----------
Object.assign(T26,{
  voidg(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#0e0a1c';g.fillRect(0,0,S,S);
    for(let y=0;y<S;y+=32)for(let x=0;x<S;x+=32){const h=hash(x,y);g.fillStyle=h<.4?'#130e26':h<.8?'#110c22':'#18122e';g.fillRect(x+1,y+1,30,30);g.fillStyle='#2a2050';g.fillRect(x,y,32,1);g.fillRect(x,y,1,32);}
    g.fillStyle='#8a70ff';for(let i=0;i<14;i++){const x=ri(0,S-1),y=ri(0,S-1);g.globalAlpha=.5;g.fillRect(x,y,ri(4,18),1);}g.globalAlpha=1;
    for(let k=0;k<180;k++){g.fillStyle=pick(['#1c1638','#07050f','#3a2a70']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}return c;},
  obsid(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#0b0b10';g.fillRect(0,0,S,S);
    for(let y=0;y<S;y+=64)for(let x=0;x<S;x+=64){g.fillStyle=hash(x,y)<.5?'#101018':'#0d0d14';g.fillRect(x+1,y+1,62,62);g.fillStyle='#1c1c28';g.fillRect(x+1,y+1,62,1);}
    for(let k=0;k<6;k++){let x=ri(0,S),y=ri(0,S),a=rand(0,6.28);for(let j=0;j<ri(20,50);j++){const X=((Math.round(x)%S)+S)%S,Y=((Math.round(y)%S)+S)%S;g.fillStyle=j%6?'#6a5020':'#d0a040';g.fillRect(X,Y,1,1);a+=rand(-.4,.4);x+=Math.cos(a);y+=Math.sin(a);}}
    for(let k=0;k<200;k++){g.fillStyle=pick(['#15151e','#050508']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}return c;},
  labf(){const S=192,c=mk(S,S),g=c.getContext('2d');g.fillStyle='#1c1418';g.fillRect(0,0,S,S);
    for(let y=0;y<S;y+=48)for(let x=0;x<S;x+=48){g.fillStyle=hash(x,y)<.5?'#22181e':'#1e161a';g.fillRect(x+2,y+2,44,44);g.fillStyle='#3a2830';g.fillRect(x+2,y+2,44,1);}
    for(let k=0;k<10;k++){g.fillStyle=pick(['rgba(200,60,90,.22)','rgba(140,200,120,.14)']);g.beginPath();g.ellipse(ri(0,S),ri(0,S),rand(6,18),rand(4,10),0,0,7);g.fill();}
    for(let k=0;k<160;k++){g.fillStyle=pick(['#2a1c22','#0e080a','#5a2a3a']);g.fillRect(ri(0,S-1),ri(0,S-1),1,1);}return c;}});

// ---------- 第三幕十个场景（下标 25–34）----------
SCENES.push(
 {n:'天穹环码头',d:'挂在星球上空的环形码头，气闸每隔一阵就要放一次气',tile:'pad',amb:'#9aa0c8',tint:'rgba(40,40,110,.10)',ember:'#c0d0ff',wx:'motes',blot:['rgba(0,0,0,.18)','rgba(60,60,140,.08)'],
  lm:[['cont',-110,-50],['pylon',110,-40],['pylon',160,-40],['holo',130,60,1.2],['crate2',-40,-20],['lamp',-70,40],['console2',60,-80]],
  small:[['crate2',3],['lamp',2],['pylon',2]],big:[['cont',2],['holo',1]],
  m:['天穹正赛第一场。末席，也是正赛','气闸要放气了，别站在风口','六阶看台在头顶，让他们低头看']},
 {n:'折叠回廊',d:'虚灵族折出来的走廊，地板每隔一阵就对折一次',tile:'voidg',amb:'#a090d8',tint:'rgba(60,30,140,.12)',ember:'#c8b0ff',wx:'rise',blot:['rgba(0,0,0,.22)','rgba(90,60,200,.10)'],
  lm:[['crystal',-120,-30,1.6],['crystal',130,40,1.4],['holo',0,-110,1.3],['pylon',-150,60],['pylon',150,-60]],
  small:[['crystal',3],['pylon',1]],big:[['holo',1],['crystal',2]],
  m:['回廊要对折了，看清那条线','左边和右边，下一秒可能就换了','虚灵族的地盘：路是活的']},
 {n:'黑洞观测台',d:'渊衡族的观测台，正中央吊着一颗驯服的黑洞',tile:'obsid',amb:'#b0a088',tint:'rgba(30,20,10,.14)',ember:'#ffd080',wx:'motes',blot:['rgba(0,0,0,.25)','rgba(120,90,30,.08)'],
  lm:[['pylon',-130,-40],['pylon',130,-40],['console2',-60,60],['console2',70,60],['holo',0,-120,1.2]],
  small:[['pebbles',3],['console2',1]],big:[['pylon',2],['holo',1]],
  m:['黑洞在中间，弹丸会往那边拐','别离黑洞太近','渊衡族说，这里的引力是他们的规矩']},
 {n:'育形温床',d:'育形族的培养间，一排排培养槽里泡着还没长好的东西',tile:'labf',amb:'#c09aa8',tint:'rgba(120,30,60,.10)',ember:'#ffa0c0',wx:'spore',blot:['rgba(0,0,0,.2)','rgba(160,40,80,.10)'],
  lm:[['pod',-120,-30,1.4],['pod',-70,-50,1.2],['pod',110,50,1.4],['goo',-60,60,1.6],['tendril',140,-40,1.3],['console2',0,-110]],
  small:[['goo',3],['pod',2],['tendril',2]],big:[['pod',2]],
  m:['培养槽在晃，里面的东西要出来了','这里的东西，都是被“做”出来的','温床里的幼体，越打越多']},
 {n:'星环外缘',d:'天穹环的最外圈，人造重力只剩两成，边缘是能量护栏',tile:'core',amb:'#a0a8d8',tint:'rgba(50,40,140,.10)',ember:'#d0c0ff',wx:'rise',blot:['rgba(0,0,0,.2)','rgba(80,60,180,.10)'],
  lm:[['pylon',-130,-40],['pylon',130,-40],['pylon',-130,60],['pylon',130,60],['crystal',-60,10,1.4]],
  small:[['crystal',2],['pylon',2]],big:[['pylon',2]],
  m:['外缘低重力：击退更远','碰到护栏会被弹回来，还会掉血','把他们拍到护栏上']},
 {n:'执法庭外廊',d:'渊衡族执法庭的外廊，地面是一格一格的判决砖',tile:'obsid',amb:'#a8a0a0',tint:'rgba(40,30,30,.14)',ember:'#ffe0a0',wx:'dust',blot:['rgba(0,0,0,.22)','rgba(90,70,30,.08)'],
  lm:[['flagR',-120,-50],['flagR',120,-50],['stand',0,-120],['console2',-60,40]],
  small:[['pebbles',2],['console2',1]],big:[['stand',1],['flagR',2]],
  m:['判决砖亮了就要砸下来','执法庭门口，规矩比人大','一排一排地砸，看准空隙']},
 {n:'六阶贵宾席',d:'六阶贵宾坐的包厢，他们往下扔东西，有时是晶石，有时是炸弹',tile:'plaza',amb:'#b8a8d0',tint:'rgba(80,40,120,.10)',ember:'#ffe0ff',wx:'motes',blot:['rgba(0,0,0,.18)','rgba(140,90,200,.08)'],
  lm:[['stand',-100,-100],['stand',100,-100],['holo',0,-60],['lamp',-150,30],['lamp',150,30]],
  small:[['lamp',2],['crate2',2]],big:[['stand',2],['holo',1]],
  m:['贵宾在往下扔东西：亮的是晶石，红的是炸弹','六阶的贵宾在下注','给包厢里的人表演点好的']},
 {n:'虫卵检疫区',d:'大会的检疫区，扫描光门扫到哪，哪里的虫卵就孵化',tile:'grate',amb:'#a8c090',tint:'rgba(40,90,30,.10)',ember:'#d0ff80',wx:'spore',blot:['rgba(0,0,0,.2)','rgba(60,120,30,.10)'],
  lm:[['cage',-120,-40],['cage',120,-40],['console2',0,-110],['goo',-60,60,1.4],['pod',90,60]],
  small:[['goo',2],['cage',1],['pod',1]],big:[['cage',2]],
  m:['光门扫过去，虫卵就会孵化','检疫区：先打蛋，别等它孵','这些虫卵，是谁运进来的？']},
 {n:'光幕基座',d:'五道光幕的底座，五根光柱在擂台上来回扫',tile:'plaza',amb:'#d0c8a8',tint:'rgba(120,100,30,.10)',ember:'#fff0b0',wx:'motes',blot:['rgba(0,0,0,.18)','rgba(200,170,60,.08)'],
  lm:[['holo',-120,-60,1.2],['holo',120,-60,1.2],['pylon',-160,40],['pylon',160,40],['stand',0,-120]],
  small:[['pylon',2],['lamp',1]],big:[['holo',2]],
  m:['五根光柱在扫，其中一根更亮','站在光幕底下，抬头就是议会','光柱扫过来了，找缝']},
 {n:'正赛主擂台',d:'天穹环正中的主擂台，全场的光幕都对准这里',tile:'obsid',amb:'#c0b0d0',tint:'rgba(70,40,120,.14)',ember:'#ffd8a0',wx:'motes',blot:['rgba(0,0,0,.22)','rgba(120,80,200,.10)'],
  lm:[['stand',-120,-110],['stand',120,-110],['holo',0,-140,1.4],['pylon',-170,0],['pylon',170,0]],
  small:[['pylon',2]],big:[['stand',2]],
  m:['正赛主擂台','全场都在看','打完这一场，地球就在前排了']});
const SC3=[25,26,27,28,29,30,31,32,33,34];

// ---------- 第三幕小怪：每条线 4 种 ----------
const MONS3=[
  {k:'m3_die',n:'叠影虫',base:'swarm',from:'m_spider',flt:'hue-rotate(200deg) saturate(1.4)',tr:'dsplit',d:'挨一下就叠出两只半血的影子',col:'#a080ff'},
  {k:'m3_jelly',n:'维度水母',base:'spitter',from:'m_octo',flt:'hue-rotate(230deg) brightness(1.2)',tr:'blink',d:'在维度里一闪，就到了你身边',col:'#c0a0ff',fly:6},
  {k:'m3_shi',n:'虚灵侍从',base:'shell',from:'m_wisp',flt:'hue-rotate(160deg) saturate(1.6)',tr:'phase',d:'只有身体凝实的时候才打得到',col:'#e0d0ff',fly:4},
  {k:'m3_zhi',n:'折纸兵',base:'swarm',from:'m_moth',flt:'grayscale(1) brightness(1.6)',tr:'paper',d:'站着不动的时候几乎看不见',col:'#f0f0ff',fly:6},
  {k:'m3_pei',n:'培养皿幼体',base:'swarm',from:'m_larva',flt:'hue-rotate(260deg) saturate(1.3)',tr:'acid',d:'死后留下一摊酸液',col:'#ff80b0'},
  {k:'m3_feng',n:'缝合兽',base:'shell',from:'m_ram',flt:'hue-rotate(300deg) saturate(1.2)',tr:'graft',d:'掉一半血以后，会再缝上一条胳膊',col:'#ff7090'},
  {k:'m3_bao',n:'孢翼蝇',base:'spitter',from:'m_eye',flt:'hue-rotate(80deg) saturate(1.5)',tr:'haste',d:'翅膀扇出的孢子会让身边的怪变快',col:'#c0ff80',fly:5},
  {k:'m3_kang',n:'抗体白球',base:'burster',from:'m_slime',flt:'grayscale(.8) brightness(1.5)',tr:'healer',d:'会给身边的怪回血，先打它',col:'#f0f0f0'},
  {k:'m3_jing',n:'渊衡法警',base:'shell',from:'m_rrep',flt:'grayscale(.7) brightness(.7) sepia(.6)',tr:'armor',d:'背着重力盾，每次少受 3 点伤害',col:'#c0a060'},
  {k:'m3_xiang',n:'陪审石像',base:'shell',from:'m_shellw',flt:'grayscale(1) brightness(.9)',tr:'juror',d:'站着不动，给身边的怪加护甲',col:'#b0b0b8'},
  {k:'m3_hole',n:'黑洞球',base:'burster',from:'m_ember',flt:'hue-rotate(230deg) brightness(.6) saturate(2)',tr:'bhole',d:'滚过来，炸开时把周围往中心吸',col:'#8060ff'},
  {k:'m3_egg',n:'噬星虫卵',base:'swarm',from:'m_grub',flt:'hue-rotate(40deg) brightness(.9)',tr:'egg',d:'放着不管，会越下越多',col:'#e0d060'}];
for(const m of MONS3){m.sc=[];rk3(m.k,m.from,m.flt,9,m.col,m.fly||0);MONS.push(m);MONK[m.k]=m;}

// ---------- 场景异种（CHAMPS[27..34]，对应场景 26–33）----------
const CH3={
 27:{k:'c3_gate',from:'e_shade',flt:'hue-rotate(220deg) saturate(1.3)',n:'回廊守门人',d:'闪到你身后连刺三下，留下的残影会炸',sc:1.8,r:30,spd:96,ab:['blink','triple','blink','spears'],col:'#b090ff',sh:13,c3:'gate'},
 28:{k:'c3_core',from:'ch12',flt:'hue-rotate(240deg) brightness(.7) saturate(2)',n:'失控核心',d:'会走路的小黑洞，吃掉小怪就会变大',sc:1.9,r:32,spd:60,ab:['orbs','ring','orbs'],col:'#7050ff',sh:14,c3:'core'},
 29:{k:'c3_womb',from:'e_brood',flt:'hue-rotate(290deg) saturate(1.3)',n:'温床母体',d:'站着不动，身上长出的触手要先砍掉',sc:2.2,r:36,spd:0,ab:['pools','ring','orbs'],col:'#ff70a0',pool:'acid',sh:18,c3:'womb'},
 30:{k:'c3_hook',from:'ch19',flt:'hue-rotate(180deg) saturate(1.2)',n:'清道夫',d:'甩出钩子，把你往它身边拖',sc:1.8,r:30,spd:84,ab:['spears','charge','spears'],col:'#80d0ff',sh:14,c3:'hook'},
 31:{k:'c3_exec',from:'e_siege',flt:'grayscale(.6) brightness(.8) sepia(.5)',n:'执行官',d:'锁链拴住你，离它超过六米就会被拽回来',sc:2.1,r:34,spd:76,ab:['slam','charge','slam'],col:'#d0b070',armor:.8,sh:17,c3:'exec'},
 32:{k:'c3_guard',from:'e_shield',flt:'hue-rotate(250deg) brightness(1.1)',n:'贵宾保镖',d:'护盾在时对一切异常免疫，先把盾打掉',sc:1.9,r:34,spd:70,ab:['slam','spears','charge'],col:'#c0b0ff',sh:16,c3:'guard'},
 33:{k:'c3_quar',from:'e_spore',flt:'hue-rotate(60deg) saturate(1.4)',n:'检疫官',d:'喷出的毒雾一堵一堵，把路封死',sc:2.0,r:30,spd:70,ab:['pools','orbs','pools'],col:'#c0ff60',pool:'spore',sh:13,c3:'quar'},
 34:{k:'c3_beam',from:'ch21',flt:'hue-rotate(30deg) brightness(1.3)',n:'光幕守卫',d:'光束连招，被打中后会隐身一小会儿',sc:2.0,r:30,spd:96,ab:['triple','blink','triple'],col:'#fff0a0',sh:14,c3:'beam'}};
for(const f in CH3){const c=CH3[f];rc3(c.k,c.from,c.flt);regV(c.k,c.sh,c.col);CHAMPS[f]=c;}
{const _sc=spawnChamp;spawnChamp=function(){_sc.apply(this,arguments);const e=battle&&battle.champ;if(A3()&&e&&!e._a3){e._a3=1;e.hp*=1.15;e.maxHp*=1.15;e.adm*=1.1;e.c3=e.cfg.c3;
  if(e.c3==='womb')c3Tent(e,4);if(e.c3==='guard'){e.sh3=e.maxHp*.3;e.sh3M=e.sh3;}}};}

// ---------- 第三幕精英：每条线 3 种 ----------
const EL3=[
  {id:'fold',k:'e3_fold',from:'e_shade',flt:'hue-rotate(250deg) saturate(1.4) brightness(1.1)',n:'虚灵族 · 折叠师',d:'把自己和你的位置对折互换，先手出招；折完 3 秒内刀枪不入',sc:1.8,r:28,spd:96,ab:['blink','triple','ring','triple'],col:'#b090ff',bc:'#e0d0ff',sh:13,m3:'fold'},
  {id:'mirr',k:'e3_mirr',from:'e_mirror',flt:'grayscale(.8) brightness(1.3) hue-rotate(200deg)',n:'虚灵族 · 镜卫',d:'照着你用得最多的武功打回来；同一路打法打它，它会越来越硬',sc:1.8,r:28,spd:88,ab:['orbs','ring','blink','orbs'],col:'#e0e8ff',sh:13,m3:'mirr'},
  {id:'rift',k:'e3_rift',from:'same',flt:'hue-rotate(250deg) brightness(.8) saturate(1.6)',n:'虚灵族 · 裂隙猎手',d:'开三道裂隙，从其中一道扑出来；扑出来的第一下必定暴击',sc:2.5,r:28,spd:110,ab:['charge','spears','charge','blink'],col:'#9060ff',sh:12,m3:'rift'},
  {id:'adapt',k:'e3_adapt',from:'e_hunter',flt:'hue-rotate(300deg) saturate(1.3)',n:'育形族 · 适应猎犬王',d:'对你用得最多的异常免疫，每免疫一种，攻击 +10%',sc:2.2,r:28,spd:100,ab:['charge','triple','charge','spears'],col:'#ff80a0',sh:12,m3:'adapt'},
  {id:'graft',k:'e3_graft',from:'e_marine',flt:'hue-rotate(300deg) saturate(1.1) brightness(1.1)',n:'育形族 · 嫁接武僧',d:'每隔一阵从你身上“嫁接”走一门武功 8 秒，拿着它的时候速度翻倍',sc:1.9,r:32,spd:84,ab:['charge','spears','slam','triple'],col:'#ffa080',sh:15,m3:'graft'},
  {id:'stele',k:'e3_stele',from:'e_brood',flt:'hue-rotate(320deg) saturate(1.5) brightness(.9)',n:'育形族 · 血肉方碑',d:'站着不动，每 6 秒长出两只缝合兽；它身边的怪受伤 -30%',sc:2.0,r:34,spd:0,ab:['ring','orbs','ring'],col:'#ff5070',keep:0,sh:16,m3:'stele'},
  {id:'grav',k:'e3_grav',from:'e_shield',flt:'grayscale(.6) brightness(.7) sepia(.7)',n:'渊衡族 · 重力法警长',d:'在你脚下压出重力井：井里你慢一半，怪的伤害 +25%',sc:1.9,r:34,spd:70,ab:['slam','charge','slam','spears'],col:'#d0b070',sh:16,m3:'grav'},
  {id:'chain',k:'e3_chain',from:'e_siege',flt:'grayscale(.5) brightness(.6) sepia(.8)',n:'渊衡族 · 执刑官',d:'锁链把你拽过去再砸下；拽成功一次回 5% 血',sc:2.2,r:36,spd:70,ab:['charge','slam','charge','slam'],col:'#c09050',armor:.85,sh:18,m3:'chain'},
  {id:'bheng',k:'e3_bheng',from:'e_eng',flt:'hue-rotate(230deg) brightness(.8) saturate(1.5)',n:'渊衡族 · 黑洞工程师',d:'放小黑洞吞你的招式，吞得越多，它的护盾越厚',sc:1.7,r:28,spd:78,ab:['bombs','storm','bombs','spears'],col:'#9070ff',keep:250,sh:12,m3:'bheng'}];
for(const c of EL3){rc3(c.k,c.from,c.flt);regV(c.k,c.sh,c.col);c.x=null;if(!ELITE2.includes(c))ELITE2.push(c);}
elPick=function(){const a=actN(),L=a===3?EL3:a===2?EL2:EL1,ids=curLine(a).el,pool=L.filter(c=>ids.includes(c.id));run.elBag=run.elBag||{};let bag=run.elBag[a];
  if(!bag||!bag.length)bag=run.elBag[a]=shuffle(pool.map(c=>c.id));const id=bag.pop();return pool.find(c=>c.id===id)||pool[0];};
{const _xg=xGive;xGive=function(e,k){if(!k)return;return _xg(e,k);};}
{const _se=spawnElite;spawnElite=function(){const r=_se.apply(this,arguments);const b=battle,e=b&&b.elite;if(A3()&&e&&!e._a3){e._a3=1;e.adm*=1.08;e.m3=e.cfg&&e.cfg.m3;
  if(e.m3)setTimeout(()=>{if(battle===b&&!e.dead)note(`${e.cfg.n.split(' · ')[1]}：${e.cfg.d}`,e.cfg.col);},2200);
  b.msgs=b.msgs.filter(m=>!/精英擂台/.test(m.t));msg(`正赛精英：${e.cfg.n}`,3);}return r;};}

// ---------- 第三幕宿敌：每条线 2 位，共见 4 次 ----------
const RV4=(h,l)=>({hi:h,lose:l});
Object.assign(RIVALS,{
 lanpo:{n:'澜珀',civ:'六阶 · 虚灵族',act:3,k:'r3_lanpo',from:'r_ting',flt:'hue-rotate(200deg) saturate(1.3)',col:'#a0b0ff',sc:1.6,r:28,spd:110,ab:['blink','triple','blink','charge'],d:'虚灵族的剑客，剑从你背后的褶子里出来，每见一次都更快',mode:['偷袭','偷袭','乱入','偷袭'],
   ...RV4(['三阶的，回头。……来不及了。','上次慢了半拍。这次，不会。','我的剑已经比光快了，你为什么还能躲？','最后一次。这一剑，我折了四百层。'],
     ['……你没回头，却接住了。','你在剑到之前，就知道它在哪儿。','光都追不上你？……不，是你根本没在跑。','四百层……被你一拳打平了。'])},
 jingsheng:{n:'镜生',civ:'六阶 · 虚灵族',act:3,k:'r3_jing',from:'r_ling',flt:'grayscale(.7) brightness(1.4) hue-rotate(220deg)',col:'#e8e8ff',sc:1.7,r:28,spd:96,ab:['orbs','blink','ring','triple'],d:'镜面里长大的虚灵，每见一次就照走你一门武功',mode:['乱入','抢怪','偷袭','乱入'],
   ...RV4(['你的招式，借我照一照。','又照了一门。你还剩多少？','我已经有你一半的武功了。','你学的这招，原主人会笑你。……我是照着你学的，那原主人是谁？'],
     ['照出来的……没有分量。','为什么同一招，你打出来就不一样？','镜子里的你，是空的。','……原主人，就是你自己。'])},
 tui:{n:'蜕',civ:'六阶 · 育形族',act:3,k:'r3_tui',from:'r_xue',flt:'hue-rotate(120deg) saturate(1.2)',col:'#a0ff80',sc:1.8,r:28,spd:104,ab:['charge','pools','triple','charge'],pool:'acid',d:'育形族的作品，你打坏哪儿，它就换掉哪儿',mode:['乱入','偷袭','乱入','抢怪'],
   ...RV4(['打吧。打坏的，我换新的。','新换的手。比上次的硬。','我已经换了一半身体了。','这是最后一副身体。……我不想再换了。'],
     ['……换得没你打得快。','换下来的那只手，还在疼。','为什么你的身体，一直是同一副？','原来不换，也可以这么强。'])},
 afu:{n:'阿芙',civ:'六阶 · 育形族',act:3,k:'r3_afu',from:'ch16',flt:'hue-rotate(300deg) saturate(1.4)',col:'#ff90c0',sc:2.0,r:28,spd:94,ab:['orbs','blink','orbs','ring'],d:'育形族的随队医师，毒针打人，治疗机救队友',mode:['偷袭','乱入','抢怪','乱入'],
   ...RV4(['别动，打一针就好。','上次的针，你身体自己化掉了？','我的治疗机修了三遍了。','样本……我是说，历飞雨先生。这一针，是我自己想打的。'],
     ['你的血……在吃我的毒。','治疗机又被你拆了。','你到底是什么做的？','……下一针，留给你治伤吧。'])},
 jun:{n:'钧',civ:'六阶 · 渊衡族',act:3,k:'r3_jun',from:'r_yan',flt:'grayscale(.6) brightness(.7) sepia(.6)',col:'#d0b070',sc:2.4,r:36,spd:80,ab:['slam','charge','slam','bombs'],d:'渊衡族的法槌手，每见一次，锤子就大一圈',mode:['乱入','乱入','抢怪','乱入'],
   ...RV4(['法槌落下，三阶归位。','锤子大了一圈。你的骨头呢？','这一锤，压着三个星系的分量。','最大的那把锤子。我扛了一百年，今天用在你身上。'],
     ['锤子……弹回来了。','你接锤的手，怎么一点都不抖？','三个星系……你一只手就托住了？','一百年的锤子，碎了。我该干点别的了。'])},
 jiangying:{n:'绛缨',civ:'六阶 · 星焰族',act:3,k:'r3_jiang',from:'ch21',flt:'hue-rotate(330deg) saturate(1.4)',col:'#ff6080',sc:2.1,r:28,spd:116,ab:['blink','charge','triple','blink'],d:'被渊衡族雇来的星焰剑客，第三次见面时开始怀疑这个案子',mode:['偷袭','乱入','乱入','偷袭'],
   ...RV4(['渊衡给的钱，够我砍你三次。','第二次。你的商队，真的走私了？','……我去查了那箱虫卵。封条上的光，不是商队的。','我不是来砍你的。我是来确认，你值不值得我站过去。'],
     ['你的剑意里，没有一点心虚。','……我再去查一查。','这个案子是假的。可我拿了钱。','值得。下一场，我站你这边看。'])}});
for(const k of ['lanpo','jingsheng','tui','afu','jun','jiangying']){const c=RIVALS[k];rc3(c.k,c.from,c.flt);regV(c.k,14,c.col);}
Object.assign(TTOP,{lanpo:'s10',jingsheng:'s1',tui:'s13',afu:'s15',jun:'s9',jiangying:'s10'});

// ---------- 三条故事线（游戏里不点名） ----------
LINES[3]=[
 {id:'zhedie',n:'折叠赛场',boss:'lingkong',el:['fold','mirr','rift'],rv:['lanpo','jingsheng'],mem:'zwj',
  skin:{swarm:['m3_die','m3_zhi'],shell:['m3_shi'],spitter:['m3_jelly']},
  beats:{26:[SY('赛程变更：地球的比赛，被移入「第七夹层」进行。'),B('地球代表团长','飞雨……地球那边的直播断了。他们只收到一行字：地球选手，弃权。'),B('历飞雨','弃权？我还没出手，谁替我弃的？')],
   28:[B('虚灵族清洁工','（拖着地，头也不抬）别找出口了，三阶的。这层夹层是故意折给你的。你在这儿打得再好，外面一帧都看不到。'),B('历飞雨','看不到？那就打到他们不得不看。')],
   29:[{t:'墙上裂开一道缝，缝里漏进来一点杂音。'},B('禾二丫（裂缝里）','……飞雨哥？是你吗？我们这边只剩雪花屏了，团长都快急哭了！'),B('历飞雨','二丫，直播别关。等会儿有好看的。')],
   31:[B('年老的虚灵','四百年前，维度里留过一个影子。我们的长老叫它……天魔。'),B('年老的虚灵','你身上的味道，和那个影子一模一样。'),B('历飞雨','影子？那是我打盹的时候，随手留下的。')],
   32:[SY('第七夹层的墙在变薄。宿主每打穿一层，外面就能多看到一帧。'),B('历飞雨','一帧一帧地看，太慢。待会儿，我一次给他们看个全的。')],
   34:[B('虚灵族裁判','第七夹层的主擂台，由绫空大人亲自守。三阶的，你可以现在弃权。'),B('历飞雨','弃权这两个字，你们替我说过一次了。第二次，留着给她说。')]}},
 {id:'zaowu',n:'造物园',boss:'tianmo',el:['adapt','graft','stele'],rv:['tui','afu'],mem:'gj',
  skin:{swarm:['m3_pei'],shell:['m3_feng'],spitter:['m3_bao'],burster:['m3_kang']},
  beats:{26:[B('地球代表团长','正赛体检做完了……小石没出来。'),B('禾二丫','前台说“样本已收存”！什么叫样本？小石是人！他才九岁！'),B('历飞雨','收存？好。那我去取件。')],
   28:[B('育形族医师','（盯着你的血样看了很久）……读数是零。零，怎么可能活着？再抽一管。'),B('历飞雨','抽吧。抽到你的针头断了为止。')],
   29:[B('禾二丫','（蹲在摊位后面哭）小石就是想看飞雨哥比赛……他偷偷跟来的……'),B('历飞雨','别哭了。这笔账记下，我一笔一笔去收。')],
   31:[{t:'培养间最深处，六个培养槽一字排开，槽里的东西都没有长完。'},SY('培养槽标签：天魔·复制体 01–06。状态：失败。'),B('历飞雨','六个都失败了？那原件，就更不能让给你们了。')],
   32:[B('小石（通讯）','大哥哥……他们一直问我，你平时吃什么，打架先出哪只手……我什么都没说！'),B('历飞雨','好孩子。下回他们再问，就说我先出的，是让他们后悔的那只。')],
   34:[SY('调出旧档案：血样来源——四百一十二年前，地球，“天外陨火”事件现场。'),B('蔓陀（光幕）','第七号，是我最好的作品。原件，你来验收一下。'),B('历飞雨','验收？行。不合格的，我当场退货。')]}},
 {id:'shenpan',n:'黑洞裁决',boss:'moheng',el:['grav','chain','bheng'],rv:['jun','jiangying'],mem:'dy',
  skin:{swarm:['m3_egg'],shell:['m3_jing','m3_xiang'],spitter:['m_lamp'],burster:['m3_hole']},
  beats:{26:[B('曜衡（主持）','通报：禾星商队涉嫌走私噬星虫卵。商队负责人禾二丫，即刻收押，交渊衡执法庭审理。'),B('禾二丫','我没有！我们的账本——'),B('历飞雨','二丫，别急。谁把你关进去的，我让他亲手放你出来。')],
   28:[B('禾二丫（隔着光幕）','飞雨……我们的账本，一笔都没记错过。那箱虫卵不是我们的。'),B('地球代表团长','渊衡族的规矩：赢一场“辩护擂台”，才能递一份证词。商队这几天我和小石先看着。'),B('历飞雨','那就一场一场地赢。证词，我一份一份地递。')],
   29:[SY('扫描虫卵货箱：封条上是光的印记。'),B('历飞雨','又是光。……这一次，它把手伸到二丫身上了。')],
   31:[SY('恢复一条被删除的庭审记录：“危险星球：地球。危险源代号：天魔。删除权限：光。”'),B('历飞雨','原来不是二丫犯了什么事。他们怕的，是我。')],
   32:[B('渊衡族书记员','（压低声音）墨衡大人接到了上面的命令。这个案子……判决书早就写好了。'),B('历飞雨','写好了？那我去帮他改两个字。')],
   34:[B('墨衡（光幕）','本庭不审三阶。本庭只宣判。'),B('历飞雨','巧了。我也不打算听。')]}}];
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.line[3]=ri(0,2);run.bossPick[3]=LINES[3][run.line[3]].boss;return r;};}
function line3(){return LINES[3][(run&&run.line&&run.line[3])||0]||LINES[3][0];}
// 小怪皮肤：第三幕只出本线的六阶小怪
{const _sk=skinEnemy;skinEnemy=function(e){if(!A3())return _sk.apply(this,arguments);const b=battle;if(!b||e.big||e.champ)return;
  const ks=(line3().skin||{})[e.type]||[];if(!ks.length||Math.random()>.85)return;const m=MONK[pick(ks)];if(!m||!EVIS[m.k])return;
  e.sk=m.k;e.tr=m.tr;e.tT=rand(1,3);e.ph=rand(0,6.28);if(m.tr==='armor')e.armor=3;if(m.base==='shell')e.sc=1.15;
  if(m.tr==='juror'){e.spd*=.25;e.hp*=1.5;e.maxHp*=1.5;}if(m.tr==='egg'){e.spd*=.3;e.eggT=rand(5,7);}if(m.tr==='bhole')e.spd*=1.25;
  const seen=run.seenM||(run.seenM={});if(!seen[m.k]){seen[m.k]=1;monIntro(m);}};}
// 剧情：本层没打仗错过的节点，下一场战斗补上
{const _ss=sceneStory;sceneStory=function(){const b=battle;if(!A3()||!b||b.kind==='boss'||!run)return _ss.apply(this,arguments);
  const Ln=line3(),st=run.story||(run.story={});const ks=Object.keys(Ln.beats).map(Number).filter(f=>f<=b.floor&&!st['b3_'+f]).sort((x,y)=>x-y);if(!ks.length)return;
  const f=ks[0];st['b3_'+f]=1;const L0=Ln.beats[f];b.paused=true;setTimeout(()=>{if(battle!==b)return;dialog(L0,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});},60);};}

// ---------- 宿敌：第三幕另起一份记录，不影响前两幕收的帮手 ----------
function rv3Plan(){const L=line3(),fl=shuffle([27,28,29,30,31,32,33,34]).slice(0,4).sort((x,y)=>x-y),r=shuffle(L.rv.slice());
  return {id:r[0],ids:[r[0],r[1],r[0],r[1]],fl,n:0,done:false,ally:false,a3:1};}
{const _ru=rvUpd;rvUpd=function(dt){if(!A3()||!run.rv3)return _ru(dt);const keep=run.rv,pend=run.rvPending;run.rv=run.rv3;
  try{_ru(dt);}finally{run.rv3=run.rv;run.rv=keep;run.rvPending=pend;}if(keep&&keep.ally)try{rvAllyUpd(dt);}catch(_){}};}
{const _rs=rvSpawn;rvSpawn=function(){const r=_rs.apply(this,arguments);const e=battle&&battle.rival;if(A3()&&e&&!e._a3){e._a3=1;e.hp*=1.1;e.maxHp*=1.1;e.adm*=1.08;e.rvI=run.rv.cur||0;
  if(e.rvId==='afu')afuDrone(e);}return r;};}
{const _tt=tTopId;tTopId=function(e){if(e&&e.rival&&e.rvId)return e.rvId;if(e&&e.b3)return e.b3;return _tt(e);};}
{const _rp=rvRelicPick;rvRelicPick=function(after){if(!A3()||!run.rv3)return _rp(after);run.rvRelic=Math.max(0,(run.rvRelic||0)-1);
  const c=RIVALS[run.rv3.id]||{n:'宿敌',civ:''},pool=relic3Pick(3);
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">宿 敌 · 六 阶 遗 物</div><h2>${esc(c.n)}留下的东西</h2>
    <p class="sub">${esc(c.civ)}的${esc(c.n)}走的时候，身上掉了几件六阶的东西。挑一件：</p>
    <div class="cards">${pool.map((r,i)=>cardHtml({i,rar:4,seal:relicSeal(r),name:RELICS[r].n,tag:'六阶遗物 · '+(RELICS[r].lore||''),desc:RELICS[r].d})).join('')||'<p>什么也没剩下。</p>'}</div>
    ${pool.length?'':'<button class="btn" data-i="0">继续</button>'}</div>`,'dim');
  bindCards(el,i=>{if(pool[i])gainRelic(pool[i]);else run.crystals+=80;clearUI();after();});};}

// ---------- 正赛地位 ----------
const RANK2_A2=RANK2.map(x=>({...x})),RANK_UP_A2={1:RANK_UP[1],2:RANK_UP[2]};
const RANK3=[{n:'正赛末席',need:0},{n:'正赛中席',need:40},{n:'天骄候补',need:90},{n:'天骄战席位',need:9999}];
const RANK_UP3={
  1:[{who:'曜衡（主持）',t:'地球，正赛积分 40。……座位调入六阶看台，中席。'},{t:'六阶看台上，有人不情不愿地挪了挪位子。'},{who:'禾二丫',t:'六阶货架对我们开放啦！飞雨，这些东西我连名字都念不出来！'},{who:'历飞雨',t:'中席？还是太靠后，看不清他们的脸。'},{sys:true,who:'系 统',t:'地位提升：正赛中席。禾星商队开放「六阶货架」。'}],
  2:[{who:'曜衡（主持）',t:'历飞雨。……正赛积分 90，列入天骄候补。'},{t:'这是曜衡第一次念他的名字，而不是“三阶”。'},{who:'地球代表团长',t:'飞雨，他叫你名字了……他叫你名字了！'},{who:'历飞雨',t:'记住这个名字。后面，还要念很多次。'},{sys:true,who:'系 统',t:'地位提升：天骄候补。每场战斗开局回复 10% 生命，战斗晶石 +20%，商队上架「天骄货」。'}]};
function v3Rank(){const src=A3()?RANK3:RANK2_A2;for(let i=0;i<4;i++)Object.assign(RANK2[i],src[i]);RANK_UP[1]=A3()?RANK_UP3[1]:RANK_UP_A2[1];RANK_UP[2]=A3()?RANK_UP3[2]:RANK_UP_A2[2];}
{const _sm=showMap;showMap=function(){v3Rank();return _sm.apply(this,arguments);};}
{const _sd=sideHtml;sideHtml=function(){v3Rank();let h=_sd.apply(this,arguments);if(A3())h=h.replace('海选 · ','正赛 · ');return h;};}
{const _n=note;note=function(t,col){if(A3()&&typeof t==='string')t=t.replace('海选积分','正赛积分');return _n(t,col);};}

// ---------- 剧情：第二幕通关 → 第三幕 ----------
const ACT3_PRO=[
  {t:'海选结束后的第七天，地球代表团的破船被拖上了天穹环。整条环挂在星球上空：下面是看台，上面是五道光幕。'},
  {who:'曜衡（主持）',t:'天穹正赛，参赛名单公布。六阶虚灵族。六阶渊衡族。六阶育形族。五阶星焰族。五阶机械族……'},
  {who:'曜衡（主持）',t:'……三阶，地球。末席。'},
  {t:'六阶看台上有人笑出了声。笑声不大，可整条天穹环都听得见。'},
  {who:'禾二丫',t:'末席也是正赛！飞雨，商队的牌子我已经挂上去了，挂在最显眼的地方！'},
  {who:'地球代表团长',t:'飞雨，正赛跟海选不一样。六阶的人，一出手就是折维度、玩黑洞、捏生命……'},
  {who:'历飞雨',t:'折维度？玩黑洞？好。我打了几百年的架，还没打过会折纸的。'},
  {sys:true,who:'系 统',t:'天穹正赛开始。当前地位：正赛末席。正赛积分达到 40 升入中席，达到 90 成为天骄候补。'},
  {sys:true,who:'系 统',t:'春秋蝉振翅：此刻已被记住。倒下时，可以回到第三幕开头。'}];
const ACT3_RE=[
  {t:'春秋蝉振翅。光阴倒流，回到了天穹环的码头上。'},
  {sys:true,who:'系 统',t:'春秋蝉 · 回溯至第三幕开头。武功、遗物、天赋囊，全部保留。'},
  {who:'曜衡（主持）',t:'……三阶，地球。末席。'},
  {who:'历飞雨',t:'（又是这句。）曜衡，这次念慢一点。下回你念我名字的时候，要念得清清楚楚。'}];
function startAct3(){if(!run)return;
  run.act=3;run.base=25;NF=10;run.pos=null;run.map=genMap();const s0=(run.scenes||[]).slice(0,25);while(s0.length<25)s0.push(s0.length);
  run.scenes=s0.concat([25,...shuffle([26,27,28,29,30,31,32,33]),34]);
  run.score2=0;run.rank2=0;run.evs=(run.evs||[]).concat(EV2.map(e=>e.id));run.metaGot=null;run.caravanLock=0;run.slap3=[];
  if(!run.line)run.line={};if(run.line[3]==null)run.line[3]=ri(0,2);run.bossPick=run.bossPick||{};run.bossPick[3]=LINES[3][run.line[3]].boss;
  run.rv3=rv3Plan();run.foldTorn=false;computeStats();run.hp=S.maxHp;battle=null;
  saveAct3();state='story';clearUI();v3Rank();dialog(ACT3_PRO,()=>{state='map';showMap();});}
function saveAct3(){try{localStorage.setItem('wlxcz_act3',JSON.stringify(run));}catch(e){}}
function loadAct3(){try{const s=localStorage.getItem('wlxcz_act3');return s?JSON.parse(s):null;}catch(e){return null;}}
function resumeAct3(){const r=loadAct3();if(!r)return startRun();run=r;NF=10;battle=null;computeStats();run.hp=S.maxHp;run.start=Date.now();run.metaGot=null;
  clearUI();state='story';v3Rank();dialog(ACT3_RE,()=>{state='map';showMap();});}
{const _go=gameOver;gameOver=function(){const a3=A3();const r=_go.apply(this,arguments);if(a3&&loadAct3()){const b=battle;setTimeout(()=>{if(battle!==b)return;const row=document.querySelector('#ui .panel .row');if(!row||row.querySelector('#re3'))return;
    const o=row.querySelector('#re2');if(o)o.remove();const bt=document.createElement('button');bt.className='btn';bt.id='re3';bt.textContent='春秋蝉 · 回到第三幕开头';row.prepend(bt);bt.addEventListener('click',resumeAct3);
    const ag=row.querySelector('#again');if(ag){ag.classList.add('ghost');ag.textContent='从第一层重来';}uiKey=e=>{if(e.code==='Enter')resumeAct3();};setTimeout(()=>bt.focus(),30);},2450);}return r;};}
{const _ti=showTitle;showTitle=function(){const r=_ti.apply(this,arguments);try{if(loadAct3()){const row=document.querySelector('#ui .title .row');if(row&&!row.querySelector('#re3')){const bt=document.createElement('button');bt.className='btn ghost';bt.id='re3';bt.textContent='春秋蝉 · 从第三幕再来';row.appendChild(bt);bt.addEventListener('click',resumeAct3);}}
  const a=document.querySelector('#ui .title .act');const bs=bestGet();if(a&&bs.act3)a.textContent='第 三 幕 · 天 穹 正 赛 · 已通关';else if(a&&bs.act2)a.textContent='第 三 幕 · 天 穹 正 赛';}catch(e){}return r;};}

// ---------- 场景机关（第三幕） ----------
const H3D=()=>14+DF(battle.floor)*1.1;
Object.assign(HAZ2,{
  25:{n:'气闸每 20 秒放一次气，会把你往外吸',t:20,f:b=>{const a=rand(0,6.28);b.air3={a,t:0,warn:1.4,dur:2.6};msg('气闸放气！顶住！',1.6,true);}},
  26:{n:'回廊每 25 秒对折一次，左右互换；折线上会受伤',t:25,f:b=>{const L=player.x+rand(-140,140);b.fold3={x:L,t:0,warn:1.5};bkLaser(L,player.y-620,Math.PI/2,1.5,H3D()*1.1,34,1240);note('回廊要对折了！别站在折线上','#c8b0ff');}},
  27:{n:'中央的黑洞会把弹丸往里拐，靠近了会被吸进去',t:0,f:null},
  28:{n:'培养槽会破裂，放出幼体',t:9,f:b=>{for(let i=0;i<3;i++){const g=rand(0,6.28),r=rand(120,240),x=player.x+Math.cos(g)*r,y=player.y+Math.sin(g)*r*.75;
      tZone({x,y,r:60,warn:1.4,col:'#ff80b0',dmg:H3D()*.7,kind:'nade'});setTimeout(()=>{if(battle!==b||b.won)return;for(let k=0;k<3;k++){const m=spawnEnemy('swarm',x+rand(-30,30),y+rand(-30,30));if(m){m.sk='m3_pei';m.tr='acid';m.born=b.time;}}},1400);}}},
  29:{n:'低重力：你的击退更远；碰到外缘护栏会被弹回并掉血',t:0,f:null},
  30:{n:'判决砖一排一排亮起来砸下',t:10,f:b=>{const vert=Math.random()<.5,o=rand(-40,40);for(let i=-4;i<=4;i++){const x=vert?player.x+o:player.x+i*120,y=vert?player.y+i*95:player.y+o;
      tZone({x,y,r:66,warn:1.1+(i+4)*.09,col:'#ffd070',dmg:H3D(),kind:'nade'});}}},
  31:{n:'贵宾往下扔东西：亮的是晶石，红的是炸弹',t:7,f:b=>{for(let i=0;i<6;i++){const g=rand(0,6.28),r=i?rand(60,220):0,x=player.x+Math.cos(g)*r,y=player.y+Math.sin(g)*r;
      if(i%2)b.hz.push({k:'bomb',sx:x+rand(-80,80),sy:y-480,x,y,r:56,t:-i*.12,land:1.2,dmg:H3D()});else b.gems.push({x,y,v:ri(2,4),k:'cry',fly:false,vx:0,vy:0});}}},
  32:{n:'检疫光门扫过的地方，虫卵会孵化',t:11,f:b=>{const a=rand(0,6.28),sx=player.x-Math.cos(a)*560,sy=player.y-Math.sin(a)*560;bkLaser(sx,sy,a,1.1,H3D(),30,1120);
      setTimeout(()=>{if(battle!==b||b.won)return;for(let i=0;i<4;i++){const d=rand(300,800),m=spawnEnemy('swarm',sx+Math.cos(a)*d,sy+Math.sin(a)*d);if(m){m.sk='m3_egg';m.tr='egg';m.spd*=.3;m.eggT=rand(5,7);m.born=b.time;}}},1200);}},
  33:{n:'五根光柱来回扫，最亮的那根最疼',t:8,f:b=>{const hot=ri(0,4);for(let i=0;i<5;i++){const a=rand(0,6.28),o=rand(-160,160),cx=player.x+Math.cos(a+1.57)*o,cy=player.y+Math.sin(a+1.57)*o;
      b.lasers.push({x:cx-Math.cos(a)*600,y:cy-Math.sin(a)*600,ang:a,t:0,warn:1.0+i*.15,fire:.35,len:1200,w:i===hot?52:26,dmg:H3D()*(i===hot?1.7:.9),hit:false});}}}});
{const _u=updateBattle;updateBattle=function(dt){const b=battle,s29=A3()&&b&&sceneIdx(b.floor)===29&&b.kind!=='boss';const k0=S.knock;if(s29)S.knock=k0*2;try{_u(dt);}finally{if(s29)S.knock=k0;}
  if(A3()&&battle===b)try{v3Upd(dt);}catch(err){console.error(err);}};}
{const _sb=startBattle;startBattle=function(kind){const r=_sb.apply(this,arguments);const b=battle;if(!b||!A3())return r;
  const si=sceneIdx(b.floor);if(si===27&&kind!=='boss'){const a=rand(0,6.28);b.bh3={x:Math.cos(a)*300,y:Math.sin(a)*220,r:56};}if(si===29&&kind!=='boss')b.edge3={x:0,y:0,R:700};
  if(R('z3_cell'))healPct(.15);b.ph3=[];return r;};}

// ---------- 第三幕每帧：机关、小怪特性、异种 / 精英 / 宿敌的招 ----------
function v3T(e,k,cd,first){e[k]=(e[k]??(first??cd*.6))-1/60;if(e[k]<=0){e[k]=cd;return true;}return false;}
function c3Tent(e,n){const b=battle;e.tents=(e.tents||[]).filter(t=>!t.dead);for(let i=0;i<n;i++){const a=i/n*6.28+rand(0,.5),m=spawnEnemy('shell',e.x+Math.cos(a)*120,e.y+Math.sin(a)*90);
  if(!m)continue;m.spd=0;m.hp=m.maxHp=Math.round(e.maxHp*.05);m.sk='m3_feng';m.tr=null;m.sc=1.4;m.xp=5;m.tent=e;m.born=b.time;e.tents.push(m);}
  note('母体长出了触手：触手还在时它几乎不掉血，先砍触手！','#ff70a0');}
function afuDrone(e){const b=battle,m=spawnEnemy('spitter',e.x+40,e.y-30);if(!m)return;m.spd=60;m.hp=m.maxHp=Math.round(e.maxHp*.07);m.sk='m_eye';m.sc=1.5;m.afuOf=e;m.xp=6;m.born=b.time;e.drone=m;
  note('阿芙的治疗机：它在就一直给她回血，先拆掉','#ff90c0');}
function v3Pull(x,y,t,v){battle.v3pull={x,y,t,v};}
function v3Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;b.hz=b.hz||[];const D0=H3D();
  b.ph3=b.ph3||[];b.ph3T=(b.ph3T||0)-dt;if(b.ph3T<=0){b.ph3T=.1;b.ph3.push({x:p.x,y:p.y});if(b.ph3.length>50)b.ph3.shift();}
  // 场景机关
  if(b.air3){const A=b.air3;A.t+=dt;if(A.t>A.warn&&A.t<A.warn+A.dur&&!(p.dashT>0)){p.x+=Math.cos(A.a)*165*dt;p.y+=Math.sin(A.a)*165*dt;if(Math.random()<.35)puff(p.x+rand(-80,80),p.y+rand(-50,50),2,'#c0d0ff',260,2,.3);}if(A.t>A.warn+A.dur)b.air3=null;}
  if(b.fold3){const F=b.fold3;F.t+=dt;if(F.t>=F.warn&&!F.done){F.done=1;for(const e of b.enemies)if(!e.dead)e.x=2*F.x-e.x;p.x=2*F.x-p.x;cam.x=2*F.x-cam.x;
      b.flashes.push({x:F.x,y:p.y,r:900,col:'#c8b0ff',life:.3,max:.3});shake(10);msg('回廊对折！左右互换',1.4);}if(F.t>F.warn+.6)b.fold3=null;}
  if(b.bh3){const H=b.bh3;for(const bl of b.ebul){const dx=H.x-bl.x,dy=H.y-bl.y,d=Math.hypot(dx,dy)||1;if(d<650){bl.vx+=dx/d*260*dt;bl.vy+=dy/d*260*dt;}}
    const dx=H.x-p.x,dy=H.y-p.y,d=Math.hypot(dx,dy)||1;if(d<380&&!(p.dashT>0)){p.x+=dx/d*55*dt;p.y+=dy/d*55*dt;}if(d<H.r+10&&(b.bhT=(b.bhT||0)-dt)<=0){b.bhT=.5;hurt(D0*.6);}}
  if(b.edge3){const E=b.edge3,dx=p.x-E.x,dy=p.y-E.y,d=Math.hypot(dx,dy)||1;if(d>E.R){p.x=E.x+dx/d*(E.R-50);p.y=E.y+dy/d*(E.R-50);if(b.time>(b.edT||0)){b.edT=b.time+.6;hurt(D0*.7);msg('撞上护栏！',1);shake(8);}}}
  if(b.v3pull){const P=b.v3pull;P.t-=dt;if(!(p.dashT>0)){const dx=P.x-p.x,dy=P.y-p.y,d=Math.hypot(dx,dy)||1;if(d>40){const s=Math.min(d-40,P.v*dt);p.x+=dx/d*s;p.y+=dy/d*s;}}if(P.t<=0)b.v3pull=null;}
  // 六阶遗物
  if(R('z3_canpian')){if(p.dashT>0&&!b.dash3){b.dash3=1;tZone({x:p.x,y:p.y,r:95,warn:.6,col:'#c8b0ff',pdmg:40+DF(b.floor)*6});}else if(!(p.dashT>0))b.dash3=0;}
  if(R('z3_luopan')&&(b.lp3=(b.lp3??2)-dt)<=0){b.lp3=5;const t=nearest(p.x,p.y,520);if(t)tZone({x:t.x,y:t.y,r:120,warn:.5,life:1.6,col:'#9070ff',kind:'pwell',pdmg:30+DF(b.floor)*5});}
  if(R('z3_lanjin')){for(const l of b.lasers)if(!l._lj){l._lj=1;l.warn*=1.3;}for(const z of b.tz||[])if(!z._lj&&z.dmg){z._lj=1;z.warn*=1.3;}for(const h of b.hz)if(!h._lj&&h.land){h._lj=1;h.land*=1.25;}}
  // 小怪特性
  for(const e of b.enemies){if(e.dead||e.big||!e.tr)continue;const t=e.tr;
    if(t==='phase'){e.phT=(e.phT??rand(0,2.6))-dt;if(e.phT<=0){e.phased=!e.phased;e.phT=e.phased?1.2:1.7;}}
    else if(t==='graft'&&!e.gr&&e.hp<e.maxHp*.5){e.gr=1;e.sc=(e.sc||1)*1.25;e.dmg*=1.4;e.spd*=1.15;puff(e.x,e.y,10,'#ff7090',140,3,.4);}
    else if(t==='haste'&&v3T(e,'_hs',3,1)){for(const o of b.enemies)if(o!==e&&!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<200&&!(o._hst>0)){o._hst=3;o._hs0=o.spd;o.spd*=1.3;}puff(e.x,e.y,8,'#c0ff80',160,2,.4);}
    else if(t==='healer'&&v3T(e,'_hl',2.5,1.5)){let n=0;for(const o of b.enemies)if(o!==e&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<220&&o.hp<o.maxHp){o.hp=Math.min(o.maxHp,o.hp+o.maxHp*(o.big?.02:.12));n++;}if(n)b.flashes.push({x:e.x,y:e.y,r:220,col:'#f0f0f0',life:.2,max:.2});}
    else if(t==='juror'){for(const o of b.enemies)if(o!==e&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<180)o.jur=.3;}
    else if(t==='egg'){e.eggT=(e.eggT??6)-dt;if(e.eggT<=0){e.eggT=rand(6,8);if(b.enemies.filter(o=>!o.dead&&o.tr==='egg').length<28){const m=spawnEnemy('swarm',e.x+rand(-40,40),e.y+rand(-30,30));if(m){m.sk='m3_egg';m.tr='egg';m.spd*=.3;m.eggT=rand(6,8);m.born=b.time;}}}}}
  for(const o of b.enemies){if(o._hst>0){o._hst-=dt;if(o._hst<=0)o.spd=o._hs0||o.spd;}if(o.jur>0)o.jur-=dt;}
  // 大怪
  for(const e of b.enemies){if(e.dead||!e.big)continue;
    if(e.c3)c3Mech(e,dt,D0);if(e.m3)m3Mech(e,dt);if(e.rival&&e._a3)r3Mech(e,dt);
    if(e.sh3>0||e.c3==='guard'&&e.sh3>0)for(const k of ['poT','blT','chT','frozenT','vulnT'])if(e[k]>0)e[k]=0;
    if(e.imm3)for(const k of e.imm3)if(e[k]>0)e[k]=0;
    if(e.afuOf&&!e.afuOf.dead){const o=e.afuOf;e.x=lerp(e.x,o.x+50,dt*2);e.y=lerp(e.y,o.y-40,dt*2);}}
  for(const e of b.enemies)if(!e.dead&&e.afuOf&&!e.afuOf.dead){const o=e.afuOf;o.hp=Math.min(o.maxHp,o.hp+o.maxHp*.012*dt);e.x=lerp(e.x,o.x+50,dt*2);e.y=lerp(e.y,o.y-40,dt*2);}
  // 黑洞工程师的小黑洞
  if(b.v3holes){for(const H of b.v3holes){H.t+=dt;const dx=H.x-p.x,dy=H.y-p.y,d=Math.hypot(dx,dy)||1;if(d<230&&!(p.dashT>0)){p.x+=dx/d*60*dt;p.y+=dy/d*60*dt;}
      if(H.e&&!H.e.dead)H.e.sh3=Math.min(H.e.maxHp*.35,(H.e.sh3||0)+H.e.maxHp*.02*dt);if(d<40&&(H.k=(H.k||0)-dt)<=0){H.k=.5;hurt(D0*.5);}}
    b.v3holes=b.v3holes.filter(H=>H.t<H.life);}
  try{b3Upd(dt);}catch(err){console.error(err);}}

function c3Mech(e,dt,D){const b=battle,p=player;
  if(e.c3==='gate'&&v3T(e,'_c3',6.5)){const g=Math.atan2(p.vy||0,p.vx||1)+Math.PI,ox=e.x,oy=e.y;tZone({x:ox,y:oy,r:110,warn:1.0,col:'#b090ff',dmg:D*.8,kind:'nade'});
    e.x=p.x+Math.cos(g)*120;e.y=p.y+Math.sin(g)*90;puff(e.x,e.y,12,'#b090ff',200,3,.4);msg('身后！',1);for(let i=0;i<3;i++)tZone({x:p.x+rand(-30,30),y:p.y+rand(-20,20),r:62,warn:.5+i*.28,col:'#d0c0ff',dmg:D*.55,kind:'nade'});}
  if(e.c3==='core'){for(const o of b.enemies)if(o!==e&&!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<e.r+28){killEnemy(o,true);e.sc=Math.min(3.2,(e.sc||1)*1.025);e.r=Math.min(64,e.r+.6);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.015);}
    for(const o of b.enemies)if(o!==e&&!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<260){o.x=lerp(o.x,e.x,dt*.8);o.y=lerp(o.y,e.y,dt*.8);}
    const d=Math.hypot(p.x-e.x,p.y-e.y);if(d<300&&!(p.dashT>0)){p.x+=(e.x-p.x)/d*40*dt;p.y+=(e.y-p.y)/d*40*dt;}}
  if(e.c3==='womb'&&v3T(e,'_c3',14)&&(e.tents||[]).filter(t=>!t.dead).length<2)c3Tent(e,2);
  if(e.c3==='hook'&&v3T(e,'_c3',7)){const g=Math.atan2(p.y-e.y,p.x-e.x);bkLaser(e.x,e.y,g,.8,D*.5,18,700);const b0=battle;
    setTimeout(()=>{if(battle!==b0||e.dead||b0.won)return;const d=Math.hypot(p.x-e.x,p.y-e.y);if(d<720&&!(p.dashT>0)){v3Pull(e.x,e.y,.6,600);msg('被钩住了！',1);tZone({x:e.x,y:e.y,r:100,warn:.9,col:'#80d0ff',dmg:D*.8,kind:'nade'});}},820);}
  if(e.c3==='exec'){const d=Math.hypot(p.x-e.x,p.y-e.y);if(d>300){p.x=e.x+(p.x-e.x)/d*300;p.y=e.y+(p.y-e.y)/d*300;if(b.time>(e._ex||0)){e._ex=b.time+.7;hurt(D*.4);}}}
  if(e.c3==='guard'&&!(e.sh3>0)&&v3T(e,'_c3',14)){e.sh3=e.maxHp*.3;note('保镖的护盾回来了','#c0b0ff');}
  if(e.c3==='quar'&&v3T(e,'_c3',7)){const g=Math.atan2(p.y-e.y,p.x-e.x)+rand(-.6,.6),cx=p.x+Math.cos(g)*130,cy=p.y+Math.sin(g)*100;for(let i=-3;i<=3;i++)b.hz.push({k:'pool',x:cx-Math.sin(g)*i*58,y:cy+Math.cos(g)*i*44,r:40,t:0,grow:.6,life:6,dmg:D*.35,col:'#a0ff60'});}
  if(e.c3==='beam'&&v3T(e,'_c3',5)){const g=Math.atan2(p.y-e.y,p.x-e.x);for(const o of [-.3,0,.3])bkLaser(e.x,e.y,g+o,.85,D*.8,24,900);}}

function m3Mech(e,dt){const b=battle,p=player,D=(e.adm||20);
  if(e.m3==='fold'&&v3T(e,'_m3',7.5,3.5)){const ex=e.x,ey=e.y;tZone({x:p.x,y:p.y,r:70,warn:1,col:'#b090ff',kind:'mark'});tZone({x:ex,y:ey,r:70,warn:1,col:'#b090ff',kind:'mark'});note('折叠师要和你换位置了','#c8b0ff');const b0=b;
    setTimeout(()=>{if(battle!==b0||e.dead||b0.won)return;const px=p.x,py=p.y;p.x=e.x;p.y=e.y;e.x=px;e.y=py;e.fImm=b0.time+3;b0.flashes.push({x:p.x,y:p.y,r:300,col:'#c8b0ff',life:.25,max:.25});
      bkRing(e,18,200,D*.5,'#c8b0ff',rand(0,1));msg('对折！它先出手了',1.2);},1000);}
  if(e.m3==='mirr'&&v3T(e,'_m3',6,3)){const k=b.lastSk&&SK[b.lastSk]?b.lastSk:rvTopSkill();const g=Math.atan2(p.y-e.y,p.x-e.x);
    for(let i=-4;i<=4;i++)tnShot(e,g+i*.12,230,D*.5,'#e0e8ff',{r:8});if(k&&SK[k])note(`镜卫照出了你的「${SK[k].n}」，七成威力打回来`,'#e0e8ff');}
  if(e.m3==='rift'&&v3T(e,'_m3',8,3)){const rs=[];for(let i=0;i<3;i++){const g=i/3*6.28+rand(0,1);rs.push({x:p.x+Math.cos(g)*240,y:p.y+Math.sin(g)*180});}
    for(const q of rs)tZone({x:q.x,y:q.y,r:50,warn:1.5,col:'#9060ff',kind:'mark'});const q=pick(rs),b0=b;
    setTimeout(()=>{if(battle!==b0||e.dead||b0.won)return;e.x=q.x;e.y=q.y;const g=Math.atan2(p.y-e.y,p.x-e.x);for(let i=1;i<=4;i++)tZone({x:e.x+Math.cos(g)*i*70,y:e.y+Math.sin(g)*i*55,r:55,warn:.45+i*.06,col:'#ff5070',dmg:D*1.1,kind:'nade'});
      setTimeout(()=>{if(battle===b0&&!e.dead){e.x+=Math.cos(g)*280;e.y+=Math.sin(g)*220;}},500);msg('裂隙扑击：必定暴击！',1.2,true);},1500);}
  if(e.m3==='adapt'){e.stA=e.stA||{};for(const k of ['poT','blT','chT','frozenT'])if(e[k]>0)e.stA[k]=(e.stA[k]||0)+dt;
    if(v3T(e,'_m3',6)){e.imm3=e.imm3||[];const k=Object.keys(e.stA).filter(k=>!e.imm3.includes(k)).sort((x,y)=>e.stA[y]-e.stA[x])[0];
      if(k&&e.stA[k]>1){e.imm3.push(k);e.adm*=1.1;e.dmg*=1.1;note(`猎犬王适应了你的${{poT:'中毒',blT:'流血',chT:'寒气',frozenT:'冰冻'}[k]}：免疫，攻击 +10%`,'#ff80a0');}}}
  if(e.m3==='graft'){if(v3T(e,'_m3',10,4)){const ks=Object.keys(run.skills).filter(k=>k!=='wrench');if(ks.length){const k=ks.sort((x,y)=>run.skills[y]-run.skills[x])[0];
      b.skillT[k]=Math.max(b.skillT[k]||0,8);e.grT=b.time+8;if(!e._spd0)e._spd0=e.spd;e.spd=e._spd0*2;note(`嫁接武僧接走了你的「${SK[k].n}」8 秒`,'#ffa080');addNum(p.x,p.y-50,'被嫁接！',true);}}
    if(e.grT&&b.time>e.grT){e.grT=0;e.spd=e._spd0||e.spd;}}
  if(e.m3==='stele'&&v3T(e,'_m3',6,2)){for(let i=0;i<2;i++){const m=spawnEnemy('shell',e.x+rand(-60,60),e.y+rand(-40,40));if(m){m.sk='m3_feng';m.tr='graft';m.sc=1.15;m.born=b.time;}}}
  if(e.m3==='grav'&&v3T(e,'_m3',8,3)){tZone({x:p.x,y:p.y,r:140,warn:.9,life:3,col:'#d0b070',slow:.5,kind:'gw'});note('重力井：井里你慢一半，怪的伤害 +25%','#d0b070');}
  if(e.m3==='chain'&&v3T(e,'_m3',9,3)){const g=Math.atan2(p.y-e.y,p.x-e.x),b0=b;bkLaser(e.x,e.y,g,.75,D*.4,16,760);
    setTimeout(()=>{if(battle!==b0||e.dead||b0.won)return;if(!(p.dashT>0)&&Math.hypot(p.x-e.x,p.y-e.y)<780){v3Pull(e.x,e.y,.5,700);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05);msg('被锁链拽过去了！',1);}
      tZone({x:e.x,y:e.y,r:130,warn:.8,col:'#c09050',dmg:D*1.1,kind:'nade'});},780);}
  if(e.m3==='bheng'&&v3T(e,'_m3',7,3)){b.v3holes=b.v3holes||[];const t=.5;b.v3holes.push({x:lerp(e.x,p.x,t)+rand(-60,60),y:lerp(e.y,p.y,t)+rand(-40,40),t:0,life:5,e});note('小黑洞：它在给工程师充护盾','#9070ff');}}

function r3Mech(e,dt){const b=battle,p=player,D=(e.adm||20),i=e.rvI||0;
  if(e.rvId==='lanpo'&&v3T(e,'_r3',Math.max(3,6-i*.9),3)){const g=Math.atan2(p.vy||0,p.vx||1)+Math.PI,x=p.x+Math.cos(g)*110,y=p.y+Math.sin(g)*80,b0=b;
    tZone({x,y,r:95,warn:.7-i*.08,col:'#a0b0ff',dmg:D*1.1,kind:'nade'});setTimeout(()=>{if(battle===b0&&!e.dead){e.x=x;e.y=y;puff(x,y,12,'#a0b0ff',200,3,.4);}},Math.max(300,700-i*80));}
  if(e.rvId==='jingsheng'&&v3T(e,'_r3',6,3)){const ks=Object.keys(run.skills).filter(k=>k!=='wrench').slice(0,i+1);const g=Math.atan2(p.y-e.y,p.x-e.x);
    for(let j=-4;j<=4;j++)tnShot(e,g+j*.11,240,D*.45,'#e8e8ff',{r:8});if(ks.length&&Math.random()<.5)note(`镜生照着你的「${SK[pick(ks)].n}」打回来`,'#e8e8ff');}
  if(e.rvId==='tui'){const k=Math.floor((1-e.hp/e.maxHp)/.15);if(k>(e.tuiK||0)){e.tuiK=k;e.tuiDR=b.time+3;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.02);msg('蜕：换掉了被打坏的地方',1.2);puff(e.x,e.y,14,'#a0ff80',180,3,.4);}}
  if(e.rvId==='afu'&&v3T(e,'_r3',4,2)){const g=Math.atan2(p.y-e.y,p.x-e.x);for(let j=-2;j<=2;j++)tnShot(e,g+j*.16,330,D*.4,'#a0ff80',{r:5});}
  if(e.rvId==='jun'&&v3T(e,'_r3',6,2.5)){const r=80+i*32;tZone({x:p.x+(p.vx||0)*.3,y:p.y+(p.vy||0)*.3,r,warn:.95,col:'#d0b070',dmg:D*1.2,kind:'nade'});}
  if(e.rvId==='jiangying'&&v3T(e,'_r3',5,2.5)){const g=Math.atan2(p.y-e.y,p.x-e.x);for(const o of [-.25,0,.25])bkLaser(e.x,e.y,g+o,.8,D*.85,22,800);}}

// 伤害、受伤、击杀的钩子
{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){const b=battle;if(!A3()||!e||e.dead||!b)return _d(e,base,kx,ky,knock);
  if(e.tr==='phase'&&e.phased){if(Math.random()<.12)addNum(e.x,e.y-e.r,'虚',false);return;}
  if(e.fImm>b.time){if(Math.random()<.1)addNum(e.x,e.y-e.r,'免',false);return;}
  let m=(b.v3dmg||1)*(b.zgT>b.time?1.3:1);
  if(e.jur>0)m*=.7;
  if(e.m3==='mirr'&&CUR_SK){e.mh=e.mh||{};const h=e.mh[CUR_SK]=(e.mh[CUR_SK]||0)+1;m*=Math.max(.6,1-.08*Math.floor(h/25));}
  if(e.c3==='womb'&&e.tents&&e.tents.some(t=>!t.dead))m*=.3;
  if(e.stl>b.time)m*=.5;if(e.tuiDR>b.time)m*=.6;if(e.dtm)m*=e.dtm;
  if(!e.big){for(const o of b.enemies)if(o.m3==='stele'&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<260){m*=.7;break;}}
  const sh=e.sh3>0,h0=e.hp;if(sh)m*=.2;
  const r=_d(e,base*m,kx,ky,knock);
  if(sh){e.sh3=Math.max(0,e.sh3-(h0-e.hp)*5);if(e.sh3<=0){msg('护盾碎了！',1.2);puff(e.x,e.y,20,'#c0b0ff',240,3,.5);}}
  if(e.c3==='beam'&&!e.dead&&!(e.stl>b.time))e.stl=b.time+1.2;
  if(e.tr==='dsplit'&&!e.dead&&!e.spl){e.spl=1;for(let i=0;i<2;i++){const c=spawnEnemy('swarm',e.x+rand(-18,18),e.y+rand(-14,14));if(c){c.sk='m3_die';c.tr='dsplit';c.spl=1;c.sc=.8;c.hp=c.maxHp=Math.max(1,e.hp*.5);c.xp=1;c.born=-9;}}killEnemy(e,true);}
  if(CUR_SK&&CUR_SK!=='talent')b.lastSk=CUR_SK;return r;};}
{const _h=hurt;hurt=function(d){const b=battle,p=player;if(!A3()||!b||p.inv>0||b.won)return _h(d);
  if(R('z3_zhezhi')&&b.time>=(b.zz3||0)){b.zz3=b.time+20;addNum(p.x,p.y-30,'折',false);p.inv=.5;puff(p.x,p.y,10,'#e0e0ff',160,2,.4);return;}
  if(R('z3_yijiao')&&Math.random()<.2){addNum(p.x,p.y-30,'影',false);p.inv=.3;return;}
  if((b.tz||[]).some(z=>z.kind==='gw'&&z.land&&Math.hypot(p.x-z.x,(p.y-z.y)/.75)<z.r))d*=1.25;
  return _h(d);};}
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{const b=battle;if(A3()&&b&&e&&!was&&!noDrop){
  if(e.tr==='acid')b.hz.push({k:'pool',x:e.x,y:e.y,r:44,t:0,grow:.6,life:3.5,dmg:H3D()*.35,col:'#ff80b0'});
  if(e.tr==='bhole'){const p=player,d=Math.hypot(p.x-e.x,p.y-e.y);if(d<260)v3Pull(e.x,e.y,.45,320);for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<220){o.x=lerp(o.x,e.x,.6);o.y=lerp(o.y,e.y,.6);}
    tZone({x:e.x,y:e.y,r:90,warn:.55,col:'#8060ff',dmg:H3D()*.8,kind:'nade'});}
  if(R('z3_zhenguan')&&(e===b.elite||e.champ||e.rival)){b.zgT=b.time+30;note('第七号的针管：抽到它的天赋精华，30 秒内伤害 +30%','#ff80b0');}
  if(R('beiming')){b.bm3=(b.bm3||0)+1;if(b.bm3%12===0)healPct(.02);}}}catch(_){}return r;};}
{const _oh=onHit;onHit=function(e,crit){const r=_oh.apply(this,arguments);try{const b=battle;if(A3()&&crit&&R('z3_fachui')&&b&&b.time>(b.fc3||0)){b.fc3=b.time+.8;
  tZone({x:e.x,y:e.y,r:110,warn:.25,life:1.2,col:'#d0b070',kind:'pwell',pdmg:20+DF(b.floor)*3});}}catch(_){}return r;};}
{const _cs=computeStats;computeStats=function(){_cs.apply(this,arguments);if(run&&R('z3_yijiao'))S.speed*=1.15;if(run&&R('beiming')){S.maxHp+=20;}};}
// 画：折纸兵、虚灵侍从、光幕守卫的隐身
{const _de=drawEnemyLo;drawEnemyLo=function(e){const b=battle;let a=1;if(A3()&&e){if(e.tr==='paper')a=Math.hypot(e.vx||0,e.vy||0)>18?.8:.12;if(e.tr==='phase'&&e.phased)a=.3;if(e.stl>b.time)a=.22;}
  if(a>=1)return _de(e);LC.save();LC.globalAlpha=a;try{return _de(e);}finally{LC.restore();}};}
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b||!A3())return;const p=player,t=b.time;ctx.save();
  if(b.bh3){const H=b.bh3;ctx.globalAlpha=.25;ctx.fillStyle='#3a2a10';ctx.beginPath();ctx.arc(H.x,H.y,380,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(H.x,H.y,H.r,0,7);ctx.fill();
    ctx.strokeStyle='#ffd080';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.globalAlpha=.6-i*.15;ctx.beginPath();ctx.ellipse(H.x,H.y,H.r+14+i*10,(H.r+14+i*10)*.4,t*(.6+i*.2),0,7);ctx.stroke();}}
  if(b.edge3){const E=b.edge3;ctx.globalAlpha=.5+.2*Math.sin(t*4);ctx.strokeStyle='#a0a8ff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(E.x,E.y,E.R,0,7);ctx.stroke();}
  if(b.air3&&b.air3.t<b.air3.warn+b.air3.dur){const A=b.air3;ctx.globalAlpha=.7;ctx.strokeStyle='#c0d0ff';ctx.lineWidth=5;for(let i=0;i<3;i++){const x=p.x+Math.cos(A.a)*(60+i*40),y=p.y+Math.sin(A.a)*(60+i*40);ctx.beginPath();ctx.moveTo(x-Math.cos(A.a-.5)*24,y-Math.sin(A.a-.5)*24);ctx.lineTo(x,y);ctx.lineTo(x-Math.cos(A.a+.5)*24,y-Math.sin(A.a+.5)*24);ctx.stroke();}}
  for(const H of b.v3holes||[]){ctx.globalAlpha=.85;ctx.fillStyle='#0a0410';ctx.beginPath();ctx.arc(H.x,H.y,34,0,7);ctx.fill();ctx.strokeStyle='#9070ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(H.x,H.y,40+6*Math.sin(t*8),0,7);ctx.stroke();}
  for(const e of b.enemies){if(e.dead)continue;
    if(e.c3==='exec'){ctx.globalAlpha=.7;ctx.strokeStyle='#d0b070';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(p.x,p.y-20);ctx.stroke();ctx.setLineDash([]);}
    if(e.sh3>0){ctx.globalAlpha=.35+.3*(e.sh3/(e.maxHp*.3));ctx.strokeStyle='#c0b0ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-20,e.r*1.6,0,7);ctx.stroke();}
    if(e.afuOf&&!e.afuOf.dead){ctx.globalAlpha=.5;ctx.strokeStyle='#a0ff80';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(e.x,e.y-10);ctx.lineTo(e.afuOf.x,e.afuOf.y-30);ctx.stroke();}
    if(e.tr==='juror'){ctx.globalAlpha=.25;ctx.strokeStyle='#b0b0b8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,180,0,7);ctx.stroke();}}
  ctx.restore();try{b3Draw();}catch(err){console.error(err);}};}
