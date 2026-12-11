// ================= 战斗每一帧 =================
// 原来是底稿 + 29 层补丁。大多数是“这一帧算完后再跑某个系统的更新”，按原来由内到外的顺序排在后面。
// 有几层会包住里面的部分：只准用扳手（换掉武功表）、两个场景击退翻倍、春秋蝉定身（冻住敌人位置）、
// 慢动作（v47 七阶击破 ×0.25、v24 强敌倒下 ×0.3，只对里面的部分生效）。按这些边界分成几段：
//   updateBattle → ubA（数值导演、慢动作、定身）→ ubB（第三幕）→ ubC（各系统更新）→ ubBase（底稿）

function updateBattle(dt){
  // 只准用扳手：这一帧里武功表只有扳手（v58）
  const b=battle;let keep=null;
  if(b&&b.v58wr&&run&&!(b.pendingLv>0)){keep=run.skills;run._v58keep=keep;run.skills={wrench:keep.wrench||1};}
  if(keep){try{ubA(dt);}finally{if(run.skills!==keep&&run.skills.wrench)keep.wrench=run.skills.wrench;run.skills=keep;run._v58keep=null;}}
  else ubA(dt);
  // 首领半血/三分之一血时的台词（v58）
  try{const b=battle,e=b&&b.boss;if(e&&!e.dead&&e.bx){const p=e.hp/e.maxHp;
    if(e.bx==='zero'){if(p<.66&&!e._z1){e._z1=1;council('机械族 · 零式','演算更新。对象胜率：12%。');}
      if(p<.33&&!e._z2){e._z2=1;council('机械族 · 零式','演算更新。对象胜率：61%。……请求重新演算。');}}
    else if(V58HALF[e.bx]&&p<.5&&!e._h58){e._h58=1;council(...V58HALF[e.bx]);}}}catch(err){wlErr(err,'ub.v58');}
  // 古痕遗物：冲刺、静立、灯灭、号角、档案、雷（v58）
  try{const b=battle;if(b&&run&&!b.paused&&state==='battle'){const p=player;
    if(p.dashT>0)b._guDash=b.time;
    if(R('gu_bei')){const mv=Math.hypot(p.x-(b._guPx??p.x),p.y-(b._guPy??p.y));b._guPx=p.x;b._guPy=p.y;b._guStill=mv<.5?(b._guStill||0)+dt:0;}
    if(R('gu_deng')&&b.time>=7&&b.time<14){if(!b._guD){b._guD=1;note('灯灭了七秒','#ffe6a0');}for(const x of b.ebul)if(!x._gd){x._gd=1;x.vx*=.6;x.vy*=.6;}}
    if(R('gu_deng')&&b.time>=14&&b._guD===1){b._guD=2;for(const x of b.ebul)if(x._gd===1){x._gd=2;x.vx/=.6;x.vy/=.6;}}
    if(R('gu_hao'))for(const t of [1,30])if(b.time>=t&&!(b._guHao&&b._guHao[t])){(b._guHao=b._guHao||{})[t]=1;for(const e of b.enemies)if(!e.dead&&!e.big)fear(e,2.5);note('号角响了','#ffe6a0');}
    if(R('gu_mo'))for(const e of b.enemies)if(!e.dead&&e.tal&&e.tal.length&&!e._guMo){e._guMo=1;const ok=e.tal.filter(k=>!(e.tBroke&&e.tBroke[k]));if(ok.length){const k=pick(ok);e.tBroke=e.tBroke||{};e.tBroke[k]=1;
      note(`档案员的三道线：涂掉了「${(typeof TAL!=='undefined'&&TAL[k]&&TAL[k].n)||'一个天赋'}」`,'#ffe6a0');}}
    if(R('gu_lei')){b._guLei=(b._guLei||0)+dt;if(b._guLei>=9){b._guLei=0;let t=null,d=1e9;for(const e of b.enemies){if(e.dead)continue;const q=Math.hypot(e.x-p.x,e.y-p.y)-(e.big?2000:0);if(q<d){d=q;t=e;}}
      if(t){b.flashes.push({x:t.x,y:t.y,r:70,col:'#d8e8ff',life:.25,max:.25});shake(5);dmgEnemy(t,30+gF()*5,0,0,0);}}}
  }}catch(err){wlErr(err,'ub.gu');}
  ubSig5(dt);
  ubVar5(dt);
}

