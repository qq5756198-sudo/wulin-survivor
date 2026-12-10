# v39：天赋第二版（数量随机、更难破、更狠、新增 50 个）；去掉精英战后的旧「偷本事」
r6("if(b.kind==='elite'&&!b.stealPick)return chooseSteal(b);","if(b.kind==='elite'&&!b.stealPick)b.stealPick={n:'',a:()=>{}};",1)
r6("steal.a();run.stolen.push(steal.n);computeStats();","steal.a();computeStats();",1)
r6("晶石。【偷天换日】顺手偷走了它的外星本事：<b>${esc(steal.n)}</b>。</p>","晶石。</p>",1)
head=head.replace('</style>','''.tbrow{display:flex;gap:8px;align-items:stretch;}.tbrow .tbi{flex:1;}
.tdrop{font-family:inherit;font-size:20px;padding:0 14px;background:rgba(60,20,20,.6);border:2px solid #7a3a3a;color:#ffb0a0;cursor:pointer;}
.tdrop:hover{background:rgba(110,30,30,.8);}
</style>''',1)
render=render+'\n'+open(W+'build/v39_talents.js').read()
