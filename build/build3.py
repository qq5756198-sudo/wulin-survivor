import json,base64,re,io,subprocess,sys
import os
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
v2=open(W+'wulin_v2.html').read().split('\n')
head=open(W+'part_head3.html').read()
logic='\n'.join(v2[174:968])
tail='\n'.join(v2[1347:])
render=open(W+'part_render3.js').read()
def rep(s,a,b,cnt=1):
    assert s.count(a)==cnt,(a[:70],s.count(a));return s.replace(a,b)
L=logic
# 名称：素材换成骷髅剑士与死亡使者形象，名字随之改
L=rep(L,"name:'噬星族 · 刃螳统领'","name:'噬星族 · 骨刃统领'")
L=rep(L,"<h2>刃螳统领倒下了</h2>","<h2>骨刃统领倒下了</h2>")
L=rep(L,"name:'噬星族 · 虫巢母舰'","name:'虫巢母舰 · 舰魂'")
L=rep(L,"msg('首领：噬星族 · 虫巢母舰',3)","msg('首领：虫巢母舰 · 舰魂',3)")
L=rep(L,"冲刺撞进母舰，近身出掌。","冲刺撞进舰魂怀里，近身出掌。")
L=rep(L,"msg('按空格冲刺，撞进母舰！',6,true)","msg('按空格冲刺，撞进舰魂！',6,true)")
L=rep(L,"msg('护盾碎了！母舰发狂了',2.5)","msg('护盾碎了！舰魂发狂了',2.5)")
L=rep(L,"t:'虫巢母舰出现了。三阶的船，你们自求多福。","t:'虫巢母舰放出了舰魂。三阶的船，你们自求多福。")
# 体型放大以配合素材
L=rep(L,"swarm:{r:12,","swarm:{r:15,");L=rep(L,"shell:{r:20,","shell:{r:23,");L=rep(L,"spitter:{r:13,","spitter:{r:15,");L=rep(L,"burster:{r:14,","burster:{r:15,")
L=rep(L,"if(d<e.r+11&&!(e.type==='boss'","if(d<e.r+9&&!(e.type==='boss'")
# 打击感钩子
L=rep(L,"e.hp-=d;e.flash=.09;e.sq=.1;","e.hp-=d;e.flash=.09;e.sq=.1;onHit(e,crit);")
L=rep(L,"if(e.dead)return;e.dead=true;const b=battle;","if(e.dead)return;e.dead=true;const b=battle;onKill(e);")
L=rep(L,"e.shootT=rand(2.2,3);","e.shootT=rand(2.2,3);e.shootFx=.5;")
L=rep(L,"e.anim+=dt*(4+e.spd*.05);e.flash-=dt;","e.anim+=dt*(4+e.spd*.05);e.flash-=dt;if(e.shootFx>0)e.shootFx-=dt;")
# ---- 50 条修改相关的逻辑钩子 ----
L=rep(L,"anim:rand(0,6),flash:0,slowT:0,ang:0,shootT:rand(1.5,3),prime:0,","anim:rand(0,6),flash:0,slowT:0,ang:0,shootT:rand(1.5,3),prime:0,born:b.time,")
L=rep(L,"  if(run.hp>S.maxHp)run.hp=S.maxHp;\n}","  applyCombos();\n  if(run.hp>S.maxHp)run.hp=S.maxHp;\n}")
# 升级卡牌
a=L.index('    <div class="cards">${ch.map((o,i)=>{');b=L.index("  bindCards(el,i=>{const o=ch[i];if(o.t==='stat')")
L=L[:a]+"""    <div class="cards">${ch.map((o,i)=>{
      if(o.t==='stat'){const s=STATS[o.k];return cardHtml({i,rar:1,seal:sealHtml(s.ic,''),name:s.n,tag:'经脉',desc:s.d});}
      const s=SK[o.k],lv=run.skills[o.k]||0,cb=comboOf(o.k),partner=cb&&(cb[0]===o.k?cb[1]:cb[0]),cbOn=cb&&run.skills[partner];
      return cardHtml({i,rar:o.t==='new'?3:(lv+1>=s.max?4:2),seal:sealHtml(s.ic,s.seal),name:s.n,tag:o.t==='new'?`${s.k} · 新觉醒 · 记忆来自 ${s.from}`:`${s.k} · ${lv}重 → ${lv+1}重${lv+1>=s.max?' · 大成':''}`,desc:s.d[lv],combo:cb?(cbOn?`${cb[2]}（可组成，伤害 +12%）`:`${cb[2]}（还差 ${SK[partner].n}）`):null});}).join('')}</div></div>`,'dim');
"""+L[b:]
# 精英遗物
L=rep(L,"""<div class="cards">${pool.map((r,i)=>`<button class="card" data-i="${i}"><div class="top">${sealHtml(RELICS[r].ic)}<div class="name">${RELICS[r].n}</div></div><div class="desc">${esc(RELICS[r].d)}</div><div class="tag">${esc(RELICS[r].lore)}</div><div class="key">按 ${i+1}</div></button>`).join('')||'<p>什么也没剩下。</p>'}</div>""",
 """<div class="cards">${pool.map((r,i)=>cardHtml({i,rar:3,seal:sealHtml(RELICS[r].ic,'gold'),name:RELICS[r].n,tag:'遗物 · '+RELICS[r].lore,desc:RELICS[r].d})).join('')||'<p>什么也没剩下。</p>'}</div>""")
