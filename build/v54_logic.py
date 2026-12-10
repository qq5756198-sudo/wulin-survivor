# v54：春秋蝉遗物 +20、宿敌遗物 +20
r6("let pool=shuffle(RVR.filter(r=>!R(r))).slice(0,3);","let pool=shuffle(RVR.filter(r=>!R(r))).slice(0,R('rv_fenzang')?4:3);",1)
render=render+'\n'+open(W+'build/v54_relics.js').read()
