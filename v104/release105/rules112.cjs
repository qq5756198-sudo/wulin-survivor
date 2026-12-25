'use strict';
const assert=require('node:assert/strict');
module.exports=ctx=>{
 const {rep}=ctx;
 // maxHp 还要计入天赋、遗物、借命、席位和第四幕加成。只在全部算完后限血一次。
 const clamp="if(run.hp>S.maxHp)run.hp=S.maxHp;";
 const a=ctx.js.indexOf("function computeStats(){"),b=ctx.js.indexOf("Seats77.applyStats();",a);
 assert(a>=0&&b>a);
 const early=ctx.js.slice(a,b);
 assert.equal(early.split(clamp).length-1,4);
 assert(ctx.js.slice(b).startsWith("Seats77.applyStats();if(b?.a84)Act84.stats(b.a84);"+clamp));
 ctx.js=ctx.js.slice(0,a)+early.replaceAll(clamp,'')+ctx.js.slice(b);

 // 先结清本场收益，再清掉本场的临时天赋。地图入场刷新派生值。
 rep("if(b.kind==='boss'){victory();return;}","if(b.kind==='boss'){expire112(b);victory();return;}");
 rep("run.crystals+=got;","run.crystals+=got;expire112(b);");
 rep("state='map';battle=null;clearUI();assignV12();","state='map';battle=null;computeStats();clearUI();assignV12();");
 rep("if(q==='c5'||q==='c10')run.hp+=S.maxHp*.2;","if(q==='c5'||q==='c10')healAmt(S.maxHp*.2);");

 // 两种商店共用即时预览和扣款逻辑。旧页面的延迟点击不触发新交易。
 rep("d:'回复 40% 生命',p:30,a:()=>healPct(.4)","d:'回复生命上限的 40%',p:30,rate112:.4,a:()=>healReward112(.4)");
 rep("d:'回复 60% 生命',p:45,a:()=>healPct(.6)","d:'回复生命上限的 60%',p:45,rate112:.6,a:()=>healReward112(.6)");
 rep("ik:'shop_salve',d:'生命上限 +20'","ik:'shop_salve',d:'生命上限 +20，回复 20 点生命'");
 rep("<div class=\"ds\">${esc(it.d)}</div>","<div class=\"ds\">${esc(itemText112(it,sold.has(i)))}</div>",2);
 rep("sold.has(i)||run.crystals<it.p?'disabled","sold.has(i)||run.crystals<it.p||it.rate112&&!dose112(it.rate112).gain?'disabled",2);
 rep("if(sold.has(i)||run.crystals<it.p)return;run.crystals-=it.p;it.a();computeStats();sold.add(i);sfx('gem');render();","buy112Checked(el,it,i,sold,render);",2);
 rep("const c=shopRerollCost();if(run.crystals<c)return;","const c=shopRerollCost();if(UI.firstElementChild!==el||run.crystals<c)return;");

 // 给二丫送副本。积分照常由 addScore 处理，说明与结果都遵守减疗和减分。
 rep("healPct(.35);addScore(5);","healReward112(.35);addScore(5);");
 rep("rar:i?1:3,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o.d","rar:i?1:3,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o===QEV[3][2].pool[1]?juryText112():o.d");
 rep("二丫隔着玻璃比了个“五”。书记员给你补登了五分，她还顺手塞来一包药。","二丫把副本收进怀里，隔着玻璃冲你挥了挥手。书记员给你补登了积分，又递来一包药。");

 // 宝箱的随机次数与卡片总数分开，补丸只写实际增加量。
 rep("const NR=chestRolls(boss);","const NR=chestRolls(boss);Object.defineProperty(out,'rolls112',{value:NR});");
 rep("const h=Math.round(S.maxHp*.4);run.hp=Math.min(S.maxHp,run.hp+h);out.push","const before=Math.ceil(run.hp);healAmt(Math.round(S.maxHp*.4));const h=Math.ceil(run.hp)-before;out.push");
 rep("name:'十全大补丸',desc:`回复 ${h} 点生命`","name:'十全大补丸',desc:h?`回复 ${h} 点生命`:'生命已满，本次回复 0 点'");
 rep("items.length>=6?'<div class=\"jackpot\">大奖！五连开</div>':''","chestNote112(items)");

 // 仅三步过阵的陪练免伤，不改正常击杀、无伤和限时击败等其他试炼。
 rep("18 秒内用冲刺躲开三次攻击，武功升一重","18 秒内，在红线出招时冲刺躲开 3 次。空冲不计，陪练免伤。成功后武功升一重");
 rep("if(z.title99)Tower99.setTrial(b,z,enemy);","if(z.task97==='dodge')for(const e of z.targets)e.drill112=true;\n   if(z.title99)Tower99.setTrial(b,z,enemy);");
 rep("for(const x of live){\n         const q=scr(x.x,x.y-x.r*1.85)","for(const x of live){\n         if(x.drill112)continue;\n         const q=scr(x.x,x.y-x.r*1.85)");
 rep("function dmgEnemy(e,base,kx,ky,knock){","function dmgEnemy(e,base,kx,ky,knock){\n  if(e?.drill112)return;");
 rep("function dmgRaw(e,base,kx,ky,knock){","function dmgRaw(e,base,kx,ky,knock){\n  if(e?.drill112)return;");
 rep("function killEnemy(e,noDrop){","function killEnemy(e,noDrop){\n  if(e?.drill112)return;");
};
