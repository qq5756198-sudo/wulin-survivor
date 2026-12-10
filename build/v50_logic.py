# v50：界面美术第二批
r6("function dialog(lines,done){let i=0,typing=null,shown=0;const prevKey=uiKey;","function dialog(lines,done){let i=0,typing=null,shown=0;const prevKey=uiKey;const stg={L:null,R:null};",1)
r6("""    wrap.innerHTML=`<div class="dlg vn ${side}${sys?' sys':''}${mem?' mem':''}${L0.who?'':' nar'}" role="button" tabindex="0" style="--vc:${col}">${port}<div class="vn-box">${nm}<div class="txt"></div><div class="nx">▼</div></div></div>`;""",
"""    if(!sys&&face&&side!=='C')stg[side]={face,col,mem};const on=(!sys&&L0.who&&face)?side:'';
    wrap.innerHTML=`<div class="vstage">${vnStage(stg,on)}</div><div class="dlg vn v2 ${side}${sys?' sys':''}${mem?' mem':''}${L0.who?'':' nar'}" role="button" tabindex="0" style="--vc:${col}">${sys?'<div class="holo-ic"></div>':''}<div class="vn-box">${nm}<div class="txt"></div><div class="nx">▼</div></div></div>`;vnHolo(wrap);""",1)
r6("const sc=LH>300?3:2,hx=Math.round(LW*.1),hy=ay+Math.round(ah*.3)","const sc=LH>300?4:3,hx=Math.round(LW*.76),hy=ay+Math.round(ah*.45)",1)
render=render+'\n'+open(W+'build/v50_art2.js').read()
