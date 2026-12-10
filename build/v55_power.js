// ================= v55：取消宿敌赌约；每个精英、宿敌、首领多一个看得见、躲得开的强力技能 =================
// ---------- 1. 战书赌约取消 ----------
rvWagerAsk=function(b){if(b)b.rvWgAsk=0;};
Object.assign(RELICS.rv_zhan,{d:'击败宿敌时，额外 +60 晶石'});
Object.assign(RELICS.rv_dupan,{d:'击败宿敌时，25% 几率宿敌遗物多挑一件'});
Object.assign(RELICS.rv_touzi,{d:'宿敌闯场时掷一次骰：1–3 点他生命 -15%，4–6 点你本场伤害 +15%',lore:'六面都是六。赌坊说这不合规矩，你说这是外星规矩。'});

// ---------- 2. 强力技能 ----------
// 机制：met 天坠 / cage 囚笼 / laser 扫射 / vortex 引力 / spiral 螺旋弹幕 / mark 死亡印记 / blink 连环瞬杀 / gold 金身 / safe 安全区 / cross 十字斩 / rage 狂化 / guard 召卫
const V55={
 // 第一幕精英
 'el:mantis':['blink','螳刀三连闪'],'el:siege':['met','攻城炮齐射'],'el:bomber':['mark','定时炸药'],
 'el:acid':['safe','酸雨覆盖'],'el:brood':['guard','孵化近卫'],'el:spore':['vortex','孢子漩涡'],
 'el:shade':['blink','影步刺杀'],'el:marine':['cross','火力封锁线'],'el:sniper':['laser','狙击扫射'],
 // 第二幕精英
 'el:kobr':['rage','狂战血怒'],'el:same':['cage','鲨群围猎'],'el:kobg':['met','金币雨'],
 'el:flamer':['spiral','烈焰回旋'],'el:priest':['gold','圣焰金身'],'el:shield':['gold','盾阵不破'],
 'el:eng':['cross','激光栅栏'],'el:hunter':['mark','追踪锁定'],'el:mirror':['blink','镜面穿梭'],
 // 第三幕精英
 'el:fold':['cage','空间折叠'],'el:mirr':['blink','镜中人'],'el:rift':['vortex','裂隙吞噬'],
 'el:adapt':['gold','适应外壳'],'el:graft':['rage','嫁接狂化'],'el:stele':['safe','碑文禁域'],
 'el:grav':['vortex','重力坍缩'],'el:chain':['cross','锁链审判'],'el:bheng':['met','天平砸落'],
 // 宿敌
 'rv:lie':['blink','裂锋三连斩'],'rv:ting':['met','万雷天降'],'rv:lan':['spiral','潮汐回旋'],'rv:ying':['laser','鹰眼扫射'],
 'rv:xue':['vortex','血蛭吸噬'],'rv:gui':['mark','夜枭索命'],'rv:chixiao':['cross','赤霄十字斩'],'rv:mujia':['gold','岩甲不动'],
 'rv:yisela':['cage','光翼囚笼'],'rv:kalong':['laser','歼灭光束'],'rv:yan':['met','熔核陨落'],'rv:ling':['safe','精神领域'],
 'rv:lanpo':['blink','虚空连闪'],'rv:jingsheng':['cage','镜像牢笼'],'rv:tui':['rage','蜕皮狂化'],'rv:afu':['mark','毒针标记'],
 'rv:jun':['safe','天平裁量'],'rv:jiangying':['spiral','绛焰旋舞'],
 // 首领
 'bs:jianhun':['laser','主炮扫射'],'bs:queen':['guard','御前虫卫'],'bs:capt':['met','舰队轰炸'],
 'bs:gesa':['cross','冠军十字斩'],'bs:flame':['spiral','双子日轮'],'bs:zero':['safe','格式化领域'],
 'bs:lingkong':['cage','折叠囚笼'],'bs:tianmo':['vortex','造物吞噬'],'bs:moheng':['mark','黑洞判决'],
 'bs:zhuyin':['laser','烛照九幽'],'bs:wanxiang':['blink','万相无影'],'bs:yaoheng':['safe','曜衡天律'],
};
const V55D={met:'天上砸下几团重炮，看地上的红圈躲',cage:'一圈弹幕把你围住往里收，从缺口或冲刺出去',laser:'一道光束扫过来，看红线躲',vortex:'把你往他身边吸，冲刺能挣脱',
 spiral:'螺旋弹幕',mark:'在你脚下打三次标记，标记会炸，别站着',blink:'连着瞬移到你身边砍，看红圈躲',gold:'金身：几乎不掉血，连打 15 下能打碎，碎了他晕 2 秒',
 safe:'全场要炸，只有绿圈安全，跑进去',cross:'十字斩线，离开红线',rage:'狂化：又快又疼，先拉开',guard:'召出几个很硬的近卫'};
