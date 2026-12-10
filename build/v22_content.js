// ================= v22：武功状态效果（流血、中毒、灼烧、寒气冰冻、眩晕、破甲、迷乱、恐惧、操控） =================
let CUR_SK=null,CUR_LV=0;
function withSk(id,lv,fn){const st=window.setTimeout,o=CUR_SK,ol=CUR_LV;CUR_SK=id;CUR_LV=lv;
  window.setTimeout=(cb,t)=>st(()=>{const a=CUR_SK,al=CUR_LV;CUR_SK=id;CUR_LV=lv;try{cb();}finally{CUR_SK=a;CUR_LV=al;}},t);
  try{return fn();}finally{CUR_SK=o;CUR_LV=ol;window.setTimeout=st;}}
{const f=fireSkill;fireSkill=function(id,lv){return withSk(id,lv,()=>f(id,lv));};}
{const f=taijiPulse;taijiPulse=function(lv){return withSk('taiji',lv,()=>f(lv));};}
{const u=updateSkills;updateSkills=function(dt){CUR_SK=null;try{return u(dt);}finally{CUR_SK=null;}};}
{const T=f=>function(o){if(o&&o.sk===undefined){o.sk=CUR_SK;o.slv=CUR_LV;}return f(o);};
 A_slash=T(A_slash);A_palm=T(A_palm);A_bolt=T(A_bolt);A_ring=T(A_ring);A_vortex=T(A_vortex);A_image=T(A_image);A_beam=T(A_beam);A_qi=T(A_qi);A_bigpalm=T(A_bigpalm);A_taiji=T(A_taiji);A_line=T(A_line);}

// 每门武功的状态说明：下标 = 练到第几重（1..5）
const ST_D={
  wrench:[null,'破甲：命中的敌人 2 秒内受伤 +10%','破甲加深到 +15%','三重：25% 把敌人敲晕 0.8 秒'],
  xianglong:[null,'一重只有掌劲震退，二重起命中眩晕','二重：命中眩晕 0.4 秒','三重：眩晕 0.7 秒','四重：眩晕 1 秒，并破甲 +15%','五重 · 亢龙有悔：被掌打死的敌人炸开一圈掌劲，波及身边'],
  dugu:[null,'流血：每剑叠 1 层，每层持续掉血（最多 5 层）','流血伤害提高','三重：每剑叠 2 层流血','流血伤害再提高','五重 · 破剑式：剑砍在叠满 5 层流血的敌人身上，一次引爆全部流血'],
  tanzhi:[null,'定身：15% 让敌人定住 0.6 秒','定身更稳','三重：定身几率 30%，定住 1 秒','定身更久','五重：打中被定住的敌人，必定暴击'],
  hama:[null,'中毒：气浪让敌人中毒 3 秒','毒性加深','三重：毒更猛，持续 4 秒','毒性再加深','五重 · 毒发：中毒的敌人死时炸出毒雾，传染身边 3 个敌人'],
  yunv:[null,'寒气：剑刃叠寒气，敌人减速','寒气更重','三重：寒气叠满 3 层，敌人冻住 1 秒','冰冻更久','五重 · 冰心：被冻住的敌人受到的伤害 +50%'],
  qiankun:[null,'迷乱：卷进漩涡的敌人晕头乱走','迷乱更久','三重 · 挪移：15% 把卷进来的小兵挪为己用，替你打 6 秒','挪移几率提高','五重：30% 挪为己用，替你打 10 秒，伤害翻倍'],
  jiuyang:[null,'灼烧：气场点燃身边的敌人','火势更旺','三重：灼烧可叠 2 层','灼烧更烫','五重 · 纯阳：烧死敌人时回复 1 生命'],
  lingbo:[null,'一重只有残影爆炸，二重起残影让敌人迷乱','二重：残影爆炸让敌人迷乱 1.5 秒','迷乱更久','四重：迷乱 2.5 秒','五重 · 逍遥：20% 被残影迷住，替你打 4 秒'],
  yiyang:[null,'点穴：25% 点中穴道，定住 0.8 秒','点穴更准','三重：50% 点穴，定住 1.2 秒','点穴更久','五重 · 先天功：被点穴的敌人受伤 +40%'],
  liumai:[null,'破甲：剑气每中一次，敌人受伤 +6%（最多 3 层）','破甲更深','三重：最多叠 5 层','破甲更持久','五重：每层 +10%，最多 +50%'],
  taiji:[null,'借力：被推开的敌人晕头乱走 1 秒','借力更巧','三重：被推开的敌人眩晕 0.8 秒','眩晕更久','五重 · 四两拨千斤：15% 把小兵化为己用，替你打 5 秒'],
  zhemei:[null,'寒毒：抓中叠寒气，敌人减速','寒毒加深','三重 · 生死符：中符的敌人持续掉血，不时发作乱跑','生死符更毒','五重：中符的敌人死时，符飞向身边 2 个敌人'],
  bangfa:[null,'绊：横扫后敌人站不稳，眩晕 0.4 秒','棒法更快','三重：眩晕 0.8 秒','横扫更多','五重 · 天下无狗：被扫到的敌人破甲 +30%'],
  jiuyin:[null,'重伤流血：一爪叠 3 层流血（最多 9 层）','流血更狠','三重：抓中回血','流血更狠','五重 · 白骨傀儡：被抓死的小兵爬起来，替你打 8 秒'],
  xixing:[null,'虚弱：被吸的敌人减速 2 秒','吸得更多','三重：减速 3 秒','吸得更远','五重 · 吸干：被吸死的小兵变成傀儡，替你打 8 秒'],
  anran:[null,'震慑：掌下的敌人眩晕 0.5 秒','掌力更沉','三重 · 恐惧：掌下的敌人吓得逃跑 2 秒','掌力更沉','五重 · 魂断：恐惧 3 秒，并破甲 +20%']};
