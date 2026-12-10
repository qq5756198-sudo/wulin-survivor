// ================= v28：生死符替换天山折梅手；偷天换日改为「武功暴涨」 =================
// ---- 生死符（沿用 zhemei 这个编号，存档、遗物、连招自动对上） ----
Object.assign(SK.zhemei,{n:'生死符',ic:'符',k:'内功',from:'虚竹 · 天山童姥',
  d:['弹出一枚生死符。中符的小兵听你号令，替你打 2.5 秒（同时最多 2 个）','两枚符，号令 3.5 秒（最多 3 个）','三重 · 符毒发作：号令结束时，中符的小兵当场爆开，炸伤身边的敌人','三枚符，被号令的小兵冲得更快、打得更狠（最多 5 个）','生死符大成：四枚符，号令 7 秒；精英首领中符会中毒破甲；你的兵打死的敌人 35% 也被种上符']});
ST_D.zhemei=[null,'号令：中符的小兵替你打 2.5 秒，最多 2 个','号令 3.5 秒，最多 3 个','三重 · 发作：号令结束时爆开，炸伤身边敌人','号令的小兵更快更狠，最多 5 个','五重：精英首领中符会中毒破甲；被你的兵打死的敌人 35% 也被种上符'];
if(typeof MORPH!=='undefined'&&MORPH.zhemei)MORPH.zhemei=['虚竹','#96ffd2','生死符 · 号令群豪'];
if(typeof STYLE_FOR!=='undefined'&&STYLE_FOR.shehun&&!STYLE_FOR.shehun.includes('zhemei'))STYLE_FOR.shehun.push('zhemei');
const SS_N=[0,1,2,2,3,4],SS_CAP=[0,2,3,4,5,7],SS_T=[0,2.5,3.5,4.5,5.5,7],SS_P=[0,.6,.8,1,1.35,1.6],SS_CD=[0,3.2,2.9,2.6,2.3,2.0];
function ssCount(){let n=0;for(const e of battle.enemies)if(!e.dead&&e.charmT>0&&e.ssC)n++;return n;}
function shengsiCast(lv){const b=battle,p=player,used=new Set(),n=SS_N[lv]+(lv>=3?0:0);let any=false;
  for(let i=0;i<n;i++){let e=null,bd=460*460;
    for(const o of b.enemies){if(o.dead||o.charmT>0||used.has(o))continue;if(isBig(o)&&lv<5)continue;const d=(o.x-p.x)**2+(o.y-p.y)**2;if(d<bd){bd=d;e=o;}}
    if(!e)e=nearest(p.x,p.y,460,used);if(!e)break;used.add(e);any=true;
    const a=Math.atan2(e.y-(p.y-12),e.x-p.x);
    b.atks.push(A_qi({x:p.x+Math.cos(a)*12,y:p.y-12+Math.sin(a)*12,vx:Math.cos(a)*620,vy:Math.sin(a)*620,dmg:1,pierce:0,life:.8}));}
  if(any){setPose('flick',aimDir(460),.16);sfx('slash');}
  return any?SS_CD[lv]:.4;}
{const _f2=fireSkill2;fireSkill2=function(id,lv){if(id==='zhemei')return shengsiCast(lv);return _f2(id,lv);};}
{const _a=applySt;applySt=function(e,sk,lv){if(sk!=='zhemei')return _a(e,sk,lv);const P=lvMul(lv);
  chill(e,0);
  if(isBig(e)){rawDmg(e,(6+lv*4)*P*S.dmg,"#bfefff");if(lv>=5){poison(e,6*P,3,false);vuln(e,.15,3,.15);}return;}
  if(e.dead||e.charmT>0)return;
  if(ssCount()>=SS_CAP[lv]){poison(e,3*P,3,false);return;}
  if(charm(e,SS_T[lv],SS_P[lv])){e.ssC=1;if(lv>=3)e.shBoom=1;if(lv>=4)e.ssFast=1;if(lv>=5)e.ssRaise=1;
    addNum(e.x,e.y-30,'生死符',true);puff(e.x,e.y-8,10,'#bfefff',160,3,.4);
    if(!run.ssSeen){run.ssSeen=1;setTimeout(()=>{if(battle)dm(['【赤鳞】那只虫子怎么倒戈了？','【五阶】他在指挥我们的兵？','【禾星】大哥连怪都能收编！'],3);},300);}}};}
