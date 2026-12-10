// ================= v16：偷天换日 · 五位高手、强敌加强、剧情与对话界面 =================
// ---- 精英、首领、异种：攻击 +10%，生命 +20% ----
function big16(){const b=battle;for(const e of b.enemies){if(e._b16||e.dead||!(e.big||e.champ))continue;e._b16=1;e.hp*=1.2;e.maxHp*=1.2;e.dmg*=1.1;if(e.adm)e.adm*=1.1;}}

// ---- 偷天换日：借来故人的一缕武意，化身五位高手之一，由他自己打 5 秒 ----
const MORPH5={
  qiaofeng:{n:'乔峰',col:'#ffc040',move:'降龙十八掌 · 亢龙有悔',ai:'冲进人最多的地方，一路推掌'},
  yangguo:{n:'杨过',col:'#ffb070',move:'黯然销魂掌 · 玄铁重剑',ai:'专找最强的敌人，重剑横扫'},
  linghu:{n:'令狐冲',col:'#8ad0ff',move:'独孤九剑 · 破尽万法',ai:'在敌群里来回穿刺'},
  longnv:{n:'小龙女',col:'#e8f4ff',move:'玉女素心剑 · 万剑归宗',ai:'绕场飘飞，剑网护身'},
  wuji:{n:'张无忌',col:'#c0a0ff',move:'乾坤大挪移 · 九阳护体',ai:'站定吸怪，把弹丸原样挪回去'}};
function ultFire(){const b=battle,p=player;b.ult=0;const id=pick(Object.keys(MORPH5)),m=MORPH5[id];
  b.morph={id,t:0,dur:5,fire:0,f2:0,n:m.n,col:m.col,move:m.move,ox:p.x,oy:p.y,ang:0};stampFx('偷天换日');shake(18);b.hitstop=.25;sfx('boom');p.inv=Math.max(p.inv,.6);
  b.flashes.push({x:p.x,y:p.y,r:900,col:m.col,life:.4,max:.4});b.parts.push({ring:true,x:p.x,y:p.y,r:20,R:620,life:.6,max:.6,col:hexA(m.col)});
  for(const e of b.enemies)if(!e.dead&&!e.big&&Math.hypot(e.x-p.x,e.y-p.y)<260)dmgEnemy(e,60+DF(b.floor)*10,e.x-p.x,e.y-p.y,500);
  note(`偷天换日 · 借来${m.n}的武意：${m.move}`,m.col);dm(['偷！天！换！日！','【议长席】……那是谁？',`【赤鳞】他变成${m.n}了！`,'【五阶】能量读数爆表','【禾星】大哥又换人了！',`【全场】${m.n}！${m.n}！`],4);
  if(!run.ultSeen){run.ultSeen=true;council('白昼议长','……那不是他。那是地球几百年前的人。查。');}}
function aiMove(M,tx,ty,spd,dt){const p=player;p.x-=p.vx*dt;p.y-=p.vy*dt;const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
  if(d<6){p.vx=p.vy=0;return d;}const s=Math.min(spd,d/dt);p.vx=dx/d*s;p.vy=dy/d*s;p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.abs(p.vx)>8)p.fxT=p.vx>0?1:-1;return d;}
