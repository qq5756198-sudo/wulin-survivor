// Build both late acts from the immutable V99.1 bundle without rewriting any previous asset.
'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),client=path.join(root,'dist','client');
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
const base=read(path.join(client,'wulin-08ef5fc9ae8c.js'));
assert.equal(sha(base),'08ef5fc9ae8c');
const g=['',...base.split('\n')];
const replace=(n,a,b)=>{assert.equal(g[n].split(a).length,2,'line '+n+' expected '+a);g[n]=g[n].replace(a,()=>b)};
const after=(n,s)=>{g[n]+='\n'+s};
const before=(n,s)=>{g[n]=s+'\n'+g[n]};
const unique=(a,b)=>{const ids=g.map((x,i)=>x.includes(a)?i:0).filter(Boolean);assert.equal(ids.length,1,'anchor '+a);replace(ids[0],a,b)};
const local=file=>read(path.join(__dirname,file));
const art=file=>read(path.join(client,'foes100',file));
// Combat events drive the later chapters. No render function touches the combat clock.
replace(796,'e.shootFx=.5;', 'e.shootFx=.5;Actors100.release(b,e);');
replace(805,'{if(target90===p)hurt(', '{Actors100.contact(b,e);if(target90===p)hurt(');
after(20236,'   Actors100.fourth(b,z)');
after(20252,'   Actors100.fourth(b,z,true)');
replace(20302,'shoot(b,o,6,145,t);','shoot(b,o,6,145,t);Actors100.release(b,o);');
after(22307,"   Actors100.release(b,e,master||swing&&!blue||k==='hunter'?0:.84);");
after(27198,'  if(o.anchor98)Actors100.release(b,o);');
before(27217,'  const from101=z.signals.length;');
after(27281,'  Actors100.fifth(b,from101);');
// Early chapters use their original articulated models. Only actual windups,
// attacks, stage changes, damage and movement may advance their action queues.
g[13234]='    f.elapsed=0;f.lastSignal=-10;f.moves=0;f.speed=0;';
g[13259]='   if(first)p.wake=true;';
g.fill('',13260,13264);
g[13271]='   const dtShot=now-p.lastAttack;';
g[13289]="       else act=1;";
g[13292]="       act=e.act==='aim'||e.chg||e.ab==='charge'?2:1;";
g.fill('',13295,13302);
g[13310]='';
g[16656]="    case 'hop':lift=steps*steps*10*move;lean=sin(phase)*.045*move;break;";
g[16659]="    case 'flap':lift=1.35*sin(t*7+phase*.55-.8)+sin(phase)*.9;lean=.042*move;break;";
g[16663]="    default:lift=1.24*sin(t*1.9)+.65*sin(t*1.3);lean=.012*sin(t*1.65)";
replace(16302,'sin(t*3.25),flap=sin(t*12','sin(t*1.95),flap=sin(t*7');
g[16765]='    s.phase+=dt*a.style80.pace*(a.lift?1.7+speed*1.8:min(10,spd/(size*WU)*7.35));';
g[16768]='  if((e.hp<s.lastHP||e.flash>0&&!(s.flash>0))&&t-(s.hurt??-5)>(major?.93:.58))s.hurt=t;';
g[16770]="  if(((e.act==='exec'||e.act==='dash')&&e.act!==s.prev||e.patT>s.pat+.22||e.shootFx>s.shoot+.1||e.busy>s.busy+.26)&&t-(s.shot??-5)>.18)s.shot=t;";
g[16772]=g[16773]='';
g[16779]="     e.act==='dash'||e.act==='exec'?.5:0);";
g[16780]='  const hit=limit(1-(t-(s.hurt??-5))/.15)*(major?.45:.7);';
g[16781]='  if(boss||wind>.12||cast>.12){if(abs(e.x-player.x)>15)e.face=player.x<e.x?-1:1}';
g[16782]='  else if(abs(e.vx)>14)e.face=e.vx<0?-1:1;';
g[16791]='  const m=raw89;';
g[16961]='   setMode(id===heroID||id>heroID?0:1);';
replace(81,",LC=lo.getContext('2d'),lit=",";let LC=lo.getContext('2d');const lit=");
before(1179,'  const ground100=LC;LC=Actors100.begin(b);try{');
after(1181,'  }finally{LC=ground100}');
after(1240,'  Actors100.compose();');
after(20770,'     Actors100.compose();');
replace(10983,'function drawEnemyLo(e){','function drawEnemyLo(e){if(Actors100.enemy(e))return;');
replace(1085,'art74:Art74.body(e)','art100:Actors100.corpse(e),art74:Art74.body(e)');
replace(1104,'if(!Art74.down(c,q,dt))','if(!Actors100.down(c,q,dt)&&!Art74.down(c,q,dt))');
before(27586,'  Actors100.preTrial(o.id);');
before(20423,'   if(Actors100.enabled()&&Foes100.draw(g,c.i,x,y,100*z,t,{flip:dir<0,wind,cast,hurt:ouch,pose:m}))return;');
replace(20654,'cfg[5]',"cfg[A.n==='岳无疆'?8:5]");
replace(16882,'<a id="pair80"', '<a id="lateBook100" href="./foes.html">四五幕</a><a id="pair80"');
g[27735]=' function draw(){return Shell100.map4(s99(),open(),label,perks(effects()),visit,home,heal)}';
g.fill('',27736,27793);
g[27571]="  const v=Shell100.prep(f,'第四幕 · '+c.f+' 层 · '+c.scene,c.n,echo||c.line,c.tip,'返回塔图');";
after(26987,"  if(!run.a98.j&&run.a98.i<=7&&Plot98[key])return Shell100.map5(paths,()=>talk(key,next),next,showTitle);");
g[26995]="  const v=Shell100.prep(9+Foes100.keys.indexOf(key),title(),name,line+(key==='gun'&&run.legacy98?'　旧存档已按第四幕配装补足战力。':''),tip,back());";
g[26996]="  v.querySelector('#exit98').onclick=showTitle;";
g[27009]="  const v=Shell100.loot(opts,title(),i,back(),showTitle);";
replace(26917,'class="sheet98"','class="sheet98 panel"');
replace(26917,"'screen98'","'screen98 dim'");
// Dialogue is inside a panel. The original floating .dlg translates by half its own width.
replace(11413,'if(A2())','if(A2()&&run.act<4)');
replace(26909,'DayArt98.draw(',"if(!Foes100.draw(g,16,w/2,h*.86,r*2.67,t/1000,{flip:true,phase:key==='rewind'?2:['white','duel'].includes(key)?1:3,action:key==='fallen'||v.dataset.hit?9:0,u:key==='fallen'||v.dataset.hit?1:0}))DayArt98.draw(");
// Same-grade overflow used to discard every save once enough attacks
// accumulated. Keep learned pairs together within the existing act limit.
// Higher grades and the existing signature reservation below still win.
after(20885,`   if(e.rival&&add.length){
     const states=add.filter(k=>V68RXS.includes(k)),saves=add.filter(k=>V68RSS.includes(k));
     add.length=0;
     while(states.length||saves.length){
       if(states.length)add.push(states.pop());
       if(saves.length)add.push(saves.pop())
     }
   }`);
