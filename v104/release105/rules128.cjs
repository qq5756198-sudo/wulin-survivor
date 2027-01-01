'use strict';
// Apply once to the assembled V127 client, after icon expansion. Fail closed on drift.
module.exports=(src,code)=>{
 const rep=(a,b,n=1)=>{const k=src.split(a).length-1;if(k!==n)throw Error('V128 '+k+'/'+n+' '+a.slice(0,100));src=src.split(a).join(b)};
 rep('version:127,','version:128,',2);
 rep('<span>V127</span>','<span>V128</span>');
 rep('武林幸存者　／　V127','武林幸存者　／　V128');
 rep('武林幸存者　·　V127','武林幸存者　·　V128');
 rep('外圈点着，内圈接着烧。先站中间，再走出火心。','火卫冲过的地方会熄火。引他横穿三团火，爆炸时绕开他。');
 rep('镜甲分三路打回来。别站在三道光的交点。','第二击会照搬你最近的招式。引镜光打向怪群。');
 rep('星核先收缩，再把重弹沿直线打出去。留在核的侧面。','星核会吸走敌弹和小怪。离开中心，再躲重炮。');
 // Only modify the active pacing layer. The historical Mind127.off replay remains exact.
 rep('if(m.hurts.length>=2||run.hp<S.maxHp*.2)m.ease=t+1.5;', 'if(m.hurts.length>=2||run.hp<S.maxHp*.2){m.ease=t+1.5;m.push=m.rush=-1;m.mass=m.wall=null;}');
 rep('if(t<m.lgNext||m.live.length>=quota(b,m,t))return;', 'if(t<m.lgNext||m.live.length>=quota(b,m,t)||Awake128.busy(b))return;');
 rep('(t-m.dashAt<1.4?.6:1)','(t-m.dashAt<1.4?(m.kind?.6:1.25):1)');
 rep('if(!g.fix){const q=ahead(m,(.12+d/m.leap)*g.lead);','if(!g.fix){const q=ahead(m,t-m.dashAt<1.4&&!m.kind?0:(.12+d/m.leap)*g.lead);');
 rep('stand(b,m,guns,foes,run1);','stand(b,m,guns,foes,run1);Awake128.plan(b,m,guns,foes);');
 rep('if(o.lg)return lunge(b,m,e,o,dt);','if(o.lg)return lunge(b,m,e,o,dt);if(Awake128.brace(b,e))return true;');
 rep('Hunt120.blast(b,e,dead);','Hunt120.blast(b,e,dead);Awake128.blast(b,e);');
 rep('if(e.immune||e.subOn)continue;\n    e.v55T-=dt;', 'if(e.immune||e.subOn)continue;\n    if(!Awake128.busy(b))e.v55T-=dt;');
 rep('if(!seen(e,-4)){e.shootT=.2;return false}', 'if(!seen(e,-4)||Awake128.quiet(b,e)){e.shootT=.2;return false}');
 rep("if(e.hunt120)return false;\n  if(e.pack120&&e.type==='burster'", "if(e.hunt120||e.exhaust128>b.time)return false;\n  if(e.pack120&&e.type==='burster'");
 rep('const elapsed=min(.1,max(0,t-(h.at??t-dt)));h.at=t;', 'const elapsed=min(.1,max(0,t-(h.at??t-dt)));h.at=t;Awake128.rally(b,e,h);');
 rep('const target=pt(p),lead=Tactics104.predict(e,p,78);','const target=Awake128.aim(b,e,h,c,p)||pt(p),lead=Tactics104.predict(e,p,78);');
 rep('if(u.lead||u.wind||t<u.free||t<h.arrive||t<h.open)return;', 'if(u.lead||u.wind||t<u.free||t<h.arrive||t<h.open||Awake128.busy(b))return;');
 rep('if(R(\'z3_lanjin\'))beat.sec*=1.3;', "Awake128.style(b,e,h,c,beat);if(R('z3_lanjin'))beat.sec*=1.3;");
 rep('const hurtHero=run.hp<hp;', 'const hurtHero=run.hp<hp;Awake128.impact(b,e,h,c,w,hurtHero);');
 rep('u.free=t+min(1.2,rest);h.small=h.open+.64;h.parry=0;', 'u.free=t+min(1.2,rest);h.small=h.open+.64;h.parry=0;Awake128.release(b,e,h,c,broken);');
 rep('横切、回刀、停一拍再扑。最后一刀落空，贴背打。','前两刀留下骨刺。引最后一扑撞上骨刺，再贴背打。');
 rep('雷落脚边，停半拍才出枪。再遇时留意分叉的枪尖。','雷枪会记住走位。第三回起避开枪尾连线，第四回当心假动作。');
 rep('function cast114(id,lv,noRe){let cd=fireSkill_v59wugong.apply(this,arguments);','function cast114(id,lv,noRe){let cd=fireSkill_v59wugong.apply(this,arguments);if(!noRe&&cd>0)Awake128.noteSkill(id);');
 rep('if(b&&b===battle&&!b.won&&!b.dead&&!b.paused&&state===\'battle\')Tour97.play(b,dt);',"if(b&&b===battle&&!b.won&&!b.dead&&!b.paused&&state==='battle'){Tour97.play(b,dt);Awake128.step(b,dt)}");
 rep('Hunt120.fourth(b,z,k);Tactics104.plan4(b,z);','Hunt120.fourth(b,z,k);Awake128.fourth(b,z,k);Tactics104.plan4(b,z);');
 rep('Hunt120.fourthEnd(b,z,struck,good);','Hunt120.fourthEnd(b,z,struck,good);Awake128.reverse4(b,z,struck,good);');
 rep('if(Hunt120.fifth(b,z,n,warn,line,fan,point)){','if(Awake128.fifth(b,z,n,warn,line,fan,point)||Hunt120.fifth(b,z,n,warn,line,fan,point)){');
 rep('Hunt120.fifthMiss(b,o,hit);','Hunt120.fifthMiss(b,o,hit);Awake128.reverse5(b,o,hit);');
 rep('e.breach120=0;z.phase++;z.seq=0;', 'Awake128.change(b);e.breach120=0;z.phase++;z.seq=0;');
 rep('o.got=true;z.stolen++;z.near=null;', 'o.got=true;z.stolen++;z.near=null;Awake128.revolt(b,o);');
 rep('回溯时靠近金色太阳，按「偷」或 E。天黑后，小心连拳。','青圈避审判。靠近太阳按「偷」或 E，先救连线者。天黑后引他砸碎日轮。');
 rep('Hunt120.art(g,b,t,low);Mind127.art(g,b,t,low)','Hunt120.art(g,b,t,low);Mind127.art(g,b,t,low);Awake128.draw(g,b,t,low)');
 rep('Hunt120.detail(g,b,t,low);','Hunt120.detail(g,b,t,low);Awake128.over(g,b,t,low);');
 // Controllers tick different clocks. tStun writes both, so expire the unused one too.
 rep("else if(e.type==='boss')bossAI(e,dt,d,ux,uy);","else if(e.type==='boss'){if(e.busy>0&&Awake128.on(b))e.busy-=dt;bossAI(e,dt,d,ux,uy)}");
 rep("else if(e.champ)champAI(e,dt,d,ux,uy);","else if(e.champ){if(e.bx&&e.stun>0&&Awake128.on(b))e.stun-=dt;champAI(e,dt,d,ux,uy)}");
 rep('if(run.hp<m.hp-.5)m.hurts.push(t);m.hp=run.hp;', 'if(run.hp<m.hp-.5&&(!Awake128.on(b)||b.lastHurtT>t-.22&&t-(m.hurts.at(-1)??-2)>.24))m.hurts.push(t);m.hp=run.hp;');
 rep('if(e.busy>0||e.stun>0||e.stunT>0)return;\n  if(!S0.ph','if(e.busy>0||e.stun>0||e.stunT>0||Awake128.busy(b))return;\n  if(!S0.ph');
 rep('return nearestBase.apply(this,arguments);','return Awake128.focus(b,x,y,maxd,skip)||nearestBase.apply(this,arguments);');
 rep('o.x=lerp(o.x,e.x,.45);o.y=lerp(o.y,e.y,.45);','if(!Awake128.gather(b,o,e)){o.x=lerp(o.x,e.x,.45);o.y=lerp(o.y,e.y,.45);}');
 rep('Math.min(estimate*d.tempo,minHP*5.5)','Math.min(estimate*d.tempo,minHP*(Awake128.on(b)?1.22:5.5))');
 // Stop scaling opponents up to erase a good build. Keep some downward relief.
 rep('run.hpK=run.hpK||1;b._pace=', 'run.hpK=Awake128.on(b)?1:run.hpK||1;b._pace=');
 rep("if(P.ttk.length>=6&&b.kind!=='boss')","if(!Awake128.on(b)&&P.ttk.length>=6&&b.kind!=='boss')");
 rep('else if(took<want*.5)b.dmgK=', 'else if(!Awake128.on(b)&&took<want*.5)b.dmgK=');
 rep('const h=e.maxHp,H=Math.max(h*.4,Math.min(h*1.6,Math.max(d*lo,Math.min(d*hi,h))));','const h=e.maxHp,H=Awake128.on(b)?Math.max(h*.52,Math.min(d*hi,h)):Math.max(h*.4,Math.min(h*1.6,Math.max(d*lo,Math.min(d*hi,h))));');
 rep('const base=clamp(max((run.bigDps||0)*16,rating*8700),8100,142000);','const base=Awake128.on(b)?Awake128.tower(i,rating):clamp(max((run.bigDps||0)*16,rating*8700),8100,142000);');
 rep('const m=v35Mul(e);if(m===0)return;dmgGuard(e,base*m,kx,ky,knock);','const m=v35Mul(e);if(m===0)return;dmgGuard(e,base*m*Awake128.power(battle,e,CUR_SK),kx,ky,knock);');
 rep('const m=v35Mul(e);if(m===0)return;return rawDmg_v34power.call(this,e,d*m,...r);','const m=v35Mul(e);if(m===0)return;return rawDmg_v34power.call(this,e,d*m*Awake128.guard(battle,e),...r);');
 rep('Seats77.applyStats();if(b?.a84)Act84.stats(b.a84);','Seats77.applyStats();if(b?.a84)Act84.stats(b.a84);Awake128.stats();');
 rep('if(Charms86.block(d)||Road113.block(battle,p))return;d=Elite114.guard(d);','if(Charms86.block(d)||Road113.block(battle,p))return;d=Elite114.guard(d);d=Awake128.reduce(battle,d);');
 rep('return Smart105.rank(f.apply(this,arguments))','return Awake128.explain(Smart105.rank(Awake128.deal(f.apply(this,arguments))))');
 rep('const rp=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&rare105(r))).slice(0,2);','const rp=Awake128.stock(shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&rare105(r))));');
 rep('if(!it.rate112||sold)return it.d;', 'if(!sold&&it.now128)return it.now128();if(!it.rate112||sold)return it.d;');
 rep('items.push(...shopExtra());items.forEach(it=>it.p=', 'items.push(...shopExtra());Awake128.shelf(items);items.forEach(it=>it.p=');
 rep('if(UI.firstElementChild!==el||!it||sold.has(i)||run.crystals<it.p)return;', 'if(UI.firstElementChild!==el||!it||sold.has(i)||run.crystals<it.p||it.unavailable?.())return;');
 rep("run.crystals<it.p||it.rate112&&!dose112(it.rate112).gain?", "run.crystals<it.p||it.unavailable?.()||it.rate112&&!dose112(it.rate112).gain?",2);
 rep('function bagHtml(){return bagHtml_v29report.apply(this,arguments)+', 'function bagHtml(){return Awake128.bag()+bagHtml_v29report.apply(this,arguments)+');
 rep('bootWulin().catch(window.WLStart.fail);',code+'\nbootWulin().catch(window.WLStart.fail);');
 return src
};
