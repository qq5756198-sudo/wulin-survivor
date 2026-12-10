# v7 美术：逻辑侧挂钩
L=rep(L,"b.ebul.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:6,dmg:12,life:4.5});","b.ebul.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:6,dmg:12,life:4.5,boss:true});")
L=rep(L,"const b=battle,R0=72*1;e.exploded=true;","const b=battle,R0=72*1;e.exploded=true;fxSpr('boom',e.x,e.y,2.4,22);")
L=rep(L,"p.needRelease=true;sfx('dash');","p.needRelease=true;sfx('dash');fxSpr('dust',p.x,p.y+28,1,26);")
# 精英掉落的遗物卡、商店商品换成像素道具图标
L=rep(L,"cardHtml({i,rar:3,seal:sealHtml(RELICS[r].ic,'gold'),","cardHtml({i,rar:3,seal:relicSeal(r),")
L=rep(L,"{n:'九花玉露丸',ic:'丸',","{n:'九花玉露丸',ic:'丸',ik:'shop_pill',")
L=rep(L,"{n:'黑玉断续膏',ic:'膏',","{n:'黑玉断续膏',ic:'膏',ik:'shop_salve',")
L=rep(L,"{n:'推演残页',ic:'页',","{n:'推演残页',ic:'页',ik:'shop_page',")
L=rep(L,"items.push({n:`秘籍 · ${SK[k].n}`,ic:SK[k].ic,","items.push({n:`秘籍 · ${SK[k].n}`,ic:SK[k].ic,ik:'shop_book',")
L=rep(L,"rp.forEach(r=>items.push({n:RELICS[r].n,ic:RELICS[r].ic,","rp.forEach(r=>items.push({n:RELICS[r].n,ic:RELICS[r].ic,ik:r,")
L=rep(L,"${sealHtml(it.ic,it.relic?'gold':'jade')}<div class=\"info\">","${icoSeal(it.ik,it.relic?'gold':'jade',it.ic)}<div class=\"info\">")
L=rep(L,"${run.relics.map(k=>`<div class=\"chip\"><span class=\"s r\">${RELICS[k].ic}</span>${RELICS[k].n}</div>`).join('')}","${run.relics.map(k=>`<div class=\"chip\"><span class=\"s r ico\" style=\"background-image:url(${icoSrc(k)})\"></span>${RELICS[k].n}</div>`).join('')}")
