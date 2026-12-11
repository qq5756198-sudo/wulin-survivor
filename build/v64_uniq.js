// ================= v64：五重变招 · 每门 5 种独有（用户 12-11：“每门都要有更多独有的效果”） =================
// 每门十种 = 1 种原有专属 + 4 种新独有（按这门武功在原著里的特点设计，下面 V64U）+ 5 种通用。
// 独有变招存成 run.v59b[武功]='u_xxx'，钩子：打中 hit(e,base,id,b)、出招 cast(id,cd,b)→新冷却、击杀 kill(e,id,b)、每帧 tick(dt,id,b,st)、
// 挨打前 block(d,id,b)→true 挡掉、挨打后 hurt(L,id,b)。
function V64S(){const b=battle;return b.v64||(b.v64={z:[],q:[],n:{}});}
function u64fx(x,y,R,c,life){const b=battle;(b.v59fx=b.v59fx||[]).push({k:'ring',x,y,t:0,life:life||.4,R,c:c||'255,220,150'});}
function u64line(x,y,x2,y2,c){const b=battle;(b.v59fx=b.v59fx||[]).push({k:'line',x,y,x2,y2,t:0,life:.25,c:c||'255,240,160'});}
function u64Do(id,fn){return withSk(id,5,()=>withLvm(lvMul(5),fn));}
function u64Ring(id,x,y,R,dmg,knock,c){u64Do(id,()=>battle.atks.push(A_ring({x,y,R:R*S.area,dmg,knock:knock==null?140:knock,delay:0})));u64fx(x,y,R*S.area,c);}
function u64Bolt(id,x,y,tx,ty,o){const a=Math.atan2(ty-y,tx-x),sp=(o&&o.sp)||620;u64Do(id,()=>battle.atks.push(A_bolt(Object.assign({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:6,dmg:18,life:.8,pierce:1,col:V59COL[id]||'#ffe890'},o||{}))));}
function u64Zone(id,x,y,R,life,dmg,o){V64S().z.push(Object.assign({id,x,y,R,life,t:0,k:0,dmg},o||{}));}
function u64Later(t,fn){V64S().q.push([battle.time+t,fn]);}
function u64Hit(e,amt){if(!e||e.dead)return;e.hp-=amt;e.flash=.2;addNum(e.x,e.y-e.r-10,Math.round(amt),true);if(e.hp<=0)killEnemy(e);}
function u64Cnt(k,n){const s=V64S().n;s[k]=(s[k]||0)+1;if(s[k]>=n){s[k]=0;return true;}return false;}
function u64Rate(k,n){const b=battle,st=V64S(),r=st.r||(st.r={});const c=r[k]||(r[k]={t:-9,n:0});if(b.time>c.t+1){c.t=b.time;c.n=0;}return ++c.n<=n;}
function u64Near(x,y,R){return battle.enemies.filter(e=>!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-x,e.y-y)<R+e.r);}
function u64Big(){const b=battle;let best=null;for(const e of b.enemies)if(!e.dead&&e.big&&!(e.charmT>0)&&(!best||e.hp>best.hp))best=e;return best;}
const V64U={
 // ---- 降龙十八掌 ----
 u_xl_ql:{n:'潜龙勿用',d:s=>`站着不动蓄劲：每站定 1 秒，下一掌多打四成（最多多打两倍）`,
  tick(dt,id,b,st){const p=player;const m=Math.hypot(p.x-(st.qx||p.x),p.y-(st.qy||p.y));st.qx=p.x;st.qy=p.y;st.ql=m<.5?Math.min(5,(st.ql||0)+dt):0;},
  cast(id,cd,b){const st=V64S();st.qlM=Math.min(2,(st.ql||0)*.4);st.qlU=b.time+.6;if(st.qlM>.5)addNum(player.x,player.y-60,'潜龙',true);return cd;},
  hit(e,base,id,b){const st=V64S();if(b.time<st.qlU&&st.qlM>0)dmgA(e,base*st.qlM,0,0,0);}},
 u_xl_bw:{n:'神龙摆尾',d:s=>`被围住时（身边 6 个以上敌人）自动甩尾，把一圈敌人全扫飞（5 秒一次）`,
  tick(dt,id,b,st){const p=player;if(b.time<(st.bw||0))return;if(u64Near(p.x,p.y,130).length>=6){st.bw=b.time+5;u64Ring(id,p.x,p.y,170,60,520,'255,190,80');shake(5);addNum(p.x,p.y-70,'神龙摆尾',true);}}},
 u_xl_lz:{n:'龙战于野',d:s=>`${s}打强敌时，每第 3 掌从天上落下一记龙爪，砸伤强敌和它身边的一圈敌人`,
  hit(e,base,id,b){if(!e.big)return;e.v64lz=(e.v64lz||0)+1;if(e.v64lz>=3){e.v64lz=0;u64Ring(id,e.x,e.y,110,55,200,'255,170,60');shake(3);}}},
 u_xl_hj:{n:'鸿渐于陆',d:s=>`掌劲推过的地面留下龙鳞 3 秒，踩上去的敌人受伤并被定住片刻`,
  tick(dt,id,b,st){st.hj=(st.hj||0)-dt;if(st.hj>0)return;st.hj=.12;for(const a of b.atks)if(a.sk===id&&a.kind==='palm'&&a.dmg>0)u64Zone(id,a.x,a.y,46,3,6,{fn:e=>{if(!e.big&&Math.random()<.3)stun(e,.4);},c:'255,200,90',quiet:1});}},
 // ---- 独孤九剑 ----
 u_dg_ld:{n:'料敌机先',d:s=>`飞向你的子弹被一剑劈碎（1.5 秒一次，一次劈光身边的）；每劈碎一颗，下一剑多打一成半`,
  tick(dt,id,b,st){if(b.time<(st.ld||0))return;const p=player;let n=0;b.ebul=b.ebul.filter(bl=>{if(!bl.own&&!bl.boss&&Math.hypot(bl.x-p.x,bl.y-p.y)<100){n++;puff(bl.x,bl.y,4,'#c8e0ff',140,2,.25);return false;}return true;});if(n){st.ld=b.time+1.5;st.ldN=Math.min(10,(st.ldN||0)+n);u64fx(p.x,p.y,100,'200,224,255',.3);addNum(p.x,p.y-60,'料敌机先',true);}},
  cast(id,cd,b){const st=V64S();st.ldM=(st.ldN||0)*.15;st.ldN=0;st.ldU=b.time+.5;return cd;},
  hit(e,base,id,b){const st=V64S();if(b.time<st.ldU&&st.ldM>0)dmgA(e,base*st.ldM,0,0,0);}},
 u_dg_jz:{n:'剑冢',d:s=>`每用${s}杀 9 个敌人，在原地插下一柄剑，8 秒内自己刺附近的敌人`,
  kill(e,id,b){if(u64Cnt('jz',9)){u64Zone(id,e.x,e.y,90,8,16,{c:'200,224,255',sword:1});addNum(e.x,e.y-30,'剑冢',true);}}},
 u_dg_qb:{n:'独孤求败',d:s=>`遇强则强：打精英、宿敌、首领多打四成，每一剑还多劈出一道剑气`,
  hit(e,base,id,b){if(!e.big)return;dmgA(e,base*.4,0,0,0);if(Math.random()<.5){const o=nearest(e.x,e.y,200,new Set([e]));if(o){dmgA(o,base*.5,0,0,0);u64line(e.x,e.y,o.x,o.y,'200,224,255');}}}},
 u_dg_gy:{n:'九剑归一',d:s=>`每出 9 剑，第 9 剑化成一道横贯全场的剑气，穿透一切`,
  cast(id,cd,b){if(u64Cnt('gy',9)){const p=player,e=nearest(p.x,p.y,900);const tx=e?e.x:p.x+1,ty=e?e.y:p.y;u64Bolt(id,p.x,p.y-8,tx,ty,{sp:1400,r:16,dmg:80,life:.75,pierce:99,col:'#e8f4ff'});addNum(p.x,p.y-70,'九剑归一',true);sfx('palm');}return cd;}},
 // ---- 弹指神通 ----
 u_tz_bh:{n:'碧海潮生曲',d:s=>`每 8 秒一圈潮声往外扩，听到的敌人 5 秒内被${s}打中多受四成伤害`,
  tick(dt,id,b,st){st.bh=(st.bh||0)+dt;if(st.bh<8)return;st.bh=0;const p=player;for(const e of u64Near(p.x,p.y,360))e.v64bh=b.time+5;u64fx(p.x,p.y,360,'128,224,255',.8);addNum(p.x,p.y-70,'碧海潮生',true);},
  hit(e,base,id,b){if((e.v64bh||0)>b.time)dmgA(e,base*.4,0,0,0);}},
 u_tz_qm:{n:'奇门五转',d:s=>`石子打中后会拐弯弹向下一个敌人，最多再弹两次`,
  hit(e,base,id,b){const g=e._v64qm||0;if(g>=2||Math.random()<.4)return;if(!u64Rate('qm',20))return;const o=nearest(e.x,e.y,260,new Set([e]));if(!o)return;o._v64qm=g+1;u64Bolt(id,e.x,e.y,o.x,o.y,{sp:760,dmg:Math.max(8,base*.6),life:.5,pierce:0});}},
 u_tz_lj:{n:'落英神剑掌',d:s=>`被${s}打死的敌人化成落花，三片花瓣射向周围的敌人`,
  kill(e,id,b){if(!u64Rate('lj',6))return;for(let i=0;i<3;i++){const a=rand(0,6.28);u64Bolt(id,e.x,e.y,e.x+Math.cos(a),e.y+Math.sin(a),{sp:520,dmg:14,life:.55,col:'#ffb0d0'});}}},
 u_tz_jl:{n:'弹指惊雷',d:s=>`每弹第 5 下，弹出一颗重石：落点炸开一圈，把敌人定住 1 秒`,
  cast(id,cd,b){if(u64Cnt('jl',5)){const p=player,e=densest(520)||nearest(p.x,p.y,560);if(e){const x=e.x,y=e.y;u64line(p.x,p.y,x,y,'128,224,255');u64Later(.2,()=>{u64Ring(id,x,y,95,50,160,'128,224,255');for(const o of u64Near(x,y,95))stun(o,1);});}}return cd;}},
 // ---- 蛤蟆功 ----
 u_hm_nl:{n:'逆练九阴',d:s=>`越伤越狠：每少一成生命，${s}多打一成`,
  hit(e,base,id,b){const miss=1-run.hp/S.maxHp;if(miss>.05)dmgA(e,base*miss,0,0,0);}},
 u_hm_gq:{n:'蛤蟆鼓气',d:s=>`每震一次气浪鼓一口气，鼓满 5 口，下一次在原地再炸一圈两倍半的大气浪，并留下毒雾`,
  cast(id,cd,b){if(u64Cnt('gq',5)){const p=player;u64Later(.25,()=>{u64Ring(id,p.x,p.y,240,110,520,'160,255,96');u64Zone(id,p.x,p.y,180,4,8,{fn:e=>poison(e,4,3),c:'120,220,80'});shake(6);addNum(p.x,p.y-70,'鼓气',true);});}return cd;}},
 u_hm_sz:{n:'灵蛇杖',d:s=>`每震一次气浪，杖头放出两条毒蛇，扑向最近的敌人并让它中毒`,
  cast(id,cd,b){const p=player,used=new Set();for(let i=0;i<2;i++){const e=nearest(p.x,p.y,480,used);if(!e)break;used.add(e);u64Bolt(id,p.x,p.y,e.x,e.y,{sp:480,dmg:20,life:1,col:'#a0ff60'});e.v64sz=b.time+1.2;}return cd;},
  hit(e,base,id,b){if((e.v64sz||0)>b.time)poison(e,5,4);}},
 u_hm_bt:{n:'白驼山庄',d:s=>`中毒的敌人死时毒雾炸开，让周围的敌人也中毒`,
  kill(e,id,b){if(!(e.poT>0))return;if(!u64Rate('bt',6))return;for(const o of u64Near(e.x,e.y,110))poison(o,4,4);u64fx(e.x,e.y,110,'140,240,90',.4);}},
 // ---- 玉女素心剑 ----
 u_yn_yf:{n:'玉蜂',d:s=>`每 5 秒放出 3 只古墓玉蜂，各自追着一个敌人蛰，蛰中的敌人中毒、变慢`,
  tick(dt,id,b,st){st.yf=(st.yf||0)+dt;if(st.yf<5)return;st.yf=0;const p=player,used=new Set();for(let i=0;i<3;i++){const e=nearest(p.x,p.y,520,used);if(!e)break;used.add(e);e.v64yf=b.time+1.5;u64Bolt(id,p.x,p.y-10,e.x,e.y,{sp:420,dmg:14,life:1.4,col:'#ffe060'});}},
  hit(e,base,id,b){if((e.v64yf||0)>b.time){poison(e,3,3);chill(e,1,.6);}}},
 u_yn_hb:{n:'双剑合璧',d:s=>`两柄剑前后脚打中同一个敌人（0.2 秒内），第二剑多打一倍`,
  hit(e,base,id,b){if(b.time-(e.v64hb||-9)<.2){dmgA(e,base,0,0,0);e.v64hb=-9;if(Math.random()<.2)addNum(e.x,e.y-e.r-12,'合璧',false);}else e.v64hb=b.time;}},
 u_yn_sx:{n:'素心',d:s=>`心静剑快：每 3 秒没挨打，${s}多打一成半（最多六成），挨一下就清零`,
  tick(dt,id,b,st){if(st.sxT==null)st.sxT=b.time;},hurt(L,id,b){V64S().sxT=b.time;},
  hit(e,base,id,b){const st=V64S(),k=Math.min(4,Math.floor((b.time-(st.sxT||b.time))/3));if(k>0)dmgA(e,base*.15*k,0,0,0);}},
 u_yn_tl:{n:'天罗地网势',d:s=>`每 10 秒剑网往外一张，罩住的敌人全被定住 1 秒`,
  tick(dt,id,b,st){st.tl=(st.tl||0)+dt;if(st.tl<10)return;st.tl=0;const p=player;u64Ring(id,p.x,p.y,180,24,40,'232,244,255');for(const e of u64Near(p.x,p.y,180))stun(e,1);addNum(p.x,p.y-70,'天罗地网',true);}},
 // ---- 乾坤大挪移 ----
 u_qk_ny:{n:'挪移乾坤',d:s=>`挨打时把这一下挪给身边的敌人：附近敌人受到六倍于你掉血的伤害（1.5 秒一次）`,
  hurt(L,id,b){const st=V64S();if(b.time<(st.ny||0)||L<=0)return;st.ny=b.time+1.5;const p=player;u64Do(id,()=>{for(const e of u64Near(p.x,p.y,240))dmgEnemy(e,L*6,e.x-p.x,e.y-p.y,200);});u64fx(p.x,p.y,240,'191,239,255',.4);addNum(p.x,p.y-60,'挪移',true);}},
 u_qk_lh:{n:'烈火旗',d:s=>`漩涡散掉的一瞬间炸开圣火，把卷在里面的敌人全点着`,
  tick(dt,id,b,st){for(const a of b.atks)if(a.sk===id&&a.kind==='vortex'&&!a._v64lh&&a.life-a.t<dt*1.5){a._v64lh=1;u64Ring(id,a.x,a.y,a.R*.8/S.area,40,200,'255,140,60');for(const e of u64Near(a.x,a.y,a.R*.8))burn(e,6,4);}}},
 u_qk_lp:{n:'一人敌六派',d:s=>`被 5 个以上敌人围住时，在你身边再生出一个漩涡（6 秒一次）`,
  tick(dt,id,b,st){const p=player;if(b.time<(st.lp||0))return;if(u64Near(p.x,p.y,180).length>=5){st.lp=b.time+6;v59Fire(id,.8,p.x,p.y);addNum(p.x,p.y-70,'一人敌六派',true);}}},
 u_qk_hw:{n:'大挪移 · 换位',d:s=>`冲刺时和身边最强的敌人互换位置，把它震晕 1.5 秒（8 秒一次）`,
  tick(dt,id,b,st){const p=player;const on=p.dashT>0;if(on&&!st.hwD&&b.time>=(st.hw||0)){let e=null;for(const o of u64Near(p.x,p.y,420))if(o!==b.boss&&(!e||(o.big?1e7:0)+o.hp>(e.big?1e7:0)+e.hp))e=o;
    if(e){st.hw=b.time+8;const x=p.x,y=p.y;u64line(x,y,e.x,e.y,'191,239,255');p.x=e.x;p.y=e.y;e.x=x;e.y=y;stun(e,1.5);u64Ring(id,x,y,90,40,100,'191,239,255');addNum(p.x,p.y-60,'换位',true);}}st.hwD=on;}},
 // ---- 九阳神功 ----
 u_jy_tq:{n:'他强由他强',d:s=>`挨的打越重，气场越烫：挨打后 3 秒内${s}多打，最多多打两倍`,
  hurt(L,id,b){const st=V64S();st.tq=Math.min(2,(L/S.maxHp)*15+(b.time<(st.tqU||0)?st.tq||0:0));st.tqU=b.time+3;},
  hit(e,base,id,b){const st=V64S();if(b.time<(st.tqU||0)&&st.tq>0)dmgA(e,base*st.tq,0,0,0);}},
 u_jy_ht:{n:'九阳护体',d:s=>`每 15 秒生出一层护体真气，挡下一次伤害，同时震开身边的敌人`,
  tick(dt,id,b,st){if(!st.htOn&&b.time>=(st.ht||0)){st.htOn=1;addNum(player.x,player.y-60,'护体',false);}},
  block(d,id,b){const st=V64S();if(!st.htOn)return false;st.htOn=0;st.ht=b.time+15;const p=player;p.inv=Math.max(p.inv||0,.5);u64Ring(id,p.x,p.y,150,30,360,'255,176,96');addNum(p.x,p.y-60,'九阳护体',true);return true;}},
 u_jy_hz:{n:'纯阳火种',d:s=>`被${s}烧死的敌人留下一团火种 3 秒，踩上去的敌人着火`,
  kill(e,id,b){if(!u64Rate('hz',5))return;u64Zone(id,e.x,e.y,55,3,6,{fn:o=>burn(o,4,4),c:'255,150,60'});}},
 u_jy_my:{n:'阳气满溢',d:s=>`生命满的时候，多出来的真气化作阳炎，每 1.2 秒射向最近的敌人`,
  tick(dt,id,b,st){if(run.hp<S.maxHp-.5)return;st.my=(st.my||0)+dt;if(st.my<1.2)return;st.my=0;const p=player,e=nearest(p.x,p.y,520);if(e)u64Bolt(id,p.x,p.y-10,e.x,e.y,{sp:680,dmg:30,r:9,life:.9,col:'#ffb060'});}},
 // ---- 凌波微步 ----
 u_lb_bm:{n:'北冥神功',d:s=>`每次冲刺吸走身边敌人的内力：每吸一个回 0.5% 生命（最多 5%），被吸的敌人变慢 2 秒`,
  tick(dt,id,b,st){const p=player,on=p.dashT>0;if(on&&!st.bmD){let n=0;for(const e of u64Near(p.x,p.y,160)){chill(e,1,2);e.slowT=Math.max(e.slowT||0,2);u64line(p.x,p.y,e.x,e.y,'138,208,255');if(++n>=10)break;}if(n){healPct(.005*n);addNum(p.x,p.y-60,'北冥',false);}}st.bmD=on;}},
 u_lb_gz:{n:'六十四卦',d:s=>`每走满 64 步，脚下炸开一卦，震伤身边的敌人`,
  tick(dt,id,b,st){const p=player;const m=Math.hypot(p.x-(st.gx??p.x),p.y-(st.gy??p.y));st.gx=p.x;st.gy=p.y;st.gz=(st.gz||0)+m;if(st.gz>=64*18){st.gz=0;u64Ring(id,p.x,p.y,150,55,220,'138,208,255');addNum(p.x,p.y-70,'卦',true);}}},
 u_lb_sb:{n:'凌波闪避',d:s=>`挨打时四分之一的概率一步闪开，这一下不掉血，原地留个残影炸开（2 秒一次）`,
  block(d,id,b){const st=V64S();if(b.time<(st.sb||0)||Math.random()>.25)return false;st.sb=b.time+2;const p=player;p.inv=Math.max(p.inv||0,.35);u64Ring(id,p.x,p.y,110,40,200,'138,208,255');addNum(p.x,p.y-60,'闪',true);return true;}},
 u_lb_yx:{n:'无量玉像',d:s=>`每 12 秒在原地留下一尊玉像 5 秒，把附近的小怪都引过去，最后炸开`,
  tick(dt,id,b,st){st.yx=(st.yx||0)+dt;if(st.yx<12)return;st.yx=0;const p=player;u64Zone(id,p.x,p.y,260,5,0,{lure:1,c:'200,230,255',end:z=>u64Ring(id,z.x,z.y,170,80,300,'200,230,255')});addNum(p.x,p.y-70,'玉像',true);}},
 // ---- 一阳指 ----
 u_yy_lx:{n:'一阳疗伤',d:s=>`每用${s}点倒一个敌人回 0.4% 生命（每秒最多 2%）`,
  kill(e,id,b){const st=V64S();if(b.time-(st.lxT||0)>1){st.lxT=b.time;st.lxA=0;}if(st.lxA<.02){st.lxA+=.004;healPct(.004);}}},
 u_yy_sy:{n:'三阳开泰',d:s=>`同一个敌人被点中第 3 下时定身 1.5 秒（每个敌人只一次）`,
  hit(e,base,id,b){if(e.v64sy===-1)return;e.v64sy=(e.v64sy||0)+1;if(e.v64sy>=3){e.v64sy=-1;stun(e,1.5);addNum(e.x,e.y-e.r-12,'定',false);}}},
 u_yy_zc:{n:'一指禅',d:s=>`同一个敌人每被点一指，之后${s}对它多打 3%（最多多打四成五）`,
  hit(e,base,id,b){const n=Math.min(15,e.v64zc||0);if(n)dmgA(e,base*.03*n,0,0,0);e.v64zc=n+1;}},
 u_yy_ly:{n:'六脉同源',d:s=>`每点第 4 指，指力化作一道剑气直直贯穿出去`,
  cast(id,cd,b){if(u64Cnt('ly',4)){const p=player,e=nearest(p.x,p.y,700);if(e)u64Bolt(id,p.x,p.y-8,e.x,e.y,{sp:1200,r:10,dmg:55,life:.7,pierce:99,col:'#ffe890'});}return cd;}},
 // ---- 六脉神剑 ----
 u_lm_sl:{n:'时灵时不灵',d:s=>`每次出剑看运气：三成机会威力翻三倍；连着两次不灵，第三次一定灵`,
  cast(id,cd,b){const st=V64S();if(Math.random()<.3||(st.slX||0)>=2){st.slX=0;st.slU=b.time+.5;addNum(player.x,player.y-60,'灵！',true);}else{st.slX=(st.slX||0)+1;st.slU=0;}return cd;},
  hit(e,base,id,b){if(b.time<(V64S().slU||0))dmgA(e,base*2,0,0,0);}},
 u_lm_wx:{n:'无形剑气',d:s=>`剑气穿过的敌人身上留下剑痕，1 秒后剑痕炸开，再打六成`,
  hit(e,base,id,b){if((e.v64wx||0)>b.time)return;e.v64wx=b.time+1;u64Later(1,()=>{if(!e.dead){u64Do(id,()=>dmgEnemy(e,base*.6,0,0,0));puff(e.x,e.y,5,'#fff0a0',140,2,.3);}});}},
 u_lm_tl:{n:'天龙寺剑阵',d:s=>`每出满 6 剑，在身边布下六柄剑阵 3 秒，刺伤靠近的敌人`,
  cast(id,cd,b){if(u64Cnt('tl',6)){const p=player;for(let i=0;i<6;i++){const a=i/6*6.283;u64Zone(id,p.x+Math.cos(a)*110,p.y+Math.sin(a)*110,50,3,14,{c:'255,240,160',sword:1});}addNum(p.x,p.y-70,'剑阵',true);}return cd;}},
 u_lm_wy:{n:'王姑娘指点',d:s=>`每 10 秒王语嫣点出一个强敌的破绽：5 秒内${s}打它伤害翻倍`,
  tick(dt,id,b,st){st.wy=(st.wy||0)+dt;if(st.wy<10)return;const e=u64Big()||nearest(player.x,player.y,600);if(!e)return;st.wy=0;e.v64wy=b.time+5;u64fx(e.x,e.y,e.r+30,'255,120,160',.8);addNum(e.x,e.y-e.r-20,'破绽',true);},
  hit(e,base,id,b){if((e.v64wy||0)>b.time)dmgA(e,base,0,0,0);}},
 // ---- 太极 ----
 u_tj_hf:{n:'后发制人',d:s=>`挨打后 2 秒内，${s}伤害翻倍`,
  hurt(L,id,b){V64S().hfU=b.time+2;},hit(e,base,id,b){if(b.time<(V64S().hfU||0))dmgA(e,base,0,0,0);}},
 u_tj_sl:{n:'四两拨千斤',d:s=>`飞到身边的敌方子弹被拨回去，反打敌人（0.4 秒拨一颗）`,
  tick(dt,id,b,st){if(b.time<(st.sl||0))return;const p=player;for(const bl of b.ebul){if(bl.own||bl.boss)continue;if(Math.hypot(bl.x-p.x,bl.y-p.y)<110){bl.own=true;bl.vx*=-1.3;bl.vy*=-1.3;bl.dmg=34;st.sl=b.time+.4;puff(bl.x,bl.y,4,'#e8f4ff',120,2,.25);break;}}}},
 u_tj_jq:{n:'太极剑圈',d:s=>`每 8 秒用剑画一个大圆，圆里的敌人 3 秒内不停受伤`,
  tick(dt,id,b,st){st.jq=(st.jq||0)+dt;if(st.jq<8)return;st.jq=0;const p=player;u64Zone(id,p.x,p.y,170,3,18,{c:'232,244,255'});addNum(p.x,p.y-70,'剑圈',true);}},
 u_tj_yy:{n:'阴阳调和',d:s=>`太极一阴一阳交替：阴时回 1% 生命，阳时这一轮多打三成`,
  cast(id,cd,b){const st=V64S();st.yyY=!st.yyY;st.yyU=b.time+.8;if(!st.yyY)healPct(.01);return cd;},
  hit(e,base,id,b){const st=V64S();if(st.yyY&&b.time<st.yyU)dmgA(e,base*.3,0,0,0);}},
 // ---- 生死符 ----
 u_zm_wz:{n:'唯我独尊',d:s=>`${s}每打中 20 下，本场所有伤害 +4%（最多 +40%）`,
  hit(e,base,id,b){const st=V64S();st.wzH=(st.wzH||0)+1;if(st.wzH>=20&&(st.wz||0)<10){st.wzH=0;st.wz=(st.wz||0)+1;if(st.wz===10)addNum(player.x,player.y-60,'唯我独尊',true);}},
  mul(){const st=V64S();return .04*(st.wz||0);}},
 u_zm_fz:{n:'生死符发作',d:s=>`带符的敌人每秒有一成五的机会发作：痒得乱跑 1.5 秒，还掉血`,
  tick(dt,id,b,st){st.fz=(st.fz||0)+dt;if(st.fz<1)return;st.fz=0;u64Do(id,()=>{for(const e of b.enemies)if(!e.dead&&(e.fu||0)>0&&Math.random()<.15){fear(e,1.5);dmgEnemy(e,14,0,0,0);puff(e.x,e.y-6,4,'#9affd8',100,2,.3);}});}},
 u_zm_hb:{n:'寒冰为符',d:s=>`带符的敌人死时，符化成寒冰，冻住身边的敌人`,
  killAny(e,id,b){if(!((e.fu||e._v64fu||0)>0)||!u64Rate('hb',8))return;for(const o of u64Near(e.x,e.y,100))chill(o,3,1.2);u64fx(e.x,e.y,100,'191,239,255',.4);}},
 u_zm_jt:{n:'九天九部',d:s=>`每 12 秒灵鹫宫九部女弟子出手：最多九道剑光落在带符的敌人身上`,
  tick(dt,id,b,st){st.jt=(st.jt||0)+dt;if(st.jt<12)return;const L=b.enemies.filter(e=>!e.dead&&(e.fu||0)>0).slice(0,9);if(!L.length)return;st.jt=0;
    L.forEach((e,i)=>u64Later(i*.08,()=>{if(!e.dead){u64Ring(id,e.x,e.y,60,40,80,'154,255,216');}}));addNum(player.x,player.y-70,'九天九部',true);}},
 // ---- 打狗棒法 ----
 u_bf_jy:{n:'丐帮聚义',d:s=>`每 15 秒叫来两个丐帮弟子 8 秒，在你两边抡棒打附近的敌人`,
  tick(dt,id,b,st){st.jy=(st.jy||0)+dt;if(st.jy<15)return;st.jy=0;const p=player;for(const dx of [-120,120])u64Zone(id,p.x+dx,p.y,90,8,16,{c:'255,192,112',follow:dx});addNum(p.x,p.y-70,'丐帮弟子',true);}},
 u_bf_gz:{n:'打狗阵法',d:s=>`被绊倒（定住）的敌人会绊倒身边的同伴`,
  hit(e,base,id,b){if(!(e.stunT>0)||(b._v64gz||0)>b.time)return;b._v64gz=b.time+.3;for(const o of u64Near(e.x,e.y,80))if(o!==e&&!o.big)stun(o,.5);u64fx(e.x,e.y,80,'255,192,112',.3);}},
 u_bf_ls:{n:'痛打落水狗',d:s=>`打定住、变慢、吓跑的敌人多打六成`,
  hit(e,base,id,b){if(e.stunT>0||e.slowT>0||e.fearT>0||e.frozenT>0)dmgA(e,base*.6,0,0,0);}},
 u_bf_jh:{n:'叫化鸡',d:s=>`每用${s}打死 30 个敌人，捡到一只叫化鸡，回 5% 生命`,
  kill(e,id,b){if(u64Cnt('jh',30)){healPct(.05);addNum(player.x,player.y-60,'叫化鸡',true);}}},
 // ---- 九阴白骨爪 ----
 u_jn_wz:{n:'五指洞穿',d:s=>`连抓同一个敌人 5 下，第 5 下抓穿：精英掉 5% 生命、首领掉 1.5%，小怪直接毙命`,
  hit(e,base,id,b){e.v64wz=(e.v64wz||0)+1;if(e.v64wz<5)return;e.v64wz=0;if(!e.big){u64Hit(e,e.hp+1);return;}u64Hit(e,e.maxHp*(e===b.boss?.015:.05));puff(e.x,e.y,8,'#c080ff',160,3,.35);}},
 u_jn_zg:{n:'九阴总纲',d:s=>`每 20 秒参悟一次总纲：你会的所有武功立刻各出一招`,
  tick(dt,id,b,st){st.zg=(st.zg||0)+dt;if(st.zg<20)return;st.zg=0;addNum(player.x,player.y-70,'九阴总纲',true);for(const k of Object.keys(run.skills)){if(k==='wrench'||!SK[k])continue;const lv=run.skills[k];try{withSk(k,lv,()=>withLvm(lvMul(lv),()=>fireSkillBase(k,lv)));}catch(err){wlErr(err,'v64.zg');}}}},
 u_jn_ts:{n:'铜尸铁尸',d:s=>`每一爪有一成五的概率，暗处再补一爪（七成威力，带流血）`,
  hit(e,base,id,b){if(Math.random()<.15){dmgA(e,base*.7,0,0,0);bleed(e,1,4,8);}}},
 u_jn_yz:{n:'夜战',d:s=>`敌人越多越凶：身边每有一个敌人，${s}多打 2%（最多四成）`,
  hit(e,base,id,b){const st=V64S();if(b.time>(st.yzT||0)){st.yzT=b.time+.5;st.yzN=Math.min(20,u64Near(player.x,player.y,300).length);}if(st.yzN)dmgA(e,base*.02*st.yzN,0,0,0);}},
 // ---- 吸星大法 ----
 u_xx_fs:{n:'异种真气',d:s=>`每吸一下积一点异种真气，积满 50 点控制不住，一口气全打回敌群`,
  hit(e,base,id,b){const st=V64S();st.fs=(st.fs||0)+1;if(st.fs>=50){st.fs=0;const p=player;u64Later(0,()=>{u64Ring(id,p.x,p.y,230,90,400,'176,144,255');shake(6);addNum(p.x,p.y-70,'异种真气',true);});}}},
 u_xx_xg:{n:'吸干内力',d:s=>`被${s}打中的敌人越吸越弱：每中一下伤害 -3%，最多 -45%`,
  hit(e,base,id,b){if(e.v64d0==null)e.v64d0=e.dmg;if(e.dmg>e.v64d0*.55)e.dmg*=.97;}},
 u_xx_ql:{n:'吸星擒龙',d:s=>`每 15 秒把场上最强的精英或宿敌一口吸到身前，定住 1 秒`,
  tick(dt,id,b,st){st.ql=(st.ql||0)+dt;if(st.ql<15)return;let e=null;for(const o of b.enemies)if(!o.dead&&o.big&&o!==b.boss&&!(o.charmT>0)&&(!e||o.hp>e.hp))e=o;if(!e)return;st.ql=0;const p=player,a=Math.atan2(e.y-p.y,e.x-p.x);u64line(p.x,p.y,e.x,e.y,'176,144,255');e.x=p.x+Math.cos(a)*90;e.y=p.y+Math.sin(a)*90;stun(e,1);u64fx(e.x,e.y,e.r+30,'176,144,255',.5);addNum(e.x,e.y-e.r-20,'擒龙',true);}},
 u_xx_hn:{n:'海纳百川',d:s=>`每用${s}吸死一个敌人，本局${s}永久多打 0.2%（最多三成）`,
  kill(e,id,b){run.v64hn=Math.min(150,(run.v64hn||0)+1);},hit(e,base,id,b){const n=run.v64hn||0;if(n)dmgA(e,base*.002*n,0,0,0);}},
 // ---- 黯然销魂掌 ----
 u_ar_sd:{n:'神雕',d:s=>`每 10 秒神雕从天上扑下，重击场上最强的敌人，把它身边的小怪扇飞`,
  tick(dt,id,b,st){st.sd=(st.sd||0)+dt;if(st.sd<10)return;const e=u64Big()||densest(560);if(!e)return;st.sd=0;const x=e.x,y=e.y;u64fx(x,y,120,'255,154,122',.6);u64Later(.35,()=>{u64Ring(id,x,y,120,90,420,'255,154,122');shake(5);});addNum(x,y-60,'神雕',true);}},
 u_ar_sl:{n:'十六年',d:s=>`等得越久越狠：每过 16 秒，${s}多打 8%（本场最多 64%）`,
  hit(e,base,id,b){const n=Math.min(8,Math.floor((b.time||0)/16));if(n)dmgA(e,base*.08*n,0,0,0);}},
 u_ar_hb:{n:'魂不守舍',d:s=>`打中的小怪两成概率魂飞魄散：呆立 2 秒，这期间再挨${s}伤害翻倍`,
  hit(e,base,id,b){if((e.v64hb||0)>b.time){dmgA(e,base,0,0,0);return;}if(!e.big&&Math.random()<.2){e.v64hb=b.time+2;stun(e,2);}}},
 u_ar_xs:{n:'行尸走肉',d:s=>`被${s}打死的敌人留下一道怨魂 3 秒，缠住身边的敌人掉血、变慢`,
  kill(e,id,b){if(!u64Rate('xs',5))return;u64Zone(id,e.x,e.y,70,3,8,{fn:o=>chill(o,1,.5),c:'255,154,122'});}}};
