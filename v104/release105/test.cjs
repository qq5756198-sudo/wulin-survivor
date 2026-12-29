'use strict';
// 固定随机数与走位，旧版与新版的差异只能是下列 11 个借命回血采样点。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const cl=path.join(__dirname,'../dist/client'),old=path.join(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0].replace('timeout:20000','timeout:120000');
const make=file=>new Function('require','__dirname',(file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup)+';return engine')(require,old);
const V104='wulin-3b05019d8a8c.js',a=make(V104),b=make();
// 旧版逐帧断言需要相同的机关抽签和触发时刻。只在这个对照中给双方使用 V104
// 的机关输入，V118 的实际机关和每张场地由 test-land117.cjs 独立验证。
const baseline=fs.readFileSync(path.join(cl,V104),'utf8');
const sample=(from,to)=>{const a=baseline.indexOf(from),b=baseline.indexOf(to,a+1);assert(a>=0&&b>a);return baseline.slice(a,b).trim()};
const sameField='shrSpawn=('+sample('function shrSpawn(){','const STELE_BUFF=')+');updShr=('+sample('function updShr(dt){','function drawShrLo(){')+');';
const script=(act,kind,skills,secs)=>`(()=>{
 dialog=(q,next)=>{if(next)next()};battle=null;newRun();
 Object.assign(run,{act:${act},base:[0,0,15,25][${act}],pos:{f:'${kind}'==='boss'?(${act}===1?14:9):5,type:'${kind}',mod:null,gift:-1},route:0,line:{1:0,2:0,3:0},bossPick:{},cqDone:true,boonDone:true,xm:0});
 run.rv={id:['','ting','yan','lanpo'][${act}],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(${act}===3)run.rv3=run.rv;
 for(const [k,l] of ${JSON.stringify(skills)})if(SK[k])run.skills[k]=l;
 computeStats();sbCore('${kind}');const o=battle,log=[];
 for(let i=0;i<60*${secs}&&battle===o&&!o.dead&&!o.won;i++){
  if(o.paused)o.paused=false;player.x+=Math.cos(i/90)*1.4;player.y+=Math.sin(i/70)*1.1;player.inv=1;updateBattle(1/60);
  if(i%60===0)log.push([Math.round(o.time*100),o.kills,o.crystals,o.foes?.length??o.enemies?.length??0,Math.round((o.foes||o.enemies||[]).reduce((n,e)=>n+(e.hp||0),0)),Math.round((o.boss?.hp||0)+(o.elite?.hp||0)+(o.rival?.hp||0)),o.xp??run.xp??0,Math.round(run.hp*10)])
 }
 return JSON.stringify({log,err:wlErrList().map(e=>[e.site,e.msg]).slice(0,3),dmg:S.dmg,hp:S.maxHp})
})()`;
const ids=JSON.parse(a('?stage=4').call('JSON.stringify(Object.keys(SK))'));
let n=0,sec=0;
for(const act of [1,2,3])for(const kind of ['battle','elite','boss'])for(let k=0;k<2;k++){
 const skills=[0,1,2,3,4].map(i=>[ids[(act*7+k*11+i*5+kind.length)%ids.length],1+(i+k)%5]);
 const s=script(act,kind,skills,kind==='boss'?40:30),x=JSON.parse(a('?stage=4').call(s)),y=JSON.parse(b('?stage=4').call(sameField+s));
 // 最后一列单位为 0.1 生命。固定旧值和新值，其他帧、其他属性仍逐项全等。
 if(act===1&&kind==='battle'&&k===1){
  assert.equal(x.hp,112);assert.deepEqual(x.log.slice(16).map(l=>l[7]),[1000,1112]);
  x.log[16][7]=1016;x.log[17][7]=1120
 }
 if(act===2&&kind==='boss'&&k===1){
  assert.equal(x.hp,118);assert.deepEqual(x.log.slice(31).map(l=>l[7]),Array(9).fill(1000));
  for(let j=31;j<40;j++)x.log[j][7]=1180
 }
 assert(x.log.length>5,'fight too short '+act+kind);assert.deepEqual(y.err,x.err);assert.deepEqual(y,x,`act ${act} ${kind} ${skills}`);n++;sec+=x.log.length
}
// 所有数值表（天赋、武功、敌人、宝物）：名字和文字可以改，数字一个都不能变
const tables=['SK','TAL','MODS','ACHV','RELICS','SKN'],pick=t=>`(()=>{try{return JSON.stringify(${t},(k,v)=>typeof v==='function'?undefined:v)}catch(e){return ''}})()`;
const nums=v=>typeof v==='string'?(v.match(/\d+(?:\.\d+)?/g)||[]).join(','):Array.isArray(v)?v.map(nums):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,nums(x)])):v;
const NEW=['t_heshi','t_yuxi','t_shangfang','t_suihou','t_lanting','t_jiuding','x_lun','x_mao','x_jian','x_yao','x_chui','x_shi','x_lu','x_yan'];
for(const t of tables){const x=a('?stage=4').call(pick(t)),y=b('?stage=4').call(pick(t));if(!x)continue;const X=JSON.parse(x),Y=JSON.parse(y);
 if(t==='RELICS'){assert.deepEqual(Object.keys(Y).filter(k=>!X[k]).sort(),[...NEW].sort());for(const k of NEW)delete Y[k]}
 assert.deepEqual(nums(Y),nums(X),t)}
