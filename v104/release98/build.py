"""Rebuild the in-place V98 client, retaining every versioned asset of V97."""
from pathlib import Path
import hashlib, re
src=Path(__file__).resolve().parent
root=src.parent
out=root/'dist/client'
orig=(out/'wulin-ffd5f3f108e2.js').read_text()
assert hashlib.sha256(orig.encode()).hexdigest().startswith('ffd5f3f108e2')
# Only the explicit training routes use volatile memory, including all legacy keys.
lines=['']+re.sub(r'\blocalStorage\b','vault98',orig).split('\n')
def rep(n,a,b):
    assert lines[n].count(a)==1,(n,a)
    lines[n]=lines[n].replace(a,b)
def pre(n,a):
    lines[n]=a+'\n'+lines[n]
def post(n,a):
    lines[n]+='\n'+a
post(3,"""const labRoute98=new URLSearchParams(location.search).get('stage');
const labMode98=['4','5','52','test'].includes(labRoute98);
const vault98=labMode98?(()=>{
 const m=new Map([['wlxcz_best',JSON.stringify({routes:[0,1,2],act3:1})]]);
 return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}
})():{getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v),removeItem:k=>window.localStorage.removeItem(k)};""")
pre(646,'  if(battle?.a98)return Chapter98.tick(battle,dt);')
rep(858,'if(b.a84)Act84.abandon();Save97.retire();','if(b.a84&&!b.a98)Act84.abandon();if(!b.a98)Save97.retire();')
post(1146,'  if(b.a98)Chapter98.ground(b);')
for i in [3984,3985]:
    rep(i,'const b=battle;', 'const b=battle;if(b?.a98?.sky)return '+('+(!!b.a98.near);' if i==3984 else '!!b.a98.near;'))
rep(11844,'function ultFire(){','function ultFire(){if(battle?.a98?.sky)return Chapter98.steal(battle);')
rep(9349,'function newRun(){','function newRun(restore98=false){')
rep(9351,'try{const old=', 'if(restore98!==true)try{const old=')
rep(19911,'revive(){','revive(restore98=false){')
rep(19915,'newRun();','newRun(restore98);')
rep(9251,'try{vault98.setItem(ST61C','if(run.act!==5)try{vault98.setItem(ST61C')
rep(9258,'vault98.removeItem(ST61C);','if(run?.act!==5)vault98.removeItem(ST61C);')
rep(25729,'三份证物收齐，第四幕开启。','收齐三份证物进入第四幕。夺冠后，第五幕将在标题页开放。')
post(9407,'  if(labMode98)return Chapter98.lab();')
post(9440,"""      if(done){
        p[p.length-1]=b2.free98?'第五幕已通关 · 明天见':'第五幕已开放 · 向天问罪';
        addBtn('re5',Chapter98.entry(),()=>Chapter98.resume(),go.nextSibling);
      }""")
pre(9453,'  if(run?.act===5)return Chapter98.map();')
pre(9500,'  if(battle?.a98)return Chapter98.fail(battle);')
rep(9599,'run.act!==4','run.act!==4&&run.act!==5')
post(9620,'  if(run.act===5)Chapter98.init(battle);')
pre(9905,'  if(battle?.a98&&Chapter98.protect(battle,e))return;')
rep(10897,'return Act84.move','if(battle.a98)return Chapter98.move(e,dt,d,ux,uy);return Act84.move')
rep(11023,'function endBattle(){','function endBattle(){if(battle.a98)return Chapter98.reward(battle);')
post(11880,"""    if(bestGet().free98)Chapter98.codex(bar);""")
post(19986,'   if(done)Chapter98.record(run);')
rep(19994,'白昼的来电','进入第五幕 · 向天问罪')
lines[19998]="""   if(done)go.onclick=()=>Chapter98.resume();"""
for i in range(19999,20006):lines[i]=''
post(20337,"  if(b.a98)return Chapter98.status(b);")
post(20483,"   if(battle.a98&&Chapter98.actor(battle,e))return;")
rep(20658,'return {scene91:', 'return {cfg,read,write,revive,valid,aid,addAlly,mob,clearTransient,startFile,scene91:')
post(22558,"   if(b.a98)Chapter98.hud(b,g);")
pre(22415,"   if(b.a98&&e===a?.e)return [b.kind==='boss'?'首领':'精英',a.c.n,''];")
rep(25501,"'act4_progress',","'act4_progress','act5','act5_progress',")
rep(25511,'=>inside()', '=>!labMode98&&inside()')
rep(25568,'p.data.act4_progress,','p.data.act4_progress,p.data.act5,p.data.act5_progress,')
rep(25652,"version:97","version:98")
rep(25718,'V97','V98')
rep(25778,'version:97','version:98')
pre(25777,'\n'.join((src/f).read_text() for f in ['day98.js','scene98.js','plot98.js','chapter.js','combat.js']))
bundle='\n'.join(lines[1:])
name='wulin-'+hashlib.sha256(bundle.encode()).hexdigest()[:12]+'.js'
html=(out/'index.html').read_text()
prev=re.search(r'src="\./(wulin-[a-f0-9]+\.js)"',html)[1]
if prev not in [name,'wulin-ffd5f3f108e2.js']:
    assert 'const labRoute98=' in (out/prev).read_text()
    (out/prev).unlink()
(out/name).write_text(bundle)
html=re.sub(r'<style id="chapter98">.*?</style>','',html,flags=re.S)
html=html.replace(prev,name).replace('V97','V98').replace('</head>','<style id="chapter98">'+(src/'style.css').read_text()+'</style></head>')
assert html.count(name)==2 and html.count('id="chapter98"')==1
(out/'index.html').write_text(html)
print(name)
