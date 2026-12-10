// ================= 一幕打完 / 阵亡 =================
// victory 原来是底稿 + 9 层补丁，gameOver 是 v19 重写的底稿 + 7 层补丁。按原来的先后顺序写在一起。
function victory(){
  try{const c=st61Cur();if(c){c.f=Math.max(c.f||0,st61Floor());if((run.act||1)>=3){c.act3=1;st61Finish(c,'clear');}else st61Touch();}}catch(e){wlErr(e,'end.st61');}  // 每局统计（v61）
  MUZ.won=true;                                                     // 配乐（v60）
  if(A3())return boss3Win();                                        // 第三幕另有结局（v42）
  if(!A2()){const D=BX[bPick(1)];setArr(VICTORY_PRE,D?D.win:VIC_PRE0);}   // 第一幕：按本局首领换台词（v35）
  run.a1win=1;run.a1t=Date.now()-run.start;lifeInc('a1win');qCheck();     // 名册悬赏（v31）
  xmUnlock();                                                       // 心魔难度解锁（v29）
  if(A2())return boss2Win();                                        // 第二幕另有结局（v26）
  memAdd('qf');if((cicGet().wins||0)>=3)memAdd('ice');              // 前世记忆（v19）
  {const c=cicGet();c.wins=(c.wins||0)+1;c.last=null;cicSet(c);}    // 春秋蝉：通关次数（v19）
  victoryAct1();
}
function gameOver(){
  try{const c=st61Cur();if(c){c.f=Math.max(c.f||0,st61Floor());st61Finish(c,'die');}}catch(e){wlErr(e,'end.st61d');}  // 每局统计（v61）
  MUZ.won=false;                                                    // 配乐（v60）
  try{xnCheck();}catch(e){wlErr(e,'end.xn');}                       // 江湖悬念（v47）
  // 死亡回放：春秋蝉倒流画面 + “差一点”提示（v47）
  const b0=battle;let hint='';try{
    const big=b0&&(b0.boss&&!b0.boss.dead?b0.boss:b0.elite&&!b0.elite.dead?b0.elite:null);if(big)hint+=`${esc(String(big.title||big.name||(big.cfg&&big.cfg.n)||'对手').split(' · 精英')[0])}只剩 <b>${Math.max(1,Math.round(big.hp/big.maxHp*100))}%</b> 的血。`;
    else if(b0){const n=b0.enemies.filter(e=>!e.dead).length;if(n)hint+=`场上还剩 ${n} 个外星人。`;}
    if(run.map&&run.pos&&run.map[run.pos.f+1]){const ty=[...new Set(run.map[run.pos.f+1].map(nd=>NT[nd.type]&&NT[nd.type].n).filter(Boolean))];if(ty.length)hint+=` 下一层原本有：${ty.map(esc).join('、')}。`;}
    else if(run.pos)hint+=' 再往前一步，就是这一幕的首领。';
    const d=document.createElement('div');d.id='rewind7';d.innerHTML='<b>光 阴 倒 流</b>';document.body.appendChild(d);setTimeout(()=>d.remove(),2400);
    document.querySelectorAll('canvas').forEach(c=>c.style.filter='sepia(.8) hue-rotate(90deg) saturate(.7)');setTimeout(()=>document.querySelectorAll('canvas').forEach(c=>c.style.filter=''),2400);sfx('lv');
  }catch(e){wlErr(e,'end.rewind');}
  const a3=A3();lifeInc('deaths');const a2=A2()&&run.act===2;

  const b=battle;b.paused=true;b.dead=true;state='over';
  const c=cicGet();c.n=(c.n||0)+1;c.last={f:gF(),kind:b.kind};cicSet(c);
  setTimeout(()=>{if(battle!==b)return;
    const first=c.n===1;
    const el=setUI(`<div class="panel" style="max-width:680px"><div class="sub" style="letter-spacing:.3em">春 秋 蝉 · 第 ${c.n} 次</div><h2>你倒在了第 ${gF()} 层</h2>
      <p>${first?'掌心那只谁也掰不开的玉蝉，忽然振了一下翅膀。虫群、星港、迫降的飞船，像退潮一样往回流。耳边只剩一个声音：“春秋蝉。光阴倒流，记忆保留。”':'春秋蝉又振了一次翅膀。光阴倒流，回到迫降之前。打过的仗、认过的路，全都还记得。'}</p>${runStats()}
      <div class="row" style="margin-top:18px"><button class="btn" id="again">春秋蝉 · 重来</button><button class="btn ghost" id="home">回到标题</button></div></div>`,'dim');
    el.querySelector('#again').addEventListener('click',startRun);el.querySelector('#home').addEventListener('click',showTitle);
    uiKey=e=>{if(e.code==='Enter')startRun();};setTimeout(()=>el.querySelector('#again').focus(),30);
  },2200);
  // 春秋蝉续关按钮：第二幕、第三幕（v26、v42）
  const resume=(id,text,fn,remove)=>{const row=document.querySelector('#ui .panel .row');if(!row||row.querySelector('#'+id))return;
    if(remove){const o=row.querySelector('#'+remove);if(o)o.remove();}
    const bt=document.createElement('button');bt.className='btn';bt.id=id;bt.textContent=text;row.prepend(bt);bt.addEventListener('click',fn);
    const ag=row.querySelector('#again');if(ag){ag.classList.add('ghost');ag.textContent='从第一层重来';}uiKey=e=>{if(e.code==='Enter')fn();};setTimeout(()=>bt.focus(),30);};
  if(a2&&loadAct2()){const b=battle;setTimeout(()=>{if(battle!==b)return;resume('re2','春秋蝉 · 回到第二幕开头',resumeAct2);},2350);}
  setTimeout(qCheck,300);                                           // 名册悬赏（v31）
  if(a3&&loadAct3()){const b=battle;setTimeout(()=>{if(battle!==b)return;resume('re3','春秋蝉 · 回到第三幕开头',resumeAct3,'re2');},2450);}
  if(hint)setTimeout(()=>{try{if(battle!==b0)return;const pn=document.querySelector('#ui .panel');if(pn&&!pn.querySelector('.hint7')){const p=document.createElement('p');p.className='hint7';p.innerHTML='差一点：'+hint;const h=pn.querySelector('h2');h?h.after(p):pn.prepend(p);}}catch(e){wlErr(e,'end.hint');}},2350);
}
