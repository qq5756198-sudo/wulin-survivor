'use strict';
// Build an immutable, cache-busted successor to the published V92 bundle.
// Keep all prior asset paths live. Only the current entry point is packaged for H5.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),vm=require('node:vm');
const base=path.join(__dirname,'..'), client=path.join(base,'dist','client');
const get=(p)=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'),src=p=>get(path.join(__dirname,p)),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const v92=get(path.join(client,'wulin-465d078f14c3.js'));
assert.equal(sha(v92).slice(0,12),'465d078f14c3','Unexpected V92 source');
const lines=v92.split('\n');
const changes=JSON.parse(src('changes.json'));
for(const [i,value] of Object.entries(changes)) lines[i-1]=value;
const marker=lines.findIndex(line=>line.startsWith('bootWulin().catch'));
assert(marker>0);
const modules=['fusions','story','relics','combat','save','journal'].map(name=>src(name+'.js'));
lines.splice(marker,0,...modules);
const js=lines.join('\n');
new vm.Script(js,{filename:'game97.js'});
const filename='wulin-'+sha(js).slice(0,12)+'.js';
const current=path.join(client,'index.html');
const html=get(current).replace(/wulin-[0-9a-f]{12}\.js/g,filename).replace(/V92\b/g,'V97').replace(/<style id="wl97">[\s\S]*?<\/style>\s*/,'').replace('</head>',()=>'<style id="wl97">\n'+src('ui.css')+'\n</style>\n</head>');
assert(html.includes('href="./'+filename+'"')&&html.includes('src="./'+filename+'"')&&html.includes('wl97'));
assert(js.includes('window.__wl={version:97,patch:0'));
fs.writeFileSync(path.join(client,filename),js);fs.writeFileSync(current,html);
fs.copyFileSync(path.join(base,'worker','index.js'),path.join(base,'dist','server','index.js'));
const flags=path.join(base,'build.mjs');
fs.writeFileSync(flags,get(flags).replace('version:92,patch:0','version:97,patch:0').replace("'V92'","'V97'").replace("const game = await readFile(src('dist/client/'+script));","const game = Buffer.from((await readFile(src('dist/client/'+script),'utf8')).replace(/\\r\\n/g,'\\n'));"));
console.log('V97',filename,Buffer.byteLength(js));

