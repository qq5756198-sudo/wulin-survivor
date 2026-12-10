# v38：外星人天赋（C–S 档）+ 偷天换日被动「夺天」
r6("(keys.KeyE||keys.KeyQ)&&","keys.KeyE&&")
r6("hudBar(bx2,by,w,18*Z,big.hp/big.maxHp,c1,c2,null,10);","hudBar(bx2,by,w,18*Z,big.hp/big.maxHp,c1,c2,null,10);b._bb={y:by,big};",1)
r6("const big=b.boss||b.elite||(b.champ&&!b.champ.dead?b.champ:null);if(big&&!big.dead){","const big=b.boss||b.elite||(b.champ&&!b.champ.dead?b.champ:null)||(b.rival&&!b.rival.dead?b.rival:null);if(big&&!big.dead){",1)
r6("const items=e.afx.map(","const items=(e.tal?e.afx.filter(k=>XB[k]):e.afx).map(",1)
r6('<span class="kbd">E</span> 偷天换日 · ','<span class="kbd">E</span> 偷天换日 · <span class="kbd">Q</span> 夺天（偷来的天赋） · ',1)
head=head.replace('</style>','''#ttip{position:fixed;z-index:60;display:none;max-width:420px;padding:12px 16px;background:rgba(10,8,20,.96);border:2px solid #4a4060;box-shadow:0 6px 24px rgba(0,0,0,.6);font-size:22px;line-height:1.45;color:#e8e2f6;pointer-events:none;}
#ttip b{display:block;font-weight:400;font-size:24px;margin-bottom:4px;}#ttip .br{margin-top:6px;color:#ffd060;}
.tbag{display:flex;flex-direction:column;gap:10px;max-height:52vh;overflow:auto;}
.tbi{display:flex;align-items:center;gap:14px;text-align:left;padding:10px 14px;background:var(--tb);border:2px solid var(--tc);color:#e8e2f6;font-family:inherit;cursor:pointer;}
.tbi:disabled{cursor:default;opacity:.9;}.tbi.on{box-shadow:0 0 0 2px #000,0 0 18px var(--tc);}
.tbi>b{font-weight:400;font-size:26px;color:var(--tc);min-width:46px;text-align:center;}
.tbi span{display:flex;flex-direction:column;gap:4px;}.tbi i{font-style:normal;font-size:24px;color:var(--tc);}.tbi small{font-size:20px;color:#cfc6e4;}
.tseal{display:flex;align-items:center;justify-content:center;border:3px solid;font-size:28px;}
#tbagbtn{position:absolute;right:24px;bottom:24px;z-index:5;font-size:24px;}
#tcq{right:calc(30px + env(safe-area-inset-right));bottom:calc(122px + env(safe-area-inset-bottom));width:62px;height:62px;border-radius:50%;
  background:conic-gradient(var(--qc,#9fd8ff) var(--k,0%),rgba(40,30,50,.65) 0);box-shadow:0 0 0 2px #000,inset 0 0 0 2px rgba(255,255,255,.3);}
#tcq.rdy{box-shadow:0 0 0 2px #000,0 0 20px var(--qc,#9fd8ff);}#tcq.no{display:none;}
</style>''',1)
render=render+'\n'+open(W+'build/v38_talents.js').read()+'''
// 手机「夺」按钮
{const q=document.createElement('button');q.id='tcq';q.className='no';q.innerHTML='<b>夺</b>';TC.appendChild(q);
 q.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();q.classList.add('dn');tUse();});q.addEventListener('pointerup',()=>q.classList.remove('dn'));
 setInterval(()=>{const T=run&&run.teq&&TAL[run.teq];if(!T||!battle){q.classList.add('no');return;}q.classList.remove('no');q.style.setProperty('--qc',TCOL[T.t][0]);
  const k=T.k==='p'?1:Math.min(1,(run.tch||0)/TNEED[T.t]);q.style.setProperty('--k',Math.round(k*100)+'%');q.classList.toggle('rdy',T.k==='p'?!battle.tOn:k>=1);},200);}
'''
