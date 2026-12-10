// ================= v38：外星文明天赋（C–S 档）+ 偷天换日被动「夺天」 =================
// 每条：[id, 档, 名, 敌人效果, 旧增益键, 破法, 玩家类型 p 持续 / a 一次性, 偷来后效果]
const TAL_RAW=[
 ['jin','C','金身','每 10 秒罩上护体真气，先挡掉一截伤害','jin',null,'p','每 10 秒得到 8% 生命的护体真气'],
 ['ren','C','坚韧','单次受伤最多掉 2.5% 生命','ren',null,'p','单次受伤最多掉 15% 生命'],
 ['mian','C','不动如山','不吃减速、定身、冰冻','mian',null,'p','不会被拉扯、推开、冻住'],
 ['jia','C','玄甲','受到的伤害少四分之一','jia',null,'p','受到的伤害 -20%'],
 ['c5','C','厚血','最大生命 +30%',null,null,'p','最大生命 +30%'],
 ['c6','C','重击','伤害 +20%',null,null,'p','伤害 +20%'],
 ['c7','C','疾行','移速 +15%',null,null,'p','移速 +15%'],
 ['c8','C','硬皮','受到伤害 -10%',null,null,'p','受到伤害 -10%'],
 ['c9','C','急速','出招快 15%',null,null,'p','武功出招快 15%'],
 ['c10','C','巨体','体型 +30%，生命 +20%',null,null,'p','最大生命 +20%，范围 +10%'],
 ['c11','C','自愈','每秒回 0.5% 生命',null,null,'p','每秒回 0.5% 生命'],
 ['c12','C','精准','弹幕飞得快 25%',null,null,'p','暴击 +6%'],
 ['c13','C','远射','弹幕飞得远 30%',null,null,'p','武功范围 +15%'],
 ['c14','C','会心','10% 几率打出双倍伤害',null,null,'p','暴击 +10%'],
 ['c15','C','抗毒体质','中毒时间减半',null,null,'p','受到伤害 -8%'],
 ['c16','C','凝血','流血时间减半',null,null,'p','受到伤害 -8%'],
 ['c17','C','定神','被控制的时间减半',null,null,'p','被控制时间减半'],
 ['c18','C','先声夺人','开战前 10 秒伤害 +30%',null,null,'p','每场开战前 10 秒伤害 +30%'],
 ['c19','C','警觉','第一次被打中不掉血',null,null,'p','每场第一次被打中不掉血'],
 ['c20','C','肥羊','打死它多掉一半晶石',null,null,'p','打怪多掉 50% 晶石'],
 ['dan','B','星爆','每 6 秒向四周放一圈飞弹','dan',null,'a','向四周炸开一圈星爆，伤到身边所有敌人'],
 ['ying','B','影遁','离你太远就瞬移到你身边','ying',null,'a','瞬移到最近的大怪身边连砍三刀'],
 ['xing','B','星环','两颗星核绕身旋转，碰到就痛','xing',null,'p','两颗星核绕身旋转，碰到敌人就伤'],
 ['lei','B','雷引','每 7 秒在你脚下引三道天雷','lei',null,'a','在敌人最多的地方引下六道天雷'],
 ['hao','B','号令','每 12 秒叫来四个重甲亲卫','hao',null,'a','号令身边 6 个小怪替你打 8 秒'],
 ['nu','B','越战越勇','每掉两成生命，速度和伤害各涨一成','nu',null,'p','生命每少 20%，伤害 +8%'],
 ['b7','B','突进','每 8 秒朝你短距离冲刺',null,null,'a','朝前方突进，沿路砍伤敌人'],
 ['b8','B','环形弹幕','每 7 秒放一圈 12 发弹幕',null,null,'a','放出一圈 12 道剑气'],
 ['b9','B','地刺','在你脚下冒出地刺，有预警圈',null,null,'a','在 6 个敌人脚下冒出地刺'],
 ['b10','B','贪财','吸走身边的经验球，死了吐出两倍',null,null,'p','拾取范围 +50%，晶石 +20%'],
 ['b11','B','急救针剂','生命第一次低于一半时回 20%',null,null,'p','每场第一次低于一半生命时回 20%'],
 ['b12','B','闪身','20% 几率闪开一次攻击',null,null,'p','闪避 +12%'],
 ['b13','B','稳如磐石','不会被击退、不会被拉动',null,null,'p','不会被拉扯、推开，护甲 +2'],
 ['b14','B','疾风步','移动速度 +30%',null,null,'p','移速 +20%'],
 ['b15','B','抛掷雷','每 9 秒抛一颗手雷，有预警圈',null,null,'a','往敌人堆里抛三颗手雷'],
 ['b16','B','黏液足迹','走过的地方留下减速黏液',null,null,'p','走过的地方留下黏液，敌人踩上减速'],
 ['b17','B','嘲讽','每 15 秒逼你的武功只打它',null,null,'a','8 秒内所有敌人受到伤害 +30%'],
 ['b18','B','双发','每 4 秒朝你连射两发',null,null,'p','伤害 +12%'],
 ['b19','B','荆棘','近身打它会被反弹 10% 伤害',null,null,'p','被打时反震身边敌人'],
 ['b20','B','集结尖啸','每 12 秒把身边小怪叫到身边',null,null,'a','把附近的敌人吼到一起，定住 1.5 秒'],
 ['hui','A','回光','生命第一次跌破三成时回复四分之一','hui',null,'p','每场第一次跌破三成生命时回复 25%'],
 ['xi2','A','吸星','每 9 秒把你往它身边拽','xi2',null,'a','把身边敌人吸过来，吸走它们的血'],
 ['fsh','A','分身','半血时分出一个分身','fsh',null,'a','分出三道身影，各砍附近敌人一刀'],
 ['mo','A','魔音','每 10 秒震出一圈音波','mo',null,'a','震出一圈魔音，重伤并震退身边敌人'],
 ['xi','A','噬血','打中你时回复 3% 生命','xi',null,'p','打出伤害的 2% 变成生命'],
 ['a6','A','濒死狂暴','生命低于 30% 时攻速、移速 +60%，变大发红',null,null,'p','生命低于 30% 时伤害 +40%、移速 +20%'],
 ['a7','A','反击甲壳','每被打中 20 次，放一圈反击弹幕',null,null,'p','每受伤 6 次，自动震出一圈反击'],
 ['a8','A','护卫呼叫','生命每掉 20%，叫来 2 个护卫',null,null,'a','回复 15% 生命，并得到 10% 生命的护盾'],
 ['a9','A','周期护盾','每 12 秒补满一层 12% 生命的护盾',null,null,'p','每 15 秒得到 12% 生命的护盾'],
 ['a10','A','毒血','近身打它会溅毒血，让你中毒',null,null,'p','被打中时，身边敌人中毒'],
 ['a11','A','追踪导弹','每 6 秒射出 4 枚追踪弹，可以打掉',null,null,'a','射出 8 枚追踪弹，各找一个敌人'],
 ['a12','A','冲锋践踏','每 10 秒朝你冲锋，有预警线',null,null,'a','朝前方冲锋，撞飞并定住沿路敌人'],
 ['a13','A','减速力场','身边的你减速 30%',null,null,'p','身边敌人减速'],
 ['a14','A','状态免疫','免疫流血、中毒、寒冰中的一种',null,null,'p','受到伤害 -10%'],
 ['a15','A','斩首本能','你生命低于 30% 时，它伤害 +50%',null,null,'p','对生命低于 30% 的敌人伤害 +50%'],
 ['a16','A','复仇印记','你每杀一个敌人，它攻击 +3%（最多 10 层）',null,null,'p','每杀 10 个敌人伤害 +3%（本场最多 +30%）'],
 ['a17','A','分裂弹','它的弹幕会分裂成三颗',null,null,'p','武功范围 +15%'],
 ['s1','S','引力奇点','每 12 秒放一个黑洞，把你和经验球往里吸',null,'往黑洞核心里打 15 下：黑洞坍缩，炸伤身边敌人','a','在敌人最多的地方开一个黑洞，吸住并绞杀敌人'],
 ['s2','S','毒雾星云','走过的地方留下 8 秒毒雾',null,'站在毒雾里杀 15 个敌人：毒雾被内力逼散，反毒它 5 秒','p','走过的地方留下毒雾，毒伤敌人'],
 ['s3','S','群星投影','召出 3 个投影，死后 15 秒重生',null,'7 秒内打掉全部 3 个投影：它眩晕 3 秒，投影不再重生','a','召出三道星影，各自追着敌人砍 6 秒'],
 ['s4','S','轨道打击','每 15 秒三发轨道炮，预警圈 1.5 秒后落下',null,'把它引进轨道炮的落点 2 次：卫星失联，打它自己','a','三发轨道炮砸向最强的敌人'],
 ['s5','S','熔核地脉','地上不断裂开岩浆缝；场上有 5 个地脉核心',null,'打碎 5 个地脉核心：岩浆倒灌，烫掉它 10% 生命','a','在敌人脚下裂开一片岩浆'],
 ['s6','S','寒潮冻土','每 20 秒来一次寒潮，站着不动超过 2 秒会被冻住',null,'寒潮期间打碎它身边 5 根冰柱：寒潮反冻它 3 秒','a','寒潮席卷全场，冻住所有小怪 3 秒'],
 ['s7','S','雷霆审判','你打出暴击时，天上落雷追着你劈',null,'连续躲开 9 道雷：雷引过载，劈回它自己','p','暴击时引下一道天雷'],
 ['s8','S','狂潮再生','每秒回 2% 生命，受伤后停 3 秒',null,'让它中毒或流血累计 6 秒：回血反转成掉血','p','3 秒没受伤后，每秒回 2% 生命'],
 ['s9','S','战争号角','每 20 秒吹号：全场敌人更快更痛 8 秒',null,'它吹号时（2.5 秒内）打中它 8 下：号角断，全场小怪恐惧 3 秒','a','8 秒内伤害、移速 +40%'],
 ['s10','S','相位闪烁','每 6 秒闪到你背后砍一刀，闪之前有残影',null,'看到残影后回身打中它，累计 5 次：它卡在相位里 4 秒','a','连闪五个敌人身后，各砍一刀'],
 ['s11','S','能量吞噬','每 12 秒摆出吞噬姿态，吸收伤害后放巨型反击',null,'吞噬姿态时贴身打中它，累计 3 次：吞噬口炸裂','a','吞掉全场敌人弹幕，化成剑气打回去'],
 ['s12','S','星环轨道','6 颗卫星绕身旋转，碰到重伤，可以打碎',null,'打碎全部 6 颗卫星：碎片射回它身上','p','4 颗卫星绕身旋转，碰到敌人就伤'],
 ['s13','S','威压光环','光环里你伤害 -30%，每 10 秒被吓退 1 秒',null,'贴在光环里累计 12 秒：气势反压回去，它被吓退 3 秒，光环散去','p','身边敌人受到伤害 +20%'],
 ['s14','S','巢母产卵','每 8 秒产 3 枚卵，5 秒后孵出护卫',null,'孵化前打碎卵：每碎一枚，它自己掉 2% 生命','a','让身边 8 个小怪倒戈替你打 8 秒'],
 ['s15','S','伤害回响','它打出的伤害 3 秒后再结算 30%',null,'3 秒内打中它 12 下：回响反过来打在它身上','p','伤害 +15%（回响）']];
