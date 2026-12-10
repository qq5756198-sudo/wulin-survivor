// ================= v47：沉浸七项（前世残页、外星快讯与名号、高点收尾、打击感分档、观众气氛条、江湖悬念、宝箱期待感） =================
{const st=document.createElement('style');st.textContent=`
#rewind7{position:fixed;inset:0;z-index:40;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(160,255,210,.0) 0,rgba(10,30,24,.55) 60%,rgba(0,0,0,.85) 100%);animation:rw7 2.2s ease-out forwards;display:flex;align-items:center;justify-content:center}
#rewind7 b{font:48px WLPix,monospace;color:#9fffd0;letter-spacing:.5em;text-shadow:0 0 18px #3fffb0;animation:rw7t 2.2s ease-out forwards}
@keyframes rw7{0%{opacity:0}25%{opacity:1}100%{opacity:1}}@keyframes rw7t{0%{opacity:0;transform:scale(1.6)}30%{opacity:1;transform:scale(1)}100%{opacity:.9;transform:scale(.96)}}
.hint7{margin:10px 0 0;padding:8px 12px;border:2px solid #3a6a58;background:rgba(20,40,34,.6);color:#bfffe0;font-size:24px;line-height:1.5}
.news7{margin:12px 0 6px;padding:10px 14px;border-left:6px solid #ffd23c;background:rgba(40,30,8,.55);font-size:24px;line-height:1.55;color:#fff0c0}
.news7 .nh{color:#ffd23c;letter-spacing:.2em;font-size:24px}.news7 .nm{display:inline-block;margin-top:6px;padding:2px 12px;border:2px solid #ff8a3a;color:#ffb070;font-size:26px}
.xn7{margin:10px 0 4px;font-size:24px;line-height:1.5}.xn7 .xh{color:#ffd23c;letter-spacing:.3em}.xn7 div{padding:3px 0;color:#e8e0ff}.xn7 div.ok{color:#9fffb0}.xn7 small{color:#a8a0c8;font-size:24px;margin-left:8px}
.card.near7{box-shadow:0 0 0 3px #ffd23c,0 0 24px 6px rgba(255,210,60,.65);animation:near7 1s ease-in-out infinite alternate}@keyframes near7{from{box-shadow:0 0 0 3px #ffd23c,0 0 12px 2px rgba(255,210,60,.4)}to{box-shadow:0 0 0 3px #fff0a0,0 0 30px 10px rgba(255,210,60,.8)}}
#chestlight7{position:fixed;inset:0;z-index:39;pointer-events:none;display:flex;align-items:center;justify-content:center;animation:cl7 1s ease-out forwards}
#chestlight7 i{display:block;width:40vmin;height:40vmin;border-radius:50%;filter:blur(8px)}
@keyframes cl7{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
.pg7{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}.pg7 div{border:2px solid #4a4366;padding:8px 10px;font-size:24px;line-height:1.45;background:rgba(14,12,26,.7);color:#e8e0ff}
.pg7 div.lock{color:#6a6488}.pg7 b{color:#ffd23c;margin-right:6px}.nm7{margin-top:12px;font-size:24px;color:#ffb070}`;document.head.appendChild(st);}
function vib(p){try{if(navigator.vibrate&&TOUCH&&TOUCH.dev)navigator.vibrate(p);}catch(_){}}