function stTxt(k,lv){const a=ST_D[k],t=a&&a[lv+1];return t?`\n【状态】${t}`:'';}

const ST_HINT={bleed:'流血：每层持续掉血',poison:'中毒：持续掉血',burn:'灼烧：持续掉血',freeze:'冰冻：被冻住动不了',stun:'眩晕 / 定身：动不了',vuln:'破甲：受到的伤害变高',conf:'迷乱：晕头乱走',fear:'恐惧：吓得逃跑',charm:'操控：这个小兵现在替你打'};
function stHint(k){if(!run)return;const h=run.stHint||(run.stHint={});if(h[k])return;h[k]=1;note(ST_HINT[k],'#ffd0a0');}
const isBig=e=>e.big||e.champ||e.type==='boss'||(battle&&e===battle.elite);
function stun(e,t){if(isBig(e))t*=.3;if(t<=0)return;e.stunT=Math.max(e.stunT||0,t);stHint('stun');}
function vuln(e,s,t,mx){e.vulnS=Math.min(mx,(e.vulnT>0?e.vulnS:0)+s);e.vulnT=t;stHint('vuln');}
function bleed(e,n,p,mx){e.bl=Math.min(mx,(e.blT>0?e.bl:0)+n);e.blP=Math.max(e.blT>0?e.blP||0:0,p);e.blT=4;stHint('bleed');}
function poison(e,p,t,sp){e.po=Math.max(e.poT>0?e.po:0,p);e.poT=Math.max(e.poT||0,t);if(sp)e.poSp=1;stHint('poison');}
function burn(e,p,mx){e.bu=Math.min(mx,(e.buT>0?e.bu:0)+1);e.buP=p;e.buT=3;stHint('burn');}
function chill(e,need,ft,vf){if(e.frozenT>0)return;e.ch=(e.chT>0?e.ch:0)+1;e.chT=3;e.slowT=Math.max(e.slowT||0,1.5);
  if(need&&e.ch>=need){e.ch=0;e.frozenT=ft;e.frzV=vf;stun(e,ft);stHint('freeze');}}
