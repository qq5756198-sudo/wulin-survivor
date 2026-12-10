// ================= v48：宿敌重做 =================
// 每一幕只有一个宿敌（本线两位里抽一位），除第一层外每个战斗层都来，逐层变强（血、出手、招式、天赋）。
// 1 中途闯场；2 赛前下战书（赌约）；5 跨幕恩怨（后一幕的宿敌认识前一幕的）；30 件宿敌遗物，打赢三选一。
const RVF={1:[2,3,4,5,6,7,8,9,10,11,12,13,14],2:[16,17,18,19,20,21,22,23,24],3:[26,27,28,29,30,31,32,33,34]};
function rvLineIdx(a){return (run&&run.line&&run.line[a]!=null)?run.line[a]:((run&&run.route)||0);}
function rvLineRv(a){try{if(a===3)return line3().rv;return (LINES[a][rvLineIdx(a)]||LINES[a][0]).rv;}catch(_){return Object.keys(RIVALS).slice(0,1);}}
function rvWith(fn){if(typeof A3==='function'&&A3()&&run.rv3){const keep=run.rv,pend=run.rvPending;run.rv=run.rv3;try{return fn();}finally{run.rv3=run.rv;run.rv=keep;run.rvPending=pend;}}return fn();}
function rvActPlan(){return (typeof A3==='function'&&A3()&&run.rv3)?run.rv3:run.rv;}
rvPlan=function(){const fl=[...RVF[1],...RVF[2],999];return {id:null,ids:fl.map(()=>null),fl,n:0,done:false,ally:false,mc:{},wc:{},who:{}};};
rv3Plan=function(){const fl=[...RVF[3],999];return {id:null,ids:fl.map(()=>null),fl,n:0,done:false,ally:false,a3:1,mc:{},wc:{},who:{}};};
function rvMeet(v){if(!v||!v.ids)return 0;const id=v.ids[v.n];return (v.mc&&v.mc[id])||0;}
rvDue=function(){const v=run&&run.rv;if(!v||!v.fl)return false;const b=battle;if(!b||b.kind==='boss')return false;const f=gF();if(f<2)return false;
  const idx=v.fl.indexOf(f);if(idx<0)return false;v.seen=v.seen||{};if(v.seen[f])return false;
  v.who=v.who||{};const a=run.act||1;if(!v.who[a]){const L=rvLineRv(a);v.who[a]=pick(L&&L.length?L:Object.keys(RIVALS));}
  v.ids[idx]=v.who[a];v.n=idx;v.id=v.who[a];return true;};
// 什么时候闯场：普通层打到 12–20% 时（异种出来之前）；精英层 6–10 秒
function rvAtOf(b){if(b.rvAt==null)b.rvAt=b.kind==='battle'?Math.max(6,b.dur*rand(.12,.2)):rand(6,10);return b.rvAt;}
function rvArrive(b){return b.time>=rvAtOf(b);}

// ---------- 台词：前倨后恭 ----------
const RVL={
 hi:[['上一层是我大意。这一层，我连热身都省了。','还活着？好，省得我去别的层找你。','今天赌坊买我赢，一赔九。','你那点本事，我已经全记下来了。'],
     ['……我又加练了一整夜。','你的%SK%，我找人陪我拆了三天。','第 %N% 次了。这次换我先出手。','别以为我是来送的。我是来翻盘的。','我的天赋又长了一截。你最好也是。'],
     ['……你还是这么快。我也是。','说实话，每一层我都在等你。','输给你不丢人了。可我还是想赢一次。','来吧。最后这几层，我拿出压箱底的。']],
 lose:[['运气。纯粹是运气。','场地有问题！','……下一层，下一层我一定赢。','我只是没睡好。'],
       ['怎么又……','你到底藏了多少？','我会再回来的。每一层都会。','……我的天赋白长了？'],
       ['……佩服。但下一层，我还来。','你比上一层又强了一点。我也是。','……打得痛快。'] ],
 hero:[['口气不小。打完再说。','你上一层也这么说。','一赔九？我押我自己。','记下来了？那你记得慢了。'],
       ['加练一整夜？我睡了一整夜。','拆了三天？我还有三十天的。','翻盘？先翻过我这座山。','长了一截？那我再长两截。'],
       ['你也不差。下一层见。','每一层我都在。随时来。','压箱底的？拿出来，我看看。']]};
const RV_REL={师兄:(P,F)=>`${P}是我师弟。他${F}。这口气，我替他出。`,债主:(P,F)=>`${P}欠我一船晶石，说打赢你就还。他${F}。账，我只好找你算。`,仇家:(P,F)=>`${P}那个废物，${F}？好，替我出了口气。不过下一个跪的，是你。`};
const RV_FATE={ally:'现在跟在你身后端茶倒水',shame:'在光幕上当众说“地球是三阶最强”',none:'回去以后三天没吃下饭'};
const RV_FATE2={ally:'给我打下手的那个',shame:'当众认输的那个',none:'被我打哭的那个'};
function rvStage(w){return w<=1?0:w<=4?1:2;}
function rvPrev(){const a=run.act||1;if(a<2)return null;const h=run.rvHist||{};return h[a-1]||null;}
function rvRel(){const a=run.act||1;run.rvRelT=run.rvRelT||{};if(!run.rvRelT[a])run.rvRelT[a]=pick(Object.keys(RV_REL));return run.rvRelT[a];}
function rvHi(c,i,top){const v=run.rv,w=(v.wc&&v.wc[v.id])||0,sk=top&&SK[top]?SK[top].n:'招式';let t;
  const P=rvPrev();
  if(i===0&&P&&RIVALS[P.id])t=RV_REL[rvRel()](RIVALS[P.id].n,RV_FATE[P.fate||'none']);
  else if(i===0)t=c.hi[0];
  else if(c.hi[1]!==c.hi[0]&&i%2===0&&i/2<c.hi.length)t=c.hi[i/2];
  else{const L=RVL.hi[rvStage(w)];t=L[(i+w)%L.length];}
  return t.replace('%SK%',sk).replace('%N%',String(i+1));}
