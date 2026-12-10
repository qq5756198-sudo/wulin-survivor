// ================= v14：武功分重数值、直播弹幕与打脸 =================
// ---- 武功威力按重数成长：一重很弱，越练越强 ----
const LVPOW=[0,.5,.72,.95,1.25,1.6];
function lvMul(lv){return LVPOW[Math.max(0,Math.min(5,lv|0))];}
function powTxt(lv,isNew){const a=Math.round(lvMul(lv)*100),c=Math.round(lvMul(lv+1)*100);return isNew?`\n威力 ${c}%，五重 160%`:`\n威力 ${a}% → ${c}%`;}
let LVM=1;
{const W=f=>function(o){if(o&&typeof o.dmg==='number'&&LVM!==1)o.dmg*=LVM;return f(o);};
 A_slash=W(A_slash);A_palm=W(A_palm);A_bolt=W(A_bolt);A_ring=W(A_ring);A_vortex=W(A_vortex);A_image=W(A_image);A_beam=W(A_beam);A_qi=W(A_qi);A_bigpalm=W(A_bigpalm);}
function withLvm(m,fn){const st=window.setTimeout,o=LVM;LVM=m;
  window.setTimeout=(cb,t)=>st(()=>{const o2=LVM;LVM=m;try{cb();}finally{LVM=o2;}},t);
  try{return fn();}finally{LVM=o;window.setTimeout=st;}}
let fireSkill0=null,taijiPulse0=null;
{const _fs=fireSkill;fireSkill0=_fs;fireSkill=function(id,lv){return withLvm(lvMul(lv),()=>_fs(id,lv));};}
{const _tp=taijiPulse;taijiPulse0=_tp;taijiPulse=function(lv){return withLvm(lvMul(lv),()=>_tp(lv));};}

// ---- 直播弹幕：外星观众，按进度从看不起到服气 ----
function dmStage(){const f=battle?battle.floor:1;return f<=4?0:f<=10?1:2;}
const DM14={
  start:[['【赤鳞】三阶也配上擂台？','【岩甲】地球是哪？星图上找不到','【噬星】这只看着就很好吃','【赌坊】押四阶，稳赚','【菌语】这孩子穿得好土','【禾星】历大哥加油！！','【赤鳞】我赌他撑不过二十秒','【五阶】低阶文明的保留节目'],
         ['【岩甲】又是他，那个三阶的','【赌坊】押地球的人多起来了','【赤鳞】上一层是运气吧','【禾星】我们大哥稳得很','【噬星】别让他近身，传下去','【菌语】我开始押他了','【赤鳞】……这次总该输了吧'],
         ['【赤鳞】他来了他来了','【岩甲】三阶？谁评的阶？','【赌坊】地球赔率跌到 1 赔 2','【噬星】撤吧撤吧','【五阶】议会该重新评级了','【禾星】看见没！看见没！','【菌语】我全押他了']],
  streak:['【赤鳞】这击杀数是三阶？','【岩甲】数据面板坏了吧','【赌坊】赔率在掉！在掉！','【噬星】别冲了，都是送','【禾星】大哥杀疯了','【菌语】刚才谁说他撑不过二十秒','【五阶】记录下来，这不是三阶的水平','【赤鳞】我们四阶的护航兵都没这么能打'],
  low:['【赤鳞】就说三阶不行','【禾星】大哥稳住！！','【噬星】就是现在，压上去','【赌坊】押四阶的松了口气','【菌语】快吃药呀孩子','【岩甲】要倒了要倒了'],
  comeback:['【赤鳞】……他又站起来了','【赌坊】押四阶的又亏了','【禾星】我就知道！','【噬星】这都打不死？','【岩甲】三阶的命这么硬？'],
  champ:['【岩甲】那是五阶养的异种','【赤鳞】这下三阶要交代在这了','【赌坊】异种必胜，押满','【噬星】我们的宝贝出来了','【禾星】大哥小心！'],
  champKill:['【赌坊】庄家血亏','【岩甲】五阶的异种……被三阶打死了？','【赤鳞】我收回刚才的话','【噬星】那可是我们养了几百年的','【禾星】宝箱！宝箱！'],
  dodge:['【赤鳞】他怎么躲开的','【五阶】回放，慢放十倍','【噬星】打不中？？','【岩甲】擦着过去了'],
  ult:['偷！天！换！日！','【五阶】这是什么能量读数','【赤鳞】三阶有这种招？','【禾星】这才是我们大哥','【议长席】……议长们站起来了'],
  bounty:['【赌坊】悬赏又被他领走了','【禾星】记账记账','【岩甲】赏金池空了'],
  win:['【赌坊】押四阶的全赔了','【岩甲】下一层还看他','【禾星】赢啦！！','【赤鳞】……','【菌语】我就说这孩子行','【五阶】把地球的档案调出来']};