// 五重专属变招的持续效果（v59）：独孤冲刺剑、玉女飞剑、九阳烈日、凌波洛神、打狗反弹、九阴移魂、吸星吞天、黯然
function ubSig5(dt){
  const b=battle,p=player;try{if(!b||!p||!run||b.won||b.paused)return;const st=V59S(),t=b.time;
  if(L5('dugu')){if(p.dashT>0&&!st.dash){v57Do('dugu',5,()=>b.atks.push(A_slash({ang:rand(0,6.28),R:170*S.area,arc:6.28,dmg:55,knock:260,life:.24,col:'rgba(200,224,255,.55)',edge:'rgba(240,250,255,1)'})));sfx('slash');}st.dash=p.dashT>0;}
  if(L5('yunv')&&b.orbs&&b.orbs.length){st.yv=(st.yv||0)+dt;if(st.yv>=3){st.yv=0;const used=new Set();for(const o of b.orbs){const e=nearest(o.x,o.y,420,used);if(!e)continue;used.add(e);const a=Math.atan2(e.y-o.y,e.x-o.x);
      v57Do('yunv',5,()=>b.atks.push(A_bolt({x:o.x,y:o.y,vx:Math.cos(a)*700,vy:Math.sin(a)*700,r:7,dmg:30,life:.6,pierce:2,col:'#e8f4ff'})));}sfx('slash');}}
  if(L5('jiuyang')&&b.v57){const h=b.v57.heat;if(st.heat!=null&&st.heat>=5&&h<1){st.sun.push({x:p.x,y:p.y,t:0,life:6,k:0});addNum(p.x,p.y-70,'烈日当空',true);}st.heat=h;}
  for(const s of st.sun){s.t+=dt;s.k+=dt;if(s.k>=.5){s.k=0;v57Do('jiuyang',5,()=>{for(const e of b.enemies)if(!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-s.x,e.y-s.y)<150*S.area)dmgEnemy(e,16,0,0,0);});
      if(Math.hypot(p.x-s.x,p.y-s.y)<150*S.area)run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.012);}}
  st.sun=st.sun.filter(s=>s.t<s.life);
  if(L5('lingbo')&&b.v57){const lb=b.v57.lb||[];if(st.lbPrev.length>=7&&lb.length===0){for(const m of st.lbPrev)v57Do('lingbo',5,()=>b.atks.push(A_ring({x:m.x,y:m.y,R:85*S.area,dmg:42,knock:200,delay:.05})));p.inv=Math.max(p.inv||0,1.5);st.ghost=t+1.5;addNum(p.x,p.y-70,'洛神',true);}
    st.lbPrev=lb.map(m=>({x:m.x,y:m.y}));}
  if(L5('bangfa')&&b.v57&&b.v57.bfSpin>t){const R0=115*S.area;b.ebul=b.ebul.filter(x=>{if(x.own||Math.hypot(x.x-p.x,x.y-p.y)>R0)return true;
      v57Do('bangfa',5,()=>b.atks.push(A_bolt({x:x.x,y:x.y,vx:-(x.vx||0)*1.4,vy:-(x.vy||0)*1.4,r:7,dmg:26,life:1,pierce:1,col:'#ffc070'})));return false;});}
  if(L5('jiuyin')){st.jy=(st.jy||0)+dt;if(st.jy>=7){let best=null,bd=460;for(const e of b.enemies){if(e.dead||e===b.boss||!e.big||e.v59cf>t)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<bd){bd=d;best=e;}}
      if(best){st.jy=0;best.v59cf=t+2.5;addNum(best.x,best.y-best.r-20,'移魂',true);(b.v59fx=b.v59fx||[]).push({k:'ring',x:best.x,y:best.y,t:0,life:.5,R:90,c:'192,128,255'});}}}
  for(const e of b.enemies){if(e.dead||!(e.v59cf>t))continue;e.v59k=(e.v59k||0)+dt;if(e.v59k>=.4){e.v59k=0;let o=null,bd=300;for(const q of b.enemies){if(q===e||q.dead||q.charmT>0)continue;const d=Math.hypot(q.x-e.x,q.y-e.y);if(d<bd){bd=d;o=q;}}
      if(o){v57Do('jiuyin',5,()=>dmgEnemy(o,26+(e.dmg||10),0,0,0));(b.v59fx=b.v59fx||[]).push({k:'line',x:e.x,y:e.y,x2:o.x,y2:o.y,t:0,life:.2,c:'192,128,255'});}}}
  if(L5('xixing')){st.xx=(st.xx||0)+dt;if(st.xx>=6){st.xx=0;let n=0;const R0=320*S.area;for(const e of b.enemies){if(e.dead||isBig(e)||e.charmT>0)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>R0||d<20)continue;n++;
        e.kbx=(e.kbx||0)-(e.x-p.x)/d*560;e.kby=(e.kby||0)-(e.y-p.y)/d*560;v57Do('xixing',5,()=>dmgEnemy(e,25,0,0,0));}
      if(n){run.hp=Math.min(S.maxHp,run.hp+Math.min(8,n*.5));addNum(p.x,p.y-70,`吞天 ×${n}`,true);(b.v59fx=b.v59fx||[]).push({k:'yin',x:p.x,y:p.y,t:0,life:.5,R:R0});}}}
  if(L5('anran')&&run.hp<S.maxHp*.3&&t>=(st.anCd||0)){st.anCd=t+20;st.anT=t+5;for(const e of b.enemies)if(!e.dead){e.slowT=Math.max(e.slowT||0,5);}addNum(p.x,p.y-70,'面无人色',true);
    (b.v59fx=b.v59fx||[]).push({k:'ring',x:p.x,y:p.y,t:0,life:.8,R:600,c:'255,120,100'});}
  if(b.v59fx){for(const f of b.v59fx)f.t+=dt;b.v59fx=b.v59fx.filter(f=>f.t<f.life);}
 }catch(err){wlErr(err,'ub.sig5');}
}

