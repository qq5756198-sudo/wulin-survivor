// ================= v59：合招（任意两门合成一门新武功，原来两门保留）+ 每门武功五重变招 =================
// 取消“两门武功互相加成”：组合技 +12%、化境、双修全部去掉。
COMBOS.length=0;
applyCombos=function(){S.combos=0;};
evoOK=function(){return false;};
dualOf=function(){return false;};

// ---------- 合招 ----------
const V59PAS={yunv:1,jiuyang:1,lingbo:1,taiji:1};
const V59ESS={xianglong:'亢龙',dugu:'孤剑',tanzhi:'碧海',hama:'蟾毒',yunv:'寒玉',qiankun:'乾坤',jiuyang:'纯阳',lingbo:'凌波',yiyang:'一阳',liumai:'六脉',taiji:'太极',zhemei:'生死',bangfa:'绊棒',jiuyin:'白骨',xixing:'吸星',anran:'黯然'};
const V59FORM={xianglong:'龙掌',dugu:'剑式',tanzhi:'神弹',hama:'蟾劲',qiankun:'漩涡',yiyang:'指',liumai:'剑气',zhemei:'符爪',bangfa:'棒影',jiuyin:'鬼爪',xixing:'吸劲',anran:'销魂掌',yunv:'剑轮',jiuyang:'日轮',lingbo:'步轮',taiji:'阴阳轮'};
const V59COL={xianglong:'#ffb040',dugu:'#c8e0ff',tanzhi:'#80e0ff',hama:'#a0ff60',yunv:'#e8f4ff',qiankun:'#bfefff',jiuyang:'#ffb060',lingbo:'#8ad0ff',yiyang:'#ffe890',liumai:'#fff0a0',taiji:'#e8f4ff',zhemei:'#9affd8',bangfa:'#ffc070',jiuyin:'#c080ff',xixing:'#b090ff',anran:'#ff9a7a'};
const V59MAXF=3;
function v59Form(a,b){const la=run.skills[a]||0,lb=run.skills[b]||0;if(V59PAS[a]&&!V59PAS[b])return [b,a];if(V59PAS[b]&&!V59PAS[a])return [a,b];return la>=lb?[a,b]:[b,a];}
function v59Gen(a,b){const k=[a,b].sort(),id='g_'+k[0]+'_'+k[1];if(FUSE[id])return id;const [F,E]=v59Form(a,b),both=V59PAS[F]&&V59PAS[E];
  const n=V59ESS[E]+V59FORM[F],d=both?`以${SK[F].n}和${SK[E].n}的内劲转出一圈气轮，打中同时带两门武功的效果`:`用${SK[F].n}的招式出手，打中的敌人同时吃到${SK[F].n}和${SK[E].n}两种效果`;
  FUSE[id]={a:F,b:E,n,ic:SK[F].ic,col:V59COL[E]||'#ffd23c',d,gen:1,
    cast(){const lv=run.skills[id]||1,b=battle,p=player;let cd;
      if(both){if(!nearest(p.x,p.y,260))return .4;b.atks.push(A_ring({x:p.x,y:p.y,R:230*S.area,dmg:58,knock:260,delay:.05}));puff(p.x,p.y,18,this.col,240,3,.5);sfx('palm');cd=2.4;}
      else{cd=fireSkill0(F,Math.max(3,run.skills[F]||3));cd=(cd==null?1.5:cd)*1.1;}
      if(lv>=5&&L5(id)){const O=V59PAS[E]?null:E;setTimeout(()=>{if(battle!==b||b.won)return;if(O)fireSkill0(O,Math.max(3,run.skills[O]||3));else b.atks.push(A_ring({x:player.x,y:player.y,R:200*S.area,dmg:44,knock:200,delay:.05}));},220);}
      return cd;},
    st(e){const a2=this.a,b2=this.b;applySt0(e,a2,run.skills[a2]||3);if(!e.dead)applySt0(e,b2,run.skills[b2]||3);}};
  FUSE_IDS.push(id);SK[id]={n,ic:SK[F].ic,k:'合招',max:5,seal:'gold',from:`${SK[F].n} + ${SK[E].n}`,d:[d,d+'，伤害更高',d+'，伤害更高',d+'，伤害更高',d+'。五重 · 合招极意：另一门的招式也一起打出'],fuse:1};ST_D[id]=[null,'','','','',''];return id;}