const TAL={};for(const r of TAL_RAW){TAL[r[0]]={id:r[0],t:r[1],n:r[2],d:r[3],leg:r[4],br:r[5],k:r[6],pd:r[7]};}
const TCOL={C:['#8a8a96','#2a2a30'],B:['#5ad070','#0e2a14'],A:['#4aa0ff','#0a1a3a'],S:['#b070ff','#1e0a3a'],SS:['#ffb030','#3a2000'],SSS:['#ff3a3a','#3a0606'],X:['#ffd060','#000000']};
const TNEED={C:20,B:30,A:45,S:60,SS:80,SSS:100};
const TBAN=[['xi2','s1'],['s13','a13'],['c19','jin']];
// 首领 / 宿敌的本命天赋（顶格那一个）
const TTOP={jianhun:'a8',queen:'a10',capt:'a11',gesa:'s9',flame:'s5',zero:'s4',
  ting:'a12',lan:'a13',ying:'a11',xue:'a10',lie:'a6',gui:'fsh',
  mujia:'s13',yisela:'s3',chixiao:'s10',yan:'s15',kalong:'s11',ling:'s1'};
function tByTier(t){return TAL_RAW.filter(r=>r[1]===t).map(r=>r[0]);}
function tRole(e){const b=battle;return e===b.boss?'boss':e.rival?'rival':'elite';}
function tSpec(e){const b=battle,a=A2()?2:1,role=tRole(e);
  let s=a===2?{boss:['S','A','A','A','A','B'],rival:['S','A','A','A','B'],elite:['A','B','B']}[role]:{boss:['A','B','B','B','C'],rival:['A','B','B','C'],elite:['B','C','C']}[role];s=s.slice();
  const x=typeof xm==='function'?xm():0,early=a===1?b.floor<=5:b.floor<=20;
  if(role==='elite'){if(early)s.pop();if(x===0&&s.length>1)s.pop();}
  for(let i=0;i<Math.floor(x/2);i++)s.push(a===2?'B':'C');
  return s;}
function tTopId(e){const b=battle;if(e===b.boss)return e.bx||(e.boss2?'gesa':'jianhun');if(e.rival&&run.rv)return run.rv.ids?run.rv.ids[run.rv.cur??run.rv.n]:run.rv.id;return null;}
function tPick(e){const spec=tSpec(e),got=[],b=battle;const top=TTOP[tTopId(e)];
  const taken=new Set();for(const o of b.enemies)if(o!==e&&!o.dead&&o.tal&&o===b.elite)o.tal.forEach(k=>taken.add(k));
  const ok=k=>!got.includes(k)&&!taken.has(k)&&!TBAN.some(([p,q])=>(k===p&&got.includes(q))||(k===q&&got.includes(p)))&&!(k==='fsh'&&!(e.cfg&&e.cfg.ab));
  for(const t of spec){if(top&&TAL[top]&&TAL[top].t===t&&!got.includes(top)){got.push(top);continue;}const pool=shuffle(tByTier(t).filter(ok));if(pool.length)got.push(pool[0]);}
  return got;}
// 取代 v34 的按层数加增益：保留按层数加血加伤，增益改成按档位抽天赋
pwApply=function(e){const b=battle,f=b.floor||1;e._pw=1;
  const k=Math.max(0,f-3),isB=e===b.boss,hm=isB?1+.03*k:1+.05*k+.0015*k*k,dm=1+.025*k;
  e.hp*=hm;e.maxHp*=hm;e.dmg*=dm;if(e.adm)e.adm*=dm;e.spd*=1+.006*k;
  if(isB){const r=A2()?.9:.85;e.hp*=r;e.maxHp*=r;}// 天赋本身已加难度，首领底血略降
  const ks=tPick(e);tApply(e,ks);};
function tApply(e,ks){const b=battle;e.tal=ks;e.tBroke={};e.tFail={};e.tSince={};e.afx=e.afx||[];if(e.zhT==null)e.zhT=4;
  for(const k of ks){const T=TAL[k];if(T.leg&&!e.afx.includes(T.leg))e.afx.push(T.leg);}
  if(ks.includes('jia'))e.armor=(e.armor||1)*.75;
  if(ks.includes('jin')){e.jinT=0;e.jinS=0;}
  e.danT=3;e.yingT=6;e.nuS=0;e.born2=b.time;
  const nS=ks.filter(k=>['S','SS','SSS','X'].includes(TAL[k].t)).length;
  let hm=Math.pow(.92,nS);if(ks.includes('c5'))hm*=1.3;if(ks.includes('c10')){hm*=1.2;e.sc=(e.sc||1)*1.3;}
  e.hp*=hm;e.maxHp*=hm;
  if(ks.includes('c6')){e.dmg*=1.2;if(e.adm)e.adm*=1.2;}
  if(ks.includes('c18')){e.dmg*=1.3;if(e.adm)e.adm*=1.3;e.c18=1;}
  if(ks.includes('c7'))e.spd*=1.15;if(ks.includes('b14'))e.spd*=1.3;
  if(ks.includes('a14'))e.immK=pick(['poT','blT','chT']);
  if(ks.includes('c19'))e.c19=1;
  e.hpMark=1;
  const who={boss:'首领',rival:'宿敌',elite:e.champ&&e!==b.elite?'异种':'精英'}[tRole(e)];
  const top=ks.slice().sort((p,q)=>'XSSSSSABC'.indexOf(TAL[p].t)-'XSSSSSABC'.indexOf(TAL[q].t))[0];
  setTimeout(()=>{if(battle===b&&!e.dead&&top){note(`${who}天赋 · ${ks.map(x=>`${TAL[x].t} ${TAL[x].n}`).join(' · ')}`,TCOL[TAL[top].t][0]);
    for(const x of ks)if(TAL[x].br){const tt=TAL[x];setTimeout(()=>{if(battle===b&&!e.dead)note(`破法 · ${tt.n}：${tt.br}`,TCOL.S[0]);},2400);}}},1400);
  if(ks.includes('s3'))tProj(e);if(ks.includes('s5'))tCores(e);if(ks.includes('s12'))tSats(e);}
// 原来的精英词缀不再单独加，统一走天赋
giveAfx=function(){};

// ---------- 小工具 ----------
const tHas=(e,k)=>!!(e&&e.tal&&e.tal.includes(k)&&!(e.tBroke&&e.tBroke[k]));
function tStun(e,t){e.stunT=Math.max(e.stunT||0,t);e.stun=Math.max(e.stun||0,t);e.busy=Math.max(e.busy||0,t);}
function tZone(o){const b=battle;b.tz=b.tz||[];o.t=0;o.life=o.life||0;b.tz.push(o);return o;}
function tTier(k){return TCOL[TAL[k].t][0];}
function tMul(e,k){return 1.5*Math.max(.55,Math.pow(.85,(e.tFail&&e.tFail[k])||0));}
function tBreak(e,k,line){const b=battle;if(!e.tBroke||e.tBroke[k])return;e.tBroke[k]=1;e.tBrkT=e.tBrkT||{};e.tBrkT[k]=b.time;tStun(e,2);
  const cr=Math.round(30+DF(b.floor)*5);b.crystals+=cr;b.ult=(b.ult||0)+(run.ultNeed||100)*.2;run.ultClock=(run.ultClock||0)+ULT_CD*.2;
  stampFx('破 · '+TAL[k].n);shake(16);sfx('boom');puff(e.x,e.y,40,'#ffffff',320,4,.6);
  note(`破了 ${TAL[k].n}！+${cr} 晶石，偷天换日充能 +20%`,'#ffe08a');if(line)setTimeout(()=>{if(battle===b)council(e.title||e.name||'强敌',line);},500);
  dm(['【全场】破了！！','【赌坊】三阶又破一个天赋','【五阶】这不可能','【禾星】大哥威武！','【光翼】把录像给我'],4);try{lifeInc('tbreak');}catch(_){}}
function tMini(e,type,sk,hpK,sc,props){const b=battle,m=spawnEnemy(type,e.x,e.y);m.sk=sk;m.tr=null;m.armor=null;m.hp=m.maxHp=Math.max(10,Math.round(e.maxHp*hpK));m.sc=sc;m.spd=0;m.xp=3;m.born=b.time;m.tOwn=e;Object.assign(m,props||{});return m;}
function tAoE(x,y,R,d,col,big){const b=battle;let n=0;for(const o of b.enemies)if(!o.dead&&!(o.charmT>0)&&Math.hypot(o.x-x,(o.y-y)/.8)<R){CUR_SK='talent';try{rawDmg(o,d*(o.big?1.2:1),col);}finally{CUR_SK=null;}n++;}
  b.flashes.push({x,y,r:R,col,life:.22,max:.22});puff(x,y,big?30:14,col,R*.9,3,.4);return n;}