function dmSync(){const s=dmStage();DM.start=DM14.start[s];for(const k of ['streak','low','champ','champKill','dodge','ult','bounty'])DM[k]=DM14[k];}

// ---- 打脸片段：开场有人看不起，赢了当场改口 ----
const SLAPS=[
  [0,'赤鳞族解说','三阶选手？我赌他撑不过二十秒。','……这二十秒，好像有点长。'],
  [0,'岩甲族观众','地球？星图上都找不到的地方。','我现在就去星图上把它描粗。'],
  [0,'噬星族使者','我们的幼虫会吃掉他。','……几百年前赶走我们先遣队的，难道也是他？'],
  [0,'菌语族大婶','这孩子瘦巴巴的，打什么擂台哟。','瘦是瘦，下手怎么这么狠哟。'],
  [0,'四阶护航舰','三阶船只请靠边，别挡道。','……前面那位三阶选手，请问需要护航吗？'],
  [0,'星际赌坊','地球胜率：1 赔 80。','紧急调整：地球胜率 1 赔 3。'],
  [1,'赤曜议长','一个拿扳手的杂工，也值得看？','我收回“杂工”这个词。'],
  [1,'赤鳞族剑手','三阶的人，见到我们要低头。','……我刚才是不是低头了？'],
  [1,'五阶观察员','评估结论：三阶，无威胁。','评估结论需要重写。全部重写。'],
  [1,'万相议长','低阶文明的表演，看看就好。','……把他的数据调出来。全部。'],
  [2,'岩甲族长老','三阶就是三阶，走不远的。','我们岩甲族，愿意重新认识地球。'],
  [2,'赤鳞族解说','这一层的怪是专门给他准备的。','……专门准备的也没用。'],
  [2,'白昼议长','不错的余兴节目，到此为止吧。','……（白昼议长关掉了直播画面）']];
function slapStart(){const b=battle;if(!b||b.kind==='boss')return;const s=dmStage(),used=run.slapUsed||(run.slapUsed=[]);
  const pool=SLAPS.map((x,i)=>[x,i]).filter(([x,i])=>x[0]<=s&&!used.includes(i));if(!pool.length||Math.random()>(b.kind==='elite'?1:.55))return;
  const [x,i]=pool.filter(([x])=>x[0]===s).length&&Math.random()<.7?pick(pool.filter(([x])=>x[0]===s)):pick(pool);used.push(i);b.slap=x;
  const go=()=>{if(battle!==b||b.won)return;if(b.paused)return setTimeout(go,800);council(x[1],x[2]);};setTimeout(go,2600);}
function slapWin(){const b=battle;if(!b)return;
  if(b.kind==='boss'){council('五位议长','……（议会厅里一片安静。没有人再提“三阶”两个字。）');dm(['【全场】地球！地球！地球！','【赤鳞】我服了','【赌坊】庄家破产','【岩甲】三阶？谁说的三阶？','【噬星】……原来是他','【禾星】大哥！！！'],6);return;}
  if(b.slap){const x=b.slap;setTimeout(()=>council(x[1],x[3]),400);dm(DM14.win,3);return;}
  if(Math.random()<.5)dm(DM14.win,2);}
function updV14(){const b=battle;if(!b||b.won)return;
  if(b.lowSeen&&!b.cbSeen&&run.hp>S.maxHp*.6){b.cbSeen=true;dm(DM14.comeback,3);}}