# 江湖旧梦：立绘 + 古书页
L=rep(L,"""const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">江 湖 旧 梦 · ${esc(dr.place)}</div><h2>${esc(dr.who)}</h2>""",
 """const fc=faceFor(dr.who);const el=setUI(`<div class="panel book">${fc?`<div class="portrait" style="background-image:url(${fc})"></div>`:''}<div class="sub" style="letter-spacing:.3em">江 湖 旧 梦 · ${esc(dr.place)}</div><h2>${esc(dr.who)}</h2>""")
L=rep(L,"""<div class="cards">${opts.map((o,i)=>`<button class="card" data-i="${i}"><div class="top">${sealHtml(dr.ic)}<div class="name" style="font-size:22px">${esc(o.t)}</div></div><div class="desc">${esc(o.d)}</div><div class="key">按 ${i+1}</div></button>`).join('')}</div>""",
 """<div class="cards">${opts.map((o,i)=>cardHtml({i,rar:2,seal:sealHtml(dr.ic,'gold'),name:o.t,desc:o.d})).join('')}</div>""")
# 星海奇遇：古书页 + 插图
L=rep(L,"""const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">星 海 奇 遇</div><h2>${esc(ev.t)}</h2><p>${esc(ev.text)}</p>""",
 """const el=setUI(`<div class="panel book"><canvas class="illus" width="330" height="110"></canvas><div class="sub" style="letter-spacing:.3em">星 海 奇 遇</div><h2>${esc(ev.t)}</h2><p>${esc(ev.text)}</p>""")
L=rep(L,"""<div class="cards">${ev.o.map((o,i)=>`<button class="card" data-i="${i}"><div class="top">${sealHtml(ev.ic,'alien')}<div class="name" style="font-size:22px">${esc(o.t)}</div></div><div class="desc">${esc(o.d)}</div><div class="key">按 ${i+1}</div></button>`).join('')}</div></div>`,'dim');""",
 """<div class="cards">${ev.o.map((o,i)=>cardHtml({i,rar:i?1:2,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o.d})).join('')}</div></div>`,'dim');paintIllus(el.querySelector('.illus'),ev.id);""")
# 打坐
L=rep(L,"""<div class="cards">${opts.map((o,i)=>`<button class="card" data-i="${i}"><div class="top">${sealHtml(o.ic,'ink')}<div class="name">${o.n}</div></div><div class="desc">${esc(o.d)}</div><div class="key">按 ${i+1}</div></button>`).join('')}</div>""",
 """<div class="cards">${opts.map((o,i)=>cardHtml({i,rar:1,seal:sealHtml(o.ic,'ink'),name:o.n,desc:o.d})).join('')}</div>""")
L=rep(L,"""<div class="cards">${ups.map((k,j)=>`<button class="card" data-i="${j}"><div class="top">${sealHtml(SK[k].ic,SK[k].seal)}<div><div class="name">${SK[k].n}</div><div class="tag">${SK[k].k} · ${run.skills[k]} → ${run.skills[k]+1} 重</div></div></div><div class="desc">${esc(SK[k].d[run.skills[k]])}</div></button>`).join('')}</div>""",
 """<div class="cards">${ups.map((k,j)=>cardHtml({i:j,rar:run.skills[k]+1>=SK[k].max?4:2,seal:sealHtml(SK[k].ic,SK[k].seal),name:SK[k].n,tag:`${SK[k].k} · ${run.skills[k]}重 → ${run.skills[k]+1}重`,desc:SK[k].d[run.skills[k]]})).join('')}</div>""")
# 商店：稀有度、买不起变灰
L=rep(L,"""${items.map((it,i)=>`<div class="shopitem ${sold.has(i)?'sold':''}">${sealHtml(it.ic,it.relic?'':'jade')}""",
 """${items.map((it,i)=>`<div class="shopitem rar${it.relic?3:it.p>=100?2:1} ${sold.has(i)?'sold':run.crystals<it.p?'poor':''}">${sealHtml(it.ic,it.relic?'gold':'jade')}""")