function tPD(){const b=battle;return (36+9*DF(b?b.floor:1))*S.dmg;}
function tCluster(){const b=battle,p=player;let best=null,bn=-1;for(const e of b.enemies){if(e.dead||e.charmT>0)continue;if(Math.hypot(e.x-p.x,e.y-p.y)>560)continue;let n=0;for(const o of b.enemies)if(!o.dead&&Math.abs(o.x-e.x)<130&&Math.abs(o.y-e.y)<130)n++;if(n>bn){bn=n;best=e;}}return best||{x:p.x+rand(-120,120),y:p.y+rand(-90,90)};}
function tCtl(t){const p=player,b=battle;if(run.teq==='mian'&&b.tOn||run.teq==='b13'&&b.tOn)return 0;if(run.teq==='c17'&&b.tOn)t*=.5;
  p._ctl=(p._ctl||[]).filter(x=>b.time-x<10);const n=p._ctl.length;p._ctl.push(b.time);return n===0?t:n===1?t/2:0;}

// ---------- S 档的场上零件 ----------
function tProj(e){e.projs=[];for(let i=0;i<3;i++){const c={...e.cfg};const m=mkChampLike(c,Math.round(e.maxHp*.08),e.x+rand(-120,120),e.y+rand(-90,90),{dmg:e.dmg*.6,adm:(e.adm||18)*.6,noChest:true,name:'星影投影',sc:(e.sc||c.sc||1)*.8,_pw:1,xp:4,tOwn:e,proj:1,tal:[]});battle.enemies.push(m);e.projs.push(m);}e.projDie=[];}
function tCores(e){const b=battle;for(let i=0;i<5;i++){const a=i/5*6.28+rand(0,1),R=rand(300,420);const m=tMini(e,'shell','m_lava',.05,2,{x:e.x+Math.cos(a)*R,y:e.y+Math.sin(a)*R*.7,core:1,dmg:4});}note('场上有 5 个地脉核心（发红的岩块）','#b070ff');}
function tSats(e){e.sats=[];for(let i=0;i<6;i++){const m=tMini(e,'spitter','m_wisp',.04,1.4,{sat:1,sa:i/6*6.28,dmg:(e.adm||20)*.7,shootT:999});e.sats.push(m);}}

// ---------- 敌人天赋：每帧 ----------
function tEnemyUpd(e,dt){const b=battle,p=player,D=(e.adm||e.dmg||16)*1.25,dPl=Math.hypot(p.x-e.x,p.y-e.y);
  if(e.c18&&b.time-e.born2>10){e.c18=0;e.dmg/=1.3;if(e.adm)e.adm/=1.3;}
  if(tHas(e,'c9')||tHas(e,'a6')&&e.hp<e.maxHp*.3){const k=tHas(e,'a6')&&e.hp<e.maxHp*.3?.6:.15;if(e.actT!=null)e.actT-=dt*k;if(e.patT!=null)e.patT-=dt*k;}
  if(tHas(e,'a6')&&!e.a6On&&e.hp<e.maxHp*.3){e.a6On=1;e.spd*=1.6;e.sc=(e.sc||1)*1.2;e.dmg*=1.3;if(e.adm)e.adm*=1.3;msg((e.title||'强敌')+'濒死狂暴！',2,true);}
  if(tHas(e,'c11'))e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.005*dt);
  if(tHas(e,'c15')&&e.poT>0)e.poT-=dt;if(tHas(e,'c16')&&e.blT>0)e.blT-=dt;
  if(tHas(e,'c17')){for(const q of ['stunT','chT','frozenT','confT','fearT'])if(e[q]>0)e[q]-=dt;}
  if(e.immK&&e[e.immK]>0)e[e.immK]=0;
  if(tHas(e,'b13')){e.kbx=e.kby=0;}
  if(tHas(e,'b11')&&!e.b11&&e.hp<e.maxHp*.5){e.b11=1;e.hp+=e.maxHp*.2;puff(e.x,e.y,20,'#5ad070',200,3,.5);msg('急救针剂！',1.5);}
  // 周期型招式
  const T=(key,cd,first)=>{cd*=.8;e['_'+key]=(e['_'+key]??(first??cd*.5))-dt;if(e['_'+key]<=0){e['_'+key]=cd;return true;}return false;};
  if(tHas(e,'b7')&&T('b7',8)){const l=dPl||1;e._dsh={t:.28,dx:(p.x-e.x)/l,dy:(p.y-e.y)/l};}
  if(e._dsh){e._dsh.t-=dt;e.x+=e._dsh.dx*720*dt;e.y+=e._dsh.dy*720*dt;if(e._dsh.t<=0)e._dsh=null;}
  if(tHas(e,'b8')&&T('b8',7)){for(let i=0;i<12;i++){const g=i/12*6.28;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(g)*180,vy:Math.sin(g)*180,r:6,dmg:D*.6,life:4,cb:tTier('b8')});}}
  if(tHas(e,'b9')&&T('b9',6))tZone({x:p.x,y:p.y,r:52,warn:1,col:tTier('b9'),dmg:D*.9,own:e,kind:'spike'});
  if(tHas(e,'b15')&&T('b15',9)){const g=rand(0,6.28),r=rand(0,60);tZone({x:p.x+Math.cos(g)*r+p.vx*.4,y:p.y+Math.sin(g)*r+p.vy*.4,r:82,warn:1.2,col:tTier('b15'),dmg:D*1.1,own:e,kind:'nade'});}
  if(tHas(e,'b16')&&Math.hypot(e.vx||0,e.vy||0)>15&&T('b16',.45,.2))tZone({x:e.x,y:e.y+6,r:34,warn:0,life:4,col:'#7ac060',slow:.45,own:e,kind:'slime'});
  if(tHas(e,'b17')&&T('b17',15)){b.tauntE=e;b.tauntT=b.time+4;note('嘲讽！4 秒内你的武功只打它','#5ad070');}
  if(tHas(e,'b18')&&T('b18',4)){const g=Math.atan2(p.y-e.y,p.x-e.x);for(const o of [-.09,.09])b.ebul.push({x:e.x,y:e.y-14,vx:Math.cos(g+o)*260,vy:Math.sin(g+o)*260,r:6,dmg:D*.55,life:3,cb:tTier('b18')});}
  if(tHas(e,'b20')&&T('b20',12)){for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-e.x,o.y-e.y)<520){o.x=lerp(o.x,e.x,.45);o.y=lerp(o.y,e.y,.45);}puff(e.x,e.y,16,tTier('b20'),260,3,.4);}
  if(tHas(e,'b10')){for(const g of b.gems)if(!g.fly&&g.k!=='cry'&&Math.hypot(g.x-e.x,g.y-e.y)<220){g.x=lerp(g.x,e.x,dt*3);g.y=lerp(g.y,e.y,dt*3);if(Math.hypot(g.x-e.x,g.y-e.y)<20){e.gold=(e.gold||0)+g.v;g.v=0;g.dead=1;}}b.gems=b.gems.filter(g=>!g.dead);}
  if(tHas(e,'a8')){const s=Math.floor((1-e.hp/e.maxHp)/.2);if(s>(e.a8n||0)){e.a8n=s;for(let i=0;i<2;i++){const m=spawnEnemy('shell',e.x+(i?50:-50),e.y);m.hp*=3;m.maxHp*=3;m.sc=1.25;m.dmg*=1.3;m.born=b.time;}note('护卫呼叫！','#4aa0ff');}}
  if(tHas(e,'a9')&&T('a9',15,3)){e.jinS=Math.max(e.jinS||0,e.maxHp*.12);puff(e.x,e.y,14,'#4aa0ff',200,3,.5);}
  if(tHas(e,'a11')&&T('a11',6)){const g0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<4;i++){const g=g0+(i-1.5)*.55;b.ebul.push({x:e.x,y:e.y-20,vx:Math.cos(g)*140,vy:Math.sin(g)*140,r:7,dmg:D*.6,life:4.5,home:1,cb:tTier('a11')});}}
  if(tHas(e,'a12')){if(!e._chg&&T('a12',10)){const g=Math.atan2(p.y-e.y,p.x-e.x);e._chg={t:0,g};}
    if(e._chg){const c=e._chg;c.t+=dt;if(c.t<.9){e.vx*=.8;e.vy*=.8;}else if(c.t<1.5){e.x+=Math.cos(c.g)*760*dt;e.y+=Math.sin(c.g)*760*dt;if(!c.hit&&Math.hypot(p.x-e.x,p.y-e.y)<e.r*(e.sc||1)*.6+30&&!(p.dashT>0)){c.hit=1;hurt(D*1.1);}
      if((c.tr=(c.tr||0)-dt)<=0){c.tr=.07;tZone({x:e.x,y:e.y+8,r:30,warn:0,life:2,col:tTier('a12'),dmg:D*.4,own:e,kind:'trail'});}}else e._chg=null;}}
  if(tHas(e,'a13')&&dPl<210&&!(p.dashT>0)&&!(b.tOn&&['mian','b13'].includes(run.teq))){p.x-=(p.vx||0)*dt*.3;p.y-=(p.vy||0)*dt*.3;}
  if(tHas(e,'a17')&&T('a17',7)){const g0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=-2;i<=2;i++){const g=g0+i*.35;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(g)*170,vy:Math.sin(g)*170,r:7,dmg:D*.5,life:3.5,splitT:1.1,cb:tTier('a17')});}}
  // S 档
  if(tHas(e,'s1')&&tQ(e,'s1',12)){const c=tCluster(),g=rand(0,6.28);const h=tMini(e,'spitter','m_eye',.04,2.2,{x:p.x+Math.cos(g)*170,y:p.y+Math.sin(g)*130,hole:6,shootT:999,dmg:0});note('引力奇点！往黑洞核心里打','#b070ff');e.holeE=h;e.holeHits=0;}
  if(tHas(e,'s2')&&Math.hypot(e.vx||0,e.vy||0)>10&&T('s2',.5,.2))tZone({x:e.x,y:e.y+6,r:46,warn:0,life:8,col:'#70d040',dmg:D*.25,tick:.5,own:e,kind:'fog'});
  if(tHas(e,'s3')&&e.projs){const alive=e.projs.filter(m=>!m.dead);const dead=e.projs.filter(m=>m.dead&&!m._dT);for(const m of dead)m._dT=b.time;
    if(alive.length===0&&e.projs.length&&!e.tBroke.s3){const first=Math.min(...e.projs.map(m=>m._dT||b.time));if(b.time-first<10/tMul(e,'s3')){tBreak(e,'s3','……星影全散了？');tStun(e,3);}
      else if(b.time-Math.max(...e.projs.map(m=>m._dT||0))>15){e.tFail.s3=(e.tFail.s3||0)+1;tProj(e);}}}
  if(tHas(e,'s4')&&tQ(e,'s4',15)){for(let i=0;i<3;i++){const g=rand(0,6.28),r=i?rand(70,170):0;tZone({x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:92,warn:1.5,col:tTier('s4'),dmg:S.maxHp*.22,own:e,kind:'orbit'});}note('轨道打击！把它引到落点里','#b070ff');}
  if(tHas(e,'s5')&&T('s5',4.5)){const g=rand(0,6.28),r=rand(60,200);tZone({x:p.x+Math.cos(g)*r,y:p.y+Math.sin(g)*r,r:58,warn:1,life:9,col:'#ff5a10',dmg:D*.35,tick:.5,own:e,kind:'lava'});}
  if(tHas(e,'s5')&&!e.tBroke.s5&&!b.enemies.some(o=>o.core&&o.tOwn===e&&!o.dead)){tBreak(e,'s5','地脉……倒灌了？');e.hp-=e.maxHp*.1;addNum(e.x,e.y-e.r-10,Math.round(e.maxHp*.1),true);}
  if(tHas(e,'s6')&&tQ(e,'s6',20)){b.coldT=b.time+6;e.pillars=[];for(let i=0;i<5;i++){const g=i/5*6.28+rand(0,1);e.pillars.push(tMini(e,'shell','m_frost',.02,1.6,{x:e.x+Math.cos(g)*150,y:e.y+Math.sin(g)*110,pillar:1,dmg:0}));}note('寒潮来了！别站着不动，打碎它身边的冰柱','#9fe0ff');}
  if(e.pillars&&e.pillars.length&&e.pillars.every(m=>m.dead)){const ok=b.coldT>b.time;e.pillars=[];if(ok&&tHas(e,'s6')){tBreak(e,'s6','寒潮……冻住了我？');tStun(e,3);}}
  if(tHas(e,'s8')){const st=e.poT>0||e.blT>0;if(st){e.s8a=(e.s8a||0)+dt;if(e.s8a>=4*tMul(e,'s8'))tBreak(e,'s8','血……止不住？');}else if(b.time-(e._lh||-9)>3)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.02*dt);}
  if(tHas(e,'s9')){if(!e.horn&&tQ(e,'s9',20)){e.horn={t:0,hits:0};note('它在吹战争号角！趁现在打它','#b070ff');}
    if(e.horn){e.horn.t+=dt;if(e.horn.hits>=Math.ceil(5.3*tMul(e,'s9'))){e.horn=null;tBreak(e,'s9','号角……断了？');for(const o of b.enemies)if(!o.dead&&!o.big)o.fearT=3;}
      else if(e.horn.t>=2.5){e.horn=null;e.tFail.s9=(e.tFail.s9||0)+1;b.warT=b.time+8;for(const o of b.enemies)if(!o.dead&&!o.big&&!(o._war>b.time)){o._war=b.time+8;o._wsp=o.spd;o.spd*=1.4;o.dmg*=1.4;}msg('战争号角！敌人更快更痛',2,true);}}}
  if(tHas(e,'s10')){if(!e.blink&&tQ(e,'s10',6,1)){const g=Math.atan2(p.vy||0.01,p.vx||1)+Math.PI;e.blink={t:0,x:p.x+Math.cos(g)*90,y:p.y+Math.sin(g)*70};}
    if(e.blink){const k=e.blink;k.t+=dt;if(k.t>=.45&&!k.done){k.done=1;puff(e.x,e.y,16,'#b070ff',200,3,.4);e.x=k.x;e.y=k.y;puff(e.x,e.y,16,'#b070ff',200,3,.4);if(Math.hypot(p.x-e.x,p.y-e.y)<95&&!(p.dashT>0))hurt(D*1.1);k.hitBy=0;}
      if(k.done&&k.t>1.6){if(k.hitBy){e.s10n=(e.s10n||0)+1;if(e.s10n>=Math.max(1,Math.round(3.4*tMul(e,'s10')))){tBreak(e,'s10','相位……卡住了？');tStun(e,4);}}else e.tFail.s10=(e.tFail.s10||0)+.34;e.blink=null;}}}
  if(tHas(e,'s11')){if(!e.eat&&tQ(e,'s11',12)){e.eat={t:0,n:0};note('它摆出吞噬姿态！贴身打断它','#b070ff');}
    if(e.eat){e.eat.t+=dt;if(e.eat.t>3){const n=14+Math.min(16,e.eat.n);for(let i=0;i<n;i++){const g=i/n*6.28;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(g)*200,vy:Math.sin(g)*200,r:9,dmg:D*.8,life:4,cb:'#b070ff'});}shake(10);e.eat=null;}}}
  if(tHas(e,'s12')&&e.sats){e.sa2=(e.sa2||0)+dt*1.6;let alive=0;e.sats.forEach((m,i)=>{if(m.dead)return;alive++;const g=e.sa2+i/6*6.28;m.x=e.x+Math.cos(g)*150;m.y=e.y+Math.sin(g)*110;m.vx=m.vy=0;m.kbx=m.kby=0;});
    if(!alive){tBreak(e,'s12','卫星……全碎了？');for(let i=0;i<6;i++)setTimeout(()=>{if(battle===b&&!e.dead){e.hp-=e.maxHp*.03;e.flash=.2;addNum(e.x,e.y-e.r,Math.round(e.maxHp*.03),true);}},i*120);}}
  if(tHas(e,'s13')){const inA=dPl<230;if(inA){e.s13in=(e.s13in||0)+dt;if(e.s13in>=8*tMul(e,'s13')){tBreak(e,'s13','……我被一个三阶吓退了？');e.fearT=3;e.busy=3;}}
    if(T('s13',10,6)&&inA&&!e.tBroke.s13){const t=tCtl(1);if(t>0){p._push={t,x:p.x-e.x,y:p.y-e.y};msg('威压！被吓退了',1.2);}}}
  if(tHas(e,'s14')&&T('s14',8,4)){for(let i=0;i<3;i++){const g=rand(0,6.28);tMini(e,'shell','m_larva',.02,1.8,{x:e.x+Math.cos(g)*90,y:e.y+Math.sin(g)*70,egg:b.time+5,dmg:0});}}
  if(tHas(e,'s15')){e.s15h=(e.s15h||[]).filter(t=>b.time-t<3);if(e.s15h.length>=Math.ceil(8*tMul(e,'s15'))){tBreak(e,'s15','回响……打在我身上？');e.hp-=e.maxHp*.06;}}
  if(tHas(e,'a16')&&e.a16n>0){} }
