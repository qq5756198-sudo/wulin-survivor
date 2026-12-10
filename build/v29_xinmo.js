// ================= v29：心魔难度阶 =================
const XM=[null,
 ['精英多一个词缀'],['小怪生命 +15%'],['商队涨价 25%'],['调息和回血效果 -30%'],['首领和冠军生命 +20%、攻击 +15%'],
 ['开局少 30 晶石'],['小怪移速 +10%'],['小怪伤害 +15%'],['精英再多一个词缀、生命 +20%'],['心魔附体：所有敌人生命再 +20%']];
const XM_LINE=[null,'心魔？我当魔头那些年，心魔见了我得绕道走。','又是你。上回压下去，这回还敢冒头？','心魔说我会输。它上一次说这话，是在华山之巅。',
 '吵。打完这场再收拾你。','你变强了，我也不差。','少了几块晶石而已。我历飞雨缺过钱？','快？我的脚比你的念头还快。','痛一点才知道自己还活着。',
 '精英多几个本事，正好多偷几招。','十重心魔……行，今天让你看看什么叫魔头。'];
function xm(){return (run&&run.xm)||0;}
function xmMax(){return metaGet().xmMax||0;}
let XM_PICK=null,XM_GO=false;
{const _sr=startRun;startRun=function(...a){if(xmMax()>0&&!XM_GO){showXmPick();return;}XM_GO=false;const r=_sr.apply(this,a);
  if(xm())setTimeout(()=>{if(run&&state!=='title'){note(`心魔 ${xm()} 重：${XM.slice(1,xm()+1).map(x=>x[0]).join('；')}`,'#ff6a8a');}},1200);return r;};}
function showXmPick(){const mx=xmMax();if(XM_PICK==null)XM_PICK=Math.min(mx,metaGet().xmLast||0);
  const el=setUI(`<div class="panel glass" style="max-width:820px"><div class="sub" style="letter-spacing:.3em">心 魔</div><h2>压几重心魔上路？</h2>
   <p>每通关一次，就多解锁一重。心魔越重，敌人越狠，武林声望也给得越多（每重 +20%）。</p>
   <div class="xmrow">${Array.from({length:mx+1},(_,i)=>`<button class="btn ${i===XM_PICK?'':'ghost'} xmb" data-i="${i}">${i?i+' 重':'不压'}</button>`).join('')}</div>
   <div class="xmlist">${XM_PICK?XM.slice(1,XM_PICK+1).map((x,i)=>`<div><b>${i+1}</b>${x[0]}</div>`).join(''):'<div>不加任何限制，按原本难度走。</div>'}</div>
   ${XM_PICK?`<p class="sub" style="color:#ff8aa0">历飞雨：“${XM_LINE[XM_PICK]}”</p>`:''}
   <div class="row" style="margin-top:12px"><button class="btn" id="xmgo">启 程</button><button class="btn ghost" id="xmback">返回</button></div></div>`,'dim');
  el.querySelectorAll('.xmb').forEach(b=>b.addEventListener('click',()=>{XM_PICK=+b.dataset.i;showXmPick();}));
  el.querySelector('#xmgo').addEventListener('click',()=>{const m=metaGet();m.xmLast=XM_PICK;metaSet(m);XM_GO=true;startRun();});
  el.querySelector('#xmback').addEventListener('click',()=>showTitle());uiKey=e=>{if(e.code==='Enter'){XM_GO=true;startRun();}if(e.code==='Escape')showTitle();};fitPanel(el);}
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);run.xm=XM_PICK||0;if(xm()>=6)run.crystals=Math.max(0,run.crystals-30);return r;};}
{const _g=giveAfx;giveAfx=function(e,n){const x=xm();n+=(x>=1?1:0)+(x>=9?1:0);if(x>=9){e.hp*=1.2;e.maxHp*=1.2;}return _g(e,Math.min(n,Object.keys(AFX).length));};}
{const _s=spawnEnemy;spawnEnemy=function(type,x,y){const e=_s(type,x,y);const v=xm();if(e&&v){if(v>=2){e.hp*=1.15;e.maxHp*=1.15;}if(v>=7)e.spd*=1.1;if(v>=8)e.dmg*=1.15;if(v>=10){e.hp*=1.2;e.maxHp*=1.2;}}return e;};}
function xmBig(){const b=battle,v=xm();if(!b||!v)return;for(const e of b.enemies){if(e._xm||e.dead||!(e.big||e.champ))continue;e._xm=1;
  if(v>=5&&(e===b.boss||e.champ)){e.hp*=1.2;e.maxHp*=1.2;e.dmg*=1.15;if(e.adm)e.adm*=1.15;}if(v>=10){e.hp*=1.2;e.maxHp*=1.2;}}}
{const _ub=updateBattle;updateBattle=function(dt){xmBig();return _ub(dt);};}
function xmPrice(){return xm()>=3?1.25:1;}
{const _h=healPct;healPct=function(p){return _h(xm()>=4?p*.7:p);};}
{const _ma=metaAward;metaAward=function(){if(!run)return '';const fresh=run.metaGot==null;_ma();if(fresh&&xm()&&!run.xmPaid){run.xmPaid=1;const ex=Math.round(run.metaGot*.2*xm());const m=metaGet();m.rep+=ex;metaSet(m);run.metaGot+=ex;}
  return _ma()+(xm()?`<p class="sub" style="color:#ff8aa0">心魔 ${xm()} 重：声望额外 +${Math.round(20*xm())}%</p>`:'');};}
function xmUnlock(){const m=metaGet(),nx=Math.min(10,xm()+1);if(nx>(m.xmMax||0)){m.xmMax=nx;metaSet(m);setTimeout(()=>toast&&toast(`解锁心魔 ${nx} 重！下次启程时可以选择`),1500);}}
{const _v=victory;victory=function(){xmUnlock();return _v.apply(this,arguments);};}
{const _bw=boss2Win;boss2Win=function(){xmUnlock();return _bw.apply(this,arguments);};}
{const _sh=sideHtml;sideHtml=function(){const h=_sh.apply(this,arguments);return xm()?h+`<div class="xmside">心魔 ${xm()} 重</div>`:h;};}
