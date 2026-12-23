// ================= V105：吃了什么、拿到什么，当场说清楚 =================
const Got105=(()=>{
 const box=document.createElement('div');box.id='got105';box.setAttribute('role','status');document.body.appendChild(box);
 const IC=[[/丸|丹/,'pill'],[/膏|胶/,'bandage-roll'],[/急救|绷带/,'medical-pack'],[/针|剂/,'syringe'],[/肉/,'meat'],[/汤/,'cauldron'],[/茶/,'teapot'],[/酒/,'wine-bottle'],[/酱/,'covered-jar'],[/饼|饭|菜|面/,'bowl-of-rice'],[/泉|水/,'water-drop'],[/能量/,'battery-pack'],[/秘籍|残页|经书|谱/,'open-book'],[/碑/,'stone-tablet'],[/金杯/,'trophy'],[/珠/,'magnet'],[/晶石|晶簇|袋/,'crystal-cluster'],[/宿敌/,'crossed-swords']];
 const icon=t=>(IC.find(x=>x[0].test(t))||[0,icKw(t)||'swap-bag'])[1];
 const verb=t=>/肉|饼|饭|丸|丹|酱|菜|面$/.test(t)?'吃了':/汤|茶|酒|泉/.test(t)?'喝了':/膏|胶|针|剂|急救|绷带|能量罐/.test(t)?'用了':/晶石|金杯|珠|秘籍|残页|晶簇/.test(t)?'拿到':'';
 function show(name,eff,o={}){
  while(box.childElementCount>=(battle&&state==='battle'?2:3))box.firstElementChild.remove();
  const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span'),i=document.createElement('i'),t=document.createElement('div');
  i.innerHTML=o.img?'<img alt="" src="'+o.img+'">':svg105(ICP[o.icon]?o.icon:icon(name))||'';const v=o.verb??verb(name);b.textContent=(v?v+'　':'')+name;s.textContent=eff;t.append(b,s);d.append(i,t);box.appendChild(d);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),220)},o.ms||(battle&&state==='battle'?2300:3000))}
 // 战斗里捡到、吃到的东西。原来这些话在战斗里不显示
 const RE=/^(烤星兽肉|吸星珠|禾星金杯|补给舱?：|武林碑：|残缺秘籍|外星晶簇|悬赏完成|击败宿敌|旧冢|偷师谱|改造：|吸星大法 ·|前世记忆：|急救针剂|回光！|清场！|锁魂铃)/;
 const life=()=>'，现在 '+Math.ceil(run.hp)+' / '+S.maxHp;
 function hear(t){
  let q,name='',eff='',v;
  if(q=/^补给舱?：([^，：]+)[，：](.+)$/.exec(t)){name=q[1];eff=q[2];if(/^\+\d+$/.test(eff))eff+=' 晶石'}
  else if(q=/^补给舱：(.+)$/.exec(t)){name='补给舱';eff=q[1];v='打开'}
  else if(q=/^(急救针剂|回光)！/.exec(t)){name=q[1];eff='天赋救了你一命';v=''}
  else if(q=/^([^：！]{2,16})[：！]\s*(.+)$/.exec(t)){name=q[1];eff=q[2]}else{name=t;eff=''}
  if(/回复|吸走它的气血/.test(eff))eff+=life();
  show(name,eff,{verb:v,icon:/击败宿敌/.test(name)?'crossed-swords':/改造/.test(name)?'dna2':undefined})}
 {const f=note;note=function(t){try{if(typeof t==='string'&&battle&&run&&state==='battle'&&RE.test(t))hear(t)}catch(e){wlErr(e,'got105')}return f.apply(this,arguments)}}
 // 选完以后：和选之前比一比，变了什么就列什么
 let was=null,name='';
 const snap=()=>({hp:run.hp,max:S.maxHp,cr:run.crystals,sk:{...run.skills},rel:[...run.relics],dmg:S.dmg,crit:S.crit,cm:S.critMul,armor:S.armor,speed:S.speed,dodge:S.dodge});
 const keep=()=>{if(run&&S&&state!=='battle')was=snap()};
 document.addEventListener('click',e=>{const c=e.target?.closest?.('button');if(!c||c.closest('.vnlayer'))return;keep();if(!c.matches('.ok105,.tk,.pick88'))name=''},true);
 const mark=c=>{keep();name=(c.querySelector('.name,b')?.textContent||'').trim()};
 function diff(a,b,cash=true){const o=[],n=(v,t,u='')=>{if(v)o.push([t+' '+(v>0?'+':'-')+Math.abs(v)+u,v>0])},r=Math.round;
  n(r(b.max-a.max),'生命上限');n(r(b.hp-a.hp),'生命');if(cash)n(r(b.cr-a.cr),'晶石');n(r((b.dmg/a.dmg-1)*100),'伤害','%');n(r((b.crit-a.crit)*100),'暴击率','%');n(r((b.cm-a.cm)*100),'暴击伤害','%');n(r(b.armor-a.armor),'护甲');n(r((b.speed/a.speed-1)*100),'移速','%');n(r(((b.dodge||0)-(a.dodge||0))*100),'闪避','%');
  for(const k in b.sk)if(SK[k]&&b.sk[k]!==a.sk[k])o.push([a.sk[k]?SK[k].n+' '+a.sk[k]+' 重到 '+b.sk[k]+' 重':'学会 '+SK[k].n,true]);
  for(const k of b.rel)if(!a.rel.includes(k)&&RELICS[k])o.push(['得到 '+RELICS[k].n+'：'+RELICS[k].d,true]);return o}
 const f=resultPanelBase;resultPanelBase=function(title,msg){
  const from=was,what=name,r=f.apply(this,arguments);was=null;name='';
  try{const at=UI.querySelector('.sb105,.panel>p');if(from&&at?.appendChild&&run){const D=diff(from,snap()),d=document.createElement('div');d.className='gain105';
    if(what){const h=document.createElement('b');h.textContent='你选了：'+what;d.appendChild(h)}
    for(const [t,good] of D){const s=document.createElement('span');s.textContent=t;if(!good)s.className='bad';d.appendChild(s)}
    if(D.some(x=>/生命/.test(x[0]))){const s=document.createElement('span');s.className='now';s.textContent='现在生命 '+Math.ceil(run.hp)+' / '+S.maxHp;d.appendChild(s)}else if(!D.length&&what){const s=document.createElement('span');s.className='now';s.textContent='身上没有变化';d.appendChild(s)}
    if(d.childNodes.length)at.tagName==='P'?at.after(d):at.appendChild(d)}}catch(e){wlErr(e,'got105')}return r};
 // 商队：买下的药当场就吃，说清楚回了多少
 document.addEventListener('click',e=>{const b=e.target?.closest?.('[data-buy]');if(!b||b.disabled||!run)return;const it=b.closest('.shopitem')||b.parentElement,nm=it?.querySelector('.nm'),ds=it?.querySelector('.ds')?.textContent||'';if(!nm)return;
  const n=(nm.childNodes[0]?.textContent||nm.textContent).replace(/\s*·\s*遗物\s*$/,'').trim(),a=snap();
  setTimeout(()=>{try{if(!run)return;const s=snap();if(s.cr>=a.cr)return;const D=diff(a,s,false).map(x=>x[0]).filter(t=>!t.startsWith('得到 '));show(n,ds+(D.length&&!D.every(t=>ds.replace(/\s/g,'').includes(t.replace(/\s/g,'')))?'（'+D.join('，')+'）':'')+(/生命/.test(ds)?life():''),{verb:verb(n)||'买到'})}catch(x){wlErr(x,'got105')}},0)},true);
 return {show,mark,hear}
})();
// ================= V105：完美闪避 =================
{const f=perfectDodge;perfectDodge=function(){const b=battle,was=b&&b.pdT,r=f.apply(this,arguments);if(b&&b.pdT!==was){b.pd105=b.time;tone(880,1760,.13,.07,'triangle');if(TOUCH.dev&&navigator.vibrate)try{navigator.vibrate(18)}catch(_){}}return r}}