// ---------- 3 前世残页 · 天魔录 ----------
const PAGES=[
 ['三万年前的星图上，地球被标成一个黑点。旁边有人用很小的字写：别碰。','……星图上的黑点……'],
 ['议会档案「地球事件」。参与者：上帝、宙斯、撒旦，及无名者若干。','……议会档案……'],
 ['“无名者若干”——档案员在这几个字下面画了三道线，又全部涂掉。','……被涂掉的几个字……'],
 ['五位议长联手封印上帝的那天，天穹环的灯灭了七天。没人记得第八天是谁点亮的。','……灭了七天的灯……'],
 ['上帝被封印前只说了一句话：“我不是最可怕的那个。”','……封印前的一句话……'],
 ['宙斯的雷被收进了某位议长的权杖。至今还会在深夜自己响一下。','……深夜的雷声……'],
 ['撒旦没有被封印。档案上写的是：下落不明。','……下落不明……'],
 ['一位四阶老兵的日记：“那年地球上空有两道光。一道往天上去，一道往地下去。”','……老兵的日记……'],
 ['封印要五把钥匙，五位议长各执一把。可封印上有六个锁孔。第六个是空的。','……第六个锁孔……'],
 ['旧时代的江湖，有人给一个魔头立了十七条罪。第十七条被人用指甲刮掉了。','……十七条罪……'],
 ['他偷过别人的武功，偷过别人的蛊，偷过别人的光阴。他最后偷的东西，碑上没写。','……碑上没写的东西……'],
 ['冰洞里睡着一个人，手里攥着一只蝉。一攥就是几百年。','……冰洞……'],
 ['春秋蝉的上一个主人说：这只蝉，是从天上掉下来的。','……蝉的来历……'],
 ['偷天换日，第一页：天，也是能偷的。','……第一页……'],
 ['偷天换日，第二页：换日，不是换掉太阳，是换掉看太阳的人。','……第二页……'],
 ['议会公开记录：地球，三阶。非公开附注：评定人签名处，盖着一层光。','……评定人的签名……'],
 ['所有低阶文明的评级都由同一位议长复核。只有地球那一份，被复核了四百次。','……复核了四百次……'],
 ['上帝的封印每三万年松动一次。算一算，就是今年。','……三万年……'],
 ['外星人都说你像他。可你记得的，全是江湖。','……像他……'],
 ['光明顶上，有个年轻人问你从哪里来。你没回答。你自己也不知道。','……光明顶……'],
 ['襄阳城头有人请你一起守城。你说城不是我的。后来，你还是留下了。','……襄阳城头……'],
 ['无量山的石洞里，玉像的眼睛看着洞口。洞口外面，是星空。','……无量山……'],
 ['四百年前，一块天外陨火落在地球。从陨火里走出来的，不是人。','……天外陨火……'],
 ['也有人说，那块陨火是被人从天上一脚踢下来的。踢它的人，那天心情很好。','……被踢下来的……'],
 ['“上帝”和“天魔”。档案里只有前两个字，江湖里只有后两个字。','……前两个字，后两个字……'],
 ['宙斯晚年说过：真正打穿议会的不是我们。我们只是跟在后面。','……宙斯晚年……'],
 ['跟在谁后面？——这一页的后半截被烧掉了。','……烧掉的后半截……'],
 ['议长们怕的从来不是上帝回来。他们怕的是上帝说的那个“更可怕的”。','……更可怕的……'],
 ['五道光幕里，有一道从来不亮。可每次地球选手出场，它都会暗一下。','……不亮的光幕……'],
 ['某位议长的私人日志：我们封印了一个神。可那天夜里，我梦见一个人在笑。','……议长的日志……'],
 ['那个人在笑什么？他在笑：你们封错了。','……封错了……'],
 ['天穹环建成那年，地基里埋了一块碑，碑上只有一个字：魔。','……地基里的碑……'],
 ['白袍信徒的经书，第一页：光照之处，皆为秩序。最后一页：光照不到的地方，有他。','……经书的最后一页……'],
 ['噬星族的女皇临死前说：我们是被人放出来的。放我们的人，在找一个人。','……女皇的遗言……'],
 ['他们找的那个人，手里有一只蝉。','……找一个人……'],
 ['护航舰的黑匣子里，有一句没被删掉的话：确认目标，地球，代号——（空白）。','……代号空白……'],
 ['代号是空白的。因为给他起过名字的人，都死了。','……起名字的人……'],
 ['你在梦里见过五个人跪在你面前。你不记得那是过去，还是以后。','……五个人……'],
 ['最后一张残页上什么都没写，只有一枚指印。和你的一模一样。','……一枚指印……'],
 ['（背面）十七条是真的。最后一条，我不后悔。','……背面……']];
