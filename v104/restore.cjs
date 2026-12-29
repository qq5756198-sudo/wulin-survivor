'use strict';
// Node 22 or newer. Read only the tracked manifests and local archives.
// Existing working files are never overwritten, including files modified in development.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
const root = __dirname;
const docs = path.resolve(root, '../docs');
const target = name => path.resolve(root, name);
const digest = b => createHash('sha256').update(b).digest('hex');
const sha = name => digest(fs.readFileSync(name));
const manifest = new Map(fs.readFileSync(path.join(docs, 'releases/v120.1-files.sha256'), 'utf8')
 .trimEnd().split(/\r?\n/).map(line => [line.slice(66), line.slice(0,64)]));
const verify = process.argv.includes('--verify');
const paper = process.argv.includes('--pdf');
const archives = require('./archive/index.json');
const n = Array.from(manifest.keys()).filter(name => name.startsWith('dist/client/')).length;
assert(n>=651);
assert(manifest.size>=697);

function restoreArchive(info) {
 const src = target('archive/' + info.name);
 assert.match(info.name, /^[a-z0-9-]+\.tar\.(?:xz|gz)$/);
 for (const file of info.files) {
  assert(manifest.has(file) && /^dist\/client\/(?:look\/|pairs80\/)?[\w.-]+$/.test(file));
  assert(target(file).startsWith(target('dist/client') + path.sep));
 }
 const missing = info.files.filter(file => !fs.existsSync(target(file)));
 if (!missing.length && !verify) return;
 assert.equal(sha(src), info.sha256, '归档校验未通过 ' + info.name);
 if (!missing.length) return;
 const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wulin104-'));
 try {
  execFileSync('tar', ['-xf',src,'-C',dir], {stdio:'inherit'});
  for (const file of missing) {
   const original = path.join(dir,file);
   assert(fs.lstatSync(original).isFile() && sha(original)===manifest.get(file), file);
   const dest = target(file);
   fs.mkdirSync(path.dirname(dest),{recursive:true});
   fs.copyFileSync(original,dest,fs.constants.COPYFILE_EXCL);
  }
  console.log('已还原',info.name,missing.length,'个文件');
 } finally {
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
if (paper) {
 const base = path.join(docs,'visual','original','武林幸存者-百怪重绘预览.pdf');
 const buf = Buffer.concat(['001','002','003'].map(i=>fs.readFileSync(base+'.'+i)));
 const expected = 'd3dd7fbcb8254bd1bec53bd89c10ea7de0ab450f6974e50998f2e22db1d40a93';
 assert.equal(digest(buf),expected,'原始画册校验失败');
 if (!fs.existsSync(base)) fs.writeFileSync(base,buf,{flag:'wx'});
 assert.equal(sha(base),expected,'已存在同名文件且内容不同，未覆盖');
 console.log('28 页原始 PDF 已校验',base);
} else {
 require('./release105/unpack.cjs')(target('dist/client'),manifest);
 for (const info of archives) restoreArchive(info);
 if (verify) {
  for (const [file,expected] of manifest) {
   const name=target(file);
   assert(name.startsWith(root+path.sep));
   assert.equal(sha(name),expected,'与 V120.1 清单不同 '+file);
  }
  console.log('V120.1 文件校验通过',manifest.size,'个工程文件，含',n,'个客户端文件');
 }
}
