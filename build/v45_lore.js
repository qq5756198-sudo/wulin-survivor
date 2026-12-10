// ================= v45：新背景——议长不知道天魔，只记得地球出过“上帝” =================
// 三条路线共用的“被轻视 → 打脸”节点（战斗中途插入，和路线回声一起排队）
const QS={
 1:{2:[B('四阶护航军官（通讯）','三阶，地球？哦，出过“上帝”的那颗星。'),B('四阶护航军官（通讯）','上帝被封印三万年了。现在的地球，只配坐货舱。'),B('历飞雨','上帝我不认识。货舱我坐够了。下一站，借你的舰桥坐坐。')],
    10:[SY('四阶舰队内网热搜：“地球三阶选手，疑似上帝转世？”'),B('四阶网友','转世？上帝要是这水平，当年议长都不用出手。'),SY('一小时后，热搜下面多了一段录像：三阶一拳打穿了虫巢外壁。评论区安静了。')]},
 2:{19:[B('曜衡（主持）','提醒各位：地球那位“上帝”，三万年前已被五位议长联手封印。如今的地球，只是三阶。'),B('四阶选手','听见没？你们祖宗的光早灭了。'),B('历飞雨','灭了就换我来点。你站近点，看清楚。'),{t:'那名四阶选手是被抬下擂台的。'}],
    24:[SY('检测到高阶注视。来源：会场最高处，五个议长席位之一。'),B('地球代表团长','议长……在看我们？'),B('历飞雨','三万年前被地球吓过一次，记性好。让他看。')]},
 3:{27:[B('六阶天骄','议长们这一届特意盯着地球，是怕上帝从封印里爬出来。结果来的是你？一个末席？'),B('历飞雨','失望了？别急。打完这一幕，你们会盼着来的是上帝。')],
    30:[B('虚灵族看台','听说当年上帝身边有宙斯、撒旦一大群……地球这回就来了一个？'),B('历飞雨','一个就够了。他们当年是一群人打议会。我是一个人，打你们一群。')]}};
function qeNext(){const a=actN(),st=run.story||(run.story={}),f=gF(),c=[];
  const M=(QE[routeK()]||{})[a]||{};for(const x of Object.keys(M).map(Number))c.push({x,v:M[x],key:'q'+a+'_'+x});
  const S0=QS[a]||{};for(const x of Object.keys(S0).map(Number))c.push({x,v:S0[x],key:'s'+a+'_'+x});
  const ks=c.filter(o=>o.x<=f&&!st[o.key]).sort((p,q)=>(p.x===f?-1:q.x===f?1:p.x-q.x));
  for(const o of ks){if(o.v.c&&!o.v.c()){if(o.x<f)st[o.key]=1;continue;}return {key:o.key,L:o.v.L||o.v};}return null;};
function qeUpd(dt){const b=battle;if(!b||b.won||b.paused||b.kind==='boss'||state!=='battle'||!run)return;b._qeT=(b._qeT||0)+dt;const k=b._qeDone||0;if(k>=2||b._qeT<(k?16:6))return;
  const n=qeNext();b._qeDone=k+1;if(!n)return;run.story[n.key]=1;b.paused=true;dialog(n.L,()=>{if(battle===b){b.paused=false;player.needRelease=true;}});};
