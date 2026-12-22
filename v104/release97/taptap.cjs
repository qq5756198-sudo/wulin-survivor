'use strict';
// Produce a standalone application for TapTap testing. Keep the original web site intact.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),z=require('node:zlib'),assert=require('node:assert/strict'),vm=require('node:vm');
const client=path.join(__dirname,'../dist/client'),root=path.resolve(__dirname,'..')+path.sep;
const out=path.resolve(process.argv[2]||path.join(__dirname,'../../wulin-h5-v97.zip'));
assert(!out.toLowerCase().startsWith(root.toLowerCase())&&out.endsWith('.zip'));
const utf=file=>fs.readFileSync(path.join(client,file),'utf8').replace(/\r\n/g,'\n');
let html=utf('index.html').replace('<html lang="zh-CN">','<html lang="zh-CN" data-tap97>');
const prev=/src="\.\/(wulin-[a-f0-9]{12}\.js)"/.exec(html)[1];
const script=utf(prev).replace(/<a id="pair80"[^>]*>[^<]*<\/a>/g,'').replace("$('#pair80').href='./compare.html?actor='+id;",'');
new vm.Script(script);
assert(!script.includes('compare.html')&&!script.includes("$('#pair80')")&&script.includes('window.__wl={version:97,patch:0'));
const filename='wulin-'+crypto.createHash('sha256').update(script).digest('hex').slice(0,12)+'.js';
html=html.replaceAll(prev,filename);
assert(html.includes('zh-CN" data-tap97')&&html.includes('src="./'+filename+'"'));
const items=new Map([['index.html',Buffer.from(html)],[filename,Buffer.from(script)]]);
const paths=['feiyu.png','CREDITS.txt','LICENSE-fusion-pixel.txt',...fs.readdirSync(client).filter(k=>/^(ink80|seat79)-\d+\.webp$/.test(k)),...fs.readdirSync(path.join(client,'music')).filter(k=>k.endsWith('.mp3')).map(k=>'music/'+k)];
for(const key of paths)items.set(key,fs.readFileSync(path.join(client,key)));
assert.equal(paths.filter(k=>k.startsWith('ink80-')).length,4);assert.equal(paths.filter(k=>k.startsWith('seat79-')).length,5);
assert.equal(paths.filter(k=>k.startsWith('music/')).length,25);
for(const match of (html+'\n'+script).matchAll(/['"]\.\/((?:music\/)?[A-Za-z0-9_.-]+\.(?:mp3|png|webp|js|html))['"]/g))assert(items.has(match[1]),match[1]);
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
const zip=Buffer.concat([...parts,directory,tail]);fs.writeFileSync(out,zip,{flag:'wx'});
console.log('TapTap H5 V97',filename,items.size,'files',sourceSize,'bytes, archive',zip.length,'bytes');