let applySt0=applySt;
// 读档后补登记合招（g_甲_乙）
function v59Fix(){if(!run||!run.skills)return;for(const k of Object.keys(run.skills)){if(SK[k])continue;const m=/^g_([a-z]+)_([a-z]+)$/.exec(k);if(m&&SK[m[1]]&&SK[m[2]])v59Gen(m[1],m[2]);else delete run.skills[k];}}
{const _cs=computeStats;computeStats=function(){try{v59Fix();}catch(_){}return _cs.apply(this,arguments);};}
{const _a=applySt;applySt=function(e,sk,lv){if(FUSE[sk]&&FUSE[sk].gen){if(!e.dead)FUSE[sk].st(e);return;}return _a(e,sk,lv);};}
function v59Pair(a,b){return fuseOf(a,b)||null;}
function v59Fused(){return Object.keys(run.skills).filter(k=>SK[k]&&SK[k].fuse);}
fuseOptions=function(){if(!run)return [];const fused=v59Fused();if(fused.length>=V59MAXF)return [];
  const ok=Object.keys(run.skills).filter(k=>k!=='wrench'&&SK[k]&&!SK[k].fuse&&run.skills[k]>=3);const out=[];
  for(let i=0;i<ok.length;i++)for(let j=i+1;j<ok.length;j++){const a=ok[i],b=ok[j];
    if(fused.some(f=>{const F=FUSE[f];return F&&((F.a===a&&F.b===b)||(F.a===b&&F.b===a));}))continue;
    out.push({t:'fuse',a,b,k:v59Pair(a,b)});}
  return out;};
fuseCard=function(o,i){const id=o.k||v59Gen(o.a,o.b),f=FUSE[id];o.k=id;return cardHtml({i,rar:4,seal:sealHtml(f.ic,'gold'),name:`合招 · ${f.n}`,tag:`${SK[f.a].n} + ${SK[f.b].n} · 合成新武功`,desc:f.d+'\n原来两门照常保留；合招从一重练起，五重有变招'});};
fuseGain=function(o){const id=o.k||v59Gen(o.a,o.b),f=FUSE[id];o.k=id;run.skills[id]=1;try{if(battle)stampFx('合招');}catch(_){}note(`合招 · ${f.n}：${f.d}`,f.col||'#ffd23c');
  dm([`合招！${f.n}！`,'【五阶】两门功夫……又生出一门？','【赤鳞】这招没见过','【禾星】大哥又出新招了！'],3);
  try{const m=metaGet();m.fuseSeen=m.fuseSeen||{};m.fuseSeen[id]=1;metaSet(m);}catch(_){}};
// 合招出现得更常见一点：可合的时候，升级三选一里 75% 有一张合招卡
{const _lc=levelChoices;levelChoices=function(){try{v59Fix();}catch(_){}const out=_lc.apply(this,arguments).filter(o=>o.t!=='dual'&&o.t!=='evo');try{if(!out.some(o=>o.t==='fuse')){const fo=fuseOptions();
  if(fo.length&&Math.random()<.75){const des=fo.filter(o=>o.k);const o=des.length&&Math.random()<.5?pick(des):pick(fo);out[Math.min(out.length,2)]=o;}}}catch(err){console.error(err);}return out;};}

