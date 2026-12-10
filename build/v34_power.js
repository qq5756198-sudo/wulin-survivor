// ================= v34：强敌随层数加强 + 强敌增益 =================
// 精英、异种、首领、宿敌：每层生命/伤害都往上抬，并随机带上若干“强敌增益”（层数越高越多）
Object.assign(AFX,{
  jin:{n:'金身',d:'每 10 秒罩上护体真气，先挡掉一截伤害'},
  ren:{n:'坚韧',d:'单次受伤最多掉 2.5% 生命，靠连击和持续伤害磨'},
  nu:{n:'越战越勇',d:'每掉两成生命，速度和伤害各涨一成'},
  mian:{n:'不动如山',d:'不吃减速、定身、冰冻'},
  hui:{n:'回光',d:'生命第一次跌破三成时回复四分之一'},
  dan:{n:'星爆',d:'每 6 秒向四周放一圈飞弹'},
  xi:{n:'噬血',d:'打中你时回复 3% 生命'},
  ying:{n:'影遁',d:'离你太远就瞬移到你身边'},
  jia:{n:'玄甲',d:'受到的伤害少四分之一'}});
Object.assign(AFX_COL,{jin:'#ffd860',ren:'#d8dce8',nu:'#ff7a4a',mian:'#9fe0ff',hui:'#70ff9a',dan:'#d08aff',xi:'#ff4060',ying:'#8a8aff',jia:'#c8a870'});
const PW_KEYS=['jin','ren','nu','mian','hui','dan','xi','ying','jia'];
function pwN(f,boss){const n=f>=20?4:f>=14?3:f>=8?2:f>=3?1:0;return n+(boss&&f>=5?1:0);}
function pwApply(e){const b=battle,f=b.floor||1;e._pw=1;
  const k=Math.max(0,f-3),isB=e===b.boss,hm=isB?1+.03*k:1+.05*k+.0015*k*k,dm=1+.025*k;
  e.hp*=hm;e.maxHp*=hm;e.dmg*=dm;if(e.adm)e.adm*=dm;e.spd*=1+.006*k;
  const boss=e===b.boss,n=Math.max(0,pwN(f,boss)+(e.rival&&f>=3?1:0)-(e===b.elite&&f>=8?1:0));if(!n)return;
  const have=e.afx||[],ks=shuffle(PW_KEYS.filter(x=>!have.includes(x)&&(x!=='fsh'||(e.cfg&&e.cfg.ab)))).slice(0,n);
  e.afx=have.concat(ks);if(e.zhT==null)e.zhT=4;
  if(ks.includes('jia'))e.armor=(e.armor||1)*.75;
  if(ks.includes('jin')){e.jinT=0;e.jinS=0;}
  e.danT=3;e.yingT=6;e.nuS=0;
  e.name=(e.name||'')+' · '+ks.map(x=>AFX[x].n).join(' · ');
  const who=boss?'首领':e.rival?'宿敌':e.champ?'异种':'精英';
  setTimeout(()=>{if(battle===b&&!e.dead)note(`第 ${f} 层${who}增益 · `+ks.map(x=>`${AFX[x].n}：${AFX[x].d}`).join('；'),'#ffb070');},1400);}
function pwUpd(dt){const b=battle,p=player;if(!b||b.won||b.paused)return;b.hz=b.hz||[];
  for(const e of b.enemies){if(e.dead||!e.big)continue;if(!e._pw){pwApply(e);continue;}const a=e.afx;if(!a||!a.length)continue;
    if(a.includes('mian')){e.slowT=0;e.stunT=0;e.chT=0;e.frozenT=0;}
    if(a.includes('jin')){e.jinT-=dt;if(e.jinT<=0){e.jinT=10;e.jinS=e.maxHp*.08;puff(e.x,e.y,14,'#ffd860',200,3,.5);}}
    if(a.includes('nu')){const s=Math.floor((1-e.hp/e.maxHp)/.2);if(s>e.nuS){const m=Math.pow(1.1,s-e.nuS);e.nuS=s;e.spd*=m;e.dmg*=m;if(e.adm)e.adm*=m;puff(e.x,e.y,12,'#ff7a4a',220,3,.5);}}
    if(a.includes('hui')&&!e.huiOn&&e.hp<e.maxHp*.3){e.huiOn=1;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.25);puff(e.x,e.y,30,'#70ff9a',260,4,.6);msg((e.cfg?e.cfg.n:'强敌')+'回光返照！',2,true);}
    if(a.includes('dan')){e.danT-=dt;if(e.danT<=0){e.danT=6;const n=14,o=rand(0,1);for(let i=0;i<n;i++){const g=(i+o)/n*Math.PI*2;b.ebul.push({x:e.x,y:e.y,vx:Math.cos(g)*175,vy:Math.sin(g)*175,r:6,dmg:Math.round(10+(b.floor||1)*.8),life:4});}puff(e.x,e.y,16,'#d08aff',240,3,.4);}}
    if(a.includes('ying')){e.yingT-=dt;if(e.yingT<=0){e.yingT=8;if(Math.hypot(e.x-p.x,e.y-p.y)>340){puff(e.x,e.y,20,'#8a8aff',220,3,.5);const g=rand(0,6.28);e.x=p.x+Math.cos(g)*180;e.y=p.y+Math.sin(g)*140;puff(e.x,e.y,20,'#8a8aff',220,3,.5);}}}}}
{const _ub=updateBattle;updateBattle=function(dt){_ub(dt);try{pwUpd(dt);}catch(e){console.error(e);}};}
// 金身挡伤 + 坚韧封顶：包住两种伤害入口
function pwGuard(fn){return function(e,...r){if(!e||e.dead||!e.afx||!(e.jinS>0||e.afx.includes('ren')))return fn.call(this,e,...r);
  const h0=e.hp,BIG=1e9;e.hp+=BIG;const out=fn.call(this,e,...r);if(e.dead)return out;
  let loss=h0+BIG-e.hp;if(e.jinS>0){const s=Math.min(e.jinS,loss);e.jinS-=s;loss-=s;if(e.jinS<=0)puff(e.x,e.y,10,'#ffd860',180,2,.3);}
  if(e.afx.includes('ren'))loss=Math.min(loss,e.maxHp*.025);
  e.hp=h0-loss;if(e.hp<=0)killEnemy(e);return out;};}
dmgEnemy=pwGuard(dmgEnemy);rawDmg=pwGuard(rawDmg);
{const _h=hurt;hurt=function(d){const r=_h.apply(this,arguments);const b=battle;if(b&&player)for(const e of b.enemies)
  if(!e.dead&&e.afx&&e.afx.includes('xi')&&Math.hypot(e.x-player.x,e.y-player.y)<e.r*(e.sc||1)+90){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.03);puff(e.x,e.y,6,'#ff4060',120,2,.3);}return r;};}