// 每门十种（替换 v62 的表）：[效果, 名字]；独有的名字就是 V64U 里的 n
const V64PICK={
 xianglong:['sig','u_xl_ql','u_xl_bw','u_xl_lz','u_xl_hj',['big','亢龙有悔'],['echo','双龙取水'],['dragon','时乘六龙'],['nova','震惊百里'],['kill','羝羊触藩']],
 dugu:['sig','u_dg_ld','u_dg_jz','u_dg_qb','u_dg_gy',['first','破剑式'],['exec','破气式'],['crit','破箭式'],['chain','破鞭式'],['stun','破掌式']],
 tanzhi:['sig','u_tz_bh','u_tz_qm','u_tz_lj','u_tz_jl',['home','弹无虚发'],['split','落英缤纷'],['crit','石破天惊'],['stun','兰花拂穴手'],['rain','桃花影落']],
 hama:['sig','u_hm_nl','u_hm_gq','u_hm_sz','u_hm_bt',['poison','白驼蛇毒'],['kill','毒发攻心'],['big','蛤蟆吞天'],['fear','西毒疯魔'],['echo','蛙鸣回荡']],
 yunv:['sig','u_yn_yf','u_yn_hb','u_yn_sx','u_yn_tl',['frost','寒玉床'],['chain','浪迹天涯'],['home','冰魄银针'],['mark','心有灵犀'],['echo','柳荫联句']],
 qiankun:['sig','u_qk_ny','u_qk_lh','u_qk_lp','u_qk_hw',['big','第七层'],['totem','光明顶'],['pull','挪移万物'],['echo','借力打力'],['fear','狮子吼']],
 jiuyang:['sig','u_jy_tq','u_jy_ht','u_jy_hz','u_jy_my',['burn','至阳'],['buff','生生不息'],['kill','烈日焚身'],['vamp','九阳回春'],['orbit','金刚不坏']],
 lingbo:['sig','u_lb_bm','u_lb_gz','u_lb_sb','u_lb_yx',['trail','步步生莲'],['orbit','逍遥游'],['dash','神行百变'],['haste','罗袜生尘'],['echo','镜花水月']],
 yiyang:['sig','u_yy_lx','u_yy_sy','u_yy_zc','u_yy_ly',['chain','点苍'],['burn','纯阳指力'],['mark','南帝一怒'],['crit','金刚指'],['home','隔空点穴']],
 liumai:['sig','u_lm_sl','u_lm_wx','u_lm_tl','u_lm_wy',['split','少商剑'],['chain','商阳剑'],['big','中冲剑'],['crit','关冲剑'],['home','少冲剑']],
 taiji:['sig','u_tj_hf','u_tj_sl','u_tj_jq','u_tj_yy',['orbit','揽雀尾'],['pull','云手'],['chain','连绵不绝'],['stun','单鞭'],['frost','如封似闭']],
 zhemei:['sig','u_zm_wz','u_zm_fz','u_zm_hb','u_zm_jt',['kill','符毒攻心'],['charm','群奴俯首'],['poison','痒入骨髓'],['echo','天山折梅'],['mark','生死簿']],
 bangfa:['sig','u_bf_jy','u_bf_gz','u_bf_ls','u_bf_jh',['stun','绊字诀'],['big','劈字诀'],['crit','戳字诀'],['pull','引字诀'],['mark','封字诀']],
 jiuyin:['sig','u_jn_wz','u_jn_zg','u_jn_ts','u_jn_yz',['bleed','九阴白骨爪'],['kill','摧心掌'],['dragon','白蟒鞭'],['fear','九阴鬼影'],['exec','大伏魔拳']],
 xixing:['sig','u_xx_fs','u_xx_xg','u_xx_ql','u_xx_hn',['vamp','吸星'],['pull','隔空吸物'],['poison','化功大法'],['charm','一统江湖'],['gold','黑木崖']],
 anran:['sig','u_ar_sd','u_ar_sl','u_ar_hb','u_ar_xs',['fear','心惊肉跳'],['stun','呆若木鸡'],['echo','徘徊空谷'],['exec','穷途末路'],['vamp','饮恨吞声']]};
