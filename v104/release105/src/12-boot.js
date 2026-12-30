// ================= V105：开场等图、之后在后台补图 =================
// 主角、特效、地面、物件的图没到齐就不进标题，免得打起来看不到人
function Boot105(){
 const names=['hero-rig','fx','objs','props','moves110'],jobs=names.map(n=>Art105.loaded(img105(n))).concat(Skin126.preload());
 if(Art105.host)jobs.push(...['skin','icon','ink0','ink1','ink2','ink3','core','face'].map(k=>Art105.pack(k)));
 let n=0;for(const j of jobs)j.then(()=>{n++;if(n<jobs.length)window.WLStart.progress(n,jobs.length,'正在下载图片')},()=>{});
 let timer;return Promise.race([Promise.all(jobs),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('角色资源未加载完成，请检查连接')),110000)})]).then(()=>null,e=>e).finally(()=>clearTimeout(timer))
}
{let late=false;const nap=ms=>new Promise(r=>setTimeout(r,ms));
 // 一张一张来，不抢正在用的网速
 const rest=async()=>{
  if(Art105.host){for(const k of ['font','kai','por','bg','cast'])await Art105.pack(k).catch(()=>{});return}
  if(!Art105.web)return;
  for(const n of ['hero-title','bg-title','bg-act1','bg-act2','bg-act3','bg-rest','bg-shop','bg-ruin','bg-act4','bg-act5']){await Promise.race([Art105.loaded(img105(n)),nap(9000)])}
 };
 if(Art105.host)Art105.pack('font').catch(()=>{});
 setTimeout(rest,2500);
 // 第三幕起先把后两幕的人物取好
 const t=setInterval(()=>{if(late||!run||run.act<3)return;late=true;clearInterval(t);if(Art105.host)(async()=>{for(const k of Art105.names)if(k.startsWith('foe'))await Art105.pack(k).catch(()=>{})})()},3000)}
