// 遗物分级（C B A S SS SSS X）和新的国宝、神话残留
'use strict';
module.exports=x=>{
 const {rep}=x;
 // 新宝物直接借用现成效果：带着它，就等于带着它对应的那几件
 rep("R=id=>run.relics.includes(id);","XA105={},R=id=>{const a=run.relics;if(a.includes(id))return true;const x=XA105[id];if(x)for(const k of x)if(a.includes(k))return true;return false};");
 // 图标右下角挂上级别
 rep("function relicSeal(k){return icoSeal(k,'gold',RELICS[k]&&RELICS[k].ic);}","function relicSeal(k){return icoSeal(k,'gold',RELICS[k]&&RELICS[k].ic).replace('<div ','<div data-gr=\"'+grade105(k)+'\" ');}");
 rep("${icoSeal(it.ik,it.relic?'gold':'jade',it.ic)}","${it.relic?relicSeal(it.ik):icoSeal(it.ik,'jade',it.ic)}");
 rep("<div class=\"cg ${ok?'':'lock'}\"><span class=\"cgi\">${ok?r.ic:lk?'锁':'？'}</span>","<div class=\"cg ${ok?'':'lock'}\"><span class=\"cgi\" data-gr=\"${lk?'':grade105(k)}\">${ok?r.ic:lk?'锁':'？'}</span>");
 rep('<div class="rt-h">获 得 遗 物</div>','<div class="rt-h">获 得 遗 物<em data-gr="${grade105(id)}">${grade105(id)} 级</em></div>');
 // 越好的越少见、越贵
 rep("const rp=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r))).slice(0,2);","const rp=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&rare105(r))).slice(0,2);");
 rep("d:RELICS[r].d,p:ri(115,150),a:()=>gainRelic(r),relic:true","d:RELICS[r].d,p:Math.round(ri(115,150)*price105(r)),a:()=>gainRelic(r),relic:true");
 rep("function relicPick3Base(){const all=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicOk(r)));","function relicPick3Base(){const all=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicOk(r)&&rare105(r)));");
 rep("function relicPool(){return Object.keys(RELICS).filter(r=>!Quest88.drops[r]&&!R(r)&&relicUnlocked(r)&&r!=='beiming'&&","function relicPool(){return Object.keys(RELICS).filter(r=>!Quest88.drops[r]&&!R(r)&&relicUnlocked(r)&&rare105(r)&&r!=='beiming'&&");
 // 声望遗物也挂同一套级别
 rep("return `<span class=\"v86emblem\" style=\"--ink:${r.color}\"><svg","return `<span class=\"v86emblem\" data-gr=\"${['A','S','SS','SSS','X'][r.rank]}\" style=\"--ink:${r.color}\"><svg");
};
