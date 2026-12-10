// ================= v32：声音（全部在游戏里实时合成：分场景音乐 + 每门武功的出招声） =================
let SFXG=null,MUSG=null,NOISE=null;
function audioBus(){if(!AC)return false;if(!SFXG){const C=AC.createDynamicsCompressor();C.threshold.value=-14;C.ratio.value=6;C.connect(AC.destination);SFXG=AC.createGain();SFXG.connect(C);MUSG=AC.createGain();MUSG.gain.value=0;MUSG.connect(C);
  const n=AC.sampleRate,buf=AC.createBuffer(1,n,n),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NOISE=buf;musicVol();}return true;}
function musicVol(){if(!SFXG)return;SFXG.gain.value=muted?0:SET.vol;}
addEventListener('pointerdown',()=>{try{audioInit();if(AC&&AC.state==='suspended')AC.resume();audioBus();}catch(_){}},true);
addEventListener('keydown',()=>{try{audioInit();if(AC&&AC.state==='suspended')AC.resume();audioBus();musicVol();}catch(_){}},true);
// 合成小工具：t 为 AudioContext 时间
function osc(type,f1,f2,t,dur,vol,dest,att){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(att||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05);return o;}
function nz(t,dur,vol,ftype,f1,f2,dest,q){const s=AC.createBufferSource();s.buffer=NOISE;const fl=AC.createBiquadFilter();fl.type=ftype;fl.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q||1;
  const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.05);}
// 原有的合成音也走音效音量
tone=function(f1,f2,dur,vol,type){if(!AC||muted||!audioBus())return;try{osc(type||'sine',f1,f2,AC.currentTime,dur,vol,SFXG);}catch(e){}};
// ---- 每门武功的出招声 ----
const SKS={
 wrench:t=>{osc('square',900,700,t,.07,.03,SFXG);osc('square',450,380,t+.02,.08,.02,SFXG);},
 xianglong:t=>{osc('sawtooth',110,55,t,.55,.09,SFXG,.02);osc('sine',220,110,t,.4,.06,SFXG);nz(t,.45,.12,'lowpass',900,200,SFXG);},
 dugu:t=>{nz(t,.14,.1,'highpass',2500,6000,SFXG);osc('triangle',2600,1900,t+.03,.12,.02,SFXG);},
 tanzhi:t=>{osc('square',1900,1500,t,.03,.03,SFXG);osc('sine',700,300,t+.01,.06,.03,SFXG);},
 hama:t=>{osc('sine',80,40,t,.35,.14,SFXG);osc('sine',320,90,t+.03,.25,.05,SFXG);nz(t,.2,.05,'lowpass',500,150,SFXG);},
 yunv:t=>{osc('triangle',1320,1320,t,.25,.02,SFXG);osc('triangle',1760,1760,t+.04,.25,.015,SFXG);},
 qiankun:t=>{nz(t,.6,.08,'bandpass',300,1800,SFXG,4);osc('sine',180,360,t,.5,.04,SFXG,.1);},
 jiuyang:t=>{nz(t,.35,.06,'bandpass',1200,500,SFXG,1.5);osc('sawtooth',220,180,t,.35,.03,SFXG,.05);},
 lingbo:t=>{nz(t,.2,.06,'bandpass',800,3000,SFXG,2);},
 yiyang:t=>{osc('square',1400,300,t,.14,.04,SFXG);osc('sine',2800,2800,t,.06,.02,SFXG);},
 liumai:t=>{for(let i=0;i<3;i++)osc('square',1600-i*200,500,t+i*.05,.09,.025,SFXG);},
 taiji:t=>{osc('sine',220,220,t,1.2,.05,SFXG,.01);osc('sine',331,331,t,1,.03,SFXG);osc('sine',497,497,t,.7,.015,SFXG);},
 zhemei:t=>{osc('triangle',2600,3200,t,.12,.03,SFXG);nz(t,.08,.04,'highpass',6000,8000,SFXG);},
 bangfa:t=>{nz(t,.09,.14,'bandpass',800,600,SFXG,3);osc('sine',160,90,t,.12,.06,SFXG);},
 jiuyin:t=>{osc('sawtooth',420,900,t,.12,.03,SFXG);nz(t,.12,.06,'bandpass',2500,1200,SFXG,3);},
 xixing:t=>{osc('sine',200,800,t,.4,.05,SFXG,.1);nz(t,.4,.04,'bandpass',400,2000,SFXG,3);},
 anran:t=>{osc('sine',65,35,t,.6,.16,SFXG);nz(t,.5,.1,'lowpass',600,120,SFXG);},
 fuse:t=>{osc('sawtooth',98,49,t,.7,.07,SFXG,.02);for(const f of [392,494,587])osc('triangle',f,f,t+.02,.5,.025,SFXG);nz(t,.5,.1,'lowpass',1500,200,SFXG);}};
