// 精英体质。索引只表示来源，不能用作威力或品质。
const Elite114=(()=>{
'use strict';
const {abs,PI,sin,cos,min,max,hypot,atan2,ceil,floor,round}=Math;
const specs={
  '身法':[7.2,16.8,'#7de4df'],'控场':[6.6,18,'#a1baff'],'追击':[9,14.4,'#ffae75'],
  '清群':[6,25.2,'#f9d37b'],'护身':[5.4,15,'#96dfa5']
};
const list=[
 ["裂锋","回身裂空斩","身法",0,2,50,"裂","回斩","向前穿过一排敌人，沿途留白痕。两秒内再按可沿原线杀回，白痕随之裂开。不回头，白痕也会自行炸开。","去程占 50%，白痕占 30%，回斩占 20%。白痕不重复爆炸，回斩必须沿原线。","用扳手或醉仙九剑提前引爆白痕，两秒内仍可回斩。"],
 ["骨刃统领","白骨刀身","清群",6,6,50,"骨","收刀","双臂长出弯刃，先甩三片骨刀。随后每出一招，最远的一片直线飞回掌心。收招时余刀齐回。","每片只回收一次。三条路线交叉可以打同一人，但有单体上限。","先用一指禅打穿前排，再横移。下一招收刀时，骨刀横切刚赶来的第二排。"],
 ["酸液督军","蚀甲潮","控场",0,4,58,"蚀","-","向前泼出扇形酸浪，命中后破甲两秒。留在酸里的敌人最多被破甲四秒。","只让自己的武功多打 8%，不叠加。破甲加出的伤害和收尾酸伤共用余量。","等飞剑归鞘把怪卷到一处，再把酸浪泼进漩涡。"],
 ["虫群主宰","万虫归巢","追击",6,6,45,"虫","合击","虫甲覆肩，六只刃虫扑向目标后返回。你最后打中的敌人会被虫群盯上，收招时六虫一齐追击它。","六只虫各扑一次，随后回到肩甲。换目标不加次数，收招仅能合击一次。","黑虎掏心会找血厚的目标。它一出手，虫群就从小怪身上转去围攻主将。"],
 ["甲壳攻城兽","铁甲破阵","清群",6,6,47,"甲","卸甲","肩甲合拢向前撞。期间冲刺变成肩撞，被武功击飞的小怪也能撞伤后排。","每个小怪只能连撞一次。对推不动的目标改为原地震击，两种伤害不重复。","当阳大吼和游龙十八爪的击退也能让小怪相撞。先绕到怪群一侧，再开甲。"],
 ["幽影刺客","幽影刺客","身法",5,5,52,"影","补刺","闪到敌人背后刺一刀，冲刺时留下诱饵。收招时最近的诱饵补刺，没有诱饵则本体近身补刺。","最多两个诱饵，只补一次。首领不会被强行转向，人仍会受伤。","扑朔迷离步留下的爆炸残影也能充当诱饵。看准敌人扑过去再撤。"],
 ["孢子巫母","寄生花","追击",0,3,48,"寄","引爆","三枚孢子钉住前排，三秒后爆开，可提前引爆。宿主死后，孢子带着剩余时间跳向强敌。","只跳一次，不刷新时间或产生新孢子。单挑时三枚可以寄生同一人。","先往杂兵群里撒孢子，再用永字剑气清场。等孢子跳到精英身上，一起引爆。"],
 ["爆囊工兵","滚地雷","清群",0,2,51,"雷","引爆","向前滚出三枚火囊，滚过时灼伤沿途敌人。撞敌即停，两秒后炸开，可用击退武功打走或再按引爆。","同一敌人吃第一颗全伤，后两颗各算一半。推走后不重置引信。","等负荆棍法快转起来时放雷，借横扫把火囊一起送进后排。"],
 ["陆战队长","合围令","清群",0,3,46,"旗","集火","向目标插旗，两队虚影立即从左右夹射。三秒内再按一次，剩余箭雨集中落在旗旁。","两队合计六轮。收拢只改落点，不额外补箭。","用飞剑归鞘把小怪拉到旗下再合围。只有一个首领时可以直接收线。"],
 ["狙击手","一线穿星","追击",0,2,58,"星","开枪","打出定位弹。两秒内，你和目标之间的瞄线跟随走位。再按或到时，沿线射出一枪。","主目标吃主伤，穿透后排只分到余量。不随距离或命中人数无限增伤。","用扑朔迷离步绕到侧面，让瞄线穿过更多人。永字剑气命中的敌人会短暂亮出轮廓，方便排线。"],
 ["赤鳞族剑手","听刃还锋","护身",0,0.6,64,"锋","-","拔剑横斩，正面招架 0.6 秒。挡住时立刻把剑气送回出手者。","只挡一次普通攻击，最多抵掉生命上限的 8%。没挡到也打出第一刀。","赶在醉仙九剑出手前招架，成功后让接下来的第一道剑弧沿反击方向多走一段。"],
 ["赤鳞族曲速猎兵","赤电猎身","身法",6,6,50,"矛","收招","腿甲亮起，向前闪进掷矛。期间普通冲刺改为短距闪身，落地朝目标甩矛。","额外投矛最多两次。不补冲刺次数，不延长原有无敌。","用黑虎掏心给血厚的敌人定向，连续换两个角度，让矛贯穿沿途的小怪。"],
 ["赤鳞族重炮手","熔炉炮身","追击",6,6,48,"炮","泄热","肩炮展开，先轰一炮。移动蓄热，停步开炮。收招时打出余热。","蓄热炮最多三发，每秒至多一发。收招只用剩余热量，来回轻点不会凭空生热。","惊堂飞签会在命中的敌人身上留下准星。停步时炮口优先对准最近的准星。"],
 ["重盾卫","岩甲金身","护身",5,5,50,"盾","拍盾","举盾将正面的怪顶开。在接下来五秒内挡普通飞弹，收招时向前拍盾。","最多挡六枚或抵掉生命上限的 10%，先到即停。背后照常受伤。空盾也能拍击。","太极拳化掉的普通飞弹也能给盾蓄力。开盾接弹，转身把盾击送给追兵。"],
 ["镜像术士","镜身换位","身法",6,6,45,"镜","换位","按下时本体和镜身各扫一掌。镜身留在原地模仿接下来三次攻击。再按可交换位置并收招。","镜招保留推力，复制伤害每次最多取原招的 30%。三招共用剩余额度。提前换位会放弃剩余镜招。","趁当阳大吼快发动时分身，自己冲过怪群。两道气浪从两边对撞。若地面亮红圈，换位回去。"],
 ["炮台工程师","牵线炮台","控场",0,5,48,"弧","收线","在脚下架一座炮台并立即开炮。人和炮台间牵一道电弧，横移扫敌，五秒内可提前收线炸开。","每名敌人每秒最多受电两次。普通敌人减速 20% 一秒，不叠加。首领免减速仍受电击。","剑器舞扫过电弧可提前触发下一次电击，每秒命中上限不变。"],
 ["火卫","火围城","控场",0,3,49,"围","收圈","火墙向外扩大，三秒后向内卷回，也能提前收圈。普通敌人经过圈边会短暂停步。","每个方向只烧一次，停步每人只生效一次。首领站在中心不动也会吃到收圈伤害。","先用游龙十八爪把敌人推出火墙，再等飞剑归鞘把它们拉回来。"],
 ["圣焰祭司","不灭心火","护身",6,6,48,"心","放火","火衣覆身，先回复 6% 生命上限并震出火浪。接下来把溢出的治疗存成心火，收招时烧向周围。","只存相当于生命上限 8% 的溢出治疗。蓄满后不再增伤。没有溢出也有基础火浪。","满血时开启，配借命大法、血气方刚把多出来的治疗变成第二次爆发。残血时也能先救急。"],
 ["猎杀者","追命令","追击",0,4,47,"追","拔钉","钉伤强敌，四秒内自动瞄准的武功优先打它。每次有效出招加深一层钉伤，再按或到时拔钉穿刺。无强敌则选血最厚的小怪。","记三次有效出招，同一门隔一秒也能再记。多段攻击只记一次，目标倒下就在原地结算。","用醉仙九剑和惊堂飞签专打主将。看它要离场就提前拔钉。"],
 ["折叠师","折空回龙","清群",0,4,55,"龙","-","先在敌后开一道裂口，把掌劲倒着打回来。四秒内第一道穿过裂口的直线武功再折回一次。","只重放一次主要攻击，保留轻推，不复制眩晕、治疗或分裂。没有直线武功穿过时补一记回掌。","游龙十八爪先把敌人向外推，折返的爪劲再把它们推回你的剑阵。"],
 ["镜卫","碎镜法身","清群",6,6,45,"碎","齐发","三片镜甲旋开打退近敌。每用一门不同武功点亮一面镜子，收招时从不同方向射出短劲。","一面只打一道，使用本招强度。重复出招每隔两次也能点亮下一面。","惊堂飞签、醉仙九剑和一指禅分别点亮三面镜子，等敌人挤在一起再放。"],
 ["裂隙猎手","三门伏杀","身法",0,2,48,"门","突入","目标周围出现三道裂隙，第一道立即出刀。两秒内选方向再按，从侧面突入。等到期则只发刀气。","只突入一次。留在远处时，追击段威力减半，换取安全距离。","准备用负荆棍法就突进去，配一指禅就留在外面。"],
 ["适应猎犬王","百变猎形","护身",6,6,52,"猎","蜕壳","化为猎犬扑咬。清除已有或接下来的一种普通减速、灼烧或中毒，蜕壳同时扑向敌人。","整次只解除一种普通异常，最多消去两秒。未中异常时收招也会甩出蜕壳。","扑朔迷离步的残影可以吸引蜕壳扑向残影位置。先把敌人骗过去，再让蜕壳追上。"],
 ["嫁接武僧","移花接木","控场",0,3,54,"枝","-","打出带毒枝刺，缠住首批敌人半秒。把最近造成的流血、灼烧或中毒附到三秒内的下一招上。没有异常时用自带的毒。","只传一代，最多影响五人。首领免疫异常则改为短刺，三秒内无招可接也会补刺。","先用龙啸九天点火，再用移花接木。让下一轮永字剑气把火送到别处。"],
 ["血肉方碑","共生碑身","护身",6,6,53,"碑","碎碑","立碑震开近敌。保留石碑可分担一次伤害，提前收招则震碎石碑，主动打伤附近的敌人。","分担一次，最高为生命上限的 10%。分担后石碑消失。没分担也没手动收招时，到期自行震开。","借飞剑归鞘把怪拉到碑下。危险时先留碑保命。"],
 ["重力法警长","沉星令","控场",0,3,45,"沉","收星","黑星落下，立即把周围小怪拉向一点。三秒内再按或到时，第二次收紧并炸开。","每次最多拉六个小怪。对免控目标改打原地震波，不打断首领的动作。","第一次收紧后等霸王掌落下。若当阳大吼把怪推开，第二次收星正好把它们拽回来。"],
 ["执刑官","双龙锁","控场",0,4,46,"锁","-","抛链击中两人并拉近，四秒内攻击其中一个可传伤。只有一人就把另一头钉进地面，收链时震伤它。","传递原始命中伤害的 20%，不能来回传递。没有传伤时才有收链震伤。","把链子挂在强敌和前排小怪之间。黑虎掏心抓强敌，惊堂飞签清前排，两边都挨打。"],
 ["黑洞工程师","吞星真身","护身",5,5,50,"吞","压弹","张开随身体移动的黑洞，先震开近敌并吸收附近普通飞弹。收招时压成重弹打出。","全向最多吞五枚或抵掉生命上限的 8%，先到即停。已化掉的弹只计一次蓄力。空场能发基础重弹。","太极拳、飞剑归鞘化掉的普通飞弹也能蓄力。边走边吞，把重弹留给追上来的精英。"],
 ["锁天狱主","锁影钉","控场",0,4,56,"钉","-","先拍一掌，钉住敌人的影子四秒。本体可以移动，打中影子也伤本体。结束时钉子再震一次。","同时只能钉一个。原武功扫到影子和本体只结算一次。对站着不动的敌人也有收尾震击。","预判白昼要突进时先锁影，再冲出红圈。霸王掌砸在旧位置依然有效。"],
 ["寂阳","三阳法身","清群",6,6,45,"阳","引爆","先在脚下落下一轮太阳。随后冲刺在起点留下一轮，最多再放两轮。收招时依次引爆，没放下的在身边炸开。","三轮共享总伤害，同一人被多轮打中时，后两轮各计首轮的一半。","用扑朔迷离步排成三角，永字剑气掠过一轮太阳即可令它先爆，不会多出一轮。"],
 ["封卷星官","开卷重演","追击",0,2,52,"卷","-","打出金页，重演上一门已命中的攻击武功一次。开场还没有记录就等两秒，学这期间的第一招。","重演伤害最多按原招 60% 计算，不得超过本招余量。不复刻整串合招。两秒内没招可学则补一页。","看见霸王掌落地再按，紧跟第二掌。想重演游龙十八爪，就等爪劲先打中。"],
 ["万法天尊","千手法相","清群",6,6,46,"掌","收招","六臂展开先打一排掌。近身出招时，另一只手在远敌旁补掌。单挑改从目标身后夹击。","每秒最多补一掌，总共四掌。扳手也能引掌，多段攻击只计一次出招。","负荆棍法扫脚下，法相打远处。战场只剩一个首领时，棍和掌从两面同时打到它。"],
 ["焚天监使","青焰真身","追击",6,6,49,"焰","倒烧","把青火按在目标身上，让它走过的地方留下一线青火。收招时沿路倒烧。目标不动，火就聚在脚下。","同一人最多吃三次倒烧。瞬移不延长火路，反复走同一小段不会无限叠火。","让黑虎掏心帮你找到血厚的目标。点燃后用游龙十八爪推出一条火路，再收火。"],
 ["赫隆","四门天炮","追击",0,3,49,"轰","齐射","四座小炮一齐展开，第一炮立即轰出。随后三秒，停步发炮。再按或到时，余炮轰向最后落点。","总计四发。停步可以分配落点，集中发射没有额外倍率。","先边走边停，把散兵分开炸。飞剑归鞘把敌人卷到一起时，把剩下的炮一次打完。"],
 ["裁决官","断枷金身","护身",5,5,53,"枷","砸链","甩出两截断链，挣脱已有的普通束缚，或在接下来顶住一次普通牵引。收招时将断链砸回去。","解控和防牵引共用一次机会。不能挣脱剧情锁链。没有牵引时也有一次正面重砸。","当阳大吼可以把甩出去的断链再震远一截。没有异常状态也能主动开路。"],
 ["万星监牢 · 典狱长","百牢开门","护身",0,3,45,"牢","合围","踹开牢门，两排囚徒虚影冲出，挡弹并撞开小怪。三秒内再按可提前合围。","两路共挡四枚普通弹或生命上限的 7%，先到即停。合围后不再挡弹。","招安符收来的同伴会跟着队伍冲锋。没有同伴也能放出两排虚影。"],
 ["篡史人","改写一笔","身法",0,4,50,"墨","回返","先用墨刃扫出一圈，脚下留印四秒。再按回到墨印处，沿走过的路线斩出墨痕。到时只斩墨痕。","同一敌人只吃一次墨痕。回位置不回生命、冷却或战斗阶段，不能穿墙。","借扑朔迷离步冲进敌群，等剑器舞扫完再回去。若留印处亮起红圈就留在原地。"],
 ["压城神钉","定山真身","控场",6,6,46,"山","踏地","双足落地震退敌人，站稳积攒地劲，下一步踏裂地面。推不动的目标在原地受余震。","两秒蓄满，全程最多踏地两次。小幅摇杆抖动不重复计算。","用太极拳撑过站稳的两秒，赶在敌人贴身前踏出重震。"],
 ["封锁舰队 · 督军","破阵舰甲","身法",6,6,50,"翼","齐射","向前滑出半个冲刺身位，舰翼齐射，展开一条火力通道。冲刺可以转动通道。收招时两翼再射一次。","滑步不无敌。通道内的武功最多额外穿透两个目标，已能全穿透的招式只帮助齐射瞄准。","朝人群最深处冲一次，紧接着让惊堂飞签、永字剑气沿通道打穿前排。"],
 ["四席禁军统领","四相禁卫","身法",6,6,46,"枪","震开","先刺出第一枪。随后大幅转向可朝新方向短滑并刺一枪。第四枪、再按或到时，枪痕一起震开。","只记三次转向，至少转 60 度且间隔半秒。滑步不无敌，提前收招就放弃没出的枪。","贴近强敌用醉仙九剑缠斗，绕身变向，把四道枪痕留给同一个目标。"]
].map(([from,n,role,dur,time,pct,mark,again,desc,cost,combo],id)=>{
 const [one,all,c]=specs[role];
 return {id,from,n,role,dur,time,first:pct/100,mark,again,desc,cost,combo,one,all,c}
});
const stage4={1:28,2:29,3:30,6:31,7:32};
const stage5={gun:33,court:34,cages:35,archive:36,hold:37,convoy:38,guards:39};
const valid=id=>Number.isInteger(id)&&id>=0&&id<list.length;
const merge=(...xs)=>[...new Set(xs.filter(Array.isArray).flat().filter(valid))];
const fresh=()=>({known:[],eq:-1});
const modern=(r=run)=>!!r?.forms114&&Array.isArray(r.forms114.known);
function equip(r=run){
 if(!modern(r))return null;
 const t=r.forms114;
 return valid(t.eq)&&t.known.includes(t.eq)?list[t.eq]:null
}
function lab(r){r.forms114={known:list.map(q=>q.id),eq:0,lab:true};r.tbag=[];r.teq=null;r.tch=0;r.tStealQ=[]}
function idOf(b,e){
 if(!b||b.team83||b.trial88||b.eliteFled||b.ambush||e&&e===b.rival)return -1;
 if(b.open78)return e===b.open78?0:-1;
 if(b.kind!=='elite'||!e||e!==b.elite||e===b.boss)return -1;
 if(b.a98)return stage5[b.a98.key]??-1;
 if(b.a84)return stage4[b.a84.i]??-1;
 return list.findIndex(q=>q.id>0&&q.id<28&&[e.cfg?.n,e.name,e.title].some(s=>s&&s.split(' · ').includes(q.from)))
}
function learn(b){
 if(!modern()||!b?.won||b.dead||b.lesson114!=null||run.hp<=0)return;
 const e=b.open78||b.elite,id=idOf(b,e);
 if(!valid(id)||(b.open78?!(b.first81?.paid&&b.chest?.opened):!e?.dead))return;
 const t=run.forms114;
 b.lesson114=id;
 if(t.known.includes(id))return;
 t.known.push(id);if(!equip())t.eq=id;
 b.got114=id;
 if(b.a98)t.pending=id;
 if(!t.lab){
   const s=bestGet();s.known114=merge(s.known114,[id]);bestSet(s)
 }
}
function route(r,s,v){
 if(!modern(r)||r.forms114.lab)return;
 const old=s.routes114;
 s.routes114={serial:v.serial,ids:merge(old?.serial===v.serial?old.ids:[],r.forms114.known)};
}
function tower(r){
 if(!modern(r)||r.forms114.lab)return;
 const c=bestGet().routes114;
 if(c?.serial===r.serial78&&c?.serial){
  r.forms114.known=merge(r.forms114.known,c.ids);
  if(!equip(r))r.forms114.eq=r.forms114.known[0]??-1
 }
}
const key=()=>TOUCH.dev?'夺':'Q';
function glyph(q){return '<span class="em114" aria-hidden="true">'+q.mark+'</span>'}
function badge(q){return q.role+' · '+(q.dur?'变身 '+q.dur+' 秒':'主动')}
// 战利品直接入袋。换上按钮不参与原有的卡片选择。
function offer(b){
 if(!modern())return '';
 const t=run.forms114,q=list[b?b.got114:t.pending];
 if(!q)return '';
 const on=t.eq===q.id;
 return '<aside class="won114" style="--qc:'+q.c+'" data-lesson114="'+q.id+'">'+glyph(q)+'<div><strong>学会了 · '+q.n+'</strong>　<small>'+badge(q)+'</small><div>'+(q.id===0?'按「'+key()+'」穿过去，2 秒内再按杀回来。留在原地，白痕也会炸开。':q.desc)+'</div></div><button class="change114" data-on114="'+q.id+'" '+(on?'disabled':'')+'>'+(on?'已装备':'换上')+'</button></aside>'
}
function library(can,archive=false,role='全部'){
 const t=modern()?run.forms114:fresh(),known=archive?merge(bestGet().known114):merge(t.known);
 const ids=archive?list.map(q=>q.id):known.sort((a,b)=>(b===t.eq)-(a===t.eq));
 const filters=can&&ids.length>5?'<div class="tabs114" aria-label="招式用途">'+['全部',...Object.keys(specs)].map(x=>'<button data-role114="'+x+'" aria-pressed="'+(x===role)+'">'+x+'</button>').join('')+'</div>':'';
 const header='<div class="head114"><b>'+(archive?'精英招式图鉴':'精英招式')+'</b>　'+known.length+' / 40　·　'+(t.lab&&!archive?'临时试招':archive?'记录历次学过的招式':'本场只带一招')+'</div>';
 return '<section class="book114">'+header+'<p>击败正式精英学招。按「'+key()+'」发动，冷却 12 秒。变身时再按可提前收招。'+(archive?'新一轮重新学，图鉴保留。':can?'选中后可直接换上。':'战斗中不能换招。')+'</p>'+filters+'<div class="grid114">'+ids.filter(i=>role==='全部'||list[i].role===role).map(i=>{
  const q=list[i],on=t.eq===i&&!archive,found=known.includes(i);
  if(!found)return '<div class="row114 sealed114"><div>尚未领悟　·　'+q.from+'</div></div>';
  return '<article class="row114'+(on?' hot114':'')+'" style="--qc:'+q.c+'"><header>'+glyph(q)+'<div><strong>'+q.n+'</strong><small>'+badge(q)+' · '+q.from+'</small></div>'+(can?'<button class="change114" data-on114="'+i+'" '+(on?'disabled':'')+'>'+(on?'已装备':'换上')+'</button>':'')+'</header><p>'+q.desc+'</p><small>'+q.cost+'</small><p class="pair114">'+q.combo+'</p></article>'
 }).join('')+'</div></section>'
}
function panel(){
 if(!modern()||state==='battle')return;
 if(document.getElementById('loadout114')?.parentNode===UI)return;
 const box=document.createElement('section');box.id='loadout114';box.setAttribute('role','dialog');box.setAttribute('aria-label','选择精英招式');
 const prev=uiKey,old=state;
 box.innerHTML='<div class="tray114"><div class="top114"><b>历飞雨　/　随身招式</b><button class="change114" id="return114">返回</button></div><div class="inside114">'+library(true)+'</div></div>';
 UI.appendChild(box);
 const close=()=>{box.remove();uiKey=prev;state=old};
 uiKey=ev=>{if(ev.code==='Escape')close()};
 box.querySelector('#return114').onclick=close;box.querySelector('#return114').focus()
}
function change(i){
 const t=run?.forms114;if(!modern()||state==='battle'||!valid(i)||!t.known.includes(i))return false;
 t.eq=i;
 if(state==='map'&&!t.lab){
  if(run.act===5)Act84.write('wlxcz_act5_progress',run);
  else if(run.act===4)Act84.write('wlxcz_act4_progress',run);
  else Save97.checkpoint()
 }
 return true
}
document.addEventListener('click',ev=>{
 const filter=ev.target.closest?.('[data-role114]');
 if(filter&&filter.isConnected){
  const wrap=filter.closest('.inside114');if(!wrap)return;
  ev.preventDefault();ev.stopPropagation();
  wrap.innerHTML=library(true,false,filter.dataset.role114);wrap.scrollTop=0;return
 }
 const btn=ev.target.closest?.('[data-on114]');
 if(!btn||btn.disabled||!btn.isConnected||!change(+btn.dataset.on114))return;
 ev.stopPropagation();ev.preventDefault();const q=equip();
 const parent=btn.closest('.inside114');
 if(parent){const role=parent.querySelector('[data-role114][aria-pressed="true"]')?.dataset.role114||'全部';parent.innerHTML=library(true,false,role);parent.scrollTop=0}
 const c=document.querySelector('#tal99,#bag98');if(c)c.textContent='招式 · '+q.n;
 for(const x of UI.querySelectorAll('.won114 [data-on114]')){x.disabled=+x.dataset.on114===q.id;x.textContent=x.disabled?'已装备':'换上'}
},true);
function hint(b,e){
 const q=list[idOf(b,e)];
 return q?'击败后学会「'+q.n+'」 · '+badge(q):'天赋属于对手，不能夺取。'
}
const pos=o=>({x:o.x,y:o.y}),len=(o,v)=>hypot(o.x-v.x,o.y-v.y),to=(o,v)=>atan2(v.y-o.y,v.x-o.x);
const ray=(o,a,d)=>({x:o.x+d*cos(a),y:o.y+d*sin(a)});
const live=e=>e&&!e.dead&&e.hp>0&&!(e.charmT>0)&&!e.drill112&&!e.shade114;
const major=e=>e&&(e.big||e.duel84||e===battle.elite||e===battle.champ||e===battle.boss||e===battle.rival);
const qnow=()=>battle?.q114;
const targets=()=>battle.enemies.filter(live);
function best(o=player,range=730,priority=true,exclude=null){
 let e=null,d=Infinity;
 for(const x of battle.enemies){if(!live(x)||x===exclude)continue;
  const r=len(x,o);if(r>range)continue;
  const cost=r-(priority&&major(x)?900:0);if(cost<d){e=x;d=cost}
 }return e
}
function stick(){
 const x=+(!!(keys.KeyD||keys.ArrowRight))-+(!!(keys.KeyA||keys.ArrowLeft))+(TOUCH.on?TOUCH.mx||0:0);
 const y=+(!!(keys.KeyS||keys.ArrowDown))-+(!!(keys.KeyW||keys.ArrowUp))+(TOUCH.on?TOUCH.my||0:0);
 return hypot(x,y)>.2?atan2(y,x):null
}
function move(v){
 const p=player,b=battle;
 if(b.v68s?.root>b.time||p._frz?.t>0||b.a84?.ready||b.a84?.unseal)return;
 p.x=v.x;p.y=v.y;
 if(b.a98){p.x=clamp(p.x,-365,365);p.y=clamp(p.y,-220,220)}
 if(b.twin?.down===2){const x=min(530,VW*.4),y=min(310,VH*.37);p.x=clamp(p.x,b.twin.x-x,b.twin.x+x);p.y=clamp(p.y,b.twin.y-y,b.twin.y+y)}
}
function within(e,a,z,w){
 const dx=z.x-a.x,dy=z.y-a.y,t=clamp(((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
 return hypot(e.x-a.x-t*dx,e.y-a.y-t*dy)<=w+(e.r||10)
}
function shove(e,o,n){
 if(!live(e)||major(e))return;
 const a=to(o,e);e.kbx=(e.kbx||0)+cos(a)*n;e.kby=(e.kby||0)+sin(a)*n
}
function fx(q,o,v,r=0,kind='cut'){
 const a=battle.fx114||(battle.fx114=[]);if(a.length>34)a.shift();
 a.push({o:pos(o),v:pos(v),r,kind,c:q.c,t:battle.time,i:q.id})
}
// 所有追加段都通过原有减伤、锁血、复活与击杀路径。预算按出手快照结算。
function hit(q,group,k,flat=Infinity){
 if(!(k>0)||q.busy||battle.won||battle.dead)return;
 const rows=[];let sum=0;
 for(const e of new Set(group)){
  if(!live(e))continue;
  const n=min(q.one*k,flat,q.one-(q.paid.get(e)||0));
  if(n>=.5){rows.push([e,n]);sum+=n}
 }
 if(!sum)return;
 const scale=min(1,q.left/sum),save=CUR_SK;
 try{q.busy=true;CUR_SK='talent';
  for(const [e,n] of rows){
   const d=floor(n*scale+1e-7);
   if(d<1||!live(e)||battle.won)continue;
   q.left-=d;q.paid.set(e,d+(q.paid.get(e)||0));
   rawDmg(e,e.shield?d*.15:d,q.c)
  }
 }finally{CUR_SK=save;q.busy=false}
}
function wave(q,o,r,k,kb=0,flat=Infinity){
 fx(q,o,o,r,'ring');const es=targets().filter(e=>len(e,o)<=r+(e.r||0));
 if(kb)for(const e of es)shove(e,o,kb);
 hit(q,es,k,flat);return es
}
function cut(q,o,v,w,k,flat=Infinity){
 fx(q,o,v,w);const es=targets().filter(e=>within(e,o,v,w));hit(q,es,k,flat);return es
}
function pierce(q,o,a,d,w,k){return cut(q,o,ray(o,a,d),w,k)}
function bolt(q,o,e,k,flat=Infinity){if(!live(e))return;fx(q,o,e,12,'spear');hit(q,[e],k,flat)}
function seek(q){return live(q.e)?q.e:best()}
function under(q,t){return battle.time-q.t<t-1e-6}

function begin(q){
 const p=player,{id:i,a,e,o,first:f}=q;
 const at=e?pos(e):ray(o,a,180);q.at=at;
 switch(i){
 case 0:
  move(ray(o,a,182));q.end=pos(p);q.marks=cut(q,o,p,46,f);break;
 case 1:
  q.knives=[-.42,0,.42].map(j=>ray(o,a+j,231));
  for(const k of q.knives)cut(q,o,k,34,f/2);
  break;
 case 2:
  q.acid=ray(o,a,134);q.wet=new Map();q.acidArea=v=>len(v,o)<310+(v.r||0)&&cos(to(o,v)-a)>.42;
  for(let r=-2;r<3;r++)fx(q,o,ray(o,a+.45*r,260),30);
  for(const v of targets())if(q.acidArea(v))q.wet.set(v,2);
  hit(q,[...q.wet.keys()],f);break;
 case 3:for(let n=0;n<6;n++)fx(q,ray(o,a+n*PI/3,50),at,9,'spear');hit(q,[e],f);break;
 case 4:q.bump=new Set();move(ray(o,a,115));for(const v of cut(q,o,p,56,f))shove(v,o,270);break;
 case 5:q.decoys=[];move(ray(at,a,44));cut(q,o,p,39,f);break;
 case 6:{
  const pool=targets().sort((x,y)=>len(o,x)-len(o,y)).slice(0,3);
  q.seeds=Array.from({length:3},(_,n)=>({e:pool[n]||e,jump:false}));
  for(const x of q.seeds)fx(q,o,x.e,11,'spear');
  hit(q,q.seeds.map(x=>x.e),f);break}
 case 7:{
  q.mines=[-.36,0,.36].map(j=>{
   const v=ray(o,a+j,204);
   const enemy=targets().filter(x=>within(x,o,v,30)).sort((x,y)=>len(x,o)-len(y,o))[0];
   return enemy?pos(enemy):v
  });
  const rows=targets().filter(x=>q.mines.some(v=>within(x,o,v,38)));
  for(const v of q.mines)fx(q,o,v,19,'spear');
  hit(q,rows,f);break}
 case 8:q.next=.5;q.round=1;arrows(q,f);break;
 case 9:case 18:case 32:
  bolt(q,o,e,f);q.path=[at];q.stacks=0;break;
 case 10:q.guard=1;pierce(q,o,a,170,87,f);break;
 case 11:move(ray(o,a,96));pierce(q,o,a,400,44,f);break;
 case 12:q.heat=0;q.prev=pos(o);q.lastShot=-1;blast(q,f);break;
 case 13:case 27:case 35:
  q.absorb=0;q.loads=0;q.blocked=0;q.maxBul=i===13?6:i===27?5:4;q.guardHp=floor(q.hp*(i===13?.10:i===27?.08:.07));
  if(i===35){q.lanes=[ray(o,a+PI/2,48),ray(o,a-PI/2,48)];for(const z of q.lanes)for(const v of pierce(q,z,a,245,45,f))shove(v,o,160);
   for(const x of battle.enemies)if(x.charmT>0){x.kbx=cos(a)*210;x.kby=sin(a)*210}
  }else wave(q,i===13?ray(o,a,51):o,115,f,230);break;
 case 14:q.mirror=pos(o);wave(q,o,122,f/2);pierce(q,o,a,170,76,f/2);break;
 case 15:q.edged=new Map();q.next=.5;bolt(q,o,e,f);break;
 case 16:q.stop=new Set();q.front=new Set();q.next=0;firewall(q,40);break;
 case 17:q.fire=0;healAmt(q.hp*.06);wave(q,p,158,f);break;
 case 19:q.rift=ray(at,a,95);cut(q,q.rift,o,57,f);break;
 case 20:q.mirrors=new Set();q.repeat=0;wave(q,o,158,f,185);break;
 case 21:q.doors=[0,2*PI/3,-2*PI/3].map(d=>ray(at,a+d,89));cut(q,q.doors[0],at,42,f);break;
 case 22:move(ray(o,a,min(90,len(o,at))));cut(q,o,p,63,f);cleanse(q);break;
 case 23:q.ail=battle.ail114&&battle.time-battle.ail114.t<4?battle.ail114.kind:'poison';
  for(const x of pierce(q,o,a,290,45,f))if(!major(x))x.stunT=max(x.stunT||0,.5);
  break;
 case 24:q.guard=1;wave(q,o,136,f,186);break;
 case 25:pull(q,f);break;
 case 26:{
  const second=best(e,410,false,e);q.pair=[e,second].filter(Boolean);
  fx(q,o,at,12,'chain');if(second){
    const mid={x:(e.x+second.x)/2,y:(e.y+second.y)/2};for(const v of q.pair)shove(v,mid,-260)
  }
  hit(q,q.pair,f);break}
 case 28:q.phase=battle.a98?.phase;q.shade={...at,r:e.r||27,hp:1e8,maxHp:1e8,dead:false,big:true,shade114:true,kbx:0,kby:0,mass:1};q.duplicates=new WeakMap();bolt(q,o,e,f);break;
 case 29:q.suns=[pos(p)];wave(q,p,129,f);break;
 case 30:bolt(q,p,e,f);if(battle.echo114)copy(q,battle.echo114);break;
 case 31:pierce(q,o,a,265,95,f);q.next=0;break;
 case 33:q.next=.2;q.aim=pos(at);wave(q,at,119,f);break;
 case 34:for(const j of [-1,1])pierce(q,o,a+j*.29,206,63,f);unchain(q);break;
 case 36:q.path=[o];wave(q,o,115,f);break;
 case 37:q.stand=0;q.prev=pos(o);wave(q,o,128,f,175);break;
 case 38:move(ray(o,a,64));q.road=a;q.extra=2;wings(q,f);break;
 case 39:q.turn=a;q.next=.5;q.pokes=new Set(pierce(q,p,a,212,47,f));break
 }
}
function use(){
 const b=battle,p=player,t=equip();
 if(!t||!b||!p||state!=='battle'||b.won||b.dead||b.paused||b.scene78||b.twin?.down===1||b.a84?.unseal)return false;
 const prev=qnow();
 if(prev){
  if(prev.again!=='-'&&b.time-prev.t>=.07)finish(prev,true);
  return false
 }
 if(b.time+1e-6<(b.ready114||0))return false;
 let e=best();const i=t.id;
 if([3,5,6,9,15,18,19,21,26,28,30,32,33].includes(i)&&!e)return false;
 if(i===18&&!major(e))e=targets().filter(x=>len(p,x)<730).sort((x,y)=>y.hp-x.hp)[0]||e;
 const a=stick()??(e?to(p,e):atan2(p.dy||0,p.dx||1));
 const unit=tPD();
 const q=b.q114={...t,t:b.time,a,o:pos(p),e,hp:S.maxHp,one:t.one*unit,left:t.all*unit,
  remaining:1-t.first,paid:new Map(),n:0,next:0,dt:0};
 b.ready114=b.time+12;
 setPose(t.dur?'palm':'wrench',a,.21);sfx(t.dur?'palm':'slash');puff(p.x,p.y-8,7,t.c,136,3,.27);
 begin(q);return true
}
function detonate(q){
 if(q.detonated)return;q.detonated=1;
 if(q.id===0){for(const e of q.marks)if(live(e))fx(q,e,e,36,'ring');hit(q,q.marks,.3)}
 else if(q.id===6)for(const s of q.seeds)wave(q,s.e,76,q.remaining/3)
}
function volley(q,group,k){
 const a=targets(),count=new Map();
 for(const o of group){fx(q,o,o,122,'ring');for(const x of a)if(len(o,x)<122+x.r)count.set(x,(count.get(x)||0)+1)}
 for(const n of [1,2,3])hit(q,[...count].filter(e=>e[1]===n).map(e=>e[0]),k*(n+1)/4)
}
function arrows(q,k){
 const o=q.at;
 for(const n of [-1,1]){const x=ray(o,q.a+PI/2,190*n);fx(q,x,o,14,'spear')}
 hit(q,targets().filter(x=>len(x,o)<98+x.r||(!q.together&&within(x,ray(o,q.a+PI/2,190),ray(o,q.a-PI/2,190),24))),k)
}
function blast(q,k){
 const v=live(q.sight)?q.sight:best();if(!v)return;
 fx(q,player,v,13,'spear');wave(q,v,89,k)
}
function recall(q){
 const x=q.knives.pop();if(x)cut(q,x,player,38,q.remaining/2)
}
function pull(q,k){
 const a=targets().filter(e=>len(e,q.at)<196+e.r).sort((x,y)=>len(x,q.at)-len(y,q.at));let n=0;
 for(const e of a)if(!major(e)&&n++<6){
  shove(e,q.at,-310);e.x+=(q.at.x-e.x)*.42;e.y+=(q.at.y-e.y)*.42;fx(q,e,q.at,10,'chain')
 }
 wave(q,q.at,191,k)
}
function firewall(q,r){
 const fresh=targets().filter(e=>!q.front.has(e)&&len(e,q.o)<r+e.r);
 for(const e of fresh){q.front.add(e);if(!major(e))e.stunT=max(e.stunT||0,.28)}
 hit(q,fresh,q.first);q.radius=r
}
function unchain(q){
 if(q.freed)return;
 const b=battle;
 if(b.v68s?.root>b.time){b.v68s.root=0;b.v68root=null;q.freed=true}
}
function cleanse(q){
 if(q.clean)return;
 const b=battle,p=player;
 for(const [key,kind] of [['_slowT','slow'],['_poi','poison'],['_burnT','burn']]){
  if(!(p[key]>0||b.v68s?.[kind]>b.time))continue;
  p[key]=max(0,(p[key]||0)-2);if(b.v68s)b.v68s[kind]=max(0,(b.v68s[kind]||0)-2);
  q.clean=true;break
 }
}
function wings(q,k){
 for(const j of [-1,1]){
  const from=ray(player,q.road+j*PI/2,46);
  pierce(q,from,q.road,355,51,k)
 }
}
function copy(q,rec){
 if(q.copied||!rec)return;
 q.copied=true;const e=seek(q);
 if(e)echo(q,player,e,rec,q.remaining,.60)
}
function echo(q,o,e,rec,k,factor){
 const a=to(o,e),cap=rec.d*factor;
 if(['hama','anran','qiankun','bangfa','xixing','taiji'].includes(rec.id)){
  const at=['anran','qiankun'].includes(rec.id)?e:o;
  wave(q,at,rec.id==='hama'?191:142,k,rec.id==='hama'?170:0,cap)
 }else{
  const es=cut(q,o,ray(o,a,max(170,len(o,e)+24)),rec.id==='xianglong'?60:35,k,cap);
  if(rec.id==='xianglong')for(const v of es)shove(v,o,140)
 }
}
function finish(q,manual=false){
 if(qnow()!==q)return;
 const b=battle,p=player,e=seek(q),k=q.remaining,a=stick()??(e?to(p,e):q.a);
 switch(q.id){
 case 0:detonate(q);if(manual){move(q.o);cut(q,q.end,p,53,.2)}break;
 case 1:while(q.knives.length)recall(q);break;
 case 2:wave(q,q.acid,183,k);break;
 case 3:if(e)for(let i=0;i<6;i++)bolt(q,ray(p,i*PI/3,39),e,k/6);break;
 case 4:if(!q.n)wave(q,p,141,k*.55);break;
 case 5:{const o=q.decoys.at(-1)||p;wave(q,o,125,k);break}
 case 6:jump(q);detonate(q);break;
 case 7:volley(q,q.mines,k);break;
 case 8:q.together=true;wave(q,q.at,114,k*(6-q.round)/5);break;
 case 9:if(e){const v=ray(p,to(p,e),max(460,len(p,e)+175));fx(q,p,v,16,'spear');hit(q,[e],k);hit(q,targets().filter(x=>x!==e&&within(x,p,v,32)),k*.55)}break;
 case 12:if(q.heat>0)blast(q,k*min(1,q.heat/100)/3);break;
 case 13:wave(q,ray(p,a,69),143,k*(.62+.38*q.loads/6),220);break;
 case 14:if(manual){fx(q,p,q.mirror,25,'chain');move(q.mirror)}break;
 case 15:wave(q,q.o,170,k*(1-.06*q.n));break;
 case 16:wave(q,q.o,q.radius+30,k);break;
 case 17:wave(q,p,175,k*(.35+.65*q.fire/(q.hp*.08)));break;
 case 18:wave(q,q.e,78,k*(.4+.2*q.stacks));break;
 case 19:if(!q.fold)cut(q,q.rift,p,70,k);break;
 case 20:{let n=0;for(const x of q.mirrors){const d=n++*PI*2/3+a,o=ray(p,d,153);cut(q,o,ray(p,d,-150),55,k/3)}break}
 case 21:{const o=manual?ray(q.at,a,89):q.doors[1];if(manual)move(o);cut(q,o,q.at,62,k*(manual?1:.5));break}
 case 22:{const o=q.husk||p;const v=q.husk||e||p;cut(q,p,v,48,k*.5);wave(q,v,97,k*.5);break}
 case 23:if(!q.graft)pierce(q,p,a,305,63,k);else while(q.ticks>0)puncture(q);break;
 case 24:if(q.guard)wave(q,q.o,191,k,185);break;
 case 25:pull(q,k);break;
 case 26:if(!q.transferred)wave(q,q.e,102,k);break;
 case 27:wave(q,e||ray(p,a,175),108,k*(.58+.42*q.loads/5));break;
 case 28:if(live(q.e)&&q.phase===b.a98?.phase)bolt(q,q.at,q.e,k);break;
 case 29:{const batch=q.suns.filter(z=>!z.spent);while(q.suns.length<3){q.suns.push(pos(p));batch.push(pos(p))}volley(q,batch,k);break}
 case 30:if(!q.copied)bolt(q,p,e,k);break;
 case 32:{
  const track=q.path;track.push(pos(q.e));let n=0;
  for(let j=track.length-1;j>0;j--){const v=track[j],u=track[j-1];if(len(v,u)>175)continue;cut(q,v,u,48,k/3);n++}
  if(n<3)wave(q,q.e,84,k*(3-n)/3);break}
 case 33:if(q.n<3)wave(q,q.aim,116,k*(3-q.n)/3);break;
 case 34:pierce(q,p,a,q.long?310:210,72,k);break;
 case 35:wave(q,ray(q.o,q.a,137),159,k,135);break;
 case 36:{
  q.path.push(pos(p));const a=targets(),set=new Set();
  for(let j=1;j<q.path.length;j++){const u=q.path[j-1],v=q.path[j];if(j%2||j===q.path.length-1)fx(q,u,v,24);for(const x of a)if(within(x,u,v,41))set.add(x)}
  hit(q,set,k);if(manual)move(q.o);break}
 case 37:if(q.stand>=.18&&q.n<2)wave(q,p,174,k*.5*min(1,q.stand/2));break;
 case 38:wings(q,k);break;
 case 39:for(const x of q.pokes)fx(q,x,x,52,'ring');hit(q,[...q.pokes],k*.34);break
 }
 if(manual||q.dur)sfx('slash');
 b.q114=null
}

function jump(q){
 for(const seed of q.seeds)if(!seed.jump&&!live(seed.e)){
  const x=best(seed.e,550)||best();if(x){fx(q,seed.e,x,11,'spear');seed.e=x;seed.jump=true}
 }
}
function step(q){
 const p=player,at=q.stand;
 if(q.n>=2||at<.15)return;
 wave(q,p,161,q.remaining*.5*min(1,at/2),230);q.n++;q.stand=0
}
function dash(b,p){
 const q=b.q114;if(!q)return;
 const a=atan2(p.ddy,p.ddx);
 switch(q.id){
 case 4:q.ram=1;break;
 case 5:if(q.decoys.length<2)q.decoys.push(pos(p));break;
 case 11:if(q.n<2){const o=pos(p);move(ray(p,a,39));pierce(q,o,a,360,43,q.remaining/2);q.n++}break;
 case 22:if(L('lingbo'))q.husk=pos(p);break;
 case 29:if(q.suns.length<3){q.suns.push(pos(p));fx(q,p,p,61,'ring')}break;
 case 38:q.road=a;break
 }
}
function tick(b,dt){
 if(b.fx114?.length)b.fx114=b.fx114.filter(v=>b.time-v.t<.31);
 const q=b.q114;if(!q||b.dead||b.won||b.paused||b.twin?.down===1)return;
 const p=player,t=b.time-q.t,k=q.remaining,a=stick(),e=q.e;
 if(q.id===28&&(b.a98?.phase!==q.phase||!live(e))){b.q114=null;return}
 if(t>=q.time-1e-6){finish(q);return}
 switch(q.id){
 case 2:for(const x of targets())if(q.acidArea(x))q.wet.set(x,t+.06);break;
 case 4:if(q.ram){if(!p.dashT||p.dashT<=dt){wave(q,p,142,k*.5,240);q.ram=0;q.n++}}break;
 case 5:if(q.decoys.length)for(const x of targets()){
  if(major(x))continue;const u=q.decoys.at(-1);
  if(len(x,u)<138){const d=to(x,u);x.x+=cos(d)*dt*70;x.y+=sin(d)*dt*70}
 }break;
 case 6:jump(q);break;
 case 8:if(t>=q.next&&q.round<6){q.next+=.5;q.round++;arrows(q,k/5)}break;
 case 12:
  q.heat=min(130,q.heat+min(30,len(p,q.prev)));q.prev=pos(p);
  if(a===null&&q.heat>=22&&q.n<3&&t-q.lastShot>=1){blast(q,k/3*min(1,q.heat/82));q.n++;q.lastShot=t;q.heat=0}break;
 case 15:for(const x of targets()){
  if((q.edged.get(x)??-.1)>t||!within(x,p,q.o,25))continue;
  q.edged.set(x,t+.5);q.n=min(10,q.n+1);hit(q,[x],k*.085);
  if(!major(x))x.slow114=b.time+1
 }break;
 case 16:if(t>=q.next){firewall(q,40+74*t);q.next=t+.05}break;
 case 18:if(!live(e))finish(q);break;
 case 22:cleanse(q);break;
 case 23:if(q.ticks&&t>=q.next)puncture(q);break;
 case 32:if(live(e)&&len(q.path.at(-1),e)>25&&q.path.length<36)q.path.push(pos(e));break;
 case 33:
  if(a!==null)q.walked=true;
  if(q.walked&&a===null&&q.n<3&&t>=q.next){q.walked=false;q.next=t+.26;q.n++;q.aim=pos(best()||q.at);wave(q,q.aim,114,k/3)}break;
 case 34:unchain(q);break;
 case 36:if(len(p,q.path.at(-1))>21&&q.path.length<56)q.path.push(pos(p));break;
 case 37:if(len(p,q.prev)<max(.7,dt*32))q.stand=min(2,q.stand+dt);else{step(q);q.stand=0}q.prev=pos(p);break;
 case 39:if(a!=null&&cos(a-q.turn)<=.50001&&t>=q.next){
    q.turn=a;q.next=t+.5;q.n++;move(ray(p,a,43));
    for(const u of pierce(q,p,a,186,51,k*.22))q.pokes.add(u);
    if(q.n>=3)finish(q)
  }break
 }
}
// 只记录真实武功的有效命中。Q 的追加攻击走 rawDmg，不自行触发下一轮。
const straight=new Set(['xianglong','tanzhi','yiyang','liumai','dugu','zhemei']);
function after(e,id,d,knock,src){
 const b=battle;if(!b||b.won||!modern()||!SK[id]||!(d>0))return;
 const rec=b.echo114={id,d},q=b.q114;
 if(!q||q.busy)return;
 const k=q.remaining,t=b.time-q.t,p=player;
 switch(q.id){
 case 0:if((id==='wrench'||id==='dugu')&&q.marks.includes(e))detonate(q);break;
 case 2:if(q.wet.has(e)&&(t<=2||q.wet.get(e)>=t))hit(q,[e],k,.08*d);break;
 case 3:if(live(e))q.e=e;break;
 case 4:if(knock>0&&!q.bump.has(e)){
   q.bump.add(e);
   if(major(e))wave(q,e,85,k*.5);
   else {const v=ray(e,to(p,e),132);fx(q,e,v,34);hit(q,targets().filter(x=>e!==x&&within(x,e,v,48)),k*.5)}
   q.n++
  }break;
 case 7:if(knock>0&&['bangfa','hama','xianglong','dugu'].includes(id))for(const o of q.mines)if(len(o,e)<135&&!o.moved){
   const v=ray(o,to(p,o),132);fx(q,o,v,21);Object.assign(o,v,{moved:true})
  }break;
 case 9:if(id==='liumai')fx(q,e,e,e.r+18,'ring');break;
 case 12:if(id==='tanzhi')q.sight=e;break;
 case 14:if(q.n<3&&src!==q.lastCopy&&t>=(q.mirrorAt||0)){
   q.n++;q.lastCopy=src;q.mirrorAt=t+.24;
   const v=best(q.mirror)||e;echo(q,q.mirror,v,rec,k/3,.3)
  }break;
 case 15:if(id==='yunv'&&within(e,p,q.o,46)&&t>=(q.edgeAt||0)){
    q.edgeAt=t+.5;if((q.edged.get(e)||0)<=t){q.edged.set(e,t+.5);hit(q,[e],k*.085);fx(q,p,e,16)}
   }break;
 case 18:if(e===q.e&&q.stacks<3&&t>=(q.tags?.[id]??0)){
    (q.tags||(q.tags={}))[id]=t+1;q.stacks++;fx(q,e,e,39,'ring')
   }break;
 case 19:if(straight.has(id)&&!q.fold&&within(e,p,q.rift,90)){
    q.fold=true;for(const u of cut(q,q.rift,p,73,k))shove(u,q.rift,139)
   }break;
 case 20:if(q.mirrors.size<3&&q.msrc!==src&&t>=(q.mAt||0)){
    q.msrc=src;q.mAt=t+.2;if(!q.mirrors.has(id))q.mirrors.add(id);else if(++q.repeat%2===0)q.mirrors.add('extra'+q.repeat)
   }break;
 case 23:if(!q.graft){
   q.graft=true;
   const pool=[e,...targets().filter(x=>x!==e&&len(x,e)<190)].slice(0,5);
   fx(q,e,e,129,'ring');
   for(const v of pool)if(live(v))fx(q,e,v,16,'chain');
   if(major(e)&&e.tal?.includes('mian')){bolt(q,p,e,k);break}
   q.venom=pool;q.next=t;q.ticks=q.ail==='burn'?2:q.ail==='bleed'?1:3;q.total=q.ticks
  }break;
 case 26:if(q.pair.length===2&&q.pair.includes(e)){
   const other=q.pair[1-q.pair.indexOf(e)];if(live(other)){bolt(q,e,other,k,d*.2);q.transferred=true}
  }break;
 case 29:if(id==='liumai'){
   const s=q.suns.find(x=>!x.spent&&within(x,p,e,53));if(s){s.spent=true;volley(q,[s],k)}
  }break;
 case 30:copy(q,rec);break;
 case 31:if(t>=q.next&&q.n<4&&(['wrench','bangfa','hama','dugu','yunv','jiuyin'].includes(id)||len(p,e)<145)){
   const v=targets().sort((x,y)=>len(y,p)-len(x,p))[0];if(!v)break;
   q.n++;q.next=t+1;const hand=ray(v,to(p,v),74);cut(q,hand,v,56,k/4)
  }break;
 case 34:if(id==='hama')q.long=true;break;
 case 38:if(straight.has(id)&&q.extra>0&&within(e,p,ray(p,q.road,370),63)){
   q.road=to(p,e);if(id==='liumai'||id==='xianglong')break;
   const v=ray(e,q.road,216),a=targets().filter(x=>x!==e&&within(x,e,v,48)).slice(0,q.extra);
   if(a.length){fx(q,e,v,21);hit(q,a,k*.5,d);q.extra-=a.length}
  }break
 }
}
function remember(kind){if(modern()&&battle)battle.ail114={kind,t:battle.time}}
function recordHeal(value){
 const q=qnow();if(q?.id===17&&value>0)q.fire=min(q.hp*.08,q.fire+max(0,run.hp+value-S.maxHp));
 return value
}
function guard(d){
 const b=battle,q=qnow();if(!q||!q.guard||b.won)return d;
 const source=b.source97||{},e=source.e||b.guardOwner114;
 if(source.kind==='hazard'||/laser|stage|script|ground|signal|trap|zone|sun|story|arena/.test(source.kind))return d;
 if(q.id===10){
   if(!live(e)||!['near','shot','unknown'].includes(source.kind)||cos(to(player,e)-q.a)<0||!under(q,.6))return d;
   q.guard=0;bolt(q,player,e,q.remaining);b.riposte114={a:to(player,e),until:b.time+1.8};
   return max(0,d-floor(q.hp*.08))
 }
 if(q.id===24){q.guard=0;fx(q,q.o,player,30,'chain');return max(0,d-floor(q.hp*.10))}
 return d
}
function pullImmune(zone){
 const q=qnow();if(q?.id!==34)return false;
 if(q.freed)return q.negated===zone;
 q.freed=true;q.negated=zone;return true
}
function storeBullet(bl){
 const q=qnow();
 if(q&&(q.id===13||q.id===27)&&!bl.catch114&&!(bl.boss||bl.v68||(bl.r||0)>12)){
  bl.catch114=1;q.loads=min(q.maxBul,q.loads+1)
 }
}
function shield(bl){
 const q=qnow(),p=player;
 if(!q?.maxBul||bl.own||bl.boss||bl.v68||bl.hard||bl.life<=0||bl.r>12||q.blocked>=q.maxBul||q.absorb>=q.guardHp||!(bl.dmg>0))return false;
 const ok=q.id===35?q.lanes.some(o=>within(bl,o,ray(o,q.a,245),35)):
   len(bl,p)<(q.id===27?121:94)&& (q.id===27||cos(to(p,bl)-(stick()??q.a))>=0);
 if(!ok||bl.catch114)return false;
 storeBullet(bl);q.blocked++;bl.catch114=1;
 const v=min(q.guardHp-q.absorb,bl.dmg);q.absorb+=v;bl.dmg-=v;fx(q,bl,bl,21,'ring');
 return bl.dmg<=0
}
function puncture(q){
 if(!q.ticks)return;
 hit(q,q.venom,q.remaining/q.total);q.ticks--;q.next+=.24
}
function preferred(x,y,dist,skip){
 const q=qnow(),v=q?.id===18?q.e:q?.id===28?q.shade:null;
 if(!v||!live(q.e)||skip?.has(v)||len(v,{x,y})>dist)return;
 if(q.id===28&&q.phase!==battle.a98?.phase)return;
 return v
}
// 只在玩家武功碰撞检测时加入影子。它不参与刷怪、怪物 AI、击杀和胜利统计。
function weapons(b,call){
 const q=b.q114;
 if(q?.id!==28||!live(q.e)||q.phase!==b.a98?.phase)return call();
 const z=q.shade;
 b.enemies.push(z);try{return call()}finally{const j=b.enemies.indexOf(z);if(j!==-1)b.enemies.splice(j,1)}
}
function strike(e,base,x,y,k,normal){
 const b=battle,q=b?.q114,id=CUR_SK,src=V57A||b?.cast114||{};
 if(q?.id===28&&(e===q.e||e===q.shade)){
   if(q.phase!==b.a98?.phase||!live(q.e))return;
   const shadow=e===q.shade;
   if(src&&typeof src==='object'){
    const prev=q.duplicates.get(src);
    if(prev&&prev.shadow!==shadow&&abs(prev.t-b.time)<.095)return;
    q.duplicates.set(src,{shadow,t:b.time})
   }
   if(shadow){e=q.e;fx(q,q.at,e,9,'chain')}
 }else if(e?.shade114)return;
 const hp=e?.hp;const result=normal(e,base,x,y,k);
 if(e&&hp>e.hp&&b===battle&&b&&!q?.busy)after(e,id,hp-e.hp,k,src);
 return result
}

function display(b){
 const t=equip(),q=b?.q114,ready=max(0,(b?.ready114||0)-(b?.time||0));
 if(!t)return {mark:'夺',label:'未学',c:'#b7adbd',k:0,off:true};
 const again=q&&q.again!=='-';
 return {mark:t.mark,c:t.c,label:again?q.again:ready>0?ceil(ready)+'秒':'就绪',on:!!again,
  k:again?clamp(1-(b.time-q.t)/q.time,0,1):1-ready/12,ready:ready===0,
  title:t.n+' · '+(again?q.again:ready>0?ceil(ready)+'秒':'就绪')}
}
function pad(el,b){
 const d=display(b),pc=round(d.k*100),id=d.title||'尚未学会精英招式';
 const prev=el.pad119;
 if(prev&&prev.id===id&&prev.pc===pc&&prev.on===!!d.on&&prev.ready===!!d.ready&&(!d.off||!el.hasAttribute('data-elite114'))&&el.querySelector('small').textContent===d.label)return;
 el.pad119={id,pc,on:!!d.on,ready:!!d.ready};
 if(!d.off)el.setAttribute('data-elite114','1');else el.removeAttribute('data-elite114');
 el.classList.toggle('no',!!d.off);el.classList.toggle('on105',!!d.on);el.classList.toggle('go105',!!d.ready);el.classList.toggle('rdy',!!d.ready);
 el.style.setProperty('--qc',d.c);el.style.setProperty('--k',pc+'%');
 const mark=el.querySelector('b'),label=el.querySelector('small');
 if(mark.textContent!==d.mark)mark.textContent=d.mark;
 if(label.textContent!==d.label)label.textContent=d.label;
 if(el.getAttribute('aria-label')!==id)el.setAttribute('aria-label',id)
}
function draw(g,b){
 const q=b.q114,p=player,t=b.time;
 if(!q&&!b.fx114?.length)return;
 g.save();
 try{
 const u=w2l(0,0);g.translate(u.x,u.y);g.scale(1/WU,1/WU);
 g.lineCap='round';g.lineJoin='round';
 function path(o,v,w,c,fade,spear){
   const a=to(o,v),d=len(o,v);g.save();g.translate(o.x,o.y);g.rotate(a);g.globalAlpha=fade;
   if(spear){
    g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.lineTo(d*.76,-w*.54);g.lineTo(d,0);g.lineTo(d*.76,w*.54);g.closePath();g.fill();
    g.strokeStyle='#fff4cf';g.lineWidth=1.8;g.beginPath();g.moveTo(d*.32,0);g.lineTo(d,0);g.stroke()
   }else{
    g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(d,0);g.stroke()
   }g.restore()
 }
 function ring(o,r,c,fade=.8,w=2.5,start=0,span=2*PI){
   g.globalAlpha=fade;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(o.x,o.y,max(1,r),start,start+span);g.stroke()
 }
 function gem(o,r,c,angle=t){
   g.save();g.translate(o.x,o.y);g.rotate(angle);g.globalAlpha=.95;g.fillStyle='#191626';g.strokeStyle=c;g.lineWidth=2.3;
   g.beginPath();g.moveTo(r,0);g.lineTo(0,r*.59);g.lineTo(-r,0);g.lineTo(0,-r*.59);g.closePath();g.fill();g.stroke();g.fillStyle=c;g.fillRect(-2,-2,4,4);g.restore()
 }
 function ghost(o,c){
   ring(o,30,c,.62);
   const s=p._spr;if(s){g.save();g.globalAlpha=.47;g.translate(o.x,o.y+30);g.scale(WU,WU);drawSpr(g,s[0],s[1],0,0,s[2],1);g.restore()}
 }
 if(q){
  const {id:i,at,e,o,c,a}=q,age=t-q.t,sw=t*2.6;
  if(q.dur){
   const m={x:p.x,y:p.y-12},n=({1:2,3:6,4:2,5:2,11:2,12:1,13:3,14:2,17:5,20:3,22:2,24:1,27:4,29:3,31:6,32:4,34:2,37:4,38:2,39:4})[i];
   for(let j=0;j<n;j++){
    const angle=(i===38?q.road+PI/2:i===13?(stick()??a)-.8:sw*.48)+j*(i===13?.8:2*PI/n);
    const v=ray(m,angle,44+sin(sw+j)*3);
    if(i===13||i===4)ring(m,44,c,.78,7,angle-.31,.62);
    else if(i===38||i===1||i===31||i===11||i===34)path(ray(m,angle,20),ray(m,angle,63+7*sin(sw+j)),14,c,.79,true);
    else gem(v,i===3?6:10,c,angle)
   }
   // 额外轮廓跟随历飞雨的身位和朝向，始终露出脸和脚下的红圈。
   const side=p.fxT||1,lean=sin(sw)*2;
   function plate(pts,fill,alpha=.9){
    g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);
    g.closePath();g.lineWidth=2.2;g.globalAlpha=alpha;g.fillStyle=fill;g.strokeStyle='#16101f';g.fill();g.stroke()
   }
   g.save();g.translate(p.x,p.y-13+lean);g.scale(side,1);
   if(i===1||i===22||i===4||i===13||i===12){
    for(const s of [-1,1]){
     g.save();g.scale(s,1);const reach=i===1?49:i===22?39:14;
     plate([[9,-13],[28,-19],[32+reach,-25-lean],[33,-4],[24,8],[13,3]],'#40304f');
     plate([[10,-15],[26,-22],[31+reach,-29-lean],[26,-9]],i===1?'#f8e7c8':c);
     if(i===12||i===13)plate([[15,-9],[31,-15],[35,14],[24,28],[17,12]],'#71553d');
     g.restore()
    }
    if(i===12)plate([[16,-19],[54,-24],[54,-9],[16,-7]],'#daa75e')
   }else if(i===38||i===5||i===11||i===32||i===17){
    for(const s of [-1,1]){g.save();g.scale(1,s);
     plate([[-8,-7],[-48,-22-lean],[-78,-37-lean],[-62,-9],[-28,-3]],c,.72);
     plate([[-19,-6],[-65,-23],[-53,-9],[-28,-4]],'#372b46');g.restore()}
   }else if(i===31||i===34||i===39){
    for(let n=0;n<(i===31?6:4);n++){
     const r=n*PI/(i===31?3:2);g.save();g.rotate(r+.19*sin(t*5));
     plate([[18,-4],[38,-7],[65,-4],[70,3],[33,6],[18,5]],'#694638',.77);
     plate([[35,-5],[68,-10],[60,1],[44,3]],c);g.restore()
    }
   }else for(let j=0;j<3;j++)ring({x:0,y:0},40+j*5,c,.68,3.5,sw+j*PI*2/3,1.21);
   g.restore();
   ring({x:p.x,y:p.y+18},28,c,.79,3,-PI/2,2*PI*max(0,1-age/q.time))
  }
  if(i===0){path(q.o,q.end,2,c,.48);gem(q.o,10,c);if(!q.detonated)for(const v of q.marks)if(live(v))path(ray(v,-1,17),ray(v,2,17),5,'#f9fff6',.85,true)}
  if(i===1)for(const v of q.knives)ring(v,16,c,.89,5,sw,3.7);
  if(i===2)ring(q.acid,128,c,.51,3);
  if(i===5)for(const v of q.decoys)ghost(v,c);
  if(i===6)q.seeds.forEach((x,n)=>gem(ray(x.e,sw+n*PI*2/3,29),8,c));
  if(i===7)for(const x of q.mines){gem(x,17,c);ring(x,25,c,.62,2,-PI/2,PI*2*(1-age/2))}
  if(i===8){ring(at,85,c,.57);path(at,ray(at,-PI/2,52),4,c,.9);gem(ray(at,-PI/2,48),13,c)}
  if(i===9||i===18||i===32){if(i===9)path(p,ray(p,to(p,e),len(p,e)+122),2.4,c,.77);ring(e,35,c,.78,3,sw,4.9)}
  if(i===10)ring(p,78,c,.95,7,a-PI/2,PI);
  if(i===14)ghost(q.mirror,c);
  if(i===15){gem(o,27,c);path(o,p,5,c,.8)}
  if(i===16)ring(o,q.radius,c,.87,6);
  if(i===19||i===24){const x=i===19?q.rift:q.o;if(i!==24||q.guard){gem(x,29,c,PI/2);ring(x,46,c,.75,3,t,5)}}
  if(i===21)for(const v of q.doors)gem(v,19,c,PI/2);
  if(i===25)ring(at,106,c,.68,5,sw,4.7);
  if(i===26)path(e,q.pair[1]||q.o,5,c,.85);
  if(i===27)ring(p,117,c,.51,3,sw,5.25);
  if(i===28){ring(at,e.r+11,'#ffe69a');gem(at,31,c,PI/2);path(at,e,2,'#f5ce80',.49)}
  if(i===29)for(const s of q.suns)if(!s.spent){ring(s,36,'#ffe897',.85,4);ring(s,45,c,.79,3,sw,5)}
  if(i===32||i===36)for(let j=1;j<q.path.length;j++)if(len(q.path[j],q.path[j-1])<174)path(q.path[j-1],q.path[j],4,c,.69);
  if(i===35)for(const s of q.lanes)path(s,ray(s,a,245),7,c,.69,true);
  if(i===36)gem(o,23,c);
  if(i===37)ring(p,66,c,.86,4,-PI/2,PI*q.stand);
  if(i===38)for(const side of [-1,1]){const start=ray(p,q.road+side*PI/2,47);path(start,ray(start,q.road,358),2,c,.53)}
 }
 for(const z of b.fx114||[]){
  const f=clamp((t-z.t)/.31,0,1);
  if(z.kind==='ring'){ring(z.o,z.r*(1-(1-f)**3),z.c,.84*(1-f),5-3*f,.4*f,5.7);continue}
  path(z.o,z.v,min(38,z.r)*(1-f*.7),z.c,.88*(1-f),true)
 }
 }finally{g.restore()}
}
return {list,modern,fresh,equip,lab,learn,idOf,tower,route,offer,library,panel,change,hint,
 use,tick,after,dash,remember,recordHeal,guard,pullImmune,storeBullet,shield,preferred,weapons,strike,display,pad,draw}
})();