function pgHave(){return CDX.pg||(CDX.pg={});}
function pageDrop(why){const H=pgHave(),left=PAGES.map((_,i)=>i).filter(i=>!H[i]);if(!left.length)return;
  const i=left.length>8?pick(left.slice(0,Math.min(left.length,12))):pick(left);H[i]=1;cdxSave();run.pgRun=(run.pgRun||0)+1;
  const t=`前世残页 · 第 ${i+1} 页（${Object.keys(H).length} / ${PAGES.length}）：${PAGES[i][0]}`;
  if(state==='battle'&&battle&&!battle.paused)note(t,'#9fffd0');else toast('前世残页 · 第 '+(i+1)+' 页');}
// 掉落：精英、异种、宿敌 35%；宝箱 30%；首领必掉 2 张；奇遇 25%
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{const b=battle;if(b&&e&&!was&&!noDrop&&!e.mir3&&!e.sub7){
  if(e===b.boss&&!(A3()&&e.b3&&!B3[e.b3].b7)){pageDrop();pageDrop();}
  else if((e===b.elite||e.champ||e.rvId)&&Math.random()<.35)pageDrop();}}catch(err){console.error(err);}return r;};}
{const _rp=resultPanel;resultPanel=function(t,m){try{if(Math.random()<.25)setTimeout(()=>pageDrop(),400);}catch(_){}return _rp.apply(this,arguments);};}
// 名册里加「天魔录」
{const _sc=showCodex;showCodex=function(){const tm=CDX_TAB==='tm';if(tm)CDX_TAB='ev';_sc.apply(this,arguments);if(tm)CDX_TAB='tm';try{const bar=UI.querySelector('.cdxt');if(!bar)return;
  const bt=document.createElement('button');bt.className='btn ct'+(tm?'':' ghost');bt.textContent='天魔录';bar.appendChild(bt);bt.addEventListener('click',()=>{CDX_TAB='tm';showCodex();});
  if(tm){bar.querySelectorAll('.ct').forEach(x=>{if(x!==bt)x.classList.add('ghost');});const H=pgHave(),n=Object.keys(H).length,names=CDX.names||{};
    const body=bar.nextElementSibling,div=document.createElement('div');
    div.innerHTML=`<p class="sub">前世残页 ${n} / ${PAGES.length}。精英、宿敌、宝箱、奇遇里都可能找到，首领身上一定有。</p><div class="pg7">${PAGES.map((p,i)=>H[i]?`<div><b>${i+1}</b>${esc(p[0])}</div>`:`<div class="lock"><b>${i+1}</b>？ ${esc(p[1])}</div>`).join('')}</div>
      <div class="nm7">江湖名号（${Object.keys(names).length}）：${Object.keys(names).map(esc).join('、')||'还没有。打完一局就会有。'}</div>`;
    if(body)body.replaceWith(div);else bar.after(div);}}catch(err){console.error(err);}};}

// ---------- 4 外星快讯 + 江湖名号 ----------
function nameOf(){const R0=run.rep||{dmg:{}},f=run.pos?gF():run.floorsDone||0,top=Object.entries(R0.dmg).filter(([k])=>SK[k]).sort((a,b)=>b[1]-a[1])[0];
  if(f>=5&&(run.dashN||0)<6)return '不退魔尊';if(run.kills>=1500)return '屠星魔君';if(R0.max&&R0.max.v>=8000)return '一击魔尊';
  if((run.standN||0)>=3)return '万众魔王';if((run.subClear||0)>=3)return '破影魔君';if(run.crMax>=1500)return '吞金魔君';
  if(top&&top[0]!=='wrench')return SK[top[0]].n.slice(0,2)+'魔尊';return '扳手魔君';}
