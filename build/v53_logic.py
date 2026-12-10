r6("  b.spawnT+=dt*rate;\n","  b.spawnT+=dt*rate*(b.rateK||1);\n",1)
render=render+'\n'+open(W+'build/v53_pace.js').read()

# 第三幕护栏：碰一下掉 0.7 倍基础伤害太狠（生命上限低的构筑碰两下就倒），降到 0.45
r6("b.edT=b.time+.6;hurt(D0*.7);","b.edT=b.time+.6;hurt(D0*.45);",1)