function ssRaise(e,t){if(t.dead&&e.ssRaise&&ssCount()<10&&!t.puppet&&!t.big&&Math.random()<.35){raisePuppet(t);t.ssC=1;t.shBoom=1;}}

// ---- 偷天换日：不再变身。点一下，已学的全部武功暴涨 8 秒 ----
const ULT_CD=60,ULT_DUR=8;function ultDur(){return ULT_DUR+(run&&run.relics&&run.relics.includes('r_lvzhu')?3:0);}
function ultNeed0(){let lv=0;try{lv=(metaGet().lv||{}).ult||0;}catch(_){}return Math.round(100*(1-.15*lv));}
function ultK(){const b=battle;if(!b)return 0;return Math.min(1,(b.ult||0)/(run.ultNeed||100),(run.ultClock||0)/ULT_CD);}
function ultReady(){const b=battle;return !!b&&!b.surge&&ultK()>=1;}
function ultLabel(){const b=battle,need=run.ultNeed||100;
  if(b.surge)return [`偷天换日 · 武功暴涨 ${Math.max(0,ultDur()-b.surge.t).toFixed(1)} 秒`,'#ffe08a'];
  if(ultK()>=1)return ['按 E · 偷天换日！','#ffe08a'];
  const kn=Math.min(need,b.ult||0),cl=Math.max(0,Math.ceil(ULT_CD-(run.ultClock||0)));
  return [`偷天换日 · 斩杀 ${Math.floor(kn)}/${need}`+(cl>0?` · 运气 ${cl} 秒`:''),'#a8a2c0'];}
ultFire=function(){const b=battle,p=player;if(!b||b.surge)return;b.ult=0;run.ultSave=0;run.ultClock=0;
  b.surge={t:0};computeStats();stampFx('偷天换日');shake(14);b.hitstop=.2;sfx('boom');p.inv=Math.max(p.inv,.6);
  b.parts.push({ring:true,x:p.x,y:p.y,r:20,R:560,life:.6,max:.6,col:'rgba(255,210,90,'});
  for(const e of b.enemies)if(!e.dead&&!e.big&&e.charmT<=0&&Math.hypot(e.x-p.x,e.y-p.y)<260)dmgEnemy(e,60+DF(b.floor)*10,e.x-p.x,e.y-p.y,500);
  note('偷天换日 · 全部武功暴涨 8 秒：伤害 ×2.5，出招快 2.5 倍，范围更大','#ffd23c');
  dm(['偷！天！换！日！','【主持席】……他的出力翻了几倍？','【五阶】能量读数爆表','【赤鳞】这还是三阶？','【禾星】大哥发力了！'],4);
  if(!run.ultSeen){run.ultSeen=true;council('曜衡（主持）','……这出力不对。三阶的经脉撑不住这种量，调他的档案。');}};
function updSurge(dt){const b=battle;if(!b||!b.surge)return;b.surge.t+=dt;
  if(b.surge.t>=ultDur()||b.won){b.surge=null;computeStats();if(!b.won)note('武功恢复如常','#a8a2c0');}}
{const _d=dmgMulV12;dmgMulV12=function(){const m=_d.apply(this,arguments);return battle&&battle.surge?m*2.5:m;};}
{const _u=updateSkills;updateSkills=function(dt){return _u(battle&&battle.surge?dt*2.5:dt);};}
{const _c=computeStats;computeStats=function(){const r=_c.apply(this,arguments);if(battle&&battle.surge&&S)S.area*=1.35;return r;};}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);const b=battle;if(!b)return;
  if(!b.won&&state==='battle'&&!b.paused){if(!b.surge)run.ultClock=Math.min(ULT_CD,(run.ultClock||0)+dt);run.ultSave=b.ult||0;}
  updSurge(dt);};}
{const _sb=startBattle;startBattle=function(kind){run.ultNeed=ultNeed0();const r=_sb.apply(this,arguments);const b=battle;
  if(b){b.ult=Math.max(b.ult||0,run.ultSave||0);b.surge=null;}if(run.ultClock==null)run.ultClock=0;computeStats();return r;};}
