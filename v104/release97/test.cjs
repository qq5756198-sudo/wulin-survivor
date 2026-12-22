'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const get=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8').replace(/\r\n/g,'\n');
const { DatabaseSync }=require('node:sqlite');
async function profiles(){
 const storage=new Map(),localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 let remote,raw,writes=0,reloaded=0,isTap=false;
 const cloud={getArchiveList:p=>p.success({saves:remote?[remote]:[]}),
 createArchive:p=>{writes++;remote={...p.archiveMetaData,uuid:'slot',fileId:'v1'};p.success(remote)},
 updateArchive:p=>{writes++;remote={...p.archiveMetaData,uuid:'slot',fileId:'v2'};p.success(remote)},
 getArchiveData:p=>{assert.equal(p.archiveUUID,remote.uuid);p.success({filePath:'test'})}};
 const tap={env:{USER_DATA_PATH:'/test'},login:p=>p.success({code:'offline-test'}),checkSession:p=>p.success({}),
 getFileSystemManager:()=>({writeFile:p=>{raw=p.data;p.success()},readFile:p=>p.success({data:raw})}),getCloudSaveManager:()=>cloud};
 const context={localStorage,Blob,Response,CompressionStream,DecompressionStream,TextEncoder,TextDecoder,btoa,atob,clearTimeout,setTimeout,AbortSignal,
 document:{documentElement:{hasAttribute:()=>false},getElementById:()=>null},location:{reload:()=>reloaded++},window:{},tap,
 cycle78:{available:()=>true},Duo90:{guest:()=>false,main:()=>false},fetch:async()=>Response.json({account:'1'.repeat(64)})};
 const run={route:0,start:1,act:1,map:[[{f:0,done:true}]],hp:90,skills:{wrench:1},stat:{},flags:{},relics:[],boonDone:true,cqDone:true,kite97:true,gear86:[6]};
 context.run=run;run.pos=run.map[0][0];
 const save=vm.runInNewContext(get('release97/save.js').replace('return {standalone,api','return {valid,packageData,code,decode,apply,sync,standalone,api')+'\nSave97',context);
 for(const [k,v] of Object.entries({best:{routes:[1]},meta:{rep:22,vault86:{owned:[]}},fusion97:['test'],story97:{0:1},codex:{q:{}},act4:{...run,act:4},stats:{v:1},set:{noShake97:true}}))localStorage.setItem('wlxcz_'+k,JSON.stringify(v));
 save.checkpoint(); assert.equal(save.saved().r.gear86[0],6);
 const pack=save.packageData(),str=await save.code(pack);assert.equal(JSON.stringify(await save.decode(str)),JSON.stringify(pack));
 assert(!('set' in pack.data));assert.throws(()=>save.apply({...pack,data:{best:{floor:'<script>'}}}));
 assert.throws(()=>save.apply({...pack,data:{act2:{}}}));assert.throws(()=>save.apply({...pack,data:{unknown:{}}}));
 await assert.rejects(()=>save.decode('broken'));assert.equal(save.saved().r.hp,90);
 save.apply({...pack,data:{best:{floor:9}}});assert.equal(JSON.parse(localStorage.getItem('wlxcz_best')).floor,9);
 save.apply(JSON.parse(localStorage.getItem('wlxcz_before97')));assert.equal(save.saved().r.hp,90);
 assert.equal(JSON.parse(localStorage.getItem('wlxcz_set')).noShake97,true);
 context.window.tap=tap;
 await save.sync('write',async()=>true);assert.equal(writes,1);assert.equal(remote.name,'wulin_v1');
 remote.fileId='changed';await save.sync('auto');assert.equal(writes,1);
 await save.sync('read',async()=>false);assert.equal(reloaded,0);
 await save.sync('read',async()=>true);assert.equal(reloaded,1);assert.equal(save.saved().r.kite97,true);
 localStorage.removeItem('wlxcz_cloud_link97');context.run={...run,start:3};save.retire();assert.ok(save.saved());context.run=run;save.retire();assert.equal(save.saved(),null);
 console.log('OK: checkpoint, migration, validation, backup, mock cloud create/conflict/restore, per-run retirement');
}
async function sessions(){
 const server=get('worker/index.js');assert.equal(server,get('dist/server/index.js'));
 const worker=(await import('data:text/javascript;base64,'+Buffer.from(server).toString('base64'))).default;
 const db=new DatabaseSync(':memory:');db.exec(get('drizzle/0000_twin_gates.sql'));
 const env={DB:{prepare(query){const s=db.prepare(query);return{bind(...args){return{run:()=>({meta:s.run(...args)}),first:()=>s.get(...args)}}}}}};
 const base='https://example.test';
 async function send(data,status=200,url='/twin-gate',origin=base,method='POST'){
  const r=await worker.fetch(new Request(base+url,{method,headers:{origin,'Content-Type':'application/json','sec-fetch-site':origin===base?'same-origin':'cross-site'},body:method==='POST'?JSON.stringify(data):undefined}),env,{});
  assert.equal(r.status,status,url+' '+(data.cmd||method));if(status===204){assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin);return}
  return r.json()
 }
 await send({},503,'/tap-login');await send({},403,'/tap-login','https://other.test');
 env.TAP_H5_ORIGINS='https://package.test';await send({},204,'/twin-gate',env.TAP_H5_ORIGINS,'OPTIONS');
 const host={seat:1,key:'1'.repeat(48)},guest={seat:2,key:'2'.repeat(48)};const {code}=await send({...host,cmd:'create'});assert.equal(code.length,8);
 await send({code,...guest,cmd:'join'},200,'/twin-gate',env.TAP_H5_ORIGINS);
 await send({code,seat:2,key:'3'.repeat(48),cmd:'join'},409);
 await send({code,...host,cmd:'sync',data:{scene:1}});assert.equal((await send({code,...guest,cmd:'sync',data:{x:1}})).data.scene,1);
 assert.equal((await send({code,...host,cmd:'sync'})).data.x,1);
 await send({code,...guest,cmd:'join'});assert.equal((await send({code,...guest,cmd:'sync'})).data,null);
 await send({code,...host,cmd:'leave'});await send({code,...guest,cmd:'sync'},404);
 db.close();console.log('OK: origin checks, unconfigured login, D1 schema, create, join, full, sync, reconnect, leave');
}
(async()=>{await profiles();await sessions()})().catch(e=>{console.error(e.message,e.stack?.split('\n').filter(s=>s.includes('test.cjs')).join('\n'));process.exitCode=1});

