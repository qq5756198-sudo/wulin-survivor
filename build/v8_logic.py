# v8 场景：任务台词跟场景走，地图每层标上场景名
L=rep(L,"if(kind==='battle')msg(f===1?'飞船迫降，虫群涌来。活下去。':pick(MISSIONS),3.2);","if(kind==='battle')msg(f===1?SCENES[0].m[0]:pick(sceneOf(f).m),3.2);")
L=rep(L,"""    const y=height-(top+f*FH);nd._y=y;
  }));""","""    const y=height-(top+f*FH);nd._y=y;
  }));
  const flbl=run.map.map((row,f)=>`<div class="floorlbl ${run.pos&&run.pos.f===f?'cur':''}" style="top:${row[0]._y}px"><b>${f+1}</b>${sceneOf(f+1).n}</div>`).join('');""")
L=rep(L,"""<svg viewBox="0 0 100 ${height}" preserveAspectRatio="none">${lines}</svg>${nodes}""","""<svg viewBox="0 0 100 ${height}" preserveAspectRatio="none">${lines}</svg>${flbl}${nodes}""")
