# v42：第三幕 · 天穹正赛（第 26–35 层）
r6("if(kind==='boss'&&run.act===2){boss2Start();}","if(kind==='boss'&&run.act===3){boss3Start();}else if(kind==='boss'&&run.act===2){boss2Start();}",1)
r6("if(b.kind==='boss'&&run.act===2){drawArena26(b);}","if(b.kind==='boss'&&run.act>=2){drawArena26(b);}",1)
r6("NT.boss.n=A2()?'海选决赛':'虫巢母舰';","NT.boss.n=run&&run.act===3?'正赛主擂台':A2()?'海选决赛':'虫巢母舰';",1)
r6("TAL[k].t!=='X');","TAL[k].t!=='X'&&!TAL[k].ns);",1)
r6("const a2=A2();const r=_go.apply","const a2=A2()&&run.act===2;const r=_go.apply",1)
r6("""<p class="sub">下一幕：正赛。五阶机械族的天才蓝金，已经在擂台对面等着了。（第三幕还没做，这一版到此为止）</p>
      ${runStats()}<div class="row" style="margin-top:18px"><button class="btn" id="again">再来一局</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
    el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);});}""",
"""<p class="sub">下一幕：天穹正赛。六阶文明的天骄已经在天穹环上等着了。武功、遗物、天赋囊全部带进第三幕，生命回满。</p>
      ${runStats0()}<div class="row" style="margin-top:18px"><button class="btn" id="go3">进入第三幕 · 天穹正赛</button><button class="btn ghost" id="home">先回标题（本局结束）</button></div></div>`,'dim');
    el.querySelector('#go3').addEventListener('click',startAct3);el.querySelector('#home').addEventListener('click',()=>{metaAward();showTitle();});uiKey=e=>{if(e.code==='Enter'||e.code==='Space')startAct3();};setTimeout(()=>el.querySelector('#go3').focus(),30);});}""",1)
for f in ['v42_act3.js','v42_boss3.js','v42_extra.js']:
    render=render+'\n'+open(W+'build/'+f).read()