function v55Key(e){const b=battle;if(!e||!b)return null;if(e.rvId)return 'rv:'+e.rvId;if(e===b.elite&&e.cfg&&e.cfg.id)return 'el:'+e.cfg.id;
  if(e===b.boss){if(e.b3)return 'bs:'+e.b3;try{const a=run.act||1;return 'bs:'+(LINES[a][rvLineIdx(a)]||LINES[a][0]).boss;}catch(_){return 'bs:?';}}return null;}
// 分档：第一幕四阶、第二幕五阶、第三幕六阶、结局首领七阶。阶数越高：数量、范围、连段越多，特效越夸张
function v55Tier(e,key){if(e&&e.b7)return 7;const a=run.act||1;return a>=3?6:a===2?5:4;}
const V55COL={4:['#ff7a30','255,122,48'],5:['#ff3040','255,48,64'],6:['#b050ff','176,80,255'],7:['#ffe070','255,224,112']};
const V55TIT={4:'四阶秘技',5:'五阶杀招',6:'六阶神通',7:'七阶 · 天罚'};
function v55D(e){const b=battle;return Math.max(e.adm||0,18+DF(b.floor)*2.4);}
function v55Fx(e,T){const b=battle,c=V55COL[T][1];b.v55fx=b.v55fx||[];
  if(T>=5)b.v55fx.push({k:'pillar',x:e.x,y:e.y,t:0,life:.7+.15*(T-5),w:30+14*(T-5),c});
  if(T>=6)b.v55fx.push({k:'rune',x:e.x,y:e.y,t:0,life:T>=7?3:1.6,R:T>=7?320:170,c,e});
  if(T>=7){b.v55dark=2.6;b.slowT=Math.max(b.slowT||0,.6);for(let i=0;i<3;i++)b.v55fx.push({k:'ring',x:e.x,y:e.y,t:-i*.18,life:.9,R:900,c});}
  shake(4+3*(T-4));}
