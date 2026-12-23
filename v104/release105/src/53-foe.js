// ================= V105：点怪物，看它有哪些天赋 =================
const Foe105=(()=>{
 const has=e=>e&&!e.dead&&e.hp>0&&FoeTalents102.palette(e).items.length>0;
 const all=b=>{const first=[b.boss,b.elite,b.champ,b.rival,b.open78,b.a84?.e];return [...new Set([...first,...b.enemies])].filter(e=>e&&b.enemies.includes(e)&&has(e))};
 // 这门天赋打赢后能不能偷，和战后结算用同一套条件
 const canSteal=(b,e,k)=>typeof k==='string'&&!b.a98&&!(b.a84&&e===b.boss)&&(e===b.elite||e===b.boss)&&TAL[k].t!=='X'&&!TAL[k].ns;
 function face(e){try{const late=Actors100.idOf(battle,e);if(late>=0)return Art105.now('./art105/foes/'+late+'.webp');const id=Art74.idOf(e);return id>=0?Art74.icon(id):''}catch(_){return ''}}
 function html(b,e){
  const [role,name]=Field89.identity(b,e),items=FoeTalents102.palette(e).items,foes=all(b).slice(0,5),pic=face(e);let steal=0;
  const rows=items.map(({key,entry:p})=>{const off=FoeTalents102.stateOf(b,e,key),col=p.t?TCOL[p.t][0]:'#ffdf9a',own=(run.tbag||[]).includes(key),can=canSteal(b,e,key);if(can&&!own)steal++;
   return '<article class="'+(off?'off':'')+'"><i style="--c:'+col+'">'+(p.t||'专')+'</i><div><h4>'+esc(p.n)+(off?'<em>'+off+'</em>':'')+(own?'<em class="own">你已经有了</em>':can?'<em class="can">能偷</em>':'')+'</h4><p>'+esc(p.d)+'</p>'+(p.br?'<p class="br">破法：'+esc(p.br)+'</p>':'')+'</div></article>'}).join('');
  const foot=steal?'打赢它以后，会从“能偷”的里面亮出最多 3 门，挑 1 门拿走。':e===b.rival?'宿敌的天赋偷不走。':'';
  return '<div class="panel foe105"><header>'+(pic?'<img src="'+pic+'" alt="">':'')+'<div class="ttl"><h2>'+esc(name)+'</h2><span>'+role+'　·　'+items.length+' 门天赋　·　生命 '+Math.ceil(e.hp/e.maxHp*100)+'%</span></div>'
   +(foes.length>1?'<nav>'+foes.map((x,i)=>'<button type="button" data-foe="'+i+'"'+(x===e?' class="on"':'')+'>'+esc(Field89.identity(b,x)[1])+'</button>').join('')+'</nav>':'')+'<button type="button" class="btn" id="foeGo">继续打</button></header><div class="lst">'+rows+'</div>'+(foot?'<footer>'+foot+'</footer>':'')+'</div>'}
 function open(e){
  const b=battle;if(!b||!has(e))return false;if(TOUCH.dev)TOUCH.reset();Pads105.hide();b.paused=true;
  const foes=all(b).slice(0,5),el=setUI(html(b,e),'dim');el.classList.add('foeL105');const born=performance.now();
  const back=()=>{if(performance.now()-born>250&&battle===b)resume()};
  el.querySelector('#foeGo').addEventListener('click',back);
  el.querySelectorAll('[data-foe]').forEach(x=>x.addEventListener('click',()=>{const f=foes[+x.dataset.foe];if(f&&f!==e)open(f)}));
  el.addEventListener('click',v=>{if(v.target===el)back()});
  uiKey=v=>{if(['Escape','Enter','Tab','KeyP'].includes(v.code))back()};return true}
 // 点怪物身体：快速点一下才算，按住拖动仍然是走路
 let tap=null;
 function at(x,y){const b=battle;let best=null,bd=1e9;for(const e of b.enemies){if(!has(e))continue;const q=scr(e.x,e.y),R=Math.max(32,(e.r||30)/WU*PX*1.35),dx=Math.abs(x-q.x),dy=q.y-y;if(dx>R||dy>R*2.5||dy<-R*.7)continue;const d=dx+Math.abs(dy-R*.8)*.6;if(d<bd){bd=d;best=e}}return best}
 const pt=v=>{const r=cv.getBoundingClientRect();return [(v.clientX-r.left)*W/r.width,(v.clientY-r.top)*H/r.height]};
 addEventListener('pointerdown',v=>{tap=null;if(v.button>0||!battle||!tcBattleActive()||v.target?.closest?.('#tc button,#ui *'))return;const [x,y]=pt(v);tap={id:v.pointerId,x:v.clientX,y:v.clientY,t:performance.now(),e:at(x,y)}},true);
 addEventListener('pointermove',v=>{if(tap&&v.pointerId===tap.id&&Math.hypot(v.clientX-tap.x,v.clientY-tap.y)>12)tap=null},true);
 addEventListener('pointercancel',()=>{tap=null},true);
 addEventListener('pointerup',v=>{const k=tap;tap=null;if(!k||v.pointerId!==k.id||performance.now()-k.t>280||!battle||!tcBattleActive())return;const [x,y]=pt(v),e=k.e&&has(k.e)?k.e:at(x,y);if(e)setTimeout(()=>{if(battle&&!battle.paused&&!battle.won)open(e)},0)},true);
 return {open,at}
})();
