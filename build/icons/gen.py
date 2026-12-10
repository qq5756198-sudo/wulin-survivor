import json,re
exec(open('gmap.py').read());exec(open('skm.py').read())
SKM['taiji']='whirlwind'
KW=[['撬|小心','crowbar'],['请|托人|找人','shaking-hands'],['打开|开箱|掀开','open-treasure-chest'],['泡|洗','bathtub'],['喝|饮|一饮','drink-me'],['离开|走开|不管|算了|绕开|放弃|拒绝|无视','exit-door'],['上台|挑战|应战|迎战|揍|打一场|动手','crossed-swords'],['买|付|花','two-coins'],['偷|顺走|顺手','robber-hand'],['学|读|看|研究|推演','open-book'],['救|帮|扶','life-buoy'],['赌|押|下注','rolling-dices'],['吃|尝','meat'],['歇|休息|睡|调息|打坐','night-sleep'],['修|磨','spanner'],['砸|拆|毁|劈','hammer-drop'],['拿|收下|带走|捡|收','swap-bag'],['问|聊|谈|搭话','chat-bubble'],['卖','coins'],['听','sound-waves'],['跟','footsteps'],['杀|斩','bloody-sword']]
import os,tarfile
_H=os.path.dirname(os.path.abspath(__file__))
if not os.path.exists('/tmp/icons/package/icons.json'):
    os.makedirs('/tmp/icons',exist_ok=True);tarfile.open(_H+'/vendor/iconify-json-game-icons-1.2.4.tgz').extractall('/tmp/icons')
d=json.load(open('/tmp/icons/package/icons.json'))
EXTRA={'crossed-swords','horned-skull','crowned-skull','uncertainty','shop','campfire','moon','open-treasure-chest','sword-altar','rolling-dices','hood','backstab','fog','cyber-eye','caravan','scroll-unfurled','envelope','trophy','tombstone','hooded-figure','third-eye'}
use=set(G.values())|set(SKM.values())|{v for _,v in KW}|EXTRA
def r1(m):
    v=round(float(m.group(0)),1);s=('%.1f'%v).rstrip('0').rstrip('.')
    if s.startswith('0.'):s=s[1:]
    if s.startswith('-0.'):s='-'+s[2:]
    return s if s not in('','-') else '0'
out={}
for n in sorted(use):
    body=d['icons'][n]['body']
    path=' '.join(re.findall(r'\sd="([^"]+)"',body))
    path=re.sub(r'\s+',' ',path);path=re.sub(r' ?([A-Za-z]) ?',r'\1',path);path=re.sub(r' -','-',path)
    out[n]=path
print(len(out),sum(len(v) for v in out.values()))
open('icdata.js','w').write('// 图标：game-icons.net（CC BY 3.0，Lorc、Delapouite 等作者），运行时栅格化成 32×32 像素图标\nconst ICP='+json.dumps(out,separators=(',',':'))+';\nconst ICG='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\nconst ICK='+json.dumps(SKM,separators=(',',':'))+';\nconst ICKW='+json.dumps(KW,ensure_ascii=False,separators=(',',':'))+';\n')
