
// ================= v60：25 首武侠电子配乐（离线渲染的 mp3，放在 music/ 文件夹，按场景切换、淡入淡出、无缝循环） =================
const MU_LOOP={"title": 70.909093, "map1": 62.4, "map2": 60.0, "map3": 65.0, "shop": 38.571429, "event": 51.428571, "story": 60.0, "b1a": 75.0, "b1b": 72.727279, "b2a": 70.588231, "b2b": 68.571429, "b3a": 66.666667, "b3b": 55.813946, "elite": 69.565215, "rival": 67.605624, "boss1": 64.0, "boss2": 61.935488, "boss3": 60.0, "boss7": 68.571429, "surge": 22.588231, "win": 37.241383, "death": 65.454535, "rest": 76.097551, "codex": 56.842109, "ending": 67.826077};
const MU_NAME={title:'江湖夜雨',map1:'天穹之路',map2:'海选之途',map3:'正赛前夜',shop:'禾二的铺子',event:'奇遇',story:'旧事',b1a:'初入擂台',b1b:'刀光',b2a:'海选厮杀',b2b:'星焰',b3a:'天穹正赛',b3b:'剑雨',elite:'强敌',rival:'宿敌',boss1:'擂主',boss2:'星王',boss3:'天穹之主',boss7:'七阶',surge:'偷天换日',win:'凯旋',death:'春秋蝉',rest:'篝火',codex:'天魔录',ending:'三万年'};
const MUZ={cur:null,src:null,g:null,buf:{},lru:[],loading:{},fail:0,scr:null,won:false,ok:true};
function muURL(id){try{return new URL('music/'+id+'.mp3',document.baseURI).href;}catch(_){return 'music/'+id+'.mp3';}}
function muRaw(id){if(MUZ.raw&&MUZ.raw[id])return Promise.resolve(MUZ.raw[id]);MUZ.raw=MUZ.raw||{};MUZ.rawL=MUZ.rawL||{};if(MUZ.rawL[id])return MUZ.rawL[id];
  const p=fetch(muURL(id)).then(r=>{if(!r.ok)throw new Error('http '+r.status);return r.arrayBuffer();}).then(ab=>{MUZ.raw[id]=ab;delete MUZ.rawL[id];return ab;})
   .catch(e=>{delete MUZ.rawL[id];MUZ.fail++;if(MUZ.fail>=3)MUZ.ok=false;throw e;});MUZ.rawL[id]=p;return p;}
function muLoad(id){if(MUZ.buf[id])return Promise.resolve(MUZ.buf[id]);if(MUZ.loading[id])return MUZ.loading[id];
  const p=muRaw(id).then(ab=>new Promise((res,rej)=>{const q=AC.decodeAudioData(ab.slice(0),res,rej);if(q&&q.then)q.then(res,rej);}))
   .then(buf=>{MUZ.buf[id]=buf;MUZ.lru=MUZ.lru.filter(x=>x!==id);MUZ.lru.push(id);
     for(const o of MUZ.lru.slice()){if(MUZ.lru.length<=2)break;if(o!==MUZ.cur&&o!==MUZ.playing&&o!==id){delete MUZ.buf[o];MUZ.lru=MUZ.lru.filter(x=>x!==o);}}
     delete MUZ.loading[id];return buf;})
   .catch(e=>{delete MUZ.loading[id];throw e;});
  MUZ.loading[id]=p;return p;}
function muAct(){return Math.max(1,Math.min(3,(run&&run.act)||1));}
function muWant(){
  if(state==='title')return MUZ.scr==='codex'?'codex':'title';
  if(state==='over')return MUZ.won?((run&&run.act>=3)?'ending':'win'):'death';
  const b=battle;
  if(b&&(state==='battle'||state==='story'||state==='reward')&&!b.won||b&&state==='battle'){
    if(b.surge)return 'surge';
    if(b.kind==='boss')return (b.st7||(b.boss&&b.boss.b7))?'boss7':'boss'+muAct();
    if(b.rival&&!b.rival.dead&&b.rival.hp>0)return 'rival';
    if(b.kind==='elite')return 'elite';
    return 'b'+muAct()+('ab'[((b.floor||0)+((run&&run.route)||0))%2]);}
  if(b&&state==='reward')return MUZ.cur&&MUZ.cur[0]==='b'?MUZ.cur:'map'+muAct();
  if(state==='event')return 'event';
  if(state==='story')return 'story';
  if(MUZ.scr)return MUZ.scr;
  return 'map'+muAct();}
function muPlay(id){const buf=MUZ.buf[id];if(!buf)return;const t=AC.currentTime;
  if(MUZ.src){const o=MUZ.src,og=MUZ.g;try{og.gain.cancelScheduledValues(t);og.gain.setValueAtTime(og.gain.value,t);og.gain.linearRampToValueAtTime(0,t+1.1);o.stop(t+1.2);}catch(_){}}
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;s.loop=true;const L=MU_LOOP[id]||buf.duration-2.5;
  s.loopStart=.3;s.loopEnd=Math.min(buf.duration-.05,.3+L);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+(MUZ.src?1.1:.6));
  s.connect(g);g.connect(MUSG);s.start(t+.02,0);MUZ.src=s;MUZ.g=g;MUZ.playing=id;}
function muStop(){if(MUZ.src){const t=AC.currentTime;try{MUZ.g.gain.setTargetAtTime(0,t,.25);MUZ.src.stop(t+1.5);}catch(_){}MUZ.src=null;MUZ.playing=null;}}
{const _mt=mzTick;mzTick=function(){
  if(!AC||!audioBus())return;
  if(!MUZ.ok){if(MUZ.src)muStop();return _mt();}
  const on=!(muted||SET.mus<=0);const want=on?muWant():null;const t0=AC.currentTime;
  MUSG.gain.setTargetAtTime(on?SET.mus*.62:0,t0,.2);
  if(!want){return;}
  if(want!==MUZ.cur){MUZ.cur=want;muLoad(want).then(()=>{if(MUZ.cur===want&&MUZ.playing!==want)muPlay(want);}).catch(()=>{});}
  else if(MUZ.playing!==want&&MUZ.buf[want])muPlay(want);
};}
// 场景标记：商店、篝火、天魔录；回地图或开战时清掉
{const W=(n,k)=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){MUZ.scr=k;return f.apply(this,arguments);};};
 W('showShop','shop');W('showRest','rest');W('showCodex','codex');
 const _sm=showMap;showMap=function(){MUZ.scr=null;MUZ.won=false;return _sm.apply(this,arguments);};
 const _v=victory;victory=function(){MUZ.won=true;return _v.apply(this,arguments);};
 const _g=gameOver;gameOver=function(){MUZ.won=false;return _g.apply(this,arguments);};}
setInterval(()=>{try{if(state==='battle'&&MUZ.scr)MUZ.scr=null;if(state==='title'&&MUZ.scr&&MUZ.scr!=='codex')MUZ.scr=null;}catch(_){}},500);
// 在地图上先把本幕两首战斗曲的 mp3 下好（只下载不解码，省内存）
setInterval(()=>{try{if(!AC||!MUZ.ok||!MUZ.cur||!MUZ.cur.startsWith('map'))return;const a=muAct();['b'+a+'a','b'+a+'b','elite','rival','boss'+a].forEach(x=>{if(!(MUZ.raw&&MUZ.raw[x]))muRaw(x).catch(()=>{});});}catch(_){}},5000);
