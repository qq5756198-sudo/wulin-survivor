// ================= v59b：五重变招 · 每门 5 种，升到五重随机抽 3 种三选一 =================
// 参考：Hades 的武器形态/锤子改招与“毁灭”延迟重击，《吸血鬼幸存者》的进化（环绕、变大），流放之路的辅助宝石（回响、连锁、分裂、图腾），
// 雨中冒险的击杀爆炸、链式闪电，《苦痛殿堂》的元素灌注（灼烧、寒冰碎裂）。全部换成武侠说法。
const V59K={
 sig:null,
 echo:{n:'回响',d:s=>`每次出${s}，0.45 秒后一道残影原样再打一遍（六成威力）`},
 big:{n:'巨化',d:s=>`${s}的招式整个变大一半，击退更狠`},
 burn:{n:'化火',d:s=>`${s}打中就点火；着火的敌人死时，火星溅到身边敌人身上`},
 frost:{n:'寒劲',d:s=>`${s}打中叠寒气，冻住的敌人再被打中会碎裂，碎冰炸伤一圈`},
 kill:{n:'爆体',d:s=>`被${s}打死的敌人当场炸开，炸到的敌人也带上${s}的效果`},
 mark:{n:'积印',d:s=>`${s}打强敌时留下印记，叠满 12 层引爆：精英掉 6% 生命，首领掉 2.5%`},
 chain:{n:'连锁',d:s=>`${s}每一下有两成概率，顺着打到身边另一个敌人（五成威力）`},
 split:{n:'分裂',d:s=>`${s}打中时三成概率裂出两道小劲气，往两边飞`},
 orbit:{n:'护身',d:s=>`两团${s}的劲气绕身旋转，碰到的敌人受伤并带上${s}的效果`},
 trail:{n:'足迹',d:s=>`跑动时身后留下一道${s}的劲痕 2.5 秒，踩上的敌人受伤并带上效果`},
 totem:{n:'法相',d:s=>`每 10 秒在原地立一尊法相 6 秒，法相替你打${s}`},
 dragon:{n:'化龙',d:s=>`每 8 秒，${s}化成一条游龙，从你身边扭着身子冲向敌群`},
 buff:{n:'气势',d:s=>`${s}每打中 6 下，全身气势 +1 层（最多 10 层，每层所有伤害 +3%），4 秒没打中就散`},
 dash:{n:'随身',d:s=>`冲刺时立刻顺手打出一记${s}（1.2 秒一次）`}};
const V59V={
 xianglong:['sig','big','echo','burn','buff'],dugu:['sig','split','chain','mark','echo'],tanzhi:['sig','split','frost','chain','totem'],
 hama:['sig','trail','kill','totem','big'],yunv:['sig','frost','split','chain','mark'],qiankun:['sig','big','totem','dragon','kill'],
 jiuyang:['sig','burn','trail','buff','kill'],lingbo:['sig','trail','orbit','buff','dragon'],yiyang:['sig','chain','burn','mark','totem'],
 liumai:['sig','split','chain','dragon','buff'],taiji:['sig','frost','orbit','chain','kill'],zhemei:['sig','frost','kill','orbit','echo'],
 bangfa:['sig','dash','big','orbit','chain'],jiuyin:['sig','mark','kill','dragon','totem'],xixing:['sig','orbit','buff','chain','trail'],
 anran:['sig','burn','big','echo','mark']};