// 大招排队：S 档以上主动天赋，全场两次之间至少隔 6 秒
function tQ(e,k,cd,first){const b=battle;e.tq=e.tq||{};cd*=.85;if(e.tq[k]==null)e.tq[k]=first!=null?first:cd*.6;e.tq[k]-=1/60;if(e.tq[k]>0)return false;
  if(b.time-(b.tqLast||-99)<6)return false;b.tqLast=b.time;e.tq[k]=cd;return true;}
function tUpdAll(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;b.hz=b.hz||[];
  for(const e of b.enemies){if(e.dead)continue;
    if(e.tal&&e.tal.length)try{tEnemyUpd(e,dt);}catch(err){console.error(err);}
    if(e.hole){e.hole-=dt;const ow=e.tOwn;for(const g of b.gems)if(!g.fly&&Math.hypot(g.x-e.x,g.y-e.y)<320){g.x=lerp(g.x,e.x,dt*2);g.y=lerp(g.y,e.y,dt*2);}
      const d=Math.hypot(p.x-e.x,p.y-e.y);if(d<330&&d>20&&!(p.dashT>0)&&!(b.tOn&&['mian','b13'].includes(run.teq))){p.x+=(e.x-p.x)/d*150*dt;p.y+=(e.y-p.y)/d*150*dt;}
      if(d<40&&(e._hd=(e._hd||0)-dt)<=0){e._hd=.5;hurt(((ow&&ow.adm)||20)*.5);}
      if((e._hits||0)>=Math.ceil(10*tMul(ow||e,'s1'))){if(ow&&!ow.dead)tBreak(ow,'s1','奇点……塌了？');tAoE(e.x,e.y,240,tPD()*2,'#b070ff',true);killEnemy(e,true);continue;}
      if(e.hole<=0){if(ow&&ow.tFail)ow.tFail.s1=(ow.tFail.s1||0)+1;killEnemy(e,true);continue;}}
    if(e.egg&&b.time>=e.egg){killEnemy(e,true);for(let i=0;i<2;i++){const m=spawnEnemy('shell',e.x+rand(-30,30),e.y+rand(-30,30));m.hp*=4;m.maxHp*=4;m.sc=1.3;m.dmg*=1.4;m.born=b.time;}}
    if(e._war&&b.time>e._war){e._war=0;e.spd=e._wsp||e.spd;e.dmg/=1.4;}}
  // 自己的预警区域
  const Z=b.tz||[];for(const z of Z){z.t+=dt;const inZ=Math.hypot(p.x-z.x,(p.y-z.y)/.75)<z.r;
    if(z.t>=z.warn&&!z.land){z.land=1;if(z.dmg&&z.warn>0){if(inZ&&!(p.dashT>0))hurt(z.dmg);else if(z.kind==='orbit'||z.kind==='bolt')z.dodged=1;
        if(z.kind==='orbit'&&z.own&&!z.own.dead&&Math.hypot(z.own.x-z.x,(z.own.y-z.y)/.75)<z.r+z.own.r){z.own.hp-=z.own.maxHp*.04;z.own.s4n=(z.own.s4n||0)+1;if(z.own.s4n>=2)tBreak(z.own,'s4','卫星……打到我了？');}
        if(z.kind==='bolt'&&z.own){const o=z.own;if(inZ)o.s7n=0;else{o.s7n=(o.s7n||0)+1;if(o.s7n>=Math.ceil(6*tMul(o,'s7'))&&!o.dead){tBreak(o,'s7','雷……劈回来了？');o.hp-=o.maxHp*.08;}}}
        b.flashes.push({x:z.x,y:z.y,r:z.r*1.3,col:z.col,life:.2,max:.2});puff(z.x,z.y,14,z.col,z.r*2,3,.4);if(z.kind==='orbit'||z.kind==='nade')shake(8);}
      if(z.pdmg){for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-z.x,(o.y-z.y)/.75)<z.r){CUR_SK='talent';try{rawDmg(o,z.pdmg,z.col);}finally{CUR_SK=null;}}}}
    if(z.land&&z.life>0){if(z.tick&&inZ&&!(p.dashT>0)&&z.dmg&&(z._tk=(z._tk||0)-dt)<=0){z._tk=z.tick;hurt(z.dmg);}
      if(z.slow&&inZ&&!(b.tOn&&['mian','b13'].includes(run.teq))){p.x-=(p.vx||0)*dt*z.slow;p.y-=(p.vy||0)*dt*z.slow;}
      if(z.pslow)for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-z.x,(o.y-z.y)/.75)<z.r)o.slowT=Math.max(o.slowT||0,.4);
      if(z.ppoi&&(z._pk=(z._pk||0)-dt)<=0){z._pk=.5;for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-z.x,(o.y-z.y)/.75)<z.r){CUR_SK='talent';try{rawDmg(o,z.ppoi,'#70d040');}finally{CUR_SK=null;}}}}}
  b.tz=Z.filter(z=>z.t<z.warn+Math.max(.25,z.life));
  // 毒雾：在雾里杀敌计数
  b.inFog=Z.some(z=>z.kind==='fog'&&Math.hypot(p.x-z.x,(p.y-z.y)/.75)<z.r);
  // 寒潮：站着不动 2 秒被冻住
  if(b.coldT>b.time){const mv=Math.hypot(p.vx||0,p.vy||0)>25||p.dashT>0;p._still=mv?0:(p._still||0)+dt;if(p._still>2){p._still=0;const t=tCtl(1.2);if(t>0){p._frz={t,x:p.x,y:p.y};msg('被冻住了！',1.2,true);}}}
  if(p._frz){p._frz.t-=dt;p.x=p._frz.x;p.y=p._frz.y;if(p._frz.t<=0)p._frz=null;}
  if(p._push){p._push.t-=dt;const l=Math.hypot(p._push.x,p._push.y)||1;p.x+=p._push.x/l*230*dt;p.y+=p._push.y/l*230*dt;if(p._push.t<=0)p._push=null;}
  if(p._poi>0){p._poi-=dt;if((p._pk=(p._pk||0)-dt)<=0){p._pk=.5;hurtRaw(Math.max(1,Math.round(S.maxHp*.008)));}}
  // 弹幕：分裂、追踪（追踪已在 v37 处理）
  const add=[];for(const bl of b.ebul)if(bl.splitT!=null&&bl.life>0){bl.splitT-=dt;if(bl.splitT<=0){bl.splitT=null;const g=Math.atan2(bl.vy,bl.vx),v=Math.hypot(bl.vx,bl.vy);for(const o of [-.5,.5])add.push({x:bl.x,y:bl.y,vx:Math.cos(g+o)*v,vy:Math.sin(g+o)*v,r:bl.r*.8,dmg:bl.dmg*.7,life:2,cb:bl.cb});}}
  b.ebul.push(...add);
  if(b.tauntT&&b.time>b.tauntT){b.tauntT=0;b.tauntE=null;}
  tPlayerUpd(dt);}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{tUpdAll(dt);}catch(err){console.error(err);}};}