function rvLose(c,i){const v=run.rv,w=(v.wc&&v.wc[v.id])||0,P=rvPrev();
  if(i===0&&P&&RIVALS[P.id])return `……难怪${RIVALS[P.id].n}会输。`;
  if(i===0)return c.lose[0];
  if(c.lose[1]!==c.lose[0]&&i%2===0&&i/2<c.lose.length)return c.lose[i/2];
  const L=RVL.lose[rvStage(w)];return L[(i+w)%L.length];}
function rvHero(i){const v=run.rv,w=(v.wc&&v.wc[v.id])||0,P=rvPrev();
  if(i===0&&P&&RIVALS[P.id])return `${RIVALS[P.id].n}？哦，${RV_FATE2[P.fate||'none']}。`;
  if(i===0)return HERO_RV[0];const L=RVL.hero[rvStage(w)];return L[(i+w)%L.length];}

// ---------- 逐层变强：天赋 ----------
const RV_TCAP={1:8,2:10,3:11},RV_T0={1:3,2:5,3:7},TORD='SABC';
function rvTalOk(ks,k){return !ks.includes(k)&&!TBAN.some(([p,q])=>(k===p&&ks.includes(q))||(k===q&&ks.includes(p)));}
function rvEvolve(st,a,m){const ks=st.ks;const up=m%2===1||ks.length>=RV_TCAP[a];
  if(up){const order=ks.map((k,j)=>[j,TORD.indexOf(TAL[k].t)]).filter(x=>x[1]>0).sort((p,q)=>q[1]-p[1]);
    if(order.length){const [j,ti]=order[0],nt=TORD[ti-1];if(!(nt==='S'&&a===1&&m<6)){const pool=shuffle(tByTier(nt).filter(k=>rvTalOk(ks.filter((_,x)=>x!==j),k)));
      if(pool.length){const old=ks[j];ks[j]=pool[0];return `「${TAL[old].n}」进阶成「${TAL[pool[0]].n}」（${nt}）`;}}}}
  if(ks.length<RV_TCAP[a]){const t=a===1?(m>=8?'A':'B'):a===2?'A':(m>=4?'S':'A');const pool=shuffle(tByTier(t).filter(k=>rvTalOk(ks,k)));
    if(pool.length){ks.push(pool[0]);return `新天赋「${TAL[pool[0]].n}」（${t}）`;}}
  return null;}
{const _tp=tPick;tPick=function(e){if(!e||!e.rival||e.b7||!run)return _tp(e);const a=run.act||1,m=e.rvM||0;run.rvT=run.rvT||{};let st=run.rvT[a];
  if(!st||st.id!==e.rvId){const base=_tp(e).sort((p,q)=>TORD.indexOf(TAL[p].t)-TORD.indexOf(TAL[q].t)).slice(0,RV_T0[a]);st=run.rvT[a]={id:e.rvId,ks:base,m:0};}
  const log=[];while(st.m<m){st.m++;const r=rvEvolve(st,a,st.m);if(r)log.push(r);}
  if(log.length)setTimeout(()=>{try{note(`${RIVALS[e.rvId].n}这一层更强了：${log.join('；')}`,'#ff9a72');}catch(_){}},2200);
  return st.ks.slice();};}

