'use strict';
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'../dist/client'),port=Number(process.env.PORT)||8799;
const server=http.createServer((req,res)=>{
 let input;
 try {input=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
 catch {res.writeHead(400);return res.end()}
 const dest=path.resolve(root,input==='/'?'index.html':input.slice(1));
 if(!dest.startsWith(root+path.sep)||!fs.existsSync(dest)||!fs.statSync(dest).isFile()){res.writeHead(404);return res.end('Not found')}
 const type={'.js':'application/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.ogg':'audio/ogg','.m4a':'audio/mp4'}[path.extname(dest)]||'application/octet-stream';
 res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'});fs.createReadStream(dest).pipe(res)
});
const url='http://127.0.0.1:'+port+'/?stage=4';
server.listen(port,'127.0.0.1',()=>http.get(url,r=>{console.log(url,r.statusCode,process.pid);r.resume()}));