// 五重通用变招的持续效果（v59）：冲刺、环绕、足迹、法相、化龙
function ubVar5(dt){
  const b=battle,p=player;try{if(!b||!p||!run||b.won||b.paused||!run.v59b)return;const st=V59S(),t=b.time;b._v59kc=0;b._v59sp=0;
  for(const id of V5W('dash')){if(p.dashT>0&&!st['d_'+id]&&t>=(st['dc_'+id]||0)){st['dc_'+id]=t+1.2;v59Fire(id,1);}st['d_'+id]=p.dashT>0;}
  const ob=V5W('orbit');st.orbs=[];ob.forEach((id,j)=>{for(let i=0;i<2;i++){const a=t*3+i*Math.PI+j*1.05,x=p.x+Math.cos(a)*100*S.area,y=p.y-8+Math.sin(a)*86*S.area;st.orbs.push({x,y,c:V59COL[id]||'#ffe890'});
      for(const e of b.enemies){if(e.dead||e.charmT>0)continue;if(Math.hypot(e.x-x,e.y-y)>e.r+16)continue;const key='ob_'+id;if((e[key]||0)>t)continue;e[key]=t+.5;withSk(id,5,()=>withLvm(lvMul(5),()=>{dmgEnemy(e,20,e.x-p.x,e.y-p.y,120);if(!e.dead)applySt(e,id,5);}));}}});
  const tr=V5W('trail');if(tr.length){st.tr=st.tr||[];const lp=st.trP||{x:p.x,y:p.y};if(Math.hypot(p.x-lp.x,p.y-lp.y)>26){st.trP={x:p.x,y:p.y};for(const id of tr)st.tr.push({x:p.x,y:p.y,t:0,id,k:0});}
    for(const q of st.tr){q.t+=dt;q.k-=dt;if(q.k<=0){q.k=.5;withSk(q.id,5,()=>withLvm(lvMul(5),()=>{for(const e of b.enemies)if(!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-q.x,e.y-q.y)<40+e.r){dmgEnemy(e,9,0,0,0);if(!e.dead)applySt(e,q.id,5);}}));}}
    st.tr=st.tr.filter(q=>q.t<2.5).slice(-60);}
  for(const id of V5W('totem')){const key='tm_'+id;st[key]=(st[key]||0)+dt;if(st[key]>=10){st[key]=0;(st.tot=st.tot||[]).push({x:p.x,y:p.y,t:0,k:.3,id});addNum(p.x,p.y-70,'法相',true);}}
  if(st.tot){for(const q of st.tot){q.t+=dt;q.k-=dt;if(q.k<=0&&nearest(q.x,q.y,520)){q.k=1.2;v59Fire(q.id,.8,q.x,q.y);}}st.tot=st.tot.filter(q=>q.t<6);}
  for(const id of V5W('dragon')){const key='dr_'+id;st[key]=(st[key]||0)+dt;if(st[key]>=8){st[key]=0;const e=densest(560)||nearest(p.x,p.y,600);const a=e?Math.atan2(e.y-p.y,e.x-p.x):rand(0,6.28);(st.drg=st.drg||[]).push({x:p.x,y:p.y-10,a,t:0,k:0,id,ph:rand(0,6)});addNum(p.x,p.y-70,'化龙',true);sfx('palm');}}
  if(st.drg){for(const d of st.drg){d.t+=dt;const sp=760,wig=Math.sin(d.t*9+d.ph)*1.1;d.x+=Math.cos(d.a+wig*.6)*sp*dt;d.y+=Math.sin(d.a+wig*.6)*sp*dt;(d.path=d.path||[]).push([d.x,d.y]);if(d.path.length>14)d.path.shift();
      d.k-=dt;if(d.k<=0){d.k=.06;withSk(d.id,5,()=>withLvm(lvMul(5),()=>b.atks.push(A_palm({x:d.x,y:d.y,vx:Math.cos(d.a)*60,vy:Math.sin(d.a)*60,r:38*S.area,dmg:24,knock:260,life:.22}))));}}
    st.drg=st.drg.filter(d=>d.t<1.15);}
  for(const id of V5W('rain')){const key='rn_'+id;st[key]=(st[key]||0)+dt;if(st[key]>=6){const e=densest(600);if(e){st[key]=0;(b.v59fx=b.v59fx||[]).push({k:'ring',x:e.x,y:e.y,t:0,life:.45,R:70,c:'255,230,150'});v59Fire(id,.9,e.x,e.y);}}}   // 天降（v62）
  const hm=V5W('home');if(hm.length)for(const a of b.atks){if(a.vx==null||!hm.includes(a.sk)||a.charm)continue;if(!a._v62h){a._v62h=1;if(a.life)a.life*=1.35;}   // 追魂（v62）
    const e=nearest(a.x,a.y,360);if(!e)continue;const sp=Math.hypot(a.vx,a.vy);if(sp<60)continue;const ang=Math.atan2(a.vy,a.vx),tg=Math.atan2(e.y-a.y,e.x-a.x);let d=tg-ang;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;
    const na=ang+Math.max(-6*dt,Math.min(6*dt,d));a.vx=Math.cos(na)*sp;a.vy=Math.sin(na)*sp;}
 }catch(err){wlErr(err,'ub.var5');}
 try{v64Tick(dt);}catch(err){wlErr(err,'ub.v64');}
}