# 对白立绘
L=rep(L,"""${sealHtml(L0.ic||(L0.who?L0.who[0]:'旁'),L0.sys?'':L0.who&&L0.who.includes('历飞雨')?'ink':'')}""","""${faceSeal(L0)}""")
# 转场
L=rep(L,"function setUI(html,cls){UI.innerHTML=","function setUI(html,cls){fadeFx(html);UI.innerHTML=")
L=rep(L,"state='battle';clearUI();","state='battle';fadeFx('battle');clearUI();")
# 结算
L=rep(L,"""<div>用时<b>${m} 分钟</b></div></div>""","""<div>用时<b>${m} 分钟</b></div><div>最强武功<b>${(()=>{const e=Object.entries(run.skills).filter(([k])=>k!=='wrench').sort((a,b)=>b[1]-a[1])[0];return e?SK[e[0]].n+' '+e[1]+'重':'扳手';})()}</b></div><div>组合技<b>${S.combos||0} 套</b></div></div>""")
# 首领第三阶段
L=rep(L,"const p2=e.phase===2;e.pat=(e.pat+1)%3;e.patT=p2?2.1:2.9;","if(e.phase===2&&!e.p3&&e.hp<e.maxHp*.3){e.p3=true;stampFx('舰魂狂化');shake(20);msg('第三阶段：舰魂狂化，攻击加快',2.5,true);}\n  const p2=e.phase===2;e.pat=(e.pat+1)%3;e.patT=e.p3?1.5:p2?2.1:2.9;")
# 死亡慢动作
L=rep(L,"    uiKey=e=>{if(e.code==='Enter')startRun();};setTimeout(()=>el.querySelector('#again').focus(),30);\n  },900);","    uiKey=e=>{if(e.code==='Enter')startRun();};setTimeout(()=>el.querySelector('#again').focus(),30);\n  },2200);")
# 暂停半透明
L=rep(L,"""const el=setUI(`<div class="panel" style="max-width:680px"><h2>暂停</h2>""","""const el=setUI(`<div class="panel glass" style="max-width:680px"><h2>暂停</h2>""")
# 地图连线配色
L=rep(L,"""const walked=nd.done&&c.done;""","""const walked=nd.done&&c.done,nx=(run.pos===nd||(!run.pos&&f===0))&&av.includes(c);""")
L=rep(L,"""stroke="${walked?'#e0503c':'#d9a54a'}" stroke-opacity="${walked?.95:.45}" stroke-width="${walked?3:2}" stroke-dasharray="${walked?'0':'2 6'}" stroke-linecap="round\"""",
 """stroke="${walked?'#ffd23c':nx?'#ffe08a':'#3a3452'}" stroke-opacity="${walked?1:nx?.8:.7}" stroke-width="${walked?4:nx?3:2}" stroke-dasharray="${walked?'0':'4 6'}" stroke-linecap="butt\"""")