function newsHtml(){const R0=run.rep||{dmg:{}},f=run.pos?gF():run.floorsDone||0,civ=pick(['岩甲族','菌语族','赤鳞族','星焰族','虚灵族','机械族','育形族','渊衡族']);
  const fmt=v=>v>=10000?(v/10000).toFixed(1)+' 万':Math.round(v);let a;
  if(R0.max&&R0.max.v>0)a=`三阶土著以${SK[R0.max.sk]?'「'+SK[R0.max.sk].n+'」':'一记说不出名字的杀招'}一击打出 ${fmt(R0.max.v)} 点伤害，${R0.max.on}当场倒地，${civ}观众集体离席。`;
  else a=`一名三阶土著闯进赛场，还没出手就被抬了出去。${civ}观众表示“果然是三阶”。`;
  const b2=pick([`本局斩杀 ${run.kills} 名外星选手，最远打到第 ${f} 层。议会发言人拒绝评论。`,`据现场统计，该选手共斩杀 ${run.kills} 名对手，打到第 ${f} 层。赌坊连夜修改赔率。`,`第 ${f} 层的擂台至今还在冒烟。斩杀 ${run.kills}。某高阶文明的解说员已经请假。`]);
  const nm=nameOf();CDX.names=CDX.names||{};const isNew=!CDX.names[nm];CDX.names[nm]=(CDX.names[nm]||0)+1;cdxSave();
  return `<div class="news7"><div class="nh">【 天 穹 快 讯 】</div>${esc(a)}${esc(b2)}<br><span class="nm">江湖名号 · ${esc(nm)}${isNew?' · 新':''}</span></div>`;}

// ---------- 10 江湖悬念 ----------
const XN=[
 ['x_yh','让曜衡当众念出你的名字',()=>run.b7win==='yaoheng'],
 ['x_zy','让烛阴那只眼睛再也睁不开',()=>run.b7win==='zhuyin'],
 ['x_wx','把万相装进它自己的柜子',()=>run.b7win==='wanxiang'],
 ['x_nohit','不掉一滴血打赢一场精英战',()=>!!run.eliteNoHit],
 ['x_nodash','一次都不冲刺，打赢一场精英战',()=>!!run.eliteNoDash],
 ['x_one','一击打出 5000 点伤害',()=>((run.rep&&run.rep.max&&run.rep.max.v)||0)>=5000,()=>`最高 ${Math.round((run.rep&&run.rep.max&&run.rep.max.v)||0)} / 5000`],
 ['x_k1000','一局斩杀 1000 个外星人',()=>run.kills>=1000,()=>`${run.kills} / 1000`],
 ['x_solo','只靠一门武功打到第 10 层',()=>skillCount()<=1&&gF()>=10],
 ['x_stand','一局让全场起立 3 次',()=>(run.standN||0)>=3,()=>`${run.standN||0} / 3`],
 ['x_rich','一局攒到 1500 晶石',()=>(run.crMax||0)>=1500,()=>`最多 ${run.crMax||0} / 1500`],
 ['x_relic','一局带上 12 件遗物',()=>run.relics.length>=12,()=>`${run.relics.length} / 12`],
 ['x_sub','打光首领的替身阵 3 次',()=>(run.subClear||0)>=3,()=>`${run.subClear||0} / 3`],
 ['x_act2','打穿第二幕的海选',()=>run.act>=3||!!run.a2win],
 ['x_page','集齐 10 张前世残页',()=>Object.keys(pgHave()).length>=10,()=>`${Object.keys(pgHave()).length} / 10`],
 ['x_fast','3 分钟内打完一场首领战',()=>!!run.bossFast],
 ['x_cq','被春秋蝉遗物从鬼门关拉回来一次',()=>!!run.cqSaved],
 ['x_max','把一门武功练到大成',()=>Object.keys(run.skills).some(k=>k!=='wrench'&&SK[k]&&run.skills[k]>=SK[k].max)]];