// 数值导演、七阶击破慢动作、春秋蝉定身，以及之后的各系统更新（v43–v57）
function ubA(dt0){
  try{paceFixNaN();}catch(_){}                                              // 每帧兜底坐标非数（v53）
  let dt=dt0;const b47=battle;if(b47&&b47.slow7>0&&!b47.paused){b47.slow7-=dt;dt*=.25;}   // 击破慢动作（v47）
  // 春秋蝉定身：这一帧敌人和子弹位置不动（v44）
  const b44=battle,frz=b44&&b44.cqFreeze>0&&!b44.paused&&!b44.won;let es,bs;
  if(frz){b44.cqFreeze-=dt;es=b44.enemies.map(e=>[e,e.x,e.y]);bs=(b44.ebul||[]).map(x=>[x,x.x,x.y,x.life]);player.inv=Math.max(player.inv,.12);}
  ubB(dt);
  if(frz){for(const [e,x,y] of es){e.x=x;e.y=y;}for(const [x,a,c,l] of bs){x.x=a;x.y=c;if(l!=null)x.life=l;}}
  try{v44Upd(dt);}catch(err){wlErr(err,'ub.v44');}
  try{const b=battle;if(b&&!b.paused&&!b.won)b7Upd(dt);b7HpFix();}catch(err){wlErr(err,'ub.b7');}      // 七阶首领（v46）
  try{const b=battle;if(b&&!b.paused&&!b.won)subUpd(dt);}catch(err){wlErr(err,'ub.sub');}               // 替身（v46）
  try{const p=player,b=b47;if(b&&!b.paused){                                                           // 冲刺计数、热度（v47）
    if(p.dashT>0&&!b.d7){b.d7=1;b.dashUsed=1;run.dashN=(run.dashN||0)+1;}else if(p.dashT<=0)b.d7=0;run.crMax=Math.max(run.crMax||0,run.crystals||0);hypeUpd(dt);}}catch(err){wlErr(err,'ub.hype');}
  try{v48Upd(dt0);}catch(err){wlErr(err,'ub.v48');}                                                   // 宿敌（v48）
  try{paceUpdate(dt0);const b=battle;if(b&&!b.paused)for(const e of b.enemies)if(!e._paced&&!paceNormal(e))paceBig(e);}catch(_){}   // 数值导演（v53）
  try{v54Upd(dt0);}catch(err){wlErr(err,'ub.v54');}                                                   // 春秋蝉/宿敌遗物（v54）
  try{v55Upd(dt0);}catch(err){wlErr(err,'ub.v55');}                                                   // 强敌大招（v55）
  try{v57Upd(dt0);}catch(err){wlErr(err,'ub.v57');}                                                   // 武功特性（v57）
}

