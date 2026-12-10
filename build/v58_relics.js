// ================= v58：古痕遗物 20 件——那个人打穿议会时留下的东西（不点名，只留痕迹） =================
// 掉落：精英、宿敌、首领、宝箱的遗物三选一里，35% 有一格换成一件古痕；也会出现在普通随机池里。集齐 5 / 10 件有共鸣。
const GU={
 gu_fu:{n:'没有刃的斧柄',ic:'斧',d:'伤害 +12%；对每个精英、宿敌、首领的第一击 ×3',lore:'斧刃不知去向，只剩一截柄。握痕比任何文明的手都大。考古队给它贴的标签是：工具，用途不明。'},
 gu_ri:{n:'左边的太阳',ic:'日',d:'每场战斗前 20 秒暴击率 +20%',lore:'一阶文明有首童谣：天上的太阳，原本是一只眼睛。四阶的天文学家听完笑了很久。后来他们不笑了。'},
 gu_yue:{n:'右边的月亮',ic:'月',d:'生命低于 40% 时，暴击率 +20%、暴击伤害 +50%',lore:'太阳落下以后，另一只眼睛还睁着。'},
 gu_qi:{n:'一口没收回的气',ic:'风',d:'冲刺冷却 -25%；冲刺后 1 秒内伤害 +30%',lore:'这颗星上的第一阵风，是有人吐出的一口气。那口气吐出来，就再没收回去。'},
 gu_xue:{n:'红色的河床石',ic:'血',d:'每击杀 40 个敌人，生命上限 +3（本局，最多 +60）',lore:'那条河的河床底下，石头全是红的。地质学家说是铁锈。当地人说，是有人在这里流过血。'},
 gu_gu:{n:'山的骨头',ic:'骨',d:'护甲 +3，移动速度 -5%',lore:'一块比合金还硬的白石。岩甲族说，这颗星上的山，都是同一副骨头撑起来的。'},
 gu_deng:{n:'灭了七天的灯芯',ic:'灯',d:'每场战斗第 7 秒起，灯灭 7 秒：敌人子弹变慢 40%，你的伤害 +20%',lore:'天穹环的第一代灯芯。它灭过一次，整整七天。第八天是谁点亮的，档案里没写。'},
 gu_suo:{n:'第六个锁孔',ic:'锁',d:'对大怪伤害 +3% × 它身上的天赋数',lore:'封印上有六个锁孔，五把钥匙各有主人。第六个锁孔是空的，边缘磨得发亮，像被谁从里面拧过。'},
 gu_bei:{n:'地基里的半块碑',ic:'碑',d:'站着不动 1 秒后：伤害 +20%，受到伤害 -20%',lore:'从天穹环地基里挖出来的。碑上只剩半个字，那一笔，像一把劈下来的斧。'},
 gu_zui:{n:'第十七条罪状',ic:'罪',d:'本局每击败一次宿敌，伤害永久 +4%',lore:'议会给某个人列过十七条罪。前十六条是“擅入”“擅取”“擅毁”……第十七条只有两个字：擅开。'},
 gu_xi:{n:'劈成两半的椅子',ic:'席',d:'对首领伤害 +10%；对七阶伤害再 +25%',lore:'议会厅外第六把椅子，从中间劈开，一直没换。侍者说：别坐，也别问。'},
 gu_hao:{n:'三万年前的号角',ic:'号',d:'每场战斗第 1 秒和第 30 秒，号角响起：场上小怪恐惧 2.5 秒',lore:'号角里还存着一口气。吹响它的人，是从下往上打的。'},
 gu_lian:{n:'挣断的封印链',ic:'链',d:'每场一次：生命跌破 30% 时挣断锁链，回复 25% 生命并震退身边的敌人',lore:'断口很新，可链子本身有三万年。像是被关的人，最近才伸了个懒腰。'},
 gu_mo:{n:'档案员的三道线',ic:'墨',d:'精英、宿敌、首领出场时，随机一个天赋被涂掉（失效）',lore:'“无名者若干”下面画了三道线，又全部涂掉。墨迹底下，还能看出一个两个字的名字。'},
 gu_ying:{n:'比光更早的影子',ic:'影',d:'闪避率 +8%',lore:'光照之处，皆为秩序。可这道影子，比光到得还早。'},
 gu_mu:{n:'无名者的坟土',ic:'墓',d:'每击杀一个敌人回复 1 点生命（每秒最多 5 点）',lore:'跟着那个人打上议会的人，后来都没有名字。坟头的土，三万年没长过一根草。'},
 gu_lei:{n:'深夜自己响的雷',ic:'雷',d:'每 9 秒一道雷劈向最近的大怪（没有大怪就劈最近的敌人）',lore:'某位议长的权杖里收着一道雷。每到深夜，它会自己响一下，像在喊谁回来。'},
 gu_xiao:{n:'封印前的笑声',ic:'笑',d:'首领出场后 12 秒内，它受到的伤害 +35%',lore:'封印合上的那一刻，里面有人在笑。议长们到今天都不知道，他在笑什么。'},
 gu_yao:{n:'第五把钥匙的拓印',ic:'钥',d:'伤害 +6%，暴击率 +5%，生命上限 +15',lore:'五把钥匙里，有一把的齿纹和另外四把对不上。像是后来照着什么，补刻的。'},
 gu_huo:{n:'被踢下来的陨火',ic:'火',d:'对大怪每打中 6 下，追加一团余火（60% 伤害）',lore:'四百年前落在地球的那块陨火，有人说是被人从天上一脚踢下来的。踢它的人，那天心情很好。'}};