// 嘲讽：武功只找它
{const _n=nearest;nearest=function(x,y,maxd,skip){const b=battle,e=b&&b.tauntE;if(e&&!e.dead&&b.tauntT>b.time&&Math.hypot(e.x-x,e.y-y)<maxd*1.4)return e;return _n.apply(this,arguments);};}

// ---------- 伤害结算：敌人天赋 ----------
function tDmgMul(e){const b=battle,p=player;let m=1;
  if(e.c19){e.c19=0;addNum(e.x,e.y-e.r-20,'警觉',true);return 0;}
  if(tHas(e,'b12')&&Math.random()<.2&&b.time-(e._b12||-9)>.4){e._b12=b.time;addNum(e.x,e.y-e.r-20,'闪',true);return 0;}
  if(tHas(e,'c8'))m*=.9;
  if(e.eat){m*=.3;e.eat.n++;if(Math.hypot(p.x-e.x,p.y-e.y)<170&&b.time-(e.eat.lastI||-9)>.6){e.eat.lastI=b.time;e.s11n=(e.s11n||0)+1;e.eat=null;tStun(e,1);msg('打断了吞噬！',1.2);if(e.s11n>=3)tBreak(e,'s11','吞噬口……炸了？');}}
  for(const o of b.enemies)if(tHas(o,'s13')&&!o.dead&&Math.hypot(p.x-o.x,p.y-o.y)<230){m*=.7;break;}
  if(b.tOn&&run.teq==='a15'&&e.hp<e.maxHp*.3)m*=1.5;
  if(b.tOn&&run.teq==='s13'&&Math.hypot(p.x-e.x,p.y-e.y)<230)m*=1.2;
  if(b.tauntBuff>b.time)m*=1.3;
  return m;}
function tAfterHit(e,lost){const b=battle,p=player;if(lost<=0)return;e._hits=(e._hits||0)+1;e._lh=b.time;
  if(e.horn)e.horn.hits++;if(e.blink&&e.blink.done)e.blink.hitBy=1;if(e.s15h)e.s15h.push(b.time);else if(tHas(e,'s15'))e.s15h=[b.time];
  if(tHas(e,'a7')){e.a7n=(e.a7n||0)+1;if(e.a7n>=20){e.a7n=0;for(let i=0;i<14;i++){const g=i/14*6.28;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(g)*190,vy:Math.sin(g)*190,r:6,dmg:(e.adm||16)*.5,life:3.5,cb:tTier('a7')});}}}
  const near=Math.hypot(p.x-e.x,p.y-e.y)<140;
  if(tHas(e,'a10')&&near&&b.time-(e._a10||-9)>1.2){e._a10=b.time;p._poi=Math.max(p._poi||0,3);}
  if(tHas(e,'b19')&&near&&b.time-(e._b19||-9)>.5){e._b19=b.time;hurtRaw(Math.max(1,Math.round(Math.min(lost*.1,S.maxHp*.04))));}
  if(tHas(e,'s7')&&b.time-(e._s7||-9)>2.5&&Math.random()<Math.max(.15,S.crit)){e._s7=b.time;for(let i=0;i<3;i++)setTimeout(()=>{if(battle!==b||e.dead)return;tZone({x:player.x+rand(-30,30),y:player.y+rand(-30,30),r:48,warn:.9,col:tTier('s7'),dmg:(e.adm||18)*.8,own:e,kind:'bolt'});},i*350);}
  if(b.tOn&&run.teq==='xi')healAmt(Math.min(lost*.02,S.maxHp*.01));
  if(b.tOn&&run.teq==='s7'&&b.time-(b._ps7||-9)>1.2&&Math.random()<S.crit){b._ps7=b.time;tAoE(e.x,e.y,90,tPD()*1.2,'#9fd8ff');}}
function healAmt(v){run.hp=Math.min(S.maxHp,run.hp+v);}
function tWrapDmg(fn){return function(e,d,...r){if(!e||e.dead)return fn.call(this,e,d,...r);const m=tDmgMul(e);if(m===0)return;const h0=e.hp;const out=fn.call(this,e,d*m,...r);tAfterHit(e,h0-e.hp);return out;};}
dmgEnemy=tWrapDmg(dmgEnemy);rawDmg=tWrapDmg(rawDmg);
// 击杀：贪财、肥羊、复仇印记、毒雾破法、卵、夺天值
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{const b=battle;if(!e||was||!b)return r;
  if(e.gold)for(let i=0;i<4;i++)b.gems.push({x:e.x+rand(-20,20),y:e.y+rand(-20,20),v:Math.ceil(e.gold*2/4),k:'xp',fly:false,vx:0,vy:0});
  if(tHas(e,'c20'))b.crystals+=Math.round(20+DF(b.floor)*3);
  if(e.egg&&!noDrop&&b.time<e.egg&&e.tOwn&&!e.tOwn.dead){const o=e.tOwn;o.hp-=o.maxHp*.02;o.flash=.2;addNum(o.x,o.y-o.r,Math.round(o.maxHp*.02),true);}
  if(!noDrop&&!e.big){for(const o of b.enemies)if(!o.dead&&tHas(o,'a16')&&(o.a16n||0)<10){o.a16n=(o.a16n||0)+1;o.dmg*=1.03;if(o.adm)o.adm*=1.03;}
    if(b.inFog)for(const o of b.enemies)if(!o.dead&&tHas(o,'s2')){o.s2n=(o.s2n||0)+1;if(o.s2n>=Math.ceil(10*tMul(o,'s2'))){tBreak(o,'s2','毒雾……反过来了？');o.poT=Math.max(o.poT||0,5);o.fogRev=5;}}
    run.tch=(run.tch||0)+1;if(b.tOn&&run.teq==='a16')b.a16=(b.a16||0)+1;}
  if(b.tOn&&run.teq==='c20'&&!noDrop&&Math.random()<.3)b.crystals+=1;
  if(e.tal&&e.tal.length&&!noDrop&&(e===b.elite||e===b.boss)){const ids=e.tal.filter(k=>!(run.tbag||[]).includes(k)&&TAL[k]&&TAL[k].t!=='X');if(ids.length){run.tStealQ=run.tStealQ||[];run.tStealQ.push({from:e.title||e.name||'强敌',ids:shuffle(ids).slice(0,3)});
      setTimeout(()=>note('「夺天」：打完这场，可以从它身上偷一个天赋','#ffe08a'),1500);}}}catch(err){console.error(err);}return r;};}