for(const id of Object.keys(FUSE)){if(SK[id]){SK[id].k='合招';const d=FUSE[id].d;SK[id].d=[d,d,d,d,d+'。五重 · 合招极意：同一招连出两遍'];}}
// ---------- 五重变招 ----------
const V59B={
 xianglong:['飞龙在天','每第三掌，一条金龙绕你盘旋一整圈，沿途的敌人全被拍飞'],
 dugu:['无招胜有招','每次冲刺都顺势一剑扫一整圈'],
 tanzhi:['漫天花雨','每次弹指再撒出八颗石子，飞出去后会绕回你手里，来回各打一次'],
 hama:['蛤蟆倒立','气鼓到一半以上时，挨的下一击被反震回去：不掉血，还震出一圈毒浪（6 秒一次）'],
 yunv:['飞剑出鞘','环绕的飞剑每 3 秒各自脱手，扎向最近的敌人再飞回来'],
 qiankun:['乾坤一掷','漩涡收束时，把卷进去的敌人揉成一团，砸向最近的强敌（卷得越多越疼）'],
 jiuyang:['烈日当空','纯阳爆发时，原地留下一轮小太阳 6 秒：烧伤附近敌人，你站在里面每秒回血'],
 lingbo:['洛神','卦阵成形时，8 个步法印同时炸开，你化作残影 1.5 秒刀枪不入'],
 yiyang:['一指乾坤','点满封穴的一瞬间，指劲顺着穴道传遍全场：附近所有敌人被定住'],
 liumai:['六剑齐出','六剑轮完一圈后，下一次六剑同时出手'],
 taiji:['太极生两仪','太极圈一阴一阳交替：阴圈把敌人吸到身边，阳圈打出双倍伤害'],
 zhemei:['生死不由己','带符的敌人死了，身上的符跳到身边两个敌人身上'],
 bangfa:['天下无狗','转棒的时候，扫到的敌方子弹全被打回去'],
 jiuyin:['移魂大法','每 7 秒迷住身边一个精英或宿敌 2.5 秒，让它找自己人出手'],
 xixing:['吞天','每 6 秒把身边的小怪全吸到脚下，每吸一个打一下、回一点血'],
 anran:['面无人色','生命跌破三成时，全场敌人迟缓 5 秒，黯然掌出得快一倍（20 秒一次）']};
const L5=k=>run&&(run.skills[k]||0)>=5&&run.v59b&&run.v59b[k]==='sig';
function V59S(){const b=battle;return b.v59||(b.v59={n:{},sun:[],lbPrev:[],dash:0});}
{const _fs=fireSkill;fireSkill=function(id,lv,noRe){const cd=_fs.apply(this,arguments);const b=battle,p=player;if(!b||!p||lv<5||!L5(id))return cd;try{const st=V59S();
  if(id==='xianglong'&&cd>.4){st.n.xl=(st.n.xl||0)+1;if(st.n.xl%3===0){const R0=150*S.area;for(let i=0;i<14;i++)setTimeout(()=>{if(battle!==b||b.won)return;const a=i/14*6.28+b.time*.3;
      v57Do('xianglong',5,()=>b.atks.push(A_palm({x:player.x+Math.cos(a)*R0,y:player.y-8+Math.sin(a)*R0,vx:Math.cos(a+1.57)*120,vy:Math.sin(a+1.57)*120,r:44*S.area,dmg:40,knock:380,life:.28})));},i*60);
    addNum(p.x,p.y-60,'飞龙在天',true);shake(3);}}
  if(id==='tanzhi'&&cd>.2){const a0=rand(0,6.28),R0=240;for(let i=0;i<8;i++){const a=a0+i/8*6.28;v57Do('tanzhi',5,()=>b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*R0/.45,vy:Math.sin(a)*R0/.45,r:6,dmg:22,life:.45,pierce:3,col:'#80e0ff'})));
      const ex=p.x+Math.cos(a)*R0,ey=p.y-12+Math.sin(a)*R0;setTimeout(()=>{if(battle!==b||b.won)return;const q=player,ang=Math.atan2(q.y-12-ey,q.x-ex),d=Math.hypot(q.x-ex,q.y-12-ey);
        v57Do('tanzhi',5,()=>b.atks.push(A_bolt({x:ex,y:ey,vx:Math.cos(ang)*d/.45,vy:Math.sin(ang)*d/.45,r:6,dmg:22,life:.45,pierce:3,col:'#c0f4ff'})));},460);}}
  if(id==='liumai'&&!noRe&&cd>.2){st.n.lm=(st.n.lm||0)+1;if(st.n.lm%6===0){addNum(p.x,p.y-60,'六剑齐出',true);for(let i=1;i<6;i++)setTimeout(()=>{if(battle===b&&!b.won)fireSkill('liumai',5,true);},i*60);}}
  if(id==='anran'&&b.time<(st.anT||-1))return cd*.5;
 }catch(err){console.error(err);}return cd;};}
