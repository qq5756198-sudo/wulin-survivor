# v58：三条故事线 13 项优化 + 盘古 + 古痕遗物
import re as _re
_m=_re.search(r"const end=\[\.\.\.QHOOK\[routeK\(\)\].*?\{who:'历飞雨',t:'照常？行，那就照常打。'\}\];",render,_re.S)
assert _m,'end array'
render=render[:_m.start()]+"const end=v58End();"+render[_m.end():]
for a,b in [("'万相针'","'千藏针'"),("'万相归一'","'千藏归一'"),("'万相无影'","'千藏无影'"),("short:'万相'","short:'千藏'"),("n:'万相',","n:'千藏',"),("{who:'万相',","{who:'千藏',"),
            ("收藏家 万相","收藏家 千藏"),("收藏家万相","收藏家千藏"),("万相大人的改造场","千藏大人的改造场"),("n:'万相改造场'","n:'千藏改造场'"),("note('万相改造场","note('千藏改造场"),("万相的探针","千藏的探针")]:
    c=render.count(a);assert c>=1,(a,c);render=render.replace(a,b)
# 天魔录（前世记忆）里留“盘古”；其余残留的旧词一律换成“那一位”
_i=render.find('const PAGES=[');_j=render.find(']];',_i)
render=render[:_i]+render[_i:_j].replace('上帝','盘古')+render[_j:]
render=render.replace('上帝','那一位')
render=render+'\n'+open(W+'build/v58_story.js').read()+'\n'+open(W+'build/v58_relics.js').read()
