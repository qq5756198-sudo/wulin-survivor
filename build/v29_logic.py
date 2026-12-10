# v29：设置、画质档位、本局战报
r6("  BC.setTransform(1,0,0,1,0,0);BC.globalCompositeOperation='source-over';BC.clearRect(0,0,blm.width,blm.height);","  if(QUAL!=='low'){BC.setTransform(1,0,0,1,0,0);BC.globalCompositeOperation='source-over';BC.clearRect(0,0,blm.width,blm.height);",1)
r6("SC.globalAlpha=.5;SC.drawImage(blm,-PX*2,-PX*2,blm.width*4*PX+PX*4,blm.height*4*PX+PX*4);","if(QUAL==='high'){SC.globalAlpha=.5;SC.drawImage(blm,-PX*2,-PX*2,blm.width*4*PX+PX*4,blm.height*4*PX+PX*4);}}SC.globalCompositeOperation='lighter';",1)
head=head.replace('</style>','''#fpsd{position:fixed;left:50%;bottom:4px;transform:translateX(-50%);z-index:40;font-size:12px;color:#7fe8c4;background:rgba(0,0,0,.55);padding:2px 8px;pointer-events:none;display:none;}
.setrow{display:flex;align-items:center;gap:10px;margin:10px 0;flex-wrap:wrap;}.setrow>span{min-width:96px;color:var(--yellow);}
.setrow .btn{padding:6px 22px;}.setrow input[type=range]{flex:1;min-width:160px;accent-color:#ffd23c;}
.setnote{font-size:24px;color:var(--dim);margin:-4px 0 6px;}
.rep{margin:14px 0 6px;padding:12px 14px;background:linear-gradient(180deg,rgba(40,30,12,.55),rgba(12,9,20,.6));box-shadow:inset 0 0 0 2px #5a4420,0 0 0 2px #000;text-align:left;}
.rep-h{font-family:var(--font-brush);color:#ffd23c;letter-spacing:.3em;margin-bottom:8px;}
.rep-r{display:grid;grid-template-columns:36px minmax(120px,240px) 1fr auto auto;gap:10px;align-items:center;margin:4px 0;font-size:24px;}
.rep-ic{width:28px;height:28px;display:flex;align-items:center;justify-content:center;background:#2a1d40;box-shadow:inset 0 0 0 2px #6a5a9a;font-family:var(--font-brush);color:#fff;}
.rep-n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8e2f6;}
.rep-bar{height:10px;background:#120e1e;box-shadow:inset 0 0 0 1px #3a3452;}.rep-bar i{display:block;height:100%;background:linear-gradient(90deg,#ff7a3a,#ffd23c);}
.rep-v{color:#ffd23c;white-space:nowrap;}.rep-k{color:#a8a2c0;white-space:nowrap;min-width:52px;text-align:right;}
.rep-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:10px;}
.rep-g>div{background:rgba(0,0,0,.3);padding:8px 10px;display:flex;flex-direction:column;gap:2px;}
.rep-g small{color:#a8a2c0;font-size:24px;letter-spacing:.2em;}.rep-g b{font-size:28px;color:#fff;font-weight:400;}.rep-g em{font-style:normal;font-size:24px;color:#e8dcc0;}
.rep-e{color:var(--dim);font-size:24px;}
@media (max-height:600px){.rep-r{grid-template-columns:24px minmax(70px,120px) 1fr auto;font-size:12px;}.rep-k{display:none;}.rep-ic{width:22px;height:22px;}.rep-g b{font-size:20px;}.rep-g em{font-size:12px;}}
</style>''',1)
r6("items.forEach(it=>it.p=Math.round(it.p*disc));","items.forEach(it=>it.p=Math.round(it.p*disc*xmPrice()));",2)
head=head.replace('</style>','''.xmrow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;}.xmrow .btn{padding:6px 16px;font-size:20px;}
.xmlist{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 16px;margin:8px 0;font-size:24px;color:#e8e2f6;}
.xmlist b{display:inline-block;width:28px;color:#ff6a8a;font-weight:400;}
.xmside{margin-top:10px;padding:6px 10px;color:#ff8aa0;border:1px solid #6a2030;background:rgba(80,10,30,.35);letter-spacing:.2em;}
</style>''',1)
for f in ['v29_report.js','v29_xinmo.js','v29_shrine.js']:
    render=render+'\n'+open(W+'build/'+f).read()
