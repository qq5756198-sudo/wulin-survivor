// 播放用户项目中已有的音频。同一文件的两种传输方式都按原始大小验收。
const Music109=(()=>{
 const bytes=/*TRACK_LENGTHS*/{};
 function check(id,buf){
  if(!buf||buf.byteLength!==bytes[id])throw new Error('配乐未完整下载');
  return buf
 }
 function packed(id,url){
  return new Promise((resolve,reject)=>{
   const node=document.createElement('script');
   let done=false;
   function finish(err){
    if(done)return;done=true;clearTimeout(timer);
    const data=node.wlTrack109;
    node.onload=node.onerror=null;node.wlTrack109=null;node.remove();
    if(err)return reject(err);
    try{
     if(typeof data!=='string')throw new Error('配乐包为空');
     let a;
     if(typeof Uint8Array.fromBase64==='function')a=Uint8Array.fromBase64(data);
     else{const raw=atob(data);a=new Uint8Array(raw.length);for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(i)}
     resolve(check(id,a.buffer))
    }catch(e){reject(e)}
   }
   const timer=setTimeout(()=>finish(new Error('配乐包加载超时')),12000);
   node.async=true;
   node.src=url.replace('./music/','./music/pack/').replace(/\.mp3$/,'.js')+(MUZ.fail?'?retry='+MUZ.fail:'');
   node.onerror=()=>finish(new Error('配乐包未能加载'));
   node.onload=()=>finish();
   try{document.head.appendChild(node)}catch(e){finish(e)}
  })
 }
 async function direct(id,url){
  const ctl=typeof AbortController==='function'?new AbortController():null;
  let timer;
  try{
   const limit=new Promise((_,reject)=>{timer=setTimeout(()=>{ctl?.abort();reject(new Error('配乐下载超时'))},9000)});
   const task=fetch(url,ctl?{signal:ctl.signal}:{}).then(r=>{
    if(!r.ok)throw new Error('配乐读取失败');
    return r.arrayBuffer()
   });
   return check(id,await Promise.race([task,limit]))
  }finally{clearTimeout(timer)}
 }
 async function read(id,url){
  const first=Art105.host||location.protocol==='file:'?packed:direct;
  try{return await first(id,url)}
  catch(_){return (first===direct?packed:direct)(id,url)}
 }
 return {read}
})();