function xnState(){const X=CDX.xn||(CDX.xn={on:[],done:{}});X.on=X.on.filter(id=>XN.some(x=>x[0]===id)&&!X.done[id]);
  const left=XN.filter(x=>!X.done[x[0]]&&!X.on.includes(x[0]));while(X.on.length<3&&left.length){const i=ri(0,left.length-1);X.on.push(left.splice(i,1)[0][0]);}return X;}
function xnCheck(){if(!run)return;const X=xnState();let any=0;for(const id of X.on.slice()){const x=XN.find(q=>q[0]===id);let ok=false;try{ok=x[2]();}catch(_){}
  if(ok){X.done[id]=1;any=1;const m=metaGet();m.rep+=30;metaSet(m);const s=`江湖悬念 · 「${x[1]}」达成！武林声望 +30`;if(state==='battle'&&battle&&!battle.paused)note(s,'#ffd23c');else toast(s);}}
  if(any){xnState();cdxSave();}}
function xnHtml(head){const X=xnState();cdxSave();return `<div class="xn7"><div class="xh">${head||'江 湖 悬 念'}</div>${X.on.map(id=>{const x=XN.find(q=>q[0]===id);let pr='';try{pr=x[3]&&run?x[3]():'';}catch(_){}
  return `<div>◇ ${esc(x[1])}${pr?`<small>${esc(pr)}</small>`:''}</div>`;}).join('')}</div>`;}
{const _cp=cqPick;cqPick=function(after){const r=_cp.apply(this,arguments);try{const pn=UI.querySelector('.panel');if(pn&&!pn.querySelector('.xn7'))pn.insertAdjacentHTML('beforeend',xnHtml('这 一 世 的 江 湖 悬 念'));}catch(_){}return r;};}
{const _r0=runStats0;runStats0=function(){let pre='';try{xnCheck();pre=newsHtml();}catch(err){console.error(err);}let post='';try{post=xnHtml('还 没 了 结 的 江 湖 悬 念');}catch(_){}return pre+_r0()+post;};}

// ---------- 5 每幕在最高点收尾 / 死亡时春秋蝉倒流 ----------
{const _go=gameOver;gameOver=function(){const b=battle;let hint='';try{
    const big=b&&(b.boss&&!b.boss.dead?b.boss:b.elite&&!b.elite.dead?b.elite:null);if(big)hint+=`${esc(String(big.title||big.name||(big.cfg&&big.cfg.n)||'对手').split(' · 精英')[0])}只剩 <b>${Math.max(1,Math.round(big.hp/big.maxHp*100))}%</b> 的血。`;
    else if(b){const n=b.enemies.filter(e=>!e.dead).length;if(n)hint+=`场上还剩 ${n} 个外星人。`;}
    if(run.map&&run.pos&&run.map[run.pos.f+1]){const ty=[...new Set(run.map[run.pos.f+1].map(nd=>NT[nd.type]&&NT[nd.type].n).filter(Boolean))];if(ty.length)hint+=` 下一层原本有：${ty.map(esc).join('、')}。`;}
    else if(run.pos)hint+=' 再往前一步，就是这一幕的首领。';
    const d=document.createElement('div');d.id='rewind7';d.innerHTML='<b>光 阴 倒 流</b>';document.body.appendChild(d);setTimeout(()=>d.remove(),2400);
    document.querySelectorAll('canvas').forEach(c=>c.style.filter='sepia(.8) hue-rotate(90deg) saturate(.7)');setTimeout(()=>document.querySelectorAll('canvas').forEach(c=>c.style.filter=''),2400);sfx('lv');
  }catch(err){console.error(err);}const r=_go.apply(this,arguments);
  if(hint)setTimeout(()=>{try{if(battle!==b)return;const pn=document.querySelector('#ui .panel');if(pn&&!pn.querySelector('.hint7')){const p=document.createElement('p');p.className='hint7';p.innerHTML='差一点：'+hint;const h=pn.querySelector('h2');h?h.after(p):pn.prepend(p);}}catch(_){}},2350);
  return r;};}
