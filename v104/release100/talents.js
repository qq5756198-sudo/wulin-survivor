// The fifth act has its own encounter controllers. Keep signature abilities out
// of the roll/steal pool. Their presence and end states come from the actual
// controller, never from the artwork (several late enemies share a base rig).
const FoeTalents102=(()=>{
 const roles={
  '精英':['精英','#75e7ff','#124659'],
  '联战':['精英','#75e7ff','#124659'],
  '异种':['异种','#a9e4c8','#21443f'],
  '首领':['BOSS','#ffe28a','#62411e'],
  '宿敌':['宿敌','#ff9bb8','#622441']
 };
 // Each record corresponds to an active rule in Chapter98. Some objectives
 // suppress a shield, others end an attack. Neither can be rolled or stolen.
 const native={
  gun:[
   ['炮台联防','四座炮台齐射。只要还有炮台，赫隆的生命就不会低于 35%。','摧毁四座炮台。',z=>!z.lock],
   ['主炮贯穿','主炮沿直线开火。','亮线出现后侧移。']
  ],
  court:[
   ['三重枷锁','枷锁使裁决官的生命无法降到 35% 以下。','冲刺穿过三道金锁。',z=>!z.lock],
   ['围审','先炸脚下，再炸周围五处，下一招突刺。','先躲开中心，再穿过外圈缺口。']
  ],
  cages:[
   ['牢门禁制','牢门未开尽时，典狱长至少保留 35% 生命。','冲刺破锁，获救者会帮你作战。',z=>!z.lock],
   ['围捕','五次爆炸围住你，再沿直线突进。','从空隙穿出，横向躲开突进。']
  ],
  archive:[
   ['藏页护体','金页散落期间，篡史人至少保留 35% 生命。','拾取三张金页。',z=>!z.lock],
   ['三道刻痕','三束光线向前散开。','移到两束光线之间。']
  ],
  hold:[
   ['压城','只有在青圈中托住城，神钉的生命才会下降。','在圈内累计坚持 12 秒。'],
   ['追身钉','连续轰击你脚下，间隔追加斜向光束。','在青圈内小步移动。']
  ],
  convoy:[
   ['交叉炮火','两道炮火垂直交叉。','沿斜角移开。'],
   ['齐射','同时射出五发扇形炮弹。','拉开距离，穿过弹隙。']
  ],
  guards:[
   ['连刺','连续两次直线突刺。','横移躲过第一刺，给第二刺留出空间。'],
   ['封路','以扇形弹幕掩护脚下的爆炸。','先离开红圈，再穿过弹隙。']
  ],
  white:[
   ['日轮','尚未被偷走的太阳会朝你发射光弹。','留出走位空间，等光弹靠拢后再闪。',z=>z.stolen===7||z.phase===3],
   ['回溯','第二阶段每隔 8.5 秒按剩余太阳数量回血，最多回到 68%。','靠近金色太阳发动偷天换日。全部偷走后回溯失效。',z=>z.stolen===7],
   ['护日','回溯期间受到的伤害降低 46%。','偷走七颗太阳。',z=>z.stolen===7],
   ['连拳','第三阶段连续两次突进，随后震地。','两次侧闪后，离开脚下的红圈。']
  ],
  shadow:[
   ['仿武','心魔会模仿你三重及以上的武功。','观察起手，避开扇形和近身范围。'],
   ['追影','轰击你刚才的位置，第二阶段起还会追击当前位置。','别沿原路折返。']
  ]
 };
 function bind(b,e){
  const z=b.a98;
  e.innate102=native[z.key].map(([n,d,br,off],i)=>({
   id:'chapter-'+z.key+'-'+i,n,d,br,off:off?()=>off(z):null
  }));
 }
 const list=e=>e.innate102||e.tal||[];
 const info=k=>typeof k==='string'?TAL[k]:k;
 const labelFor=(b,e)=>Field89.identity(b,e);
 const descriptor=(b,e)=>roles[labelFor(b,e)[0]]||roles['精英'];
 function stateOf(b,e,k){
  if(typeof k!=='string')return k.off?.()?'已破':'';
  if(e._v68u?.[k])return '已用';
  if(e.tBroke?.[k])return b.v57seal?.some(s=>s.e===e&&s.t===k&&s.until>b.time)?'封印':'已破';
  return ''
 }
 // Keep grade colors unchanged for seals and in the detail column. Names
 // get their own high-contrast tints, including neighbors of the same tier.
 const accents=['#ffda78','#70e7ff','#ff95b8','#88f3be','#cbb0ff','#ffa87b','#a0c3ff','#f4ef89','#ec9cf9','#70eee0','#ffa2a0','#c1ec92'];
 const tones=new Map(),cache=new WeakMap();
 function tone(id){
  if(tones.has(id))return tones.get(id);
  let x=0;
  for(const c of id)x=(Math.imul(x,31)+c.charCodeAt(0))>>>0;
  return x%accents.length
 }
 // The common four-act high tier pool has a predictable, readable color order.
 'crown85 edge85 tide85 shell85 star85 cross85 waves85 fan85 iron85 force85 foot85 range85 guard85 wrath85 free85 pulse85 fork85 quake85 fall85 trail85'.split(' ').forEach((k,i)=>tones.set(k,i));
 // Avoid collisions even when an elite and a rival are on screen together.
 // Duplicate keys keep one tint for the entire fight, including pause/resume.
 const sessions=new WeakMap();
 function colorOf(k,ordinal){
  const id=typeof k==='string'?k:k.id;
  const owner=battle||cache;
  if(!sessions.has(owner))sessions.set(owner,{keys:new Map(),used:new Set()});
  const {keys,used}=sessions.get(owner);
  if(keys.has(id))return keys.get(id);
  let n=typeof k==='string'?tone(k):ordinal;
  while(used.size<accents.length&&used.has(n%accents.length))n++;
  const ix=n%accents.length;
  const color=used.size<accents.length?accents[ix]:'hsl('+Math.round((keys.size-12)*137.508+23)%360+',92%,79%)';
  used.add(ix);keys.set(id,color);return color
 }
 function palette(e){
  const keys=list(e),prev=cache.get(e);
  if(prev&&prev.src===keys&&keys.length===prev.items.length&&prev.items.every((p,i)=>p.key===keys[i]))return prev;
  const items=[];
  for(const key of keys){
   const entry=info(key);if(!entry)continue;
   items.push({key,entry,color:colorOf(key,items.length)})
  }
  const packed={src:keys,items};cache.set(e,packed);return packed
 }
 const kind=e=>e.innate102?'专属天赋':'天赋';
 const pad=b=>b.clash87?17:0;
 // One stationary line per bar. Never rotate labels. Only fit whole names.
 function layout(b,foes,T,h,small){
  const rows=[],step=small?17:19;
  let top=T;
  for(const e of foes){
   const skills=list(e).length>0,head=top+h+(b.clash87?.e===e?pad(b):0);
   const r={y:top,y0:head+2,step:skills?step:0,e};
   rows.push(r);top=head+(skills?step+6:8)
  }
  return rows
 }
 function paint(g,b,bar,i,tag,name,val,hpW,fs,tint,ink){
  const {x0:x,width:w,h}=bar,row=bar.rows[i],{e,y,y0,step}=row;
  const [role,accent,ground]=roles[tag]||roles['精英'];
  const size=fs===12?11:12,tall=h/2+y,tab=role==='BOSS'?size*2.84:size*2.55;
  g.fillStyle=ground;g.fillRect(x+1,y+1,tab-1,h-2);
  g.fillStyle=accent;g.fillRect(x+1,y+1,2,h-2);
  ink(g,role,x+tab/2+1,tall,size,accent,'center',tab-5);
  ink(g,name,x+tab+4,tall,fs,tint,'left',w-hpW-tab-7);
  ink(g,val,x+w-4,tall,fs,'#fffce3','right',hpW-4);
  if(!step)return;
  const packed=palette(e),items=packed.items;
  if(!items.length)return;
  const title=kind(e)+' '+items.length;
  const left=Math.round(x),right=Math.floor(x+w),mid=y0+step/2;
  g.font='600 '+size+'px system-ui,"Microsoft YaHei",sans-serif';
  g.textAlign='left';g.textBaseline='middle';
  if(packed.w!==w||packed.size!==size){
   const measure=t=>Math.ceil(g.measureText(t).width);
   const lead=measure(title)+12,more=measure('+'+items.length)+10;
   let count=0,next=lead;
   for(const p of items){
    const span=measure(p.entry.n);
    const reserve=count===items.length-1?5:more;
    if(count&&next+span+reserve>w-1)break;
    p.dx=next;p.span=Math.min(span,Math.floor(w-next-reserve-1));
    if(p.span<8)break;
    next+=p.span+10;count++
   }
   Object.assign(packed,{w,size,count,lead})
  }
  const {count,lead}=packed;
  g.fillStyle='rgba(11,9,23,.84)';g.fillRect(left,y0,right-left,step);
  g.fillStyle=accent;g.fillText(title,left+4,mid,lead-8);
  const sep=dx=>{g.fillStyle='#756e86';g.fillRect(left+dx-5,y0+5,1,step-10)};
  for(let j=0;j<count;j++){
   const p=items[j],off=stateOf(b,e,p.key);
   sep(p.dx);g.fillStyle=off?'#aaa5b4':p.color;
   g.fillText(p.entry.n,left+p.dx,mid,p.span);
   if(off)g.fillRect(left+p.dx,Math.round(mid),p.span,1)
  }
  if(count<items.length){
   g.textAlign='right';g.fillStyle=accent;g.fillText('+'+(items.length-count),right-4,mid);
  }
 }
 let focus=null;
 function details(b){
  const targets=[...new Set([b.boss,b.elite,b.champ,b.rival,b.open78,b.a84?.e])].filter(e=>e&&!e.dead&&e.hp>0&&b.enemies.includes(e)&&list(e).length);
  if(focus)targets.sort((a,d)=>Number(d===focus)-Number(a===focus));
  return targets.map(e=>{
   const [role,accent]=descriptor(b,e),who=labelFor(b,e)[1],items=palette(e).items;
   return '<details class="fTalent102" style="--role:'+accent+'"'+(focus===e?' open':'')+'><summary><b>'+role+' · '+esc(who)+'</b>　'+kind(e)+' × '+items.length+'　<span>效果与破法</span></summary><div>'+
    items.map(({key,entry:p,color})=>{
     const off=stateOf(b,e,key),rank=p.t||'专属';
     const badge=p.t?TCOL[p.t][0]:accent;
     return '<article><div><em style="color:'+badge+'">'+rank+'</em><strong style="color:'+(off?'#aaa5b4':color)+'">'+esc(p.n)+'</strong>'+(off?' · '+off:'')+'</div><p>'+esc(p.d)+(p.br?'<span>破法　'+esc(p.br)+'</span>':'')+'</p></article>'
    }).join('')+'</div></details>'
  }).join('')
 }
 // Tapping the label pauses through the existing menu. The playfield and
 // combat buttons retain their original pointer and keyboard handlers.
 function hit(b,x,y){
  const bar=b?.bars89;
  if(!bar?.rows||x<bar.x0||x>bar.x0+bar.width)return;
  return bar.rows.find(r=>r.step&&y>=r.y0-1&&y<r.y0+r.step+3&&!r.e.dead&&r.e.hp>0)?.e
 }
 addEventListener('pointerdown',ev=>{
  if(ev.button>0||!tcBattleActive()||tcControlHit(ev)||!battle.bars89?.rows)return;
  const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;
  const e=hit(battle,(ev.clientX-r.left)*W/r.width,(ev.clientY-r.top)*H/r.height);
  if(!e)return;
  ev.stopPropagation();ev.preventDefault();
  focus=e;try{showPause()}finally{focus=null}
 },true);
 return {bind,layout,paint,details,hit,palette,stateOf}
})();
