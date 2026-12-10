# v26：第二幕 · 海选（第 16–25 层）
def r6(a,b,n=None):
    global L,render
    c=L.count(a)+render.count(a);assert c>=1 and (n is None or c==n),(a[:60],c);L=L.replace(a,b);render=render.replace(a,b)
r6("const NF=15,DF=f=>1+(f-1)*9/(NF-1);","let NF=15;const DF=f=>f<=15?1+(f-1)*9/14:10+(f-15)*.9;",1)
r6("function startBattle(kind){\n  const f=run.pos.f+1;","function startBattle(kind){\n  const f=gF();",1)
r6("<b>${f+1}</b>${sceneOf(f+1).n}</div>","<b>${f+1+(run.base||0)}</b>${sceneOf(f+1+(run.base||0)).n}</div>",1)
r6("<div class=\"maptitle\">第一幕 · 启程<span>${run.pos?`第 ${run.pos.f+1} 层`:'迫降点'} → 选一条路</span></div>","<div class=\"maptitle\">${actName()}<span>${run.pos?`第 ${gF()} 层`:actStart()} → 选一条路</span></div>",1)
r6("function nodeDone(){run.floorsDone=run.pos.f+1;","function nodeDone(){run.floorsDone=gF();",1)
r6("<div>走到<b>第 ${run.pos?run.pos.f+1:run.floorsDone} 层</b></div>","<div>走到<b>第 ${run.pos?gF():run.floorsDone} 层</b></div>",1)
r6("<h2>你倒在了第 ${run.pos.f+1} 层</h2>","<h2>你倒在了第 ${gF()} 层</h2>",2)
r6("c.last={f:run.pos.f+1,kind:b.kind};","c.last={f:gF(),kind:b.kind};",1)
r6("  if(kind==='boss'){\n    battle.paused=true;\n    dialog(BOSS_PRE,","  if(kind==='boss'&&run.act===2){boss2Start();}\n  else if(kind==='boss'){\n    battle.paused=true;\n    dialog(BOSS_PRE,",1)
r6("  rp.forEach(r=>items.push({n:RELICS[r].n,ic:RELICS[r].ic,ik:r,d:RELICS[r].d,p:ri(115,150),a:()=>gainRelic(r),relic:true}));\n  items.forEach(it=>it.p=Math.round(it.p*disc));","  rp.forEach(r=>items.push({n:RELICS[r].n,ic:RELICS[r].ic,ik:r,d:RELICS[r].d,p:ri(115,150),a:()=>gainRelic(r),relic:true}));\n  items.push(...shopExtra());items.forEach(it=>it.p=Math.round(it.p*disc));",1)
r6("<p>迫降的飞船残骸旁，篝火噼啪作响。禾二丫在远处数晶石。</p>","<p>${run.act===2?'垫底组的休息区，通风口的热风吹个不停。禾二丫在隔壁摊位上数晶石，远处传来下一场的报幕声。':'迫降的飞船残骸旁，篝火噼啪作响。禾二丫在远处数晶石。'}</p>",1)
r6("<h2>骨刃统领倒下了</h2>","<h2>${b.elite&&b.elite.cfg?esc(b.elite.cfg.n):'骨刃统领'}倒下了</h2>",1)
r6("统领的尸体还在抽搐。","${run.act===2?'对手倒在擂台上，还在喘气。':'统领的尸体还在抽搐。'}",1)
r6("""<p class="sub">下一幕：万星大会海选。地球被分进“垫底组”，大会主持曜衡当众说三阶参赛是浪费场地。（还没做，第一版到此为止）</p>
      ${runStats()}<div class="row" style="margin-top:18px"><button class="btn" id="again">再来一局</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
    el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);""",
"""<p class="sub">下一幕：万星大会海选。地球被分进“垫底组”，大会主持曜衡当众说三阶参赛是浪费场地。武功、遗物、境界全部带进第二幕，生命回满。</p>
      ${runStats0()}<div class="row" style="margin-top:18px"><button class="btn" id="go2">进入第二幕 · 海选</button><button class="btn ghost" id="home">先回标题（本局结束）</button></div></div>`,'dim');
    el.querySelector('#go2').addEventListener('click',startAct2);el.querySelector('#home').addEventListener('click',()=>{metaAward();showTitle();});uiKey=e=>{if(e.code==='Enter'||e.code==='Space')startAct2();};setTimeout(()=>el.querySelector('#go2').focus(),30);""",1)
r6("function drawFloorTheme(){const b=battle,th=floorTheme(b);AMBIENT=th.amb;LC.fillStyle=th.tint;LC.fillRect(0,0,LW,LH);\n  if(b.kind==='boss'){",
   "function drawFloorTheme(){const b=battle,th=floorTheme(b);AMBIENT=th.amb;LC.fillStyle=th.tint;LC.fillRect(0,0,LW,LH);\n  if(b.kind==='boss'&&run.act===2){drawArena26(b);}\n  else if(b.kind==='boss'){",1)
r6("function floorTheme(b){if(b.kind==='boss')return","function floorTheme(b){if(b.kind==='boss'&&run.act===2)return {amb:'#b09090',tint:'rgba(120,30,10,.14)',fog:'#ff8a60',ember:'#ffb070'};if(b.kind==='boss')return",1)
head=head.replace('</style>','''.rank2{margin:12px 0 4px;padding:10px 12px;border:1px solid #5a3a20;background:linear-gradient(90deg,rgba(90,40,10,.35),rgba(20,10,30,.2))}
.rank2 .r2h{font-size:24px;color:#ffd070;letter-spacing:.12em}
.rank2 .r2b{height:8px;background:#1a1220;margin:8px 0;border:1px solid #3a2a40}.rank2 .r2b i{display:block;height:100%;background:linear-gradient(90deg,#ff7a3a,#ffd070)}
.rank2 .r2s{font-size:24px;color:#cfc6e4}.rank2 .r2s b{color:#ffd070;font-weight:400}
</style>''',1)
render=render+'\n'+open(W+'build/v26_content.js').read()