// ---------- 逐层变强：血、出手、新招 ----------
const RV_ABX=['ring','orbs','spears','storm','bombs','triple','blink','charge'],RV_ABN={ring:'环爆',orbs:'星珠',spears:'飞矛',storm:'雷暴',bombs:'轰炸',triple:'三连冲',blink:'瞬身',charge:'冲锋'};
{const _rs=rvSpawn;rvSpawn=function(){const b=battle,v=run.rv;b._rvSp=1;try{_rs.apply(this,arguments);}finally{b._rvSp=0;}const e=b.rival;if(!e||e._v48)return;e._v48=1;
  const id=v.id,c=RIVALS[id],a=run.act||1;v.mc=v.mc||{};const m=v.mc[id]||0;v.mc[id]=m+1;(v.seen=v.seen||{})[gF()]=1;e.rvM=m;e.rvId=id;
  e.adm=(e.adm||18)*(1+.045*m);e.dmg*=1+.03*m;e.spd*=1+.012*m;
  run.rvAb=run.rvAb||{};const ax=run.rvAb[a]&&run.rvAb[a].id===id?run.rvAb[a]:(run.rvAb[a]={id,x:[]});let newMove=null;
  while(ax.x.length<Math.floor(m/3)){const pool=RV_ABX.filter(k=>!c.ab.includes(k)&&!ax.x.includes(k));const k=pool.length?pick(pool):pick(RV_ABX);ax.x.push(k);newMove=k;}
  if(ax.x.length)e.cfg={...e.cfg,ab:[...c.ab,...ax.x]};
  e.title=e.name=`宿敌 · ${c.n} · 第${m+1}回`;b.rvBorn=b.time;
  // 闯场
  shake(12);b.flashes.push({x:e.x,y:e.y,r:520,col:c.col||'#ffd23c',life:.35,max:.35});b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:300,life:.5,max:.5,col:'rgba(255,210,60,'});
  b.hype=Math.min(100,(b.hype==null?12:b.hype)+25);msg(`宿敌闯场：${c.n}踩着弹幕杀进来了！`,3,true);
  dm([`【全场】${c.n}闯进来了！`,'【赌坊】重新开盘！','【看台】踩着弹幕下来的！',`【看台】第 ${m+1} 回合！`,`【${(c.civ||'').slice(5)||'外星'}】这层他要翻盘`],4);
  if(m>0)setTimeout(()=>{if(battle===b)note(`${c.n}第 ${m+1} 回来了：血更厚、出手更重${newMove?`，还新练了一招「${RV_ABN[newMove]}」`:''}`,'#ff9a72');},1500);
  if(R('rv_huizhang')){for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-player.x,o.y-player.y)<520){o.slowT=Math.max(o.slowT||0,2);dmgEnemy(o,tPD()*1.5,0,0,0);}healPct(.05);note('闯场锣：一声锣响，小怪全被震住','#ffd23c');}
  if(R('rv_tieyu'))player.dashCd=0;
  const W=b.wg;if(W&&W.k==='ban'&&W.sk)e.banSk=W.sk;if(W){W.t0=b.time;W.hp0=run.hp;W.lost=0;}};}
{const _rd=rvDefeat;rvDefeat=function(e){const b=battle,v=run.rv,id=v.id,c=RIVALS[id],i=v.cur||0;const r=_rd.apply(this,arguments);v.done=false;
  try{v.wc=v.wc||{};v.wc[id]=(v.wc[id]||0)+1;run.rvWins=(run.rvWins||0)+1;run.rvLast={id,act:run.act||1};
    if(R('rv_jinpai'))b.crystals=(b.crystals||0)+40;if(R('rv_baizhang')||R('rv_jixie'))computeStats();
    const W=b.wg;if(W&&W.ok==null){W.ok=true;const g=40+Math.min(i,8)*10;b.crystals=(b.crystals||0)+g+(R('rv_zhan')?80:0);run.rvRelic=(run.rvRelic||0)+1;
      msg('赌约赢了：战利品翻倍！',3,true);setTimeout(()=>{if(battle===b)council(`${c.n}（${c.civ}）`,'……愿赌服输。');},2400);dm(['【赌坊】庄家赔穿了！','【全场】赢了赌约！'],2);}
  }catch(err){console.error(err);}return r;};}
