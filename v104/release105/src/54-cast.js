// 记录强敌技能及有效期，供战斗与演练检查。实战只看动作和危险区，招名留在图鉴。
const Cast105=(()=>{
 const LIFE=.95,tags=new WeakMap(),box=Object.freeze([]);let live=[],host=null;
 function on(b,e,name,ult){try{
  if(host!==b){host=b;live=[]}if(!ult||!name)return;
  const g={e,name,start:b.time,end:b.time+LIFE};tags.set(e,g);live=live.filter(x=>x.e!==e);live.push(g)}catch(x){wlErr(x,'cast105')}}
 // 第五幕：每一位议长的绝招名
 function fifth(b,z,n){
  const k=z.key,f=z.phase;let r='';
  if(z.white)r=f===3?(n%4===2?'日轮砸地':''):(n%4===2?'日落连坠':n%4===3&&f===1?'白昼审判':'');
  else if(z.shadow)r=n%3===0?'踩你的影子':'';
  else r={gun:n%3===2&&'一枪七船',court:n%2===0&&'判你有罪',cages:n%2===0&&'牢门落锁',archive:n%3===2&&'三笔改史',hold:n%2===1&&'双钉齐下',convoy:n%3===2&&'十字封锁',guards:n%3===2&&'破阵箭雨'}[k]||'';
  if(r)on(b,b.a84.e,r,true)}
 function update(b){
  if(!b||b!==host||b.trial88||b.won||b.dead){live=[];return}
  if(live.length)live=live.filter(q=>!q.e.dead&&b.enemies.includes(q.e)&&b.time<q.end)
 }
 return {LIFE,boxes:()=>box,on,fifth,update,tag:e=>tags.get(e),live:()=>live}
})();
