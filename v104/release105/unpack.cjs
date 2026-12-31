'use strict';
// 原画在 Git 中只存一份。按校验表从资源包提取缺失的单图，保留本地改稿。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
module.exports=function unpack(client,manifest){
 if(!manifest){
  const file=path.join(__dirname,'../../docs/releases/v127-files.sha256');
  if(!fs.existsSync(file))return;
  manifest=new Map(fs.readFileSync(file,'utf8').trimEnd().split(/\r?\n/).map(l=>[l.slice(66),l.slice(0,64)]));
 }
 const packs=[],missing=new Set(),prefix='dist/client/';
 for(const [p,h] of manifest){
  if(!p.startsWith(prefix))continue;
  const f=p.slice(prefix.length);
  if(/^art105\/pack\/[a-z]+\d*-[a-f0-9]{10}\.js$/.test(f))packs.push([f,h]);
  if(/^(?:art105\/(?:floor118\/\d+|npc\/ey_\w+)\.png|(?:ink80-[0-3]|art105\/(?:(?:face|npc|foes|intro115|vista117|ui126|ic126)\/[\w-]+|lu-full|moves110))\.webp)$/.test(f)&&!fs.existsSync(path.join(client,f)))missing.add(f);
 }
 const total=missing.size;
 if(!total)return 0;
 for(const [file,digest] of packs){
  if(!missing.size)break;
  const src=fs.readFileSync(path.join(client,file),'utf8').replace(/\r\n/g,'\n');
  assert.equal(hash(src),digest,'资源包校验错误 '+file);
  const start=src.indexOf(']={'),end=src.lastIndexOf('};');
  assert(start>0&&end>start,file);
  for(const [key,b64] of Object.entries(JSON.parse(src.slice(start+2,end+1)))){
   if(!missing.has(key))continue;
   const bytes=Buffer.from(b64,'base64'),dest=path.join(client,key);
   assert.equal(hash(bytes),manifest.get(prefix+key),'美术校验错误 '+key);
   fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.writeFileSync(dest,bytes,{flag:'wx'});missing.delete(key);
  }
 }
 assert(!missing.size,'缺少美术文件 '+[...missing].join(' '));
 console.log('已校验并还原美术文件',total);
 return total;
};
