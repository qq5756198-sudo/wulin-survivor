// 改名总开关：把小说里借来的人名、招式、宝物、剧情换成不侵权的，最后再查一遍有没有漏网的
'use strict';
const assert=require('node:assert/strict');
const TERM=[['降龙十八掌','游龙十八爪'],['独孤九剑','醉仙九剑'],['弹指神通','惊堂飞签'],['蛤蟆功','当阳大吼'],['玉女素心剑','剑器舞'],['乾坤大挪移','飞剑归鞘'],['九阳神功','血气方刚'],['凌波微步','扑朔迷离步'],['一阳指','一指禅'],['六脉神剑','永字剑气'],['天山折梅手','招安符'],['生死符','招安符'],['打狗棒法','负荆棍法'],['九阴白骨爪','黑虎掏心'],['吸星大法','借命大法'],['黯然销魂掌','霸王掌'],
 ['降龙仿式','游龙仿式'],['华山之巅','当阳桥'],['襄阳城头','长平城头'],['光明顶','大漠'],['思过崖','嵩山石壁'],['绝情谷','乌江边'],['无量山','黄河边'],
 ['乔峰','赵子龙'],['令狐冲','李白'],['小龙女','公孙大娘'],['黄药师','包青天'],['欧阳锋','张飞'],['段誉','花木兰'],['张无忌','裴旻'],['杨过','项羽'],['郭靖','廉颇'],['黄蓉','霍去病'],['洪七公','廉颇'],['一灯大师','达摩'],['一灯','达摩'],['虚竹','鲁智深'],['风清扬','王羲之'],['任我行','曹操'],['梅超风','荆轲'],
 ['蛤蟆倒立 · 反震','怒发冲冠 · 反震'],['北冥 ${','百川 ${'],
 // 源码注释里的旧称呼
 ['乾坤挪移','飞剑归鞘'],['白骨军','死士'],['白骨傀儡','死士'],['九阳','血气'],['凌波','扑朔步'],['打狗','负荆棍'],['独孤','醉仙剑'],['玉女','剑器'],['弹指','飞签'],['吸星','借命'],['黯然','霸王掌'],['寒玉','老冰'],['蛤蟆','怒吼'],['一阳点穴','一指禅点穴'],['九阴残卷','掏心残卷'],['九阴傀儡','掏心死士'],['九阴移魂','掏心献图'],['北冥（v42）','百川（v42）'],['北冥、','百川、'],
 ['亢龙有悔”“履霜冰至”','七进七出”'],['破剑式','一剑破局'],
 ['春秋蝉','光阴蝉'],['北冥真气','百川诀'],['北冥神功','百川诀'],['吸星珠','聚宝珠']];
const BAD=/亢龙|破剑式|乔峰|令狐|小龙女|黄药师|欧阳锋|段誉|张无忌|杨过|郭靖|黄蓉|洪七公|虚竹|风清扬|任我行|梅超风|东方不败|袁崇焕|金蛇|丐帮|桃花岛|古墓|明教|神教|灵鹫|童姥|无量山|无量玉|笑傲|倚天|屠龙|降龙|独孤|玉女|素心剑|弹指|蛤蟆|九阳|(?<!烛照)九阴|挪移|六脉|凌波|(?<!一阴)一阳|打狗|黯然|销魂|生死符|吸星|吸髓|白骨爪|北冥|玄铁|软猬|黑木|冰魄|寒玉|玉露|(?<!断)断续(?!续)|玉箫|绿竹|七伤|毒心散|碧血|春秋蝉|春秋扇|碧火|天蚕|霹雳堂|华山之|思过崖|光明顶|襄阳|绝情谷|天龙寺|梅庄|君山|雁门|白驼|灵蛇|王语嫣|王姑娘|无崖子|觉远|扫地僧|神雕|射雕|鹿鼎|天龙八部|血饮刀|段氏|书剑恩仇|东邪|西毒|南帝|化功大法|移魂大法|伏魔拳|落英神剑|兰花拂|黄老邪|乔大哥|独臂|春 秋 蝉/;
function run(js,strict=true){
 const miss=[];
 for(const x of [...require('./story.cjs').filter(x=>!Array.isArray(x)),...require('./heroes.cjs'),...require('./relics.cjs'),...require('./story.cjs').filter(Array.isArray),...require('./moves.cjs')]){
  if(Array.isArray(x)){if(!js.includes(x[0])){miss.push(x[0].slice(0,70));continue}js=js.split(x[0]).join(x[1])}
  else{const i=js.indexOf(x.start);assert(i>=0&&js.indexOf(x.start,i+1)<0,x.start);const j=js.indexOf(x.end,i);assert(j>i,x.end);js=js.slice(0,i)+x.text.replace(/\n$/,'')+js.slice(j)}}
 if(strict)assert.deepEqual(miss,[],'这些旧文字没有找到');
 for(const [a,b] of TERM)js=js.split(a).join(b);
 // 剧情理顺放在改名之后，认的是新名字
 for(const x of require('./plot.cjs')){
  if(Array.isArray(x)){if(!js.includes(x[0])){miss.push(x[0].slice(0,70));continue}js=js.split(x[0]).join(x[1])}
  else{const i=js.indexOf(x.start);assert(i>=0&&js.indexOf(x.start,i+1)<0,x.start);const j=js.indexOf(x.end,i);assert(j>i,x.end);js=js.slice(0,i)+x.text.replace(/\n$/,'')+js.slice(j)}}
 if(strict)assert.deepEqual(miss,[],'这些旧剧情没有找到');
 const left=new Set;for(const m of js.matchAll(new RegExp('.{0,24}(?:'+BAD.source+').{0,24}','g')))left.add(m[0]);
 if(strict)assert.deepEqual([...left],[],'还有没换掉的名字');
 return js}
module.exports=run;module.exports.TERM=TERM;module.exports.BAD=BAD;