function densest16(r){const b=battle;let best=null,bc=-1;for(let i=0;i<10;i++){const e=pick(b.enemies);if(!e||e.dead)continue;let c=0;for(const o of b.enemies)if(!o.dead&&Math.abs(o.x-e.x)<r&&Math.abs(o.y-e.y)<r)c++;if(c>bc){bc=c;best=e;}}return best;}
function strongest16(){const b=battle;let best=null;for(const e of b.enemies)if(!e.dead&&(!best||(e.big?1e7:0)+e.hp>(best.big?1e7:0)+best.hp))best=e;return best;}
function updMorph(dt){const b=battle,p=player,M=b.morph;if(!M)return;M.t+=dt;
  if(M.t>=M.dur||b.won){if(M.id==='qiaofeng'&&!b.won){withLvm(6,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:320*S.area,dmg:60,knock:600,delay:.05})));stampFx('亢龙有悔');shake(20);}
    b.morph=null;note('武意散去','#a8a2c0');return;}
  if(Math.random()<.6)b.ghosts.push({x:p.x,y:p.y,fx:p.fx,life:.25});
  if(Math.random()<.7)b.parts.push({x:p.x+rand(-26,26),y:p.y+rand(-10,20),vx:rand(-20,20),vy:-rand(60,140),life:.7,max:.7,size:rand(2,3.5),col:Math.random()<.6?M.col:'#ffffff'});
  if((M.pulse=(M.pulse||0)-dt)<=0){M.pulse=.5;b.parts.push({ring:true,x:p.x,y:p.y,r:10,R:160,life:.4,max:.4,col:hexA(M.col)});}
  M.fire-=dt;M.f2-=dt;const W2=2.6;
  if(M.id==='qiaofeng'){const t=densest16(110);if(t)aiMove(M,t.x,t.y,260,dt);
    if(M.fire<=0){M.fire=.42;const a=t?Math.atan2(t.y-p.y,t.x-p.x):0;setPose('palm',a,.3);withLvm(W2*1.6,()=>{for(const da of [0,Math.PI])b.atks.push(A_palm({x:p.x+Math.cos(a+da)*16,y:p.y-8+Math.sin(a+da)*16,vx:Math.cos(a+da)*480,vy:Math.sin(a+da)*480,r:46*S.area,dmg:60,knock:420,life:1}));});sfx('palm');shake(3);}}
  else if(M.id==='yangguo'){const t=strongest16();if(t){const d=Math.hypot(t.x-p.x,t.y-p.y);if(d>110)aiMove(M,t.x,t.y,300,dt);else{p.x-=p.vx*dt;p.y-=p.vy*dt;p.vx=p.vy=0;}}
    if(M.fire<=0&&t){M.fire=.55;withLvm(W2*1.4,()=>b.atks.push(A_bigpalm({x:t.x,y:t.y,R:110*S.area,dmg:90,delay:.25})));setPose('palm',Math.atan2(t.y-p.y,t.x-p.x),.3);}
    if(M.f2<=0){M.f2=.8;withLvm(W2,()=>b.atks.push(A_slash({ang:rand(0,6.28),R:150*S.area,arc:6.28,dmg:40,knock:420,life:.26,col:'rgba(255,170,90,.5)',edge:'rgba(255,240,210,.95)'})));setPose('wrench',0,.24);sfx('slash');shake(2);}}
  else if(M.id==='linghu'){if(!M.tgt||M.tgt.dead||M.hop<=0){M.tgt=nearest(p.x,p.y,600,M.used||(M.used=new Set()));M.hop=.35;if(M.used.size>12)M.used.clear();if(M.tgt)M.used.add(M.tgt);}M.hop-=dt;
    const t=M.tgt;if(t){const d=aiMove(M,t.x,t.y,1100,dt);if(d<40&&M.fire<=0){M.fire=.12;const a=Math.atan2(t.y-p.y,t.x-p.x);setPose('slash',a,.12);withLvm(W2,()=>b.atks.push(A_slash({ang:a,R:120*S.area,arc:2.2,dmg:46,knock:120,life:.16,col:'rgba(140,200,255,.7)',edge:'rgba(255,255,255,1)'})));sfx('slash');M.hop=0;}}}
  else if(M.id==='longnv'){M.ang+=dt*1.6;aiMove(M,M.ox+Math.cos(M.ang)*170,M.oy+Math.sin(M.ang)*120,420,dt);
    if(M.fire<=0){M.fire=.2;M.a=(M.a||0)+.4;withLvm(W2,()=>{for(let i=0;i<8;i++){const a=M.a+i/8*6.28;b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:7,dmg:30,life:.7,pierce:3,col:'#e8f4ff'}));}});sfx('slash');}}
  else if(M.id==='wuji'){p.x-=p.vx*dt;p.y-=p.vy*dt;p.vx=p.vy=0;
    for(const e of b.enemies)if(!e.dead&&!e.big){const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;if(d<380&&d>60){e.x+=dx/d*160*dt;e.y+=dy/d*160*dt;}}
    for(const bl of b.ebul)if(!bl.own&&Math.hypot(bl.x-p.x,bl.y-p.y)<220){bl.own=true;bl.vx*=-1.5;bl.vy*=-1.5;bl.dmg=30;bl.life=1.5;puff(bl.x,bl.y,4,'#c0a0ff',80,2,.3);}
    if(M.fire<=0){M.fire=.45;withLvm(W2,()=>b.atks.push(A_ring({x:p.x,y:p.y,R:200*S.area,dmg:44,knock:120,delay:.05})));run.hp=Math.min(S.maxHp,run.hp+2);}
    if(M.f2<=0){M.f2=1.2;withLvm(W2,()=>b.atks.push(A_vortex({x:p.x,y:p.y,R:170*S.area,life:1.2,dmg:14})));}}}