function confuse(e,t){if(isBig(e))return;e.confT=Math.max(e.confT||0,t);e.cdir=rand(0,6.28);stHint('conf');}
function fear(e,t){if(isBig(e))return;e.fearT=Math.max(e.fearT||0,t);stHint('fear');}
function charm(e,t,p){if(isBig(e)||e.charmT>0)return false;e.charmT=t;e.charmP=p||1;e.stunT=0;e.confT=0;e.fearT=0;stHint('charm');
  puff(e.x,e.y-6,10,'#7fe8c4',160,3,.4);return true;}
function once(e,k,ch){if(e['tr_'+k])return false;e['tr_'+k]=1;return Math.random()<ch;}
function rawDmg(e,d,col){if(e.dead||e.charmT>0)return;d=Math.max(1,Math.round(d*(e.armor||1)*(e.big?S.bossMul:1)));e.hp-=d;
  battle.nums.push({x:e.x+rand(-6,6),y:e.y-e.r,v:d,crit:false,life:.6,col});if(e.hp<=0)killEnemy(e);}
function raisePuppet(e){if(isBig(e))return;e.dead=false;e.hp=Math.max(12,e.maxHp*.6);e.puppet=1;e.charmT=0;charm(e,8,1.5);
  puff(e.x,e.y,14,'#e8e0ff',180,3,.5);addNum(e.x,e.y-30,'傀儡',true);}

function applySt(e,sk,lv){const P=lvMul(lv);
  switch(sk){
  case 'wrench':vuln(e,lv>=2?.15:.1,2,.15);if(lv>=3&&Math.random()<.25)stun(e,.8);break;
  case 'xianglong':if(lv>=2)stun(e,[0,0,.4,.7,1,1.2][lv]);if(lv>=4)vuln(e,.15,3,.15);break;
  case 'dugu':bleed(e,lv>=3?2:1,3*P,5);break;
  case 'tanzhi':if(Math.random()<(lv>=3?.3:.15))stun(e,lv>=3?1:.6);break;
  case 'hama':poison(e,(lv>=3?6:4)*P,lv>=3?4:3,lv>=5);break;
  case 'yunv':chill(e,lv>=3?3:0,lv>=4?1.4:1,lv>=5);break;
  case 'qiankun':confuse(e,lv>=2?1.6:1.2);if(lv>=3&&once(e,'qk',lv>=5?.3:lv>=4?.2:.15))charm(e,lv>=5?10:6,lv>=5?2:1);break;
  case 'jiuyang':burn(e,2.5*P,lv>=3?2:1);if(lv>=5)e.buHeal=1;break;
  case 'image':case 'lingbo':if(lv>=2)confuse(e,lv>=4?2.5:1.5);if(lv>=5&&once(e,'lb',.2))charm(e,4,1);break;
  case 'yiyang':if(Math.random()<(lv>=3?.5:.25)){stun(e,lv>=4?1.5:lv>=3?1.2:.8);if(lv>=5)e.pxV=.4;}break;
  case 'liumai':{const s=lv>=5?.10:.06;vuln(e,s,lv>=4?4:3,s*(lv>=3?5:3));break;}
  case 'taiji':confuse(e,1);if(lv>=3)stun(e,lv>=4?1:.8);if(lv>=5&&once(e,'tj',.15))charm(e,5,1);break;
  case 'zhemei':chill(e,0);if(lv>=3){poison(e,(lv>=4?5:3.5)*P,3,false);e.ssf=1;if(lv>=5)e.ssfSp=1;if(Math.random()<.25)confuse(e,.8);}break;
  case 'bangfa':stun(e,lv>=3?.8:.4);if(lv>=5)vuln(e,.3,3,.3);break;
  case 'jiuyin':bleed(e,3,(lv>=4?5:4)*P,9);break;
  case 'xixing':e.slowT=Math.max(e.slowT||0,lv>=3?3:2);break;
  case 'anran':stun(e,.5);if(lv>=3)fear(e,lv>=5?3:2);if(lv>=5)vuln(e,.2,3,.2);break;}}