// 合招五重（设计好的那 13 招）：同一招连出两遍
{const _f2=fireSkill2;fireSkill2=function(id,lv){const cd=_f2.apply(this,arguments);try{const F=FUSE[id];if(F&&!F.gen&&lv>=5&&L5(id)&&cd>.45){const b=battle;setTimeout(()=>{if(battle===b&&!b.won)F.cast();},350);}}catch(err){console.error(err);}return cd;};}
// 太极：一阴一阳
let V59TJ2=0;
{const _tp=taijiPulse;taijiPulse=function(lv){const b=battle,p=player;if(lv>=5&&L5('taiji')&&b&&p){const st=V59S();st.tj=!st.tj;
    if(st.tj){const R0=300*S.area;for(const e of b.enemies)if(!e.dead&&!isBig(e)&&!(e.charmT>0)){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<R0&&d>30){e.kbx=(e.kbx||0)-(e.x-p.x)/d*420;e.kby=(e.kby||0)-(e.y-p.y)/d*420;}}
      st.fx=(st.fx||[]);b.v59fx=(b.v59fx||[]);b.v59fx.push({k:'yin',x:p.x,y:p.y,t:0,life:.5,R:R0});return _tp.apply(this,arguments);}
    V59TJ2=1;try{return _tp.apply(this,arguments);}finally{V59TJ2=0;}}
  return _tp.apply(this,arguments);};}
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){if(V59TJ2||(CUR_SK==='taiji'&&battle&&battle._v59y))base*=2;return _de.call(this,e,base,...rest);};}
// 乾坤一掷
{const _av=A_vortex;A_vortex=function(o){const r=_av(o);try{if(o.sk==='qiankun'&&L5('qiankun')){const u=o.u;o.u=dt=>{const alive=u(dt);if(!alive){const b=battle;if(!b)return alive;
      let n=0;for(const e of b.enemies)if(!e.dead&&!isBig(e)&&Math.hypot(e.x-o.x,e.y-o.y)<o.R+20)n++;
      let t=null,bd=640;for(const e of b.enemies){if(e.dead||!isBig(e))continue;const d=Math.hypot(e.x-o.x,e.y-o.y);if(d<bd){bd=d;t=e;}}if(!t)t=nearest(o.x,o.y,520);
      if(t&&n){const a=Math.atan2(t.y-o.y,t.x-o.x);v57Do('qiankun',5,()=>b.atks.push(A_palm({x:o.x,y:o.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:(30+n*3)*S.area,dmg:30+n*16,knock:500,life:1})));addNum(o.x,o.y-30,`乾坤一掷 ×${n}`,true);}}
    return alive;};}}catch(err){console.error(err);}return r;};}
// 一指乾坤
{const _s=v57Seal;v57Seal=function(e,lv){const r=_s.apply(this,arguments);try{if(L5('yiyang')){const b=battle;let c=0;for(const o of b.enemies){if(o.dead||o===e||o.charmT>0)continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d>460||c>=12)continue;c++;
      stun(o,1.4);const a=Math.atan2(o.y-e.y,o.x-e.x);v57Do('yiyang',5,()=>b.atks.push(A_beam({x0:e.x,y0:e.y-10,ang:a,len:d,w:5,dmg:18,col:'#ffe890',core:'#fffbe0',life:.25})));}
    if(c)addNum(e.x,e.y-50,'一指乾坤',true);}}catch(err){console.error(err);}return r;};}
