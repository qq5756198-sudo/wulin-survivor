# v35：商店涨价、每幕 6 种精英、宿敌每次不同、每幕 3 位首领
r6("if(v.n>=v.fl.length||i>=3){v.done=true;","if(v.n>=v.fl.length){v.done=true;",1)
r6("，四次都输给了你。","，是最后一个栽在你手里的宿敌。",1)
r6("'【星焰】让他见识一下六阶'","'【'+c.civ.slice(5)+'】让他见识一下'+c.civ.slice(0,2)",1)
r6("txt(big.name+(big.shield","txt((big.title||big.name)+(big.shield",1)
r6("txt(b.boss.name,W/2,H*.5","txt(b.boss.title||b.boss.name,W/2,H*.5",1)
r6("txt('噬星族 · 五阶战力',W/2,H*.6","txt(b.boss.sub||'噬星族 · 五阶战力',W/2,H*.6",1)
render=render+'\n'+open(W+'build/v35_foes.js').read()