for(const k in GU){GU[k].d='古痕 · '+GU[k].d;}
Object.assign(RELICS,GU);
const GUK=Object.keys(GU);
function guN(){return run?run.relics.filter(r=>GUK.includes(r)).length:0;}
{const _rp=relicPick3;relicPick3=function(){const out=_rp.apply(this,arguments);try{if(run&&Math.random()<.35){const left=GUK.filter(r=>!R(r)&&!out.includes(r));if(left.length&&out.length){out[out.length-1]=pick(left);}}}catch(_){}return out;};}
{const _g=gainRelic;gainRelic=function(id){const n0=guN();const r=_g.apply(this,arguments);try{const n=guN();
  if(n>n0&&(n===5||n===10))setTimeout(()=>{const t=n===5?'古痕共鸣（5 件）：伤害 +10%。……有一个人，曾经从这里一路打上去。':'古痕共鸣（10 件）：伤害再 +15%。……他打穿的，不止一层。';
    if(state==='battle'&&battle&&!battle.paused)note(t,'#ffe6a0');else toast(t);},900);}catch(_){}return r;};}
{const _cs=computeStats;computeStats=function(){_cs.apply(this,arguments);if(!run)return;
  if(R('gu_fu'))S.dmg*=1.12;if(R('gu_gu')){S.armor+=3;S.speed*=.95;}if(R('gu_qi'))S.dashCd*=.75;if(R('gu_ying'))S.dodge=(S.dodge||0)+.08;
  if(R('gu_yao')){S.dmg*=1.06;S.crit+=.05;S.maxHp+=15;}if(R('gu_xue'))S.maxHp+=Math.min(60,run.guXue||0);
  if(R('gu_zui'))S.dmg*=1+.04*(run.guRv||0);if(R('gu_xi'))S.bossMul*=1.1;
  const n=guN();if(n>=5)S.dmg*=1.1;if(n>=10)S.dmg*=1.15;if(run.hp>S.maxHp)run.hp=S.maxHp;};}