const SEAT7={1:['……地球？','让那颗星的选手，上来。'],2:['……三阶，到正赛了？','三万年了。'],3:['……像。太像了。','把天骄战的位子，给他留着。']};
function peakEnd(e){const b=battle;b.slow7=1.1;b.ebul=[];b.lasers=[];b.hz=[];if(b.tz)b.tz=[];b.flashes.push({x:e.x,y:e.y,r:1400,col:'#ffffff',life:.5,max:.5});stampFx('胜');shake(26);vib([60,40,140]);sfx('boom');
  dm(['【全场】倒了！！！','【全场】首领倒了！！','【赌坊】全部赔光','【地球】赢了！！！','【全场】三阶！三阶！三阶！'],6);
  setTimeout(()=>{if(battle===b)try{council('最高处的一道光幕',pick(SEAT7[run.act]||SEAT7[1]));}catch(_){}},1500);}

// ---------- 6 打击感分四档 ----------
{const _oh=onHit;onHit=function(e,crit){const b=battle;b._tier=crit?(e.big?2:1):0;if(crit&&e.big&&b.hitstop<=0&&b.time-(b._t2||-9)>.35){b._t2=b.time;b.hitstop=.07;b.flashes.push({x:e.x,y:e.y,r:90,col:'#ffffff',life:.08,max:.08});vib(12);}
  return _oh.apply(this,arguments);};}
{const _an=addNum;addNum=function(x,y,v,crit){const r=_an.apply(this,arguments);const b=battle;if(b&&b._tier&&typeof v==='number'){const n=b.nums[b.nums.length-1];if(n)n.tier=b._tier;b._tier=0;}return r;};}
{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&e.dead;const r=_k.apply(this,arguments);try{const b=battle;if(!b||!e||was||noDrop)return r;
  if(e===b.boss&&!(A3()&&e.b3&&!B3[e.b3].b7))peakEnd(e);
  else if(e===b.boss||e===b.elite||e.champ||e.rvId){b.slow7=Math.max(b.slow7||0,.3);b.flashes.push({x:e.x,y:e.y,r:420,col:'#ffffff',life:.22,max:.22});vib(40);sfx('palm');b.nums.push({x:e.x,y:e.y-e.r-20,v:'击 破',crit:true,life:1.1,tier:3,col:'#ffd23c'});
    puff(e.x,e.y,30,'#ffffff',420,4,.5);run.hypeAdd=(run.hypeAdd||0)+15;}
  else if(!e.mir3&&!e.sub7){const t=b.time;b.kc=(t-(b.kcT||-9)<1.2)?(b.kc||0)+1:1;b.kcT=t;run.hypeAdd=(run.hypeAdd||0)+.35;
    if(AC&&!muted&&t-(b.ksT||-9)>.06){b.ksT=t;const f0=380+Math.min(b.kc,40)*22;tone(f0,f0*1.4,.05,.018,'triangle');}}}catch(err){console.error(err);}return r;};}
{const _ms=msg;msg=function(t){try{const b=battle,s=String(t);if(s.includes('替身全灭')){run.subClear=(run.subClear||0)+1;b.hitstop=.15;vib(70);shake(18);b.flashes.push({x:player.x,y:player.y,r:900,col:'#ffe080',life:.3,max:.3});run.hypeAdd=(run.hypeAdd||0)+20;}
  if(/蝉蜕|轮回印/.test(s))run.cqSaved=1;}catch(_){}return _ms.apply(this,arguments);};}