function onStKill(e,sk,lv){const b=battle;
  if(sk==='xianglong'&&lv>=5){b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:90,life:.3,max:.3,col:'rgba(255,200,64,'});
    for(const o of b.enemies)if(o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<90)rawDmg(o,(20+DF(b.floor)*2)*lvMul(5)*S.dmg,'#ffc860');}
  if((sk==='jiuyin'||sk==='xixing')&&lv>=5&&!e.puppet&&!isBig(e)){raisePuppet(e);return;}
  if(e.poSp&&e.poT>0){const ns=b.enemies.filter(o=>o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<130).slice(0,3);
    puff(e.x,e.y,16,'#7ad04a',180,4,.5);for(const o of ns)poison(o,e.po,3,true);}
  if(e.ssfSp){const ns=b.enemies.filter(o=>o!==e&&!o.dead&&o.charmT<=0&&Math.hypot(o.x-e.x,o.y-e.y)<160).slice(0,2);
    for(const o of ns){poison(o,e.po||4,3,false);o.ssf=1;o.ssfSp=1;b.atks.push(A_line({e:o,col:'#bfe8ff',w:2,life:.3}));}}
  if(e.buHeal&&e.buT>0)run.hp=Math.min(S.maxHp,run.hp+1);}

{const _d=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){
  if(!e||e.dead||e.charmT>0)return;
  const sk=CUR_SK,lv=CUR_LV;let m=1;
  if(e.vulnT>0)m*=1+e.vulnS;if(e.frozenT>0&&e.frzV)m*=1.5;if(e.stunT>0&&e.pxV)m*=1+e.pxV;
  if(sk==='dugu'&&lv>=5&&e.bl>=5&&e.blT>0){const d=e.bl*e.blP*S.dmg*3;e.bl=0;e.blT=0;addNum(e.x,e.y-e.r-16,'破剑式',true);rawDmg(e,d,'#ff6a5a');if(e.dead){onStKill(e,sk,lv);return;}}
  const c0=S.crit;if(sk==='tanzhi'&&lv>=5&&e.stunT>0)S.crit=1;
  try{_d(e,base*m,kx,ky,knock);}finally{S.crit=c0;}
  if(!sk)return;
  if(e.dead){onStKill(e,sk,lv);return;}
  applySt(e,sk,lv);};}
{const _k=killEnemy;killEnemy=function(e,noDrop){if(e&&!e.dead&&!e.charmT&&(e.poSp||e.ssfSp||e.buHeal)&&!CUR_SK){_k(e,noDrop);onStKill(e,null,0);return;}return _k(e,noDrop);};}
function nearest(x,y,maxd,skip){let best=null,bd=maxd*maxd;for(const e of battle.enemies){if(e.dead||e.charmT>0||(skip&&skip.has(e)))continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;best=e;}}return best;}

