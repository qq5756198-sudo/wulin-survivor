'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
// 复用游戏引擎与内存存档，补齐两家商店的 DOM 按钮。每个用例使用独立游戏局。
const old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0]
 .replace('timeout:20000','timeout:90000')
 .replace("querySelectorAll(k){return",`querySelectorAll(k){if(k==='[data-buy]')return Array.from((this.html||'').matchAll(/data-buy="(\\d+)"/g),m=>{const b=this.querySelector('[data-buy="'+m[1]+'"]');b.dataset.buy=m[1];return b});return`);
function engine112(file){
 const code=file?setup.replace(/const name=read.*\n/,"const name='"+file+"';\n"):setup;
 return new Function('require','__dirname',code+';return engine')(require,old)
}
const fixture=`
dialog=(q,next)=>{if(next)next()};battle=null;newRun();
const setup112=(base,extra,hp,act=3)=>{
 battle=null;state='map';Object.assign(run,{act,base:[0,0,15,25][act],pos:{f:4,type:'shop',mod:null,gift:-1},route:2,line:{1:2,2:2,3:2},bossPick:{},boonDone:true,cqDone:true,xm:0,
   stat:{maxhp:0,dmg:0,cd:0,area:0,speed:0,crit:0,armor:0},dmgBonus:0,maxHpBase:base,hp,xx:{d:0,h:extra,s:0,n:0},relics:[],skills:{wrench:1},teq:null,score2:0,crystals:2000,rank2:1,rvWins:0,flags:{}});
 run.rv={id:['','ting','yan','lanpo'][act],who:{},seen:{},mc:{},wc:{},n:0};run.rv.ids=[run.rv.id];if(act===3)run.rv3=run.rv;
 computeStats()
};
const life112=()=>[Math.ceil(run.hp),S.maxHp],btn112=k=>UI.firstElementChild.querySelector(k),buy112=i=>btn112('[data-buy="'+i+'"]').click();
const shop112=()=>{
 setup112(292,411,252);run.relics.push('suanpan');run.skills.xixing=3;computeStats();showShop();
 let snap=()=>[...life112(),run.crystals],a=[snap()];buy112(0);a.push(snap());buy112(0);a.push(snap());buy112(1);a.push(snap());
 const gel=()=>{const names=UI.innerHTML.split('class="nm">').slice(1).map(s=>s.split('<')[0]);let i=names.findIndex(t=>t.includes('再生凝胶'));if(i<0)throw Error('gel '+names);buy112(i)};gel();a.push(snap());btn112('#reroll').click();a.push(snap());buy112(0);a.push(snap());return a
};
const jury112=()=>{
 setup112(412,411,412);const o=QEV[3][2].pool[1];let msg=o.r();resultPanel(QEV[3][2].t,msg);
 return [o.t,...life112(),run.score2]
};
const tea112=(on=true)=>{
 setup112(152,18,152,1);run.pos=run.map[9][0];run.teq='c10';sbCore('battle');battle.tOn=on;computeStats();run.hp=152;
 const a=[life112()];battle.won=true;mapBase();a.push(life112());
 const o=DREAMS.find(d=>d.id==='wudang').o()[1];resultPanel('张三丰',o.r());a.push(life112());return a
};
const fight112=()=>{
 setup112(212,156,212,2);run.pos=run.map[6][0];run.skills.xixing=3;const a=[life112()];sbCore('battle');a.push(life112());
 run.xx.h+=39;computeStats();run.hp=253;a.push(life112());
 run.stat.maxhp+=25;run.hp+=25;computeStats();a.push(life112());
 const prior=wpick;wpick=()=> 'heal';const oldRoll=chestRolls;chestRolls=()=>1;
 const card=chestRewardsBase(false).find(x=>x.name==='十全大补丸');a.push([card?.desc,...life112()]);wpick=prior;chestRolls=oldRoll;
 battle.won=true;endBattle();a.push(life112());mapBase();a.push(life112());sbCore('battle');a.push(life112());return a
};
const runDodge112=(level,mode)=>{
 setup112(200,0,200,2);run.pos=run.map[2][0];
 if(level){run.skills={wrench:5,xianglong:5,dugu:5,taiji:5,jiuyang:5,liumai:5,anran:5};run.stat.dmg=3;run.stat.area=1;run.stat.cd=.5;computeStats()}
 const o=Quest88.choose(Quest88.by('a2bet'))[0], original=run;run=JSON.parse(JSON.stringify(original));
 const z={...o.trial,o,original,go:()=>{},targets:[],items:[],count:0};sbCore('battle',null,z);const b=battle;
 let zero=-1,moves=0,dashes=0,beams=0,changes=[],sc=0;
 for(let i=0;i<60*19&&battle===b&&!z.done;i++){
  keys.Space=mode==='early'?i===0:mode==='clock'?i%128===0:mode==='aim'&&b.lasers.some(l=>l.warn-l.t>0&&l.warn-l.t<.085)&&player.dashCd<.017;
  if(keys.Space) dashes++;
  if(mode==='aim'&&keys.Space){keys.KeyA=player.x>0;keys.KeyD=player.x<=0}else keys.KeyA=keys.KeyD=false;
  if(b.paused)b.paused=false;updateBattle(1/60);if(z.targets.every(e=>e.dead)&&zero<0)zero=i/60;
  if(z.count!==sc){sc=z.count;changes.push([i,sc])}beams+=b.lasers.filter(l=>l.t<.018).length;
 }
 keys.Space=keys.KeyA=keys.KeyD=false;
 return {level,mode,zero,dashes,beams,changes,done:z.done,count:z.count,restored:run===original,remaining:run.hp}
};

`;