# 商队摊位动画
L=rep(L,"""<h2>禾二丫的小摊</h2>""","""<div class="stall" aria-hidden="true"></div><h2>禾二丫的小摊</h2>""")
exec(open(W+'build/v5_logic.py').read())
exec(open(W+'build/v6_logic.py').read())
exec(open(W+'build/v7_logic.py').read())
exec(open(W+'build/v8_logic.py').read())
exec(open(W+'build/v9_logic.py').read())
exec(open(W+'build/v10_logic.py').read())
exec(open(W+'build/v11_logic.py').read())
exec(open(W+'build/v12_logic.py').read())
exec(open(W+'build/v13_logic.py').read())
exec(open(W+'build/v14_logic.py').read())
exec(open(W+'build/v15_logic.py').read())
exec(open(W+'build/v16_logic.py').read())
exec(open(W+'build/v17_logic.py').read())
exec(open(W+'build/v19_logic.py').read())
exec(open(W+'build/v20_logic.py').read())
exec(open(W+'build/v21_logic.py').read())
exec(open(W+'build/v22_logic.py').read())
exec(open(W+'build/v23_logic.py').read())
exec(open(W+'build/v24_logic.py').read())
exec(open(W+'build/v25_logic.py').read())
exec(open(W+'build/v26_logic.py').read())
exec(open(W+'build/v27_logic.py').read())
exec(open(W+'build/v28_logic.py').read())
exec(open(W+'build/v29_logic.py').read())
exec(open(W+'build/v30_logic.py').read())
exec(open(W+'build/v31_logic.py').read())
exec(open(W+'build/v32_logic.py').read())
exec(open(W+'build/v33_logic.py').read())
exec(open(W+'build/v34_logic.py').read())
exec(open(W+'build/v35_logic.py').read())
exec(open(W+'build/v36_logic.py').read())
exec(open(W+'build/v37_logic.py').read())
exec(open(W+'build/v38_logic.py').read())
exec(open(W+'build/v39_logic.py').read())
exec(open(W+'build/v40_logic.py').read())
exec(open(W+'build/v41_logic.py').read())
exec(open(W+'build/v42_logic.py').read())
exec(open(W+'build/v43_logic.py').read())
exec(open(W+'build/v44_logic.py').read())
exec(open(W+'build/v45_logic.py').read())
exec(open(W+'build/v46_logic.py').read())
exec(open(W+'build/v47_logic.py').read())
exec(open(W+'build/v48_logic.py').read())
exec(open(W+'build/v49_logic.py').read())
exec(open(W+'build/v50_logic.py').read())
exec(open(W+'build/v51_logic.py').read())
exec(open(W+'build/v52_logic.py').read())
exec(open(W+'build/v53_logic.py').read())
exec(open(W+'build/v54_logic.py').read())
exec(open(W+'build/v55_logic.py').read())
exec(open(W+'build/v56_logic.py').read())
exec(open(W+'build/v57_logic.py').read())
exec(open(W+'build/v58_logic.py').read())
exec(open(W+'build/v59_logic.py').read())
exec(open(W+'build/v60_logic.py').read())
exec(open(W+'build/v61_logic.py').read())
exec(open(W+'build/core_logic.py').read())
T=tail
T=rep(T,"requestAnimationFrame(frame);\nshowTitle();","""loadSprites().then(()=>{const r=document.documentElement.style;try{r.setProperty('--hero-face',`url(${heroPortrait().toDataURL()})`);r.setProperty('--shop',`url(${SPRITE_DATA.shop.src})`);installIcons();}catch(e){}
  const go=()=>{const bt=document.getElementById('boot');if(bt)bt.remove();requestAnimationFrame(frame);showTitle();};
  (document.fonts&&document.fonts.load?document.fonts.load('24px WLPix').catch(()=>{}):Promise.resolve()).then(go);});""")
sprites=json.load(open(W+'build/sprites.json'))
js='const SPRITE_DATA='+json.dumps(sprites,separators=(',',':'))+';\n'
body=head.split('__FONT__')
full=body[0]+'__FONT__'+body[1]+'\n'+L+'\n'+js+render+'\n'+tail.replace(tail,T)
# 字体子集
text=re.sub(r'data:[^"\'`)]+','',full)
chars=set(text)|set(chr(c) for c in range(32,127))|set('，。！？、：；“”‘’（）《》【】…—·0123456789')
open(W+'build/chars.txt','w').write(''.join(sorted(c for c in chars if ord(c)>=32)))
FONT=W+'build/font_src/fusion-pixel-12px-proportional-sc-latin-400-normal.woff2'
subprocess.check_call([sys.executable,'-m','fontTools.subset',FONT,'--text-file='+W+'build/chars.txt','--flavor=woff2','--output-file='+W+'build/font.woff2','--layout-features=*'])
fb=base64.b64encode(open(W+'build/font.woff2','rb').read()).decode()
full=full.replace('__FONT__','data:font/woff2;base64,'+fb)
# v61：空 catch 不再吞掉报错，改成记日志（游戏照常继续）
_ci=[0]
def _cr(m):
    _ci[0]+=1; v=m.group(1); return 'catch(%s){wlErr(%s,%d)}'%(v,v,_ci[0])
full=re.sub(r'catch\(([A-Za-z_$][\w$]*)\)\{\}',_cr,full)
print('catch rewired',_ci[0])
open(W+'wulin.html','w').write(full)
std='<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'+full.replace('<canvas id="c"></canvas>','</head>\n<body>\n<canvas id="c"></canvas>',1)+'\n</body>\n</html>\n'
open(W+'build/standalone.html','w').write(std)
print('font KB',len(fb)//1024,'total KB',len(full)//1024)
# 严格模式语法自检（删包裹层出错时最容易漏的是语法问题，这里直接挡住）
import subprocess,tempfile,shutil
if shutil.which('node'):
    _i=full.index("<script>\n'use strict';")+8;_j=full.index('</script>',_i)
    with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False) as _t:_t.write(full[_i:_j])
    _r=subprocess.run(['node','--check',_t.name],capture_output=True,text=True)
    if _r.returncode:raise SystemExit('!! 语法检查失败：\n'+_r.stderr[:800])
    print('syntax ok')