// 敌人打你：斩首本能、会心、噬血（旧）在 v34
{const _h=hurt;hurt=function(d){const b=battle,p=player;try{if(b&&p&&run){let m=1;
    if(run.hp<S.maxHp*.3&&b.enemies.some(e=>!e.dead&&tHas(e,'a15')&&Math.hypot(e.x-p.x,e.y-p.y)<260))m*=1.5;
    if(b.enemies.some(e=>!e.dead&&tHas(e,'c14')&&Math.hypot(e.x-p.x,e.y-p.y)<200)&&Math.random()<.1)m*=2;
    if(b.tOn){const q=run.teq;if(q==='jia')m*=.8;if(q==='c8')m*=.9;if(q==='c15'||q==='c16')m*=.92;if(q==='a14')m*=.9;
      if(q==='c19'&&!b.c19used&&p.inv<=0){b.c19used=1;addNum(p.x,p.y-40,'警觉',false);p.inv=.5;return;}
      if(q==='ren')d=Math.min(d,S.maxHp*.15);}
    if(b.pShield>0&&p.inv<=0){const s=Math.min(b.pShield,d*m);b.pShield-=s;d=d-s/m;if(d<=0.5){p.inv=.4;addNum(p.x,p.y-40,'护体',false);return;}}
    d*=m;
    for(const e of b.enemies)if(!e.dead&&tHas(e,'s15')&&Math.hypot(e.x-p.x,e.y-p.y)<600){const dd=d*.3;setTimeout(()=>{if(battle===b&&!b.won&&run.hp>1)hurtRaw(Math.min(dd,run.hp-1));},3000);break;}}}catch(_){}
  const h0=run.hp;const r=_h.call(this,d);try{if(battle&&run.hp<h0){b.lastHit=battle.time;tOnHurt(h0-run.hp);}}catch(_){}return r;};}

// ---------- 画面：预警区域、零件、光环 ----------
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;const t=b.time,p=player;
  for(const z of b.tz||[]){ctx.save();const k=z.warn>0?Math.min(1,z.t/z.warn):1;
    if(!z.land&&z.warn>0){ctx.globalAlpha=.14+k*.28;ctx.fillStyle=z.col;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r*k,z.r*k*.75,0,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.strokeStyle=z.col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.75,0,0,7);ctx.stroke();}
    else if(z.life>0){const a=Math.min(1,(z.warn+z.life-z.t)/.6);ctx.globalAlpha=(z.kind==='slime'?.28:.32)*a;ctx.fillStyle=z.col;ctx.beginPath();ctx.ellipse(z.x,z.y,z.r,z.r*.75,0,0,7);ctx.fill();}
    ctx.restore();}
  for(const e of b.enemies){if(e.dead)continue;
    if(e.hole){ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#1a0030';ctx.beginPath();ctx.ellipse(e.x,e.y,120,90,0,0,7);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#b070ff';ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.lineDashOffset=t*80;ctx.beginPath();ctx.ellipse(e.x,e.y,330,250,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.core||e.pillar||e.egg){ctx.save();ctx.strokeStyle=e.core?'#ff5a10':e.pillar?'#9fe0ff':'#d0ff40';ctx.globalAlpha=.6+Math.sin(t*8)*.3;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,e.y,34,26,0,0,7);ctx.stroke();ctx.restore();}
    if(!e.tal)continue;
    if(tHas(e,'s13')){ctx.save();ctx.globalAlpha=.12+Math.sin(t*4)*.04;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.x,e.y,230,230*.75,0,0,7);ctx.fill();ctx.globalAlpha=.7;ctx.strokeStyle='#b070ff';ctx.lineWidth=2;ctx.stroke();ctx.restore();}
    if(tHas(e,'a13')){ctx.save();ctx.globalAlpha=.18;ctx.strokeStyle='#4aa0ff';ctx.lineWidth=2;ctx.setLineDash([6,8]);ctx.beginPath();ctx.ellipse(e.x,e.y,210,210*.75,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();}
    if(e.horn){ctx.save();ctx.strokeStyle='#b070ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-e.r*2,26,-Math.PI/2,-Math.PI/2+Math.min(1,e.horn.t/1.5)*6.283);ctx.stroke();ctx.restore();}
    if(e.eat){ctx.save();ctx.globalAlpha=.3+Math.sin(t*20)*.1;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.x,e.y,e.r*2.4,e.r*1.8,0,0,7);ctx.fill();ctx.restore();}
    if(e.blink&&!e.blink.done){ctx.save();ctx.globalAlpha=.5;ctx.fillStyle='#b070ff';ctx.beginPath();ctx.ellipse(e.blink.x,e.blink.y,40,30,0,0,7);ctx.fill();ctx.restore();}
    if(e._chg&&e._chg.t<.9){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e._chg.g);ctx.fillStyle='rgba(74,160,255,.18)';ctx.fillRect(0,-e.r,460,e.r*2);ctx.strokeStyle='rgba(74,160,255,.8)';ctx.lineWidth=2;ctx.strokeRect(0,-e.r,460,e.r*2);ctx.restore();}}
  if(b.coldT>b.time){ctx.save();ctx.globalAlpha=.10;ctx.fillStyle='#9fe0ff';ctx.fillRect(p.x-2000,p.y-2000,4000,4000);ctx.restore();}
  if(p._frz){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#bff0ff';ctx.lineWidth=4;ctx.strokeRect(p.x-20,p.y-56,40,60);ctx.restore();}
  tPlayerDraw();};}

// ---------- 天赋方框：血条上方 ----------
let T_BOX=[];
{const _h=drawHUD12;drawHUD12=function(){_h();try{tHud();}catch(err){console.error(err);}};}
function tBoxes(e,cx,y,F,Z){const ks=e.tal||[];if(!ks.length)return;SC.font=`${Math.round(F*.9)}px ${FP}`;const fs=Math.round(F*.9),pad=8*Z,h=fs*1.5,gap=6*Z;
  const ws=ks.map(k=>SC.measureText(TAL[k].t+' '+TAL[k].n).width+pad*2);const tot=ws.reduce((a,c)=>a+c,0)+gap*(ks.length-1);let x=cx-tot/2;const t=battle.time;
  ks.forEach((k,i)=>{const T=TAL[k],[c1,c2]=TCOL[T.t],brk=e.tBroke&&e.tBroke[k],w=ws[i];
    SC.fillStyle=brk?'rgba(30,30,34,.85)':c2;SC.fillRect(x,y,w,h);SC.strokeStyle=brk?'#55555c':c1;SC.lineWidth=2;SC.strokeRect(x+1,y+1,w-2,h-2);
    if(!brk&&(T.t==='S'||T.t==='SS'||T.t==='SSS')){SC.save();SC.globalAlpha=.25+Math.sin(t*4+i)*.15;SC.shadowColor=c1;SC.shadowBlur=12;SC.strokeRect(x+1,y+1,w-2,h-2);SC.restore();}
    txt(T.t+' '+T.n,x+w/2,y+h*.72,fs,brk?'#6a6a72':c1,'center');
    if(brk){SC.strokeStyle='#8a8a90';SC.lineWidth=1.5;SC.beginPath();SC.moveTo(x+w*.2,y);SC.lineTo(x+w*.45,y+h*.55);SC.lineTo(x+w*.35,y+h);SC.moveTo(x+w*.45,y+h*.55);SC.lineTo(x+w*.8,y+h*.3);SC.stroke();}
    T_BOX.push({x,y,w,h,k,e});x+=w+gap;});}
function tHud(){const b=battle;T_BOX=[];if(!b||state!=='battle')return;const F=hudF(),Z=F/24;
  const big=b.boss||b.elite||(b.champ&&!b.champ.dead?b.champ:null)||(b.rival&&!b.rival.dead?b.rival:null);
  if(big&&!big.dead&&b._bb&&b._bb.big===big)tBoxes(big,W/2,b._bb.y-14*Z-F*1.15-F*1.5,F,Z);
  // 其他带天赋的大怪：头顶一行小框
  // 夺天条
  const eq=run.teq&&TAL[run.teq];if(!eq)return;const ss=Math.round(56*Z),w=Math.round(330*Z),x=16*Z,y=H-ss-30*Z-34*Z-24*Z;
  const T=eq,[c1]=TCOL[T.t],need=TNEED[T.t],per=T.k==='p';const k=per?(b.tOn?1:1):Math.min(1,(run.tch||0)/need);
  SC.fillStyle='rgba(8,6,16,.85)';SC.fillRect(x,y,w,12*Z);SC.fillStyle=c1;SC.globalAlpha=per&&!b.tOn?.45:1;SC.fillRect(x+2*Z,y+2*Z,(w-4*Z)*k,8*Z);SC.globalAlpha=1;
  SC.strokeStyle=c1;SC.lineWidth=2;SC.strokeRect(x+1,y+1,w-2,12*Z-2);
  const key=TOUCH.dev?'夺':'Q';const lab=per?(b.tOn?`夺天 · ${T.n} · 已开启`:`夺天 · ${T.n} · 按 ${key} 开启`):(k>=1?`夺天 · ${T.n} · 按 ${key}！`:`夺天 · ${T.n} · ${run.tch||0}/${need}`);
  txt(lab,x+w+10*Z,y+11*Z,F,k>=1||b.tOn?c1:'#a8a2c0','left');}
// 鼠标悬停 / 长按：说明
const TTIP=document.createElement('div');TTIP.id='ttip';document.body.appendChild(TTIP);
function tTipAt(cx,cy){const cv=document.querySelector('canvas');if(!cv||!T_BOX.length)return null;const r=cv.getBoundingClientRect(),sx=W/r.width,sy=H/r.height,x=(cx-r.left)*sx,y=(cy-r.top)*sy;
  return T_BOX.find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h)||null;}