// 第三幕：天穹第 29 景击退翻倍、第三幕场景更新（v42）；路线任务和首领（v43）
function ubB(dt){
  const b=battle,s29=A3()&&b&&sceneIdx(b.floor)===29&&b.kind!=='boss';const k0=S.knock;if(s29)S.knock=k0*2;
  try{ubC(dt);}finally{if(s29)S.knock=k0;}
  if(A3()&&battle===b)try{v3Upd(dt);}catch(err){wlErr(err,'ub.v3');}
  try{qeUpd(dt);qBossUpd();}catch(err){wlErr(err,'ub.qe');}
}

// 各系统更新（v24–v41）
let ubMt=0;
function ubC(dt){
  xmBig();                                                                   // 心魔：强敌加强（v29）
  // 第二幕第 18 景击退翻倍（v26）
  const b26=battle,s18=A2()&&b26&&sceneIdx(b26.floor)===18&&b26.kind!=='boss';const k0=S.knock;if(s18)S.knock=k0*2;
  try{ubD(dt);}finally{if(s18)S.knock=k0;}
  if(A2()&&battle===b26)upd26(dt);
  {const b=battle;if(b){                                                      // 偷天换日充能（v28）
    if(!b.won&&state==='battle'&&!b.paused){if(!b.surge)run.ultClock=Math.min(ULT_CD,(run.ultClock||0)+dt);run.ultSave=b.ult||0;}
    updSurge(dt);}}
  ubMt+=dt;if(ubMt>.5){ubMt=0;try{mergeCrowd();}catch(_){}}                // 每半秒合并扎堆的小怪（v29）
  try{updShr(dt);}catch(e){wlErr(e,'ub.shr');}                               // 战场神坛（v29）
  try{rvUpd(dt);}catch(e){wlErr(e,'ub.rv');}                                 // 宿敌（v30）
  {const b=battle;if(b&&!b._cs&&b.time>1){b._cs=1;for(const e of b.enemies)if(e.champ&&e.cfg&&e.cfg.n)CDX.seen.champ[e.cfg.n]=1;}   // 名册登记见过的异种（v31）
    if(b&&b.time>1&&((b._cs2=(b._cs2||0)+dt)>3)){b._cs2=0;for(const e of b.enemies)if(e.champ&&e.cfg&&e.cfg.n&&!e.rival)CDX.seen.champ[e.cfg.n]=1;}}
  try{pwUpd(dt);}catch(e){wlErr(e,'ub.pw');}                                 // 强敌词缀（v34）
  try{v35Upd(dt);}catch(err){wlErr(err,'ub.v35');}                           // 精英/首领机制（v35）
  try{v37Upd(dt);}catch(err){wlErr(err,'ub.v37');}                           // 台词弹幕（v37）
  try{tUpdAll(dt);}catch(err){wlErr(err,'ub.tal');}                          // 天赋（v38）
  try{bkUpd(dt);}catch(err){wlErr(err,'ub.bk');}                             // 首领技能（v41）
}

// 强敌倒下慢动作（v24 ×0.3），底稿这一帧，之后的手感细节：升级光柱、冲刺就绪、脚下扬尘、晶石跳字、低血心跳（v24）
function ubD(dt){
  const b=battle;if(b&&b.slowT>0){b.slowT-=dt;dt*=.3;}
  const p=player,lv0=run.level,dc0=p.dashCd;ubBase(dt);if(!battle||battle!==b)return;
  if(run.level>lv0)b.pillarT=b.time;
  if(dc0>0&&p.dashCd<=0&&!b.won)b.dashRdy=b.time;
  const sp=Math.hypot(p.vx||0,p.vy||0);if(sp>60&&!b.won){b.dustA=(b.dustA||0)+dt;if(b.dustA>.09){b.dustA=0;b.parts.push({x:p.x+rand(-6,6),y:p.y+rand(2,8),vx:-p.vx*.15+rand(-15,15),vy:-rand(10,30),life:.4,max:.4,size:rand(2,3.5),col:'#6a5a78'});}}
  const cr=run.crystals+b.crystals;if(b.crPrev!=null&&cr>b.crPrev){(b.crPop=b.crPop||[]).push({v:cr-b.crPrev,t:b.time});if(b.crPop.length>4)b.crPop.shift();}b.crPrev=cr;
  if(run.hp<S.maxHp*.3&&!b.won){b.hbA=(b.hbA||0)+dt;if(b.hbA>.95){b.hbA=0;tone(70,45,.16,.09,'sine');setTimeout(()=>tone(65,40,.12,.06,'sine'),170);}}
}
