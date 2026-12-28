'use strict';
module.exports=ctx=>{
 const {rep,read,here}=ctx;
 function section(start,end,next){
  const a=ctx.js.indexOf(start),b=ctx.js.indexOf(end,a+start.length);
  if(a<0||b<0||ctx.js.indexOf(start,a+1)>=0)throw Error('货舱段落不匹配 '+start);
  ctx.js=ctx.js.slice(0,a)+next+ctx.js.slice(b)
 }
 // 赛前报名与出战留在十五句序章。战后、回舱、周目问话不能把他作为可交谈对象。
 section("  lx:{n:'陆行舟',talks:[","  yj:{n:'小石',talks:[","");
 section('const LU105=[','function rebirthLines(c){',`
const WAKE118=[
 [['小石','哥哥，你捏得橘子都出水了。'],['历飞雨','手滑。来，分你一半。']],
 [['禾二丫','你又把工具箱背上了？还没叫你开工呢。'],['历飞雨','这回，得早点。']],
 [['小石','我能跟你学一招吗？'],['历飞雨','能。先记住，脚跟得站稳。']],
 [['地球代表团长','你画了整整一夜，画的什么？'],['历飞雨','逃生门。上回少了一扇。']],
 [['禾二丫','还记得回船的暗号吧？'],['历飞雨','外头敲三下，里头回两下。'],['禾二丫','对。你尽管敲，我在呢。']]
];
`);
 rep("${btn('he')}${btn('tz')}${btn('lx')}${btn('yj')}","${btn('he')}${btn('tz')}${btn('yj')}");
 rep("{who:'陆行舟',t:'小石，抓紧我！'}","{who:'禾二丫',t:'小石，抓稳！我拉着你。'}");
 rep("【陆行舟的录音】小石，搭把手！","【小石】这回我自己来！");
 rep("W={he:'erya',tz:'tuan',lx:'lu',yj:'xiaoshi'}","W={he:'erya',tz:'tuan',yj:'xiaoshi'}");
 rep("const i=Art105.load(new Image(),'./art105/face/'+s+'.webp');i.alt='';b.prepend(i)","const i=Art105.load(new Image(),s==='erya'?Mood118.file('calm'):'./art105/face/'+s+'.webp');i.alt='';b.prepend(i)");
 rep("'禾二丫':'./art105/face/erya.webp'","'禾二丫':'./art105/npc/ey_calm.png'");
 rep("face=k==='织星'?Duo90.face():k&&F[k],side=sys","face=k==='禾二丫'?Mood118.face(L0.t):k==='织星'?Duo90.face():k&&F[k],side=sys");
 rep("let face=w[0]||(SPRITE_DATA._faces2||{})[k||name];","let face=k==='禾二丫'?Mood118.face('',key):w[0]||(SPRITE_DATA._faces2||{})[k||name];");
 rep("w=nar?{col:'#ffd23c'}:who(name,key);full=what;","w=nar?{col:'#ffd23c'}:who(name,key);full=what;if(name==='禾二丫'&&w.face)w.face=Mood118.face(what,key);");
 rep("(?:erya|lu|baizhou)\\.webp$","(?:erya|ey_\\w+|lu|baizhou)\\.(?:webp|png)$");
 rep("const face=SPRITE_DATA._faces2&&SPRITE_DATA._faces2['禾二丫'];const p=left.querySelector('p.sub');","const face=Mood118.face('','market');const p=left.querySelector('p.sub');");
 rep("const poor=[...pn.querySelectorAll('.shopitem')].every(s=>s.classList.contains('poor')||s.classList.contains('sold'));const rich=run&&run.crystals>=300;","");
 rep("class=\"kf ${poor?'sad':rich?'happy':''}\"","class=\"kf trade118\" aria-label=\"禾二丫 · 商队\"");
 rep("const f=SPRITE_DATA._faces2&&SPRITE_DATA._faces2['禾二丫'];put('m_racoon_run'","const f=Mood118.face('','market');put('m_racoon_run'");
 rep("const im=img105(file(o));if(!ok105(im))","const im=o.k==='n'&&o.n==='erya'?Mood118.image('npc/'+Mood118.sprite(o.event118)):img105(file(o));if(!ok105(im))");
 rep("for(const o of list){o.again=draw;one(g,o)}","for(const o of list){o.again=draw;o.event118=id;one(g,o)}");
 rep("Voyage116.warrant(g,im,x,Y,z)","Voyage116.bustArt(g,im,x,Y,z)");
 rep("const src=(SPRITE_DATA._faces2||{})[it.who];","const src=it.who==='禾二丫'?Mood118.face(it.t||it.line||''):(SPRITE_DATA._faces2||{})[it.who];");
 rep("say(LU105[Math.min(Math.max(k,1),LU105.length)-1]);","say(WAKE118[Math.min(Math.max(k,1),WAKE118.length)-1]);");
 rep("飞船残骸还在冒烟。陆行舟已经走出了舱门。跟上去之前，你只来得及带上一样东西。","船舱里全是烟。禾二丫在外面喊你，出门前只来得及抓一样东西。");
 rep("一个五阶老人放下扫帚，坐到陆行舟旁边。","一个五阶老人放下扫帚，坐到了写着陆行舟名字的空椅子旁。");
 rep("if(Art105.host)Art105.pack('font').catch(()=>{});","if(Art105.host){Art105.pack('font').catch(()=>{});Art105.pack('mood').catch(()=>{})}");
 const boot='bootWulin().catch(window.WLStart.fail);';
 rep(boot,read(here('mood118.js'))+'\n'+boot);
};
