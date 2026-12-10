# v9 场景异种与宝箱：逻辑挂钩
L=rep(L,"    else if(e.type==='boss')bossAI(e,dt,d,ux,uy);","    else if(e.type==='boss')bossAI(e,dt,d,ux,uy);\n    else if(e.champ)champAI(e,dt,d,ux,uy);")
L=rep(L,"if(e.big)d*=S.bossMul;","if(e.big)d*=S.bossMul;if(e.armor)d*=e.armor;")
L=rep(L,"  if(noDrop)return;\n","  if(noDrop)return;\n  if(e.champ){dropChest(e,false);msg(`击败${e.cfg.n}！`,2.2,true);shake(16);b.hitstop=.14;sfx('boom');}\n  if(e===b.boss)dropChest(e,true);\n")
L=rep(L,"  if(b.kind==='battle'&&!b.won&&b.time>=b.dur)winBattle();","  updChampFx(dt);\n  if(b.kind==='battle'&&!b.won&&b.time>=b.dur)winBattle();")
L=rep(L,"  const b=battle;if(b.won)return;b.won=true;b.wonT=0;stampFx('胜');","  const b=battle;if(b.won)return;b.won=true;b.wonT=0;stampFx('胜');if(b.champ&&!b.champ.dead)msg(`${b.champ.cfg.n}逃走了，宝箱没拿到`,2.8);b.hz=[];")
L=rep(L,"if(b.wonT>2.2&&(b.gems.length===0||b.wonT>6)&&!b.ended","if(b.wonT>2.2&&(b.gems.length===0||b.wonT>6)&&!(b.chest&&!b.chest.opened)&&!b.ended")