for(const id of Object.keys(V64PICK)){const sigN=(V62V[id]||[]).find(x=>x[0]==='sig');V62V[id]=V64PICK[id].map(x=>x==='sig'?['sig',sigN?sigN[1]:'专属']:typeof x==='string'?[x,V64U[x].n]:x);V59V[id]=V62V[id].map(x=>x[0]);}
// 名字和说明：独有的显示“名字 · 独有”
{const _n=v59Name,_d=v59Desc;
 v59Name=function(id,k){if(V64U[k])return V64U[k].n+' · 独有';return _n(id,k);};
 v59Desc=function(id,k){if(V64U[k])return V64U[k].d(SK[id].n);return _d(id,k);};}
// ---- 钩子 ----
function v64U(id){const k=run&&run.v59b&&run.v59b[id];return k&&V64U[k]&&(run.skills[id]||0)>=5?V64U[k]:null;}
function v64Each(fn){if(!run||!run.v59b)return;for(const id of Object.keys(run.v59b)){const U=v64U(id);if(U)fn(U,id);}}
function v64Hit(e,base,id,b){const U=v64U(id);if(U&&U.hit)U.hit(e,base,id,b);}
function v64Mul(){let x=0;v64Each(U=>{if(U.mul)x+=U.mul();});return x;}
function v64Cast(id,cd,b){const U=v64U(id);if(U&&U.cast){const r=U.cast(id,cd,b);if(typeof r==='number')return r;}return cd;}
function v64Kill(e,id,b){const U=v64U(id);if(U&&U.kill)U.kill(e,id,b);v64Each((U2,id2)=>{if(U2.killAny)U2.killAny(e,id2,b);});}
function v64Block(d){const b=battle,p=player;if(!b||b.won||!p||p.inv>0||d<=0)return false;let hit=false;v64Each((U,id)=>{if(!hit&&U.block&&U.block(d,id,b))hit=true;});return hit;}
function v64Hurt(L){const b=battle;if(!b||L<=0)return;v64Each((U,id)=>{if(U.hurt)U.hurt(L,id,b);});}
function v64Tick(dt){const b=battle;if(!b||b.won||b.paused||!run||!run.v59b)return;const st=V64S(),p=player;
  v64Each((U,id)=>{if(U.tick)U.tick(dt,id,b,st);});
  if(st.q.length){const now=b.time,due=st.q.filter(x=>x[0]<=now);st.q=st.q.filter(x=>x[0]>now);for(const [,fn] of due){try{fn();}catch(err){wlErr(err,'v64.q');}}}
  if(st.z.length){for(const z of st.z){z.t+=dt;if(z.follow!=null){z.x=p.x+z.follow;z.y=p.y;}
      if(z.lure){for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-z.x,e.y-z.y)<z.R){const l=Math.hypot(z.x-e.x,z.y-e.y)||1;e.x+=(z.x-e.x)/l*Math.min(l,140*dt);e.y+=(z.y-e.y)/l*Math.min(l,140*dt);}}
      z.k-=dt;if(z.k<=0){z.k=.5;if(!z.quiet||Math.random()<.3)u64fx(z.x,z.y,z.R,z.c,.45);if(z.dmg>0)u64Do(z.id,()=>{for(const e of u64Near(z.x,z.y,z.R)){dmgEnemy(e,z.dmg,0,0,0);if(z.fn&&!e.dead)z.fn(e);}});}
      if(z.t>=z.life&&z.end){try{z.end(z);}catch(err){wlErr(err,'v64.z');}}}
    st.z=st.z.filter(z=>z.t<z.life);if(st.z.length>80)st.z.splice(0,st.z.length-80);}}
