// ================= v59b：五重变招 · 每门 10 种（v62 从 5 种扩到 10 种），升到五重随机抽 3 种三选一 =================
// 参考：Hades 的武器形态/锤子改招与“毁灭”延迟重击，《吸血鬼幸存者》的进化（环绕、变大），流放之路的辅助宝石（回响、连锁、分裂、图腾），
// 雨中冒险的击杀爆炸、链式闪电，《苦痛殿堂》的元素灌注（灼烧、寒冰碎裂）。全部换成武侠说法。
const V59K={
 sig:null,
 echo:{n:'回响',d:s=>`每次出${s}，0.45 秒后一道残影原样再打一遍（六成威力）`},
 big:{n:'巨化',d:s=>`${s}的招式整个变大一半，击退更狠`},
 burn:{n:'化火',d:s=>`${s}打中就点火；着火的敌人死时，火星溅到身边敌人身上`},
 frost:{n:'寒劲',d:s=>`${s}打中叠寒气，冻住的敌人再被打中会碎裂，碎冰炸伤一圈`},
 kill:{n:'爆体',d:s=>`被${s}打死的敌人当场炸开，炸到的敌人也带上${s}的效果`},
 mark:{n:'积印',d:s=>`${s}打强敌时留下印记，叠满 12 层引爆：精英掉 6% 生命，首领掉 2.5%`},
 chain:{n:'连锁',d:s=>`${s}每一下有两成概率，顺着打到身边另一个敌人（五成威力）`},
 split:{n:'分裂',d:s=>`${s}打中时三成概率裂出两道小劲气，往两边飞`},
 orbit:{n:'护身',d:s=>`两团${s}的劲气绕身旋转，碰到的敌人受伤并带上${s}的效果`},
 trail:{n:'足迹',d:s=>`跑动时身后留下一道${s}的劲痕 2.5 秒，踩上的敌人受伤并带上效果`},
 totem:{n:'法相',d:s=>`每 10 秒在原地立一尊法相 6 秒，法相替你打${s}`},
 dragon:{n:'化龙',d:s=>`每 8 秒，${s}化成一条游龙，从你身边扭着身子冲向敌群`},
 buff:{n:'气势',d:s=>`${s}每打中 6 下，全身气势 +1 层（最多 10 层，每层所有伤害 +3%），4 秒没打中就散`},
 dash:{n:'随身',d:s=>`冲刺时立刻顺手打出一记${s}（1.2 秒一次）`}};
// v62：每门十种（用户 12-11 要求“每个功夫升到五层三选一要有十种不一样的效果，可以借鉴小说”）。
// 名字取自金庸原著里这门武功的招式名（降龙十八掌的“亢龙有悔”“履霜冰至”、打狗棒法八字诀、黯然销魂掌十七招、六脉神剑六剑……），
// 效果在原来 14 种之外新加 15 种：参考 Hades 的祝福（先手重击、处决）、Noita 的法术修饰（追踪、回旋）、
// 《吸血鬼幸存者》《苦痛殿堂》的升级（冷却、吸血、聚财、天降），流放之路的辅助宝石（连锁、蓄势爆发）。
Object.assign(V59K,{
 poison:{n:'化毒',d:s=>`${s}打中带毒，毒每秒掉血 4 秒`},
 bleed:{n:'裂伤',d:s=>`${s}打中叠一层流血（最多 8 层），跑动越多掉血越快`},
 stun:{n:'点穴',d:s=>`${s}每一下有一成二的概率定住敌人 0.8 秒（强敌只定一小会）`},
 fear:{n:'震慑',d:s=>`${s}每一下有一成五的概率吓得小怪掉头逃跑 2 秒`},
 charm:{n:'夺魄',d:s=>`${s}每一下有 4% 的概率让小怪倒戈，替你打 4 秒`},
 vamp:{n:'吸血',d:s=>`${s}每打中一下回 0.3% 生命（每秒最多回 2%）`},
 exec:{n:'斩杀',d:s=>`${s}打中血量不到一成二的小怪直接斩杀；强敌血量低于三成时，${s}多打四成`},
 first:{n:'先手',d:s=>`${s}打中一个敌人的第一下，额外多打八成`},
 pull:{n:'擒拿',d:s=>`${s}打中的小怪被往你身前拽一截，越打越聚`},
 haste:{n:'疾风',d:s=>`${s}出招间隔缩短三成`},
 nova:{n:'蓄势',d:s=>`${s}每出 6 次，第 6 次在你身边再炸开一大圈`},
 rain:{n:'天降',d:s=>`每 6 秒，${s}凭空落在敌人最密的地方打一记`},
 home:{n:'追魂',d:s=>`${s}飞出去的劲气会拐弯追最近的敌人，飞得更远`},
 gold:{n:'聚财',d:s=>`被${s}打死的敌人，四分之一会多掉 1 颗晶石`},
 crit:{n:'会心',d:s=>`${s}每一下有两成概率打出会心一击，多打一倍半`}});