function v55Cast(e,m,T,D,rage){const b=battle,p=player,g=T-4,col=V55COL[T];
  if(m==='met'){const waves=T>=6?2:1;for(let w=0;w<waves;w++){const n=4+2*g+(rage?2:0);for(let i=0;i<n;i++){const a=rand(0,6.28),r=i?rand(40,170+20*g):0;
      b.v55.push({k:'met',x:p.x+Math.cos(a)*r+(p.vx||0)*.4,y:p.y+Math.sin(a)*r*.75+(p.vy||0)*.4,r:70+12*g,t:-i*(.32-.04*g)-w*1.4,land:1.05,D:D*1.3,T,fire:T>=7});}}}
  else if(m==='cage'){const rings=1+(T>=6?1:0)+(T>=7?1:0);for(let w=0;w<rings;w++){const n=24+4*g,gap=Math.floor(rand(0,n)),R=270+30*w,gw=T>=6?1:2;
      b.v55.push({k:'cagew',t:-w*.9,n,gap,R,gw,v:100+10*g,D:D*.8,c:col[0]});}}
  else if(m==='laser'){const a0=Math.atan2(p.y-e.y,p.x-e.x),dir=Math.random()<.5?1:-1,nb=[1,1,2,4][g];for(let i=0;i<nb;i++)b.v55.push({k:'laser',e,a0:a0-dir*1.2+i*6.283/nb,da:dir*(nb>2?3.4:2.4),t:0,warn:.9,dur:2.2+.3*g,D:D*.9,hk:0,w:22+4*g,T});e.v54Hold=3.1+.3*g;}
  else if(m==='vortex'){b.v55.push({k:'vortex',e,t:0,dur:2.5+.3*g,pull:120+30*g,D:D*.6,hk:0,T,ek:0});}
  else if(m==='spiral'){b.v55.push({k:'spiral',e,t:0,dur:(rage?3.6:3)+.3*g,arms:[2,3,4,6][g],D:D*.55,a:rand(0,6.28),ek:0,c:col[0]});e.v54Hold=3.2+.3*g;}
  else if(m==='mark'){const n=[3,3,4,5][g];for(let i=0;i<n;i++)b.v55.push({k:'mark',t:-i*(1-.1*g),fuse:1.1,r:110+15*g,D:D*1.2,T,ring:T>=7});}
  else if(m==='blink'){const n=[2,3,4,5][g];for(let i=0;i<n;i++)b.v55.push({k:'blink',e,t:-i*(.75-.06*g),warn:.55,r:90+8*g,D:D*1.15,T});}
  else if(m==='gold'){e.v55Gold=[4,5,5,6][g];e.v55GoldNeed=[10,15,20,25][g];e.v55GoldN=0;b.parts.push({ring:true,x:e.x,y:e.y,r:10,R:(e.r||30)*2.2,life:.5,max:.5,col:'rgba(255,215,90,'});}
  else if(m==='safe'){const nz=[3,3,2,2][g],r=[110,100,90,85][g],zs=[],a=rand(0,6.28);zs.push({x:p.x+Math.cos(a)*rand(140,230),y:p.y+Math.sin(a)*rand(100,170)});
    for(let i=1;i<nz;i++){const q=a+2.1*i;zs.push({x:p.x+Math.cos(q)*rand(260,380),y:p.y+Math.sin(q)*rand(180,280)});}b.v55.push({k:'safe',t:0,warn:[3,2.8,2.6,2.4][g]*(rage?.88:1),zs,r,D:D*1.5,T});}
  else if(m==='cross'){const a=rand(0,1.57),nw=[1,2,3,4][g];for(let w=0;w<nw;w++)b.v55.push({k:'cross',t:-w*(1.1-.1*g),warn:.9,x:null,y:null,a:a+w*.785,D:D*1.2,wd:60+7*g,T});}
  else if(m==='rage'){e.v55Rage=5+g;if(!e._v55Spd){e._v55Spd=e.spd;e._v55Dm=1.4+.1*g;e.spd*=1.5+.2*g;e.dmg*=e._v55Dm;}}
  else if(m==='guard'){const n=3+g+(rage?1:0);for(let i=0;i<n;i++){const a=i/n*6.28,q=spawnEnemy('shell',e.x+Math.cos(a)*90,e.y+Math.sin(a)*70);if(!q)continue;q.hp*=4+g;q.maxHp*=4+g;q.sc=1.3+.05*g;q.dmg*=1.3;q.born=b.time;q.v55Guard=1;}}}
