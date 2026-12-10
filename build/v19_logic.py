# v19：春秋蝉重来、扳手来历、开局动机、系统口吻
def r1(a,b,minn=1):
    global L,render
    c=L.count(a)+render.count(a);assert c>=minn,(a[:60],c);L=L.replace(a,b);render=render.replace(a,b)
# 序章：扳手和玉蝉、团长的承诺
r1("{t:'历飞雨，地球代表团的后勤杂工。几年前在雪山冰洞里被科考队挖出来，醒来只记得自己的名字。'},",
   "{t:'历飞雨，地球代表团的后勤杂工。几年前在雪山冰洞里被科考队挖出来，醒来只记得自己的名字。'},\n  {t:'被挖出来时，他身上只有两样东西：一把科考队员落在冰洞里的扳手，和一只攥在掌心、谁也掰不开的玉蝉。'},")
r1("{who:'历飞雨',t:'明白，团长。我就是个搬货的。'},",
   "{who:'历飞雨',t:'明白，团长。我就是个搬货的。'},\n  {who:'地球代表团长',t:'还有……你一直想知道冰洞的事。大会存着全星域的星图档案，地球要是能打进正赛，我就替你申请调档。'},\n  {who:'历飞雨',t:'……这话我记下了，团长。'},")
r1("{who:'禾二丫',t:'飞雨！货舱的扳手借我用用……哎？窗外那一大片是什么？'}",
   "{who:'禾二丫',t:'飞雨！你那把扳手借我用用……哦对，你从来不让别人碰它。哎？窗外那一大片是什么？'}")
# 首领战前：扳手名场面
r1("{who:'历飞雨',t:'搬了几年货，今天活动活动筋骨。'},",
   "{who:'历飞雨',t:'搬了几年货，今天活动活动筋骨。'},\n  {who:'护航舰长（四阶）',t:'你的兵器呢？就凭那把扳手？'},\n  {who:'历飞雨',t:'它陪我在冰洞里睡了好些年。够用了。'},")
r1("{sys:true,who:'系 统',t:'检测到母舰核心残留印记：光。与护航舰黑匣子里的印记一致。'},",
   "{t:'弹幕里不知道谁先刷了一句“扳手侠”，然后满屏都是。'},\n  {sys:true,who:'系 统',t:'检测到母舰核心残留印记：光。与护航舰黑匣子里的印记一致。'},")
# 标题与结算按钮
r1('<button class="btn" id="go">开始推演</button>','<button class="btn" id="go">启 程</button>')
r1('<button class="btn" id="again">再推演一局</button>','<button class="btn" id="again">再来一局</button>')
# 升级面板：系统口吻随进度变
r1("<h2>偷天换日 · 有所悟</h2>","<h2>${sysHead()}</h2><p class=\"sysv\">${esc(sysVoice())}</p>")
head=head.replace('</style>','.sysv{font-size:24px;color:#ffe08a;margin:2px 0 12px;letter-spacing:.04em}\n.campnew{display:inline-block;margin-left:8px;padding:0 6px;background:#ff5a4a;color:#fff;font-size:24px;vertical-align:middle}\n.camp-b{font-size:24px}\n.lifel{display:flex;flex-direction:column;gap:6px;max-height:56vh;overflow:auto;text-align:left}\n.lifer{display:grid;grid-template-columns:200px 1fr auto;gap:12px;align-items:center;padding:8px 12px;border:1px solid #3a3452;background:#16121f;opacity:.55;font-size:24px}\n.lifer.on{opacity:1;cursor:pointer;border-color:#ffd23c}\n.lifer.on:hover{background:#231b30}\n.lifee{color:#ffd27a}\n.lifeh{color:#9a93b8;font-size:24px}\n</style>',1)
r1("const disc=(run.flags.fan?.8:1)*(R('suanpan')?.9:1);","const disc=(run.flags.fan?.8:1)*(R('suanpan')?.9:1)*(run.flags.he19?.85:1);")
render=render+'\n'+open(W+'build/v19_content.js').read()
