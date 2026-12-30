// ================= V105：取图 =================
// 每张图取不到就换路再取，直到取到为止。githack 上优先用脚本包，不去 GitHub 逐张要图。
const Art105=(()=>{
 const P=/*PACKS*/{},where=new Map(),urls=new Map(),back=new Map(),jobs=new Map(),done=new Set();
 for(const k in P)for(const f of P[k].slice(1))where.set(f,k);
 const norm=s=>String(s||'').replace(/^\.\//,'').replace(/[?#].*$/,'');
 const web=/^https?:$/.test(location.protocol),host=web&&(/(^|\.)githack\.com$/.test(location.hostname)||/[?&]packs=1/.test(location.search));
 const log=[],say=t=>{if(log.length<40)log.push(t)};
 // 等一会儿再试；网络恢复或切回游戏时立刻再试
 const pause=ms=>new Promise(r=>{const go=()=>{clearTimeout(t);removeEventListener('online',go);document.removeEventListener('visibilitychange',vis);r()},vis=()=>{if(!document.hidden)go()},t=setTimeout(go,ms);addEventListener('online',go);document.addEventListener('visibilitychange',vis)});
 const wait=n=>Math.min(12000,350*2**n);
 function script(k,n){return new Promise((ok,no)=>{
  const s=document.createElement('script');s.async=true;s.src='./art105/pack/'+P[k][0]+(n?'?r='+n:'');
  let closed=false;const finish=()=>{if(closed)return false;closed=true;clearTimeout(expire);s.remove();return true};
  const expire=setTimeout(()=>{if(finish())no(new Error('下载超时'))},25000);
  s.onload=()=>{if(!finish())return;self.WLP105&&self.WLP105[k]?ok():no(new Error('包是空的'))};s.onerror=()=>{if(finish())no(new Error('没有下载到'))};document.head.appendChild(s)})}
 function unpack(k){
  const o=self.WLP105[k];delete self.WLP105[k];
  for(const f in o){let a;if(typeof Uint8Array.fromBase64==='function')a=Uint8Array.fromBase64(o[f]);else{const t=atob(o[f]);a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i)}
   const type=f.endsWith('.woff2')?'font/woff2':f.endsWith('.png')?'image/png':'image/webp',u=URL.createObjectURL(new Blob([a],{type}));urls.set(f,u);back.set(u,'./'+f);
   if(type==='font/woff2')font(f,a.buffer)}
  done.add(k);const s=document.documentElement.style;
  for(const n of ['hero-title','bg-title']){const u=urls.get('art105/'+n+'.webp');if(u)s.setProperty('--a-'+n,'url('+u+')')}
  // 边框、按钮、铜牌：样式表里用 --f-名字，包到了就换成包里的地址
  for(const f in o){const m=/^art105\/ui126\/([\w-]+)\.webp$/.exec(f);if(m)s.setProperty('--f-'+m[1],'url('+urls.get(f)+')')}
 }
 function font(f,buf){try{const n=/(\w+)\.woff2$/.exec(f)[1],a=new FontFace(n==='song'?'WLHead':n==='kai'?'WLKai':'WLPix',buf,n==='body'?{weight:'100 500'}:n==='bold'?{weight:'501 900'}:n==='kai'?{unicodeRange:'U+B7,U+2014-2026,U+3000-9FFF,U+FF00-FFEF'}:{});document.fonts.add(a);a.load().catch(()=>{})}catch(_){}}
 // 一包最多连试 7 次；还不行就先放下，下次谁要用再从头试
 function pack(k){
  if(jobs.has(k))return jobs.get(k);
  const job=(async()=>{for(let n=0;;n++){try{await script(k,n);unpack(k);return}catch(e){say('包 '+k+' '+e.message);if(n>=6){jobs.delete(k);throw new Error('图片没有下载完')}await pause(wait(n))}}})();
  job.catch(()=>{});jobs.set(k,job);return job}
 // 给一张图装上地址；src 是平时的相对地址
 function load(im,src,giveUp){
  if(!im.addEventListener){im.src=src;return im}
  const f=norm(src),k=where.get(f);let n=0;
  const next=()=>{
   const u=urls.get(f);if(u){im.src=u;return}
   if(!k||!web||!host&&n<2){im.src=n?src+(web?'?r='+n:''):src;return}
   pack(k).then(()=>{im.src=urls.get(f)},()=>{if(giveUp&&n>=3)return giveUp(new Error('图片没有下载完'));n++;pause(wait(n)).then(next)})};
  im.addEventListener('error',()=>{n++;say('图 '+f+' 第 '+n+' 次没取到');if(giveUp&&n>=6)return giveUp(new Error('图片没有下载完'));if(n>40||!web&&n>2)return;pause(wait(n)).then(next)});
  next();return im}
 // 有包里的地址就用包里的；orig 反查回平时的地址
 const now=s=>urls.get(norm(s))||s,orig=s=>back.get(s)||s;
 // 页面里直接写的 <img> 取不到时也补一次
 if(web)addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG'||t.art105||!t.isConnected)return;const s=t.getAttribute('src');if(where.has(norm(s))){t.art105=true;load(t,s)}},true);
 const loaded=im=>new Promise(ok=>{if(im.src&&im.complete&&im.naturalWidth)return ok();im.addEventListener('load',()=>ok(),{once:true})});
 // 对话和奇遇可能早于配角包出现，包到达时只更新仍显示同一张图的元素。
 function refresh(el){
  if(!host||!el?.style||el.dataset?.wait108)return;
  const bg=el.style.backgroundImage||'',src=/url\(["']?(\.\/(?:art105\/[\w/-]+|seat79-\d)\.(?:webp|png))["']?\)/.exec(bg)?.[1];
  if(!src||!where.has(norm(src)))return;
  const put=()=>{if(el.isConnected&&el.style.backgroundImage===bg)el.style.backgroundImage=bg.replace(src,now(src))};
  if(now(src)!==src){put();return}
  el.dataset.wait108='1';pack(where.get(norm(src))).then(put,()=>{}).finally(()=>{delete el.dataset.wait108;if(el.isConnected&&bg!==el.style.backgroundImage)refresh(el)})
 }
 if(host&&typeof MutationObserver!=='undefined'){const root=document.getElementById('ui');if(root)new MutationObserver(records=>{for(const m of records)for(const node of m.addedNodes){if(node.nodeType!==1)continue;refresh(node);for(const x of node.querySelectorAll('[style*="art105/"],[style*="seat79-"]'))refresh(x)}}).observe(root,{childList:true,subtree:true})}
 return {load,now,orig,pack,loaded,host,web,log,names:Object.keys(P),has:s=>where.has(norm(s)),state:()=>({host,done:[...done],urls:urls.size,log})}
})();