function v55Use(e,key){const b=battle,sk=V55[key]||['met','强招'],m=sk[0],D=v55D(e),rage=e.rage||e.hp<e.maxHp*.4,T=v55Tier(e,key);b.v55=b.v55||[];
  const who=(e.rvId&&RIVALS[e.rvId]?RIVALS[e.rvId].n:((e.cfg&&e.cfg.n)||e.name||'强敌').split(' · ').pop());
  if(T>=7)msg(`绝技 · ${sk[1]}！`,2.6,true);else msg(`${who} · ${V55TIT[T]}：${sk[1]}！`,2.2,true);sfx('boom');
  if(!run.v55Seen)run.v55Seen={};if(!run.v55Seen[key]){run.v55Seen[key]=1;note(`${sk[1]}：${V55D[m]}`,'#ff9a72');}
  v55Fx(e,T);v55Cast(e,m,T,D,rage);
  // 七阶：主招之后 1.2 秒再接一招副招
  if(T>=7){const pool=['met','cross','mark','spiral','cage'].filter(x=>x!==m);(b.v55q=b.v55q||[]).push({t:b.time+1.2,e,m:pick(pool),D});}}
// 冷却：精英/宿敌开场 7 秒第一次，之后每 16 秒；首领 10 秒第一次，之后每 14 秒；残血再快三成
function v55Upd(dt){const b=battle,p=player;if(!b||b.won||b.paused||state!=='battle')return;const t=b.time;b.v55=b.v55||[];
  for(const e of b.enemies){if(e.dead)continue;const key=e.v55K!==undefined?e.v55K:(e.v55K=v55Key(e));if(!key)continue;
    const boss=key.startsWith('bs:');if(e.v55T==null)e.v55T=boss?10:7;if(e.immune||e.subOn)continue;
    e.v55T-=dt;if(e.v55T<=0){e.v55T=(boss?14:16)*(e.rage||e.hp<e.maxHp*.4?.7:1);try{v55Use(e,key);}catch(err){console.error(err);}}
    if(e.v55Gold>0){e.v55Gold-=dt;if(e.v55Gold<=0){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05);note('金身撑过去了，他回了一口血','#ffd23c');}}
    if(e.v55Rage>0){e.v55Rage-=dt;if(Math.random()<.4)puff(e.x,e.y-20,1,'#ff4030',80,3,.4);if(e.v55Rage<=0&&e._v55Spd){e.spd=e._v55Spd;e._v55Spd=0;e.dmg/=e._v55Dm||1.5;}}}
  if(b.v55q&&b.v55q.length){const due=b.v55q.filter(q=>t>=q.t);b.v55q=b.v55q.filter(q=>t<q.t);for(const q of due)if(q.e&&!q.e.dead)try{v55Cast(q.e,q.m,7,q.D,true);b.v55fx.push({k:'pillar',x:q.e.x,y:q.e.y,t:0,life:.6,w:60,c:V55COL[7][1]});}catch(err){console.error(err);}}
  if(b.v55dark>0)b.v55dark-=dt;
  if(b.v55fx)b.v55fx=b.v55fx.filter(f=>{f.t+=dt;if(f.e&&!f.e.dead){f.x=f.e.x;f.y=f.e.y;}return f.t<f.life;});
  b.v55=b.v55.filter(h=>{h.t+=dt;const dd=(x,y)=>Math.hypot(p.x-x,p.y-y);
    if(h.k==='met'){if(h.t>=h.land&&!h.done){h.done=1;if(dd(h.x,h.y)<h.r)hurt(Math.round(h.D));fxSpr('boom',h.x,h.y,1.6+.25*(h.T-4),22);shake(5+h.T-4);sfx('boom');
        if(h.fire)b.hz.push({k:'pool',x:h.x,y:h.y,r:h.r*.7,t:0,grow:.3,life:2.5,dmg:h.D*.25,col:'#ffd060'});}return h.t<h.land+.3;}
    if(h.k==='cagew'){if(h.t<0)return true;const p0=player;for(let i=0;i<h.n;i++){if(Math.abs(i-h.gap)<=h.gw)continue;const a=i/h.n*6.28,x=p0.x+Math.cos(a)*h.R,y=p0.y+Math.sin(a)*h.R*.8;
        b.ebul.push({x,y,vx:-Math.cos(a)*h.v,vy:-Math.sin(a)*h.v*.8,r:9,dmg:h.D,life:2.4,boss:true,cb:h.c});}return false;}
    if(h.k==='laser'){const e=h.e;if(!e||e.dead)return false;const k=Math.max(0,Math.min(1,(h.t-h.warn)/h.dur));h.a=h.a0+h.da*k;
      if(h.t>h.warn){const ux=Math.cos(h.a),uy=Math.sin(h.a),rx=p.x-e.x,ry=p.y-e.y,along=rx*ux+ry*uy,perp=Math.abs(rx*uy-ry*ux);h.hk-=dt;if(along>0&&along<950&&perp<h.w+4&&h.hk<=0){h.hk=.4;hurt(Math.round(h.D));}}
      return h.t<h.warn+h.dur;}
    if(h.k==='vortex'){const e=h.e;if(!e||e.dead)return false;if(!(p.dashT>0)){const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;if(d>60){p.x+=dx/d*h.pull*dt;p.y+=dy/d*h.pull*dt;}}
      h.hk-=dt;if(dd(e.x,e.y)<(e.r||30)+90&&h.hk<=0){h.hk=.5;hurt(Math.round(h.D));}if(Math.random()<.5)puff(e.x+rand(-200,200),e.y+rand(-150,150),1,'#b090ff',120,2,.5);
      if(h.T>=6){h.ek-=dt;if(h.ek<=0){h.ek=h.T>=7?.5:.9;const n=h.T>=7?16:10,o=rand(0,1);for(let i=0;i<n;i++){const a=(i+o)/n*6.28;b.ebul.push({x:e.x,y:e.y-10,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:7,dmg:h.D,life:3,boss:true});}}}
      return h.t<h.dur;}
    if(h.k==='spiral'){const e=h.e;if(!e||e.dead)return false;h.ek-=dt;if(h.ek<=0){h.ek=.075;h.a+=.42;for(let j=0;j<h.arms;j++){const a=h.a+j*6.283/h.arms;b.ebul.push({x:e.x,y:e.y-14,vx:Math.cos(a)*190,vy:Math.sin(a)*190,r:7,dmg:h.D,life:3.5,boss:true,cb:h.c});}}return h.t<h.dur;}
    if(h.k==='mark'){if(h.t<0)return true;if(h.x==null){h.x=p.x;h.y=p.y;}if(h.t>=h.fuse&&!h.done){h.done=1;if(dd(h.x,h.y)<h.r)hurt(Math.round(h.D));fxSpr('boom',h.x,h.y,1.8+.25*(h.T-4),22);shake(6+h.T-4);sfx('boom');
        if(h.ring){for(let i=0;i<12;i++){const a=i/12*6.28;b.ebul.push({x:h.x,y:h.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:7,dmg:h.D*.5,life:2.5,boss:true});}}}return h.t<h.fuse+.25;}
    if(h.k==='blink'){const e=h.e;if(!e||e.dead)return false;if(h.t<0)return true;if(h.x==null){h.x=p.x;h.y=p.y;}
      if(h.t>=h.warn&&!h.done){h.done=1;puff(e.x,e.y,16,'#aaa',200,3,.3);e.x=h.x+rand(-10,10);e.y=h.y+rand(-10,10);e.vx=e.vy=0;if(dd(h.x,h.y)<h.r)hurt(Math.round(h.D));b.flashes.push({x:h.x,y:h.y,r:h.r*1.6,col:'#ffffff',life:.15,max:.15});sfx('slash');
        if(h.T>=6)b.v55fx.push({k:'slash',x:h.x,y:h.y,t:0,life:.25,a:rand(0,3.14),L:h.r*2.6,c:V55COL[h.T][1]});}
      return h.t<h.warn+.15;}
    if(h.k==='safe'){if(h.t>=h.warn&&!h.done){h.done=1;const ok=h.zs.some(z=>dd(z.x,z.y)<h.r);b.flashes.push({x:p.x,y:p.y,r:1400,col:V55COL[h.T][0],life:.35+.1*(h.T-4),max:.35+.1*(h.T-4)});shake(10+2*(h.T-4));sfx('boom');if(!ok)hurt(Math.round(h.D));else addNum(p.x,p.y-40,'躲过',false);}return h.t<h.warn+.3;}
    if(h.k==='cross'){if(h.t<0)return true;if(h.x==null){h.x=p.x;h.y=p.y;}if(h.t>=h.warn&&!h.done){h.done=1;const rx=p.x-h.x,ry=p.y-h.y;let hit=false;
        for(const a of [h.a,h.a+1.5708]){const ux=Math.cos(a),uy=Math.sin(a);if(Math.abs(rx*uy-ry*ux)<h.wd/2+4)hit=true;}if(hit)hurt(Math.round(h.D));shake(6+h.T-4);sfx('slash');
        b.v55fx.push({k:'xflash',x:h.x,y:h.y,a:h.a,t:0,life:.3,wd:h.wd,c:V55COL[h.T][1]});}return h.t<h.warn+.25;}
    return false;});}
