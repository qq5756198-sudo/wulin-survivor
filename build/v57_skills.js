// ================= v57：武功趣味改造（18 条：每门一条新规则 + 合璧连锁 + 五重三选一绝式） =================
var V57A=null;
function V57S(){const b=battle;return b.v57||(b.v57={still:0,gas:0,heat:0,lb:[],lbD:0,lm:0,fx:[],fP:false,hamaT:0});}
function v57Do(id,lv,fn){return withSk(id,lv,()=>withLvm(lvMul(lv),fn));}
const V57FOES=()=>battle.enemies.filter(e=>!e.dead&&!(e.charmT>0));
const V57PAS={yunv:1,jiuyang:1,lingbo:1,taiji:1};
const LMN=['少商剑','商阳剑','中冲剑','关冲剑','少冲剑','少泽剑'];
const LMD=['一道巨剑气，贯穿一整排','连发两轮','每道剑气各追一个敌人','剑气数量翻倍，扇面更宽','剑气带破甲 +20%','剑气之外回血，其他武功冷却 -0.6 秒'];
function v57Seg(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l2;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));}

// ---------- 新规则说明（接在卡牌的【状态】后面） ----------
const V57D={
  xianglong:{1:'站定 1 秒蓄力，下一掌化龙：更大、穿透、伤害 ×1.8',5:'五重 · 亢龙有悔：蓄满时连出三掌，再把敌人吸到一处炸开'},
  dugu:{1:'破招：强敌放招后 2.5 秒内被剑砍中，招式被打断、剑气反弹',3:'三重：出剑时斩落身边的敌方子弹',5:'五重 · 破气式：打断强敌后它硬直 2 秒，下一招推迟'},
  tanzhi:{1:'专挑血最少的敌人；弹死后石子跳向下一个（最多 3 跳）',5:'五重：打中被定住的敌人会碎裂，碎片再弹三颗'},
  hama:{1:'鼓气：越久没挨打，气越足（最多伤害 ×1.8）；挨打就泄气',3:'鼓满 8 秒：下一口吐出大毒浪，范围 ×1.6'},
  yunv:{1:'剑影：身后跟着一道剑影，你和剑影之间的剑线割伤敌人、叠寒气',5:'五重 · 冰墙：剑线挡下穿过的敌方子弹'},
  qiankun:{1:'挪移：漩涡吸走的敌方子弹，结束时原样反射回去'},
  jiuyang:{1:'热度：身边敌人越多升温越快，满了全身爆一圈纯阳火并回 6% 血；离开敌人会降温',3:'热度越高，气场伤害越高'},
  lingbo:{1:'步法印：跑动留下 8 个印，踩满连成卦阵，阵里敌人迷乱并受伤',3:'三重：卦阵更大',5:'五重：卦阵伤害 ×1.5'},
  yiyang:{1:'点穴：同一个强敌被点满 7 下，封住它一个天赋 5 秒（没天赋就点中死穴，受伤 +30%）',3:'三重：点满 6 下',5:'五重：点满 5 下，封 7 秒'},
  liumai:{1:'六剑轮换：少商贯穿、商阳连发、中冲追踪、关冲广扇、少冲破甲、少泽回气'},
  taiji:{1:'借力：贴身的小怪被自动摔出去，撞到别的敌人一起受伤',5:'五重：首领、精英贴身也会被借力定住 1 秒，受伤 ×3'},
  zhemei:{1:'种符：抓中的敌人身上留符（最多 3 道）；攒满 12 个、或每 5 秒（至少 4 个），全部自动引爆，同时引爆越多越痛',3:'三重：引爆时有机会把小兵化为己用'},
  bangfa:{1:'绊字诀：横扫后敌人站不稳',3:'三重 · 挑字诀：被扫中的小怪被挑飞，落地砸伤身边敌人',5:'五重 · 转字诀：每次出棒，棒子绕身狂转 2.5 秒'},
  jiuyin:{1:'白骨军：三重起，抓死的小兵会爬起来替你打',3:'三重：每爪顺手再抓一个身边小兵；抓死的小兵变傀儡（同时最多 3 个），傀儡死时爆一团血雾',5:'五重：同时最多 8 个傀儡'},
  xixing:{1:'吸取：被吸过的精英、宿敌、首领死时，永久吸走它一点力道、气血或身法（本局有效）；吸死 25 个小兵也涨一点',5:'五重：吸得更多'},
  anran:{1:'越惨越强：血越少掌力越大（最多约 ×3）',3:'三重：血越少出掌越快；血量低于四成时掌风带恐惧，吓跑身边小怪'}};
{const _st=stTxt;stTxt=function(k,lv){let s=_st(k,lv);const d=V57D[k];if(d){const n=lv+1;const t=d[n]||(lv===0?d[1]:null);if(t)s+=`\n【新】${t}`;}return s;};}

// ---------- 五重绝式 ----------
const V57ULT={
  ji:{n:'疾',d:k=>V57PAS[k]?'伤害 +25%':'出招冷却 -28%'},
  zhong:{n:'重',d:k=>V57PAS[k]?'伤害 +35%，打中的敌人减速':'伤害 +60%，出招冷却 +30%，打中震一下'},
  lian:{n:'连',d:k=>V57PAS[k]?'打中时 15% 再打一次':'每次出招 35% 立刻再出一次'},
  shi:{n:'噬',d:k=>'每次打中回 0.3 点血（每秒最多回 6 点）'},
  po:{n:'破',d:k=>'打中的敌人受伤 +15%，持续 3 秒'}};
