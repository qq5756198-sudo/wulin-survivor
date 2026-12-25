'use strict';
// 只封装工程已有的音轨，不转码。试玩站对二进制请求做重定向时仍可用同源脚本读取。
// 每次只请求当前场景的一首，脚本执行后不驻留全局数据。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
module.exports=(client,js)=>{
 const tracks=JSON.parse(/const WEB_TRACKS=(\{.*?\});/.exec(js)[1]);
 const out=path.join(client,'music/pack');
 fs.mkdirSync(out,{recursive:true});
 const lengths={};
 for(const [id,src] of Object.entries(tracks)){
  const [,stem,digest]=/^\.\/music\/([a-z0-9]+-([0-9a-f]{12}))\.mp3$/.exec(src);
  const raw=fs.readFileSync(path.join(client,src));
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex').slice(0,12),digest,src);
  lengths[id]=raw.length;
  const dst=path.join(out,stem+'.js'),body='document.currentScript.wlTrack109="'+raw.toString('base64')+'";\n';
  if(!fs.existsSync(dst)||fs.readFileSync(dst,'utf8')!==body)fs.writeFileSync(dst,body);
 }
 return lengths;
};