// 金身：伤害只剩一成，连打够次数打碎
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){if(e&&e.v55Gold>0&&!e.dead){e.v55GoldN=(e.v55GoldN||0)+1;base*=.1;
    if(e.v55GoldN>=(e.v55GoldNeed||15)){e.v55Gold=0;e.v54Hold=2;e.stunT=Math.max(e.stunT||0,2);msg('金身破了！',1.8,true);shake(10);puff(e.x,e.y,30,'#ffd860',260,4,.6);}}
  return _de.call(this,e,base,...rest);};}
{const _ub=updateBattle;updateBattle=function(dt){const r=_ub.apply(this,arguments);try{v55Upd(dt);}catch(err){console.error(err);}return r;};}
// 画面：预警和特效（预警用正常混合，看得清；光柱、法阵用加法混合，够亮）
{const _df=drawChampFx;drawChampFx=function(){_df.apply(this,arguments);const b=battle;if(!b)return;const t=b.time,p=player,gco=ctx.globalCompositeOperation;try{
  if(b.v55dark>0){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(.55,b.v55dark*.4);ctx.fillStyle='#05000a';ctx.fillRect(p.x-2500,p.y-1800,5000,3600);}
  for(const h of b.v55||[]){const C=V55COL[h.T||4],c0=C[0];ctx.globalCompositeOperation='source-over';
    if(h.k==='met'||h.k==='mark'){if(h.t<0||h.x==null)continue;const T=h.k==='met'?h.land:h.fuse,k=Math.min(1,h.t/T);ctx.globalAlpha=.25;ctx.fillStyle=c0;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r*k,h.r*k*.75,0,0,6.28);ctx.fill();
      ctx.globalAlpha=.9;ctx.strokeStyle=c0;ctx.lineWidth=2+(h.T-4);ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.75,0,0,6.28);ctx.stroke();
      if(h.k==='mark'){ctx.beginPath();ctx.moveTo(h.x-24,h.y);ctx.lineTo(h.x+24,h.y);ctx.moveTo(h.x,h.y-18);ctx.lineTo(h.x,h.y+18);ctx.stroke();}
      if(h.k==='met'&&h.T>=5&&k>.4){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(k-.4)*1.2;ctx.fillStyle=c0;const hy=(1-k)*600;ctx.beginPath();ctx.arc(h.x,h.y-hy,10+4*(h.T-4),0,6.28);ctx.fill();
        ctx.globalAlpha=(k-.4)*.6;ctx.fillRect(h.x-3-(h.T-4),h.y-hy-90,6+2*(h.T-4),90);}}
    else if(h.k==='laser'&&h.e){const e=h.e,ux=Math.cos(h.a??h.a0),uy=Math.sin(h.a??h.a0),on=h.t>h.warn;
      if(!on){ctx.globalAlpha=.4+.25*Math.sin(t*30);ctx.strokeStyle=c0;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(e.x+ux*950,e.y-20+uy*950);ctx.stroke();}
      else{ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.8;ctx.strokeStyle=c0;ctx.lineWidth=h.w*1.6;ctx.beginPath();ctx.moveTo(e.x,e.y-20);ctx.lineTo(e.x+ux*950,e.y-20+uy*950);ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle='#fff8e0';ctx.lineWidth=h.w*.4;ctx.stroke();}}
    else if(h.k==='vortex'&&h.e){const e=h.e;ctx.globalAlpha=.35;ctx.strokeStyle=h.T>=6?c0:'#b090ff';ctx.lineWidth=3+(h.T-4);for(let i=0;i<3+(h.T-4);i++){const R=((t*(120+30*(h.T-4))+i*90)%320)+40;ctx.beginPath();ctx.ellipse(e.x,e.y,R,R*.75,0,0,6.28);ctx.stroke();}
      ctx.globalAlpha=.25;ctx.fillStyle='#4020a0';ctx.beginPath();ctx.ellipse(e.x,e.y,(e.r||30)+90,((e.r||30)+90)*.75,0,0,6.28);ctx.fill();}
    else if(h.k==='blink'&&h.x!=null&&h.t>=0&&!h.done){const k=Math.min(1,h.t/h.warn);ctx.globalAlpha=.4+.4*k;ctx.strokeStyle=c0;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(h.x,h.y,h.r,h.r*.75,0,0,6.28);ctx.stroke();
      ctx.globalAlpha=.25*k;ctx.fillStyle=c0;ctx.fill();}
    else if(h.k==='safe'&&!h.done){const k=h.t/h.warn;ctx.globalAlpha=.12+.18*k+.06*Math.sin(t*20);ctx.fillStyle=c0;ctx.fillRect(p.x-2500,p.y-1800,5000,3600);
      for(const z of h.zs){ctx.globalAlpha=.45;ctx.fillStyle='#30e080';ctx.beginPath();ctx.ellipse(z.x,z.y,h.r,h.r*.75,0,0,6.28);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#c0ffd8';ctx.lineWidth=3;ctx.stroke();}}
    else if(h.k==='cross'&&h.x!=null&&h.t>=0&&!h.done){ctx.globalAlpha=.22+.3*(h.t/h.warn);ctx.strokeStyle=c0;ctx.lineWidth=h.wd;for(const a of [h.a,h.a+1.5708]){const ux=Math.cos(a)*1400,uy=Math.sin(a)*1400;ctx.beginPath();ctx.moveTo(h.x-ux,h.y-uy);ctx.lineTo(h.x+ux,h.y+uy);ctx.stroke();}}}
  ctx.globalCompositeOperation='lighter';
  for(const f of b.v55fx||[]){if(!isFinite(f.x+f.y))continue;const k=f.t/f.life,c=f.c;
    if(f.k==='pillar'){ctx.globalAlpha=(1-k)*.9;const g=ctx.createLinearGradient(0,f.y-700,0,f.y);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},1)`);ctx.fillStyle=g;const w=f.w*(1+k*.6);ctx.fillRect(f.x-w/2,f.y-700,w,700);
      ctx.globalAlpha=(1-k)*.6;ctx.fillStyle=`rgb(${c})`;ctx.beginPath();ctx.ellipse(f.x,f.y,w*1.6,w*.7,0,0,6.28);ctx.fill();}
    else if(f.k==='rune'){const a=Math.min(1,f.t*3)*(1-Math.max(0,(k-.75)*4)),R=f.R*(.6+.4*Math.min(1,f.t*2));ctx.globalAlpha=a*.8;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=3;
      ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.72);ctx.rotate(t*.8);ctx.beginPath();ctx.arc(0,0,R,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.82,0,6.28);ctx.stroke();
      const n=f.R>200?8:6;ctx.beginPath();for(let i=0;i<=n;i++){const q=i*2*6.283/n;const x=Math.cos(q)*R*.82,y=Math.sin(q)*R*.82;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
      ctx.rotate(-t*1.6);for(let i=0;i<n*2;i++){const q=i/(n*2)*6.283;ctx.fillStyle=`rgb(${c})`;ctx.fillRect(Math.cos(q)*R*.91-3,Math.sin(q)*R*.91-3,6,6);}ctx.restore();}
    else if(f.k==='ring'){if(f.t<0)continue;ctx.globalAlpha=(1-k)*.7;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=10*(1-k)+2;ctx.beginPath();ctx.ellipse(f.x,f.y,f.R*k,f.R*k*.72,0,0,6.28);ctx.stroke();}
    else if(f.k==='slash'){ctx.globalAlpha=1-k;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=8*(1-k)+2;ctx.beginPath();ctx.moveTo(f.x-Math.cos(f.a)*f.L/2,f.y-Math.sin(f.a)*f.L/2);ctx.lineTo(f.x+Math.cos(f.a)*f.L/2,f.y+Math.sin(f.a)*f.L/2);ctx.stroke();}
    else if(f.k==='xflash'){ctx.globalAlpha=(1-k)*.9;ctx.strokeStyle=`rgb(${c})`;ctx.lineWidth=f.wd*(1-k*.6);for(const a of [f.a,f.a+1.5708]){const ux=Math.cos(a)*1400,uy=Math.sin(a)*1400;ctx.beginPath();ctx.moveTo(f.x-ux,f.y-uy);ctx.lineTo(f.x+ux,f.y+uy);ctx.stroke();}}}
  ctx.globalCompositeOperation='source-over';
  for(const e of b.enemies){if(e.dead)continue;if(e.v55Gold>0){ctx.globalAlpha=.45+.15*Math.sin(t*12);ctx.strokeStyle='#ffd860';ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y-(e.r||30)*.6,(e.r||30)*(e.sc||1)+10,0,6.28);ctx.stroke();
      ctx.globalAlpha=1;ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe080';ctx.fillText(`${(e.v55GoldNeed||15)-(e.v55GoldN||0)}`,e.x,e.y-(e.r||30)*2-20);}
    if(e.v55Rage>0){ctx.globalAlpha=.25+.1*Math.sin(t*25);ctx.fillStyle='#ff2a10';ctx.beginPath();ctx.arc(e.x,e.y-(e.r||30)*.5,(e.r||30)*1.4+8,0,6.28);ctx.fill();}}
  }catch(err){}ctx.globalAlpha=1;ctx.globalCompositeOperation=gco;};}


// ---------- 3. 三件赌约遗物的新效果 ----------
{const _rd=rvDefeat;rvDefeat=function(e){const b=battle;const r=_rd.apply(this,arguments);try{if(b&&run){if(R('rv_zhan'))b.crystals=(b.crystals||0)+60;if(R('rv_dupan')&&Math.random()<.25){run.rvRelic=(run.rvRelic||0)+1;note('赌坊筹码：宿敌遗物多挑一件','#ffd23c');}}}catch(err){console.error(err);}return r;};}
{const _rs=rvSpawn;rvSpawn=function(){const r=_rs.apply(this,arguments);const b=battle;try{const e=b&&b.rival;if(e&&R('rv_touzi')&&!e._v55tz){e._v55tz=1;const d=1+Math.floor(Math.random()*6);
  if(d<=3){e.hp*=.85;msg(`赌徒骰子：${d} 点，他掉了一成半血`,2.2,true);}else{b.rvTzK=1;msg(`赌徒骰子：${d} 点，你本场伤害 +15%`,2.2,true);}}}catch(err){console.error(err);}return r;};}
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){const b=battle;if(b&&b.rvTzK)base*=1.15;return _de.call(this,e,base,...rest);};}