const _skT={};
{const _fs=fireSkill;fireSkill=function(id,lv){const cd=_fs(id,lv);try{if(AC&&!muted&&audioBus()&&cd!=null&&cd>.55){const n=performance.now();if(n-(_skT[id]||0)>110){_skT[id]=n;(SKS[id]||(FUSE[id]?SKS.fuse:SKS.wrench))(AC.currentTime+.005);}}}catch(_){}return cd;};}
{const _s=sfx;sfx=function(k){if(CUR_SK&&(k==='slash'||k==='palm'))return;return _s(k);};}
// 击杀、拾取、开宝箱、偷天换日
let _kt=0;{const _k=killEnemy;killEnemy=function(e,noDrop){const was=e&&!e.dead;const r=_k(e,noDrop);if(was&&e.dead&&AC&&!muted&&audioBus()){const n=performance.now();if(n-_kt>70){_kt=n;const t=AC.currentTime;osc('square',520,260,t,.06,.015,SFXG);if(e.big){osc('sine',90,30,t,.8,.15,SFXG);nz(t,.7,.12,'lowpass',800,100,SFXG);}}}return r;};}
function sGong(t){for(const [f,v,d] of [[110,.08,2.4],[165,.05,2],[247,.035,1.6],[371,.02,1.2],[523,.012,.9]])osc('sine',f,f*.995,t,d,v,SFXG,.004);nz(t,.3,.05,'bandpass',2000,800,SFXG,2);}
{const _u=ultFire;ultFire=function(){const b=battle,was=b&&b.surge;const r=_u.apply(this,arguments);if(b&&!was&&b.surge&&AC&&!muted&&audioBus()){const t=AC.currentTime;sGong(t);for(let i=0;i<6;i++)osc('triangle',294*Math.pow(1.122,i*2),294*Math.pow(1.122,i*2),t+.08*i,.25,.03,SFXG);}return r;};}
{const _s=sfx;sfx=function(k){if(k==='lv'&&AC&&!muted&&audioBus()){const t=AC.currentTime;[587,698,880,1175].forEach((f,i)=>osc('triangle',f,f,t+i*.07,.3,.035,SFXG));return;}
  if(k==='gem'&&AC&&!muted&&audioBus()){const n=performance.now();if(n-(sfx._g2||0)<45)return;sfx._g2=n;const t=AC.currentTime;osc('sine',1320,1760,t,.06,.018,SFXG);return;}
  return _s(k);};}
// ---- 音乐：五声音阶、鼓点和拨弦，按场景换调、换速度 ----
const MZ={cur:null,next:0,step:0,bar:0,seed:1,root:50,bpm:120,kind:'battle',mot:null,fade:0};
function mzRand(){MZ.seed=(MZ.seed*16807)%2147483647;return MZ.seed/2147483647;}
const SCALE_MAJ=[0,2,4,7,9],SCALE_MIN=[0,3,5,7,10];
const mtof=m=>440*Math.pow(2,(m-69)/12);
function mzNote(deg,oct){const sc=MZ.minor?SCALE_MIN:SCALE_MAJ,n=sc.length;const o=Math.floor(deg/n),d=((deg%n)+n)%n;return MZ.root+12*(oct+o)+sc[d];}
function pluck(f,t,dur,vol){const o1=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(f*8,t);fl.frequency.exponentialRampToValueAtTime(f*2,t+dur);
  o1.type='triangle';o2.type='square';o1.frequency.setValueAtTime(f*1.03,t);o1.frequency.exponentialRampToValueAtTime(f,t+.04);o2.frequency.setValueAtTime(f*1.03,t);o2.frequency.exponentialRampToValueAtTime(f,t+.04);
  const g2=AC.createGain();g2.gain.value=.25;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o1.connect(g);o2.connect(g2);g2.connect(g);g.connect(fl);fl.connect(MUSG);o1.start(t);o2.start(t);o1.stop(t+dur+.05);o2.stop(t+dur+.05);}