// 变身期间武意自己出招，玩家的方向键不起作用
function updV16(dt){big16();}

// ---- 对话界面：立绘、名字、身份、对话框 ----
const CAST={历飞雨:['地球代表团 · 后勤杂工','#ff6a5a','R'],禾二丫:['三阶 · 禾星商队老板','#7fe8c4'],地球代表团长:['三阶 · 地球代表团','#8ab0ff'],护航舰长:['四阶 · 护航舰队','#9aa8c0'],
  白昼议长:['议长 · 光之文明','#fff2b0'],赤曜议长:['议长 · 战争机械帝国','#ff6a4a'],万相议长:['议长 · 生命改造文明','#9aff7a'],沧溟议长:['议长 · 海洋意识','#6ac8ff'],玄穹议长:['首席议长 · 星图文明','#d8d0ff'],
  岩甲族:['一阶 · 岩甲族','#c8c0e0'],菌语族:['二阶 · 菌语族','#c080ff'],赤鳞族:['四阶 · 赤鳞族','#ff5040'],噬星族:['噬星族','#a0ff50'],荷官:['五阶 · 星际赌坊','#ffd23c'],
  乔峰:['《天龙八部》'],杨过:['《神雕侠侣》'],令狐冲:['《笑傲江湖》'],小龙女:['《神雕侠侣》'],张无忌:['《倚天屠龙记》'],郭靖:['《射雕英雄传》'],段誉:['《天龙八部》'],黄药师:['《射雕英雄传》'],欧阳锋:['《射雕英雄传》'],
  风清扬:['《笑傲江湖》'],黄蓉:['《射雕英雄传》'],一灯:['《射雕英雄传》'],张三丰:['《倚天屠龙记》'],洪七公:['《射雕英雄传》'],虚竹:['《天龙八部》'],任我行:['《笑傲江湖》'],梅超风:['《射雕英雄传》']};
function castOf(who){if(!who)return null;for(const k in CAST)if(who.includes(k))return k;return null;}
function dialog(lines,done){let i=0,typing=null,shown=0;const prevKey=uiKey;
  const wrap=document.createElement('div');wrap.className='layer vnlayer';UI.appendChild(wrap);
  function render(){const L0=lines[i],k=castOf(L0.who),c=k?CAST[k]:null,mem=L0.mem||(L0.who||'').includes('回忆'),sys=L0.sys;
    const F=SPRITE_DATA._faces2||{},face=k&&F[k],side=sys||!L0.who?'C':(c&&c[2]==='R'?'R':'L'),col=sys?'#5ad8ff':mem?'#ffd27a':(c&&c[1])||'#ffd23c';
    const title=sys?'偷天换日 · 记忆库':mem?`回忆 · ${c?c[0]:''}`:c?c[0]:'';
    const port=sys?`<div class="vn-port sys"><div class="vn-glyph">系</div></div>`:face?`<div class="vn-port${mem?' mem':''}"><div class="vn-img" style="background-image:url(${face})"></div></div>`:'';
    const nm=L0.who?`<div class="vn-name"><b>${esc(L0.who.replace('（回忆）',''))}</b>${title?`<i>${esc(title)}</i>`:''}</div>`:'';
    wrap.innerHTML=`<div class="dlg vn ${side}${sys?' sys':''}${mem?' mem':''}${L0.who?'':' nar'}" role="button" tabindex="0" style="--vc:${col}">${port}<div class="vn-box">${nm}<div class="txt"></div><div class="nx">▼</div></div></div>`;
    const tx=wrap.querySelector('.txt');shown=0;clearInterval(typing);
    typing=setInterval(()=>{shown+=2;tx.textContent=L0.t.slice(0,shown);if(shown>=L0.t.length){clearInterval(typing);typing=null;}},22);
    wrap.querySelector('.dlg').addEventListener('click',adv);}
  function adv(){if(typing){clearInterval(typing);typing=null;wrap.querySelector('.txt').textContent=lines[i].t;return;}
    i++;if(i>=lines.length){wrap.remove();uiKey=prevKey;done&&done();return;}render();}
  uiKey=e=>{if(e.code==='Space'||e.code==='Enter')adv();if(e.code==='Escape'){clearInterval(typing);wrap.remove();uiKey=prevKey;done&&done();}};
  render();}

