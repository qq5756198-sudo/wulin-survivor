// One two-seat session. Only the newest controller input and active scene survive a write.
// The guest generates a new link offer on reload. No game account, save or player name is sent.
const alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const makeCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>alphabet[x%32]).join('');
async function digest(value){
 const a=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
 return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,'0')).join('')
}
function reply(status,data){
 return Response.json(data,{status,headers:{'cache-control':'private, no-store','X-Content-Type-Options':'nosniff'}})
}
const fail=(status,error)=>reply(status,{error});
const ttl=120000;
async function gate(request,db,ctx){
 if(request.method!=='POST')return fail(405,'method');
 if(request.headers.get('content-type')?.split(';',1)[0].trim()!=='application/json')return fail(415,'format');
 const size=128*1024;
 if(+request.headers.get('content-length')>size)return fail(413,'size');
 let p;
 try{
  const reader=request.body.getReader(),d=new TextDecoder();let n=0,t='';
  for(;;){const next=await reader.read();if(next.done)break;n+=next.value.length;if(n>size){await reader.cancel();return fail(413,'size')}t+=d.decode(next.value,{stream:true})}
  p=JSON.parse(t+d.decode())
 }catch{return fail(400,'format')}
 if(!p||typeof p.key!=='string'||!/^[0-9a-f]{48}$/.test(p.key))return fail(400,'key');
 const now=Date.now(),cut=now-ttl,key=await digest(p.key);
 if(p.cmd==='create'){
   await db.prepare("DELETE FROM twin_gates WHERE code IN (SELECT code FROM twin_gates WHERE ht<? LIMIT 24)").bind(cut).run();
   for(let i=0;i<4;i++){
     const code=makeCode();
     const r=await db.prepare("INSERT OR IGNORE INTO twin_gates (code,host,ht) VALUES (?,?,?)").bind(code,key,now).run();
     if(r.meta.changes)return reply(200,{code})
   }
   return fail(503,'busy')
 }
 const code=p.code;
 if(typeof code!=='string'||!/^[2-9A-HJ-NP-Z]{8}$/.test(code))return fail(400,'code');
 if(p.cmd==='join'){
   const r=await db.prepare("UPDATE twin_gates SET guest=?, gt=?,gs=NULL,hs=NULL,g=NULL,h=NULL,gn=0,hn=0 WHERE code=? AND ht>=? AND host!=? AND (guest IS NULL OR guest=? OR gt<?)").bind(key,now,code,cut,key,key,now-25000).run();
   if(r.meta.changes)return reply(200,{code});
   const found=await db.prepare('SELECT ht FROM twin_gates WHERE code=? AND ht>=?').bind(code,cut).first();
   return fail(found?409:404,found?'full':'expired')
 }
 const host=p.seat===1,who=host?'host':'guest',a=host?'h':'g',z=host?'g':'h';
 if(p.cmd==='leave'){
   await db.prepare(host?'DELETE FROM twin_gates WHERE code=? AND host=?':'UPDATE twin_gates SET guest=NULL,gt=0,g=NULL,h=NULL,gs=NULL,hs=NULL,gn=0,hn=0 WHERE code=? AND guest=?').bind(code,key).run();
   return reply(200,{left:true})
 }
 if(p.cmd!=='sync'||![1,2].includes(p.seat))return fail(400,'message');
 const data=p.data==null?null:JSON.stringify(p.data);
 if(data?.length>(host?112000:1450)||p.sdp!=null&&(typeof p.sdp!=='string'||p.sdp.length>15000))return fail(413,'size');
 // Labels below are chosen from fixed column names, never taken from the request.
 const row=await db.prepare(`UPDATE twin_gates SET ${a}t=?,${a}s=COALESCE(?,${a}s),${a}=COALESCE(?,${a}),${a}n=${a}n+? WHERE code=? AND ${who}=? AND ht>=? RETURNING ${z}t AS seen,${z}s AS sdp,${z}n AS n, CASE WHEN ${z}n!=? THEN ${z} END AS body`).bind(now,p.sdp??null,data,data?1:0,code,key,cut,Number.isSafeInteger(p.n)?p.n:-1).first();
 if(!row)return fail(404,'expired');
 return reply(200,{age:row.seen?Math.max(0,now-row.seen):-1,sdp:p.seen&&row.sdp?.slice(0,24)===p.seen?null:row.sdp,n:row.n,data:row.body?JSON.parse(row.body):null})
}
// The secret is set only in the worker environment. Only exact H5 origins may use the bridge.
function permit(req,env){
 const origin=req.headers.get('origin'),same=new URL(req.url).origin;
 if(!origin)return req.headers.get('sec-fetch-site')!=='cross-site';
 if(origin===same)return true;
 return origin.startsWith('https://')&&String(env.TAP_H5_ORIGINS||'').split(',').some(x=>x.trim()===origin)
}
async function tapLogin(request,env){
 if(request.method!=='POST')return fail(405,'method');
 if(!env.TAP_APP_ID||!env.TAP_APP_SECRET)return fail(503,'unavailable');
 if(request.headers.get('content-type')?.split(';')[0]!=='application/json'||+(request.headers.get('content-length')||0)>2048)return fail(400,'format');
 const {code}=await request.json();
 if(typeof code!=='string'||!code||code.length>1024)return fail(400,'code');
 const u=new URL('https://cloud-miniapp.tapapis.cn/auth/v1/jscode2session');
 u.search=new URLSearchParams({appid:env.TAP_APP_ID,secret:env.TAP_APP_SECRET,js_code:code,grant_type:'authorization_code'});
 const result=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(9500)});
 if(!result.ok)return fail(503,'upstream');
 const body=await result.json();
 if(body.errcode||typeof body.openid!=='string'||!body.openid||!body.session_key)return fail(401,'relogin');
 // The client only uses the opaque tag to guard against overwriting a different platform account.
 return reply(200,{account:await digest('wulin97|'+env.TAP_APP_ID+'|'+body.openid)})
}
export default {async fetch(request,env,ctx){
 const u=new URL(request.url);
 if(u.pathname==='/twin-gate'||u.pathname==='/tap-login'){
  if(!permit(request,env))return fail(403,'origin');
  const origin=request.headers.get('origin');
  let res;
  try{
   res=request.method==='OPTIONS'?new Response(null,{status:204}):
    u.pathname==='/tap-login'?await tapLogin(request,env):await gate(request,env.DB,ctx);
  }catch(e){res=fail(503,'service')}
  if(origin){
    res.headers.set('Access-Control-Allow-Origin',origin);
    res.headers.set('Vary','Origin');
    res.headers.set('Access-Control-Allow-Methods','POST, OPTIONS');
    res.headers.set('Access-Control-Allow-Headers','Content-Type');
    res.headers.set('Access-Control-Max-Age','600')
  }
  return res
 }
 if(env.ASSETS)return env.ASSETS.fetch(request);
 return new Response('Resource not found',{status:404})
}};
