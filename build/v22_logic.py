# v22：武功状态效果
def r4(a,b,n=None):
    global L,render
    c=L.count(a)+render.count(a);assert c>=1 and (n is None or c==n),(a[:50],c);L=L.replace(a,b);render=render.replace(a,b)
r4("e.orbCd=b.time+.35;dmgEnemy(e,(6+yl*3","e.orbCd=b.time+.35;(CUR_SK='yunv',CUR_LV=yl,dmgEnemy)(e,(6+yl*3",1)
r4("dmgEnemy(e,(4+jl*2.6)*lvMul(jl),0,0,0);","(CUR_SK='jiuyang',CUR_LV=jl,dmgEnemy)(e,(4+jl*2.6)*lvMul(jl),0,0,0);",1)
r4("const lv=L('lingbo');b.atks.push(A_image({x:p.x,y:p.y,fx:p.fx,","const lv=L('lingbo');b.atks.push(A_image({sk:'lingbo',slv:lv,x:p.x,y:p.y,fx:p.fx,",1)
r4("b.atks=b.atks.filter(a=>a.u(dt));","b.atks=b.atks.filter(a=>{CUR_SK=a.sk||null;CUR_LV=a.slv||0;const r=a.u(dt);CUR_SK=null;return r;});",1)
r4("desc:s.d[lv]+powTxt(lv,o.t==='new')","desc:s.d[lv]+stTxt(o.k,lv)+powTxt(lv,o.t==='new')")
render=render+'\n'+open(W+'build/v22_content.js').read()
r4("SC.fillStyle=n.hurt?'#ff4d4d':n.crit?'#ff9a2a':'#ffffff';","SC.fillStyle=n.col||(n.hurt?'#ff4d4d':n.crit?'#ff9a2a':'#ffffff');",1)