// ---- 剧情 ----
const PROLOGUE=[
  {t:'万星大会，每一百年开一次。五位议长坐镇，一到七阶的文明都来参赛，名次决定一个文明能分到多少星域。'},
  {t:'大会只有一条硬规矩，叫「越阶挑战」：低阶想往上走，就得赢下比自己高一阶的对手。'},
  {who:'赤曜议长',t:'三阶的地球也报名了？星图上都找不到的地方，来浪费场地。'},
  {who:'白昼议长',t:'别这么说。地球虽然只是三阶，我愿意做它的担保人。路上的护航，交给四阶舰队吧。'},
  {t:'于是三阶的地球，搭上同为三阶的禾星商队，在四阶舰队的“护航”下出发了。'},
  {t:'历飞雨，地球代表团的后勤杂工。几年前在雪山冰洞里被科考队挖出来，醒来只记得自己的名字。'},
  {who:'地球代表团长',t:'飞雨，到了会场少说话，多搬货。地球丢不起这个人。'},
  {who:'历飞雨',t:'明白，团长。我就是个搬货的。'},
  {who:'禾二丫',t:'飞雨！货舱的扳手借我用用……哎？窗外那一大片是什么？'},
  {who:'地球代表团长',t:'噬星族！全员抓稳，准备迫降！护航舰队呢？为什么不开火？'},
  {who:'护航舰长（四阶）',t:'三阶的船自己想办法。我们接到的命令是“不得开火”。'},
  {who:'地球代表团长',t:'谁下的命令？！喂！喂！'},
  {who:'历飞雨',t:'……又得我来收拾。（他自己也不知道为什么会这么说。）'}];