function tTipShow(o,cx,cy){if(!o){TTIP.style.display='none';return;}const T=TAL[o.k],brk=o.e.tBroke&&o.e.tBroke[o.k];
  TTIP.innerHTML=`<b style="color:${TCOL[T.t][0]}">${T.t} 档 · ${esc(T.n)}${brk?'（已破）':''}</b><div>${esc(T.d)}</div>${T.br?`<div class="br">破法：${esc(T.br)}</div>`:''}`;
  TTIP.style.display='block';TTIP.style.left=Math.min(innerWidth-TTIP.offsetWidth-8,Math.max(8,cx-TTIP.offsetWidth/2))+'px';TTIP.style.top=Math.max(8,cy-TTIP.offsetHeight-14)+'px';}
addEventListener('mousemove',e=>{if(state!=='battle'){TTIP.style.display='none';return;}tTipShow(tTipAt(e.clientX,e.clientY),e.clientX,e.clientY);});
{let lp=0;addEventListener('pointerdown',e=>{if(state!=='battle'||e.pointerType==='mouse')return;const o=tTipAt(e.clientX,e.clientY);if(!o)return;e.stopPropagation();e.preventDefault();clearTimeout(lp);lp=setTimeout(()=>tTipShow(o,e.clientX,e.clientY),280);},true);
  addEventListener('pointerup',()=>{clearTimeout(lp);setTimeout(()=>{if(TTIP.style.display==='block'&&!matchMedia('(hover:hover)').matches)TTIP.style.display='none';},1500);},true);}