// ---------- 8 观众气氛条 ----------
const HYPE=[[0,'嘘 声','#8a7f9e',['【四阶】三阶也配上台？','【赌坊】押他撑不过这层','【全场】嘘——']],[20,'窃 窃 私 语','#9ab0d0',['【五阶】他刚才那下……','【全场】咦？','【赌坊】赔率在动']],
  [45,'起 哄','#ffb060',['【全场】再来一下！','【禾星】飞雨！！','【全场】打得好！']],[70,'沸 腾','#ff6a40',['【全场】疯了疯了','【六阶】这不是三阶该有的','【赌坊】庄家在发抖']],[100,'全 场 起 立','#ffd23c',['【全场】起立！！！','【全场】三阶！三阶！三阶！','【全场】站起来了！全站起来了！']]];
function hypeLv(v){let i=0;for(let k=0;k<HYPE.length;k++)if(v>=HYPE[k][0])i=k;return i;}
function hypeUpd(dt){const b=battle;if(!b||b.won||b.paused||state!=='battle')return;if(b.hype==null){b.hype=12;b.hypeQ=0;b.lvH=0;}
  const add=run.hypeAdd||0;run.hypeAdd=0;if(b.standT>0){b.standT-=dt;run.hp=Math.min(S.maxHp,run.hp+S.maxHp*.012*dt);if(b.standT<=0){b.hype=40;msg('观众坐回去了',1.4);}return;}
  b.hype+=add;b.hypeQ=(b.hypeQ||0)+dt;if(b.time-(b.lastHurtT??-99)>8&&b.hypeQ>8){b.hypeQ=0;b.hype+=6;}
  if(b.time-(b.kcT||-9)>3)b.hype-=dt*.9;b.hype=clamp(b.hype,0,100);
  const lv=hypeLv(b.hype);if(lv!==b.lvH){if(lv>b.lvH)dm(HYPE[lv][3],2);b.lvH=lv;}
  if(b.hype>=100){b.standT=10;run.standN=(run.standN||0)+1;stampFx('全场起立');shake(14);vib([40,30,40]);sfx('lv');msg('全场起立！10 秒内伤害 +35%，持续回血',3,true);dm(HYPE[4][3].concat(['【四阶】……我也站起来了','【岩甲】恩人！！','【全场】地球！地球！']),6);}}
{const _h=hurt;hurt=function(d){const hp0=run.hp;const r=_h.apply(this,arguments);try{const b=battle;if(b&&run.hp<hp0){b.hurtAny=1;if(!(b.standT>0))b.hype=Math.max(0,(b.hype||0)-5);}}catch(_){}return r;};}
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){const b=battle;if(b&&b.standT>0)base*=1.35;return _de.call(this,e,base,...rest);};}
function drawHype(){const b=battle;if(!b||state!=='battle'||b.hype==null)return;const F=hudF(),Z=F/24;SC.setTransform(DPR,0,0,DPR,0,0);
  const w=Math.round(300*Z),h=Math.round(10*Z),x=Math.round(W/2-w/2),y=Math.round(F*2.15),v=b.standT>0?100:b.hype,lv=b.standT>0?4:hypeLv(v),c=HYPE[lv][2];
  SC.fillStyle='rgba(8,6,16,.75)';SC.fillRect(x-2,y-2,w+4,h+4);SC.fillStyle='#2a2440';SC.fillRect(x,y,w,h);SC.fillStyle=c;SC.fillRect(x,y,Math.round(w*v/100),h);
  if(b.standT>0){SC.globalAlpha=.5+.5*Math.sin(b.time*12);SC.fillStyle='#fff6c0';SC.fillRect(x,y,w,h);SC.globalAlpha=1;}
  SC.font=`${Math.round(F)}px ${FP}`;SC.textAlign='center';SC.lineWidth=4;SC.strokeStyle='#05040a';const t='观众 · '+HYPE[lv][1]+(b.standT>0?` ${Math.ceil(b.standT)}`:'');SC.strokeText(t,W/2,y+h+F*1.05);SC.fillStyle=c;SC.fillText(t,W/2,y+h+F*1.05);SC.textAlign='left';}
{const _dh=drawHUD;drawHUD=function(){_dh();try{drawHype();}catch(_){}};}