let n=0;
const current=engine112();
function check(cmd,expected){
 const g=current('?stage=4');g.call(fixture);
 const value=JSON.parse(JSON.stringify(g.call(cmd)));
 assert.deepEqual(g.call('wlErrList().length'),0,cmd);
 assert.deepEqual(g.log,[],cmd);
 if(typeof expected==='function')expected(value);else assert.deepEqual(value,expected,cmd);
 n++;
}
// 生命只在完整上限上截断，买药提示、扣款、刷新、旧按钮重复点击。
check('shop112()',[[252,703,2000],[533,703,1922],[533,703,1922],[553,723,1766],[593,763,1350],[593,763,1303],[763,763,1225]]);
check("setup112(352,411,352);run.relics.push('suanpan');computeStats();showShop();buy112(0);[...life112(),run.crystals]",[657,763,1922]);
check("setup112(292,411,700);showShop();const old=btn112('[data-buy=\"0\"]');buy112(0);old.click();btn112('#reroll').click();const cr=run.crystals;buy112(0);[...life112(),run.crystals===cr,UI.innerHTML.includes('生命已满')]",[703,703,true,true]);
check("setup112(292,411,252);showShop();const old=btn112('[data-buy=\"0\"]');btn112('#reroll').click();const cr=run.crystals;old.click();[...life112(),run.crystals===cr]",[252,703,true]);
check("setup112(292,411,252);showBlack();buy112(3);[...life112(),run.crystals]",[674,703,1870]);
check("setup112(100,0,10);run.crystals=0;showShop();buy112(0);[...life112(),run.crystals]",[10,100,0]);
check("jury112()",['先给二丫送一份副本',700,823,5]);
check("setup112(412,411,412);run.v58pA=30;run.xm=4;showQEv();const t=UI.innerHTML,from=Got105.snap(),o=QEV[3][2].pool[1];resultPanel('测试',o.r());[...life112(),run.score2,Got105.diff(from,Got105.snap()),t.includes('可回 202'),t.includes('减半')]",
 [614,823,3,[['生命 +202',true],['积分 +3',true]],true,true]);