// 每帧：计时、持续伤害、被控制的敌人怎么走
{const _u=updateEnemies;updateEnemies=function(dt){const b=battle,p=player;
  if(!b.won)for(const e of b.enemies){if(e.dead)continue;
    for(const k of ['stunT','vulnT','blT','poT','buT','chT','frozenT','confT','fearT'])if(e[k]>0)e[k]-=dt;
    if(e.charmT>0){e.charmT-=dt;if(e.charmT<=0){e.charmT=0;if(e.puppet){killEnemy(e,true);continue;}}}
    if(!(e.stunT>0))e.pxV=0;
    if(e.blT>0||e.poT>0||e.buT>0){e.dotA=(e.dotA||0)+dt;if(e.dotA>=.5){e.dotA-=.5;let d=0,col='#ff6a5a';
      if(e.blT>0)d+=e.bl*e.blP*.5;if(e.poT>0){d+=e.po*.5;col='#9aff5a';}if(e.buT>0){d+=e.bu*e.buP*.5;col='#ffa040';}
      if(d>0){puff(e.x,e.y-8,2,col,70,2,.3);rawDmg(e,d*S.dmg,col);}if(e.dead)continue;
      if(e.ssf&&e.poT>0&&Math.random()<.15)confuse(e,.8);}}}
  const held=[];
  for(const e of b.enemies){if(e.dead)continue;const big=isBig(e);
    if(big?e.stunT>0&&e.type!=='boss':(e.stunT>0||e.charmT>0||e.confT>0||e.fearT>0)){held.push([e,e.x,e.y]);if(!big){e.x+=1e5;e.y+=1e5;}if(e.shootT!=null)e.shootT=Math.max(e.shootT,.4);}}
  _u(dt);
  for(const [e,x,y] of held){if(e.dead)continue;e.x=x;e.y=y;e.vx=0;e.vy=0;if(isBig(e))continue;
    const sp=e.spd*(e.slowT>0?.7:1);
    if(e.stunT>0){}
    else if(e.charmT>0){let t=null,bd=420*420;for(const o of b.enemies){if(o===e||o.dead||o.charmT>0)continue;const d=(o.x-e.x)**2+(o.y-e.y)**2;if(d<bd){bd=d;t=o;}}
      if(t){const dx=t.x-e.x,dy=t.y-e.y,d=Math.hypot(dx,dy)||1;if(d>e.r+t.r+2){e.vx=dx/d*sp*1.2;e.vy=dy/d*sp*1.2;e.x+=e.vx*dt;e.y+=e.vy*dt;}
        e.atkA=(e.atkA||0)-dt;if(d<e.r+t.r+10&&e.atkA<=0){e.atkA=.6;rawDmg(t,Math.max(6,e.dmg*1.6)*e.charmP*(1+DF(b.floor)*.15),'#7fe8c4');puff(t.x,t.y-6,4,'#7fe8c4',120,2,.25);}}
      else{const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;if(d>70){e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;}}}
    else if(e.fearT>0){const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;e.vx=dx/d*sp;e.vy=dy/d*sp;e.x+=e.vx*dt;e.y+=e.vy*dt;}
    else if(e.confT>0){if(Math.random()<dt*2)e.cdir=rand(0,6.28);e.vx=Math.cos(e.cdir)*sp*.6;e.vy=Math.sin(e.cdir)*sp*.6;e.x+=e.vx*dt;e.y+=e.vy*dt;}}};}

// 画状态：头顶小图标、脚下光圈
const ST_COL={bl:'#ff4040',po:'#8aff4a',bu:'#ff9a30',ch:'#9ae8ff',stun:'#ffe060',vuln:'#ff80c0',conf:'#c8a0ff',fear:'#a0a0ff'};
{const _de=drawEnemyLo;drawEnemyLo=function(e){_de(e);try{
  const pips=[];if(e.blT>0)pips.push('bl');if(e.poT>0)pips.push('po');if(e.buT>0)pips.push('bu');if(e.chT>0||e.frozenT>0)pips.push('ch');
  if(e.stunT>0)pips.push('stun');if(e.vulnT>0)pips.push('vuln');if(e.confT>0)pips.push('conf');if(e.fearT>0)pips.push('fear');
  if(e.charmT>0){const q=w2l(e.x,e.y+e.r*.75);LC.strokeStyle='#7fe8c4';LC.globalAlpha=.9;LC.beginPath();LC.ellipse(Math.round(q.x),Math.round(q.y),Math.max(4,e.r/WU*1.1),Math.max(2,e.r/WU*.45),0,0,6.283);LC.stroke();LC.globalAlpha=1;}
  if(e.frozenT>0){const q=w2l(e.x,e.y);LC.fillStyle='rgba(160,230,255,.35)';const r=Math.max(3,e.r/WU);LC.fillRect(Math.round(q.x-r),Math.round(q.y-r*1.4),Math.round(r*2),Math.round(r*2));}
  if(!pips.length)return;const q=w2l(e.x,e.y-e.r*1.7-(e.big?10:0));const w=pips.length*4-2;let x=Math.round(q.x-w/2),y=Math.round(q.y);
  for(const k of pips){LC.fillStyle='#05040a';LC.fillRect(x-1,y-1,4,4);LC.fillStyle=ST_COL[k];LC.fillRect(x,y,2,2);x+=4;}
  if(e.stunT>0){const a=battle.time*8;LC.fillStyle='#ffe060';LC.fillRect(Math.round(q.x+Math.cos(a)*4),y-3,1,1);LC.fillRect(Math.round(q.x+Math.cos(a+3.14)*4),y-3,1,1);}
}catch(err){}};}