let GU_IN=0;
{const _de=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){if(!e||e.dead||!run||GU_IN)return _de.apply(this,arguments);const b=battle;let m=1;const c0=S.crit,cm0=S.critMul;
  try{if(run.v58pB&&run.v58pB===gF())m*=1.25;if(b&&b.v58wr&&CUR_SK==='wrench')m*=3;
   if(R('gu_fu')&&e.big&&!e._guFu){e._guFu=1;m*=3;}
   if(R('gu_ri')&&b&&b.time<20)S.crit+=.2;
   if(R('gu_yue')&&run.hp<S.maxHp*.4){S.crit+=.2;S.critMul+=.5;}
   if(R('gu_qi')&&b&&b.time-(b._guDash||-9)<1)m*=1.3;
   if(R('gu_deng')&&b&&b.time>=7&&b.time<14)m*=1.2;
   if(R('gu_suo')&&e.big&&e.tal&&e.tal.length)m*=1+.03*e.tal.length;
   if(R('gu_bei')&&b&&(b._guStill||0)>=1)m*=1.2;
   if(R('gu_xi')&&e.b3&&B3[e.b3]&&B3[e.b3].b7)m*=1.25;
   if(R('gu_xiao')&&b&&e===b.boss){if(e._guT0==null)e._guT0=b.time;if(b.time-e._guT0<12)m*=1.35;}
   if(R('gu_huo')&&e.big){e._guH=(e._guH||0)+1;if(e._guH%6===0){const bb=base*.6;setTimeout(()=>{if(battle===b&&!e.dead){GU_IN=1;try{_de(e,bb,0,0,0);}finally{GU_IN=0;}b.flashes.push({x:e.x,y:e.y,r:46,col:'#ff9040',life:.2,max:.2});}},350);}}
  }catch(err){console.error(err);}
  try{return _de.call(this,e,base*m,kx,ky,knock);}finally{S.crit=c0;S.critMul=cm0;}};}
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{if(!run||!e||was)return r;const b=battle;
  if(R('gu_xue')&&!noDrop){run.guK=(run.guK||0)+1;if(run.guK%40===0&&(run.guXue||0)<60){run.guXue=(run.guXue||0)+3;computeStats();run.hp=Math.min(S.maxHp,run.hp+3);}}
  if(R('gu_mu')&&b){const s=Math.floor(b.time);if(b._guMuS!==s){b._guMuS=s;b._guMuN=0;}if(b._guMuN<5){b._guMuN++;run.hp=Math.min(S.maxHp,run.hp+1);}}
  if(e.rvId){run.guRv=(run.guRv||0)+1;if(R('gu_zui'))computeStats();}}catch(err){console.error(err);}return r;};}
{const _h=hurt;hurt=function(d){const r=_h.apply(this,arguments);try{const b=battle;if(run&&b&&R('gu_lian')&&!b._guLian&&run.hp>0&&run.hp<S.maxHp*.3){b._guLian=1;healPct(.25);const p=player;
  for(const e of b.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<160){if(!e.big)stun(e,1);const l=Math.hypot(e.x-p.x,e.y-p.y)||1;e.kbx=(e.kbx||0)+(e.x-p.x)/l*500;e.kby=(e.kby||0)+(e.y-p.y)/l*500;}
  b.flashes.push({x:p.x,y:p.y,r:200,col:'#ffe6a0',life:.3,max:.3});shake(10);note('挣断的封印链：锁链断了！','#ffe6a0');}}catch(err){console.error(err);}return r;};}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{const b=battle;if(!b||!run||b.paused||state!=='battle')return;const p=player;
  if(p.dashT>0)b._guDash=b.time;
  if(R('gu_bei')){const mv=Math.hypot(p.x-(b._guPx??p.x),p.y-(b._guPy??p.y));b._guPx=p.x;b._guPy=p.y;b._guStill=mv<.5?(b._guStill||0)+dt:0;}
  if(R('gu_deng')&&b.time>=7&&b.time<14){if(!b._guD){b._guD=1;note('灯灭了七秒','#ffe6a0');}for(const x of b.ebul)if(!x._gd){x._gd=1;x.vx*=.6;x.vy*=.6;}}
  if(R('gu_deng')&&b.time>=14&&b._guD===1){b._guD=2;for(const x of b.ebul)if(x._gd===1){x._gd=2;x.vx/=.6;x.vy/=.6;}}
  if(R('gu_hao'))for(const t of [1,30])if(b.time>=t&&!(b._guHao&&b._guHao[t])){(b._guHao=b._guHao||{})[t]=1;for(const e of b.enemies)if(!e.dead&&!e.big)fear(e,2.5);note('号角响了','#ffe6a0');}
  if(R('gu_mo'))for(const e of b.enemies)if(!e.dead&&e.tal&&e.tal.length&&!e._guMo){e._guMo=1;const ok=e.tal.filter(k=>!(e.tBroke&&e.tBroke[k]));if(ok.length){const k=pick(ok);e.tBroke=e.tBroke||{};e.tBroke[k]=1;
    note(`档案员的三道线：涂掉了「${(typeof TAL!=='undefined'&&TAL[k]&&TAL[k].n)||'一个天赋'}」`,'#ffe6a0');}}
  if(R('gu_lei')){b._guLei=(b._guLei||0)+dt;if(b._guLei>=9){b._guLei=0;let t=null,d=1e9;for(const e of b.enemies){if(e.dead)continue;const q=Math.hypot(e.x-p.x,e.y-p.y)-(e.big?2000:0);if(q<d){d=q;t=e;}}
    if(t){b.flashes.push({x:t.x,y:t.y,r:70,col:'#d8e8ff',life:.25,max:.25});shake(5);dmgEnemy(t,30+gF()*5,0,0,0);}}}
 }catch(err){console.error(err);}};}