console.log('V104 → V121 with matching device inputs: only 11 expected HP deltas in',n,'fights,',sec,'seconds,',ids.length,'skills in the pool');

// 改名：一门武功对一个人物，一个人只管一门；宝物都有级别；新宝物的效果真的生效
{const o=JSON.parse(b('?stage=4').call(`(()=>{newRun();const base=Object.keys(SK).filter(k=>k!=='wrench'&&!SK[k].fuse),out={who:base.map(k=>SK[k].from),name:base.map(k=>SK[k].n),grade:{},fx:{},face:{}};
 for(const k in RELICS)out.grade[k]=grade105(k);
 for(const k in NEW105){run.relics=[k];out.fx[k]=NEW105[k][2].every(x=>R(x))&&NEW105[k][2].every(x=>!run.relics.includes(x))}
 run.relics=['t_yuxi'];computeStats();const d=S.dmg;run.relics=['dagou'];computeStats();out.same=d===S.dmg;run.relics=[];computeStats();out.plain=S.dmg<d;
 for(const n of out.who)out.face[n]=faceFor(n);
 out.dream=[...DREAMS,...DREAMS3].map(d=>d.who);out.mem=MEMS.map(m=>m.who);return JSON.stringify(out)})()`));
 assert.equal(o.who.length,16);assert.equal(new Set(o.who).size,16,'有人重复');assert.equal(new Set(o.name).size,16);
 for(const n of o.who)assert(/art105\/face\/\w+\.webp/.test(o.face[n]||''),n+' 没有立绘');assert.equal(new Set(Object.values(o.face)).size,16,'立绘重复');
 for(const g of Object.values(o.grade))assert(['C','B','A','S','SS','SSS','X'].includes(g));
 for(const k in o.fx)assert(o.fx[k],k);assert(o.same&&o.plain);
 const BAD=require('./words/apply.cjs').BAD,fs=require('node:fs'),path=require('node:path'),client=path.resolve(__dirname,'../dist/client'),html=fs.readFileSync(client+'/index.html','utf8'),js=fs.readFileSync(client+'/'+/wulin-[\da-f]{12}\.js/.exec(html)[0],'utf8');
 for(const [n,t] of [['主程序',js],['首页',html],['图鉴',fs.readFileSync(client+'/foes.html','utf8')]])assert(!BAD.test(t),n+' 里还有旧名字：'+(BAD.exec(t)||[''])[0]);
 console.log('Names:',o.who.length,'heroes, one skill each;',Object.keys(o.grade).length,'relics graded;',Object.keys(o.fx).length,'new treasures work')}