function bassN(f,t,dur,vol){const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=420;o.type='sawtooth';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(fl);fl.connect(g);g.connect(MUSG);o.start(t);o.stop(t+dur+.05);}
function padN(f,t,dur,vol){for(const dt of [-4,4]){const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=900;o.type='sawtooth';o.frequency.value=f;o.detune.value=dt;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.3);g.gain.linearRampToValueAtTime(.0001,t+dur);o.connect(fl);fl.connect(g);g.connect(MUSG);o.start(t);o.stop(t+dur+.05);}}
const kick=(t,v)=>osc('sine',130,40,t,.18,v||.22,MUSG);
const snare=(t,v)=>{nz(t,.13,v||.12,'bandpass',1800,1200,MUSG,1);osc('triangle',220,180,t,.08,.04,MUSG);};
const hat=(t,v)=>nz(t,.035,v||.05,'highpass',7000,7000,MUSG);
const taiko=(t,v)=>{osc('sine',95,48,t,.45,v||.3,MUSG);nz(t,.25,.08,'lowpass',400,120,MUSG);};
const TRK={
 title:{bpm:84,minor:false,dr:{k:'x.......x.......',s:'................',h:'................',t:'........x.......'},bass:'x.......x.......',pad:true,lead:.5},
 map:{bpm:96,minor:false,dr:{k:'x.......x.......',s:'....x.......x...',h:'..x...x...x...x.',t:'................'},bass:'x.....x.x.......',pad:true,lead:.6},
 battle:{bpm:132,minor:true,dr:{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',t:'..............x.'},bass:'x.xx..x.x.xx..x.',pad:false,lead:.8},
 elite:{bpm:140,minor:true,dr:{k:'x..x..x.x..x..x.',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',t:'x.......x.....x.'},bass:'x.x.x.x.x.x.x.x.',pad:false,lead:.85},
 boss:{bpm:150,minor:true,dr:{k:'x..xx..xx..xx..x',s:'....x.......x.x.',h:'x.x.x.x.x.x.x.x.',t:'x..x..x.x..x..x.'},bass:'xx.xx.x.xx.xx.x.',pad:true,lead:.9},
 surge:{bpm:160,minor:false,dr:{k:'x.x.x.x.x.x.x.x.',s:'....x..x....x..x',h:'xxxxxxxxxxxxxxxx',t:'x...x...x...x...'},bass:'xxxxxxxxxxxxxxxx',pad:true,lead:1}};
function mzWant(){if(!run&&state==='title')return 'title';if(state==='title')return 'title';const b=battle;
  if(b&&(state==='battle'||state==='story'||state==='reward')){if(b.surge)return 'surge';if(b.kind==='boss')return 'boss';if(b.kind==='elite'||b.rival&&!b.rival.dead)return 'elite';return 'battle';}
  if(state==='over')return null;return 'map';}
function mzStart(kind){const T=TRK[kind];MZ.cur=kind;MZ.bpm=T.bpm;MZ.minor=T.minor;MZ.step=0;MZ.bar=0;
  const si=battle?((typeof sceneIdx==='function'?sceneIdx(battle.floor):0)||0):0;MZ.root=[50,52,53,55,57,48][(si+(kind==='boss'?3:0))%6];
  MZ.seed=1+si*97+kind.length*13;MZ.motA=Array.from({length:8},()=>mzRand()<.25?null:Math.floor(mzRand()*7));MZ.motB=Array.from({length:8},()=>mzRand()<.3?null:Math.floor(mzRand()*8)-1);
  MZ.next=Math.max(MZ.next,AC.currentTime+.05);}
function mzTick(){if(!AC||!audioBus())return;const want=muted||SET.mus<=0?null:mzWant();const t0=AC.currentTime;
  const tv=want?SET.mus*.55:0;MUSG.gain.setTargetAtTime(tv,t0,want===MZ.cur?.3:.15);
  if(!want){MZ.cur=null;return;}if(want!==MZ.cur)mzStart(want);
  const T=TRK[MZ.cur],sd=60/MZ.bpm/4;
  while(MZ.next<t0+.25){const t=MZ.next,s=MZ.step%16,bar=Math.floor(MZ.step/16);
    if(T.dr.k[s]==='x')kick(t);if(T.dr.s[s]==='x')snare(t);if(T.dr.h[s]==='x')hat(t,s%4===0?.06:.035);if(T.dr.t[s]==='x')taiko(t);
    const prog=[0,0,3,4][bar%4],bassRoot=mzNote(prog,-2);if(T.bass[s]==='x')bassN(mtof(bassRoot+(s%8===6?7:0)),t,sd*1.6,.09);
    if(T.pad&&s===0)padN(mtof(mzNote(prog,0)),t,sd*16,.025),padN(mtof(mzNote(prog+2,0)),t,sd*16,.02);
    if(s%2===0){const i=(s/2)%8,ph=bar%4,mot=ph===3?MZ.motB:MZ.motA,dg=mot[i];if(dg!=null&&mzRandLead(T.lead)){const deg=dg+(ph===1?1:ph===2?-1:0)+prog;pluck(mtof(mzNote(deg,1)),t,sd*(MZ.cur==='title'?6:3),.05);
        if(MZ.cur==='surge'||MZ.cur==='boss')pluck(mtof(mzNote(deg,2)),t+sd,sd*2,.025);}}
    MZ.step++;MZ.next+=sd;}}
let _lr=1;function mzRandLead(p){_lr=(_lr*48271)%2147483647;return (_lr/2147483647)<p;}
setInterval(()=>{try{mzTick();}catch(_){}},60);
// 静音键 M 同时管音乐
addEventListener('keydown',e=>{if(e.code==='KeyM')setTimeout(musicVol,0);});