// 打完一场掉的宿敌遗物
const RVR=[];
rvRelicPick=function(after){run.rvRelic=Math.max(0,(run.rvRelic||0)-1);const L=run.rvLast||{},c=RIVALS[L.id]||{n:'宿敌',civ:''};
  let pool=shuffle(RVR.filter(r=>!R(r))).slice(0,3);
  if(pool.length<3){let more=[];try{more=(L.act===3&&typeof relic3Pick==='function')?relic3Pick(3):relicPick3();}catch(_){}for(const r of more)if(pool.length<3&&!pool.includes(r))pool.push(r);}
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">宿 敌 · 战 利 品</div><h2>${esc(c.n)}留下的东西</h2>
    <p class="sub">${esc(c.civ)}的${esc(c.n)}走的时候，身上掉了几件东西。挑一件：</p>
    <div class="cards">${pool.map((r,i)=>cardHtml({i,rar:4,seal:relicSeal(r),name:RELICS[r].n,tag:(RVR.includes(r)?'宿敌遗物 · ':'遗物 · ')+(RELICS[r].lore||''),desc:RELICS[r].d})).join('')||'<p>什么也没剩下。</p>'}</div>
    ${pool.length?'':'<button class="btn" data-i="0">继续</button>'}</div>`,'dim');
  bindCards(el,i=>{if(pool[i])gainRelic(pool[i]);else run.crystals+=80;clearUI();after();});};

// ---------- 2 赛前下战书 ----------
function rvWagerKinds(top){const ks=['fast','hp','nodash'];if(top&&Object.keys(run.skills).filter(k=>k!=='wrench').length>=2)ks.push('ban');return ks;}
function rvWagerText(k,W,c){return {fast:`${W.T} 秒。我闯场之后，你要是 ${W.T} 秒内打不倒我，你身上最值钱的那件东西归我。`,
  hp:'我闯场之后，你只要掉了三成血，就算你输。',nodash:'敢不敢站着跟我打？我在场的时候，你冲刺一次就算输。',
  ban:`你的${W.sk&&SK[W.sk]?SK[W.sk].n:'招'}，今天对我没用。不靠它，你赢得了我？`}[k];}
function rvWagerRule(k,W){return {fast:`他闯场后 ${W.T} 秒内打倒他`,hp:'他在场时掉血不超过三成，并打倒他',nodash:'他在场时不冲刺，并打倒他',ban:`${W.sk&&SK[W.sk]?SK[W.sk].n:'这门武功'}打不动他，用别的打倒他`}[k];}
function rvWagerAsk(b){const v=rvActPlan(),id=v&&v.id,c=RIVALS[id];if(!c)return;const top=rvTopSkill();const k=pick(rvWagerKinds(top));
  const left=Math.floor((b.dur||999)-rvAtOf(b)-3);const W={k,T:Math.max(15,Math.min((run.act||1)===1?40:45,left)),sk:k==='ban'?top:null};b.paused=true;
  const el=setUI(`<div class="panel" style="max-width:880px"><div class="sub" style="letter-spacing:.3em">宿 敌 · 战 书</div><h2>${esc(c.n)}往你脚下扔了一封战书</h2>
    <p>“${esc(rvWagerText(k,W,c))}”</p><p class="sub">${esc(c.civ)}的${esc(c.n)}站在看台上，过一会儿就闯场。这层时间一到他就走人，全场在等你接不接。</p>
    <div class="cards">${cardHtml({i:0,rar:4,seal:sealHtml('接','gold'),name:'接下战书',tag:'赌约：'+rvWagerRule(k,W),desc:`赢了：宿敌战利品翻倍（多挑一件宿敌遗物，晶石翻倍）。输了：他当场拿走你一件遗物${R('rv_dupan')?'（赌坊筹码：改成赔晶石）':''}。`})}
    ${cardHtml({i:1,rar:2,seal:sealHtml('拒','jade'),name:'不接',tag:'不赌',desc:'什么都不押。他照样闯场，只是全场会嘘你一声。'})}</div></div>`,'dim');
  bindCards(el,i=>{clearUI();b.paused=false;player.needRelease=true;
    if(i===0){b.wg=W;note(`接下战书：${rvWagerRule(k,W)}`,'#ffd23c');dm(['【赌坊】接了！开盘！','【全场】有胆！'],2);b.hype=Math.min(100,(b.hype||12)+10);}
    else{b.hype=Math.max(0,(b.hype||12)-10);dm(['【看台】嘘——','【赌坊】没劲'],2);}});}
function rvWagerFail(b,why){const W=b.wg;if(!W||W.ok!=null)return;W.ok=false;const c=RIVALS[(rvActPlan()||{}).id]||{n:'宿敌',civ:''};
  const can=run.relics.filter(r=>!(typeof CQ!=='undefined'&&CQ.includes(r))&&!(typeof QALL!=='undefined'&&QALL.includes(r))&&!RVR.includes(r));
  let what;if(!R('rv_dupan')&&can.length){const r=pick(can);run.relics.splice(run.relics.indexOf(r),1);computeStats();what=`「${RELICS[r].n}」`;}
  else{const g=Math.min(run.crystals||0,60+(run.act||1)*30);run.crystals-=g;what=`${g} 晶石`;}
  msg(`赌约输了（${why}）`,3,true);note(`${c.n}拿走了你的${what}`,'#ff6a6a');council(`${c.n}（${c.civ}）`,`${what}，归我了。下一层，再赌？`);dm(['【赌坊】庄家通吃！','【看台】输了输了'],2);}

// ---------- 每帧 ----------
function v48Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused||!run||state!=='battle')return;const t=b.time||0,e=b.rival,alive=e&&!e.dead;
  if(b.rvWgAsk&&t>.4&&!UI.innerHTML.trim()){b.rvWgAsk=0;rvWagerAsk(b);return;}
  if(b.rvWatch&&!b.rival&&t>2&&t<2.1){b.rvWatch=0;const c=RIVALS[(rvActPlan()||{}).id];if(c)note(`${c.n}在看台上抱着手臂看你打，等时机闯场`,'#ff9a72');}
  const W=b.wg;if(W&&alive&&W.t0!=null&&W.ok==null){if(W.k==='fast'&&t-W.t0>W.T)rvWagerFail(b,'时间到了');if(W.k==='nodash'&&p.dashT>0)rvWagerFail(b,'你冲刺了');if(W.k==='hp'&&W.lost>S.maxHp*.3)rvWagerFail(b,'掉了三成血');}
  if(b.kind==='elite'&&b.dur&&t>=b.dur&&!b.won){const el=b.elite;if(el&&!el.dead){el.dead=true;el.hp=0;puff(el.x,el.y,30,'#aaa',260,4,.6);b.eliteFled=1;msg(`时间到：${(el.cfg&&el.cfg.n)||'精英'}跑了，遗物没拿到`,3,true);}winBattle();}
  if(alive){if(R('rv_tiaoxin'))b.hype=Math.min(100,(b.hype||0)+dt*3);if(R('rv_jiaozhan'))run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.005*dt);
    if(R('rv_kuang')&&e.rage&&!b.rvKuang){b.rvKuang=1;p.inv=Math.max(p.inv,2);b.rvKuangT=t+6;msg('狂吼面具：他发狂，你更狂！',2.4,true);}}
  if(R('rv_leizhen')){b.rvLzT=(b.rvLzT??3)-dt;if(b.rvLzT<=0){const big=b.enemies.filter(o=>!o.dead&&o.big).sort((x,y)=>Math.hypot(x.x-p.x,x.y-p.y)-Math.hypot(y.x-p.x,y.y-p.y))[0];
    if(big){b.rvLzT=7;b.flashes.push({x:big.x,y:big.y,r:160,col:'#80d0ff',life:.25,max:.25});puff(big.x,big.y-20,16,'#bfe8ff',260,3,.4);dmgEnemy(big,tPD()*2.2,0,0,0);}else b.rvLzT=1;}}
  if(R('rv_chaoge')){b.rvCgT=(b.rvCgT??6)-dt;if(b.rvCgT<=0){b.rvCgT=12;b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:240,life:.5,max:.5,col:'rgba(64,224,208,'});
    for(const o of b.enemies)if(!o.dead&&!o.big&&Math.hypot(o.x-p.x,o.y-p.y)<240){const l=Math.hypot(o.x-p.x,o.y-p.y)||1;o.kbx=(o.kbx||0)+(o.x-p.x)/l*600/(o.mass||1);o.kby=(o.kby||0)+(o.y-p.y)/l*600/(o.mass||1);o.slowT=Math.max(o.slowT||0,2);}}}
  if(p.dashT>0&&!b.rvDashing){b.rvDashing=1;if(R('rv_tieyu'))try{tnCone(240,.55,1.3,'#e0b060');}catch(_){}}else if(p.dashT<=0)b.rvDashing=0;}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{v48Upd(dt);}catch(err){console.error(err);}};}

// ---------- 进场：要不要下战书；宿敌要来就先让他在看台上露个脸 ----------
{const _sb=startBattle;startBattle=function(kind){
  if(kind==='boss'&&run&&rvKneelNeed())return rvKneel(()=>_sb.call(this,kind));
  const r=_sb.apply(this,arguments);const b=battle;
  try{if(b&&kind!=='boss'&&rvWith(()=>rvDue())){b.rvDueF=1;b.rvWatch=1;const v=rvActPlan(),m=(v.mc&&v.mc[v.id])||0;if(m>=1&&Math.random()<.55)b.rvWgAsk=1;}
    if(b&&R('rv_yuxing'))healPct(.1);}catch(err){console.error(err);}return r;};}
// 这层结束时宿敌还站着：他走人，直接进下一层（赌约算输）
{const _w=winBattle;winBattle=function(){const b=battle;try{if(b&&!b.won&&b.kind!=='boss'&&run){const e=b.rival;
    if(e&&!e.dead&&!b.rvWin){const c=RIVALS[e.rvId]||{n:'宿敌'};b.rvWin=1;e.dead=true;e.hp=0;puff(e.x,e.y,30,'#aaa',260,4,.6);
      council(c.n,pick(['时间到了。这层算你运气好。','今天先到这儿。下一层，再算！','别走！……算了，下一层我等你。']));note(`${c.n}没打完就走了，这次没有宿敌战利品`,'#ff9a72');if(b.wg)rvWagerFail(b,'时间到了');}}}catch(err){console.error(err);}
  return _w.apply(this,arguments);};}
// 提前过关：本层精英（精英擂台的精英、普通层的场景异种）和宿敌都打倒，才马上进下一层，另有通关奖励
function rvEarlyCheck(b){if(!b||b.won||b.kind==='boss'||!b.dur||b.time>=b.dur)return;const tg=b.kind==='elite'?b.elite:b.champ;
  const eOk=tg&&tg.dead&&!b.eliteFled,rOk=!b.rvDueF||b.rvBeat;
  if(!eOk&&!rOk)return;
  if(!(eOk&&rOk)){const k=eOk?'e':'r';if(!b['ehint'+k]){b['ehint'+k]=1;setTimeout(()=>{if(battle===b&&!b.won)note(eOk?(b.rival?'精英倒了，再打倒宿敌就能提前过关':'精英倒了，宿敌马上闯场，打倒他就能提前过关'):(tg?`宿敌倒了，再打倒${b.kind==='elite'?'精英':'异种'}就能提前过关`:`宿敌倒了，等${b.kind==='elite'?'精英':'异种'}出来打倒它就能提前过关`),'#ffd23c');},1600);}return;}
  const rem=Math.max(0,b.dur-b.time),g=Math.round(30+rem*2);b.crystals=(b.crystals||0)+g;healPct(.1);b.earlyWin=1;b.earlyOk=1;
  setTimeout(()=>{if(battle===b)msg(`提前过关！通关奖励 +${g} 晶石，回复 10% 生命`,3.2,true);},300);dm(['【全场】这么快？！','【赌坊】提前收盘！'],2);
  try{winBattle();}catch(err){console.error(err);}}
{const _k=killEnemy;killEnemy=function(e,noDrop){const b=battle,was=e&&e.dead;const tg=b&&e&&!was&&!noDrop&&!b.won&&((e===b.elite&&b.kind==='elite')||(e===b.champ&&b.kind==='battle'));
  const r=_k.apply(this,arguments);if(tg)try{rvEarlyCheck(b);}catch(err){console.error(err);}return r;};}
{const _rd=rvDefeat;rvDefeat=function(e){const b=battle;const r=_rd.apply(this,arguments);try{if(b){b.rvBeat=1;rvEarlyCheck(b);}}catch(err){console.error(err);}return r;};}
// 精英擂台：精英倒了但宿敌还没打倒，这层不结束（时间到了照常结束）
{const _w=winBattle;winBattle=function(){const b=battle;if(b&&!b.won&&b.kind==='elite'&&!b.earlyOk&&b.dur&&b.time<b.dur&&b.rvDueF&&!b.rvBeat)return;return _w.apply(this,arguments);};}
// 精英层限时；精英超时跑掉就按普通层结算（没有精英遗物）
{const _sb2=startBattle;startBattle=function(kind){const r=_sb2.apply(this,arguments);const b=battle;try{if(b&&kind==='elite'&&b.kind==='elite'){b.dur=Math.round(60+DF(b.floor)*2.5);
  setTimeout(()=>{if(battle===b)note(`限时 ${b.dur} 秒：打倒精英提前过关，超时它会跑`,'#ffd23c');},1500);}}catch(err){console.error(err);}return r;};}
{const _eb=endBattle;endBattle=function(){const b=battle;if(b&&b.kind==='elite'&&b.eliteFled)b.kind='battle';return _eb.apply(this,arguments);};}
{const _sc=spawnChamp;spawnChamp=function(){const r=_sc.apply(this,arguments);const b=battle;if(b&&b.champ&&!b.champ._v48n){b.champ._v48n=1;setTimeout(()=>{if(battle===b)note('打死异种：掉宝箱，还能提前过关','#ffd23c');},1200);}return r;};}

// ---------- 5 打服：每一幕首领战前，宿敌来认输 ----------
function rvKneelNeed(){const a=run.act||1;run.rvKn=run.rvKn||{};if(run.rvKn[a])return false;const v=rvActPlan();if(!v||!v.who||!v.who[a])return false;
  const id=v.who[a],w=(v.wc&&v.wc[id])||0;return w>=(a===1?3:2);}
function rvKneel(after){const a=run.act||1,v=rvActPlan(),id=v.who[a],c=RIVALS[id],w=v.wc[id]||0;run.rvKn[a]=1;
  const both=R('rv_fu');run.rvHist=run.rvHist||{};run.rvHist[a]={id,fate:'none'};
  const el=setUI(`<div class="panel" style="max-width:880px"><div class="sub" style="letter-spacing:.3em">宿 敌 · 打 服</div><h2>${esc(c.n)}跪在擂台入口</h2>
   <p>首领战之前，${esc(c.civ)}的${esc(c.n)}拦在门口，单膝跪下：“${w} 回了。我服。”全场的光幕都对准了这里。${both?'<br>（降书：两样都要）':''}</p>
   <div class="cards">${cardHtml({i:0,rar:4,seal:sealHtml('收','gold'),name:'收他当帮手',tag:'以后每场战斗他替你打',desc:`${c.n}从此跟着你，每场战斗都在你身边出手（换掉原来的帮手）。`})}
   ${cardHtml({i:1,rar:3,seal:sealHtml('辱','jade'),name:'当众羞辱',tag:'换一笔大奖励',desc:'让他当着全场说一遍“地球是三阶里最强的”。得 150 晶石和一件随机遗物。'})}</div></div>`,'dim');
  bindCards(el,i=>{clearUI();const main=run.rv;
    if(i===0||both){main.ally=true;main.allyId=id;run.rvHist[a].fate='ally';}
    if(i===1||both){run.crystals+=150;if(run.q)run.q.shame=1;try{gainRelic();}catch(_){}if(i===1)run.rvHist[a].fate='shame';}
    after();
    setTimeout(()=>{try{council(c.n,run.rvHist[a].fate==='ally'?'……行。跟着你，至少不会无聊。':'……地球……是三阶里……最强的。');}catch(_){}},600);});}
// 某一幕没打服（赢得太少）也记一笔，下一幕的宿敌照样提他
for(const nm of ['startAct2','startAct3']){const f=window[nm];if(typeof f!=='function')continue;window[nm]=function(){try{if(run){const a=nm==='startAct2'?1:2,v=a===2&&run.rv?run.rv:run.rv;run.rvHist=run.rvHist||{};
  if(!run.rvHist[a]&&v&&v.who&&v.who[a])run.rvHist[a]={id:v.who[a],fate:'none'};}}catch(_){}return f.apply(this,arguments);};}

// ---------- 30 件宿敌遗物（只从宿敌身上掉） ----------
Object.assign(RELICS,{
 rv_zhan:{n:'血书战帖',ic:'帖',d:'赢下宿敌的赌约时，额外 +80 晶石',lore:'帖子是用他自己的血写的。写得很用力。'},
 rv_dupan:{n:'赌坊筹码',ic:'筹',d:'输了宿敌的赌约时，他只能拿走晶石，拿不走遗物',lore:'赌坊老板塞给你的。“输了算我的。”'},
 rv_jiaoyin:{n:'宿敌的脚印',ic:'印',d:'宿敌闯场后 5 秒内，你的所有伤害 +40%',lore:'擂台上被他踩出来的一个坑。你记住了他落地的那一拍。'},
 rv_bianzi:{n:'败者的鞭痕',ic:'鞭',d:'对宿敌的伤害 +20%',lore:'他回去以后挨的家法。你看着就疼，他看着就恨。'},
 rv_liehen:{n:'裂开的护心镜',ic:'镜',d:'护甲 +1；对宿敌伤害 +10%',lore:'你一拳打裂的。他说回去要镶金边挂起来。'},
 rv_xuezhai:{n:'血债簿',ic:'簿',d:'本局每击败宿敌一次，你的伤害永久 +2%（最多 +30%）',lore:'一页一页，记的都是他欠你的。'},
 rv_huizhang:{n:'闯场锣',ic:'锣',d:'宿敌闯场时，锣声震住身边的小怪：受伤并减速 2 秒，你回复 5% 生命',lore:'他每次闯场都要敲。现在归你敲。'},
 rv_tiaoxin:{n:'挑衅旗',ic:'旗',d:'宿敌在场时，观众气氛持续上涨',lore:'旗上写着“三阶滚出大会”。倒过来插，全场笑翻。'},
 rv_suijing:{n:'碎掉的瞄具',ic:'瞄',d:'宿敌在场时，你的攻击有 15% 几率按暴击伤害结算',lore:'他靠它锁定你十七次。第十八次，它碎了。'},
 rv_duanjian:{n:'断剑',ic:'断',d:'宿敌血越少，你对他的伤害越高（最多 +40%）',lore:'半截剑身还插在擂台上，另半截在你手里。'},
 rv_jiaozhan:{n:'鏖战绷带',ic:'绷',d:'宿敌在场时，每秒回复 0.5% 生命',lore:'他缠在拳头上的。打了那么多回，上面也有你的血。'},
 rv_kuang:{n:'狂吼面具',ic:'吼',d:'宿敌发狂时，你无敌 2 秒，之后 6 秒伤害 +30%',lore:'他发狂时戴的。你戴上，比他更狂。'},
 rv_jinpai:{n:'冠军奖牌',ic:'牌',d:'晶石获取 +10%；每击败宿敌一次额外 +40 晶石',lore:'他上一届拿的。背面刻着“无敌”。'},
 rv_baizhang:{n:'败将名帖',ic:'名',d:'本局每击败宿敌一次，生命上限 +4（最多 +60）',lore:'每输一次，他就往上面添一个名字。全是他自己的。'},
 rv_yeshi:{n:'夜视目镜',ic:'目',d:'宿敌的偷袭伤不到你；宿敌闯场时冲刺立刻转好',lore:'他埋伏你用的。现在他从哪儿来，你都看得见。'},
 rv_fu:{n:'降书',ic:'降',d:'每幕打服宿敌时，收他当帮手和当众羞辱的奖励都拿',lore:'他亲手写的降书。字写得比战帖工整多了。'},
 rv_leizhen:{n:'雷鸣族的雷针',ic:'雷',d:'每 7 秒，一道雷劈向最近的大怪（精英、宿敌、首领）',lore:'霆冲枪尖上拆下来的。插在发髻里，自己会找人劈。'},
 rv_chaoge:{n:'潮汐族的潮歌',ic:'潮',d:'每 12 秒涌出一圈潮水，推开身边的小怪并减速 2 秒',lore:'贝壳里录着澜音的歌。放出来，水就来了。'},
 rv_tieyu:{n:'铁羽族的羽刃',ic:'羽',d:'每次冲刺，向前甩出一扇羽刃伤害敌人',lore:'鹰隼掉下来的翎羽，边缘比刀还快。'},
 rv_xueguan:{n:'血蛭族的吸管',ic:'吸',d:'打大怪时有几率回复 1% 生命（每秒最多一次）',lore:'妲茵喝血用的。你拿来喝他们的。'},
 rv_yingdou:{n:'影族的斗篷',ic:'篷',d:'受伤后无敌 1 秒（每 8 秒一次）',lore:'夜枭的斗篷。挨了一下，人就不见了。'},
 rv_rongxin:{n:'熔核族的锤芯',ic:'芯',d:'每命中 25 次，在目标身上炸开一圈熔岩',lore:'锻罗锤子里的那颗心。还是烫的。'},
 rv_lingshi:{n:'灵能族的读心石',ic:'心',d:'每 15 秒预判一次：下一次受到的伤害无效',lore:'茵读心用的石头。现在它读的是敌人的心。'},
 rv_jiapian:{n:'岩甲族的甲片',ic:'甲',d:'护甲 +2',lore:'穆迦那身甲上掉下来的一片。扛过恒星炮。'},
 rv_xinghuo:{n:'星焰族的剑穗',ic:'穗',d:'暴击伤害 +25%',lore:'赤霄剑上的穗子，一甩就是一道火。'},
 rv_guangyu:{n:'光翼族的光羽',ic:'光',d:'移动速度 +8%，拾取范围 +30%',lore:'伊瑟拉翅膀上的一根。拿在手里，脚底发轻。'},
 rv_jixie:{n:'机械族的样本芯片',ic:'芯',d:'本局每击败宿敌一次，武功冷却 -2%（最多 -16%）',lore:'卡隆采集你的数据用的。现在反过来采集它们。'},
 rv_xuling:{n:'虚灵族的折痕',ic:'折',d:'冲刺的无敌时间 +0.3 秒',lore:'从空间褶子里撕下来的一角。藏一个人，刚刚好。'},
 rv_yuxing:{n:'育形族的新皮',ic:'皮',d:'每场战斗开始时回复 10% 生命',lore:'蜕换下来的皮。贴在伤口上，长得比原来还结实。'},
 rv_yuanheng:{n:'渊衡族的法槌',ic:'槌',d:'对生命高于 50% 的大怪伤害 +25%',lore:'钧的法槌缩小了九十九圈。敲下去照样响。'}});
RVR.push(...Object.keys(RELICS).filter(k=>k.startsWith('rv_')));
{const _ru=relicUnlocked;relicUnlocked=function(r){if(RVR.includes(r))return false;return _ru(r);};}
{const _gr=gainRelic;gainRelic=function(id){if(!id&&run){const pool=Object.keys(RELICS).filter(r=>!R(r)&&relicUnlocked(r)&&r!=='beiming'&&!(typeof CQ!=='undefined'&&CQ.includes(r))&&!RVR.includes(r)&&!(typeof QALL!=='undefined'&&QALL.includes(r))&&(A3()||!RELICS3.includes(r)));
  if(pool.length)id=pick(pool);else{run.crystals+=60;return null;}}return _gr(id);};}
{const _cs=computeStats;computeStats=function(){_cs.apply(this,arguments);if(!run)return;const w=run.rvWins||0;
  if(R('rv_jiapian'))S.armor+=2;if(R('rv_liehen'))S.armor+=1;if(R('rv_xinghuo'))S.critMul+=.25;if(R('rv_guangyu')){S.speed*=1.08;S.magnet*=1.3;}
  if(R('rv_xuling'))S.dashInv=(S.dashInv||0)+.3;if(R('rv_jixie'))S.cd=Math.max(.4,S.cd*(1-Math.min(.16,.02*w)));
  if(R('rv_baizhang'))S.maxHp+=Math.min(60,4*w);if(R('rv_jinpai'))S.crystalMul*=1.1;};}
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){try{const b=battle;if(b&&e&&!e.dead&&run){const t=b.time||0,isRv=e===b.rival||!!e.rvId;let m=1;
  if(isRv&&e.banSk&&CUR_SK===e.banSk){if(!e._banN||t-e._banN>1){e._banN=t;addNum(e.x,e.y-50,'无效',false);}return _de.call(this,e,0,...rest);}
  if(isRv&&R('rv_bianzi'))m*=1.2;if(isRv&&R('rv_liehen'))m*=1.1;if(isRv&&R('rv_duanjian'))m*=1+.4*(1-e.hp/e.maxHp);
  if(R('rv_jiaoyin')&&b.rvBorn!=null&&t-b.rvBorn<5)m*=1.4;if(R('rv_xuezhai'))m*=1+Math.min(.3,.02*(run.rvWins||0));
  if(R('rv_yuanheng')&&e.big&&e.hp>e.maxHp*.5)m*=1.25;if(R('rv_kuang')&&b.rvKuangT>t)m*=1.3;
  if(R('rv_suijing')&&b.rival&&!b.rival.dead&&Math.random()<.15)m*=S.critMul;
  if(R('rv_xueguan')&&e.big&&Math.random()<.12&&t-(b.rvXgT||-9)>1){b.rvXgT=t;run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.01);}
  if(R('rv_rongxin')&&!b._rvRx){b.rvRxN=(b.rvRxN||0)+1;if(b.rvRxN>=25){b.rvRxN=0;b._rvRx=1;try{b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:140,life:.4,max:.4,col:'rgba(255,128,48,'});
    for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<140)dmgEnemy(o,tPD()*1.2,o.x-e.x,o.y-e.y,200);}finally{b._rvRx=0;}}}
  base*=m;}}catch(_){}return _de.call(this,e,base,...rest);};}
{const _h=hurt;hurt=function(d){const b=battle,p=player;try{if(b&&!b.won&&run&&!(p.inv>0)){
  if(b._rvSp&&R('rv_yeshi')){addNum(p.x,p.y-30,'看穿',false);return;}
  if(R('rv_lingshi')&&(b.time||0)>=(b.rvLsT||0)){b.rvLsT=(b.time||0)+15;p.inv=Math.max(p.inv,.3);addNum(p.x,p.y-30,'读心',false);return;}}}catch(_){}
  const hp0=run.hp,r=_h.apply(this,arguments);try{if(b&&run.hp<hp0){const W=b.wg;if(W&&W.k==='hp'&&W.t0!=null&&b.rival&&!b.rival.dead)W.lost=(W.lost||0)+(hp0-run.hp);
    if(R('rv_yingdou')&&(b.time||0)>=(b.rvYdT||0)&&run.hp>0){b.rvYdT=(b.time||0)+8;p.inv=Math.max(p.inv,1);}}}catch(_){}return r;};}
// 六阶遗物不够三件时，用普通外星遗物补齐
{const _r3=relic3Pick;relic3Pick=function(n){const a=_r3(n);if(a.length>=n||!run||!run.rv3)return a;try{for(const r of relicPick3())if(a.length<n&&!a.includes(r))a.push(r);}catch(_){}return a;};}