// 剧情：开头四个人都露面；重来几次都有话说；老存档没有陆行舟那一格也能聊；回忆里的话归到说话的人
{const o=JSON.parse(b('?stage=4').call(`(()=>{const m=metaGet();m.camp={he:2,tz:1,yj:3,runs:4};metaSet(m);
 const L=c=>rebirthLines(c),R=[[1,0,{f:1,kind:'battle'}],[2,0,{f:4,kind:'elite'}],[3,1,null],[9,2,{f:22,kind:'boss'}],[0,1,null]].map(([n,wins,last])=>L({n,wins,last}));
 return JSON.stringify({pro:[...new Set(PROLOGUE.map(x=>x.who).filter(Boolean))],long:Math.max(...PROLOGUE.map(x=>x.t.length)),camp:Object.keys(CAMP),talks:Object.values(CAMP).map(c=>c.talks.length),cp:campGet(),face:['陆行舟','小石','小石（隔墙）'].map(faceFor),R,mem:MEMS.map(memDialog)})})()`));
 for(const n of ['陆行舟','小石','历飞雨','禾二丫','地球代表团长'])assert(o.pro.includes(n),'开头没有 '+n);assert(o.long<=60,'开头有一句太长');
 assert.deepEqual(o.camp,['he','tz','yj']);assert(o.talks.every(n=>n===6));assert.equal(o.cp.lx,0);assert.equal(o.cp.yj,3);
 for(const f of o.face)assert(/art105\/face\/\w+\.webp/.test(f||'')&&require('node:fs').existsSync(require('node:path').resolve(__dirname,'../dist/client',f)),'没有头像');
 for(const r of o.R){assert(r.length>=4&&r.every(x=>x.t&&!/undefined|NaN/.test((x.who||'')+x.t)));assert(!r.some(x=>x.who==='陆行舟'));assert(r.some(x=>x.who==='历飞雨'))}
 for(const m of o.mem)for(const x of m)assert(typeof x.t==='string'&&x.t);
 console.log('Story: opening',o.pro.length,'voices, camp',o.camp.length,'people,',o.R.length,'replays,',o.mem.length,'memories')}
// 技能事件仍可追踪，但不能在实战中绘出名字，白昼审判也不例外。
assert(!fs.readFileSync(path.join(cl,fs.readFileSync(path.join(cl,'index.html'),'utf8').match(/wulin-[\da-f]+\.js/)[0]),'utf8').includes('Cast105.draw('));
assert.equal(b('?stage=52').call(`(()=>{const e={x:0,y:0},o={a84:{e},time:1,enemies:[e]};Cast105.fifth(o,{white:true,phase:1},3);
 Cast105.update(o);const active=Cast105.live().some(q=>q.name==='白昼审判')&&Cast105.boxes().length===0;
 o.time+=1;Cast105.update(o);return active&&Cast105.live().length===0})()`),true);