// Existing encounter, roll and inventory logic stays authoritative.
replace(21893,'foes:enemies','foes:enemies,rows:FoeTalents102.layout(b,enemies,T,h,small)');
replace(21895,'T+i*(h+8)','b.bars89.rows[i].y');
replace(22546,'T+i*(h+8)','bar.rows[i].y');
g[22550]='       FoeTalents102.paint(g,b,bar,i,tag,n,val,hpW,fs,tint,ink);';
g[22551]='';
g[20933]='    return FoeTalents102.details(b)';
replace(27074,'tApply(e,[]);','tApply(e,c.tal);FoeTalents102.bind(b,e);');
replace(27408,'y=T+h+19','y=T+h+16+(s.rows?.[0]?.step||0)');
replace(22577,'W/2,T+35','W/2,(bar.rows?.[0]?.step&&x0<W/2+100?T+59:T+35)');
replace(22578,'W/2,T+34','W/2,(bar.rows?.[0]?.step&&x0<W/2+100?T+59:T+34)');
unique('window.__wl={version:99,patch:1','window.__wl={version:104,patch:0');
unique('<span>V99.1</span>','<span>V104</span>');
unique('武林幸存者　／　V99.1','武林幸存者　／　V104');
unique('JSON.stringify({version:99,at:p.t})','JSON.stringify({version:104,at:p.t})');
const boot='bootWulin().catch(window.WLStart.fail);';
require('./motion103.cjs')({g,replace,before,after});
require('./upgrade104.cjs')({g,replace,before,after});
unique(boot,[art('motion.js'),art('rig103.js'),art('paint.js'),local('actors.js'),local('shell.js'),local('talents.js'),art('ink104.js'),local('ai104.js'),local('battle104.js'),boot].join('\n'));
const js=g.slice(1).join('\n'),file='wulin-'+sha(js)+'.js',index=path.join(client,'index.html');
let html=read(index);
const old=html.match(/src="\.\/(wulin-[\da-f]+\.js)"/)[1];
html=html.replace(/<style id="(?:tower99|act100)">[\s\S]*?<\/style>/g,'').replaceAll(old,file).replace('>V99.1 ·','>V100.1 ·').replace('>V100 ·','>V100.1 ·').replace('>V100.1 ·','>V101 ·').replace('>V101 ·','>V102 ·').replace('>V102 ·','>V103 ·').replace('>V103 ·','>V104 ·').replace('</head>','<style id="act100">'+local('shell.css')+local('talents.css')+'</style></head>');
assert.equal(html.split(file).length,3);
new (require('node:vm').Script)(js,{filename:file});
fs.writeFileSync(path.join(client,file),js);fs.writeFileSync(index,html);
console.log(file);