// ---------- 每帧：慢动作、统计 ----------
{const _ub=updateBattle;updateBattle=function(dt){const b=battle;if(b&&b.slow7>0&&!b.paused){b.slow7-=dt;dt*=.25;}_ub(dt);try{const p=player;if(!b||b.paused)return;
  if(p.dashT>0&&!b.d7){b.d7=1;b.dashUsed=1;run.dashN=(run.dashN||0)+1;}else if(p.dashT<=0)b.d7=0;run.crMax=Math.max(run.crMax||0,run.crystals||0);hypeUpd(dt);}catch(err){console.error(err);}};}
{const _w=winBattle;winBattle=function(){const b=battle,was=b&&b.won;const r=_w.apply(this,arguments);try{if(b&&!was&&b.won){if(b.kind==='elite'){if(!b.hurtAny)run.eliteNoHit=1;if(!b.dashUsed)run.eliteNoDash=1;}
  if(b.kind==='boss'&&b.time<180)run.bossFast=1;if(b.kind==='boss'&&b.boss&&b.boss.b7)run.b7win=b.boss.b3;if(b.kind==='boss'&&run.act===2)run.a2win=1;xnCheck();}}catch(err){console.error(err);}return r;};}
{const _go=gameOver;gameOver=function(){try{xnCheck();}catch(_){}return _go.apply(this,arguments);};}

// ---------- 11 宝箱期待感 ----------
{const _cr=chestRewards;chestRewards=function(boss){run.chestN=(run.chestN||0)+1;const rich=run.chestN<=2;const out=_cr.call(this,rich?true:boss);
  if(rich){const up=Object.keys(run.skills).filter(x=>x!=='wrench'&&SK[x]&&run.skills[x]<SK[x].max);if(up.length){const x=pick(up),lv=gainSkill(x,true);out.push({seal:icoSeal('shop_book','jade',SK[x].ic),name:`秘籍残页 · ${SK[x].n}`,desc:`开局福箱：${SK[x].n} 通到了第 ${lv} 重`,rar:3});}}
  if(Math.random()<.3){setTimeout(()=>pageDrop(),900);}
  run._chestTop=Math.max(...out.map(o=>o.rar||1))+(out.length>=5?1:0);return out;};}
{const _oc=openChest;openChest=function(){const r=_oc.apply(this,arguments);try{const lv=Math.min(4,run._chestTop||1),col=['#ffffff','#ffffff','#5fb8ff','#c080ff','#ffd23c'][lv],nm=['','白','蓝','紫','金'][lv];
  const pn=UI.querySelector('.panel');if(pn){pn.style.transition='none';pn.style.opacity='0';pn.style.transform='scale(.9)';}
  const d=document.createElement('div');d.id='chestlight7';d.innerHTML=`<i style="background:radial-gradient(circle,${col} 0,${col}88 35%,transparent 70%)"></i>`;document.body.appendChild(d);
  const hold=lv>=4?1300:700;if(lv>=4){shake(14);vib([30,30,80]);dm(['【全场】金光！！','【全场】这是什么宝物？？','【赌坊】这箱子我出一万','【禾星】给我看看！给我看看！'],4);}
  if(battle)try{msg(`${nm}光`,1,lv>=4);}catch(_){}
  setTimeout(()=>{d.remove();if(pn){pn.style.transition='opacity .25s, transform .25s';pn.style.opacity='1';pn.style.transform='';}},hold);}catch(err){console.error(err);}return r;};}
{const _ol=openLevelUp;openLevelUp=function(){const r=_ol.apply(this,arguments);try{UI.querySelectorAll('.card').forEach(c=>{if(/合璧 ·|化境|大成|伤害 \+12%/.test(c.innerText))c.classList.add('near7');});}catch(_){}return r;};}