{const o=JSON.parse(b('?stage=4').call(`(()=>{const go=(act,line)=>{dialog=(q,next)=>{if(next)next()};battle=null;newRun();Object.assign(run,{act,base:[0,0,15,25][act],pos:{f:act===1?14:9,type:'boss',mod:null,gift:-1},route:line,line:{1:line,2:line,3:line},bossPick:{1:LINES[1][line].boss,2:LINES[2][line].boss,3:LINES[3][line].boss},cqDone:true,boonDone:true,xm:0});run.rv={id:['','ting','yan','lanpo'][act],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(act===3)run.rv3=run.rv;run.skills.xianglong=3;computeStats();sbCore('boss');const o=battle,ult=new Set,bad=[],all=new Set;let long=0;
  for(let i=0;i<60*45&&battle===o&&!o.dead&&!o.won;i++){if(o.paused)o.paused=false;player.x+=Math.cos(i/90)*1.4;player.y+=Math.sin(i/70)*1.1;player.inv=1;updateBattle(1/60);if(o.boss?.cast89)all.add(o.boss.cast89.name+(o.boss.cast89.ult?'':'~'));for(const g of Cast105.live()){if(!o.enemies.includes(g.e))continue;ult.add(g.name);long=Math.max(long,g.end-g.start);if(!(g.e===o.boss||g.e===o.elite||g.e===o.rival||g.e===o.champ||g.e===o.open78))bad.push(g.name)}}
  let clone=0;if(o.boss&&!o.boss.dead){const n=o.enemies.length;b3Clone(o.boss,.03,'影子',9);for(const e of o.enemies.slice(n)){Field89.cue(e,'叠刃',true);if(Cast105.tag(e))clone++}}
  return {ult:[...ult],plain:[...all].filter(n=>n.endsWith('~')&&ult.has(n.slice(0,-1))),bad,clone,long}};
 return JSON.stringify({fights:[[1,0],[1,1],[1,2],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2]].map(x=>go(...x)),err:wlErrList().map(e=>[e.site,e.msg])})})()`));
 let n=0;for(const f of o.fights){assert.deepEqual(f.bad,[]);assert.deepEqual(f.plain,[],'普通招也报了名');assert.equal(f.clone,0,'分身也显示了招名');assert(f.long<1);n+=f.ult.length}
 assert.deepEqual(o.err,[]);assert(n>=5);console.log('Casts:',o.fights.length,'boss fights,',n,'ultimate events, no overhead banners')}
// 一到五幕统一：第五幕说话的人都有头像，每件奇遇都有对应的图，每位首领的危险范围都有自己的花纹加颜色
{const cli=path.join(__dirname,'../dist/client'),o=JSON.parse(b('?stage=4').call(`(()=>{const say={};for(const k in Plot98)for(const x of Plot98[k][2]){const n=x.split('|')[0];(say[n]=say[n]||[]).push(k)}
  const face={};for(const n in say)face[n]=say[n].map(k=>{const w=Talk105.who(n,k);return w.here?'scene':w.face||''});
  const ids=[...EVENTS,...EV2,...EV3].map(e=>e.id);for(const a in QEV)for(const k in QEV[a])ids.push('q'+a+k);
  return JSON.stringify({face,four:OPEN4_105.filter(x=>x.who).map(x=>[x.who,faceFor(x.who)]),ids:ids.filter(i=>!EVP105[i]),art:Object.values(EVP105).flatMap(EvArt105.parse).filter(x=>x.k==='f'||x.k==='n'||x.k==='b').map(x=>(x.k==='f'?'foes/':x.k==='n'?'npc/':'face/')+x.n+'.webp'),n:Object.keys(EVP105).length})})()`));
 const quiet=new Set(['旁白','男人','老人','石碑']),real=f=>f==='scene'||fs.existsSync(path.join(cli,f));let n=0;
 for(const k in o.face)if(!quiet.has(k)){n++;for(const f of o.face[k])assert(f&&real(f),k+' 没有头像')}
 for(const [w,f] of o.four)assert(f&&real(f),w+' 没有头像');
 assert.deepEqual(o.ids,[],'有奇遇没配图');for(const f of new Set(o.art))assert(fs.existsSync(path.join(cli,'art105',f)),f);
 const fx=fs.readFileSync(path.join(__dirname,'src/70-fx.js'),'utf8'),zone=[...fx.matchAll(/Z(A|F)=([{\[](?:.|\n)*?\][}\]])/g)].map(m=>[m[1],Object.values(new Function('return '+m[2])()).map(x=>x.join())]);assert.equal(zone.length,2);
 const early=zone.find(z=>z[0]==='A')[1],late=zone.find(z=>z[0]==='F')[1];assert(early.length>=9&&late.length>=17);assert.equal(new Set(early).size,early.length,'前三幕有两位首领的危险范围一样');assert.equal(new Set(late).size,late.length,'四五幕有两位强敌的危险范围一样');
 console.log('One look:',n,'speakers in act 5 with portraits,',o.n,'event pictures,',early.length+late.length,'boss danger patterns')}
