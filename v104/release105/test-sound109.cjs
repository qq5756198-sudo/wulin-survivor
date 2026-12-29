'use strict';
// 无声测试。只核对工程已有音轨字节和游戏内的播放控制，不打开系统音频设备。
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const cl=path.resolve(__dirname,'../dist/client'),old=path.resolve(__dirname,'../release98');
const setup=fs.readFileSync(path.join(old,'test.cjs'),'utf8').split('function pilot(')[0];
const make=new Function('require','__dirname',setup+';return engine')(require,old);
const tick=()=>new Promise(r=>setImmediate(r));
function env(){
 const {call}=make('?stage=test'),requests=[];
 const doc=call('document');
 doc.head.appendChild=node=>{
  requests.push(node.src);
  queueMicrotask(()=>{
   if(doc.block)return node.onerror();
   doc.currentScript=node;
   vm.runInNewContext(fs.readFileSync(path.join(cl,node.src.split('?')[0]),'utf8'),{document:doc});
   doc.currentScript=null;node.onload()
  })
 };
 const h=call('window');
 h.fetch=async src=>{
  requests.push(src);
  if(doc.direct==='bad')return {ok:true,arrayBuffer:()=>new ArrayBuffer(12)};
  if(doc.direct!=='ok')throw new TypeError('offline');
  return {ok:true,arrayBuffer:async()=>Uint8Array.from(fs.readFileSync(path.join(cl,src))).buffer}
 };
 h.AudioContext=class{
  state='suspended';currentTime=0;sampleRate=8;destination={};
  resume(){this.state='running';return Promise.resolve()}
  suspend(){this.state='suspended';return Promise.resolve()}
  createDynamicsCompressor(){return {threshold:{},ratio:{},connect(){}}}
  createBuffer(){return {getChannelData:()=>new Float32Array(8)}}
  createGain(){return {gain:{value:1,setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},cancelScheduledValues(){}},connect(){}}}
  createBufferSource(){return {connect(){},start(){doc.starts=(doc.starts||0)+1},stop(){}}}
  decodeAudioData(ab){assert(ab.byteLength>100000);return Promise.resolve({duration:60})}
 };
 call("state='title';run=null;battle=null;MUZ.scr=null");
 return {call,doc,requests}
}
(async()=>{
 const a=env(),go=a.call,tracks=go('WEB_TRACKS');
 assert.equal(Object.keys(tracks).length,25);
 go('Art105.host=true');
 for(const [id,src] of Object.entries(tracks)){
  const raw=fs.readFileSync(path.join(cl,src));
  const buf=await go('muRaw('+JSON.stringify(id)+')');
  assert(Buffer.from(buf).equals(raw),'曲目与原文件不同 '+id);
 }
 assert.equal(a.requests.length,25);assert(a.requests.every(f=>f.includes('/music/pack/')));
 const b=env();b.doc.direct='bad';
 const [p,q]=await Promise.all([b.call('muRaw("story")'),b.call('muRaw("story")')]);
 assert.equal(p,q);assert.equal(b.requests.length,2);assert.equal(p.byteLength,fs.statSync(path.join(cl,tracks.story)).size);
 b.doc.block=true;b.doc.direct='ok';b.call('Art105.host=true');
 assert((await b.call('muRaw("b1a")')).byteLength>0);
 assert.equal(b.requests.length,4);
 const c=env(),run=c.call;c.doc.block=true;
 run('mzTick()');assert.equal(run('AC'),null);
 run("Audio109.change('open')");await tick();
 assert.equal(run('MUZ.fail'),1);assert.equal(run('MUZ.playing'),undefined);
 c.doc.block=false;run("Audio109.change('retry')");await tick();
 assert.equal(run('MUZ.playing'),'title');assert.equal(c.doc.starts,1);
 assert(run('MUSG.gain.value>0 && SFXG.gain.value>0'));
 run("Audio109.change('mute')");assert(run('MUSG.gain.value===0 && SFXG.gain.value===0'));
 run("Audio109.change('open')");assert.equal(c.doc.starts,1);
 run("AC.state='interrupted';Sound89.wake(true)");assert.equal(run('AC.state'),'running');
 run("AC.state='closed';Sound89.wake(true);mzTick()");await tick();
 assert.equal(run('MUZ.playing'),'title');assert.equal(c.doc.starts,2);
 run("SET.mus=0;mzTick()");assert(run('MUSG.gain.value===0 && SFXG.gain.value>0'));
 run("SET.vol=0;Audio109.change('open')");assert(run('SET.mus>0 && SET.vol>0 && !muted'));
 // Rapid background/foreground, same track, delayed resume and stale decode.
 run("TOUCH.dev=true;Sound89.leave();Sound89.leave();mzTick()");await tick();
 assert(run("AC.state==='suspended'&&!fxReady120()"));
 run("Sound89.enter();Sound89.enter();mzTick()");await tick();
 assert.equal(c.doc.starts,2);assert.equal(run('AC.state'),'running');
 run("Audio109.change('mute');Sound89.leave();Sound89.enter();mzTick()");await tick();
 assert(run("muted&&MUSG.gain.value===0&&SFXG.gain.value===0&&!fxReady120()"));
 run("Audio109.change('open');SET.vol=0;musicVol()");assert(!run('fxReady120()'));
 run("AC.state='interrupted';let retry120=0;AC.resume=()=>{retry120++;return new Promise(()=>{})};for(let i=0;i<10;i++)Sound89.wake(true);");
 assert.equal(run('retry120'),1);
 run("AC.resume=()=>{retry120++;AC.state='running';return Promise.resolve()};Sound89.wake(true,true)");
 assert.equal(run('retry120'),2);
 run("state='story';MUZ.scr=null;MUZ.wait89=0;mzTick();MUZ.wait89=0;mzTick();state='title'");
 await tick();assert.equal(c.doc.starts,2);
 run("mzTick();state='story';mzTick();MUZ.wait89=0;mzTick()");await tick();
 assert.equal(run("MUZ.playing"),'story');assert.equal(c.doc.starts,3);
 assert.equal(run("Object.keys(MUZ.buf).length"),1);
 run("state='title';mzTick();MUZ.wait89=0;mzTick();Sound89.leave()");await tick();
 assert.equal(c.doc.starts,3);
 run("Sound89.enter();mzTick()");await tick();
 assert.equal(c.doc.starts,4);assert.equal(run('MUZ.playing'),'title');
 assert.equal(run('wlErrList().length'),0);
 console.log('Audio: 25 original files match, both fallback paths, short response, offline/retry, mute, interrupt, closed context and duplicate requests OK')
})().catch(e=>{console.error(e);process.exitCode=1});
