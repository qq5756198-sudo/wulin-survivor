// ================= v68：战斗中遗物栏、招式栏可以手动收起（用户 12-11）；暂停面板里照样能看到全部 =================
addEventListener('pointerdown',e=>{try{if(state!=='battle'||!battle||battle.paused||!HUDHIT.length)return;const cv=document.querySelector('canvas');if(!cv)return;
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  const h=HUDHIT.find(o=>x>=o.x-6&&x<=o.x+o.w+6&&y>=o.y-6&&y<=o.y+o.h+6);if(!h)return;e.stopPropagation();e.preventDefault();hudToggle(h.k);}catch(err){wlErr(err,'v68h');}},true);
function showPause_v68hud(){try{const row=UI.querySelector('#res')&&UI.querySelector('#res').parentNode;if(!row||row.querySelector('#hrel'))return;
  const mk=(id,k,on,off)=>{const b=document.createElement('button');b.className='btn ghost';b.id=id;b.textContent=SET[k]?on:off;b.addEventListener('click',()=>{hudToggle(k==='hideRel'?'rel':'sk');b.textContent=SET[k]?on:off;});row.insertBefore(b,row.querySelector('#quit'));};
  mk('hrel','hideRel','显示遗物栏','收起遗物栏');mk('hsk','hideSk','显示招式栏','收起招式栏');}catch(err){wlErr(err,'v68p');}}
