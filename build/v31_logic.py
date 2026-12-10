# v31：江湖名册
r6("const relicOk=r=>!STYLE_R.includes(r)||styleFit(r);","const relicOk=r=>relicUnlocked(r)&&(!STYLE_R.includes(r)||styleFit(r));",1)
r6("const rp=shuffle(Object.keys(RELICS).filter(r=>!R(r))).slice(0,2);","const rp=shuffle(Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r))).slice(0,2);",1)
head=head.replace('</style>','''.cdxp{max-width:1100px;width:100%;}
.cdxt{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px;}.cdxt .btn{padding:6px 20px;}
.cdxq{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:8px;}
.cq{display:flex;flex-direction:column;padding:8px 12px;background:rgba(20,16,32,.7);box-shadow:inset 0 0 0 2px #2a2440;font-size:24px;}
.cq b{font-weight:400;color:#cfc6e4;}.cq span{color:#a8a2c0;}.cq em{font-style:normal;color:#c9a24a;}
.cq.ok{box-shadow:inset 0 0 0 2px #6a5420;background:rgba(60,44,12,.5);}.cq.ok b{color:#ffd23c;}
.cdxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;}
.cg{display:grid;grid-template-columns:52px 1fr;grid-template-rows:auto auto;column-gap:10px;padding:8px;background:rgba(20,16,32,.7);box-shadow:inset 0 0 0 2px #2a2440;align-items:center;}
.cg .cgi{grid-row:1/3;width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-family:var(--font-brush);font-size:28px;color:#fff;background:#2a1d40;box-shadow:inset 0 0 0 2px #6a5a9a;image-rendering:pixelated;background-repeat:no-repeat;background-position:0 0;}
.cg b{font-weight:400;font-size:24px;color:#e8e2f6;}.cg small{font-size:16px;color:#a8a2c0;line-height:1.3;}
.cg.lock{opacity:.55;}.cg.lock b{color:#6a6680;}
@media (max-height:600px){.cq{font-size:14px;padding:6px 8px;}.cdxq{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));}.cg b{font-size:16px;}.cg small{font-size:12px;}.cg .cgi{width:40px;height:40px;font-size:20px;}.cg{grid-template-columns:40px 1fr;}}
</style>''',1)
render=render+'\n'+open(W+'build/v31_codex.js').read()