check("setup112(412,411,823);const from=Got105.snap();QEV[3][2].pool[1].r();Got105.diff(from,Got105.snap())",[['积分 +5',true]]);
for(const on of [true,false])check('tea112('+on+')',[[152,on?200:170],[152,170],[190,190]]);
check("fight112()",[[212,368],[212,368],[253,407],[278,432],['回复 154 点生命',432,432],[432,432],[432,432],[432,432]]);
check("setup112(263,302,565,2);run.pos=run.map[3][0];sbCore('battle');life112()",[565,565]);
for(const extra of [0,111])for(const q of ['c10',null])check(`
 setup112(200,${extra},195,1);run.relics.push('gu_yao');run.pos=run.map[3][0];run.teq=${JSON.stringify(q)};
 computeStats();sbCore('battle');battle.tOn=!!run.teq;computeStats();healAmt(999);let at=life112();
 for(let i=0;i<60;i++)computeStats();let repeat=life112();battle.won=true;endBattle();let after=life112();
 mapBase();sbCore('battle');[at,repeat,after,life112()]`,
 v=>{let max=215+extra,active=max+(q?40:0);assert.deepEqual(v,[[active,active],[active,active],[max,max],[max,max]])});
// 真实的局内存档与继续流程。沙盒有独立的 localStorage。
check("setup112(212,156,347,1);run.route=null;cycle78.assign(run);run.pos=run.map[3][0];run.pos.done=true;Save97.checkpoint();let saved=Save97.saved()?.r?.hp;run.hp=1;Save97.resume();let r=life112();sbCore('battle');[saved,r,life112()]",[347,[347,368],[347,368]]);
// 真实的随机抽数由专门函数决定，固定抽数隔离福箱额外残页。
check("setup112(200,0,130,1);run.pos=run.map[6][0];run.skills.xixing=1;sbCore('battle');wpick=()=>'heal';let ids=[];for(let n of [3,5,5]){chestRolls=()=>n;const it=chestRewards(false),t=chestNote112(it);ids.push([it.length,t.includes('五连开'),t.includes('加赠'),it.at(-2).desc.includes('0 点')])}ids",[[5,false,true,true],[7,true,true,true],[6,true,false,true]]);
check("setup112(200,0,130,1);[Object.keys(NT).filter(k=>!NODE105[k]),Object.keys(NODE105).filter(k=>!Skin126.has(NODE105[k][0]))]",[[],[]]);
check("setup112(200,0,130,1);run.pos=run.map[5][0];const nd=run.map[6][0];nd.type='altar';nd.fog=false;run.q88={0:true,1:true};run.seats77={floor:7};const pre=Team83.pending();enterNode(nd);const t=UI.innerHTML;nodeDone();[pre,nodeT(nd),NT[nodeT(nd)].n,t.includes('血色祭坛'),gF(),Team83.pending(),state,UI.innerHTML.includes('火海围攻')]",[false,'altar','外星祭坛',true,7,true,'map',true]);
// 只保护冲刺试炼的陪练。低、高输出均按 60 Hz 逐帧输入。
for(const level of [0,1])for(const mode of ['aim','off','early']){
 check('runDodge112('+level+',"'+mode+'")',r=>{
  assert.equal(r.zero,-1);assert(r.done&&r.restored&&r.beams>=3);
  assert.equal(r.count,mode==='aim'?3:0);if(mode==='aim')assert.equal(r.dashes,3);
  if(mode==='early')assert.equal(r.dashes,1)
 })
}
check("setup112(200,0,140,1);run.pos=run.map[2][0];const e=Quest88.choose(Quest88.by('a2bet'))[1],z={...e.trial,o:e,original:run,go:()=>{},targets:[],items:[],count:0};sbCore('battle',null,z);const foe=z.targets[0];dmgEnemy(foe,99999999,1,2,0);[!!foe.dead,foe.hp,!!foe.drill112]",[true,0,false]);
console.log('V112:',n,'checks passed (HP, shop, events, battle, resume, chests, nodes and trials)');