const V57UN={xianglong:['龙战于野','飞龙在天','神龙摆尾','震惊百里','见龙在田'],dugu:['无招胜有招','破剑式','总诀式','破刀式','破气式'],tanzhi:['弹无虚发','指通玄','碧海潮生','落英','石破天惊'],
  hama:['逆练','蛤蟆吞天','鼓荡','毒发攻心','倒立'],yunv:['素心','玉女双剑','冰魄','古墓寒玉','心有灵犀'],qiankun:['第七层','挪移万物','借力打力','移花接玉','乾坤一掷'],
  jiuyang:['纯阳','烈日','金刚不坏','九阳回转','生生不息'],lingbo:['逍遥','御风','步步生莲','洛神','神行'],yiyang:['先天功','一指乾坤','南帝','点苍','金刚指'],
  liumai:['六剑齐出','无形剑气','剑气纵横','天龙','大理'],taiji:['四两拨千斤','云手','揽雀尾','太极生两仪','以柔克刚'],zhemei:['灵鹫','天山折梅','生死不由己','万符','逍遥'],
  bangfa:['天下无狗','缠字诀','转字诀','封字诀','打狗棍'],jiuyin:['白骨爪','摧心掌','九阴白骨','移魂大法','易筋'],xixing:['北冥','化功','吞天','吸干','星宿'],anran:['魂断','心惊肉跳','倒行逆施','拖泥带水','面无人色']};
{const _gs=gainSkill;gainSkill=function(id,silent){const r=_gs.apply(this,arguments);try{if(r>=5&&SK[id]&&SK[id].max>=5&&id!=='wrench'){run.v57u=run.v57u||{};if(!run.v57u[id]){run.v57q=run.v57q||[];if(!run.v57q.includes(id))run.v57q.push(id);}}}catch(err){console.error(err);}return r;};}
function v57UltPanel(id){const b=battle;b.paused=true;const s=SK[id],ks=shuffle(Object.keys(V57ULT)).slice(0,3),nm=V57UN[id]||[];
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">五 重 大 成 · 绝 式 三 选 一</div><h2>${esc(s.n)}</h2><p class="sysv">练到五重，这门武功可以走一条自己的路。选了就定下，本局不能改。</p>
    <div class="cards">${ks.map((k,i)=>cardHtml({i,rar:4,seal:sealHtml(s.ic,'gold'),name:`绝式「${V57ULT[k].n}」· ${nm[i]||s.n}`,tag:`${s.n} · 五重绝式`,desc:V57ULT[k].d(id)})).join('')}</div></div>`,'dim');
  bindCards(el,i=>{run.v57u[id]=ks[i];run.v57q=(run.v57q||[]).filter(x=>x!==id);sfx('lv');note(`${s.n} · 绝式「${V57ULT[ks[i]].n}」`,'#ffd36a');resume();});}

// ---------- 出招：改写或加料 ----------
{const _fs=fireSkill;fireSkill=function(id,lv,noRe){const b=battle,p=player;if(!b||!p)return _fs(id,lv);const st=V57S();let cd;
  try{
  if(id==='xianglong'&&st.still>=1){st.still=0;const a=aimDir(500),c={x:p.x+Math.cos(a)*280,y:p.y+Math.sin(a)*280};
    v57Do(id,lv,()=>{setPose('palm',a,.35);const sz=(26+lv*3)*S.area*1.9,dmg=(24+lv*11+(lv>=5?25:0))*1.8;
      const shoot=dl=>setTimeout(()=>{if(battle!==b||b.won)return;b.atks.push(A_palm({x:p.x+Math.cos(a)*16,y:p.y-8+Math.sin(a)*16,vx:Math.cos(a)*520,vy:Math.sin(a)*520,r:sz,dmg,knock:420,life:1.1}));sfx('palm');shake(5);},dl);
      shoot(0);if(lv>=5){shoot(170);shoot(340);setTimeout(()=>{if(battle!==b||b.won)return;for(const e of V57FOES())if(!isBig(e)&&Math.hypot(e.x-c.x,e.y-c.y)<260){e.x+=(c.x-e.x)*.75;e.y+=(c.y-e.y)*.75;}
        b.atks.push(A_ring({x:c.x,y:c.y,R:150*S.area,dmg:(30+lv*10)*1.6,knock:380,delay:0}));st.fx.push({k:'ring',x:c.x,y:c.y,t:0,life:.5,R:170*S.area,c:'255,200,70'});},800);}});
    addNum(p.x,p.y-64,lv>=5?'亢龙有悔':'化龙',true);cd=2.5-lv*.2;}
  else if(id==='hama'){const g=Math.min(st.gas,8),K=1+g/10,full=g>=8,R0=(105+lv*18)*S.area*(lv>=5?1.2:1)*(full?1.6:1);
    if(!nearest(p.x,p.y,(120+lv*20)*S.area*1.2*(full?1.5:1)))cd=.3;
    else{v57Do(id,lv,()=>{setPose('toad',p.fxT<0?Math.PI:0,lv>=3?.25:.38);b.atks.push(A_ring({x:p.x,y:p.y,R:R0,dmg:(20+lv*9+(lv>=4?15:0))*K*(full?1.3:1),knock:lv>=5?520:330,delay:lv>=3?.2:.32}));});
      if(full){st.gas=0;addNum(p.x,p.y-64,'蛤蟆吞天',true);shake(7);st.fx.push({k:'ring',x:p.x,y:p.y,t:0,life:.6,R:R0,c:'120,230,90'});}cd=3.7-lv*.25;}}
  else if(id==='tanzhi'){const n=(lv>=5?3:lv>=3?2:1)+S.proj,cand=V57FOES().filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<420).sort((x,y)=>x.hp-y.hp).slice(0,n);
    if(!cand.length)cd=.15;else{v57Do(id,lv,()=>{for(const e of cand){const a=Math.atan2(e.y-(p.y-12),e.x-p.x)+rand(-.03,.03);b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*680,vy:Math.sin(a)*680,r:5+(lv>=4?1.5:0),dmg:9+lv*4,life:.8,pierce:lv>=5?1:0,col:'#7fffd0'}));}setPose('flick',Math.atan2(cand[0].y-p.y,cand[0].x-p.x),.14);});cd=.72-lv*.07;}}
  else if(id==='liumai'){const e0=nearest(p.x,p.y,480);if(!e0)cd=.3;else{const i=st.lm%6;st.lm=(i+1)%6;const n=[0,3,4,4,5,6][lv],a0=Math.atan2(e0.y-p.y,e0.x-p.x),dm=10+lv*4+(lv>=3?5:0);
    v57Do(id,lv,()=>{const Q=(a,o)=>{const q=A_qi(Object.assign({x:p.x+Math.cos(a)*14,y:p.y-12+Math.sin(a)*14,vx:Math.cos(a)*720,vy:Math.sin(a)*720,dmg:dm,pierce:1,life:.75},o||{}));b.atks.push(q);return q;};
      const fan=(m,sp,o)=>{for(let j=0;j<m;j++)Q(a0+(j-(m-1)/2)*sp,o);};
      if(i===0){const q=Q(a0,{dmg:dm*n*.85,pierce:99,life:1.1});q.lr=26;}
      else if(i===1){fan(n,.2,{dmg:dm*.62});setTimeout(()=>{if(battle===b&&!b.won)fan(n,.2,{dmg:dm*.62});},130);}
      else if(i===2){const ts=V57FOES().sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y)).slice(0,n);for(const t of ts)Q(Math.atan2(t.y-(p.y-12),t.x-p.x),{life:.9});}
      else if(i===3)fan(n*2,.3,{dmg:dm*.62});
      else if(i===4)fan(n,.2,{v57brk:1,dmg:dm*1.1});
      else{fan(n,.2);run.hp=Math.min(S.maxHp,run.hp+2+lv);for(const k in b.skillT)if(k!=='liumai')b.skillT[k]-=.6;}
      setPose('flick',a0,.16);sfx('slash');});
    addNum(p.x,p.y-64,LMN[i],false);cd=lv>=5?1.0:1.55-lv*.08;}}
  else{
    if(id==='dugu'&&lv>=3){let c=0;const R0=125*S.area;for(const bl of b.ebul)if(!bl.own&&bl.life>0&&Math.hypot(bl.x-p.x,bl.y-p.y)<R0){bl.life=0;c++;puff(bl.x,bl.y,4,'#cfe8ff',90,2,.25);}if(c)addNum(p.x,p.y-60,'破箭',false);}
    cd=_fs(id,lv);
    if(id==='jiuyin'&&lv>=3&&cd>.4){const t=V57FOES().filter(e=>!isBig(e)&&Math.hypot(e.x-p.x,e.y-p.y)<320).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y))[0];
      if(t)v57Do('jiuyin',lv,()=>{dmgEnemy(t,(30+lv*12)*.8*lvMul(lv),t.x-p.x,t.y-p.y,60);fxSpr('claw',t.x,t.y-10,1.4,22,t.x<p.x);b.atks.push(A_line({e:t,col:'#c080ff',w:3,life:.25}));});}
    if(id==='anran'){const low=1-run.hp/S.maxHp;if(lv>=3&&cd>.4)cd*=1-low*.4;
      if(run.hp<S.maxHp*.4&&cd>.4){for(const e of V57FOES())if(!isBig(e)&&Math.hypot(e.x-p.x,e.y-p.y)<260)fear(e,2);st.fx.push({k:'ring',x:p.x,y:p.y,t:0,life:.6,R:260,c:'60,20,80'});}}}
  }catch(err){console.error(err);if(cd==null)cd=_fs(id,lv);}
  // 五重绝式
  const u=run.v57u&&run.v57u[id];
  if(u&&cd>.4){if(u==='ji')cd*=.72;else if(u==='zhong')cd*=1.3;else if(u==='lian'&&!noRe&&Math.random()<.35)setTimeout(()=>{if(battle===b&&!b.won)fireSkill(id,lv,true);},250);}
  return cd;};}

// ---------- 乾坤：记下吸走的子弹，结束时反射 ----------
{const _av=A_vortex;A_vortex=function(o){const r=_av(o);try{if(o.sk==='qiankun'){const u=o.u,lv=o.slv||1;o.abs=0;
  o.u=dt=>{const b=battle;for(const bl of b.ebul){if(bl.own||bl.life<=0)continue;if(Math.hypot(bl.x-o.x,bl.y-o.y)<o.R||Math.hypot(bl.x-player.x,bl.y-player.y)<70)o.abs++;}
    const k=u(dt);if(!k&&!o.v57done){o.v57done=1;const n=Math.min(o.abs,24);if(n>0){v57Do('qiankun',lv,()=>{for(let i=0;i<n;i++){const t=pick(V57FOES());const a=t?Math.atan2(t.y-o.y,t.x-o.x)+rand(-.25,.25):i/n*6.28;
        b.atks.push(A_bolt({x:o.x,y:o.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:6,dmg:14+lv*5,life:1,pierce:1,col:'#c9a0ff'}));}});
      addNum(o.x,o.y-30,`挪移 · 奉还 ×${n}`,true);sfx('palm');}}return k;};}}catch(err){console.error(err);}return r;};}

// ---------- 独孤九剑：给强敌的招式打上主人，便于破招 ----------
{const _vc=v55Cast;v55Cast=function(e){const b=battle;b.v55=b.v55||[];const n0=b.v55.length;const out=_vc.apply(this,arguments);try{for(let i=n0;i<b.v55.length;i++)b.v55[i].own=e;e.v57CastT=b.time;e.v57Int=0;}catch(err){}return out;};}
function v57Break(e,lv){const b=battle,p=player;e.v57Int=1;const n0=(b.v55||[]).length;b.v55=(b.v55||[]).filter(h=>h.own!==e);b.v55q=(b.v55q||[]).filter(q=>q.e!==e);
  if(e.v55Gold>0)e.v55Gold=.01,e.v55GoldN=0;if(e.v55Rage>0)e.v55Rage=.01;e.v54Hold=lv>=5?2:0;if(lv>=5&&e.v55T!=null)e.v55T+=3;
  msg(lv>=5?'独孤九剑 · 破气式！招式被打断':'独孤九剑 · 破招！招式被打断',1.8,true);sfx('boom');shake(5);if(b.slowT!=null)b.slowT=Math.max(b.slowT||0,.25);
  st0().fx.push({k:'ring',x:e.x,y:e.y,t:0,life:.5,R:(e.r||30)*3,c:'200,230,255'});
  v57Do('dugu',lv,()=>{const ts=V57FOES().filter(o=>o!==e).sort((x,y)=>Math.hypot(x.x-e.x,x.y-e.y)-Math.hypot(y.x-e.x,y.y-e.y)).slice(0,3);
    for(const t of ts.length?ts:[e]){const a=Math.atan2(t.y-e.y,t.x-e.x);b.atks.push(A_bolt({x:e.x,y:e.y,vx:Math.cos(a)*700,vy:Math.sin(a)*700,r:6,dmg:(15+lv*6)*1.5,life:.8,pierce:2,col:'#cfe8ff'}));}});}
const st0=()=>V57S();

// ---------- 伤害：各门的新规则、合璧连锁、绝式 ----------
const V57CH=[['碎冰','六脉、弹指、一阳、独孤打中被冻住的敌人，冰碎溅伤身边'],['冰火','九阳灼烧打在冻住的敌人身上，伤害 ×2'],['毒火','又中毒又着火的敌人死时炸开'],
  ['掌风入涡','降龙、黯然的掌力打进乾坤漩涡里的敌人，伤害 ×1.5'],['血债','独孤、九阴打在流血 5 层以上的敌人身上，伤害 ×1.3'],['借力引符','太极摔出去的敌人身上有生死符，当场引爆并把符传给撞到的敌人']];
const V57CHK={'碎冰':[['liumai','yunv'],['tanzhi','yunv'],['yiyang','yunv'],['dugu','yunv']],'冰火':[['jiuyang','yunv']],'毒火':[['hama','jiuyang'],['zhemei','jiuyang']],'掌风入涡':[['xianglong','qiankun'],['anran','qiankun']],'血债':[['dugu','jiuyin']],'借力引符':[['taiji','zhemei']]};
function v57Chain(fn){const o=CUR_SK,ol=CUR_LV;CUR_SK='chain';CUR_LV=0;try{fn();}finally{CUR_SK=o;CUR_LV=ol;}}
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){const b=battle;if(!b||!e||e.dead||e.charmT>0)return _de.call(this,e,base,...rest);
  const k=typeof CUR_SK==='string'?CUR_SK:null,lv=CUR_LV||1;if(!k||k==='chain')return _de.call(this,e,base,...rest);const st=V57S();
  try{
  if(k==='hama'){}
  else if(k==='jiuyang'){base*=1+Math.min(st.heat,7)/(lv>=3?12:18);if(e.frozenT>0){base*=2;e.frozenT=0;e.stunT=0;puff(e.x,e.y-10,6,'#ffb070',120,3,.3);}}
  else if(k==='anran'){const low=1-run.hp/S.maxHp;base*=1+low*.8;}
  else if(k==='xixing')e.xxT=b.time+3;
  else if(k==='zhemei')e.fu=Math.min(3,(e.fu||0)+1);
  else if(k==='dugu'){if(isBig(e)&&e.v57CastT!=null&&b.time-e.v57CastT<2.5&&!e.v57Int)v57Break(e,lv);if(e.bl>=5)base*=1.3;}
  else if(k==='jiuyin'){e.jyT=b.time+4;if(e.bl>=5)base*=1.3;}
  else if(k==='yiyang'&&isBig(e)){const need=lv>=5?5:lv>=3?6:7;e.yyN=(e.yyN||0)+1;if(e.yyN>=need){e.yyN=0;v57Seal(e,lv);}else if(e.yyN>=need-2)addNum(e.x,e.y-(e.r||20)-20,`穴 ${e.yyN}/${need}`,false);}
  else if(k==='tanzhi'&&lv>=5&&e.stunT>0&&!(e.tzSh>b.time)){e.tzSh=b.time+1;const d=base*.5;setTimeout(()=>{if(battle!==b)return;v57Do('tanzhi',lv,()=>{for(let i=0;i<3;i++){const a=rand(0,6.28);b.atks.push(A_bolt({x:e.x,y:e.y,vx:Math.cos(a)*560,vy:Math.sin(a)*560,r:4,dmg:d/lvMul(lv),life:.5,pierce:0,col:'#bfffe8',bn:3}));}});},0);}
  else if(k==='liumai'&&V57A&&V57A.v57brk)vuln(e,.2,4,.5);
  if((k==='xianglong'||k==='anran')&&(b.v57vx||[]).some(o=>o.t<o.life&&Math.hypot(e.x-o.x,e.y-o.y)<o.R+e.r))base*=1.5;
  if((k==='liumai'||k==='tanzhi'||k==='yiyang'||k==='dugu')&&e.frozenT>0&&!(e.v57Sh>b.time)){e.v57Sh=b.time+1.5;const d=base*.8,x=e.x,y=e.y;st.fx.push({k:'ring',x,y,t:0,life:.35,R:80,c:'190,240,255'});puff(x,y-8,10,'#d8f6ff',180,3,.4);
    v57Chain(()=>{for(const o of V57FOES())if(o!==e&&Math.hypot(o.x-x,o.y-y)<80+o.r)_de(o,d,o.x-x,o.y-y,90);});}
  // 绝式
  const u=run.v57u&&run.v57u[k];
  if(u){if(u==='ji'&&V57PAS[k])base*=1.25;else if(u==='zhong'){base*=V57PAS[k]?1.35:1.6;if(V57PAS[k])e.slowT=Math.max(e.slowT||0,1);else if(!isBig(e))stun(e,.25);}
    else if(u==='shi'){const t=Math.floor(b.time);if(st.shT!==t){st.shT=t;st.shN=0;}if(st.shN<6){st.shN+=.3;run.hp=Math.min(S.maxHp,run.hp+.3);}}
    else if(u==='po')vuln(e,.15,3,.15);
    else if(u==='lian'&&V57PAS[k]&&Math.random()<.15){const r=_de.call(this,e,base,...rest);if(e.dead)return r;}}
  }catch(err){console.error(err);}
  return _de.call(this,e,base,...rest);};}

function v57Seal(e,lv){const b=battle,dur=lv>=5?7:5;const ks=(e.tal||[]).filter(t=>!(e.tBroke&&e.tBroke[t]));
  if(ks.length){const t=pick(ks);e.tBroke=e.tBroke||{};e.tBroke[t]=1;(b.v57seal=b.v57seal||[]).push({e,t,until:b.time+dur});msg(`一阳指 · 封住了「${(TAL[t]&&TAL[t].n)||'天赋'}」${dur} 秒`,1.8,true);}
  else{vuln(e,.3,dur,.3);msg('一阳指 · 点中死穴，受伤 +30%',1.6,true);}
  sfx('hit');st0().fx.push({k:'ring',x:e.x,y:e.y,t:0,life:.5,R:(e.r||30)*2.5,c:'255,216,96'});}

// ---------- 击杀：弹指跳弹、白骨军、吸星、毒火 ----------
{const _ke=killEnemy;killEnemy=function(e){const b=battle;if(!b||!e||e.dead)return _ke.apply(this,arguments);const k=CUR_SK,lv=CUR_LV||1,x=e.x,y=e.y,wasPup=!!e.jyPup,big=isBig(e),xx=e.xxT>b.time,pf=e.poT>0&&e.buT>0;
  const jyK=e.jyT>b.time;const r=_ke.apply(this,arguments);
  try{const st=V57S();
    if(k==='tanzhi'&&V57A&&V57A.kind==='bolt'&&(V57A.bn||0)<3){const t=V57FOES().filter(o=>o!==e&&Math.hypot(o.x-x,o.y-y)<320).sort((p1,p2)=>p1.hp-p2.hp)[0];
      if(t){const a=Math.atan2(t.y-y,t.x-x);b.atks.push(A_bolt({x,y,vx:Math.cos(a)*700,vy:Math.sin(a)*700,r:V57A.r||5,dmg:V57A.dmg,life:.7,pierce:0,col:'#7fffd0',bn:(V57A.bn||0)+1}));}}
    if(wasPup){puff(x,y-8,14,'#c02030',160,3,.5);st.fx.push({k:'ring',x,y,t:0,life:.4,R:90,c:'200,30,50'});const jl=L('jiuyin')||1;for(const o of V57FOES())if(Math.hypot(o.x-x,o.y-y)<90+o.r)bleed(o,3,5*lvMul(jl),9);}
    const jl0=L('jiuyin');if(jyK&&jl0>=3&&!big&&!e.puppet&&e.dead){const n=b.enemies.filter(o=>!o.dead&&o.jyPup&&o.charmT>0).length;if(n<(jl0>=5?8:3)){raisePuppet(e);e.jyPup=1;}}
    else if(k==='jiuyin'&&lv>=5&&e.puppet&&!e.dead)e.jyPup=1;
    if(pf){puff(x,y-8,16,'#ff9a30',200,4,.5);st.fx.push({k:'ring',x,y,t:0,life:.4,R:100,c:'255,150,50'});const d=(20+DF(b.floor)*3);v57Chain(()=>{for(const o of V57FOES())if(Math.hypot(o.x-x,o.y-y)<100+o.r)dmgEnemy(o,d,o.x-x,o.y-y,120);});}
    if(L('xixing')&&xx){run.xx=run.xx||{d:0,h:0,s:0,n:0};const xl=L('xixing'),m=xl>=5?1.5:1;
      if(big){const r3=Math.floor(rand(0,3));if(r3===0&&run.xx.d<.6){run.xx.d+=.03*m;note(`吸星大法 · 吸走它的力道：伤害 +${Math.round(3*m)}%（本局已 +${Math.round(run.xx.d*100)}%）`,'#b08aff');}
        else if(r3===1||run.xx.d>=.6){run.xx.h+=Math.round(12*m);note(`吸星大法 · 吸走它的气血：生命上限 +${Math.round(12*m)}`,'#b08aff');}else{run.xx.s+=.025*m;note(`吸星大法 · 吸走它的身法：移速 +${(2.5*m).toFixed(1)}%`,'#b08aff');}computeStats();}
      else{run.xx.n++;if(run.xx.n%25===0){run.xx.h+=3;run.xx.d=Math.min(.6,run.xx.d+.005);computeStats();addNum(player.x,player.y-60,'吸星 · 涨了',false);}}}
  }catch(err){console.error(err);}return r;};}
{const _cs=computeStats;computeStats=function(){const r=_cs.apply(this,arguments);try{const x=run&&run.xx;if(x){S.dmg*=1+x.d;S.maxHp+=x.h;S.speed*=1+x.s;}}catch(err){}return r;};}
{const _h=hurt;hurt=function(){const h0=run?run.hp:0;const r=_h.apply(this,arguments);try{if(battle&&battle.v57&&run.hp<h0-.01){if(battle.v57.gas>=3&&L('hama'))addNum(player.x,player.y-56,'泄气',false);battle.v57.gas=0;}}catch(err){}return r;};}

// ---------- 生死符引爆 ----------
function v57Fu(auto){const b=battle,lv=L('zhemei');if(!lv)return 0;const list=V57FOES().filter(e=>e.fu>0);const N=list.length;if(!N)return 0;const mult=1+Math.min(N,25)*.06;
  v57Do('zhemei',lv,()=>{for(const e of list){const f=e.fu;e.fu=0;const big=isBig(e);v57Chain(()=>dmgEnemy(e,(14+lv*6)*lvMul(lv)*f*mult,0,0,0));puff(e.x,e.y-14,6,'#bfe8ff',120,3,.35);
    if(lv>=3&&!big&&!e.dead&&Math.random()<Math.min(.5,.1+N*.015))charm(e,5,1);}});
  msg(`生死符 · 齐发 ×${N}`,1.4,true);sfx('boom');shake(Math.min(8,3+N/4));return N;}

// ---------- 每帧 ----------
function v57Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused||!run||state!=='battle'||!p)return;const st=V57S(),t=b.time;
  if(run.v57q&&run.v57q.length&&!UI.querySelector('.panel')){v57UltPanel(run.v57q[0]);return;}
  const sp=Math.hypot(p.vx||0,p.vy||0);
  st.still=sp<25?st.still+dt:0;
  if(L('hama'))st.gas=Math.min(8,st.gas+dt);
  // F 键：引爆生死符
  
  if(L('zhemei')){let c=0;for(const e of b.enemies)if(!e.dead&&e.fu>0&&!(e.charmT>0))c++;st.fuT=(st.fuT||0)+dt;if(c>=12||(c>=4&&st.fuT>=5)){st.fuT=0;v57Fu(true);}}
  // 玉女剑影
  const yl=L('yunv');if(yl){if(st.ysx==null){st.ysx=p.x;st.ysy=p.y;}const D=110*S.area;let tx,ty;
    if(sp>30){tx=p.x-p.vx/sp*D;ty=p.y-p.vy/sp*D;}else{const a=t*.9;tx=p.x+Math.cos(a)*D;ty=p.y+Math.sin(a)*D*.8;}
    const k=Math.min(1,dt*4);st.ysx+=(tx-st.ysx)*k;st.ysy+=(ty-st.ysy)*k;
    for(const e of b.enemies){if(e.dead||e.charmT>0||e.ysCd>t)continue;if(v57Seg(e.x,e.y,p.x,p.y-6,st.ysx,st.ysy)<e.r+8){e.ysCd=t+.45;CUR_SK='yunv';CUR_LV=yl;try{dmgEnemy(e,(5+yl*2.5)*lvMul(yl),0,0,30);}finally{CUR_SK=null;}}}
    if(yl>=5)for(const bl of b.ebul)if(!bl.own&&bl.life>0&&v57Seg(bl.x,bl.y,p.x,p.y-6,st.ysx,st.ysy)<10){bl.life=0;puff(bl.x,bl.y,3,'#d8f6ff',60,2,.25);}}
  else st.ysx=null;
  // 九阳热度
  const jl=L('jiuyang');if(jl){const R0=(55+jl*9)*S.area*1.4;let c=0;for(const e of b.enemies)if(!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-p.x,e.y-p.y)<R0+e.r)c++;
    st.heat=c>=3?st.heat+dt*(1+Math.min(c,12)/12):Math.max(0,st.heat-dt*.6);
    if(st.heat>=7){st.heat=0;v57Do('jiuyang',jl,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:170*S.area,dmg:30+jl*12,knock:300,delay:0})));run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.06);addNum(p.x,p.y-64,'纯阳爆发',true);st.fx.push({k:'ring',x:p.x,y:p.y,t:0,life:.5,R:170*S.area,c:'255,160,60'});}}
  // 凌波步法印
  const ll=L('lingbo');if(ll){st.lbD+=sp*dt;st.lb=st.lb.filter(m=>t-m.t<8);if(st.lbD>=85){st.lbD=0;st.lb.push({x:p.x,y:p.y+20,t});
    if(st.lb.length>=8){const cx=st.lb.reduce((s,m)=>s+m.x,0)/8,cy=st.lb.reduce((s,m)=>s+m.y,0)/8;let R0=0;for(const m of st.lb)R0=Math.max(R0,Math.hypot(m.x-cx,m.y-cy));R0=Math.max(130,Math.min(340,R0+40))*(ll>=3?1.15:1);
      v57Do('lingbo',ll,()=>{for(const e of V57FOES())if(Math.hypot(e.x-cx,e.y-cy)<R0+e.r){dmgEnemy(e,(18+ll*8)*(ll>=5?1.5:1),0,0,0);confuse(e,2);}});
      st.fx.push({k:'bagua',x:cx,y:cy,t:0,life:.8,R:R0});st.lb=[];addNum(p.x,p.y-64,'卦阵',true);sfx('palm');}}}
  // 太极借力
  const tl=L('taiji');if(tl){let n=0;for(const e of b.enemies){if(e.dead||e.charmT>0||n>=3)continue;const big=isBig(e);if(big&&tl<5)continue;if(e.tjCd>t)continue;if(Math.hypot(e.x-p.x,e.y-p.y)>e.r+30)continue;
      e.tjCd=t+(big?4:1.2);n++;const kx=e.x-p.x,ky=e.y-p.y;v57Do('taiji',tl,()=>dmgEnemy(e,(8+tl*4)*(big?3:1),kx,ky,big?0:650));
      if(big){e.v54Hold=1;addNum(e.x,e.y-(e.r||30)-20,'借力',true);}else e.tjFly=t+.45;
      if(e.fu>0&&L('zhemei')){const zl=L('zhemei');v57Do('zhemei',zl,()=>v57Chain(()=>dmgEnemy(e,(14+zl*6)*e.fu*1.3,0,0,0)));e.fu=0;e.tjFu=1;}
      st.fx.push({k:'ring',x:e.x,y:e.y,t:0,life:.3,R:50,c:'232,224,255'});}
    for(const e of b.enemies){if(!(e.tjFly>t)||e.dead)continue;for(const o of b.enemies){if(o===e||o.dead||o.charmT>0||o.tjHit>t)continue;if(Math.hypot(o.x-e.x,o.y-e.y)<o.r+e.r){o.tjHit=t+.5;v57Do('taiji',tl,()=>dmgEnemy(o,6+tl*3,o.x-e.x,o.y-e.y,260));if(e.tjFu){o.fu=Math.min(3,(o.fu||0)+1);}}}}}
  // 打狗棒：挑飞落地、转字诀
  const bl=L('bangfa');if(bl){for(const e of b.enemies){if(!e.bfUp||e.bfUp>t)continue;e.bfUp=0;if(e.dead)continue;puff(e.x,e.y+10,8,'#8a7a5a',120,3,.35);
      v57Do('bangfa',bl,()=>{for(const o of V57FOES())if(o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<60+o.r){dmgEnemy(o,6+bl*3,o.x-e.x,o.y-e.y,120);}});}
    if(st.bfSpin>t){st.bfA=(st.bfA||0)+dt*10;const R0=100*S.area,tx=p.x+Math.cos(st.bfA)*R0,ty=p.y-6+Math.sin(st.bfA)*R0*.85;
      for(const e of b.enemies){if(e.dead||e.charmT>0||e.bfCd>t)continue;if(v57Seg(e.x,e.y,p.x,p.y-6,tx,ty)<e.r+10){e.bfCd=t+.35;v57Do('bangfa',bl,()=>dmgEnemy(e,8+bl*3,e.x-p.x,e.y-p.y,220));}}}}
  // 一阳指：封印到时
  if(b.v57seal&&b.v57seal.length)b.v57seal=b.v57seal.filter(s=>{if(t<s.until&&!s.e.dead)return true;if(s.e.tBroke)delete s.e.tBroke[s.t];return false;});
  if(b.v57vx)b.v57vx=b.v57vx.filter(o=>o.t<o.life);
  st.fx=st.fx.filter(x=>(x.t+=dt)<x.life);
  // 合璧连锁提示：第一次凑齐时说一次
  run.v57chSeen=run.v57chSeen||{};for(const [nm,pairs] of Object.entries(V57CHK)){if(run.v57chSeen[nm])continue;if(pairs.some(([a,c])=>L(a)&&L(c))){run.v57chSeen[nm]=1;const d=V57CH.find(x=>x[0]===nm);note(`合璧连锁「${nm}」：${d[1]}`,'#ffd36a');break;}}
  // 第一次学到新规则的提示
  run.v57tip=run.v57tip||{};for(const k of ['xianglong','hama','zhemei','lingbo','liumai','yiyang','dugu','xixing']){if(!L(k)||run.v57tip[k])continue;run.v57tip[k]=1;
    const tip={xianglong:'降龙：站定 1 秒，下一掌化龙',hama:'蛤蟆功：别挨打，气越鼓越狠',zhemei:'生死符：中符的敌人会一起自动引爆',lingbo:'凌波微步：跑满 8 个步法印成卦阵',liumai:'六脉神剑：六剑轮换出手',yiyang:'一阳指：点满一个强敌，封它的天赋',dugu:'独孤九剑：强敌放招时砍它，能破招',xixing:'吸星大法：吸过的强敌死了，永久吸走它一点本事'}[k];note(tip,'#9fe8ff');break;}}
// 打狗棒：被扫中的小怪挑飞（三重），出棒时转字诀（五重）
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){if(e&&!e.dead&&CUR_SK==='bangfa'&&(CUR_LV||0)>=3&&!isBig(e)&&!e.bfUp&&battle&&!(e.charmT>0)&&V57A&&V57A.kind==='slash')e.bfUp=battle.time+.55;return _de.call(this,e,base,...rest);};}
{const _fs=fireSkill;fireSkill=function(id,lv,noRe){const cd=_fs.apply(this,arguments);try{if(id==='bangfa'&&lv>=5&&cd>.4&&battle)V57S().bfSpin=battle.time+2.5;}catch(err){}return cd;};}
{const _ub=updateBattle;updateBattle=function(dt){const r=_ub.apply(this,arguments);try{v57Upd(dt);}catch(err){console.error(err);}return r;};}

// ---------- 画 ----------
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle,p=player;if(!b||!b.v57||!p)return;const st=b.v57,t=b.time||0;
  ctx.save();ctx.globalCompositeOperation='source-over';try{
  if(L('xianglong')&&st.still>=1){ctx.globalAlpha=.55+.3*Math.sin(t*10);ctx.strokeStyle='#ffc840';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y+18,34,12,0,0,6.28);ctx.stroke();ctx.globalAlpha=.25;ctx.fillStyle='#ffd870';ctx.beginPath();ctx.ellipse(p.x,p.y+18,34,12,0,0,6.28);ctx.fill();}
  if(L('hama')&&st.gas>1){const g=Math.min(st.gas,8),r=4+g*1.6;ctx.globalAlpha=g>=8?.85+.15*Math.sin(t*14):.55;ctx.fillStyle=g>=8?'#9cff60':'#6ac04a';ctx.beginPath();ctx.arc(p.x+16,p.y-68,r,0,6.28);ctx.fill();ctx.globalAlpha=.8;ctx.fillStyle='#e8ffd8';ctx.beginPath();ctx.arc(p.x+16-r*.35,p.y-68-r*.35,r*.25,0,6.28);ctx.fill();}
  if(L('yunv')&&st.ysx!=null){ctx.globalAlpha=.35;ctx.strokeStyle=L('yunv')>=5?'#e8fbff':'#a8e8ff';ctx.lineWidth=L('yunv')>=5?5:3;ctx.beginPath();ctx.moveTo(p.x,p.y-6);ctx.lineTo(st.ysx,st.ysy);ctx.stroke();
    ctx.globalAlpha=.9;ctx.save();ctx.translate(st.ysx,st.ysy);ctx.rotate(t*6);ctx.fillStyle='#dff6ff';ctx.fillRect(-2,-14,4,28);ctx.fillStyle='#8fd8ff';ctx.fillRect(-6,6,12,3);ctx.restore();}
  if(L('jiuyang')&&st.heat>.3){const k=Math.min(1,st.heat/7);ctx.globalAlpha=.25+.4*k;ctx.strokeStyle=k>.85?'#ffe070':'#ff8a30';ctx.lineWidth=2+4*k;ctx.beginPath();ctx.arc(p.x,p.y-4,26,-1.57,-1.57+6.28*k);ctx.stroke();}
  if(st.lb.length){ctx.globalAlpha=.6;ctx.strokeStyle='#a8f0ff';ctx.lineWidth=2;ctx.beginPath();st.lb.forEach((m,i)=>i?ctx.lineTo(m.x,m.y):ctx.moveTo(m.x,m.y));ctx.stroke();
    for(const m of st.lb){ctx.globalAlpha=.7*(1-(t-m.t)/8);ctx.fillStyle='#c8f8ff';ctx.beginPath();ctx.ellipse(m.x,m.y,9,4,0,0,6.28);ctx.fill();}}
  if(L('zhemei')){ctx.globalAlpha=.9;for(const e of b.enemies){if(e.dead||!(e.fu>0)||e.charmT>0)continue;for(let i=0;i<e.fu;i++){ctx.fillStyle='#e8f6ff';ctx.fillRect(e.x-7+i*6,e.y-(e.r||14)-22,4,9);ctx.fillStyle='#4aa8ff';ctx.fillRect(e.x-7+i*6,e.y-(e.r||14)-19,4,2);}}}
  if(st.bfSpin>t){const R0=100*S.area,a=st.bfA||0;ctx.globalAlpha=.85;ctx.strokeStyle='#8be070';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y-6);ctx.lineTo(p.x+Math.cos(a)*R0,p.y-6+Math.sin(a)*R0*.85);ctx.stroke();
    ctx.globalAlpha=.2;ctx.beginPath();ctx.ellipse(p.x,p.y-6,R0,R0*.85,0,0,6.28);ctx.stroke();}
  if(L('anran')&&run.hp<S.maxHp*.4){ctx.globalAlpha=.25+.1*Math.sin(t*5);ctx.fillStyle='#2a0a3a';ctx.beginPath();ctx.ellipse(p.x,p.y,48,30,0,0,6.28);ctx.fill();}
  for(const f of st.fx){const k=f.t/f.life;if(f.k==='ring'){ctx.globalAlpha=(1-k)*.8;ctx.strokeStyle=`rgba(${f.c},1)`;ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.R*(.3+.7*k),0,6.28);ctx.stroke();}
    else if(f.k==='bagua'){ctx.globalAlpha=(1-k)*.85;ctx.strokeStyle='#a8f0ff';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=8;i++){const a=i/8*6.28+k;const x=f.x+Math.cos(a)*f.R,y=f.y+Math.sin(a)*f.R*.75;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
      ctx.globalAlpha=(1-k)*.18;ctx.fillStyle='#a8f0ff';ctx.fill();ctx.globalAlpha=(1-k)*.8;ctx.beginPath();ctx.arc(f.x,f.y,f.R*.2,0,6.28);ctx.stroke();}}
  }catch(err){}ctx.restore();};}

// ---------- 被操控的敌人整只染青（生死符、乾坤挪移、白骨傀儡等都算），一眼看出是你的兵 ----------
var V57TINT=0;
function cyanOf(s,i){if(!s._cy)s._cy=[];if(!s.fr[i])i=0;return s._cy[i]||(s._cy[i]=tint(s.fr[i],'#35f0d2'));}
{const _sp=drawSpr;drawSpr=function(g,s,i,x,y,flip,sc,img){_sp.apply(this,arguments);if(!V57TINT||img||!s||!s.fr)return;try{const n=s.n||s.fr.length,k=(((Math.floor(i)||0)%n)+n)%n;const a=g.globalAlpha;g.globalAlpha=a*(.5+.12*Math.sin((battle?battle.time:0)*6));_sp.call(this,g,s,k,x,y,flip,sc,cyanOf(s,k));g.globalAlpha=a;}catch(err){}};}
{const _de=drawEnemyLo;drawEnemyLo=function(e){if(e&&e.charmT>0&&!e.dead){V57TINT=1;try{return _de.apply(this,arguments);}finally{V57TINT=0;}}return _de.apply(this,arguments);};}