// 生死不由己
{const _k=killEnemy;killEnemy=function(e,noDrop){const fu=e&&!e.dead?(e.fu||0):0;const r=_k.apply(this,arguments);try{if(fu>0&&L5('zhemei')&&battle){const b=battle,used=new Set([e]);for(let i=0;i<2;i++){const o=nearest(e.x,e.y,320,used);if(!o)break;used.add(o);
      o.fu=Math.min(3,(o.fu||0)+fu);(b.v59fx=b.v59fx||[]).push({k:'line',x:e.x,y:e.y,x2:o.x,y2:o.y,t:0,life:.35,c:'154,255,216'});}}}catch(err){console.error(err);}return r;};}
// 蛤蟆倒立
{const _h=hurt;hurt=function(d){const b=battle,p=player;try{if(b&&p&&L5('hama')&&!(p.inv>0)&&!b.won&&b.v57&&b.v57.gas>=4&&b.time>=(b._v59hm||0)){b._v59hm=b.time+6;b.v57.gas=0;p.inv=.6;
    v57Do('hama',5,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:230*S.area,dmg:90,knock:480,delay:0})));puff(p.x,p.y,26,'#a0ff60',300,3,.6);addNum(p.x,p.y-60,'蛤蟆倒立 · 反震',true);shake(6);sfx('palm');return;}}catch(err){console.error(err);}
  return _h.apply(this,arguments);};}
// 每帧：独孤冲刺剑、飞剑出鞘、烈日、洛神、打狗反弹、移魂、吞天、黯然
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);const b=battle,p=player;try{if(!b||!p||!run||b.won||b.paused)return;const st=V59S(),t=b.time;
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
 }catch(err){console.error(err);}};}
// 被移魂的强敌：不朝你走，原地乱转（简单处理：减速并染紫）
{const _de=drawEnemyLo;drawEnemyLo=function(e){const r=_de.apply(this,arguments);try{if(e&&e.v59cf>battle.time&&!e.dead){ctx.save();ctx.strokeStyle='rgba(192,128,255,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y-e.r*.5,e.r+10,0,6.28);ctx.stroke();ctx.restore();e.slowT=Math.max(e.slowT||0,.2);}}catch(_){}return r;};}
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle,p=player;if(!b||!b.v59||!p)return;const st=b.v59;try{ctx.save();
  for(const s of st.sun){const k=s.t/s.life,R0=150*S.area,a=Math.min(1,(1-k)*2);const g=ctx.createRadialGradient(s.x,s.y,4,s.x,s.y,R0);g.addColorStop(0,`rgba(255,230,140,${.55*a})`);g.addColorStop(.5,`rgba(255,150,40,${.25*a})`);g.addColorStop(1,'rgba(255,120,20,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,R0,0,6.28);ctx.fill();ctx.fillStyle=`rgba(255,250,210,${.9*a})`;ctx.beginPath();ctx.arc(s.x,s.y-6,14+Math.sin(b.time*8)*2,0,6.28);ctx.fill();}
  if(st.ghost>b.time){ctx.globalAlpha=.35;ctx.fillStyle='#8ad0ff';ctx.beginPath();ctx.arc(p.x,p.y-14,26,0,6.28);ctx.fill();ctx.globalAlpha=1;}
  for(const f of (b.v59fx||[])){const k=f.t/f.life;if(f.k==='line'){ctx.strokeStyle=`rgba(${f.c},${1-k})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,f.y-10);ctx.lineTo(f.x2,f.y2-10);ctx.stroke();}
    else if(f.k==='ring'){ctx.strokeStyle=`rgba(${f.c},${(1-k)*.8})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(.4+k*.6),0,6.28);ctx.stroke();}
    else if(f.k==='yin'){ctx.strokeStyle=`rgba(160,140,255,${(1-k)*.8})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(1-k*.8),0,6.28);ctx.stroke();}}
  ctx.restore();}catch(_){ctx.restore();}};}
