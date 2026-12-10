# v6：修 bug
# 2 爆虫自爆后又在死亡时再炸一次
L=rep(L,"const b=battle,R0=72*1;","const b=battle,R0=72*1;e.exploded=true;")
L=rep(L,"if(e.type==='burster')explodeBurster(e,true);","if(e.type==='burster'&&!e.exploded)explodeBurster(e,true);")
# 3 独孤九剑附近没敌人时对着空气挥剑
L=rep(L,"const e=nearest(p.x,p.y,190*area,used);if(!e&&i>0)break;","const e=nearest(p.x,p.y,190*area,used);if(!e)break;")
# 4 暂停期间攒下的升级没弹出，战斗结束不了
L=rep(L,"function updateBattle(dt){\n  const b=battle,p=player;b.time+=dt;","function updateBattle(dt){\n  const b=battle,p=player;if(b.pendingLv>0&&!b.dead&&!b.paused){openLevelUp();return;}b.time+=dt;")
# 5 星海奇遇会重复出现，万相改造能叠加
L=rep(L,"function showEvent(){\n  const ev=pick(EVENTS);","function showEvent(){\n  const seen=run.evs||(run.evs=[]);let pool=EVENTS.filter(e=>!seen.includes(e.id));if(!pool.length)pool=EVENTS.filter(e=>e.id!=='wanxiang'&&e.id!=='yanjia');\n  const ev=pick(pool);seen.push(ev.id);")
# 6 7 旧梦给武功：已满六门 / 已大成
L=rep(L,"const skillReward=id=>({d:","const skillReward=id=>{const has=run&&run.skills[id],maxed=has&&run.skills[id]>=SK[id].max,full=run&&!has&&skillCount()>=6;\n  if(maxed||full)return {d:`${maxed?SK[id].n+' 已经大成':'武功栏已满六门'}，换成 60 晶石`,r:()=>{run.crystals+=60;return `${SK[id].n}的路数你早已烂熟于心。换成了 60 晶石。`;}};\n  return {d:")
L=rep(L,"return `想起来了：${SK[id].n} · 第 ${lv} 重`;}});","return `想起来了：${SK[id].n} · 第 ${lv} 重`;}};};")
# 21 思过崖：葫芦已有时说明写错
L=rep(L,"{t:'把葫芦收好，留着路上喝',d:'回满生命，获得遗物 空酒葫芦',","{t:'把葫芦收好，留着路上喝',d:R('hulu')?'回满生命（葫芦已有，另得 50 晶石）':'回满生命，获得遗物 空酒葫芦',")
# 8 所有武功都大成了，商队还卖推演残页
L=rep(L,"  if(unlearned.length&&skillCount()<6)","  if(!Object.keys(run.skills).some(k=>run.skills[k]<SK[k].max))items.splice(2,1);\n  if(unlearned.length&&skillCount()<6)")
# 9 重开一局时，开场剧情背后还是上一局的战场
L=rep(L,"function startRun(){\n  newRun();clearUI();state='story';","function startRun(){\n  newRun();battle=null;clearUI();state='story';")
L=rep(L,"  setTimeout(()=>{\n    const el=setUI(`<div class=\"panel\" style=\"max-width:680px\"><div class=\"sub\" style=\"letter-spacing:.3em\">推 演 中 断","  setTimeout(()=>{if(battle!==b)return;\n    const el=setUI(`<div class=\"panel\" style=\"max-width:680px\"><div class=\"sub\" style=\"letter-spacing:.3em\">推 演 中 断")
# 11 胜利后自动清场也算进连斩
L=rep(L,"const b=battle;onKill(e);","const b=battle;onKill(e,noDrop);")
# 12 蛤蟆功每次都把主角转向右边
L=rep(L,"setPose('toad',0,","setPose('toad',player.fxT<0?Math.PI:0,")
# 14 精英换成骷髅后，偷来的本事名字还是螳螂的
L=rep(L,"{n:'螳刃 · 伤害 +8%'","{n:'骨刃 · 伤害 +8%'");L=rep(L,"{n:'复眼 · 暴击 +5%'","{n:'魂火 · 暴击 +5%'");L=rep(L,"{n:'甲壳 · 护甲 +1'","{n:'骨盾 · 护甲 +1'");L=rep(L,"{n:'刃足 · 移速","{n:'疾步 · 移速")
# 15 胜利后晶石还在飞，战斗就结束了，没捡到的丢了
L=rep(L,"if(b.wonT>2.2&&!b.ended&&b.pendingLv===0&&!b.paused)","if(b.wonT>2.2&&(b.gems.length===0||b.wonT>6)&&!b.ended&&b.pendingLv===0&&!b.paused)")
# 16 放弃本局一点就没，没有确认
L=rep(L,"el.querySelector('#quit').addEventListener('click',()=>{clearUI();showTitle();});","{const q=el.querySelector('#quit');q.addEventListener('click',()=>{if(!q.dataset.sure){q.dataset.sure=1;q.textContent='再点一次确认放弃';return;}clearUI();showTitle();});}")
# 17 标题说明没写 Tab 行囊
L=rep(L,"""<span class="kbd">Esc</span> 暂停 · ""","""<span class="kbd">Esc</span> / <span class="kbd">Tab</span> 暂停与行囊 · """)
# 20 打坐选了推演后没法返回
L=rep(L,"""</div></div>`,'dim');
    bindCards(el2,j=>{""","""</div><div class="row" style="margin-top:16px"><button class="btn ghost" id="back">返回</button></div></div>`,'dim');
    bindCards(el2,j=>{""")
L=rep(L,"""resultPanel('推演',`${SK[ups[j]].n} 通到了第 ${lv} 重。`);});""","""resultPanel('推演',`${SK[ups[j]].n} 通到了第 ${lv} 重。`);});el2.querySelector('#back').addEventListener('click',showRest);const k0=uiKey;uiKey=e=>{if(e.code==='Escape')showRest();else k0(e);};""")
# 23 首领开护盾时会把血量拉回 50%（等于回血）
L=rep(L,"e.shield=true;e.hp=e.maxHp*.5;b.paused=true;","e.shield=true;b.paused=true;")