// 每门十种：[效果, 原著招式名]，第一种是这门武功独有的专属变招
const V62V={
 xianglong:[['sig','飞龙在天'],['big','亢龙有悔'],['echo','双龙取水'],['dragon','时乘六龙'],['nova','震惊百里'],['stun','突如其来'],['buff','见龙在田'],['frost','履霜冰至'],['kill','羝羊触藩'],['rain','或跃在渊']],
 dugu:[['sig','无招胜有招'],['first','破剑式'],['exec','破气式'],['crit','破箭式'],['split','破刀式'],['chain','破鞭式'],['pull','破索式'],['stun','破掌式'],['echo','总诀式'],['haste','破枪式']],
 tanzhi:[['sig','漫天花雨'],['home','弹无虚发'],['split','落英缤纷'],['frost','碧海潮生'],['stun','兰花拂穴手'],['chain','奇门五转'],['totem','桃花岛阵'],['crit','石破天惊'],['rain','桃花影落'],['haste','旋风扫叶']],
 hama:[['sig','蛤蟆倒立'],['poison','白驼蛇毒'],['trail','蛇形游走'],['kill','毒发攻心'],['big','蛤蟆吞天'],['nova','鼓荡'],['fear','西毒疯魔'],['totem','灵蛇杖'],['bleed','灵蛇吐信'],['echo','蛙鸣回荡']],
 yunv:[['sig','飞剑出鞘'],['frost','寒玉床'],['split','木兰回射'],['chain','浪迹天涯'],['orbit','花前月下'],['home','冰魄银针'],['mark','心有灵犀'],['stun','抚琴按箫'],['echo','柳荫联句'],['haste','扫雪烹茶']],
 qiankun:[['sig','乾坤一掷'],['big','第七层'],['totem','光明顶'],['pull','挪移万物'],['kill','圣火燎原'],['echo','借力打力'],['rain','圣火令'],['charm','乾坤颠倒'],['nova','斗转星移'],['fear','狮子吼']],
 jiuyang:[['sig','烈日当空'],['burn','至阳'],['trail','赤地千里'],['buff','生生不息'],['kill','烈日焚身'],['vamp','九阳护体'],['nova','他强由他强'],['orbit','金刚不坏'],['rain','大日如来'],['haste','清风拂山冈']],
 lingbo:[['sig','洛神'],['trail','步步生莲'],['orbit','逍遥游'],['buff','御风而行'],['dash','神行百变'],['haste','罗袜生尘'],['echo','镜花水月'],['totem','翩若惊鸿'],['vamp','北冥神功'],['dragon','婉若游龙']],
 yiyang:[['sig','一指乾坤'],['chain','点苍'],['burn','纯阳指力'],['mark','南帝一怒'],['totem','天龙寺'],['stun','截脉'],['exec','一指断魂'],['first','先天功'],['crit','金刚指'],['home','隔空点穴']],
 liumai:[['sig','六剑齐出'],['split','少商剑'],['chain','商阳剑'],['big','中冲剑'],['crit','关冲剑'],['home','少冲剑'],['haste','少泽剑'],['dragon','天龙'],['buff','无形剑气'],['rain','剑气纵横']],
 taiji:[['sig','太极生两仪'],['orbit','揽雀尾'],['pull','云手'],['chain','连绵不绝'],['stun','单鞭'],['frost','如封似闭'],['echo','圆转如意'],['nova','野马分鬃'],['vamp','抱虎归山'],['totem','真武法相']],
 zhemei:[['sig','生死不由己'],['frost','天山寒冰'],['kill','符毒攻心'],['orbit','灵鹫护法'],['echo','天山折梅'],['charm','群奴俯首'],['poison','痒入骨髓'],['fear','求死不能'],['stun','天山六阳掌'],['mark','生死簿']],
 bangfa:[['sig','天下无狗'],['stun','绊字诀'],['big','劈字诀'],['chain','缠字诀'],['crit','戳字诀'],['split','挑字诀'],['pull','引字诀'],['mark','封字诀'],['orbit','转字诀'],['dash','棒打双犬']],
 jiuyin:[['sig','移魂大法'],['bleed','九阴白骨爪'],['kill','摧心掌'],['dragon','白蟒鞭'],['totem','骷髅阵'],['fear','九阴鬼影'],['exec','大伏魔拳'],['haste','蛇行狸翻'],['stun','易筋锻骨'],['mark','五指穿骨']],
 xixing:[['sig','吞天'],['vamp','吸星'],['pull','隔空吸物'],['poison','化功大法'],['charm','一统江湖'],['exec','吸干内力'],['orbit','众星拱月'],['buff','百川归海'],['gold','黑木崖'],['nova','天魔解体']],
 anran:[['sig','面无人色'],['fear','心惊肉跳'],['stun','呆若木鸡'],['frost','拖泥带水'],['echo','徘徊空谷'],['exec','穷途末路'],['totem','孤形只影'],['rain','杞人忧天'],['charm','倒行逆施'],['vamp','饮恨吞声']]};