const V59FV=['sig','dragon','totem','echo','burn'];
function v59Vars(id){return V59V[id]||(SK[id]&&SK[id].fuse?V59FV:null);}
function v59Name(id,k){if(k==='sig')return V59B[id]?V59B[id][0]:'合招极意';const vs=v59Vars(id)||[],i=vs.indexOf(k),un=(V57UN[id]||[]).filter(n=>!V59B[id]||n!==V59B[id][0]);return un[i-1]?un[i-1]+' · '+V59K[k].n:V59K[k].n;}
function v59Desc(id,k){const s=SK[id].n;if(k==='sig')return V59B[id]?V59B[id][1]:(FUSE[id]&&FUSE[id].gen?'另一门的招式也一起打出':'同一招连出两遍，第二遍紧跟着第一遍');return V59K[k].d(s);}
const V5H=(id,k)=>run&&run.v59b&&run.v59b[id]===k&&(run.skills[id]||0)>=5;
const V5W=k=>run&&run.v59b?Object.keys(run.v59b).filter(id=>run.v59b[id]===k&&(run.skills[id]||0)>=5):[];
// 卡面文字
{const _st=stTxt;stTxt=function(k,lv){let s=_st(k,lv);try{if(lv+1===5&&v59Vars(k))s+='\n【五重变招】练到五重，从 5 种变招里抽 3 种挑一种';}catch(_){}return s;};}
// 五重：5 抽 3
v57UltPanel=function(id){const b=battle;b.paused=true;const s=SK[id],vs=v59Vars(id);run.v57q=(run.v57q||[]).filter(x=>x!==id);run.v57u=run.v57u||{};run.v57u[id]='v59';
  if(!vs){resume();return;}const ks=shuffle(vs.slice()).slice(0,3);
  const el=setUI(`<div class="panel"><div class="sub" style="letter-spacing:.3em">五 重 大 成 · 变 招 三 选 一</div><h2>${esc(s.n)}</h2><p class="sysv">练到五重，招式要变了。五种变化里抽到三种，挑一种，本局定下不改。</p>
    <div class="cards">${ks.map((k,i)=>cardHtml({i,rar:4,seal:sealHtml(s.ic,'gold'),name:`变招 · ${v59Name(id,k)}`,tag:`${s.n} · 五重`,desc:v59Desc(id,k)})).join('')}</div></div>`,'dim');
  try{stampFx('变招');}catch(_){}sfx('lv');
  bindCards(el,i=>{run.v59b=run.v59b||{};run.v59b[id]=ks[i];note(`${s.n} · 变招「${v59Name(id,ks[i])}」`,'#ffd36a');resume();});};
function v59Fire(id,mul,x,y){const p=player,ox=p.x,oy=p.y;if(x!=null){p.x=x;p.y=y;}try{return withSk(id,5,()=>withLvm(lvMul(5)*(mul||1),()=>fireSkill0(id,5)));}finally{p.x=ox;p.y=oy;}}
// 回响
{const _fs=fireSkill;fireSkill=function(id,lv,noRe){const cd=_fs.apply(this,arguments);try{const b=battle;if(b&&!noRe&&cd>.3&&V5H(id,'echo'))setTimeout(()=>{if(battle===b&&!b.won){b._v59ec=1;try{v59Fire(id,.6);}finally{b._v59ec=0;}}},450);}catch(err){console.error(err);}return cd;};}
// 巨化：招式变大
{const BIG=f=>function(o){try{if(o&&CUR_SK&&V5H(CUR_SK,'big')&&!o._v59big){o._v59big=1;for(const k of ['r','R','len'])if(typeof o[k]==='number')o[k]*=1.45;if(o.knock)o.knock*=1.4;}}catch(_){}return f(o);};
 A_slash=BIG(A_slash);A_palm=BIG(A_palm);A_bolt=BIG(A_bolt);A_ring=BIG(A_ring);A_vortex=BIG(A_vortex);A_beam=BIG(A_beam);A_qi=BIG(A_qi);A_bigpalm=BIG(A_bigpalm);if(typeof A_image==='function')A_image=BIG(A_image);}
// 打中时的变招：化火、寒劲、积印、连锁、分裂、气势
let V59IN=0;
{const _de=dmgEnemy;dmgEnemy=function(e,base,kx,ky,knock){const b=battle;if(!e||e.dead||!run||!b)return _de.apply(this,arguments);const k=CUR_SK;let m=1;
  try{if(b.v59st&&b.v59st.n>0&&b.time<b.v59st.until)m*=1+.03*b.v59st.n;}catch(_){}
  const r=_de.call(this,e,base*m,kx,ky,knock);if(!k||V59IN||!run.v59b)return r;
  try{const v=run.v59b[k];if(!v||(run.skills[k]||0)<5)return r;V59IN=1;
   if(v==='burn'){burn(e,6,4);e.v59burn=1;}
   else if(v==='frost'){if(e.frozenT>0&&!e.dead){e.frozenT=0;e.stunT=0;const x=e.x,y=e.y;b.atks.push(A_ring({x,y,R:80*S.area,dmg:34,knock:160,delay:0}));puff(x,y,10,'#bfefff',180,3,.4);}else chill(e,3,1.4);}
   else if(v==='mark'&&e.big&&!e.dead){e.v59m=(e.v59m||0)+1;if(e.v59m>=12){e.v59m=0;const amt=Math.round(e.maxHp*(e===b.boss?.025:.06));e.hp-=amt;e.flash=.2;addNum(e.x,e.y-e.r-10,amt,true);(b.v59fx=b.v59fx||[]).push({k:'ring',x:e.x,y:e.y,t:0,life:.5,R:e.r+40,c:'255,210,80'});shake(4);if(e.hp<=0)killEnemy(e);}}
   else if(v==='chain'&&Math.random()<.2){const o=nearest(e.x,e.y,230,new Set([e]));if(o){_de(o,base*.5,0,0,0);(b.v59fx=b.v59fx||[]).push({k:'line',x:e.x,y:e.y,x2:o.x,y2:o.y,t:0,life:.2,c:'255,240,160'});}}
   else if(v==='split'&&Math.random()<.3&&(b._v59sp=(b._v59sp||0)+1)<=14){const a0=rand(0,6.28);for(const da of [0,Math.PI])b.atks.push(A_bolt({x:e.x,y:e.y-8,vx:Math.cos(a0+da)*520,vy:Math.sin(a0+da)*520,r:6,dmg:Math.max(6,base*.4),life:.45,pierce:1,col:V59COL[k]||'#ffe890'}));}
   else if(v==='buff'){const st=b.v59st||(b.v59st={n:0,h:0,until:0});st.h++;if(st.h>=6){st.h=0;if(b.time>st.until)st.n=0;st.n=Math.min(10,st.n+1);if(st.n===10)addNum(player.x,player.y-70,'气势已满',true);}st.until=b.time+4;}
  }catch(err){console.error(err);}finally{V59IN=0;}return r;};}
