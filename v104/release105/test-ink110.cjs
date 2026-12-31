'use strict';
// 用实际发布的网页脚本核对图格、卡片与动作。测试只在内存内解锁，不接触玩家存档。
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),client=path.join(root,'dist/client');
const source=fs.readFileSync(path.join(root,'release98/test.cjs'),'utf8').split('function pilot(')[0];
const engine=new Function('require','__dirname',source+';return engine')(require,path.join(root,'release98'));
const {call}=engine('?stage=test');
const json=expr=>JSON.parse(call('JSON.stringify('+expr+')'));
const moves=require('./moves110.json'),keys=moves.map(([k])=>k);
assert.deepEqual(json('Object.keys(SK).map(k=>[k,SK[k].n])'),moves);
assert.equal(new Set(keys).size,29);
const art=json(`Object.keys(SK).map(k=>{const s=SK[k];return cardHtml({i:0,rar:3,name:(s.fuse?'合招 · ':'')+s.n,desc:s.d[0],seal:sealHtml(s.ic,s.seal)})})`);
// V127：每门武功都有主人的画像，扳手是历飞雨自己，合招画两个人
assert.equal(art.filter(s=>s.includes('hero107')&&s.includes('slip127')).length,29);
art.forEach((s,i)=>{assert(s.includes('background-position:'+i%5*25+'% '+Math.floor(i/5)*20+'%'),keys[i]);assert(s.includes('class="tb"'),keys[i])});
assert(!call("cardHtml({i:0,name:'经脉',desc:'根骨',rar:1,seal:sealHtml('力','gold')}).includes('move110')"));
const draw=json(`(()=>{const img=img105('moves110');Object.assign(img,{complete:true,naturalWidth:960});let depth=0,coords=[];
const ctx={save(){depth++},restore(){depth--},translate(){},rotate(){},drawImage(i,x,y,w,h){if(i!==img||w!==192||h!==192)throw Error('图集');coords.push(y/192*5+x/192)}};
for(const k of Object.keys(SK))if(!Moves110.draw(ctx,k,0,0,40,40,.4))throw Error(k);
FUSE.test110={a:'dugu',b:'bangfa'};Moves110.draw(ctx,'test110',0,0,40,40);delete FUSE.test110;
return [depth,coords]})()`);
assert.deepEqual(draw,[0,[...keys.map((_,i)=>i),keys.indexOf('dugu'),keys.indexOf('bangfa')]]);
const files=json('Hall107.list.map(h=>[Hall107.file(h),SK[h.key].n,h.skill])');
const read=f=>fs.readFileSync(path.join(client,f)),hash=f=>require('node:crypto').createHash('sha256').update(read(f)).digest('hex');
assert.equal(new Set(files.map(([f,n,skill])=>{assert.equal(n,skill);return hash(f)})).size,16);
const old=new Map(fs.readFileSync(path.resolve(root,'../docs/releases/v109-files.sha256'),'utf8').trim().split(/\r?\n/).map(l=>[l.slice(66),l.slice(0,64)]));
// V126 拿掉了主角头上用代码画的红头带，三张图换了新的校验值。
const cast116={...require("./cast116.json"),...require("./cast126.json")};
for(const [file,h] of Object.entries(cast116))assert.equal(hash(file.slice(12)),h,file);
for(const [file,h] of old)if(!cast116[file]&&/^dist\/client\/art105\/(?:hero-[\w-]+|face\/(?:yao|erya|xiaoshi|xinmo|qihao)|npc\/erya|foes\/(?:17|39)(?:-[a-z0-9]+)?)\.webp$/.test(file))assert.equal(hash(file.slice(12)),h,file);
assert.deepEqual(json("Art74.actors[137].bones.map(b=>b[0])"),['body','cloth','cloth','orbit','armL']);
const html=read('portraits.html').toString();assert(html.includes('id="moves110"'));
assert(!html.includes('/*MOVE_DATA110*/')&&!html.includes('MOVES110_FILE'));
for(const [,name] of moves)assert(html.includes(name));
console.log('Ink: reference art intact, 16 masters, 29 move slots and cards, dynamic fusion, gallery and host rig OK');
