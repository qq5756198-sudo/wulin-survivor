// ================= 静态具名的包裹链（core/chainmerge.py 生成）=================
// 每个函数原来是“底稿 + 若干层运行时重新赋值的包裹”；现在每层是一个有名字的函数，外层直接按名字调里层。
// ================= addScore：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：addScore → addScoreBase（底稿，留在原处）
// v58_story.js
function addScore(n,why){if(run&&run.v58pA&&run.v58pA===gF()&&n>0){n=Math.ceil(n/2);why=(why?why+' · ':'')+'“造假”减半';}return addScoreBase.call(this,n,why);
}
// ================= bagHtml：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：bagHtml → bagHtml_v29report → bagHtmlBase（底稿，留在原处）
// v38_talents.js
function bagHtml(){return bagHtml_v29report.apply(this,arguments)+`<div style="margin-top:16px">${tBagHtml(false)}</div>`;
}
// v29_report.js
function bagHtml_v29report(){return bagHtmlBase()+reportHtml(false);
}
// ================= bindCards：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：bindCards → bindCardsBase（底稿，留在原处）
// v24_ui.js
function bindCards(root,h){let done=false;
  return bindCardsBase(root,i=>{if(done)return;const cards=[...root.querySelectorAll('[data-i]')],c=cards.find(x=>+x.dataset.i===i);
    if(!c||c.classList.contains('dis')){return h(i);}
    done=true;root.classList.add('picking');c.classList.add('picked');tone(520,1040,.12,.06,'triangle');
    setTimeout(()=>{done=false;h(i);},280);});
}
// ================= bkId：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：bkId → bkIdBase（底稿，留在原处）
// v42_boss3.js
function bkId(e){if(e&&(e.b3||e.mir3))return 'none';return bkIdBase(e);
}
// ================= bleed：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：bleed → bleed_v23 → bleedBase（底稿，留在原处）
// v31_codex.js
function bleed(e,n,p,mx){qInc('bl');return bleed_v23(e,n,p,mx);
}
// v23_content.js
function bleed_v23(e,n,p,mx){return bleedBase(e,n,p,mx+(R('xueyin')?3:0));
}
// ================= boss2Start：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：boss2Start → boss2StartBase（底稿，留在原处）
// v35_foes.js
function boss2Start(){const k=bPick(2),D=BX[k];if(!D){const r=boss2StartBase.apply(this,arguments);run._gesa=1;return r;}
  const b=battle;b.paused=true;b.hz=b.hz||[];run.boss2Seen=(run.boss2Seen||0)+1;
  dialog(D.pre,()=>{b.paused=false;player.needRelease=true;const p=spawnPos(380);
    const hp=Math.round(19000*(1+.03*Math.max(0,run.level-30)));bxSpawn(D,hp,p.x,p.y);});
}
// ================= boss2Win：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：boss2Win → boss2Win_v31codex → boss2Win_v29xinmo → boss2WinBase（底稿，留在原处）
// v35_foes.js
function boss2Win(){const D=BX[bPick(2)];run._b2alt=D||null;try{return boss2Win_v31codex.apply(this,arguments);}finally{run._b2alt=null;}
}
// v31_codex.js
function boss2Win_v31codex(){run.a2win=1;lifeInc('a2win');qCheck();return boss2Win_v29xinmo.apply(this,arguments);
}
// v29_xinmo.js
function boss2Win_v29xinmo(){xmUnlock();return boss2WinBase.apply(this,arguments);
}
// ================= boss3Win：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：boss3Win → boss3Win_v43routes → boss3WinBase（底稿，留在原处）
// v46_boss7.js
function boss3Win(){const b=battle,e=b&&b.boss;if(e&&e.b7&&!b._w7){b._w7=1;state='story';b.paused=true;const D=B3[e.b3];return dialog(D.win,()=>boss3Win_v43routes.apply(this,arguments));}return boss3Win_v43routes.apply(this,arguments);
}
// v43_routes.js
function boss3Win_v43routes(){try{const bs=bestGet(),k=routeK();bs.routes=Array.isArray(bs.routes)?bs.routes:[];run.qNew=!bs.routes.includes(k);
  if(run.qNew)bs.routes.push(k);if(bs.routes.length>=3)bs.act4=1;bestSet(bs);}catch(_){}return boss3WinBase.apply(this,arguments);
}
// ================= bossAI：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：bossAI → bossAI_v23 → bossAIBase（底稿，留在原处）
// v23_content.js
function bossAI(e,dt,d,ux,uy){const c=e.chg;const r=bossAI_v23(e,dt,d,ux,uy);
  if(c&&!e.chg&&c.left>0){e.chg={t:0,warn:.45,dur:.5,v:c.v,ang:Math.atan2(player.y-e.y,player.x-e.x),left:c.left-1};}return r;
}
// v23_content.js
function bossAI_v23(e,dt,d,ux,uy){const b=battle;
  if(e.chg){const c=e.chg;c.t+=dt;
    if(c.t<c.warn){e.vx*=.8;e.vy*=.8;return;}
    if(c.t<c.warn+c.dur){e.vx=Math.cos(c.ang)*c.v;e.vy=Math.sin(c.ang)*c.v;if(Math.random()<.7)b.ghosts.push({x:e.x,y:e.y,mantis:false,ang:c.ang,life:.2});return;}
    e.chg=null;e.vx*=.2;e.vy*=.2;shake(8);return bossAIBase(e,dt,d,ux,uy);}
  if(e.stun>0||e.shield||(e.phase===1&&e.hp<e.maxHp*.5))return bossAIBase(e,dt,d,ux,uy);
  if(e.patT-dt<=0){e.nx=(e.nx||0)+1;if(e.nx%2===0){e.patT=bossPer(e);
      const pool=e.p3?['charge','tide','meteor']:e.phase===2?['charge','tide']:['charge'];let m=pick(pool);if(m===e.lastX&&pool.length>1)m=pick(pool.filter(x=>x!==m));e.lastX=m;bossMove(e,m);return;}}
  return bossAIBase(e,dt,d,ux,uy);
}
// ================= burn：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：burn → burn_v24events → burn_v23 → burnBase（底稿，留在原处）
// v31_codex.js
function burn(e,p,mx){qInc('bu');return burn_v24events(e,p,mx);
}
// v24_events.js
function burn_v24events(e,p,mx){return burn_v23(e,p*(run&&run.flags.guSleeve?1.2:1),mx);
}
// v23_content.js
function burn_v23(e,p,mx){if(R('liehuo'))p*=1.4;const r=burnBase(e,p,mx);if(R('liehuo'))e.fireSp=1;return r;
}
// ================= bxUlt：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：bxUlt → bxUltBase（底稿，留在原处）
// v41_bosskit.js
function bxUlt(e){const K=BK[bkId(e)];e._ultN=(e._ultN||0)+1;if(A2()&&K&&K.ult2&&e._ultN%2===0){const b=battle;stampFx(K.ult2.n);shake(20);sfx('boom');msg(`绝技 · ${K.ult2.n}！`,2.6,true);bkSay(e,K.ult2.L);
    setTimeout(()=>{if(battle===b)council('历飞雨',pick(['第二招？比第一招还吵。','留着压箱底的，就这？','好，这一招我记下了。']));},2600);
    try{K.ult2.f(e,(e.adm||30)*1.1);}catch(err){console.error(err);}dm(['【全场】第二个绝技！！','【五阶】这下真结束了','【赌坊】追加下注','【禾星】大哥！！'],3);return;}
  return bxUltBase(e);
}
// ================= champAI：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：champAI → champAI_v35foes → champAI_v26 → champAIBase（底稿，留在原处）
// v42_boss3.js
function champAI(e,dt,d,ux,uy){if(e.b3)return b3AI(e,dt,d,ux,uy);if(e.mir3)return b3Mini(e,dt,d,ux,uy);return champAI_v35foes(e,dt,d,ux,uy);
}
// v35_foes.js
function champAI_v35foes(e,dt,d,ux,uy){if(e.busy>0){e.busy-=dt;e.vx*=.85;e.vy*=.85;e.act='walk';return;}return champAI_v26(e,dt,d,ux,uy);
}
// v26_content.js
function champAI_v26(e,dt,d,ux,uy){if(e.boss2)return boss2AI(e,dt,d,ux,uy);return champAIBase(e,dt,d,ux,uy);
}
// ================= charm：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：charm → charm_v23 → charmBase（底稿，留在原处）
// v31_codex.js
function charm(e,t,p){if(run&&R('r_tongmu'))t*=1.5;const ok=charm_v23(e,t,p);if(ok)qInc('ch');return ok;
}
// v23_content.js
function charm_v23(e,t,p){if(R('shehun')){t*=1.5;p=(p||1)*2;}const ok=charmBase(e,t,p);if(ok&&R('shehun'))e.shBoom=1;return ok;
}
// ================= chestRewards：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：chestRewards → chestRewardsBase（底稿，留在原处）
// v47_immerse.js
function chestRewards(boss){run.chestN=(run.chestN||0)+1;const rich=run.chestN<=2;const out=chestRewardsBase.call(this,rich?true:boss);
  if(rich){const up=Object.keys(run.skills).filter(x=>x!=='wrench'&&SK[x]&&run.skills[x]<SK[x].max);if(up.length){const x=pick(up),lv=gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍残页 · ${SK[x].n}`,desc:`开局福箱：${SK[x].n} 通到了第 ${lv} 重`,rar:3});}}
  if(Math.random()<.3){setTimeout(()=>pageDrop(),900);}
  run._chestTop=Math.max(...out.map(o=>o.rar||1))+(out.length>=5?1:0);return out;
}
// ================= chill：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：chill → chill_v23 → chillBase（底稿，留在原处）
// v31_codex.js
function chill(e,need,ft,vf){const was=e.frozenT>0;const r=chill_v23(e,need,ft,vf);if(!was&&e.frozenT>0)qInc('fz');return r;
}
// v23_content.js
function chill_v23(e,need,ft,vf){return chillBase(e,need,(ft||0)*(R('hanyu')?1.5:1),vf);
}
// ================= chooseSteal：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：chooseSteal → chooseStealBase（底稿，留在原处）
// v26_content.js
function chooseSteal(b){if(!A2())return chooseStealBase(b);const keep=STEALS.slice();STEALS.length=0;STEALS.push(...STEALS2);try{return chooseStealBase(b);}finally{STEALS.length=0;STEALS.push(...keep);}
}
// ================= dmgMulV12：底稿 + 7 层（core/chainmerge.py）=================
// 由外到内：dmgMulV12 → dmgMulV12_v38talents → dmgMulV12_v31codex → dmgMulV12_v30fuse → dmgMulV12_v29shrine → dmgMulV12_v28 → dmgMulV12_v23 → dmgMulV12Base（底稿，留在原处）
// v39_talents.js
function dmgMulV12(){let m=dmgMulV12_v38talents.apply(this,arguments);try{m*=v68PlayerDmgK();}catch(_){}const b=battle;if(b&&b.tOn&&run){const N=TN[run.teq];if(N&&N.pm)m=N.pm(m);}return m;
}
// v38_talents.js
function dmgMulV12_v38talents(){let m=dmgMulV12_v31codex.apply(this,arguments);const b=battle;if(!b||!run)return m;
  if(b.tOn){const q=run.teq,lo=1-run.hp/S.maxHp;if(q==='nu')m*=1+.08*Math.floor(lo/.2);if(q==='c18'&&b.time<10)m*=1.3;if(q==='a6'&&run.hp<S.maxHp*.3)m*=1.4;if(q==='a16')m*=1+.03*Math.min(10,Math.floor((b.a16||0)/10));}
  if(b.pWar>b.time)m*=1.4;return m;
}
// v31_codex.js
function dmgMulV12_v31codex(){let m=dmgMulV12_v30fuse.apply(this,arguments);if(run&&R('r_bixue')&&run.hp<S.maxHp*.3)m*=1.3;return m;
}
// v30_fuse.js
function dmgMulV12_v30fuse(){const m=dmgMulV12_v29shrine.apply(this,arguments);return CUR_SK&&run&&run.dual&&dualOf(CUR_SK)?m*1.2:m;
}
// v29_shrine.js
function dmgMulV12_v29shrine(){const m=dmgMulV12_v28.apply(this,arguments);return battle&&battle.shDmg?m*battle.shDmg:m;
}
// v28_content.js
function dmgMulV12_v28(){const m=dmgMulV12_v23.apply(this,arguments);return battle&&battle.surge?m*2.5:m;
}
// v23_content.js
function dmgMulV12_v23(){let m=dmgMulV12Base();const b=battle;if(b&&R('xueyin')&&b.bleedN)m*=1+Math.min(.25,Math.floor(b.bleedN/3)*.05);return m;
}
// ================= drawEnemyLo：底稿 + 8 层（core/chainmerge.py）=================
// 由外到内：drawEnemyLo → drawEnemyLo_v57skills → drawEnemyLo_v52motion → drawEnemyLo_v46boss7 → drawEnemyLo_v42act3 → drawEnemyLo_v35foes → drawEnemyLo_v26 → drawEnemyLo_v22 → drawEnemyLoBase（底稿，留在原处）
// v59_wugong.js
function drawEnemyLo(e){try{v68BossUnder(e);}catch(_){wlErr(_,'v68bu');}const r=drawEnemyLo_v57skills.apply(this,arguments);try{v68BossOver(e);}catch(_){wlErr(_,'v68bo');}try{if(e&&e.v59cf>battle.time&&!e.dead){ctx.save();ctx.strokeStyle='rgba(192,128,255,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y-e.r*.5,e.r+10,0,6.28);ctx.stroke();ctx.restore();e.slowT=Math.max(e.slowT||0,.2);}}catch(_){}return r;
}
// v57_skills.js
function drawEnemyLo_v57skills(e){if(e&&e.charmT>0&&!e.dead){V57TINT=1;try{return drawEnemyLo_v52motion.apply(this,arguments);}finally{V57TINT=0;}}return drawEnemyLo_v52motion.apply(this,arguments);
}
// v52_motion.js
function drawEnemyLo_v52motion(e){try{if(e&&!e._scFix&&battle&&e===battle.boss){e._scFix=1;const k=e.sk||e.type,m=BOSS_MINSC[k];if(m)e.sc=Math.max(e.sc||1,m);}}catch(_){}return drawEnemyLo_v46boss7.apply(this,arguments);
}
// v46_boss7.js
function drawEnemyLo_v46boss7(e,...a){if(e&&e.ghost7>0&&battle&&battle.dark7){ctx.save();ctx.globalAlpha=.12;const r=drawEnemyLo_v42act3.call(this,e,...a);ctx.restore();return r;}return drawEnemyLo_v42act3.call(this,e,...a);
}
// v42_act3.js
function drawEnemyLo_v42act3(e){const b=battle;let a=1;if(A3()&&e){if(e.tr==='paper')a=Math.hypot(e.vx||0,e.vy||0)>18?.8:.12;if(e.tr==='phase'&&e.phased)a=.3;if(e.stl>b.time)a=.22;}
  if(a>=1)return drawEnemyLo_v35foes(e);LC.save();LC.globalAlpha=a;try{return drawEnemyLo_v35foes(e);}finally{LC.restore();}
}
// v35_foes.js
function drawEnemyLo_v35foes(e){if(e&&e.invis>0){LC.save();LC.globalAlpha=.16;try{drawEnemyLo_v26(e);}finally{LC.restore();}return;}return drawEnemyLo_v26.apply(this,arguments);
}
// v26_content.js
function drawEnemyLo_v26(e){const b=battle;if(e&&e.boss2&&b.ringOut&&b.ringOut.t<1.4){const r=b.ringOut;r.t+=1/60;const k=Math.min(1,r.t/.9);
    const x=lerp(r.x0,r.x1,k),y=lerp(r.y0,r.y1,k)-Math.sin(k*Math.PI)*260;const sx=e.x,sy=e.y;e.x=x;e.y=y;drawEnemyLo_v22(e);e.x=sx;e.y=sy;
    if(k>=1&&!r.land){r.land=true;shake(22);fxSpr('dust',e.x,e.y+20,3,16);puff(e.x,e.y,40,'#8a7a5a',300,5,.6);sfx('boom');}return;}
  return drawEnemyLo_v22.apply(this,arguments);
}
// v22_content.js
function drawEnemyLo_v22(e){drawEnemyLoBase(e);try{
  const pips=[];if(e.blT>0)pips.push('bl');if(e.poT>0)pips.push('po');if(e.buT>0)pips.push('bu');if(e.chT>0||e.frozenT>0)pips.push('ch');
  if(e.stunT>0)pips.push('stun');if(e.vulnT>0)pips.push('vuln');if(e.confT>0)pips.push('conf');if(e.fearT>0)pips.push('fear');
  if(e.charmT>0){const q=w2l(e.x,e.y+e.r*.75);LC.strokeStyle='#7fe8c4';LC.globalAlpha=.9;LC.beginPath();LC.ellipse(Math.round(q.x),Math.round(q.y),Math.max(4,e.r/WU*1.1),Math.max(2,e.r/WU*.45),0,0,6.283);LC.stroke();LC.globalAlpha=1;}
  if(e.frozenT>0){const q=w2l(e.x,e.y);LC.fillStyle='rgba(160,230,255,.35)';const r=Math.max(3,e.r/WU);LC.fillRect(Math.round(q.x-r),Math.round(q.y-r*1.4),Math.round(r*2),Math.round(r*2));}
  if(!pips.length)return;const q=w2l(e.x,e.y-e.r*1.7-(e.big?10:0));const w=pips.length*4-2;let x=Math.round(q.x-w/2),y=Math.round(q.y);
  for(const k of pips){LC.fillStyle='#05040a';LC.fillRect(x-1,y-1,4,4);LC.fillStyle=ST_COL[k];LC.fillRect(x,y,2,2);x+=4;}
  if(e.stunT>0){const a=battle.time*8;LC.fillStyle='#ffe060';LC.fillRect(Math.round(q.x+Math.cos(a)*4),y-3,1,1);LC.fillRect(Math.round(q.x+Math.cos(a+3.14)*4),y-3,1,1);}
}catch(err){}
}
// ================= drawSpr：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：drawSpr → drawSprBase（底稿，留在原处）
// v57_skills.js
function drawSpr(g,s,i,x,y,flip,sc,img){drawSprBase.apply(this,arguments);if(!V57TINT||img||!s||!s.fr)return;try{const n=s.n||s.fr.length,k=(((Math.floor(i)||0)%n)+n)%n;const a=g.globalAlpha;g.globalAlpha=a*(.5+.12*Math.sin((battle?battle.time:0)*6));drawSprBase.call(this,g,s,k,x,y,flip,sc,cyanOf(s,k));g.globalAlpha=a;}catch(err){}
}
// ================= dropChest：底稿 + 4 层（core/chainmerge.py）=================
// 由外到内：dropChest → dropChest_v42boss3 → dropChest_v35foes → dropChest_v26 → dropChestBase（底稿，留在原处）
// v46_boss7.js
function dropChest(e,boss){if(A3()&&e&&e.b3&&B3[e.b3]&&!B3[e.b3].b7)return;return dropChest_v42boss3.apply(this,arguments);
}
// v42_boss3.js
function dropChest_v42boss3(e,boss){if(e&&e.mir3)return;const r=dropChest_v35foes.apply(this,arguments);if(e&&e.b3&&battle&&battle.chest)battle.chest.from=B3[e.b3].cfg.n;return r;
}
// v35_foes.js
function dropChest_v35foes(e,boss){if(e&&e.bx&&!boss)return;const r=dropChest_v26.apply(this,arguments);if(e&&e.bx&&battle&&battle.chest&&BX[e.bx])battle.chest.from=BX[e.bx].cfg.n;return r;
}
// v26_content.js
function dropChest_v26(e,boss){if(e&&e.noChest)return;if(e&&e.boss2&&!boss)return;const r=dropChestBase(e,boss);if(e&&e.boss2&&battle&&battle.chest)battle.chest.from='海选冠军戈萨';return r;
}
// ================= endBattle：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：endBattle → endBattle_v48rivals → endBattleBase（底稿，留在原处）
// v53_pace.js
function endBattle(){paceEnd(battle);return endBattle_v48rivals.apply(this,arguments);
}
// v48_rivals.js
function endBattle_v48rivals(){const b=battle;if(b&&b.kind==='elite'&&b.eliteFled)b.kind='battle';return endBattleBase.apply(this,arguments);
}
// ================= evoCd：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：evoCd → evoCdBase（底稿，留在原处）
// v30_fuse.js
function evoCd(id){return evoCdBase(id)*(dualOf(id)?.8:1);
}
// ================= fireSkill2：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：fireSkill2 → fireSkill2_v30fuse → fireSkill2_v28 → fireSkill2Base（底稿，留在原处）
// v59_wugong.js
function fireSkill2(id,lv){const cd=fireSkill2_v30fuse.apply(this,arguments);try{const F=FUSE[id];if(F&&!F.gen&&lv>=5&&L5(id)&&cd>.45){const b=battle;setTimeout(()=>{if(battle===b&&!b.won)F.cast();},350);}}catch(err){console.error(err);}return cd;
}
// v30_fuse.js
function fireSkill2_v30fuse(id,lv){if(FUSE[id])return FUSE[id].cast();return fireSkill2_v28(id,lv);
}
// v28_content.js
function fireSkill2_v28(id,lv){if(id==='zhemei')return shengsiCast(lv);return fireSkill2Base(id,lv);
}
// ================= healPct：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：healPct → healPctBase（底稿，留在原处）
// v29_xinmo.js
function healPct(p){return healPctBase(xm()>=4?p*.7:p);
}
// ================= loadSprites：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：loadSprites → loadSprites_v51art3 → loadSprites_v42act3 → loadSpritesBase（底稿，留在原处）
// v52_motion.js
function loadSprites(){return loadSprites_v51art3.apply(this,arguments).then(r=>{try{for(const k of ['hero_idle','hero_run','hero_a1','hero_a2','hero_hit','hero_jump'])scarfKnots(SPR[k]);}catch(e){}return r;});
}
// v51_art3.js
function loadSprites_v51art3(){return loadSprites_v42act3.apply(this,arguments).then(r=>{try{for(const k in SPR){if(!OUTLINE_RE.test(k))continue;const s=SPR[k];if(!s||!s.fr||s._ol)continue;s._ol=1;s.fr.forEach(outlineFrame);s._w=null;}}catch(e){}return r;});
}
// v42_act3.js
function loadSprites_v42act3(){return loadSpritesBase.apply(this,arguments).then(r=>{try{v3Recolor();}catch(e){console.error(e);}return r;});
}
// ================= metaAward：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：metaAward → metaAwardBase（底稿，留在原处）
// v29_xinmo.js
function metaAward(){if(!run)return '';const fresh=run.metaGot==null;metaAwardBase();if(fresh&&xm()&&!run.xmPaid){run.xmPaid=1;const ex=Math.round(run.metaGot*.2*xm());const m=metaGet();m.rep+=ex;metaSet(m);run.metaGot+=ex;}
  return metaAwardBase()+(xm()?`<p class="sub" style="color:#ff8aa0">心魔 ${xm()} 重：声望额外 +${Math.round(20*xm())}%</p>`:'');
}
// ================= monIntro：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：monIntro → monIntroBase（底稿，留在原处）
// v31_codex.js
function monIntro(m){CDX.seen.mon[m.k]=1;cdxSave();return monIntroBase(m);
}
// ================= msg：底稿 + 5 层（core/chainmerge.py）=================
// 由外到内：msg → msg_v49layout → msg_v47immerse → msg_v35foes → msg_v27mobile → msgBase（底稿，留在原处）
// v52_motion.js
function msg(t,d,big){try{const s=String(t),m=/^(绝招|绝技) · (.+?)！?$/.exec(s);if(big&&battle&&m){const e=battle.boss,v=e&&EVIS[e.sk||e.type];
  battle.cutin={t:0,k:m[1],n:m[2],who:e?(e.name||'').split(' · ').slice(-1)[0]:'',col:(v&&v.col)||'#ff4d5a',spr:e&&v?SPR[v.w]:null};battle.hitstop=Math.max(battle.hitstop||0,.12);return;}}catch(_){}return msg_v49layout.apply(this,arguments);
}
// v49_layout.js
function msg_v49layout(t,dur,big){const b=battle;msg_v47immerse.apply(this,arguments);try{if(b&&b.kind!=='boss'&&b.time<2.2){const m=b.msgs[b.msgs.length-1];m.life+=2.2-b.time;m.max+=2.2-b.time;}}catch(_){}
}
// v47_immerse.js
function msg_v47immerse(t){try{const b=battle,s=String(t);if(s.includes('替身全灭')){run.subClear=(run.subClear||0)+1;b.hitstop=.15;vib(70);shake(18);b.flashes.push({x:player.x,y:player.y,r:900,col:'#ffe080',life:.3,max:.3});run.hypeAdd=(run.hypeAdd||0)+20;}
  if(/蝉蜕|轮回印/.test(s))run.cqSaved=1;}catch(_){}return msg_v35foes.apply(this,arguments);
}
// v35_foes.js
function msg_v35foes(t,d,big){if(typeof t==='string'&&battle&&battle.boss&&battle.boss.bx&&/^首领：(虫巢母舰|赤鳞族)/.test(t))return;return msg_v27mobile(t,d,big);
}
// v27_mobile.js
function msg_v27mobile(t,d,b){return msgBase(TOUCH.dev?touchText(t):t,d,b);
}
// ================= mzTick：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：mzTick → mzTickBase（底稿，留在原处）
// v60_music.js
function mzTick(){
  if(!AC||!audioBus())return;
  if(!MUZ.ok){if(MUZ.src)muStop();return mzTickBase();}
  const on=!(muted||SET.mus<=0);const want=on?muWant():null;const t0=AC.currentTime;
  MUSG.gain.setTargetAtTime(on?SET.mus*.55:0,t0,.2);   // v62：配乐整体调小（mp3 本身也比 v60 小约 4.5dB）
  if(!want){return;}
  if(want!==MUZ.cur){MUZ.cur=want;muLoad(want).then(()=>{if(MUZ.cur===want&&MUZ.playing!==want)muPlay(want);}).catch(()=>{});}
  else if(MUZ.playing!==want&&MUZ.buf[want])muPlay(want);

}
// ================= nitaiSave：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：nitaiSave → nitaiSave_v44relics → nitaiSaveBase（底稿，留在原处）
// v54_relics.js
function nitaiSave(){if(nitaiSave_v44relics())return true;const b=battle;
  if(b&&R('cq_hua')&&!b.cqHua){b.cqHua=1;b.cqHuaT=4;run.hp=1;player.inv=4.2;try{cqSaveFx('#ffb0e8');}catch(_){}msg('化蝶！',2.5,true);shake(10);v54Ring(player.x,player.y,260,'rgba(255,170,230,',.6);return true;}
  return false;
}
// v44_relics.js
function nitaiSave_v44relics(){if(nitaiSaveBase())return true;const b=battle;
  if(R('cq_tui')&&!b.cqTui){b.cqTui=1;const h=(b.cqHist||[]).find(x=>x.t>=b.time-3.2);run.hp=Math.max(Math.round(S.maxHp*.5),h?h.hp:0);player.inv=2.5;if(h){player.x=h.x;player.y=h.y;}cqSaveFx('#9fffd0');
    msg('蝉蜕：光阴倒流三秒',2.5,true);puff(player.x,player.y-10,30,'#9fffd0',240,3,.7);return true;}
  if(R('cq_lun')&&!run.cqLun){run.cqLun=1;run.hp=S.maxHp;player.inv=3;cqSaveFx('#ffd23c');msg('轮回印：这一幕的死，已经记过账了',3,true);shake(10);
    b.parts.push({ring:true,x:player.x,y:player.y,r:10,R:220,life:.5,max:.5,col:'rgba(255,210,60,'});return true;}
  return false;
}
// ================= note：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：note → note_v42act3 → noteBase（底稿，留在原处）
// v49_layout.js
function note(t,col){const r=note_v42act3.apply(this,arguments);const b=battle;if(b&&b.notes&&b.notes.length){const x=b.notes[b.notes.length-1];if(x.t===t){x.life=Math.max(x.life,3.6);}}return r;
}
// v42_act3.js
function note_v42act3(t,col){if(A3()&&typeof t==='string')t=t.replace('海选积分','正赛积分');return noteBase(t,col);
}
// ================= onHit：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：onHit → onHit_v42act3 → onHitBase（底稿，留在原处）
// v47_immerse.js
function onHit(e,crit){const b=battle;b._tier=crit?(e.big?2:1):0;if(crit&&e.big&&b.hitstop<=0&&b.time-(b._t2||-9)>.35){b._t2=b.time;b.hitstop=.07;b.flashes.push({x:e.x,y:e.y,r:90,col:'#ffffff',life:.08,max:.08});vib(12);}
  return onHit_v42act3.apply(this,arguments);
}
// v42_act3.js
function onHit_v42act3(e,crit){const r=onHitBase.apply(this,arguments);try{const b=battle;if(A3()&&crit&&R('z3_fachui')&&b&&b.time>(b.fc3||0)){b.fc3=b.time+.8;
  tZone({x:e.x,y:e.y,r:110,warn:.25,life:1.2,col:'#d0b070',kind:'pwell',pdmg:20+DF(b.floor)*3});}}catch(_){}return r;
}
// ================= perfectDodge：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：perfectDodge → perfectDodgeBase（底稿，留在原处）
// v31_codex.js
function perfectDodge(){qInc('pd');return perfectDodgeBase.apply(this,arguments);
}
// ================= poison：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：poison → poison_v24events → poison_v23 → poisonBase（底稿，留在原处）
// v31_codex.js
function poison(e,p,t,sp){qInc('po');return poison_v24events(e,p,t,sp);
}
// v24_events.js
function poison_v24events(e,p,t,sp){return poison_v23(e,p*(run&&run.flags.guSleeve?1.2:1),t,sp);
}
// v23_content.js
function poison_v23(e,p,t,sp){if(R('duxin')){p*=1.3;sp=true;}return poisonBase(e,p,t,sp);
}
// ================= puff：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：puff → puffBase（底稿，留在原处）
// v29_report.js
function puff(x,y,n,col,spd,size,life){const k=QK[QUAL]||1;if(k<1){n=n*k;n=Math.floor(n)+(Math.random()<n%1?1:0);if(!n)return;}
  const P=battle&&battle.parts;if(P&&P.length>QCAP[QUAL])P.splice(0,P.length-QCAP[QUAL]);return puffBase(x,y,n,col,spd,size,life);
}
// ================= relic3Pick：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：relic3Pick → relic3PickBase（底稿，留在原处）
// v48_rivals.js
function relic3Pick(n){const a=relic3PickBase(n);if(a.length>=n||!run||!run.rv3)return a;try{for(const r of relicPick3())if(a.length<n&&!a.includes(r))a.push(r);}catch(_){}return a;
}
// ================= relicPick3：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：relicPick3 → relicPick3Base（底稿，留在原处）
// v58_relics.js
function relicPick3(){const out=relicPick3Base.apply(this,arguments);try{if(run&&Math.random()<.35){const left=GUK.filter(r=>!R(r)&&!out.includes(r));if(left.length&&out.length){out[out.length-1]=pick(left);}}}catch(_){}return out;
}
// ================= relicUnlocked：底稿 + 4 层（core/chainmerge.py）=================
// 由外到内：relicUnlocked → relicUnlocked_v44relics → relicUnlocked_v43routes → relicUnlocked_v42extra → relicUnlockedBase（底稿，留在原处）
// v48_rivals.js
function relicUnlocked(r){if(RVR.includes(r))return false;return relicUnlocked_v44relics(r);
}
// v44_relics.js
function relicUnlocked_v44relics(r){if(CQ.includes(r))return false;return relicUnlocked_v43routes(r);
}
// v43_routes.js
function relicUnlocked_v43routes(r){if(QALL.includes(r))return false;return relicUnlocked_v42extra(r);
}
// v42_extra.js
function relicUnlocked_v42extra(r){if(RELICS3.includes(r)||r==='beiming')return false;return relicUnlockedBase(r);
}
// ================= resultPanel：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：resultPanel → resultPanel_v23 → resultPanelBase（底稿，留在原处）
// v47_immerse.js
function resultPanel(t,m){try{if(Math.random()<.25)setTimeout(()=>pageDrop(),400);}catch(_){}return resultPanel_v23.apply(this,arguments);
}
// v23_content.js
function resultPanel_v23(title,m){if(m===false)return;return resultPanelBase(title,m);
}
// ================= runStats0：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：runStats0 → runStats0_v29report → runStats0Base（底稿，留在原处）
// v47_immerse.js
function runStats0(){let pre='';try{xnCheck();pre=newsHtml();}catch(err){console.error(err);}let post='';try{post=xnHtml('还 没 了 结 的 江 湖 悬 念');}catch(_){}return pre+runStats0_v29report()+post;
}
// v29_report.js
function runStats0_v29report(){return runStats0Base()+reportHtml(true);
}
// ================= rvDefeat：底稿 + 5 层（core/chainmerge.py）=================
// 由外到内：rvDefeat → rvDefeat_v54relics → rvDefeat_v48rivalsb → rvDefeat_v48rivals → rvDefeat_v37lines → rvDefeatBase（底稿，留在原处）
// v55_power.js
function rvDefeat(e){const b=battle;const r=rvDefeat_v54relics.apply(this,arguments);try{if(b&&run){if(R('rv_zhan'))b.crystals=(b.crystals||0)+60;if(R('rv_dupan')&&Math.random()<.25){run.rvRelic=(run.rvRelic||0)+1;note('赌坊筹码：宿敌遗物多挑一件','#ffd23c');}}}catch(err){console.error(err);}return r;
}
// v54_relics.js
function rvDefeat_v54relics(e){const b=battle,W=b&&b.wg,ok0=W&&W.ok;const r=rvDefeat_v48rivalsb.apply(this,arguments);try{if(!b||!run)return r;const a=run.act||1;
  if(R('rv_touzi')&&W&&ok0==null&&W.ok===true)b.crystals=(b.crystals||0)+60;
  if(R('rv_toushi')){run.rvTs=run.rvTs||{};if((run.rvTs[a]||0)<2){const ks=Object.keys(run.skills).filter(k=>k!=='wrench'&&SK[k]&&run.skills[k]<SK[k].max);if(ks.length){run.rvTs[a]=(run.rvTs[a]||0)+1;const k=pick(ks);gainSkill(k,true);setTimeout(()=>note(`偷师谱：${SK[k].n} +1 重`,'#ffd23c'),500);}}}
  if(R('rv_kouya')&&Math.random()<.35){b.crystals=(b.crystals||0)+120;msg('扣押令：+120 晶石',2.2,true);}
  if(R('rv_mianzi')&&!(b.standT>0))b.hype=100;
  if(R('rv_taozhai')&&b.rvTz)b.crystals=(b.crystals||0)+Math.round(b.rvTz*.5);
  if(R('rv_gepao'))b.rvGe=1;
  {const E=e||b.rival;if(R('rv_laoyin')&&E)(b.rvLy=b.rvLy||[]).push({x:E.x,y:E.y,r:110,t:20});}}catch(err){console.error(err);}return r;
}
// v48_rivals.js
function rvDefeat_v48rivalsb(e){const b=battle;const r=rvDefeat_v48rivals.apply(this,arguments);try{if(b){b.rvBeat=1;rvEarlyCheck(b);}}catch(err){console.error(err);}return r;
}
// v48_rivals.js
function rvDefeat_v48rivals(e){const b=battle,v=run.rv,id=v.id,c=RIVALS[id],i=v.cur||0;const r=rvDefeat_v37lines.apply(this,arguments);v.done=false;
  try{v.wc=v.wc||{};v.wc[id]=(v.wc[id]||0)+1;run.rvWins=(run.rvWins||0)+1;run.rvLast={id,act:run.act||1};
    if(R('rv_jinpai'))b.crystals=(b.crystals||0)+40;if(R('rv_baizhang')||R('rv_jixie'))computeStats();
    const W=b.wg;if(W&&W.ok==null){W.ok=true;const g=40+Math.min(i,8)*10;b.crystals=(b.crystals||0)+g+(R('rv_zhan')?80:0);run.rvRelic=(run.rvRelic||0)+1;
      msg('赌约赢了：战利品翻倍！',3,true);setTimeout(()=>{if(battle===b)council(`${c.n}（${c.civ}）`,'……愿赌服输。');},2400);dm(['【赌坊】庄家赔穿了！','【全场】赢了赌约！'],2);}
  }catch(err){console.error(err);}return r;
}
// v37_lines.js
function rvDefeat_v37lines(e){const r=rvDefeatBase.apply(this,arguments);run.rvRelic=(run.rvRelic||0)+1;
  setTimeout(()=>note('宿敌掉了几件外星遗物，这场打完挑一件','#ffd23c'),1800);return r;
}
// ================= rvSpawn：底稿 + 6 层（core/chainmerge.py）=================
// 由外到内：rvSpawn → rvSpawn_v54relics → rvSpawn_v48rivals → rvSpawn_v42act3 → rvSpawn_v38talents → rvSpawn_v35foes → rvSpawnBase（底稿，留在原处）
// v55_power.js
function rvSpawn(){const r=rvSpawn_v54relics.apply(this,arguments);const b=battle;try{const e=b&&b.rival;if(e&&R('rv_touzi')&&!e._v55tz){e._v55tz=1;const d=1+Math.floor(Math.random()*6);
  if(d<=3){e.hp*=.85;msg(`赌徒骰子：${d} 点，他掉了一成半血`,2.2,true);}else{b.rvTzK=1;msg(`赌徒骰子：${d} 点，你本场伤害 +15%`,2.2,true);}}}catch(err){console.error(err);}return r;
}
// v54_relics.js
function rvSpawn_v54relics(){const r=rvSpawn_v48rivals.apply(this,arguments);const b=battle,p=player;try{const e=b&&b.rival;if(e&&!e._v54){e._v54=1;const a=run.act||1;
  if(R('rv_zhuihun')&&run.rvLeft&&run.rvLeft.id===e.rvId){e.hp=e.maxHp*run.rvLeft.pct;note(`追魂令：${(RIVALS[e.rvId]||{}).n||'宿敌'}带着上回的伤来了`,'#ff9a72');}
  run.rvLeft=null;
  if(R('rv_jijiang')){e.hp*=.85;}
  if(R('rv_banma'))e.spd*=.75;
  if(R('rv_huanming')){run.rvHm=run.rvHm||{};const pc=run.hp/S.maxHp;if(!run.rvHm[a]&&pc<.7){run.rvHm[a]=1;const ep=e.hp/e.maxHp;e.hp=e.maxHp*pc;run.hp=Math.round(S.maxHp*ep);msg('换命帖：命，换过来了',2.6,true);v54Ring(p.x,p.y,200,'rgba(255,80,80,',.5);}}
  if(R('rv_jingxiang'))b.rvJxT=(b.time||0)+3;}}catch(err){console.error(err);}return r;
}
// v48_rivals.js
function rvSpawn_v48rivals(){const b=battle,v=run.rv;b._rvSp=1;try{rvSpawn_v42act3.apply(this,arguments);}finally{b._rvSp=0;}const e=b.rival;if(!e||e._v48)return;e._v48=1;
  const id=v.id,c=RIVALS[id],a=run.act||1;v.mc=v.mc||{};const m=v.mc[id]||0;v.mc[id]=m+1;(v.seen=v.seen||{})[gF()]=1;e.rvM=m;e.rvId=id;
  e.adm=(e.adm||18)*(1+.08*m);e.dmg*=1+.06*m;e.spd*=1+.02*m;
  run.rvAb=run.rvAb||{};const ax=run.rvAb[a]&&run.rvAb[a].id===id?run.rvAb[a]:(run.rvAb[a]={id,x:[]});let newMove=null;
  while(ax.x.length<Math.floor((m+1)/2)){const pool=RV_ABX.filter(k=>!c.ab.includes(k)&&!ax.x.includes(k));const k=pool.length?pick(pool):pick(RV_ABX);ax.x.push(k);newMove=k;}
  if(ax.x.length)e.cfg={...e.cfg,ab:[...c.ab,...ax.x]};
  e.title=e.name=`宿敌 · ${c.n} · 第${m+1}回`;b.rvBorn=b.time;
  // 闯场
  shake(12);b.flashes.push({x:e.x,y:e.y,r:520,col:c.col||'#ffd23c',life:.35,max:.35});b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:300,life:.5,max:.5,col:'rgba(255,210,60,'});
  b.hype=Math.min(100,(b.hype==null?12:b.hype)+25);msg(`宿敌闯场：${c.n}踩着弹幕杀进来了！`,3,true);
  dm([`【全场】${c.n}闯进来了！`,'【赌坊】重新开盘！','【看台】踩着弹幕下来的！',`【看台】第 ${m+1} 回合！`,`【${(c.civ||'').slice(5)||'外星'}】这层他要翻盘`],4);
  if(m>0)setTimeout(()=>{if(battle===b)note(`${c.n}第 ${m+1} 回来了：血更厚、出手更重${newMove?`，还新练了一招「${RV_ABN[newMove]}」`:''}`,'#ff9a72');},1500);
  if(R('rv_huizhang')){for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-player.x,o.y-player.y)<520){o.slowT=Math.max(o.slowT||0,2);dmgEnemy(o,tPD()*1.5,0,0,0);}healPct(.05);note('闯场锣：一声锣响，小怪全被震住','#ffd23c');}
  if(R('rv_tieyu'))player.dashCd=0;
  const W=b.wg;if(W&&W.k==='ban'&&W.sk)e.banSk=W.sk;if(W){W.t0=b.time;W.hp0=run.hp;W.lost=0;}
}
// v42_act3.js
function rvSpawn_v42act3(){const r=rvSpawn_v38talents.apply(this,arguments);const e=battle&&battle.rival;if(A3()&&e&&!e._a3){e._a3=1;e.hp*=1.1;e.maxHp*=1.1;e.adm*=1.08;e.rvI=run.rv.cur||0;
  if(e.rvId==='afu')afuDrone(e);}return r;
}
// v38_talents.js
function rvSpawn_v38talents(){const r=rvSpawn_v35foes.apply(this,arguments);try{const e=battle&&battle.rival;if(e)e.rvId=run.rv.id;}catch(_){}return r;
}
// v35_foes.js
function rvSpawn_v35foes(){const v=run.rv;if(v&&v.ids&&v.ids[v.n])v.id=v.ids[v.n];rvSpawnBase.apply(this,arguments);const e=battle&&battle.rival;
  if(e&&!e._v35){e._v35=1;const c=RIVALS[v.id];if(c.act===2){e.hp*=1.15;e.maxHp*=1.15;}e.title=`宿敌 · ${c.n}`;}
}
// ================= rvUpd：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：rvUpd → rvUpdBase（底稿，留在原处）
// v42_act3.js
function rvUpd(dt){if(!A3()||!run.rv3)return rvUpdBase(dt);const keep=run.rv,pend=run.rvPending;run.rv=run.rv3;
  try{rvUpdBase(dt);}finally{run.rv3=run.rv;run.rv=keep;run.rvPending=pend;}if(keep&&keep.ally)try{rvAllyUpd(dt);}catch(_){}
}
// ================= sceneStory：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：sceneStory → sceneStory_v37lines → sceneStoryBase（底稿，留在原处）
// v42_act3.js
function sceneStory(){const b=battle;if(!A3()||!b||b.kind==='boss'||!run)return sceneStory_v37lines.apply(this,arguments);
  const Ln=line3(),st=run.story||(run.story={});const ks=Object.keys(Ln.beats).map(Number).filter(f=>f<=b.floor&&!st['b3_'+f]).sort((x,y)=>x-y);if(!ks.length)return;
  const f=ks[0];st['b3_'+f]=1;const L0=Ln.beats[f];b.paused=true;setTimeout(()=>{if(battle!==b)return;dialog(L0,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});},60);
}
// v37_lines.js
function sceneStory_v37lines(){const b=battle;if(!b||b.kind==='boss'||!run)return sceneStoryBase.apply(this,arguments);const Ln=curLine(),st=run.story||(run.story={});
  if(!Ln.beats){const f0=A2()?16:1;if(b.floor===f0&&!st['L'+f0]){st['L'+f0]=1;}return sceneStoryBase.apply(this,arguments);}
  const L0=Ln.beats[b.floor],key='b'+b.floor;if(!L0||st[key])return;st[key]=1;b.paused=true;
  setTimeout(()=>{if(battle!==b)return;dialog(L0,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});},60);
}
// ================= sceneTile：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：sceneTile → sceneTileBase（底稿，留在原处）
// v26_content.js
function sceneTile(k){if(!TILES2[k]&&T26[k])TILES2[k]=T26[k]();return sceneTileBase(k);
}
// ================= setUI：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：setUI → setUI_v27mobile → setUI_v24ui → setUIBase（底稿，留在原处）
// v35_foes.js
function setUI(html,cls){const el=setUI_v27mobile(html,cls);try{if(el&&run&&typeof html==='string'){
    const D=html.indexOf('第 一 幕 · 启 程 · 完')>=0?BX[bPick(1)]:html.indexOf('第 二 幕 · 海 选 · 完')>=0?BX[bPick(2)]:null;
    if(D){const h=el.querySelector('h2'),p=el.querySelector('h2+p');if(h)h.textContent=D.h2;if(p)p.textContent=D.p;}}}catch(_){}return el;
}
// v27_mobile.js
function setUI_v27mobile(html,cls){const el=setUI_v24ui(html,cls);if(el&&(TOUCH.dev||mobSmall()))requestAnimationFrame(()=>{
    if(el.scrollHeight>el.clientHeight+4)el.classList.add('scrolly');});return el;
}
// v24_ui.js
function setUI_v24ui(html,cls){const el=setUIBase(html,cls);try{polishUI(el);}catch(e){}return el;
}
// ================= settingsHtml：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：settingsHtml → settingsHtml_v50art2 → settingsHtmlBase（底稿，留在原处）
// v53_pace.js
function settingsHtml(){const h=settingsHtml_v50art2.apply(this,arguments);return h.replace('<div class="row" style="margin-top:12px"><button class="btn" id="sback">',`<div class="setrow"><span>招式光效</span><button class="btn" id="sfxk">${({lo:'柔和',mid:'适中',hi:'强烈'})[SET.fxk||'lo']}</button></div><div class="setrow"><span>数值监控</span><button class="btn ${SET.paceMon?'':'ghost'}" id="spmon">${SET.paceMon?'开':'关'}</button></div><div class="row" style="margin-top:12px"><button class="btn" id="sback">`);
}
// v50_art2.js
function settingsHtml_v50art2(){const h=settingsHtmlBase.apply(this,arguments);if(TOUCH.dev)return h;
  const help=`<div class="sub" style="margin-top:14px">操作</div><div class="sethelp"><span class="kbd">WASD</span> 或方向键走位 · <span class="kbd">空格</span> 冲刺闪避 · <span class="kbd">E</span> 偷天换日 · <span class="kbd">Q</span> 夺天<br><span class="kbd">Esc</span>/<span class="kbd">Tab</span> 暂停与行囊 · <span class="kbd">M</span> 静音 · 选项可按数字键 · 武功自动出招</div>`;
  return h.replace('<div class="row" style="margin-top:12px"><button class="btn" id="sback">',help+'<div class="row" style="margin-top:12px"><button class="btn" id="sback">');
}
// ================= sfx：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：sfx → sfx_v32audio → sfxBase（底稿，留在原处）
// v32_audio.js
function sfx(k){if(k==='lv'&&AC&&!muted&&audioBus()){const t=AC.currentTime;[587,698,880,1175].forEach((f,i)=>osc('triangle',f,f,t+i*.07,.3,.035,SFXG));return;}
  if(k==='gem'&&AC&&!muted&&audioBus()){const n=performance.now();if(n-(sfx._g2||0)<45)return;sfx._g2=n;const t=AC.currentTime;osc('sine',1320,1760,t,.06,.018,SFXG);return;}
  return sfx_v32audio(k);
}
// v32_audio.js
function sfx_v32audio(k){if(CUR_SK&&(k==='slash'||k==='palm'))return;return sfxBase(k);
}
// ================= shopExtra：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：shopExtra → shopExtraBase（底稿，留在原处）
// v42_extra.js
function shopExtra(){if(!A3())return shopExtraBase();const out=[],r=run.rank2||0;
  out.push({n:'六阶货 · 维度口袋',ic:'袋',ik:'shop_page',d:'随机一件六阶遗物',p:280,a:()=>{const g=relic3Pick(1)[0];if(g)gainRelic(g);else run.crystals+=120;}});
  if(r>=1){out.push({n:'六阶货 · 维度推进器',ic:'速',ik:'shop_salve',d:'移动速度 +10%，冷却 -4%',p:170,a:()=>{run.stat.speed+=.10;run.stat.cd+=.04;}});
    out.push({n:'六阶货 · 再生凝胶',ic:'胶',ik:'shop_pill',d:'生命上限 +40，并回复 40',p:160,a:()=>{run.maxHpBase+=40;computeStats();run.hp+=40;}});}
  if(r>=2)out.push({n:'天骄货 · 黑洞核心',ic:'核',ik:'shop_page',d:'伤害 +12%，暴击 +5%',p:240,a:()=>{run.stat.dmg+=.12;run.stat.crit+=.05;}});
  return out;
}
// ================= shopRerollCost：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：shopRerollCost → shopRerollCostBase（底稿，留在原处）
// v35_foes.js
function shopRerollCost(){return Math.round(shopRerollCostBase()*(1+.05*Math.max(0,gF()-3)));
}
// ================= sideHtml：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：sideHtml → sideHtml_v29xinmo → sideHtml_v26 → sideHtmlBase（底稿，留在原处）
// v42_act3.js
function sideHtml(){v3Rank();let h=sideHtml_v29xinmo.apply(this,arguments);if(A3())h=h.replace('海选 · ','正赛 · ');return h;
}
// v29_xinmo.js
function sideHtml_v29xinmo(){const h=sideHtml_v26.apply(this,arguments);return xm()?h+`<div class="xmside">心魔 ${xm()} 重</div>`:h;
}
// v26_content.js
function sideHtml_v26(){let h=sideHtmlBase.apply(this,arguments);if(A2()){const s=run.score2||0,r=run.rank2||0,nx=RANK2[r+1];
  h=h.replace('<div class="sec">',`<div class="rank2"><div class="r2h">海选 · ${RANK2[r].n}</div><div class="r2b"><i style="width:${nx&&nx.need<9999?Math.min(100,Math.round(s/nx.need*100)):100}%"></i></div><div class="r2s">积分 <b>${s}</b>${nx&&nx.need<9999?` / ${nx.need} 升入${nx.n}`:''}</div></div><div class="sec">`);}return h;
}
// ================= skillCount：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：skillCount → skillCountBase（底稿，留在原处）
// v30_fuse.js
function skillCount(){return skillCountBase()-Object.keys(run.skills).filter(k=>SK[k]&&SK[k].fuse).length;
}
// ================= skinEnemy：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：skinEnemy → skinEnemy_v37lines → skinEnemyBase（底稿，留在原处）
// v42_act3.js
function skinEnemy(e){if(!A3())return skinEnemy_v37lines.apply(this,arguments);const b=battle;if(!b||e.big||e.champ)return;
  const ks=(line3().skin||{})[e.type]||[];if(!ks.length||Math.random()>.85)return;const m=MONK[pick(ks)];if(!m||!EVIS[m.k])return;
  e.sk=m.k;e.tr=m.tr;e.tT=rand(1,3);e.ph=rand(0,6.28);if(m.tr==='armor')e.armor=3;if(m.base==='shell')e.sc=1.15;
  if(m.tr==='juror'){e.spd*=.25;e.hp*=1.5;e.maxHp*=1.5;}if(m.tr==='egg'){e.spd*=.3;e.eggT=rand(5,7);}if(m.tr==='bhole')e.spd*=1.25;
  const seen=run.seenM||(run.seenM={});if(!seen[m.k]){seen[m.k]=1;monIntro(m);}
}
// v37_lines.js
function skinEnemy_v37lines(e){const r=skinEnemyBase.apply(this,arguments);try{const b=battle;if(!b||e.big||e.champ)return r;const S0=curLine().skin;
  if(S0&&S0[e.type]&&Math.random()<.55){const k=pick(S0[e.type]),m=MONS.find(x=>x.k===k&&x.base===e.type)||MONS.find(x=>x.k===k);if(!m||!EVIS[m.k])return r;
    if(e.sk!==m.k){if(e.tr==='armor')e.armor=null;e.sk=m.k;e.tr=m.tr;e.tT=rand(1,3);e.ph=rand(0,6.28);if(m.tr==='fast'&&e._fast!==1){e._fast=1;e.spd*=1.35;e.hp*=.75;e.maxHp*=.75;}
      if(m.tr==='armor')e.armor=3;if(m.base==='shell')e.sc=1.15;const seen=run.seenM||(run.seenM={});if(!seen[m.k]){seen[m.k]=1;monIntro(m);}}}}catch(_){}return r;
}
// ================= slapWin：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：slapWin → slapWin_v29report → slapWinBase（底稿，留在原处）
// v31_codex.js
function slapWin(){const b=battle;if(b&&b.slap&&b.kind!=='boss')qInc('slap');return slapWin_v29report();
}
// v29_report.js
function slapWin_v29report(){const b=battle;if(b&&b.slap&&b.kind!=='boss'&&run){const x=b.slap;const R0=rep();R0.slap={who:x[1],a:x[2],b:x[3],f:gF()};}return slapWinBase();
}
// ================= spawnElite：底稿 + 5 层（core/chainmerge.py）=================
// 由外到内：spawnElite → spawnElite_v35foes → spawnElite_v26 → spawnElite_v24events → spawnElite_v23 → spawnEliteBase（底稿，留在原处）
// v42_act3.js
function spawnElite(){const r=spawnElite_v35foes.apply(this,arguments);const b=battle,e=b&&b.elite;if(A3()&&e&&!e._a3){e._a3=1;e.adm*=1.08;e.m3=e.cfg&&e.cfg.m3;
  if(e.m3)setTimeout(()=>{if(battle===b&&!e.dead)note(`${e.cfg.n.split(' · ')[1]}：${e.cfg.d}`,e.cfg.col);},2200);
  b.msgs=b.msgs.filter(m=>!/精英擂台/.test(m.t));msg(`正赛精英：${e.cfg.n}`,3);}return r;
}
// v35_foes.js
function spawnElite_v35foes(){const b=battle,c=elPick();
  if(c.id==='mantis'||c.base!=null){ // 原有精英：照旧生成，再加专属增益
    if(c.base!=null){const k0=ELITE2[c.base],save=ELITE2.slice();ELITE2.length=0;ELITE2.push(k0);try{spawnElite_v26();}finally{ELITE2.length=0;ELITE2.push(...save);}}
    else spawnElite_v26();
    const e=b.elite;if(e){e.title=e.name;xGive(e,c.x);}return;}
  const f=DF(b.floor),p=spawnPos(420);
  const hp=A2()?Math.round(2200*(1+.2*(f-10))*(b.mod==='burn'?1.5:1)):Math.round(950*(1+.16*(f-4))*(b.mod==='burn'?1.6:1));
  const e=mkChampLike(c,hp,p.x,p.y,{dmg:(A2()?16+f*1.6:14+f*1.4),adm:(A2()?18+f*2:16+f*1.8),noChest:true,name:`${c.n} · 精英`});
  b.enemies.push(e);b.elite=e;try{giveAfx(e,f>=(A2()?12:8)?2:1);}catch(_){}xGive(e,c.x);
  fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);b.msgs=b.msgs.filter(m=>!/精英擂台/.test(m.t));msg(`精英擂台：${c.n}`,3);
  dm([`【全场】${c.n.split(' · ')[1]}上台了`,'【赌坊】精英场，开盘','【禾星】大哥稳住！'],2);
}
// v26_content.js
function spawnElite_v26(){if(!A2())return spawnElite_v24events();const b=battle,f=DF(b.floor),p=spawnPos(420),c=pick(ELITE2);
  const hp=Math.round(2200*(1+.2*(f-10))*(b.mod==='burn'?1.5:1)*(run.flags.pressHard?1.25:1));if(run.flags.pressHard)run.flags.pressHard=0;
  const e=mkChampLike(c,hp,p.x,p.y,{dmg:16+f*1.6,adm:18+f*2,noChest:true,name:`${c.n} · 精英`});b.enemies.push(e);b.elite=e;
  try{giveAfx(e,f>=12?2:1);}catch(_){}
  fxSpr('ring',e.x,e.y,3,16);puff(e.x,e.y,30,c.col,260,4,.6);msg(`精英擂台：${c.n}`,3);
}
// v24_events.js
function spawnElite_v24events(){spawnElite_v23();const e=battle.elite;if(e&&run.flags.scoutBuff){e.hp*=1.2;e.maxHp*=1.2;}
}
// v23_content.js
function spawnElite_v23(){spawnEliteBase();const e=battle.elite;if(e)giveAfx(e,battle.floor>=8?2:1);
}
// ================= spawnEnemy：底稿 + 4 层（core/chainmerge.py）=================
// 由外到内：spawnEnemy → spawnEnemy_v53pace → spawnEnemy_v29xinmo → spawnEnemy_v26 → spawnEnemyBase（底稿，留在原处）
// v54_relics.js
function spawnEnemy(){const e=spawnEnemy_v53pace.apply(this,arguments);try{const b=battle;if(e&&b&&b.cqTian==='凶'&&!v54Big(e)){e.hp*=1.2;e.maxHp*=1.2;}}catch(_){}return e;
}
// v53_pace.js
function spawnEnemy_v53pace(){const e=spawnEnemy_v29xinmo.apply(this,arguments);try{const b=battle;if(e&&b&&paceNormal(e)){paceInit(b);const k=run.hpK||1;e.hp*=k;e.maxHp*=k;e.dmg*=b.dmgK||1;e._ps=b.time;b._pace.sp.push(b.time);}}catch(_){}return e;
}
// v29_xinmo.js
function spawnEnemy_v29xinmo(type,x,y){const e=spawnEnemy_v26(type,x,y);const v=xm();if(e&&v){if(v>=2){e.hp*=1.15;e.maxHp*=1.15;}if(v>=7)e.spd*=1.1;if(v>=8)e.dmg*=1.15;if(v>=10){e.hp*=1.2;e.maxHp*=1.2;}}return e;
}
// v26_content.js
function spawnEnemy_v26(type,x,y){const b=battle,e=spawnEnemyBase(type,x,y);if(b&&b.weld&&x===undefined&&Math.random()<.25&&b.enemies[b.enemies.length-1]===e){b.enemies.pop();e.dead=true;}return e;
}
// ================= stTxt：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：stTxt → stTxt_v57skills → stTxtBase（底稿，留在原处）
// v59_var.js
function stTxt(k,lv){let s=stTxt_v57skills(k,lv);try{if(lv+1===5&&v59Vars(k))s+='\n【五重变招】练到五重，从 5 种变招里抽 3 种挑一种';}catch(_){}return s;
}
// v57_skills.js
function stTxt_v57skills(k,lv){let s=stTxtBase(k,lv);const d=V57D[k];if(d){const n=lv+1;const t=d[n]||(lv===0?d[1]:null);if(t)s+=`\n【新】${t}`;}return s;
}
// ================= stun：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：stun → stun_v23 → stunBase（底稿，留在原处）
// v31_codex.js
function stun(e,t){qInc('stn');return stun_v23(e,t);
}
// v23_content.js
function stun_v23(e,t){const was=e.stunT>0;stunBase(e,t*(R('tongren')?1.4:1));if(!was&&e.stunT>0)chainShot(e);
}
// ================= tActive：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：tActive → tActiveBase（底稿，留在原处）
// v39_talents.js
function tActive(q){const N=TN[q];if(N&&N.pa)return N.pa();return tActiveBase(q);
}
// ================= tDmgMul：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：tDmgMul → tDmgMulBase（底稿，留在原处）
// v39_talents.js
function tDmgMul(e){let m=tDmgMulBase(e);if(m===0)return 0;m*=v68DmgMul(e);if(m===0)return 0;const b=battle,p=player;
  if(e._n33inv>b.time)return 0;
  if(tHas(e,'n1'))m*=1-.03*Math.min(10,Math.floor((1-e.hp/e.maxHp)*10));
  if(tHas(e,'n5'))m*=1-.03*Math.min(10,tnSmalls(e.x,e.y,260).length);
  if(e.n41)m*=.1;
  if(tHas(e,'n49')){let n=0;for(const o of b.enemies)if(!o.dead&&!o.big)n++;m*=1-Math.min(.4,.01*n);}
  if(e._lockT>b.time)m*=1.4;
  if(tHas(e,'n37')&&e.n37&&!e.n37.dead)m*=.6;
  if(b.tOn&&run.teq==='n36'&&Math.hypot(p.x-e.x,p.y-e.y)<260)m*=1.12;
  return m;
}
// ================= tPick：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：tPick → tPickBase（底稿，留在原处）
// v48_rivals.js
function tPick(e){return v68PickExtra(e,tPick_v48rivals(e));}
function tPick_v48rivals(e){if(!e||!e.rival||e.b7||!run)return tPickBase(e);const a=run.act||1,m=e.rvM||0;run.rvT=run.rvT||{};let st=run.rvT[a];
  if(!st||st.id!==e.rvId){const base=tPickBase(e).sort((p,q)=>TORD.indexOf(TAL[p].t)-TORD.indexOf(TAL[q].t)).slice(0,RV_T0[a]);st=run.rvT[a]={id:e.rvId,ks:base,m:0};}
  const log=[];while(st.m<m){st.m++;const r=rvEvolve(st,a,st.m);if(r)log.push(r);}
  if(log.length)setTimeout(()=>{try{note(`${RIVALS[e.rvId].n}这一层更强了：${log.join('；')}`,'#ff9a72');}catch(_){}},2200);
  return st.ks.slice();
}
// ================= tPlayerUpd：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：tPlayerUpd → tPlayerUpdBase（底稿，留在原处）
// v39_talents.js
function tPlayerUpd(dt){tPlayerUpdBase(dt);const b=battle;if(!b.tOn)return;const N=TN[run.teq];if(!N||!N.pu)return;b.tpT=b.tpT||{};
  const T=(k,cd,first)=>{b.tpT[k]=(b.tpT[k]??(first??0))-dt;if(b.tpT[k]<=0){b.tpT[k]=cd;return true;}return false;};N.pu(dt,T);
}
// ================= tTopId：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：tTopId → tTopId_v42act3 → tTopIdBase（底稿，留在原处）
// v46_boss7.js
function tTopId(e){if(e&&e.b7)return null;return tTopId_v42act3(e);
}
// v42_act3.js
function tTopId_v42act3(e){if(e&&e.rival&&e.rvId)return e.rvId;if(e&&e.b3)return e.b3;return tTopIdBase(e);
}
// ================= txt：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：txt → txtBase（底稿，留在原处）
// v27_mobile.js
function txt(t,...a){return txtBase(TOUCH.dev?touchText(t):t,...a);
}
// ================= upd26Boss：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：upd26Boss → upd26BossBase（底稿，留在原处）
// v35_foes.js
function upd26Boss(dt){const e=battle.boss;if(e&&e.boss2&&!e._v35){e._v35=1;e.title='赤鳞族 · 海选冠军 · 戈萨';e.sub='四阶 · 赤鳞族冠军';xGive(e,'x_champ');e.ultAt=[.3];e.ultT=28;e.xcT=8;
    dm(['【赤鳞】冠军！冠军！','【四阶】三阶的，跪着下台吧','【赌坊】冠军赔率 1 赔 1.03'],3);}return upd26BossBase.apply(this,arguments);
}
// ================= updV14：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：updV14 → updV14Base（底稿，留在原处）
// v19_content.js
function updV14(){const b=battle;if(b&&!b.won&&b.hpMin!=null&&run.hp<b.hpMin)b.hpMin=run.hp;return updV14Base();
}
// ================= updateSkills：底稿 + 5 层（core/chainmerge.py）=================
// 由外到内：updateSkills → updateSkills_v38talents → updateSkills_v28 → updateSkills_v22 → updateSkills_v15 → updateSkillsBase（底稿，留在原处）
// v39_talents.js
function updateSkills(dt){const b=battle,p=player;let k=1;
  if(b&&b.tOn&&run.teq==='n30'&&run.hp<S.maxHp*.5)k*=1.25;
  if(b&&(b.tz||[]).some(z=>z.kind==='time'&&z.land&&tnInZ(z)))k*=.7;
  if(b&&b.pStop>b.time)k=0;
  return updateSkills_v38talents(dt*k);
}
// v38_talents.js
function updateSkills_v38talents(dt){const b=battle;return updateSkills_v28((b&&b.tOn&&run.teq==='c9'?1.15:1)*dt);
}
// v28_content.js
function updateSkills_v28(dt){return updateSkills_v22(battle&&battle.surge?dt*2.5:dt);
}
// v22_content.js
function updateSkills_v22(dt){CUR_SK=null;try{return updateSkills_v15(dt);}finally{CUR_SK=null;}
}
// v15_content.js
function updateSkills_v15(dt){const b=battle;if(b&&b.empT>b.time)return;return updateSkillsBase(dt);
}
// ================= v55Cast：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：v55Cast → v55CastBase（底稿，留在原处）
// v57_skills.js
function v55Cast(e){const b=battle;b.v55=b.v55||[];const n0=b.v55.length;const out=v55CastBase.apply(this,arguments);try{for(let i=n0;i<b.v55.length;i++)b.v55[i].own=e;e.v57CastT=b.time;e.v57Int=0;}catch(err){}return out;
}
// ================= vuln：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：vuln → vulnBase（底稿，留在原处）
// v23_content.js
function vuln(e,s,t,mx){if(R('chuanxin')){s*=1.5;mx*=1.5;}return vulnBase(e,s,t,mx);
}
// ================= xGive：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：xGive → xGiveBase（底稿，留在原处）
// v42_act3.js
function xGive(e,k){if(!k)return;return xGiveBase(e,k);
}
// ================= xmPrice：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：xmPrice → xmPriceBase（底稿，留在原处）
// v35_foes.js
function xmPrice(){const f=gF();return xmPriceBase()*(1+.07*Math.max(0,f-3));
}
// ================= showDream：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：showDream → showDream_v19 → showDreamBase（底稿，留在原处）
// v42_extra.js
function showDream(){if(A3()){const seen=run.dreams||(run.dreams=[]),ln=run.line?run.line[3]:0;const pool=DREAMS3.filter(d=>(d.ln===-1||d.ln===ln)&&!seen.includes(d.id));
    if(pool.length&&Math.random()<.75){const dr=pick(pool);seen.push(dr.id);const opts=dr.o(),fc=faceFor(dr.who);
      const el=setUI(`<div class="panel book">${fc?`<div class="portrait" style="background-image:url(${fc})"></div>`:''}<div class="sub" style="letter-spacing:.3em">江 湖 旧 梦 · ${esc(dr.place)}</div><h2>${esc(dr.who)}</h2>
        <p>${esc(dr.text)}</p><p class="sub">【系统】记忆碎片松动。选一个，偷天换日会替你记住。</p>
        <div class="cards">${opts.map((o,i)=>cardHtml({i,rar:2,seal:null,name:o.t,desc:o.d})).join('')}</div></div>`,'dim');
      bindCards(el,i=>{const m=opts[i].r();resultPanel(dr.who,m);});return;}}return showDream_v19.apply(this,arguments);
}
// v19_content.js
function showDream_v19(){const args=arguments,self=this;const have=memGet();
  const r=showDreamBase.apply(self,args);try{const who=(document.querySelector('#ui .panel h2')||{}).textContent||'';
    const hit=DREAM_MEM.filter(([k])=>who.includes(k)).map(([,id])=>id).filter(id=>!have.includes(id));
    const id=hit.length?hit[0]:(!have.includes('cqc')&&Math.random()<.4?'cqc':null);
    if(id){const M=MEMS.find(x=>x.id===id);memAdd(id);dialog(memDialog(M),()=>{});}}catch(e){}
  return r;
}
// ================= slapStart：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：slapStart → slapStart_v26 → slapStart_v19 → slapStartBase（底稿，留在原处）
// v42_extra.js
function slapStart(){if(!A3())return slapStart_v26();const b=battle;if(!b||b.kind==='boss')return;const used=run.slap3||(run.slap3=[]);
  const pool=SLAPS3.map((x,i)=>[x,i]).filter(([,i])=>!used.includes(i));if(!pool.length||Math.random()>(b.kind==='elite'?1:.6))return;
  const [x,i]=pick(pool);used.push(i);b.slap=[2,...x];const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[0],x[1]);};setTimeout(go,2600);
}
// v26_content.js
function slapStart_v26(){if(!A2())return slapStart_v19();const b=battle;if(!b||b.kind==='boss')return;const used=run.slap2||(run.slap2=[]);
  const pool=SLAPS2.map((x,i)=>[x,i]).filter(([,i])=>!used.includes(i));if(!pool.length||Math.random()>(b.kind==='elite'?1:.6))return;
  const [x,i]=pick(pool);used.push(i);b.slap=[2,...x];const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[0],x[1]);};setTimeout(go,2600);
}
// v19_content.js
function slapStart_v19(){const b=battle;if(!b)return;b.hp0=run.hp;b.hpMin=run.hp;
  const f=b.floor;
  if(f===5&&!run.lc5){run.lc5=1;setTimeout(()=>{if(battle===b)note('会场最高处的光幕，亮了一下。','#f0e6ff');},1500);}
  if(f===10&&!run.lc10){run.lc10=1;setTimeout(()=>{if(battle===b)note('光幕后面，有人换了个坐姿。','#f0e6ff');},1500);}
  const sf=run.slapF||(run.slapF={}),ec=run.slapEcho||(run.slapEcho={});
  const due=Object.keys(sf).filter(i=>!ec[i]&&f-sf[i]>=2&&!(+i===4&&f>=12));
  if(b.kind!=='boss'&&due.length&&Math.random()<.5){const i=pick(due);ec[i]=1;const x=SLAPS[i];
    const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[1],SLAP_ECHO[i]);};setTimeout(go,2600);return;}
  slapStartBase();if(b.slap){const i=SLAPS.indexOf(b.slap);if(i>=0)sf[i]=f;}
}
// ================= updateEnemies：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：updateEnemies → updateEnemies_v22 → updateEnemiesBase（底稿，留在原处）
// v23_content.js
function updateEnemies(dt){const b=battle,p=player;
  const was=[];for(const e of b.enemies)if(!e.dead&&e.charmT>0&&e.shBoom)was.push(e);
  updateEnemies_v22(dt);if(b.won)return;
  let bn=0;
  for(const e of b.enemies){if(e.dead)continue;
    if(e.blT>0&&Math.abs(e.x-p.x)<420&&Math.abs(e.y-p.y)<320)bn++;
    if(e.poT>0&&e.buT>0&&R('yinyang')){e.yyA=(e.yyA||0)+dt;if(e.yyA>=.5){e.yyA-=.5;puff(e.x,e.y-8,3,'#ff60d0',90,2,.3);rawDmg(e,(4+DF(b.floor)*1.2)*S.dmg,'#ff60d0');if(e.dead)continue;}}
    if(e.afx)updAfx(e,dt);}
  b.bleedN=bn;
  for(const e of was)if(!e.dead&&!(e.charmT>0)){e.shBoom=0;b.parts.push({ring:true,x:e.x,y:e.y,r:8,R:90,life:.3,max:.3,col:'rgba(127,232,196,'});puff(e.x,e.y,14,'#7fe8c4',220,3,.4);
    for(const o of b.enemies)if(o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<90)rawDmg(o,(14+DF(b.floor)*2)*S.dmg,'#7fe8c4');killEnemy(e,false);}
  updTide(dt);updBossX(dt);
}
// v22_content.js
function updateEnemies_v22(dt){const b=battle,p=player;
  if(!b.won)for(const e of b.enemies){if(e.dead)continue;
    for(const k of ['stunT','vulnT','blT','poT','buT','chT','frozenT','confT','fearT'])if(e[k]>0)e[k]-=dt;
    if(e.charmT>0){e.charmT-=dt;if(e.charmT<=0){e.charmT=0;if(e.puppet){killEnemy(e,true);continue;}}}
    if(!(e.stunT>0))e.pxV=0;
    if(e.blT>0||e.poT>0||e.buT>0){e.dotA=(e.dotA||0)+dt;if(e.dotA>=.5){e.dotA-=.5;let d=0,col='#ff6a5a';
      if(e.blT>0)d+=e.bl*e.blP*.5;if(e.poT>0){d+=e.po*.5;col='#9aff5a';}if(e.buT>0){d+=e.bu*e.buP*.5;col='#ffa040';}
      if(d>0){puff(e.x,e.y-8,2,col,70,2,.3);rawDmg(e,d*S.dmg,col);}if(e.dead)continue;
      if(e.ssf&&e.poT>0&&Math.random()<.15)confuse(e,.8);}}}
  const held=[];
  for(const e of b.enemies){if(e.dead)continue;const big=isBig(e);
    if(big?e.stunT>0&&e.type!=='boss':(e.stunT>0||e.charmT>0||e.confT>0||e.fearT>0)){held.push([e,e.x,e.y]);if(!big){e.x+=1e5;e.y+=1e5;}if(e.shootT!=null)e.shootT=Math.max(e.shootT,.4);}}
  updateEnemiesBase(dt);
  for(const [e,x,y] of held){if(e.dead)continue;e.x=x;e.y=y;e.vx=0;e.vy=0;if(isBig(e))continue;
    const sp=e.spd*(e.slowT>0?.7:1);
    if(e.stunT>0){}
    else if(e.charmT>0){let t=null,bd=420*420;for(const o of b.enemies){if(o===e||o.dead||o.charmT>0)continue;const d=(o.x-e.x)**2+(o.y-e.y)**2;if(d<bd){bd=d;t=o;}}
      if(t){const dx=t.x-e.x,dy=t.y-e.y,d=Math.hypot(dx,dy)||1;if(d>e.r+t.r+2){const _k=e.ssFast?1.9:1.2;e.vx=dx/d*sp*_k;e.vy=dy/d*sp*_k;e.x+=e.vx*dt;e.y+=e.vy*dt;}
        e.atkA=(e.atkA||0)-dt;if(d<e.r+t.r+10&&e.atkA<=0){e.atkA=.6;rawDmg(t,Math.max(6,e.dmg*1.6)*e.charmP*(1+DF(b.floor)*.15),'#7fe8c4');ssRaise(e,t);puff(t.x,t.y-6,4,'#7fe8c4',120,2,.25);}}
      else{const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;if(d>70){e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;}}}
    else if(e.fearT>0){const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;e.vx=dx/d*sp;e.vy=dy/d*sp;e.x+=e.vx*dt;e.y+=e.vy*dt;}
    else if(e.confT>0){if(Math.random()<dt*2)e.cdir=rand(0,6.28);e.vx=Math.cos(e.cdir)*sp*.6;e.vy=Math.sin(e.cdir)*sp*.6;e.x+=e.vx*dt;e.y+=e.vy*dt;}}
}
// ================= fireSkill：底稿 + 7 层（core/chainmerge.py）=================
// 由外到内：fireSkill → fireSkill_v59wugong → fireSkill_v57skillsb → fireSkill_v57skills → fireSkill_v32audio → fireSkill_v22 → fireSkill_v14 → fireSkillBase（底稿，留在原处）
// v59_var.js
function fireSkill(id,lv,noRe){let cd=fireSkill_v59wugong.apply(this,arguments);try{const b=battle;
  if(b&&cd>.3&&V5H(id,'haste'))cd*=.7;
  if(b&&!noRe&&!b._v59ec)cd=v64Cast(id,cd,b);                                                  // 独有变招（v64）                                                          // 疾风（v62）
  if(b&&!noRe&&cd>.3&&V5H(id,'nova')){const st=V59S();st['nv_'+id]=(st['nv_'+id]||0)+1;if(st['nv_'+id]>=6){st['nv_'+id]=0;const p=player;       // 蓄势（v62）
    withSk(id,5,()=>withLvm(lvMul(5),()=>b.atks.push(A_ring({x:p.x,y:p.y,R:170*S.area,dmg:52,knock:260,delay:0}))));puff(p.x,p.y,14,V59COL[id]||'#ffe890',260,3,.45);shake(3);}}
  }catch(err){wlErr(err,'fire.v62');}try{const b=battle;if(b&&!noRe&&cd>.3&&V5H(id,'echo'))setTimeout(()=>{if(battle===b&&!b.won){b._v59ec=1;try{v59Fire(id,.6);}finally{b._v59ec=0;}}},450);}catch(err){console.error(err);}return cd;
}
// v59_wugong.js
function fireSkill_v59wugong(id,lv,noRe){const cd=fireSkill_v57skillsb.apply(this,arguments);const b=battle,p=player;if(!b||!p||lv<5||!L5(id))return cd;try{const st=V59S();
  if(id==='xianglong'&&cd>.4){st.n.xl=(st.n.xl||0)+1;if(st.n.xl%3===0){const R0=150*S.area;for(let i=0;i<14;i++)setTimeout(()=>{if(battle!==b||b.won)return;const a=i/14*6.28+b.time*.3;
      v57Do('xianglong',5,()=>b.atks.push(A_palm({x:player.x+Math.cos(a)*R0,y:player.y-8+Math.sin(a)*R0,vx:Math.cos(a+1.57)*120,vy:Math.sin(a+1.57)*120,r:44*S.area,dmg:40,knock:380,life:.28})));},i*60);
    addNum(p.x,p.y-60,'飞龙在天',true);shake(3);}}
  if(id==='tanzhi'&&cd>.2){const a0=rand(0,6.28),R0=240;for(let i=0;i<8;i++){const a=a0+i/8*6.28;v57Do('tanzhi',5,()=>b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*R0/.45,vy:Math.sin(a)*R0/.45,r:6,dmg:22,life:.45,pierce:3,col:'#80e0ff'})));
      const ex=p.x+Math.cos(a)*R0,ey=p.y-12+Math.sin(a)*R0;setTimeout(()=>{if(battle!==b||b.won)return;const q=player,ang=Math.atan2(q.y-12-ey,q.x-ex),d=Math.hypot(q.x-ex,q.y-12-ey);
        v57Do('tanzhi',5,()=>b.atks.push(A_bolt({x:ex,y:ey,vx:Math.cos(ang)*d/.45,vy:Math.sin(ang)*d/.45,r:6,dmg:22,life:.45,pierce:3,col:'#c0f4ff'})));},460);}}
  if(id==='liumai'&&!noRe&&cd>.2){st.n.lm=(st.n.lm||0)+1;if(st.n.lm%6===0){addNum(p.x,p.y-60,'六剑齐出',true);for(let i=1;i<6;i++)setTimeout(()=>{if(battle===b&&!b.won)fireSkill('liumai',5,true);},i*60);}}
  if(id==='anran'&&b.time<(st.anT||-1))return cd*.5;
 }catch(err){console.error(err);}return cd;
}
// v57_skills.js
function fireSkill_v57skillsb(id,lv,noRe){const cd=fireSkill_v57skills.apply(this,arguments);try{if(id==='bangfa'&&lv>=5&&cd>.4&&battle)V57S().bfSpin=battle.time+2.5;}catch(err){}return cd;
}
// v57_skills.js
function fireSkill_v57skills(id,lv,noRe){const b=battle,p=player;if(!b||!p)return fireSkill_v32audio(id,lv);const st=V57S();let cd;
  try{
  if(id==='xianglong'&&st.still>=1){st.still=0;const a=aimDir(500),c={x:p.x+Math.cos(a)*280,y:p.y+Math.sin(a)*280};
    v57Do(id,lv,()=>{setPose('palm',a,.35);const sz=(26+lv*3)*S.area*1.9,dmg=(24+lv*11+(lv>=5?25:0))*1.8;
      const shoot=dl=>setTimeout(()=>{if(battle!==b||b.won)return;b.atks.push(A_palm({x:p.x+Math.cos(a)*16,y:p.y-8+Math.sin(a)*16,vx:Math.cos(a)*520,vy:Math.sin(a)*520,r:sz,dmg,knock:420,life:1.1}));sfx('palm');shake(5);},dl);
      shoot(0);if(lv>=5){shoot(170);shoot(340);setTimeout(()=>{if(battle!==b||b.won)return;for(const e of V57FOES())if(!isBig(e)&&Math.hypot(e.x-c.x,e.y-c.y)<260){e.x+=(c.x-e.x)*.75;e.y+=(c.y-e.y)*.75;}
        b.atks.push(A_ring({x:c.x,y:c.y,R:150*S.area,dmg:(30+lv*10)*1.6,knock:380,delay:0}));st.fx.push({k:'ring',x:c.x,y:c.y,t:0,life:.5,R:170*S.area,c:'255,200,70'});},800);}});
    addNum(p.x,p.y-64,lv>=5?'亢龙有悔':'化龙',true);cd=2.5-lv*.2;}
  else if(id==='hama'){const g=Math.min(st.gas,8),K=1+g/10,full=g>=8,R0=(105+lv*18)*S.area*(lv>=5?1.2:1)*(full?1.6:1);
    if(!nearest(p.x,p.y,(120+lv*20)*S.area*1.2*(full?1.5:1)))cd=.3;
    else{v57Do(id,lv,()=>{setPose('toad',p.fxT<0?Math.PI:0,lv>=3?.25:.38);b.atks.push(A_ring({x:p.x,y:p.y,R:R0,dmg:(20+lv*9+(lv>=4?15:0))*K*(full?1.3:1),knock:lv>=5?520:330,delay:lv>=3?.2:.32}));});
      if(full){st.gas=0;addNum(p.x,p.y-64,'蛤蟆吞天',true);shake(7);st.fx.push({k:'ring',x:p.x,y:p.y,t:0,life:.6,R:R0,c:'120,230,90'});}cd=3.7-lv*.25;}}
  else if(id==='tanzhi'){const n=(lv>=5?3:lv>=3?2:1)+S.proj,cand=V57FOES().filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<420).sort((x,y)=>x.hp-y.hp).slice(0,n);
    if(!cand.length)cd=.15;else{v57Do(id,lv,()=>{for(const e of cand){const a=Math.atan2(e.y-(p.y-12),e.x-p.x)+rand(-.03,.03);b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*680,vy:Math.sin(a)*680,r:5+(lv>=4?1.5:0),dmg:9+lv*4,life:.8,pierce:lv>=5?1:0,col:'#7fffd0'}));}setPose('flick',Math.atan2(cand[0].y-p.y,cand[0].x-p.x),.14);});cd=.72-lv*.07;}}
  else if(id==='liumai'){const e0=nearest(p.x,p.y,480);if(!e0)cd=.3;else{const i=st.lm%6;st.lm=(i+1)%6;const n=[0,3,4,4,5,6][lv],a0=Math.atan2(e0.y-p.y,e0.x-p.x),dm=10+lv*4+(lv>=3?5:0);
    v57Do(id,lv,()=>{const Q=(a,o)=>{const q=A_qi(Object.assign({x:p.x+Math.cos(a)*14,y:p.y-12+Math.sin(a)*14,vx:Math.cos(a)*720,vy:Math.sin(a)*720,dmg:dm,pierce:1,life:.75},o||{}));b.atks.push(q);return q;};
      const fan=(m,sp,o)=>{for(let j=0;j<m;j++)Q(a0+(j-(m-1)/2)*sp,o);};
      if(i===0){const q=Q(a0,{dmg:dm*n*.85,pierce:99,life:1.1});q.lr=26;}
      else if(i===1){fan(n,.2,{dmg:dm*.62});setTimeout(()=>{if(battle===b&&!b.won)fan(n,.2,{dmg:dm*.62});},130);}
      else if(i===2){const ts=V57FOES().sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y)).slice(0,n);for(const t of ts)Q(Math.atan2(t.y-(p.y-12),t.x-p.x),{life:.9});}
      else if(i===3)fan(n*2,.3,{dmg:dm*.62});
      else if(i===4)fan(n,.2,{v57brk:1,dmg:dm*1.1});
      else{fan(n,.2);run.hp=Math.min(S.maxHp,run.hp+2+lv);for(const k in b.skillT)if(k!=='liumai')b.skillT[k]-=.6;}
      setPose('flick',a0,.16);sfx('slash');});
    addNum(p.x,p.y-64,LMN[i],false);cd=lv>=5?1.0:1.55-lv*.08;}}
  else{
    if(id==='dugu'&&lv>=3){let c=0;const R0=125*S.area;for(const bl of b.ebul)if(!bl.own&&bl.life>0&&Math.hypot(bl.x-p.x,bl.y-p.y)<R0){bl.life=0;c++;puff(bl.x,bl.y,4,'#cfe8ff',90,2,.25);}if(c)addNum(p.x,p.y-60,'破箭',false);}
    cd=fireSkill_v32audio(id,lv);
    if(id==='jiuyin'&&lv>=3&&cd>.4){const t=V57FOES().filter(e=>!isBig(e)&&Math.hypot(e.x-p.x,e.y-p.y)<320).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y))[0];
      if(t)v57Do('jiuyin',lv,()=>{dmgEnemy(t,(30+lv*12)*.8*lvMul(lv),t.x-p.x,t.y-p.y,60);fxSpr('claw',t.x,t.y-10,1.4,22,t.x<p.x);b.atks.push(A_line({e:t,col:'#c080ff',w:3,life:.25}));});}
    if(id==='anran'){const low=1-run.hp/S.maxHp;if(lv>=3&&cd>.4)cd*=1-low*.4;
      if(run.hp<S.maxHp*.4&&cd>.4){for(const e of V57FOES())if(!isBig(e)&&Math.hypot(e.x-p.x,e.y-p.y)<260)fear(e,2);st.fx.push({k:'ring',x:p.x,y:p.y,t:0,life:.6,R:260,c:'60,20,80'});}}}
  }catch(err){console.error(err);if(cd==null)cd=fireSkill_v32audio(id,lv);}
  // 五重绝式
  const u=run.v57u&&run.v57u[id];
  if(u&&cd>.4){if(u==='ji')cd*=.72;else if(u==='zhong')cd*=1.3;else if(u==='lian'&&!noRe&&Math.random()<.35)setTimeout(()=>{if(battle===b&&!b.won)fireSkill(id,lv,true);},250);}
  return cd;
}
// v32_audio.js
function fireSkill_v32audio(id,lv){const cd=fireSkill_v22(id,lv);try{if(AC&&!muted&&audioBus()&&cd!=null&&cd>.55){const n=performance.now();if(n-(_skT[id]||0)>110){_skT[id]=n;(SKS[id]||(FUSE[id]?SKS.fuse:SKS.wrench))(AC.currentTime+.005);}}}catch(_){}return cd;
}
// v22_content.js
function fireSkill_v22(id,lv){return withSk(id,lv,()=>fireSkill_v14(id,lv));
}
// v14_content.js
function fireSkill_v14(id,lv){return withLvm(lvMul(lv),()=>fireSkillBase(id,lv));
}
// ================= taijiPulse：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：taijiPulse → taijiPulse_v22 → taijiPulse_v14 → taijiPulseBase（底稿，留在原处）
// v59_wugong.js
function taijiPulse(lv){const b=battle,p=player;if(lv>=5&&L5('taiji')&&b&&p){const st=V59S();st.tj=!st.tj;
    if(st.tj){const R0=300*S.area;for(const e of b.enemies)if(!e.dead&&!isBig(e)&&!(e.charmT>0)){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<R0&&d>30){e.kbx=(e.kbx||0)-(e.x-p.x)/d*420;e.kby=(e.kby||0)-(e.y-p.y)/d*420;}}
      st.fx=(st.fx||[]);b.v59fx=(b.v59fx||[]);b.v59fx.push({k:'yin',x:p.x,y:p.y,t:0,life:.5,R:R0});return taijiPulse_v22.apply(this,arguments);}
    V59TJ2=1;try{return taijiPulse_v22.apply(this,arguments);}finally{V59TJ2=0;}}
  return taijiPulse_v22.apply(this,arguments);
}
// v22_content.js
function taijiPulse_v22(lv){return withSk('taiji',lv,()=>taijiPulse_v14(lv));
}
// v14_content.js
function taijiPulse_v14(lv){return withLvm(lvMul(lv),()=>taijiPulseBase(lv));
}
// ================= dialog：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：dialog → dialog_v35foes → dialogBase（底稿，留在原处）
// v58_story.js
function dialog(lines,done){try{if(Array.isArray(lines)&&run){
    const fx=lines.filter(l=>l&&l.fx);if(fx.length){lines=lines.filter(l=>!(l&&l.fx));for(const f of fx)v58Fx(f.fx);}
    lines=v58Post(lines);lines=v67Post(lines);}}catch(err){console.error(err);}return dialog_v35foes.call(this,lines,done);
}
// v35_foes.js
function dialog_v35foes(lines,done){const D=run&&run._b2alt;if(D&&Array.isArray(lines)&&lines.some(l=>l&&/戈萨/.test((l.who||'')+(l.t||'')))){
    const keep=lines.filter(l=>!/戈萨|降龙十八掌。回去/.test((l.who||'')+(l.t||'')));lines=[...D.win,...keep];}return dialogBase.call(this,lines,done);
}
// ================= levelChoices：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：levelChoices → levelChoices_v30fuse → levelChoicesBase（底稿，留在原处）
// v59_wugong.js
function levelChoices(){try{v59Fix();}catch(_){}const out=levelChoices_v30fuse.apply(this,arguments).filter(o=>o.t!=='dual'&&o.t!=='evo');try{if(!out.some(o=>o.t==='fuse')){const fo=fuseOptions();
  if(fo.length){const o=pick(fo);out[Math.min(out.length,2)]=o;}}}catch(err){console.error(err);}return out;
}
// v30_fuse.js
function levelChoices_v30fuse(){const out=levelChoicesBase.apply(this,arguments);const fo=fuseOptions();
  if(fo.length){out[out.length-1]=pick(fo);}return out;
}
// ================= nearest：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：nearest → nearestBase（底稿，留在原处）
// v38_talents.js
function nearest(x,y,maxd,skip){const b=battle,e=b&&b.tauntE;if(e&&!e.dead&&b.tauntT>b.time&&Math.hypot(e.x-x,e.y-y)<maxd*1.4)return e;return nearestBase.apply(this,arguments);
}
// ================= openLevelUp：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：openLevelUp → openLevelUp_v47immerse → openLevelUpBase（底稿，留在原处）
// v58_story.js
function openLevelUp(){if(run&&run._v58keep)run.skills=run._v58keep;return openLevelUp_v47immerse.apply(this,arguments);
}
// v47_immerse.js
function openLevelUp_v47immerse(){const r=openLevelUpBase.apply(this,arguments);try{UI.querySelectorAll('.card').forEach(c=>{if(/合璧 ·|化境|大成|伤害 \+12%/.test(c.innerText))c.classList.add('near7');});}catch(_){}return r;
}
// ================= showEvent：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：showEvent → showEvent_v26 → showEvent_v24events → showEventBase（底稿，留在原处）
// v42_extra.js
function showEvent(){if(A3()){const seen=run.evs||(run.evs=[]);if(EV3.some(e=>!seen.includes(e.id))&&Math.random()<.8)return showEvent3();}return showEvent_v26.apply(this,arguments);
}
// v26_content.js
function showEvent_v26(){if(A2()){const seen=run.evs||(run.evs=[]);if(EV2.some(e=>!seen.includes(e.id))&&Math.random()<.8)return showEvent2();}return showEvent_v24events.apply(this,arguments);
}
// v24_events.js
function showEvent_v24events(){for(const ev of EVENTS)if(ev.pool){const ok=ev.pool.filter(o=>!o.need||o.need());ev.o=shuffle(ok.slice()).slice(0,3);}return showEventBase.apply(this,arguments);
}
// ================= startRun：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：startRun → startRunBase（底稿，留在原处）
// v29_xinmo.js
function startRun(...a){if(xmMax()>0&&!XM_GO){showXmPick();return;}XM_GO=false;const r=startRunBase.apply(this,a);
  if(xm())setTimeout(()=>{if(run&&state!=='title'){note(`心魔 ${xm()} 重：${XM.slice(1,xm()+1).map(x=>x[0]).join('；')}`,'#ff6a8a');}},1200);return r;
}
// ================= applySt：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：applySt → applySt_v30fuse → applySt_v28 → applyStBase（底稿，留在原处）
// v59_wugong.js
function applySt(e,sk,lv){if(FUSE[sk]&&FUSE[sk].gen){if(!e.dead)FUSE[sk].st(e);return;}return applySt_v30fuse(e,sk,lv);
}
// v30_fuse.js
function applySt_v30fuse(e,sk,lv){if(FUSE[sk]){if(!e.dead&&FUSE[sk].st)FUSE[sk].st(e);return;}return applySt_v28(e,sk,lv);
}
// v28_content.js
function applySt_v28(e,sk,lv){if(sk!=='zhemei')return applyStBase(e,sk,lv);const P=lvMul(lv);
  chill(e,0);
  if(isBig(e)){rawDmg(e,(6+lv*4)*P*S.dmg,"#bfefff");if(lv>=5){poison(e,6*P,3,false);vuln(e,.15,3,.15);}return;}
  if(e.dead||e.charmT>0)return;
  if(ssCount()>=SS_CAP[lv]){poison(e,3*P,3,false);return;}
  if(charm(e,SS_T[lv],SS_P[lv])){e.ssC=1;if(lv>=3)e.shBoom=1;if(lv>=4)e.ssFast=1;if(lv>=5)e.ssRaise=1;
    addNum(e.x,e.y-30,'生死符',true);puff(e.x,e.y-8,10,'#bfefff',160,3,.4);
    if(!run.ssSeen){run.ssSeen=1;setTimeout(()=>{if(battle)dm(['【赤鳞】那只虫子怎么倒戈了？','【五阶】他在指挥我们的兵？','【禾星】大哥连怪都能收编！'],3);},300);}}
}
// ================= gainXp：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：gainXp → gainXpBase（底稿，留在原处）
// v54_relics.js
function gainXp(v){if(run&&R('cq_huang'))v*=.75;return gainXpBase.call(this,v);
}
// ================= ultFire：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：ultFire → ultFire_v31codex → ultFireBase（底稿，留在原处）
// v32_audio.js
function ultFire(){const b=battle,was=b&&b.surge;const r=ultFire_v31codex.apply(this,arguments);if(b&&!was&&b.surge&&AC&&!muted&&audioBus()){const t=AC.currentTime;sGong(t);for(let i=0;i<6;i++)osc('triangle',294*Math.pow(1.122,i*2),294*Math.pow(1.122,i*2),t+.08*i,.25,.03,SFXG);}return r;
}
// v31_codex.js
function ultFire_v31codex(){const b=battle;const was=b&&b.surge;const r=ultFireBase.apply(this,arguments);if(b&&!was&&b.surge)qInc('ult');return r;
}
// ================= tSpec：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：tSpec → tSpec_v42extra → tSpecBase（底稿，留在原处）
// v46_boss7.js
function tSpec(e){if(e&&e.b7)return ['S','S','S','S','S','S','S','S','A','A'];return tSpec_v42extra(e);
}
// v42_extra.js
function tSpec_v42extra(e){if(!A3())return tSpecBase(e);const b=battle,role=tRole(e),x=typeof xm==='function'?xm():0;
  if(role==='boss')return ['SS','S','S','S','S','S','A','A','A','B'];
  const ch=role==='elite'&&e!==b.elite;let n=ch?6:role==='rival'?ri(7,9):ri(6,8);if(role!=='rival'&&x===0&&!ch)n=Math.max(6,n-1);n=Math.min(10,n+Math.floor(x/3));
  const roll=w=>{let r=Math.random();for(const [t,p] of w){if((r-=p)<0)return t;}return w[w.length-1][0];};
  const s=['S'];while(s.length<n)s.push(roll(b.floor>=31?[['A',.45],['B',.35],['S',.20]]:[['A',.45],['B',.43],['S',.12]]));
  return s.sort((p,q)=>'SABC'.indexOf(p)-'SABC'.indexOf(q));
}
// ================= showShop：底稿 + 4 层（core/chainmerge.py）=================
// 由外到内：showShop → showShop_v50art2 → showShop_v31codex → showShop_v19 → showShopBase（底稿，留在原处）
// v60_music.js
function showShop(){MUZ.scr='shop';return showShop_v50art2.apply(this,arguments);
}
// v50_art2.js
function showShop_v50art2(){const r=showShop_v31codex.apply(this,arguments);try{shopDeco();}catch(e){}return r;
}
// v31_codex.js
function showShop_v31codex(){run._shopC=run.crystals;return showShop_v19.apply(this,arguments);
}
// v19_content.js
function showShop_v19(){const r=showShopBase.apply(this,arguments);try{
  const ks=run.relics.filter(k=>HE_RELIC[k]);const t=ks.length&&Math.random()<.7?HE_RELIC[pick(ks)]:pick(HE_HI);
  const p=document.querySelector('#ui .panel');if(p&&!p.querySelector('.hesay')){const d=document.createElement('p');d.className='hesay';d.style.cssText='font-size:24px;color:#ffe08a;margin:0 0 10px';d.textContent='禾二丫：'+t;const h=p.querySelector('h2');h?h.after(d):p.prepend(d);}
}catch(e){}return r;
}
// ================= showRest：底稿 + 1 层（core/chainmerge.py）=================
// 由外到内：showRest → showRestBase（底稿，留在原处）
// v60_music.js
function showRest(){MUZ.scr='rest';return showRestBase.apply(this,arguments);
}
// ================= showCodex：底稿 + 5 层（core/chainmerge.py）=================
// 由外到内：showCodex → showCodex_v60music → showCodex_v58story → showCodex_v50art2 → showCodex_v47immerse → showCodexBase（底稿，留在原处）
// v61_stats.js
function showCodex(){const st=CDX_TAB==='st';if(st)CDX_TAB='ev';const r=showCodex_v60music.apply(this,arguments);if(st)CDX_TAB='st';
  try{const bar=UI.querySelector('.cdxt');if(!bar)return r;
    const bt=document.createElement('button');bt.className='btn ct'+(st?'':' ghost');bt.textContent='统计';bar.appendChild(bt);bt.addEventListener('click',()=>{CDX_TAB='st';showCodex();});
    if(st){bar.querySelectorAll('.ct').forEach(x=>{if(x!==bt)x.classList.add('ghost');});
      const h=UI.querySelector('.cdxp h2');if(h)h.textContent='江湖名册 · 统计';
      const S0=st61Load(),avg=S0.runs?(S0.fsum/S0.runs).toFixed(1):'-';
      const tbl=(tab,title)=>{const rows=Object.entries(tab).sort((a,b)=>b[1].n-a[1].n);if(!rows.length)return `<p class="sub">${title}：还没有记录。</p>`;
        return `<div class="st61h">${title}（${rows.length} 种）</div><table class="st61"><tr><th>名字</th><th>拿过</th><th>平均层</th><th>最远</th><th>阵亡</th><th>通关</th></tr>`+
          rows.map(([id,x])=>`<tr><td>${esc(x.nm||id)}</td><td>${x.n}</td><td>${(x.f/x.n).toFixed(1)}</td><td>${x.best}</td><td>${x.die}</td><td>${x.clr}</td></tr>`).join('')+`</table>`;};
      const RES={die:'阵亡',clear:'通关',quit:'中途结束'};
      const div=document.createElement('div');div.className='st61w';
      div.innerHTML=`<p class="sub" style="font-size:24px">一共 ${S0.runs} 局，平均打到第 ${avg} 层，最远第 ${S0.best} 层，通关 ${S0.clr} 次。“拿过”是带着它的局数，“平均层”是那些局平均打到第几层。</p>`+
        tbl(S0.sk,'武功')+tbl(S0.rl,'遗物')+
        (S0.recent.length?`<div class="st61h">最近 ${Math.min(10,S0.recent.length)} 局</div><table class="st61"><tr><th>日期</th><th>层数</th><th>结果</th><th>武功</th></tr>`+
          S0.recent.slice(0,10).map(x=>{const d=new Date(x.d);return `<tr><td>${d.getMonth()+1}/${d.getDate()}</td><td>${x.f}</td><td>${RES[x.res]||x.res}</td><td class="l">${esc(x.sk.join('、'))}</td></tr>`;}).join('')+`</table>`:'');
      const body=bar.nextElementSibling;if(body)body.replaceWith(div);else bar.after(div);}
  }catch(err){wlErr(err,'st61');}return r;
}
// v60_music.js
function showCodex_v60music(){MUZ.scr='codex';return showCodex_v58story.apply(this,arguments);
}
// v58_story.js
function showCodex_v58story(){const r=showCodex_v50art2.apply(this,arguments);try{if(CDX_TAB!=='tm')return r;const g=UI.querySelector('.pg7');if(!g)return r;const kids=[...g.children];
  const hd=(t,s)=>{const d=document.createElement('div');d.style.cssText='grid-column:1/-1;border:none;background:none;color:#ffd23c;font-size:24px;padding:10px 0 2px';d.textContent=t+(s?'　'+s:'');return d;};
  if(kids[0])g.insertBefore(hd('卷一 · 母星','第一幕里找'),kids[0]);if(kids[13])g.insertBefore(hd('卷二 · 海选','第二幕里找'),kids[13]);if(kids[27])g.insertBefore(hd('卷三 · 天穹','第三幕里找'),kids[27]);
  if(kids[37])g.insertBefore(hd('卷末 · 无名','三段经历都走完，第三幕里才会出现'),kids[37]);}catch(err){console.error(err);}return r;
}
// v50_art2.js
function showCodex_v50art2(){const r=showCodex_v47immerse.apply(this,arguments);try{deepLayer();const h=UI.querySelector('.cdxp h2'),on=UI.querySelector('.cdxt .ct:not(.ghost)');
  if(h&&on&&CDX_TAB!=='q'){const all=UI.querySelectorAll('.cdxp .cg').length,lk=UI.querySelectorAll('.cdxp .cg.lock').length;h.textContent=`${on.textContent.trim()} ${all-lk} / ${all}`;}}catch(e){}return r;
}
// v47_immerse.js
function showCodex_v47immerse(){const tm=CDX_TAB==='tm';if(tm)CDX_TAB='ev';showCodexBase.apply(this,arguments);if(tm)CDX_TAB='tm';try{const bar=UI.querySelector('.cdxt');if(!bar)return;
  const bt=document.createElement('button');bt.className='btn ct'+(tm?'':' ghost');bt.textContent='天魔录';bar.appendChild(bt);bt.addEventListener('click',()=>{CDX_TAB='tm';showCodex();});
  if(tm){bar.querySelectorAll('.ct').forEach(x=>{if(x!==bt)x.classList.add('ghost');});const H=pgHave(),n=Object.keys(H).length,names=CDX.names||{};
    const body=bar.nextElementSibling,div=document.createElement('div');
    div.innerHTML=`<p class="sub">前世残页 ${n} / ${PAGES.length}。精英、宿敌、宝箱、奇遇里都可能找到，首领身上一定有。</p><div class="pg7">${PAGES.map((p,i)=>H[i]?`<div><b>${i+1}</b>${esc(p[0])}</div>`:`<div class="lock"><b>${i+1}</b>？ ${esc(p[1])}</div>`).join('')}</div>
      <div class="nm7">江湖名号（${Object.keys(names).length}）：${Object.keys(names).map(esc).join('、')||'还没有。打完一局就会有。'}</div>`;
    if(body)body.replaceWith(div);else bar.after(div);}}catch(err){console.error(err);}
}
// ================= startAct2：底稿 + 2 层（core/chainmerge.py）=================
// 由外到内：startAct2 → startAct2_v44relics → startAct2Base（底稿，留在原处）
// v48_rivals.js
function startAct2(){try{if(run){const a=1,v=a===2&&run.rv?run.rv:run.rv;run.rvHist=run.rvHist||{};
  if(!run.rvHist[a]&&v&&v.who&&v.who[a])run.rvHist[a]={id:v.who[a],fate:'none'};}}catch(_){}return startAct2_v44relics.apply(this,arguments);
}
// v44_relics.js
function startAct2_v44relics(){if(run){run.cqLun=0;if(R('cq_ji'))cqJi();}return startAct2Base.apply(this,arguments);
}
// ================= startAct3：底稿 + 3 层（core/chainmerge.py）=================
// 由外到内：startAct3 → startAct3_v44relics → startAct3_v43routes → startAct3Base（底稿，留在原处）
// v48_rivals.js
function startAct3(){try{if(run){const a=2,v=a===2&&run.rv?run.rv:run.rv;run.rvHist=run.rvHist||{};
  if(!run.rvHist[a]&&v&&v.who&&v.who[a])run.rvHist[a]={id:v.who[a],fate:'none'};}}catch(_){}return startAct3_v44relics.apply(this,arguments);
}
// v44_relics.js
function startAct3_v44relics(){if(run){run.cqLun=0;if(R('cq_ji'))cqJi();}return startAct3_v43routes.apply(this,arguments);
}
// v43_routes.js
function startAct3_v43routes(){if(run){if(!run.line)run.line={};run.line[3]=routeK();}return startAct3Base.apply(this,arguments);
}
// ================= rawDmg：底稿 + 4 层（core/chainmerge.py）=================
// 由外到内：rawDmg → rawDmg_v35foes → rawDmg_v34power → rawDmg_v29report → rawDmgBase（底稿，留在原处）
// v38_talents.js
function rawDmg(e,d,...r){if(!e||e.dead)return rawDmg_v35foes.call(this,e,d,...r);const m=tDmgMul(e);if(m===0)return;const h0=e.hp;const out=rawDmg_v35foes.call(this,e,d*m,...r);tAfterHit(e,h0-e.hp);return out;
}
// v35_foes.js
function rawDmg_v35foes(e,d,...r){const m=v35Mul(e);if(m===0)return;return rawDmg_v34power.call(this,e,d*m,...r);
}
// v34_power.js
function rawDmg_v34power(e,...r){if(!e||e.dead||!e.afx||!(e.jinS>0||e.afx.includes('ren')))return rawDmg_v29report.call(this,e,...r);
  const h0=e.hp,BIG=1e9;e.hp+=BIG;const out=rawDmg_v29report.call(this,e,...r);if(e.dead)return out;
  let loss=h0+BIG-e.hp;if(e.jinS>0){const s=Math.min(e.jinS,loss);e.jinS-=s;loss-=s;if(e.jinS<=0)puff(e.x,e.y,10,'#ffd860',180,2,.3);}
  if(e.afx.includes('ren'))loss=Math.min(loss,e.maxHp*.025);
  e.hp=h0-loss;if(e.hp<=0)killEnemy(e);return out;
}
// v29_report.js
function rawDmg_v29report(e,d,col){if(!e||e.dead||e.charmT>0)return rawDmgBase(e,d,col);const h0=e.hp;const r=rawDmgBase(e,d,col);const v=Math.max(0,h0-Math.max(0,e.hp));
  if(v>0&&run){const R0=rep(),k=col==='#7fe8c4'?'puppet':(CUR_SK||'status');R0.dmg[k]=(R0.dmg[k]||0)+v;}return r;
}