// 击杀：爆体、化火溅射
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead,k=CUR_SK,brn=e&&e.v59burn&&e.buT>0;const r=_k.apply(this,arguments);try{const b=battle;if(!b||was||!e||!run)return r;
  if(k&&V5H(k,'kill')&&(b._v59kc=(b._v59kc||0)+1)<=8){const x=e.x,y=e.y;b.atks.push(A_ring({x,y,R:85*S.area,dmg:30,knock:200,delay:0}));puff(x,y,8,V59COL[k]||'#ffd23c',200,3,.35);}
  if(brn){for(const o of b.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<110){burn(o,6,4);o.v59burn=1;}puff(e.x,e.y,8,'#ff8a30',160,3,.4);}}catch(err){console.error(err);}return r;};}
// 每帧：随身、护身、足迹、法相、化龙
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);const b=battle,p=player;try{if(!b||!p||!run||b.won||b.paused||!run.v59b)return;const st=V59S(),t=b.time;b._v59kc=0;b._v59sp=0;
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
 }catch(err){console.error(err);}};}
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b||!b.v59)return;const st=b.v59;try{ctx.save();
  for(const o of (st.orbs||[])){ctx.fillStyle=o.c;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(o.x,o.y,9,0,6.28);ctx.fill();ctx.globalAlpha=.3;ctx.beginPath();ctx.arc(o.x,o.y,16,0,6.28);ctx.fill();}
  for(const q of (st.tr||[])){ctx.globalAlpha=.35*(1-q.t/2.5);ctx.fillStyle=V59COL[q.id]||'#ffe890';ctx.beginPath();ctx.ellipse(q.x,q.y+4,26,12,0,0,6.28);ctx.fill();}
  for(const q of (st.tot||[])){const a=Math.min(1,(6-q.t)*2);ctx.globalAlpha=.85*a;ctx.fillStyle='#2a2238';ctx.fillRect(q.x-12,q.y-58,24,58);ctx.strokeStyle=V59COL[q.id]||'#ffd23c';ctx.lineWidth=3;ctx.strokeRect(q.x-12,q.y-58,24,58);
    ctx.fillStyle=V59COL[q.id]||'#ffd23c';ctx.beginPath();ctx.arc(q.x,q.y-66,9+Math.sin(b.time*6),0,6.28);ctx.fill();}
  for(const d of (st.drg||[])){const P=d.path||[];ctx.globalAlpha=.9;for(let i=0;i<P.length;i++){const w=4+i*1.6;ctx.fillStyle=i===P.length-1?'#fff2c0':(V59COL[d.id]||'#ffb040');ctx.beginPath();ctx.arc(P[i][0],P[i][1],w,0,6.28);ctx.fill();}}
  if(b.v59st&&b.v59st.n>0&&b.time<b.v59st.until){const p=player;ctx.globalAlpha=.25+.05*b.v59st.n;ctx.strokeStyle='#ff6a3c';ctx.lineWidth=2+b.v59st.n*.4;ctx.beginPath();ctx.arc(p.x,p.y-12,30+b.v59st.n,0,6.28);ctx.stroke();}
  ctx.restore();}catch(_){ctx.restore();}};}
