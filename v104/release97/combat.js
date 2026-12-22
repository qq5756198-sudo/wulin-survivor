// V97. The white palm, rival memory and post-battle debrief.
const Tour97=(()=>{
 let quiet=0;
 const cabinet='wlxcz_memory97',read=()=>{try{return JSON.parse(localStorage.getItem(cabinet))||{}}catch{return {}}};
 const memory=read(); memory.duels||={};
 const put=()=>{try{localStorage.setItem(cabinet,JSON.stringify(memory))}catch{}};
 const foe=e=>e?.cfg?.n||e?.title||e?.name||e?.cast89?.who||'';
 const chief=b=>[b.a84?.e,b.boss,b.rival,b.elite,b.first81?.wave===2&&b.open78,b.champ].find(e=>e&&!e.dead);
 const key=e=>e?.rvId||(e&&e===battle?.open78?'lie':null);
 const isPrime=(b,e)=>e===b.open78||e===b.elite||e===b.boss||e===b.rival||e===b.a84?.e;
 const duel=id=>memory.duels[id]||{won:0,lost:0};
 const audience=[
 '【织补铺阿九】后勤也能上场？我真想看他怎么打。',
 '【织补铺阿九】慢放！他用扳手挡住了四阶的刀？',
 '【织补铺阿九】我拆了三回录像，终于学会起手了！',
 '【织补铺阿九】今天提前收摊。孩子们都在等地球出场。',
 '【织补铺阿九】别挤，给地球的家属留个座。',
 '【织补铺阿九】师父，第一批学员到齐了，等你开课。'
 ];
 function exchange(b,e){
  if(!e||e.dead||e._said97)return;
  const id=key(e);if(!id||!RIVALS[id])return;
  const a=duel(id),n=RIVALS[id].n;
  const line=a.clean?'上回我连你的衣角都没碰到。那一招，教教我？':a.last==='lost'?'上次你没躲过'+(a.move||'那一刀')+'。今天呢？':a.won>1?'我练了一夜，就等你回来。':a.won?'上回你赢了。今天我来讨教。':'三阶的搬运工？你倒是挺敢站。';
  if((b.chat87||0)>b.time)return;
  e._said97=true;e._taken97=b.taken97||0;
  if(!b.open78||a.won||a.lost)dm(['【'+n+'】'+line],1);
 }
 function play(b,dt){
  if(b.trial88||b.scene78)return;
  const e=chief(b);if(e)exchange(b,e);
  if(!b.open78&&b.time>2.3&&!b.fan97&&b.time>=(b.chat87||0)){
   b.fan97=true;
   const rank=Math.max(memory.fame||0,run.act-1);dm([audience[Math.min(5,rank)]],1)
  }
  if(!b.v58wr){Story97.update(b,dt);if(!b.won&&!b.dead&&!b.paused&&state==='battle')Fusion97.update(b,dt)}
 }
 function impact(b,e,d,crit){
  if(!b||!e||b.trial88||!isPrime(b,e)||b.won||b.dead)return;
  const echo=e===b.open78&&!b.echo97&&CUR_SK==='xianglong';
  if(echo){
   b.echo97=true;b.echoAt97=b.time;e.stunT=Math.max(.58,e.stunT||0);
   puff(e.x,e.y-18,16,'#fffbd6',160,3,.34);
  }
  if((crit||echo||d>=e.maxHp*.12)&&((b.heavy97||0)<b.time||echo)){
   b.heavy97=b.time+.72;
   if(!REDUCED&&!SET.soft97&&!b.twin)b.hitstop=Math.max(b.hitstop||0,echo?.07:.032);
   b.arc97={t:b.time,x:e.x,y:e.y-20,w:echo?1:.4};
   if(!SET.soft97)sound(echo?215:128)
  }
 }
 function sound(f){
  try{if(!AC||!SFXG||muted||AC.state!=='running')return;
   const t=AC.currentTime,v=AC.createGain(),a=AC.createOscillator();
   a.type='triangle';a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(44,t+.125);
   v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(.19,t+.006);v.gain.exponentialRampToValueAtTime(.001,t+.16);
   a.connect(v);v.connect(SFXG);a.onended=()=>{a.disconnect();v.disconnect()};a.start(t);a.stop(t+.17)
  }catch{}
 }
 function down(b,e){
  if(!b||b.trial88||!isPrime(b,e)||b.dead||b.won||e.recorded97)return;
  e.recorded97=true;
  if(e===b.open78)quiet=performance.now()+560;
  if(e===b.open78||e===b.boss||e===b.a84?.e){
   memory.fame=Math.max(memory.fame||0,e===b.open78?1:Math.min(4,run.act+1));
   b.shards97={x:e.x,y:e.y-21,t:performance.now(),big:e!==b.open78};
   if(!REDUCED&&!SET.soft97&&!b.twin)b.hitstop=Math.max(b.hitstop||0,.066);
   if(!SET.soft97)sound(90);
  }
  const id=key(e);
  if(id&&RIVALS[id]){
   const a=duel(id);a.won++;a.last='won';a.clean=(b.taken97||0)===(e._taken97||0);a.name=RIVALS[id].n;
   memory.duels[id]=a
  }
  put()
 }
 const explanations={
  shot:['追击弹','朝来弹侧面移动，给下一次冲刺留出空隙。'],
  ray:['贯穿光束','横穿细线，光束变亮时别折返。'],
  area:['范围攻击','先走出预警区，等爆炸结束再回身。'],
  near:['近身撞击','沿敌群外沿绕行，冲刺穿过缺口。'],
  chain:['连战绝招','第一段结束后留意第二次预警。'],
  sky:['擂台绝招','看下一处安全区，别在原地等出手。'],
  zone:['持续伤害','先离开危险地面，绕到敌人侧后方。'],
  edge:['擂台边界','保持移动，向场中央留一条退路。'],
  unknown:['战场伤害','保留一次冲刺，受围时往人少的一边突出去。']
 };
 function hitBy(b,d){
  if(!b||b.trial88)return;
  b.taken97=(b.taken97||0)+d;
  const ctx=b.source97||{},e=ctx.e,cast=e?.cast89,known=cast&&cast.end>=b.time-.08;
  const [name,tip]=explanations[ctx.kind||'unknown'];
  b.damage97={d,by:foe(e),move:ctx.name||(known?cast.name:name),tip:ctx.hint||(known&&cast.hint)||tip,t:b.time}
 }
 function lost(b){
  if(!b||b.trial88||b.defeat97)return;
  const hit=b.damage97&&Math.abs(b.time-b.damage97.t)<.12?b.damage97:null,e=chief(b);
  const top=Object.entries(run.rep?.dmg||{}).filter(([k,v])=>SK[k]&&v>0).sort((a,z)=>z[1]-a[1])[0];
  b.defeat97={target:foe(e),left:e?.maxHp?Math.ceil(100*e.hp/e.maxHp):null,hit,top:top?repName(top[0]):'',level:gF()};
  const id=key(e);
  if(id&&RIVALS[id]){
   const a=duel(id);a.lost++;a.last='lost';a.clean=false;a.name=RIVALS[id].n;a.move=hit?.by===foe(e)?hit.move:'';memory.duels[id]=a
  }
  memory.last=b.defeat97;put();Fusion97.finish(b);Relics97.end();Save97.retire()
 }
 function replay(z=battle?.defeat97){
  if(!z)return '';
  const h=z.hit;
  return '<div class="review97"><b>第 '+z.level+' 层 · '+esc(z.target||'本场复盘')+(z.left!=null?'　剩余 '+z.left+'% 生命':'')+'</b>'+
   (h?'<p>最后一击　'+esc((h.by?h.by+' · ':'')+h.move)+'　−'+Math.round(h.d)+'</p><p class="jade97">'+esc(h.tip)+'</p>':'')+
   (z.top?'<small>伤害最高　'+esc(z.top)+'</small>':'')+'</div>'
 }
 function records(){
  const rows=Object.values(memory.duels);
  return '<div class="review97"><b>看台来信</b><p>'+esc(audience[Math.min(5,memory.fame||0)])+'</p></div>'+replay(memory.last)+
  (rows.length?rows.map(a=>'<div class="rival97"><b>'+esc(a.name)+'</b><span>'+a.won+' 胜　'+a.lost+' 负'+(a.clean?'　上次无伤':'')+'</span></div>').join(''):'<p>击败裂锋后，在这里回看你和宿敌的交手记录。</p>')+
  '<div class="review97"><b>远航纪念</b>'+[[memory.fame>0,'替他把名字念完'],[rows.some(x=>x.clean),'片叶不沾身'],[cleared77().length>=3,'三份证物'],[bestGet().champion84,'天下第一，下台吃面']].map(([ok,n])=>'<p class="'+(ok?'jade97':'')+'">'+(ok?'已达成　':'未达成　')+n+'</p>').join('')+'</div>'
 }
 function paint(b,g){
  if(!b||b.trial88||b.scene78)return;
  for(const draw of [Story97.draw,Fusion97.draw]){
   g.save();try{g.globalAlpha=1;g.globalCompositeOperation='source-over';draw(b,g)}finally{g.restore()}
  }
  g.save();try{
   g.globalAlpha=1;g.globalCompositeOperation='source-over';g.setLineDash([]);g.lineCap='round';
   const arc=b.arc97,k=arc?(b.time-arc.t)/.32:1;
   if(k<1&&!REDUCED&&!SET.soft97){g.globalAlpha=1-k;g.strokeStyle='#ffde9f';g.lineWidth=3;g.beginPath();g.arc(arc.x,arc.y,(18+60*k)*arc.w,-1.4,3.5);g.stroke()}
   if(b.first81?.wave===2&&b.open78&&!b.open78.dead){
    const e=b.open78;g.save();g.translate(e.x,e.y-25);g.rotate(-.28);g.fillStyle=b.echo97?'#ffdda0':'#d2fff8';
    g.globalAlpha=b.echo97?.88:.65;g.beginPath();g.ellipse(0,0,5,6,0,0,Math.PI*2);g.fill();g.lineWidth=2.1;g.strokeStyle=g.fillStyle;
    for(let i=0;i<4;i++){g.beginPath();g.moveTo(i*2.6-4,-3);g.lineTo(i*3-4.7,-9-(i===1?2:0));g.stroke()}
    g.beginPath();g.moveTo(-3,1);g.lineTo(-8,-4);g.stroke();
    if(b.echo97){g.strokeStyle='#ffffff';for(let j=0;j<3;j++){g.rotate(2.09);g.beginPath();g.moveTo(3,3);g.lineTo(10,8);g.lineTo(8,13);g.lineTo(16,16);g.stroke()}}
    g.restore()
   }
   const x=b.shards97,z=x?(performance.now()-x.t)/550:2;
   if(z<1&&!REDUCED&&!SET.soft97)for(let i=0;i<(x.big?12:7);i++){
    const a=i*2.4,v=30+8*(i%5);g.save();g.globalAlpha=1-z*z;g.translate(x.x+Math.cos(a)*z*v,x.y+Math.sin(a)*v*z+88*z*z-55*z);
    g.rotate(a+z*8);g.beginPath();g.moveTo(-3,0);g.lineTo(3,-12);g.lineTo(5,6);g.closePath();g.fillStyle=i%2?'#f3c774':'#afebed';g.fill();g.restore()
   }
  }finally{g.restore()}
 }
 function win(b){if(!b.trial88){Story97.finish(b);Fusion97.finish(b);Relics97.finish(b)}}
 function completed(){if(run.act===4){memory.fame=5;put()}Relics97.end();Save97.retire()}
 const summary=()=>run?Story97.progress()+Fusion97.summary():'';
 return {quietUntil:()=>quiet,paint,play,win,down,impact,hitBy,lost,completed,records,summary,replay}
})();