const SCENE_STORY=[
  [{who:'禾二丫',t:'船摔成三截了……货、货还在！'},{who:'地球代表团长',t:'虫子在往残骸这边爬。飞雨，拿上扳手，护住禾二丫的货舱。'},{who:'历飞雨',t:'扳手就扳手。'}],
  [{who:'禾二丫',t:'这里原来是一颗农业星，跟我们禾星一样种麦子的。'},{who:'历飞雨',t:'噬星族吃过的地方，连影子都不剩。'},{sys:true,who:'系 统',t:'检测到宿主心率下降。……宿主在生气。'}],
  [{who:'菌语族长老',t:'救……救命……虫子在吃我们的孢子……'},{who:'禾二丫',t:'蘑菇在说话！飞雨，它们是二阶的菌语族！'},{who:'历飞雨',t:'那就顺手救了。反正都要从这儿过。'}],
  [{who:'地球代表团长',t:'母舰的信号在东边。走暗河，能近一半路。'},{who:'禾二丫',t:'水里有东西在看我……'},{who:'历飞雨',t:'跟紧我，别踩水。'}],
  [{who:'禾二丫',t:'到家啦！这是我们商队的营地。晶石能换好东西，给你打八折……不，九折。'},{who:'历飞雨',t:'你刚才说八折。'},{who:'禾二丫',t:'你听错了。'}],
  [{who:'地球代表团长',t:'峡谷那头就是星港，到了那里就能向大会求救。两边石头后面有埋伏，小心冷箭。'},{who:'历飞雨',t:'该小心的是埋伏的人。'}],
  [{who:'岩甲族矿工',t:'别、别打我……我只是个挖矿的一阶。虫子把矿道占了。'},{who:'历飞雨',t:'起来。打虫子的事，我来。'},{who:'岩甲族矿工',t:'……你是第一个叫我起来的外星人。'},{who:'历飞雨',t:'我也是三阶，不比你高到哪儿去。'}],
  [{who:'历飞雨',t:'这股冷……我好像在哪儿睡过很久。'},{sys:true,who:'系 统',t:'记忆库波动。检测到熟悉的寒气。'},{who:'禾二丫',t:'飞雨，你脸色好白。'}],
  [{who:'历飞雨',t:'跟我醒来的那个冰洞……一模一样。'},{sys:true,who:'系 统',t:'此处记忆被封印。权限不足。'},{who:'历飞雨',t:'等我想起来，再回来看你。'}],
  [{who:'地球代表团长',t:'修好信号塔，地球就能看到我们的直播。'},{who:'禾二丫',t:'地球那边会有人看吗？'},{who:'地球代表团长',t:'……会的。至少会看我们怎么输。'},{who:'历飞雨',t:'那就让他们看点别的。'}],
  [{who:'禾二丫',t:'这是……四阶护航舰？它也没跑掉？'},{who:'地球代表团长',t:'黑匣子还能读。护航舰队起飞前接到一道命令：遇到噬星族，“不得开火”。'},{who:'历飞雨',t:'谁下的命令？'},{who:'地球代表团长',t:'签名被抹掉了。只剩一个光做的印记。'}],
  [{who:'地球代表团长',t:'港口空了。四阶舰队全走了，一艘都没留。'},{who:'禾二丫',t:'他们怎么能这样……'},{who:'历飞雨',t:'正好，没人挡路。'}],
  [{sys:true,who:'系 统',t:'检测到噬星族母舰。根须连着整颗星的地脉。'},{who:'历飞雨',t:'母舰在吸这颗星的命。'},{who:'禾二丫',t:'飞雨，你真要进去？'},{who:'历飞雨',t:'不进去，它吸完这颗星，就会去下一颗。'}],
  [{who:'地球代表团长',t:'我联系上大会了。白昼议长说会派人来……要三天。'},{who:'历飞雨',t:'三天，这颗星就没了。'},{who:'地球代表团长',t:'……我知道。飞雨，地球的脸，交给你了。'}],
  []];
const BOSS_PRE=[
  {who:'护航舰长（四阶）',t:'虫巢母舰放出了舰魂。三阶的船，你们自求多福。护航舰队，全体撤离。'},
  {who:'地球代表团长',t:'你们之前到底接了谁的命令？！'},
  {who:'护航舰长（四阶）',t:'这不是三阶该问的。'},
  {who:'禾二丫',t:'飞雨！你、你往外走干什么！快回来！'},
  {who:'历飞雨',t:'搬了几年货，今天活动活动筋骨。'},
  {sys:true,who:'系 统',t:'目标：虫巢母舰 · 舰魂，四阶威胁。宿主胜率 0.3%。'},
  {who:'历飞雨',t:'0.3，那就是还有。'}];
const VICTORY_PRE=[
  {who:'护航舰长（四阶）',t:'母舰……读数归零？被一个三阶的杂工拆了？这不可能，重新扫描！'},
  {t:'地球直播间的弹幕停了整整三秒，然后像决堤一样涌出来。'},
  {who:'赤曜议长',t:'三阶拆了一艘母舰？运气。到了海选，让他知道什么叫差距。'},
  {who:'白昼议长',t:'……有意思的孩子。（他笑得很温和。）'},
  {sys:true,who:'系 统',t:'检测到母舰核心残留印记：光。与护航舰黑匣子里的印记一致。'},
  {who:'历飞雨',t:'……光？'}];
function sceneStory(){const b=battle;if(!b||b.kind==='boss')return;const si=sceneIdx(b.floor),seen=run.story||(run.story={});if(seen[si])return;seen[si]=1;
  const L0=SCENE_STORY[si];if(!L0||!L0.length)return;b.paused=true;setTimeout(()=>{if(battle!==b){return;}dialog(L0,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});},60);}
