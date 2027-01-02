'use strict';
// Local H5 test archive only. Never uploads or edits the source tree. Node 22+.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),z=require('node:zlib'),assert=require('node:assert/strict'),vm=require('node:vm');
const client=path.resolve(__dirname,'../dist/client');
const out=path.resolve((process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:null)||path.join(__dirname,'../../wulin-h5-v130.zip'));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const utf=name=>fs.readFileSync(path.join(client,name),'utf8').replace(/\r\n/g,'\n');
const manifest=new Map(fs.readFileSync(path.resolve(__dirname,'../../docs/releases/v130-files.sha256'),'utf8').trimEnd().split(/\r?\n/).map(l=>[l.slice(66),l.slice(0,64)]));
function choose(html,source){
 // Single origin, raw files only. Keep original game music and gallery pages.
 // There is no need for an extra copy of every image/audio encoded as a JS bundle.
 const main=/src="\.\/(wulin-[a-f0-9]{12}\.js)"/.exec(html)[1];
 assert.equal('wulin-'+sha(source).slice(0,12)+'.js',main);
 assert(source.includes('window.__wl={version:130,patch:0'));
 const packs=JSON.parse(/const P=(\{.*?\}),where=/.exec(source)[1]);
 const music=Object.values(JSON.parse(/const WEB_TRACKS=(\{.*?\});/.exec(source)[1]));
 const files=new Set(['CREDITS.txt','LICENSE-ui-icons.txt','LICENSE-fusion-pixel.txt','art105/iki.js','icon/og.jpg','icon/180.png','foes.html','portraits.html']);
 for(const group of Object.values(packs))for(const p of group.slice(1))files.add(p);
 for(const p of music)files.add(p.slice(2));
 for(const path of manifest.keys())if(/^dist\/client\/(fonts\/LICENSE-.*\.txt|foes100\/[\w-]+\.js)$/.test(path))files.add(path.slice(12));
 assert(music.length===25&&files.has('art105/foes/16.webp')&&files.has('art105/intro115/badge.webp'));
 const script=source.replace(/<a id="pair80"[^>]*>[^<]*<\/a>/g,'').replace("$('#pair80').href='./compare.html?actor='+id;",'')
  .replace(/const P=\{.*?\},where=/,'const P={},where=')
  .replace(/,host=web&&\([^\n]+;/,',host=false;')
  .replace("const first=Art105.host||location.protocol==='file:'?packed:direct;\n  try{return await first(id,url)}\n  catch(_){return (first===direct?packed:direct)(id,url)}",'return direct(id,url);');
 assert(!/compare\.html|#pair80|first===direct|host=web&&/.test(script));
 new vm.Script(script);
 const filename='wulin-'+sha(script).slice(0,12)+'.js';
 const page=html.replace('<html lang="zh-CN">','<html lang="zh-CN" data-tap97>').replaceAll(main,filename)
  .replace(/var h=[^;]*?,l=h\?\[.*?\]:\[/,'var h=false,l=[')
  .replace(/if\(!\/\(\^\|.*?location\.search\)\)\{var wlFont130=/,'{var wlFont130=');
 assert(page.includes('data-tap97')&&page.includes('src="./'+filename+'"')&&!page.includes('art105/pack/'));
 return {filename,script,page,files}
}
function build(){
 assert(typeof z.crc32==='function','请使用 Node.js 22 或更高版本');
 assert(out.endsWith('.zip')&&!out.toLowerCase().startsWith((client+path.sep).toLowerCase()));
 const raw=utf('index.html'),main=/src="\.\/(wulin-[a-f0-9]{12}\.js)"/.exec(raw)[1];
 const {filename,script,page,files}=choose(raw,utf(main));
 const items=new Map([['index.html',Buffer.from(page)],[filename,Buffer.from(script)]]);
 for(const p of [...files].sort()){
  assert(/^[a-zA-Z0-9_.\/-]+$/.test(p)&&!p.includes('..')&&!p.startsWith('/'),p);
  let data=fs.readFileSync(path.join(client,p));
  const expected=manifest.get('dist/client/'+p);
  if(expected&&sha(data)!==expected&&/\.(js|html|txt)$/.test(p))data=Buffer.from(utf(p));
  if(expected)assert.equal(sha(data),expected,p+' 与 V130 清单不一致');
  if(p==='portraits.html'||p==='foes.html'){
   const gallery=data.toString().replace(/<script src="\.\/art105\/pack\/(?:por|moves)-[\da-f]+\.js"><\/script>/g,'')
    .replace(/const P=\{.*?\},where=/,'const P={},where=').replace(/,host=web&&\([^\n]+;/,',host=false;');
   items.set(p,Buffer.from(gallery))
  }else items.set(p,data)
 }
 for(const [name,b] of items)if(name.endsWith('.html')){
  for(const [,url] of b.toString().matchAll(/(?:src|href|content)="\.\/([\w./-]+)(?:\?[^"]*)?"/g))
   assert(items.has(url),name+' 缺少 '+url);
 }
 assert(![...items.keys()].some(k=>/\/pack\/|^look\/|^pairs80\/|\.mp4$/.test(k)));
 const parts=[],central=[];let off=0,sourceSize=0;
for(const [name,content] of items){
 const file=Buffer.from(name),buf=z.deflateRawSync(content,{level:6}),crc=z.crc32(content);
 const head=Buffer.alloc(30);
 head.writeUInt32LE(0x04034b50,0);head.writeUInt16LE(20,4);head.writeUInt16LE(0x800,6);head.writeUInt16LE(8,8);
 head.writeUInt16LE((46<<9)|(12<<5)|18,12);head.writeUInt32LE(crc,14);head.writeUInt32LE(buf.length,18);
 head.writeUInt32LE(content.length,22);head.writeUInt16LE(file.length,26);
 const meta=Buffer.alloc(46);meta.writeUInt32LE(0x02014b50,0);meta.writeUInt16LE(20,4);head.copy(meta,6,4,30);meta.writeUInt32LE(off,42);
 parts.push(head,file,buf);central.push(meta,file);off+=head.length+file.length+buf.length;sourceSize+=content.length
}
const tail=Buffer.alloc(22),directory=Buffer.concat(central);tail.writeUInt32LE(0x06054b50);tail.writeUInt16LE(items.size,8);tail.writeUInt16LE(items.size,10);
tail.writeUInt32LE(directory.length,12);tail.writeUInt32LE(off,16);
const zip=Buffer.concat([...parts,directory,tail]);
if(process.argv.includes('--check'))console.log('只校验，不写入文件');
else {fs.writeFileSync(out,zip,{flag:'wx'});console.log(out,sha(zip))}
console.log('TapTap H5 V130',filename,items.size,'files',sourceSize,'bytes, archive',zip.length,'bytes');
}
if(require.main===module)build();
module.exports=choose;
