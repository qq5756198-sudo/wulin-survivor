# v12：20 个趣味设计
L=rep(L,"run.scenes=sceneOrder();","run.scenes=sceneOrder();applyMetaStart();")
L=rep(L,"  applyV11();applyCombos();","  applyV11();applyV12();applyCombos();")
L=rep(L,"onKill(e,noDrop);relicOnKill(e,noDrop);","onKill(e,noDrop);relicOnKill(e,noDrop);v12Kill(e,noDrop);")
L=rep(L,"const p=player;if(p.inv>0||battle.won)return;","const p=player;if(p.inv>0||battle.won){if(p.dashT>0&&!battle.won)perfectDodge();return;}")
L=rep(L,"run.hp-=d;p.inv=.7;","run.hp-=d;p.inv=.7;battle.lastHurtT=battle.time;")
L=rep(L,"if(R('hulu'))healPct(.2);","startV12();if(R('hulu'))healPct(.2);")
L=rep(L,"if(!b.won){updateSkills(dt);updV11(dt);}","if(!b.won){updateSkills(dt);updV11(dt);updV12(dt);}")
L=rep(L,"b.skillT[id]=(cd==null?1:cd)*(cd>.4?S.cd:1);","b.skillT[id]=(cd==null?1:cd)*(cd>.4?S.cd*evoCd(id):1);")
L=rep(L,"const yl=L('yunv');if(yl){const n=[0,2,3,3,4,5][yl]+S.proj","const yl=L('yunv');if(yl){const n=[0,2,3,3,4,5][yl]+S.proj+(run.evo&&run.evo.yunv?2:0)")
L=rep(L,"let d=base*S.dmg;const crit=Math.random()<S.crit;","let d=base*S.dmg*dmgMulV12();const crit=critV12()||Math.random()<S.crit;")
L=rep(L,"if(d<16){if(g.k==='cry')","if(d<16){if(pickV12(g)){sfx('gem');return false;}if(g.k==='cry')")
L=rep(L,"else gainXp(g.v);sfx('gem');","else gainXp(g.v*(b.mod==='chao'?1.5:1));sfx('gem');")
# 词缀
L=rep(L,"if(b.ambush)rate*=1.8;","if(b.ambush)rate*=1.8;if(b.mod==='chao')rate*=1.5;")
L=rep(L,"const hpm=(1+.24*(f-1))*(1+b.time/110);","const hpm=(1+.24*(f-1))*(1+b.time/110)*(b.mod==='xue'?1.4:1);")
L=rep(L,"spd:t.spd*rand(.9,1.1),","spd:t.spd*rand(.9,1.1)*(b.mod==='su'?1.2:1),")
L=rep(L,"if(Math.random()<(e.big?1:.07))","if(Math.random()<(e.big?1:(b.mod==='kuang'?.21:.07)))")
L=rep(L,"const got=Math.round((base+b.crystals)*S.crystalMul);","const got=Math.round((base+b.crystals)*S.crystalMul*(b.mod==='xue'?2:b.mod==='su'?1.5:1));")
L=rep(L,"const hp=720*(1+.14*(f-4));","const hp=720*(1+.14*(f-4))*(b.mod==='burn'?1.6:1);")
L=rep(L,"r:30,hp,maxHp:hp,spd:88,dmg:16,","r:30,hp,maxHp:hp,spd:88,dmg:16*(b.mod==='burn'?1.3:1),")
# 精英：偷学三选一，燃烧精英额外遗物
L=rep(L,"function endBattle(){\n  const b=battle;state='reward';","function endBattle(){\n  const b=battle;state='reward';if(b.kind==='elite'&&!b.stealPick)return chooseSteal(b);")
n=L.count("const steal=pick([");assert n==1,n
L=L.replace("const steal=pick([","const steal=b.stealPick||pick([")
L=rep(L,"bindCards(el,i=>{if(pool[i])gainRelic(pool[i]);nodeDone();});","bindCards(el,i=>{if(pool[i])gainRelic(pool[i]);if(b.mod==='burn'){const g=gainAlien();return resultPanel('燃烧精英的额外战利品',g?`统领烧剩的残骸里还有一件：${RELICS[g].n}。${RELICS[g].lore}`:'残骸里只剩 60 晶石。');}nodeDone();});")
# 地图：词缀、迷雾、开局传承
L=rep(L,"function showMap(){\n  state='map';battle=null;clearUI();\n  const av=reachable();","function showMap(){if(run&&!run.boonDone){run.boonDone=true;return showBoon();}\n  state='map';battle=null;clearUI();assignV12();\n  const av=reachable();")
L=rep(L,"""nodes+=`<div class="node ${nd.type} ""","""nodes+=`<div class="node ${nodeT(nd)} """)
L=rep(L,""">${NT[nd.type].c}<span class="lbl">${NT[nd.type].n}</span></div>`;""",""">${nodeLbl(nd)}</div>${modBadge(nd)}`;""")
# 商队刷新
L=rep(L,"""<div class="row" style="margin-top:18px"><button class="btn" id="leave">离开商队</button></div></div>""","""<div class="row" style="margin-top:18px"><button class="btn ghost" id="reroll" ${run.crystals<shopRerollCost()?'disabled style="opacity:.35"':''}>让禾二丫再翻翻货（${shopRerollCost()} 晶）</button><button class="btn" id="leave">离开商队</button></div></div>""")
L=rep(L,"const lv=el.querySelector('#leave');lv.addEventListener('click',nodeDone);","const lv=el.querySelector('#leave');lv.addEventListener('click',nodeDone);{const rr=el.querySelector('#reroll');rr.addEventListener('click',()=>{const c=shopRerollCost();if(run.crystals<c)return;run.crystals-=c;run.shopRr++;sfx('gem');showShop();});}")
# 打坐：演武
L=rep(L,"  if(ups.length)opts.push({ic:'演',n:'推演',","  opts.push({ic:'武',n:'演武',d:'对着星空练一夜拳：下一场战斗伤害 +25%，另得 20 晶石',a:()=>{run.drill=true;run.crystals+=20;return '你练到天亮，拳风把篝火都压低了。下一场，手会更重。';}});\n  if(ups.length)opts.push({ic:'演',n:'推演',")
# 局外成长：结算给声望，标题加入口
L=rep(L,"function runStats(){const m=","function runStats(){return metaAward()+runStats0();}\nfunction runStats0(){const m=")
L=rep(L,"""<button class="btn" id="go">开始推演</button></div>""","""<button class="btn" id="go">开始推演</button><button class="btn ghost" id="meta">武林传承${metaGet().rep?' · 声望 '+metaGet().rep:''}</button></div>""")
L=rep(L,"const go=el.querySelector('#go');go.addEventListener('click',startRun);","const go=el.querySelector('#go');go.addEventListener('click',startRun);el.querySelector('#meta').addEventListener('click',showMeta);")
L=rep(L,"""<span class="kbd">空格</span> 冲刺闪避 · 武功自动出招""","""<span class="kbd">空格</span> 冲刺闪避 · <span class="kbd">E</span> 偷天换日 · 武功自动出招""")
# 画面层
render=render+'\n'+open(W+'build/v12_content.js').read()
render=rep(render,"b.tjT=3.4-(tl>=3?.8:0);","b.tjT=(3.4-(tl>=3?.8:0))*evoCd('taiji');")
render=rep(render,"  drawHUD();","  drawHUD();drawHUD12();")
render=rep(render,"function drawChest(){","function drawChest(){drawV12Lo();")
render=rep(render,"function drawChestGlow(){","function drawChestGlow(){drawV12Glow();")
render=rep(render,"for(let n=0;n<(boss?3:2);n++){const left=pool.filter(([k])=>!got.has(k));","const NR=chestRolls(boss);for(let n=0;n<NR;n++){let left=pool.filter(([k])=>!got.has(k));if(!left.length){got.clear();left=pool;}")
render=rep(render,"""<h2>${esc(c.from)}留下的宝箱</h2>""","""<h2>${esc(c.from)}留下的宝箱</h2>${items.length>=6?'<div class="jackpot">大 奖 ！五 连 开</div>':''}""")
render=rep(render,"function chestRewards(boss){","function chestRewards(boss){if(battle&&battle.mod==='bao')boss=true;")
css="""
.node.fogq{--c:#8a85a6;background-image:var(--ic-fogq);}
.mapinner .modb{position:absolute;z-index:3;transform:translate(-50%,-50%);width:32px;height:32px;font-size:24px!important;line-height:32px;text-align:center;font-style:normal;color:#fff;background:#b02040;box-shadow:inset 0 0 0 2px #ff8a9a,0 0 0 2px #000;font-family:var(--font-brush);pointer-events:none;}
#dm{position:fixed;left:0;right:0;top:150px;height:200px;pointer-events:none;overflow:hidden;}
#dm span{position:absolute;left:100%;white-space:nowrap;font-family:WLPix,monospace;font-size:24px;text-shadow:2px 2px 0 #000,-1px -1px 0 #000;animation:dmfly 7.5s linear forwards;}
@keyframes dmfly{from{transform:translateX(0)}to{transform:translateX(calc(-100vw - 100%))}}
#cn{position:fixed;right:24px;bottom:120px;max-width:460px;padding:14px 18px;background:rgba(10,8,20,.94);box-shadow:inset 0 0 0 2px #ffd23c,0 0 0 2px #000;z-index:7;font-family:WLPix,monospace;animation:cnin .35s ease-out;transition:opacity .5s;}
#cn.out{opacity:0}#cn .cn-h{color:#ffd23c;font-size:24px;letter-spacing:.2em}#cn .cn-t{color:#fff;font-size:24px;margin-top:6px;line-height:1.4}
@keyframes cnin{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}
.jackpot{font-family:var(--font-brush);font-size:40px;color:#ffd23c;text-align:center;letter-spacing:.2em;text-shadow:0 0 18px #ff9a3c;animation:pulse .5s steps(2) infinite;}
.chestp .card{animation-delay:calc(var(--d,0s) * 6)!important;}
.lvbtns{justify-content:center;gap:16px}
"""
head=rep(head,"</style>",css+"\n</style>")
# 修：第 10 版起难度按小数摊平后，宝箱晶石出现小数
render=rep(render,"const cr=ri(30,50)+f*8+(boss?60:0);","const cr=Math.round(ri(30,50)+f*8+(boss?60:0));")
