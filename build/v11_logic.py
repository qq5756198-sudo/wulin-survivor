# v11：随机场景顺序、5 种地图事件、20 个奇遇、15 件外星遗物、8 门新武功
L=rep(L,"kills:0,stolen:[],floorsDone:0,start:Date.now()};","kills:0,stolen:[],floorsDone:0,start:Date.now()};run.scenes=sceneOrder();")
L=rep(L,"  applyCombos();\n  if(run.hp>S.maxHp)","  applyV11();applyCombos();\n  if(run.hp>S.maxHp)")
L=rep(L,"if(e.dead)return;e.dead=true;const b=battle;onKill(e,noDrop);","if(e.dead)return;e.dead=true;const b=battle;onKill(e,noDrop);relicOnKill(e,noDrop);")
L=rep(L,"  if(run.hp<=0){run.hp=0;gameOver();}\n}\nfunction setPose","  if(run.hp<=0&&nitaiSave())return;\n  if(run.hp<=0){run.hp=0;gameOver();}\n}\nfunction setPose")
L=rep(L,"if(R('hulu'))healPct(.2);","if(R('hulu'))healPct(.2);if(R('tongxing'))player.inv=3;")
L=rep(L,"if(!b.won)updateSkills(dt);","if(!b.won){updateSkills(dt);updV11(dt);}")
L=rep(L,"if(id==='yunv'||id==='jiuyang'||id==='lingbo')continue;","if(id==='yunv'||id==='jiuyang'||id==='lingbo'||id==='taiji')continue;")
L=rep(L,"  return null;\n}\nfunction updateSkills","  return fireSkill2(id,lv);\n}\nfunction updateSkills")
L=rep(L,"const disc=run.flags.fan?.8:1;","const disc=(run.flags.fan?.8:1)*(R('suanpan')?.9:1);")
L=rep(L,"let rate=(1.0+f*.24)*(1+t/20);","let rate=(1.0+f*.24)*(1+t/20);if(b.ambush)rate*=1.8;")
L=rep(L,"""  const el=setUI(`<div class="panel" style="max-width:640px"><div class="sub" style="letter-spacing:.3em">擂 台 战 · 胜</div>""","""  if(b.ambush){ambushReward(b,got);return;}
  const el=setUI(`<div class="panel" style="max-width:640px"><div class="sub" style="letter-spacing:.3em">擂 台 战 · 胜</div>""")
# 画面层
render=render+'\n'+open(W+'build/v11_content.js').read()
render=rep(render,"c=CHAMPS[b.floor];","c=CHAMPS[sceneIdx(b.floor)+1];")
render=rep(render,"else if(a.kind==='slash'){light(pq.x,pq.y,40,a.wr?'#ffb070':'#bfe0ff',.6*(1-a.t/a.life));}}","else if(a.kind==='slash'){light(pq.x,pq.y,40,a.wr?'#ffb070':'#bfe0ff',.6*(1-a.t/a.life));}else lightV11(a);}")
render=rep(render,"  else hero(W0/2);\n}","  else if(!illusX(id,g,W0,H0,put,hero))hero(W0/2);\n}")
n=render.count("['battle','elite','dream','event','shop','rest','boss']");assert n>=1,n
render=render.replace("['battle','elite','dream','event','shop','rest','boss']","LEGEND_T")
css=''.join(f".node.{k}{{--c:{c};background-image:var(--ic-{k});}}" for k,c in [('treasure','#ffb040'),('altar','#ff70c0'),('gamble','#40e0c0'),('black','#9a8aff'),('ambush','#ff6a3a')])
head=rep(head,"</style>",css+"\n</style>")
