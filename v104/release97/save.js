// Travel journal. Save only after resolved choices, never the active fight/room or an open reward.
const Save97=(()=>{
 const slot='wlxcz_road97',rollback='wlxcz_before97',ns='wlxcz_';
 const fields=['best','meta','story77','codex','stats','stcur','act2','act3','act4','act4_progress','memory97','fusion97','story97','relics97','road97'];
 const read=(key,def=null)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
 const notice=t=>{const n=document.getElementById('saveMsg97');if(n)n.textContent=t};
 const standalone=document.documentElement.hasAttribute('data-tap97');
 const inside=()=>!!(window.tap&&typeof window.tap.login==='function');
 const api=route=>(standalone?'https://wulin-survivor.qq5756198.chatgpt.site':'')+route;
 // A hosted H5 bundle must not send a room key to its static package host.
 const socket=()=>standalone?null:'wss://'+location.host+'/live92';
 let message='',user='',lock=false,waiting=0,renew=0,writeTime=0;
 
 const available=()=>inside()&&typeof tap.getCloudSaveManager==='function'&&typeof tap.getFileSystemManager==='function';
 function checkpoint(show=false){
  if(!run||![0,1,2].includes(run.route)||run.act>3||!run.map||!run.boonDone||!run.cqDone||run.hp<=0||Duo90.guest()||Duo90.main())return;
  try{
   if(!cycle78.available(run))return;
   const row=run.pos?run.map[run.pos.f]:null;
   const i=row?row.indexOf(run.pos):-1;
   if(run.pos&&i<0)return;
   const data={v:97,t:Date.now(),show,i,r:run};
   const frozen=JSON.stringify(data,(k,v)=>k==='weaver90'||k==='_y'||k==='_v58keep'?undefined:v);
   if(frozen.length>1000000)throw Error();
   localStorage.setItem(slot,frozen);message='';auto()
  }catch{message='设备存储不足，未写入本关进度。请保留本页。';note(message,'#ffbf85')}
 }
 function saved(){
  const d=read(slot),r=d?.r;
  if(d?.v!==97||!r||!Array.isArray(r.map)||![1,2,3].includes(r.act)||!r.skills?.wrench||!(r.hp>0)||!r.stat||!r.flags||!Array.isArray(r.relics)||!cycle78.available(r))return null;
  if(r.pos&&!r.map[r.pos.f]?.[d.i]?.done)return null;
  return d
 }
 function retire(){
  try{if(read(slot)?.r?.start===run?.start)localStorage.removeItem(slot)}catch{}
  setTimeout(auto,2800)
 }
 function resume(){
  const d=saved();if(!d||Duo90.main())return showTitle();
  const r=d.r;if(r.pos)r.pos=r.map[r.pos.f][d.i];
  if(!cycle78.resume(r))return showTitle();
  run=r;NF=run.map.length;battle=null;clearUI();TOUCH.reset?.();state='map';
  delete run.weaver90;run.start=run.start+(Date.now()-d.t);
  Vault86.attach(run);computeStats();run.hp=Math.min(S.maxHp,run.hp);
  run.st61&&(run.st61.t0+=Math.max(0,Date.now()-d.t));
  try{if(run.st61)localStorage.setItem(ST61C,JSON.stringify(run.st61))}catch{}
  if(d.show){state='story';showRoute82()}else showMap()
 }
 function packageData(){
  const data={};for(const k of fields){const v=read(ns+k);if(v!==null)data[k]=v}
  return {game:'wulin-survivor',v:97,t:Date.now(),data}
 }
 function describe(p){
  const d=p.data||{},r=d.road97?.r;
  return [new Date(p.t).toLocaleString('zh-CN',{hour12:false}),r?'第 '+r.act+' 幕 · 已过 '+(r.floorsDone||0)+' 层':'最远第 '+(d.best?.floor||0)+' 层','声望 '+(d.meta?.rep||0),'主线 '+(d.best?.routes?.length||0)+'/3'].join('　')
 }
 function valid(p){
  if(p?.v!==97||p.game!=='wulin-survivor'||!Number.isSafeInteger(p.t)||!p.data||typeof p.data!=='object'||Array.isArray(p.data)||!Object.keys(p.data).length)throw Error('没有找到可用的游戏进度。');
  const bad=()=>{throw Error('存档数据不完整，已保留本机进度。')};
  function safe(v,depth=0){
   if(depth>32)bad();
   if(typeof v==='string'&&(/[<>"'\x00]|javascript\s*:|data:text\/html/i.test(v)||v.length>16000))bad();
   if(typeof v==='number'&&!Number.isFinite(v))bad();
   if(v&&typeof v==='object')for(const k of Object.keys(v)){
    if(Object.hasOwn(Object.prototype,k)||k==='prototype'||/[<>"'\x00]/.test(k))bad();safe(v[k],depth+1)
   }
  }
  for(const [k,v]of Object.entries(p.data)){if(!fields.includes(k)||!v||typeof v!=='object'||Array.isArray(v)!==(k==='fusion97'))bad();safe(v)}
  if(p.data.best?.routes&&!Array.isArray(p.data.best.routes))bad();
  if(p.data.meta?.vault86&&!Array.isArray(p.data.meta.vault86.owned))bad();
  for(const r of [p.data.act2,p.data.act3,p.data.act4,p.data.act4_progress,p.data.road97?.r]){
   if(!r)continue;
   if(!Array.isArray(r.map)||r.map.length>50||!r.map.every(x=>Array.isArray(x)&&x.length>0&&x.length<50)||!r.skills?.wrench||!r.flags||!r.stat||!Array.isArray(r.relics))bad()
  }
  return p
 }
 function apply(p){
  const cur=packageData(),write=d=>{for(const k of fields)if(Object.hasOwn(d,k))localStorage.setItem(ns+k,JSON.stringify(d[k]));else localStorage.removeItem(ns+k)};
  valid(p);
  try{localStorage.setItem(rollback,JSON.stringify(cur))}catch{throw Error('没有空间备份旧档，未替换。')}
  try{write(p.data);localStorage.removeItem('wlxcz_cloud_link97')}catch(e){write(cur.data);throw Error('空间不足，已还原。')}
 }
 async function code(p){
  const raw=JSON.stringify(valid(p)),bytes=new TextEncoder().encode(raw);
  const zipped=typeof CompressionStream==='function';
  const data=zipped?new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()):bytes;
  let s='';for(let i=0;i<data.length;i+=12000)s+=String.fromCharCode(...data.subarray(i,i+12000));
  return 'WL97'+(zipped?'Z':'J')+'.'+btoa(s)
 }
 async function decode(s){
  s=s.replace(/\s+/g,'');
  if(s.length>2600000||!/^WL97[ZJ]\./.test(s))throw Error('迁移码格式不对。请复制完整内容。');
  const data=Uint8Array.from(atob(s.slice(6)),c=>c.charCodeAt(0));
  let bytes=data;
  if(s[4]==='Z'){
   const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(),chunks=[];let n=0;
   for(;;){const {value,done}=await reader.read();if(done)break;if((n+=value.length)>2000000){reader.cancel();throw Error('存档过大。')}chunks.push(value)}
   bytes=await new Blob(chunks).arrayBuffer()
  }
  return valid(JSON.parse(new TextDecoder().decode(bytes)))
 }
 function call(obj,method,params={}){
  return new Promise((resolve,reject)=>{
   let stopped=false;
   const end=(fn,v)=>{if(stopped)return;stopped=true;clearTimeout(timer);fn(v)};
   const fail=e=>end(reject,Error(({400001:'同步频繁，请稍后再试。',400002:'云端没有该存档。',400003:'云端存档已满。',400005:'云端空间不足。',400007:'另一台设备正在同步。'})[e?.errno]||'平台暂时无法完成此操作。本机记录仍然保留。'));
   const timer=setTimeout(()=>fail(),16000);
   try{obj[method]({...params,success:x=>end(resolve,x||{}),fail})}catch{fail()}
  })
 }
 async function login(){
  if(!available())throw Error('需要在 TapTap 小游戏中使用云存档。');
  if(user){try{await call(tap,'checkSession');return user}catch{user=''}}
  const {code}=await call(tap,'login',{timeout:10000});
  if(!code)throw Error('登录超时，本机进度仍在。');
  const res=await fetch(api('/tap-login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code}),credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(13000)});
  if(!res.ok)throw Error('登录服务尚未连接。本机存档可正常使用。');
  const result=await res.json();if(!/^[a-f0-9]{64}$/.test(result.account))throw Error('登录验证失败。');
  user=result.account;return user
 }
 const field='wlxcz_cloud_link97',name='wulin_v1';
 function link(archive){localStorage.setItem(field,JSON.stringify({account:user,id:archive.fileId,uuid:archive.uuid,t:Date.now()}))}
 const same=(slot,meta)=>!!(slot&&meta&&user&&meta.account===user&&slot.uuid===meta.uuid&&slot.fileId===meta.id);
 async function check(){
  await login();
  const cloud=tap.getCloudSaveManager(),files=tap.getFileSystemManager();
  const slots=await call(cloud,'getArchiveList');
  const list=(slots.saves||[]).filter(x=>x.name===name);
  if(list.length>1)throw Error('云端出现重复存档，已暂停同步。');
  return {cloud,files,remote:list[0]}
 }
 async function sync(action,confirm){
  if(lock)throw Error('存档正在同步，请稍后。');
  lock=true;
  try{
   const {cloud,files,remote}=await check(),last=read(field);
   if(action==='read'){
    if(!remote)throw Error('尚无云端进度，请先上传。');
    const out=await call(cloud,'getArchiveData',{archiveUUID:remote.uuid,archiveFileId:remote.fileId});
    const {data}=await call(files,'readFile',{filePath:out.filePath,encoding:'utf8'});
    if(typeof data!=='string'||data.length>2100000)throw Error('云档格式不兼容。');
    const p=valid(JSON.parse(data));
    if(await confirm('云端进度',describe(p))){apply(p);link(remote);location.reload()}
    return
   }
   if(action==='auto'&&!same(remote,last)){message='云端进度已变化，请在存档页选择保留哪一份。';return}
   if(action==='write'&&remote){
    if(!await confirm('确定用本机进度替换这份云档？',remote.summary||'已有云端进度'))return;
    const fresh=(await check()).remote;if(fresh?.fileId!==remote.fileId||fresh?.uuid!==remote.uuid)throw Error('云档刚刚发生变化，请重试。')
   }
   const diff=Date.now()-Math.max(writeTime,last?.t||0);if(diff<61000)throw Error('请在 '+Math.ceil((61000-diff)/1000)+' 秒后再上传。');
   const p=valid(packageData()),filePath=tap.env.USER_DATA_PATH+'/wl97.json';
   await call(files,'writeFile',{filePath,data:JSON.stringify(p),encoding:'utf8'});
   writeTime=Date.now();
   const options={archiveFilePath:filePath,archiveMetaData:{name,summary:describe(p),extra:JSON.stringify({version:97,at:p.t}),playtime:0}};
   const res=remote?await call(cloud,'updateArchive',{...options,archiveUUID:remote.uuid}):await call(cloud,'createArchive',options);
   if(!res.fileId||!res.uuid)throw Error('请重新核对云端存档。');
   link(res);message='已同步云端进度。';notice(message)
  }finally{lock=false}
 }
 function auto(){
  if(!available()||!read(field))return;
  clearTimeout(waiting);waiting=setTimeout(()=>{if(lock)return;sync('auto').catch(e=>{message=e.message})},Math.max(1100,62000+Math.max(read(field)?.t||0,writeTime)-Date.now()))
 }
 function controls(host){
  const $=sel=>host.querySelector(sel);
  const info=packageData(),current=$('#now97'),section=$('#compare97'),t=$('#code97');
  current.textContent=describe(info);
  const prompt=(title,desc)=>new Promise(resolve=>{
   section.hidden=false;section.querySelector('b').textContent=title;section.querySelector('p').textContent=desc;
   const end=ok=>{section.hidden=true;resolve(ok)};
   $('#yes97').onclick=()=>end(true);$('#no97').onclick=()=>end(false);
   section.scrollIntoView({block:'nearest'})
  });
  const act=(id,fn)=>{const el=$(id);if(el)el.onclick=async()=>{
    if(el.disabled||!section.hidden)return;
    el.disabled=true;notice('正在处理…');
    try{await fn();if($('#saveMsg97')?.textContent==='正在处理…')notice('本机进度保持不变。')}
    catch(e){notice(e instanceof SyntaxError?'无法读取这份存档，请核对迁移码。':e?.message||'操作没有完成，进度已保留。')}
    finally{el.disabled=false}
  }};
  act('#export97',async()=>{
    t.value=await code(packageData());t.focus();t.select();
    try{await navigator.clipboard.writeText(t.value);notice('迁移码已复制。请只在自己的设备上使用。')}catch{notice('请复制上方完整迁移码。')}
  });
  const replace=async p=>{valid(p);if(await prompt('确认替换本机进度？旧档会保留一份备份。',describe(p))){apply(p);location.reload()}};
  act('#import97',async()=>replace(await decode(t.value)));
  act('#restore97',async()=>replace(read(rollback)));
  act('#up97',async()=>sync('write',prompt));act('#down97',async()=>sync('read',prompt));
  act('#stop97',async()=>{localStorage.removeItem(field);clearTimeout(waiting);notice('已停用自动同步。')});
  notice(message)
 }
 function html(){return '<div class="review97"><b>本机进度</b><p id="now97"></p><small>单人每关结算后自动保存。中途退出可从上一关结算后继续。战败仍按春秋蝉规则重来。</small></div>'+
 (available()?'<div class="review97"><b>TapTap 云存档</b><p>首次上传或恢复后，自动同步已结算的进度。检测到其他设备更新时会暂停同步。</p><div class="row"><button class="btn" id="up97">上传本机</button><button class="btn ghost" id="down97">查看云档</button><button class="btn ghost" id="stop97">停用同步</button></div></div>':'')+
 '<div class="review97"><b>换设备</b><p>在旧设备复制迁移码，在新设备粘贴。复制的是游戏进度，不包含联机房间和设备设置。请勿使用他人发来的代码。</p><textarea id="code97" rows="2" placeholder="在这里粘贴迁移码" aria-label="进度迁移码" spellcheck="false" maxlength="2600000"></textarea><div class="row"><button class="btn" id="export97">复制迁移码</button><button class="btn ghost" id="import97">预览导入</button>'+(read(rollback)?'<button id="restore97" class="btn ghost">恢复备份</button>':'')+'</div></div><div role="status" id="saveMsg97"></div><div class="review97" id="compare97" hidden><b></b><p></p><div class="row"><button class="btn" id="yes97">确认替换</button><button class="btn ghost" id="no97">取消</button></div></div>'}
 if(available())login().then(()=>{message='TapTap 登录成功。'}).catch(e=>message=e.message);
 return {standalone,api,socket,available,checkpoint,resume,saved,retire,auto,controls,html}
})();

