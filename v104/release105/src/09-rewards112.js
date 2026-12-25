// V112 生命以 HUD 的整数为准。保留战斗中小数血量和持续恢复的精度。
function dose112(rate){
 const reduced=xm()>=4;
 const amount=Math.round(S.maxHp*rate*(reduced?.7:1));
 const gain=Math.max(0,Math.min(amount,Math.ceil(S.maxHp)-Math.ceil(run.hp)));
 const label='回复生命上限的 '+Math.round(rate*100)+'%'+(reduced?'（心魔减疗 30%）':'');
 return {amount,gain,label}
}
function healReward112(rate){
 const d=dose112(rate);
 if(d.gain)healAmt(d.amount);
}
function itemText112(it,sold){
 if(!it.rate112||sold)return it.d;
 const d=dose112(it.rate112);
 return d.label+(d.gain?'，可回 '+d.gain+' 点':'，生命已满')
}
function buy112Checked(el,it,i,sold,render){
 if(UI.firstElementChild!==el||!it||sold.has(i)||run.crystals<it.p)return;
 if(it.rate112&&!dose112(it.rate112).gain)return;
 const from=Got105.snap();
 if(it.rate112){
  it.a();computeStats();
  if(Math.ceil(run.hp)<=from.hp)return;
  run.crystals-=it.p;
 }else{
  run.crystals-=it.p;it.a();computeStats();
 }
 sold.add(i);sfx('gem');render();Got105.bought(it,from);
}
function juryText112(){
 const d=dose112(.35),penalty=run.v58pA&&run.v58pA===gF();
 return d.label+(d.gain?'，可回 '+d.gain+' 点':'（已满）')+'，正赛积分 '+(penalty?'+3（减半）':'+5')
}
function chestNote112(items){
 const n=items.rolls112;
 if(!n)return '';
 const bonus=items.length-n-1;
 return '<div class="jackpot tally112">'+(n===5?'五连开':'抽取 '+n+' 次')+' · 固定晶石 1 份'+(bonus>0?' · 开局加赠 '+bonus+' 份':'')+'</div>'
}
function expire112(b){
 if(!b?.tOn)return;
 b.tOn=false;computeStats()
}
