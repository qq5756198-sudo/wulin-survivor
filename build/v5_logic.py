# v5 逻辑补丁：被 build3.py 在 T=tail 之前 exec
# 1 剑招判定：在刀光出现的那一帧结算，范围 = 原扇形 ∪ 刀光横扫的矩形
L=rep(L,"""  o.u=dt=>{o.t+=dt;if(!o.hit&&o.t>=.04){o.hit=true;const px=player.x,py=player.y-6;
      for(const e of battle.enemies){if(e.dead)continue;const dx=e.x-px,dy=e.y-py,d=Math.hypot(dx,dy);if(d>o.R+e.r)continue;let da=Math.atan2(dy,dx)-o.ang;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<o.arc/2+e.r/Math.max(d,1)||d<e.r+10)dmgEnemy(e,o.dmg,dx,dy,o.knock);}}
    return o.t<o.life;};
  o.d=()=>{const k=o.t/o.life,""",
"""  o.hitT=o.life*.55;
  o.u=dt=>{o.t+=dt;if(!o.hit&&o.t>=o.hitT){o.hit=true;const px=player.x,py=player.y-6;
      for(const e of battle.enemies){if(e.dead)continue;const dx=e.x-px,dy=e.y-py,d=Math.hypot(dx,dy);let h=false;if(d<=o.R+e.r){let da=Math.atan2(dy,dx)-o.ang;da=Math.atan2(Math.sin(da),Math.cos(da));h=Math.abs(da)<o.arc/2+e.r/Math.max(d,1)||d<e.r+10;}if(!h)h=bladeHit(e);if(h)dmgEnemy(e,o.dmg,dx,dy,o.knock);}}
    return o.t<o.life*1.35;};
  o.d=()=>{if(o.t<o.hitT*.8)return;const k=Math.min(1,(o.t-o.hitT*.8)/(o.life*1.35-o.hitT*.8)),""")
L=rep(L,"ctx.globalAlpha=clamp(1.25-k*1.2,0,1);ctx.fillStyle=o.col;","ctx.globalAlpha=clamp(1.1-k*1.2,0,1)*.4;ctx.fillStyle=o.col;")
# 2 获得遗物：弹出提示
L=rep(L,"  run.relics.push(id);computeStats();return id;","  run.relics.push(id);computeStats();relicToast(id);return id;")
# 3 暂停 = 行囊
L=rep(L,"""const el=setUI(`<div class="panel glass" style="max-width:680px"><h2>暂停</h2><div class="side" style="background:none;border:none;padding:0">${sideHtml()}</div>
    <div class="row" style="margin-top:18px"><button class="btn" id="res">继续</button><button class="btn ghost" id="quit">放弃本局</button></div></div>`,'dim');""",
"""const el=setUI(`<div class="panel glass bag">${bagHtml()}
    <div class="row" style="margin-top:22px;align-items:center"><button class="btn" id="res">继续</button><button class="btn ghost" id="quit">放弃本局</button><span class="bagkeys">Esc / Tab 回到战斗</span></div></div>`,'dim');""")
L=rep(L,"uiKey=e=>{if(e.code==='Escape'||e.code==='KeyP'||e.code==='Enter')resume();};","uiKey=e=>{if(e.code==='Escape'||e.code==='KeyP'||e.code==='Enter'||e.code==='Tab')resume();};")
# 4 旧侧栏改名，用新的
L=rep(L,"function sideHtml(){","function sideHtml_v2(){")
# 5 地图顶部留白，首领节点不再被标题挡住
L=rep(L,"const FH=104,top=70,height=top+9*FH+90;","const FH=104,top=70,height=top+9*FH+160;")
L=rep(L,"""<div class="maptitle">第一幕 · 启程　<span style="font-size:18px;color:var(--ink-soft)">""","""<div class="maptitle">第一幕 · 启程<span>""")
# 6 商店：左摊位右货架
a=L.index("""    const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">禾 星 商 队</div>""")
b=L.index("""<button class="btn" id="leave">离开商队</button></div></div>`,'dim');""")+len("""<button class="btn" id="leave">离开商队</button></div></div>`,'dim');""")
L=L[:a]+"""    const el=setUI(`<div class="panel shop"><div class="shopgrid"><div><div class="stall" aria-hidden="true"></div><div class="sub" style="letter-spacing:.3em">禾 星 商 队</div><h2 style="font-size:36px">禾二丫的小摊</h2>
      <p class="sub" style="font-size:24px">“${esc(pick(ERYA))}”${disc<1?'（粉丝价，八折）':''}</p>
      <div class="wallet"><div><span>晶石</span><b style="font-weight:400;color:var(--purple)">${run.crystals}</b></div><div><span>生命</span><b style="font-weight:400">${Math.ceil(run.hp)} / ${S.maxHp}</b></div></div>
      <div class="row" style="margin-top:18px"><button class="btn" id="leave">离开商队</button></div></div>
      <div>${items.map((it,i)=>`<div class="shopitem rar${it.relic?3:it.p>=100?2:1} ${sold.has(i)?'sold':run.crystals<it.p?'poor':''}">${sealHtml(it.ic,it.relic?'gold':'jade')}<div class="info"><div class="nm">${esc(it.n)}${it.relic?' <span style="color:var(--yellow)">· 遗物</span>':''}</div><div class="ds">${esc(it.d)}</div></div><div class="price">${sold.has(i)?'已售':it.p+' 晶'}</div><button class="btn ghost" data-buy="${i}" ${sold.has(i)||run.crystals<it.p?'disabled':''}>买 ${i+1}</button></div>`).join('')}</div></div></div>`,'dim');"""+L[b:]
# 7 结算：层数、字号、长名字
L=rep(L,"""<div class="statsgrid"><div>走到<b>第 ${run.floorsDone} 层</b></div>""","""<div class="statsgrid"><div>走到<b>第 ${run.pos?run.pos.f+1:run.floorsDone} 层</b></div>""")
L=rep(L,"""<div>最强武功<b>${""","""<div>最强武功<b class="sm">${""")
# 8 奇遇、旧梦的选项卡：不再重复同一个图标
L=rep(L,"cardHtml({i,rar:2,seal:sealHtml(dr.ic,'gold'),name:o.t,desc:o.d})","cardHtml({i,rar:2,seal:null,name:o.t,desc:o.d})")
L=rep(L,"cardHtml({i,rar:i?1:2,seal:sealHtml(ev.ic,'alien'),name:o.t,desc:o.d})","cardHtml({i,rar:i?1:2,seal:null,name:o.t,desc:o.d})")
# 9 升级卡：标签更短，组合技一行写完
L=rep(L,"tag:o.t==='new'?`${s.k} · 新觉醒 · 记忆来自 ${s.from}`","tag:o.t==='new'?`${s.k} · 新觉醒 · ${s.from}`")
L=rep(L,"combo:cb?(cbOn?`${cb[2]}（可组成，伤害 +12%）`:`${cb[2]}（还差 ${SK[partner].n}）`):null","combo:cb?(cbOn?`${cb[2]} · 伤害 +12%`:`${cb[2]} · 差${SK[partner].n}`):null")
