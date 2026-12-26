'use strict';
// 只在 V113 的规则接入后替换已核对的锚点。锚点变动时构建报错。
module.exports=({rep,read,here})=>{
 // 新局才启用。无 forms114 的旧存档保留原有的天赋、合招与结算流程。
 rep("run.tbag=[];run.teq=null;run.tch=0;run.tStealQ=[];","run.tbag=[];run.teq=null;run.tch=0;run.tStealQ=[];run.forms114=Elite114.fresh();");
 rep("s.routes=[...done,k];v.last=k","Elite114.route(r,s,v);s.routes=[...done,k];v.last=k");
 rep("o.base=35;o.act=4;o.pos=null;","Elite114.tower(o);o.base=35;o.act=4;o.pos=null;");
 rep("if(!r.tbag?.length){r.tbag=['hui'","if(!Elite114.modern(r)&&!r.tbag?.length){r.tbag=['hui'");
 rep("r.tbag=hard?['c7','c12']:top?['s12','s9','ren','xi','c9','hui']:['c6','hui','c9','s9'];\n  r.teq=r.tbag[0];r.tch=100;r.level=end?38:29;r.crystals=190;","Elite114.lab(r);r.level=end?38:29;r.crystals=190;");
 rep("run.tch=max(100,run.tch||0)\n  }","if(!Elite114.modern())run.tch=max(100,run.tch||0)\n  }");
 rep("run.tch=(run.tch||0)+1;","if(!Elite114.modern())run.tch=(run.tch||0)+1;");
 rep("if(!(b.a84&&e===b.boss)&&e.tal&&e.tal.length&&!noDrop","if(!Elite114.modern()&&!(b.a84&&e===b.boss)&&e.tal&&e.tal.length&&!noDrop");
 rep("function endBattle(){Road113.settle(battle);","function endBattle(){Road113.settle(battle);Elite114.learn(battle);");
 rep("b.paid84=true;b.paused=true;","b.paid84=true;b.paused=true;Elite114.learn(b);");
 rep("b.settled98=true;b.paused=true;run.tStealQ=[];","b.settled98=true;b.paused=true;run.tStealQ=[];Elite114.learn(b);");
 rep("const key=Chapter98.current(),[art,name,story,tip,i,base,power]=Chapter98.tasks[key];","const key=Chapter98.current(),[art,name,story,tip,i,base,power]=Chapter98.tasks[key];if(Elite114.modern())delete run.forms114.pending;");
 rep("<p class=\"sub\">${b.team83?","${Elite114.offer(b)}<p class=\"sub\">${b.team83?");
 rep("<div class=\"sub\">斩敌 ${b.kills}　／　通关晶石","${Elite114.offer(b)}<div class=\"sub\">斩敌 ${b.kills}　／　通关晶石");
 rep("<p>${c.after}</p>","<p>${c.after}</p>${Elite114.offer(b)}");
 rep("</h2><p class=\"sub\">本幕有效。'","</h2>'+Elite114.offer()+'<p class=\"sub\">本幕有效。'");
 rep("'<div class=\"row\"><button class=\"btn ghost\" id=\"'+(four?'tal99':'bag98')+'\">天赋囊 · '+esc(TAL[run.teq]?.n||'未装备')","(!four&&run.a98.i===5&&run.forms114?.pending===37?Elite114.offer():'')+'<div class=\"row\"><button class=\"btn ghost\" id=\"'+(four?'tal99':'bag98')+'\">'+(Elite114.modern()?'招式 · '+esc(Elite114.equip()?.n||'未装备'):'天赋囊 · '+esc(TAL[run.teq]?.n||'未装备'))");
 rep("const talent=[...offers.slice(i)","const talent=!Elite114.modern()&&[...offers.slice(i)");
 rep("['调息','回复 45% 生命',()=>healPct(.45)]","run.hp>=S.maxHp?['蓄势','最大生命 +32，生命 +32',()=>{run.stat.maxhp+=32;run.hp+=32}]:['调息','回复 45% 生命',()=>healPct(.45)]");
 // 奇遇中的旧偷取奖励改为练功，已练满时补发晶石。
 rep("function talent(keys){","function talent(keys){if(Elite114.modern()){const ids=Object.keys(run.skills).filter(k=>SK[k]&&run.skills[k]<SK[k].max&&!SK[k].fuse);if(ids.length){run.skills[pick(ids)]++;computeStats()}else coin(160);return}");
 rep("'撑满 20 秒得称号，打掉 5% 得指环，10% 再得 SSS 天赋'","(Elite114.modern()?'撑满 20 秒得称号，打掉 5% 得指环，10% 再随机已学武功 +1 重（全满得 160 晶石）':'撑满 20 秒得称号，打掉 5% 得指环，10% 再得 SSS 天赋')");
 rep("'偷天赋'","(Elite114.modern()?'偷秘籍':'偷天赋')");
 rep("'带走 SS 天赋，下场两名猎人追杀'","(Elite114.modern()?'随机已学武功 +1 重（全满得 160 晶石），下场两名猎人追杀':'带走 SS 天赋，下场两名猎人追杀')");
 rep("'狱卒入牢，归鞘 +1 重，获 SS 天赋'","(Elite114.modern()?'狱卒入牢，归鞘 +1 重，随机已学武功 +1 重（全满得 160 晶石）':'狱卒入牢，归鞘 +1 重，获 SS 天赋')");
 rep("'12 秒内击败狱卒，获得 SS 天赋'","(Elite114.modern()?'12 秒内击败狱卒，随机已学武功 +1 重（全满得 160 晶石）':'12 秒内击败狱卒，获得 SS 天赋')");
 rep("'花 60 晶石，得 SSS 天赋'","(Elite114.modern()?'花 60 晶石，随机已学武功 +1 重（全满得 160 晶石）':'花 60 晶石，得 SSS 天赋')");
 rep("'撑过 10 秒试锤，偷学一门天赋。'","(Elite114.modern()?'撑过 10 秒试锤，随机已学武功 +1 重，全部满重改得 160 晶石。':'撑过 10 秒试锤，偷学一门天赋。')");
 rep("'15 秒内击倒镜像，偷学一门天赋。'","(Elite114.modern()?'15 秒内击倒镜像，随机已学武功 +1 重，全部满重改得 160 晶石。':'15 秒内击倒镜像，偷学一门天赋。')");
 rep("'撑过 12 秒，偷学一门天赋。若已学全，得 160 晶石。'","(Elite114.modern()?'撑过 12 秒，随机已学武功 +1 重，全部满重改得 160 晶石。':'撑过 12 秒，偷学一门天赋。若已学全，得 160 晶石。')");
 rep("'打散火灵，偷学一门天赋。'","(Elite114.modern()?'打散火灵，随机已学武功 +1 重，全部满重改得 160 晶石。':'打散火灵，偷学一门天赋。')");
 // 新行囊、敌人详情和按键。
 rep("function tBagHtml(canEq){","function tBagHtml(canEq){if(Elite114.modern())return Elite114.library(false);");
 rep("function tBagPanel(){","function tBagPanel(){if(Elite114.modern())return Elite114.panel();");
 rep("if(!run||!run.tbag||!run.tbag.length||state==='battle')return;","if(!run||!(Elite114.modern()?run.forms114.known.length:run.tbag?.length)||state==='battle')return;");
 rep("bt.textContent='天赋囊'","bt.textContent=Elite114.modern()?'招式':'天赋囊'");
 rep("光阴蝉 · 回溯至第三幕开头。武功、遗物、天赋囊，全部保留。","光阴蝉 · 回到第三幕开头。武功、遗物和学过的招式全部保留。");
 rep("可重选装备天赋再战","可调整招式再战");
 rep("const sections={forms:'异星合招'","const sections={forms:'精英招式'");
 rep("page==='forms'?Fusion97.book():","page==='forms'?(Elite114.library(false,true)+(run&&!Elite114.modern()?Fusion97.book():'')):");
 rep("击败强敌后，在天赋囊里装备异星天赋，用 Q 或「夺」发动。蓄满后，用 E 或「偷」发动偷天换日。满足武功和天赋条件时，异星合招自动触发。","击败精英学会固定招式，战前任选一招。按 Q 或点「夺」发动，冷却 12 秒，亮边时可再按收招。蓄满后用 E 或「偷」发动偷天换日。旧局保留原有天赋和异星合招。");
 rep("const canSteal=(b,e,k)=>typeof k","const canSteal=(b,e,k)=>!Elite114.modern()&&typeof k");
 rep("const foot=steal?'打赢它以后","const foot=Elite114.modern()?Elite114.hint(b,e):steal?'打赢它以后");
 rep("const use=tUse;tUse=function(){","const use=tUse;tUse=function(){if(Elite114.modern())return Elite114.use();");
 rep("setInterval(()=>{const T=run&&run.teq&&TAL[run.teq];","setInterval(()=>{if(Elite114.modern())return Elite114.pad(q,battle);const T=run&&run.teq&&TAL[run.teq];");
 rep("put(mob73tal,!t?","if(Elite114.modern())return put(mob73tal,Elite114.display(b).label);put(mob73tal,!t?");
 // Canvas 会忽略 lineWidth=0，导致就绪时的字沿用进度环的粗描边。
 rep("g.lineWidth=o.st??max(2.5,size*.17);g.strokeStyle=o.sc||'#0b0a0fd9';if(g.lineWidth)P.strokeText.call(g,t,x,y,o.m||9999);","if(o.st!==0){g.lineWidth=o.st??max(2.5,size*.17);g.strokeStyle=o.sc||'#0b0a0fd9';P.strokeText.call(g,t,x,y,o.m||9999)}");
 rep("dial(W-44,y,34,'夺','Q',","if(Elite114.modern()){const q=Elite114.display(b);return dial(W-44,y,34,q.mark,'Q',q.label,q.k,q.c,q.on||q.ready,q.off)}dial(W-44,y,34,'夺','Q',");
 // 游戏时间驱动第二段与变身。伤害通过已有战斗结算，不在角色对象挂全局定时器。
 rep("Road113.dash(b,p);","Road113.dash(b,p);Elite114.dash(b,p);");
 rep("if(S.regen&&!b.won)run.hp=","Elite114.tick(b,dt);if(S.regen&&!b.won)run.hp=");
 rep("run.hp=Math.min(S.maxHp,run.hp+S.regen*dt);","run.hp=Math.min(S.maxHp,run.hp+Elite114.recordHeal(S.regen*dt));");
 rep("run.hp=Math.min(S.maxHp,run.hp+heal);addNum(p.x,p.y-44,","run.hp=Math.min(S.maxHp,run.hp+Elite114.recordHeal(heal));addNum(p.x,p.y-44,");
 rep("function healAmt(v){run.hp=Math.min(S.maxHp,run.hp+v);}","function healAmt(v){run.hp=Math.min(S.maxHp,run.hp+Elite114.recordHeal(v));}");
 rep("bl.own=true;bl.vx*=-1.3;bl.vy*=-1.3;bl.dmg=12+L","Elite114.storeBullet(bl);bl.own=true;bl.vx*=-1.3;bl.vy*=-1.3;bl.dmg=12+L");
 rep("if(lv>=4){bl.own=true;bl.vx*=-1.3;","Elite114.storeBullet(bl);if(lv>=4){bl.own=true;bl.vx*=-1.3;");
 rep("if(bl.own){for(const e of b.enemies)","if(bl.life<=0||Elite114.shield(bl))return false;if(bl.own){for(const e of b.enemies)");
 rep("hurt(bl.dmg,'shot',bl.owner?.cfg?bl.owner:null)","hurt(bl.dmg,'shot',bl.owner||null)");
 rep("Tour97.hitBy(battle,d);","d=Elite114.guard(d);if(d<=0)return;Tour97.hitBy(battle,d);");
 rep("e.x+=(e.vx+e.kbx)*dt;e.y+=(e.vy+e.kby)*dt;","const walk114=e.slow114>b.time?.8:1;e.x+=(e.vx*walk114+e.kbx)*dt;e.y+=(e.vy*walk114+e.kby)*dt;");
 rep("if(z.kind==='well'&&inZ&&!(b.tOn","if(z.kind==='well'&&inZ&&!Elite114.pullImmune(z)&&!(b.tOn");
 rep("if(d<330&&d>20&&!(p.dashT>0)&&!(b.tOn","if(d<330&&d>20&&!(p.dashT>0)&&!Elite114.pullImmune(e)&&!(b.tOn");
 rep("function bleed(e,n,p,mx){","function bleed(e,n,p,mx){Elite114.remember('bleed');");
 rep("function burn(e,p,mx){","function burn(e,p,mx){Elite114.remember('burn');");
 rep("function poison(e,p,t,sp){","function poison(e,p,t,sp){Elite114.remember('poison');");
 rep("function nearest(x,y,maxd,skip){","function nearest(x,y,maxd,skip){const q=Elite114.preferred(x,y,maxd,skip);if(q)return q;");
 rep("function densest(maxd){","function densest(maxd){const q=Elite114.preferred(player.x,player.y,maxd);if(q)return q;");
 rep("b.atks=b.atks.filter(a=>{V57A=a;CUR_SK=a.sk||null;CUR_LV=a.slv||0;const r=a.u(dt);CUR_SK=null;V57A=null;return r;});","Elite114.weapons(b,()=>{b.atks=b.atks.filter(a=>{V57A=a;CUR_SK=a.sk||null;CUR_LV=a.slv||0;const r=a.u(dt);CUR_SK=null;V57A=null;return r;});});");
 rep("function dmgEnemy(e,base,kx,ky,knock){","function dmgEnemy(e,base,kx,ky,knock){if(!run?.forms114)return baseHit114(e,base,kx,ky,knock);return Elite114.strike(e,base,kx,ky,knock,baseHit114)}\nfunction baseHit114(e,base,kx,ky,knock){");
 rep("function fireSkill(id,lv,noRe){","function fireSkill(id,lv,noRe){const b=battle;if(!b||!run?.forms114)return cast114(id,lv,noRe);const old=b.cast114;b.cast114={id};let n=b.atks.length;try{return cast114(id,lv,noRe)}finally{b.cast114=old;if(id==='dugu'&&b.riposte114?.until>=b.time){const blade=b.atks.slice(n).find(a=>a.kind==='slash');if(blade){blade.ang=b.riposte114.a;blade.R+=54;b.riposte114=null}}}}\nfunction cast114(id,lv,noRe){");
 rep("Safe105.one('under',()=>Force104.under(LC,b));","Safe105.one('under',()=>Force104.under(LC,b));if(b.q114||b.fx114?.length)Safe105.one('elite114',()=>Elite114.draw(LC,b));");
 rep("if(Elite114.modern())return Elite114.pad(q,battle);","if(Elite114.modern())return Elite114.pad(q,battle);q.removeAttribute('data-elite114');q.querySelector('b').textContent='夺';");
 rep('bootWulin().catch(window.WLStart.fail);',read(here('elite114.js'))+'\nbootWulin().catch(window.WLStart.fail);');
};