// 八门合招各十种（第一种是“合招极意”：同一招连出两遍）
const V62FV={
 f_longxiao:['sig','dragon','burn','big','nova','rain','echo','buff','kill','haste'],
 f_jianying:['sig','split','echo','dash','haste','trail','bleed','exec','home','totem'],
 f_shengsi:['sig','charm','pull','frost','poison','mark','kill','nova','orbit','totem'],
 f_liumai:['sig','chain','home','split','crit','stun','rain','haste','mark','first'],
 f_yunvtaiji:['sig','orbit','frost','chain','echo','home','vamp','stun','totem','pull'],
 f_duwu:['sig','poison','vamp','pull','kill','trail','gold','fear','nova','bleed'],
 f_bangzhang:['sig','stun','fear','exec','big','orbit','crit','echo','rain','split'],
 f_jiuyin:['sig','home','bleed','mark','split','kill','dragon','chain','fear','crit']};
const V59V=Object.fromEntries(Object.entries(V62V).map(([k,a])=>[k,a.map(x=>x[0])]));
const V59FV=['sig','dragon','totem','echo','burn','nova','rain','haste','crit','vamp'];   // 老存档里自动生成的合招
function v59Vars(id){return V59V[id]||V62FV[id]||(SK[id]&&SK[id].fuse?V59FV:null);}
function v59Name(id,k){const r=V62V[id]&&V62V[id].find(x=>x[0]===k);if(r)return r[1]+' · '+(k==='sig'?'专属':V59K[k].n);if(k==='sig')return V59B[id]?V59B[id][0]:'合招极意';return V59K[k]?V59K[k].n:k;}
function v59Desc(id,k){const s=SK[id].n;if(k==='sig')return V59B[id]?V59B[id][1]:(FUSE[id]&&FUSE[id].gen?'另一门的招式也一起打出':'同一招连出两遍，第二遍紧跟着第一遍');return V59K[k]?V59K[k].d(s):'';}
const V5H=(id,k)=>run&&run.v59b&&run.v59b[id]===k&&(run.skills[id]||0)>=5;
const V5W=k=>run&&run.v59b?Object.keys(run.v59b).filter(id=>run.v59b[id]===k&&(run.skills[id]||0)>=5):[];
// 卡面文字

// 五重：5 抽 3
function v57UltPanel(id){const b=battle;b.paused=true;const s=SK[id],vs=v59Vars(id);run.v57q=(run.v57q||[]).filter(x=>x!==id);run.v57u=run.v57u||{};run.v57u[id]='v59';
  if(!vs){resume();return;}const ks=shuffle(vs.slice()).slice(0,3);
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">五 重 大 成 · 变 招 三 选 一</div><h2>${esc(s.n)}</h2><p class="sysv">练到五重，招式要变了。十种变化里抽到三种，挑一种，本局定下不改。</p>
    <div class="cards">${ks.map((k,i)=>cardHtml({i,rar:4,seal:sealHtml(s.ic,'gold'),name:`变招 · ${v59Name(id,k)}`,tag:`${s.n} · 五重`,desc:v59Desc(id,k)})).join('')}</div></div>`,'dim');
  try{stampFx('变招');}catch(_){}sfx('lv');
  bindCards(el,i=>{run.v59b=run.v59b||{};run.v59b[id]=ks[i];note(`${s.n} · 变招「${v59Name(id,ks[i])}」`,'#ffd36a');resume();});};
function v59Fire(id,mul,x,y){const p=player,ox=p.x,oy=p.y;if(x!=null){p.x=x;p.y=y;}try{return withSk(id,5,()=>withLvm(lvMul(5)*(mul||1),()=>fireSkillBase(id,5)));}finally{p.x=ox;p.y=oy;}}
// 回响

// 巨化：招式变大
// （巨化的预处理搬到 core/atk.js 的 atkBig）
// 打中时的变招：化火、寒劲、积印、连锁、分裂、气势
let V59IN=0;

// 击杀：爆体、化火溅射

// 每帧：随身、护身、足迹、法相、化龙


