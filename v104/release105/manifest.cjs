'use strict';
// 生成 docs/releases/v127-files.sha256：V126 清单 + 本次改动和新增的文件，去掉已经挪走的
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),docs=path.resolve(root,'../docs/releases'),sha=f=>createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
const m=new Map(fs.readFileSync(path.join(docs,'v126-files.sha256'),'utf8').trimEnd().split(/\r?\n/).map(l=>[l.slice(66),l.slice(0,64)]));
const main=/src="\.\/(wulin-[\da-f]+\.js)"/.exec(fs.readFileSync(path.join(root,'dist/client/index.html'),'utf8'))[1];
const walk=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):d+'/'+e.name);
// Python 的本地缓存随解释器版本变化，不参与还原或验证。
const cached=f=>f.includes('/__pycache__/')||/\.py[co]$/.test(f);
for(const f of m.keys())if(f.startsWith('dist/client/art105/pack/')||cached(f)||/^(?:release105|dist\/client\/art105\/ic126)\//.test(f)&&!fs.existsSync(path.join(root,f)))m.delete(f);
for(const f of ['restore.cjs','dist/client/portraits.html','dist/client/LICENSE-ui-icons.txt',...walk('dist/client/art105'),...walk('dist/client/fonts'),...walk('dist/client/music/pack'),...walk('release105'),'dist/client/'+main])if(!m.has(f)&&!cached(f))m.set(f,'');
let changed=0;for(const [f,h] of m)if(fs.existsSync(path.join(root,f))){const n=sha(f);if(n!==h)changed++;m.set(f,n)}
fs.writeFileSync(path.join(docs,'v127-files.sha256'),[...m].sort((a,b)=>a[0]<b[0]?-1:1).map(([f,h])=>h+'  '+f).join('\n')+'\n');
console.log(m.size,'个文件，其中客户端',[...m.keys()].filter(f=>f.startsWith('dist/client/')).length,'个，和 V126 不同或新增',changed);