// ================= 夺天：偷天赋、天赋囊、按 Q =================
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.tbag=[];run.teq=null;run.tch=0;run.tStealQ=[];return r;};}
function tSeal(k,big){const T=TAL[k],[c1,c2]=TCOL[T.t];return `<div class="seal tseal" style="background:${c2};border-color:${c1};color:${c1}${big?'':';width:44px;height:44px;font-size:20px'}">${esc(T.t)}</div>`;}
function tStealPick(after){const q=run.tStealQ.shift();const ids=q.ids.filter(k=>!run.tbag.includes(k));if(!ids.length)return after();
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">偷 天 换 日 · 夺 天</div><h2>从${esc(q.from.split(' · 精英')[0].replace(/^宿敌 · /,''))}身上偷一个天赋</h2>
    <p class="sub">偷来的天赋放进「天赋囊」，整局都在。同时只能装一个：按 ${TOUCH.dev?'「夺」':'Q'} 使用。持续型按一次开到本场结束；一次性的要打怪攒「夺天值」。</p>
    <div class="cards">${ids.map((k,i)=>{const T=TAL[k];return cardHtml({i,rar:{C:1,B:2,A:3,S:4}[T.t]||3,seal:tSeal(k,true),name:T.n,tag:`${T.t} 档 · ${T.k==='p'?'持续型':'一次性 · 攒 '+TNEED[T.t]+' 斩杀'}`,desc:T.pd});}).join('')}</div>
    <div class="row" style="margin-top:14px;justify-content:center"><button class="btn ghost" data-i="${ids.length}">不偷，放弃</button></div></div>`,'dim');
  bindCards(el,i=>{const k=ids[i];if(k){run.tbag.push(k);if(!run.teq)run.teq=k;run.tch=Math.max(run.tch||0,TNEED[TAL[k].t]);note(`偷到天赋：${TAL[k].n}${run.teq===k?'（已装备）':'，在地图上的「天赋囊」里换装'}`,TCOL[TAL[k].t][0]);try{lifeInc('tsteal');}catch(_){}}clearUI();after();});}
{const _sm=showMap;showMap=function(...a){if(run&&run.tStealQ&&run.tStealQ.length&&state!=='over'){tStealPick(()=>showMap(...a));return;}const r=_sm.apply(this,a);try{tMapBtn();}catch(_){}return r;};}
function tBagHtml(canEq){const bag=run.tbag||[];if(!bag.length)return `<div class="sec">天 赋 囊<em>空</em></div><p class="sub" style="font-size:20px">打败精英、宿敌或首领后，可以从它身上偷一个天赋（宿敌偷不了）。</p>`;
  return `<div class="sec">天 赋 囊<em>${bag.length} 个 · 同时只装一个${canEq?'':' · 战斗中不能换'}</em></div><div class="tbag">${bag.map(k=>{const T=TAL[k],on=run.teq===k;
    return `<div class="tbrow"><button class="tbi${on?' on':''}" data-teq="${k}" ${canEq?'':'disabled'} style="--tc:${TCOL[T.t][0]};--tb:${TCOL[T.t][1]}"><b>${T.t}</b><span><i>${esc(T.n)}${on?' · 已装备':''}</i><small>${esc(T.pd)}（${T.k==='p'?'持续型':'一次性 · '+TNEED[T.t]+' 斩杀'}）</small></span></button>${canEq?`<button class="tdrop" data-tdrop="${k}">丢弃</button>`:''}</div>`;}).join('')}</div>`;}
{const _bh=bagHtml;bagHtml=function(){return _bh.apply(this,arguments)+`<div style="margin-top:16px">${tBagHtml(false)}</div>`;};}
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('[data-tdrop]');if(d){const k=d.dataset.tdrop;run.tbag=run.tbag.filter(x=>x!==k);if(run.teq===k)run.teq=run.tbag[0]||null;const el=document.querySelector('#ui .tbagwrap');if(el)el.innerHTML=tBagHtml(true);return;}
  const t=e.target.closest&&e.target.closest('[data-teq]');if(!t||t.disabled)return;run.teq=t.dataset.teq;const el=document.querySelector('#ui .tbagwrap');if(el)el.innerHTML=tBagHtml(true);});
function tMapBtn(){if(!run||!run.tbag||!run.tbag.length||state==='battle')return;const ui=document.getElementById('ui');if(!ui||ui.querySelector('#tbagbtn'))return;
  const bt=document.createElement('button');bt.className='btn ghost';bt.id='tbagbtn';bt.textContent='天赋囊';bt.addEventListener('click',tBagPanel);ui.appendChild(bt);}
function tBagPanel(){const st=state;const el=setUI(`<div class="panel" style="max-width:860px"><div class="sub" style="letter-spacing:.3em">人 物 · 天 赋 囊</div><h2>历飞雨偷来的天赋</h2>
  <div class="tbagwrap">${tBagHtml(true)}</div><div class="row" style="margin-top:18px"><button class="btn" id="tbk">回到地图</button></div></div>`,'dim');
  el.querySelector('#tbk').addEventListener('click',()=>{clearUI();state=st;showMap();});}
// Q：只放夺天；E 放偷天换日
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat&&state==='battle')tUse();});
function tUse(){const b=battle;if(!b||b.paused||b.won||!run.teq)return;const T=TAL[run.teq];if(!T)return;
  if(T.k==='p'){if(b.tOn)return;b.tOn=true;computeStats();tPersistOn(run.teq);stampFx('夺天 · '+T.n);sfx('lv');puff(player.x,player.y,30,TCOL[T.t][0],260,4,.5);note(`夺天 · ${T.n}：${T.pd}（本场有效）`,TCOL[T.t][0]);return;}
  const need=TNEED[T.t];if((run.tch||0)<need){note(`夺天值不够：${run.tch||0}/${need}`,'#a8a2c0');return;}run.tch-=need;
  stampFx('夺天 · '+T.n);sfx('palm');shake(10);tActive(run.teq);
  if(Math.random()<.5)setTimeout(()=>{if(battle===b)dm(['【全场】这是……外星人的招？','【赌坊】他把天赋偷来用了','【五阶】还我天赋！！','【禾星】偷得好！'],3);},300);}
// 持续型：数值
{const _c=computeStats;computeStats=function(){const r=_c.apply(this,arguments);const b=battle;if(!b||!b.tOn||!run||!S)return r;const q=run.teq;
  if(q==='c5')S.maxHp=Math.round(S.maxHp*1.3);if(q==='c10'){S.maxHp=Math.round(S.maxHp*1.2);S.area*=1.1;}
  if(q==='c6')S.dmg*=1.2;if(q==='b18')S.dmg*=1.12;if(q==='s15')S.dmg*=1.15;
  if(q==='c7')S.speed*=1.15;if(q==='b14')S.speed*=1.2;
  if(q==='c12')S.crit+=.06;if(q==='c14')S.crit+=.10;if(q==='c13'||q==='a17')S.area*=1.15;
  if(q==='b10'){S.magnet*=1.5;S.crystalMul*=1.2;}if(q==='c20')S.crystalMul*=1.5;
  if(q==='b12')S.dodge+=.12;if(q==='b13')S.armor+=2;if(q==='c11')S.regen+=S.maxHp*.005;
  return r;};}
function tPersistOn(q){const b=battle;if(q==='c5'||q==='c10')run.hp+=S.maxHp*.2;b.tpT={};}
// 伤害倍率（越战越勇、先声夺人、濒死狂暴、复仇印记、战争号角）
{const _d=dmgMulV12;dmgMulV12=function(){let m=_d.apply(this,arguments);const b=battle;if(!b||!run)return m;
  if(b.tOn){const q=run.teq,lo=1-run.hp/S.maxHp;if(q==='nu')m*=1+.08*Math.floor(lo/.2);if(q==='c18'&&b.time<10)m*=1.3;if(q==='a6'&&run.hp<S.maxHp*.3)m*=1.4;if(q==='a16')m*=1+.03*Math.min(10,Math.floor((b.a16||0)/10));}
  if(b.pWar>b.time)m*=1.4;return m;};}
// 出招速度（急速）
{const _us=updateSkills;updateSkills=function(dt){const b=battle;return _us((b&&b.tOn&&run.teq==='c9'?1.15:1)*dt);};}
function tOnHurt(lost){const b=battle,p=player;if(!b.tOn)return;const q=run.teq;
  if(q==='b11'&&!b.b11u&&run.hp<S.maxHp*.5){b.b11u=1;healAmt(S.maxHp*.2);note('急救针剂！','#5ad070');}
  if(q==='hui'&&!b.huiu&&run.hp<S.maxHp*.3){b.huiu=1;healAmt(S.maxHp*.25);note('回光！','#4aa0ff');}
  if(q==='a7'){b.a7n=(b.a7n||0)+1;if(b.a7n>=6){b.a7n=0;tAoE(p.x,p.y,220,tPD()*1.2,'#4aa0ff');}}
  if(q==='a10')for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<160){try{poison(o,(4+DF(b.floor))*S.dmg,3);}catch(_){}}
  if(q==='b19')tAoE(p.x,p.y,140,tPD()*.8,'#5ad070');}
function tPlayerUpd(dt){const b=battle,p=player;if(!b.tOn)return;const q=run.teq;b.tpT=b.tpT||{};const T=(k,cd)=>{b.tpT[k]=(b.tpT[k]??0)-dt;if(b.tpT[k]<=0){b.tpT[k]=cd;return true;}return false;};
  if(q==='jin'&&T('jin',10)){b.pShield=Math.max(b.pShield||0,S.maxHp*.08);}
  if(q==='a9'&&T('a9',15)){b.pShield=Math.max(b.pShield||0,S.maxHp*.12);puff(p.x,p.y,14,'#4aa0ff',180,3,.4);}
  if(q==='s8'&&b.time-(b.lastHit||-9)>3)healAmt(S.maxHp*.02*dt);
  if((q==='xing'||q==='s12')&&T('orb',.25)){const n=q==='s12'?4:2;b.pOrbA=(b.pOrbA||0);for(let i=0;i<n;i++){const g=b.pOrbA+i/n*6.28,ox=p.x+Math.cos(g)*120,oy=p.y+Math.sin(g)*90;for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-ox,o.y-oy)<34){CUR_SK='talent';try{rawDmg(o,tPD()*(q==='s12'?.55:.45),'#ffd060');}finally{CUR_SK=null;}}}}
  b.pOrbA=(b.pOrbA||0)+dt*2.6;
  if(q==='a13')for(const o of b.enemies)if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<220)o.slowT=Math.max(o.slowT||0,.3);
  if(q==='b16'&&Math.hypot(p.vx||0,p.vy||0)>30&&T('b16',.35))tZone({x:p.x,y:p.y+6,r:40,warn:0,life:4,col:'#7ac060',pslow:1,kind:'pslime'});
  if(q==='s2'&&Math.hypot(p.vx||0,p.vy||0)>30&&T('s2',.4))tZone({x:p.x,y:p.y+6,r:50,warn:0,life:6,col:'#70d040',ppoi:tPD()*.18,kind:'pfog'});}
function tPlayerDraw(){const b=battle,p=player;if(!b||!b.tOn)return;const q=run.teq;
  if(q==='xing'||q==='s12'){const n=q==='s12'?4:2;for(let i=0;i<n;i++){const g=(b.pOrbA||0)+i/n*6.28,ox=p.x+Math.cos(g)*120,oy=p.y+Math.sin(g)*90;ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#ffb020';ctx.beginPath();ctx.arc(ox,oy,26,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(ox,oy,11,0,7);ctx.fill();ctx.restore();}}
  if(b.pShield>0){ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle='#9fd8ff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y-20,34,44,0,0,7);ctx.stroke();ctx.restore();}}
// 一次性：按 Q 放出去
function tActive(q){const b=battle,p=player,D=tPD(),c=TCOL[TAL[q].t][0];
  const bigs=()=>b.enemies.filter(e=>!e.dead&&e.big&&!(e.charmT>0)).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y));
  const near=(n,R)=>b.enemies.filter(e=>!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-p.x,e.y-p.y)<(R||520)).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y)).slice(0,n);
  const hit=(e,k)=>{CUR_SK='talent';try{rawDmg(e,D*k,c);}finally{CUR_SK=null;}puff(e.x,e.y,8,c,160,3,.3);};
  switch(q){
  case 'dan':tAoE(p.x,p.y,300,D*2.2,c,true);break;
  case 'ying':{const t=bigs()[0]||near(1)[0];if(t){p.x=t.x-50;p.y=t.y+10;for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!t.dead)hit(t,1.6);},i*150);}break;}
  case 'lei':for(let i=0;i<6;i++)setTimeout(()=>{if(battle!==b)return;const c0=tCluster();tAoE(c0.x,c0.y,90,D*1.6,'#9fd8ff');},i*180);break;
  case 'hao':near(6,420).filter(e=>!e.big).forEach(e=>{try{charm(e,8,1);}catch(_){}});break;
  case 'b7':{const g=Math.atan2(p.vy||0,p.vx||(p.fx||1)),L=260;for(const e of b.enemies)if(!e.dead){const dx=e.x-p.x,dy=e.y-p.y,a=dx*Math.cos(g)+dy*Math.sin(g),pr=Math.abs(-dx*Math.sin(g)+dy*Math.cos(g));if(a>0&&a<L&&pr<70)hit(e,2);}p.x+=Math.cos(g)*L;p.y+=Math.sin(g)*L;p.inv=Math.max(p.inv,.4);break;}
  case 'b8':tAoE(p.x,p.y,320,D*1.8,c,true);break;
  case 'b9':near(6).forEach((e,i)=>setTimeout(()=>{if(battle===b&&!e.dead)tAoE(e.x,e.y,60,D*1.8,c);},i*90));break;
  case 'b15':for(let i=0;i<3;i++)setTimeout(()=>{if(battle!==b)return;const c0=tCluster();tAoE(c0.x,c0.y,110,D*2,'#ff9a3c',true);},i*250);break;
  case 'b17':b.tauntBuff=b.time+8;note('8 秒内敌人受到伤害 +30%',c);break;
  case 'b20':for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-p.x,e.y-p.y)<520){e.x=lerp(e.x,p.x+rand(-60,60),.6);e.y=lerp(e.y,p.y+rand(-50,50),.6);e.stunT=Math.max(e.stunT||0,1.5);}break;
  case 'xi2':for(const e of near(20,420)){if(!e.big){e.x=lerp(e.x,p.x,.6);e.y=lerp(e.y,p.y,.6);}hit(e,1.2);}healAmt(S.maxHp*.08);break;
  case 'fsh':for(let i=0;i<3;i++)setTimeout(()=>{if(battle!==b)return;const t=near(8)[i]||near(1)[0];if(t)tAoE(t.x,t.y,80,D*2.2,c);},i*200);break;
  case 'mo':tAoE(p.x,p.y,380,D*2.6,c,true);for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-p.x,e.y-p.y)<380){const l=Math.hypot(e.x-p.x,e.y-p.y)||1;e.kbx+=(e.x-p.x)/l*600;e.kby+=(e.y-p.y)/l*600;}break;
  case 'a8':healAmt(S.maxHp*.15);b.pShield=(b.pShield||0)+S.maxHp*.1;break;
  case 'a11':near(8).forEach((e,i)=>setTimeout(()=>{if(battle===b&&!e.dead)hit(e,2.4);},i*80));break;
  case 'a12':{const g=Math.atan2(p.vy||0,p.vx||(p.fx||1)),L=340;for(const e of b.enemies)if(!e.dead){const dx=e.x-p.x,dy=e.y-p.y,a=dx*Math.cos(g)+dy*Math.sin(g),pr=Math.abs(-dx*Math.sin(g)+dy*Math.cos(g));if(a>0&&a<L&&pr<90){hit(e,2.6);e.stunT=Math.max(e.stunT||0,e.big?.6:2);}}p.x+=Math.cos(g)*L;p.y+=Math.sin(g)*L;p.inv=Math.max(p.inv,.5);break;}
  case 's1':{const c0=tCluster();tZone({x:c0.x,y:c0.y,r:150,warn:0,life:4,col:'#b070ff',kind:'phole',pslow:1});for(let i=0;i<8;i++)setTimeout(()=>{if(battle!==b)return;for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-c0.x,e.y-c0.y)<300){e.x=lerp(e.x,c0.x,.25);e.y=lerp(e.y,c0.y,.25);}tAoE(c0.x,c0.y,150,D*.7,'#b070ff');},i*450);break;}
  case 's3':for(let w=0;w<6;w++)setTimeout(()=>{if(battle!==b)return;near(3).forEach(e=>tAoE(e.x,e.y,70,D*1.2,c));},w*900);break;
  case 's4':{const ts=bigs().slice(0,1);const t0=ts[0]||tCluster();for(let i=0;i<3;i++)tZone({x:t0.x+rand(-40,40),y:t0.y+rand(-30,30),r:110,warn:1,col:c,pdmg:D*4,kind:'porbit'});break;}
  case 's5':for(let i=0;i<5;i++){const c0=i?near(5)[i]||tCluster():tCluster();tZone({x:c0.x,y:c0.y,r:80,warn:.3,life:5,col:'#ff5a10',ppoi:D*.5,kind:'plava'});}break;
  case 's6':for(const e of b.enemies)if(!e.dead){if(e.big)e.stunT=Math.max(e.stunT||0,1);else{e.stunT=Math.max(e.stunT||0,3);e.chT=3;}}b.flashes.push({x:p.x,y:p.y,r:900,col:'#9fe0ff',life:.4,max:.4});break;
  case 's9':b.pWar=b.time+8;b.shSpd=1;computeStats();setTimeout(()=>{if(battle===b){b.shSpd=0;computeStats();}},8000);break;
  case 's10':near(5,600).forEach((e,i)=>setTimeout(()=>{if(battle!==b||e.dead)return;p.x=e.x+30;p.y=e.y;p.inv=Math.max(p.inv,.3);hit(e,2.4);},i*160));break;
  case 's11':{let n=0;for(const bl of b.ebul){if(bl.life>0&&!bl.own){bl.life=0;n++;}}near(Math.min(20,4+Math.ceil(n/3))).forEach(e=>hit(e,1.6));note(`吞掉 ${n} 发弹幕`,c);break;}
  case 's14':near(8,460).filter(e=>!e.big).forEach(e=>{try{charm(e,8,1.2);}catch(_){}});break;}}

// ---------- 宿敌被打倒时记录本命，图鉴 ----------
{const _rs=rvSpawn;rvSpawn=function(){const r=_rs.apply(this,arguments);try{const e=battle&&battle.rival;if(e)e.rvId=run.rv.id;}catch(_){}return r;};}
