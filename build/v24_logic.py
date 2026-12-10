# v24：奇遇 10 选 3、去掉收拾行囊、30 处界面与动作优化
def r6(a,b,n=None):
    global L,render
    c=L.count(a)+render.count(a);assert c>=1 and (n is None or c==n),(a[:50],c);L=L.replace(a,b);render=render.replace(a,b)
r6("hx=Math.round(LW*.2),hy=ay+Math.round(ah*.25)","hx=Math.round(LW*.1),hy=ay+Math.round(ah*.3)",1)
head=head.replace('</style>','''
/* v24 界面优化 */
.cards{padding-top:12px}
.card .hn{color:#ffe08a;font-weight:normal}
.card .hk,.shopitem .hk,.irow .hk{font-weight:normal;text-shadow:0 0 6px currentColor}
.shopitem .hn,.irow .hn{color:#ffe08a;font-weight:normal}
.pips{display:flex;gap:5px;justify-content:center;margin:6px 0 2px}
.pips i{width:18px;height:8px;background:#2a2638;box-shadow:0 0 0 2px #000}
.pips i.on{background:#b47cff}.pips i.nx{background:#ffe08a;animation:pipglow .6s steps(2) infinite alternate}
@keyframes pipglow{from{box-shadow:0 0 0 2px #000,0 0 4px #ffe08a}to{box-shadow:0 0 0 2px #000,0 0 14px #ffe08a}}
.picking .card:not(.picked){opacity:.25;transform:translateY(18px) scale(.94);transition:all .22s ease-out}
.card.picked{transform:translateY(-14px) scale(1.12)!important;z-index:5;animation:pickflash .28s ease-out;box-shadow:0 0 0 3px #ffe08a,0 0 40px rgba(255,224,138,.8)!important}
@keyframes pickflash{0%{filter:brightness(2.2)}100%{filter:brightness(1)}}
.card:active,.btn:active{transform:translateY(2px) scale(.96)!important;filter:brightness(1.2)}
.layer.dim{background:rgba(4,3,10,.55)}
.panel{position:relative}
.panel::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,240,190,.13) 48%,transparent 60%);background-size:250% 100%;background-position:120% 0;animation:sweep 1s .15s ease-out 1 both}
@keyframes sweep{to{background-position:-120% 0}}
.node.avail:hover{transform:scale(1.15);z-index:3}
.node.cur::after{content:'';position:absolute;left:50%;top:-38px;width:34px;height:34px;transform:translateX(-50%);background:var(--hero-face) center/cover;image-rendering:pixelated;box-shadow:0 0 0 2px #ffd23c,0 0 0 4px #000;animation:curbob 1s steps(2) infinite}
@keyframes curbob{50%{top:-42px}}
.mapinner svg line[stroke="#ffe08a"]{animation:dashflow .9s linear infinite}
@keyframes dashflow{to{stroke-dashoffset:-20}}
#ni{left:auto;right:28px;bottom:270px;transform:none}#ni.out{transform:translateX(20px)}
body,#ui{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' shape-rendering='crispEdges'%3E%3Cpath d='M2 2h4v2h2v2h2v2h2v2h2v2h-4v2h2v2h2v2h-2v2h-2v-2h-2v-2h-2v2H6v-4H4V8H2z' fill='%23000'/%3E%3Cpath d='M4 4h2v2h2v2h2v2h2v2h-4v2h2v2h2v2h-2v-2H8v-2H6v2H4z' fill='%23ffd23c'/%3E%3C/svg%3E") 2 2,auto}
.card,.btn,.node.avail,.shopitem button{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' shape-rendering='crispEdges'%3E%3Cpath d='M2 2h4v2h2v2h2v2h2v2h2v2h-4v2h2v2h2v2h-2v2h-2v-2h-2v-2h-2v2H6v-4H4V8H2z' fill='%23000'/%3E%3Cpath d='M4 4h2v2h2v2h2v2h2v2h-4v2h2v2h2v2h-2v-2H8v-2H6v2H4z' fill='%23ffffff'/%3E%3C/svg%3E") 2 2,pointer}
</style>''',1)
render=render+'\n'+open(W+'build/v24_events.js').read()+'\n'+open(W+'build/v24_ui.js').read()
