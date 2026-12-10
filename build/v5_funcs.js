
// ===== v5 =====
// 悬停说明框：自动换行，不出屏
function wrapT(t,maxW){const out=[];let line='';for(const ch of String(t)){if(SC.measureText(line+ch).width>maxW&&line){out.push(line);line=ch;}else line+=ch;}if(line)out.push(line);return out;}
function tipBox(tp,F){SC.font=`${F}px ${FP}`;const maxW=Math.min(420*(F/24),W*.4),lines=[];tp.l.forEach((l,j)=>{if(l)lines.push(...wrapT(l,maxW).map(t=>({t,dim:j>0})));});
  const w=Math.max(SC.measureText(tp.t).width,...lines.map(l=>SC.measureText(l.t).width))+32,lh=F*1.4,h=lh*(lines.length+1)+20;
  let x=tp.al==='right'?tp.x-w:tp.x,y=tp.up?tp.y-h:tp.y;x=clamp(x,8,W-w-8);y=clamp(y,8,H-h-8);
  SC.fillStyle='rgba(8,6,16,.97)';SC.fillRect(x,y,w,h);SC.strokeStyle=tp.c;SC.lineWidth=2;SC.strokeRect(x+1,y+1,w-2,h-2);
  txt(tp.t,x+16,y+10+lh*.8,F,tp.c,'left',false);lines.forEach((l,i)=>txt(l.t,x+16,y+10+lh*(i+1.8),F,l.dim?'#8a85a6':'#e6e2f2','left',false));}
// 剑招判定：和角色挥刀画面的刀光范围一致（刀光往身前横扫约 170 个世界单位）
const BLADE_R=170;
function bladeHit(e){const p=player,f=p.fxT<0?-1:1,fx=(e.x-p.x)*f,fy=e.y-p.y;return fx>-14-e.r&&fx<BLADE_R+e.r&&fy>-92-e.r&&fy<34+e.r;}
// 获得遗物提示
function relicToast(id){const R0=RELICS[id];if(!R0)return;if(battle)battle._newRelic=id;let box=document.getElementById('rtoasts');if(!box){box=document.createElement('div');box.id='rtoasts';document.body.appendChild(box);}
  const d=document.createElement('div');d.className='rtoast';d.innerHTML=`<div class="seal gold">${esc(R0.ic)}</div><div><div class="rt-h">获 得 遗 物</div><div class="rt-n">${esc(R0.n)}</div><div class="rt-d">${esc(R0.d)}</div></div>`;
  box.appendChild(d);setTimeout(()=>d.classList.add('out'),3600);setTimeout(()=>d.remove(),4000);}
// 武功、遗物的完整列表（地图侧栏、行囊共用）
function skillRows(){return Object.entries(run.skills).map(([k,v])=>{const s=SK[k];return `<div class="irow"><div class="seal ${s.seal}">${esc(s.ic)}</div><div class="ib"><div class="in"><span>${esc(s.n)}</span><span class="pips">${Array.from({length:s.max},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</span></div><div class="id">${esc(s.d[v-1])}</div></div></div>`;}).join('');}
function relicRows(){return run.relics.length?run.relics.map(k=>{const r=RELICS[k];return `<div class="irow relic"><div class="seal gold">${esc(r.ic)}</div><div class="ib"><div class="in">${esc(r.n)}</div><div class="id">${esc(r.d)}</div></div></div>`;}).join(''):`<div class="empty">还没有遗物。打赢精英擂台、在江湖旧梦或商队里能拿到。</div>`;}
function flagLines(){return `${run.flags.fan?'<div class="flagline">岩甲族粉丝团 · 商队八折</div>':''}${run.flags.wanxiang?'<div class="flagline">万相改造 · 伤害 +40%</div>':''}${S.combos?`<div class="flagline" style="color:var(--orange)">组合技 ${S.combos} 套 · 伤害 +${S.combos*12}%</div>`:''}`;}
function sideHtml(){
  return `<h3>历飞雨</h3><div class="stat3"><div><span>生命</span><b>${Math.ceil(run.hp)}/${S.maxHp}</b></div><div><span>境界</span><b>${run.level}重</b></div><div><span>晶石</span><b class="cry">${run.crystals}</b></div><div><span>斩杀</span><b>${run.kills}</b></div></div>${flagLines()}
  <div class="sec">武 功<em>${Object.keys(run.skills).length} / 6</em></div>${skillRows()}
  <div class="sec">遗 物<em>${run.relics.length} 件</em></div>${relicRows()}
  ${run.stolen.length?`<div class="sec">偷 来 的 本 事</div>${run.stolen.map(s=>`<div class="irow"><div class="seal alien">偷</div><div class="ib"><div class="id" style="color:var(--text)">${esc(s)}</div></div></div>`).join('')}`:''}
  <div class="sec">图 例</div><div class="legend2">${['battle','elite','dream','event','shop','rest','boss'].map(t=>`<div><i style="background-image:var(--ic-${t})"></i>${NT[t].n}</div>`).join('')}</div>`;}
function bagHtml(){return `<div class="sub" style="letter-spacing:.3em">行 囊 · 暂 停</div><h2>历飞雨</h2>
  <div class="stat3" style="grid-template-columns:repeat(4,1fr)"><div><span>生命</span><b>${Math.ceil(run.hp)}/${S.maxHp}</b></div><div><span>境界</span><b>${run.level}重</b></div><div><span>晶石</span><b class="cry">${run.crystals+(battle?battle.crystals:0)}</b></div><div><span>斩杀</span><b>${run.kills+(battle?battle.kills:0)}</b></div></div>${flagLines()}
  <div class="bagcols"><div><div class="sec">武 功<em>${Object.keys(run.skills).length} / 6</em></div>${skillRows()}</div><div><div class="sec">遗 物<em>${run.relics.length} 件</em></div>${relicRows()}</div></div>`;}
