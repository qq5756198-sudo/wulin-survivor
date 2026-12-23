// ================= V105：页面组件 =================
const CN105=['零','一','二','三','四','五','六','七','八','九'];
const TONE105=[null,'#d9cdb9','#6fdcbb','#b9a6ff','#f4bd55'];
const GTONE105={C:'#c9c1b2',B:'#7fd9ac',A:'#86bdff',S:'#c3a8ff',SS:'#ffcb57',SSS:'#ff9b3d',X:'#ff6f6f'};
// 一张吊牌：打孔、斜角、平面图标、前后对比、推荐理由
cardHtml=function(o){
 const m=/class="seal ([^"]*)"[^>]*>([^<]*)</.exec(o.seal||''),src=/background-image:url\((?:&quot;|["'])?([^)"'&]+)/.exec(o.seal||''),glyph=m?m[2].trim():(/^[^<]{1,2}$/.test(o.seal||'')?o.seal:'');
 const gr=/data-gr="([A-Z]+)"/.exec(o.seal||"")?.[1]
 const lv=Smart105.ctx&&Smart105.ctx[o.i],key=lv&&lv.t!=='stat'&&lv.t!=='fuse'?lv.k:null;
 let gain=null,gg=gr;if(!o.seal){const d=String(o.desc||''),q=/^觉醒 ([^（]+)/.exec(d)||/^(\S+?) \+1 重/.exec(d),r=/获得(?:遗物)? ([^：（，]+)/.exec(d);
  if(q){const k=Object.keys(SK).find(k=>SK[k].n===q[1].trim());gain=k&&ICK[k]}
  if(!gain&&r){const k=Object.keys(RELICS).find(k=>RELICS[k].n===r[1].trim());if(k){gain=icName(RELICS[k].ic);gg=grade105(k)}}}
 let icon=(key&&ICK[key])||gain||(o.seal?null:icKw(o.name+' '+o.desc))||(glyph&&icName(glyph));
 if(glyph&&/^[宝泉]$/.test(glyph))icon=icKw(o.name)||icon;
 const parts=String(o.desc||'').split('\n'),cmp=[],notes=[],lines=[];
 for(const s of parts){let q;
  if(q=/^威力 (\d+%) → (\d+%)$/.exec(s))cmp.push(['威力',q[1],q[2]]);
  else if(q=/^威力 (\d+%)，五重 (\d+%)$/.exec(s))cmp.push(['威力',null,q[1]],['五重时',null,q[2]]);
  else if(/^【五重变招】/.test(s))notes.push('练满可再挑一个变招');
  else if(s.trim())lines.push(s)}
 let tag=o.tag||'',kind='',step='',q=/^(.+?) · (\d+)重 → (\d+)重/.exec(tag);
 if(q){kind=q[1];step=CN105[q[2]]+'重到'+CN105[q[3]]+'重'}else if(q=/^(.+?) · 新觉醒 · (.+)$/.exec(tag)){kind=q[1]+' · '+q[2];step='新武功'}else kind=tag;
 const why=(lv&&lv.why)||'',rec=!!(lv&&lv.rec);
 const pips=q&&/重$/.test(step)?`<div class="pp105">${[1,2,3,4,5].map(i=>`<i class="${i<=+/(\d+)重 →/.exec(tag)[1]?'on':i<=+/→ (\d+)重/.exec(tag)[1]?'nx':''}"></i>`).join('')}</div>`:'';
 return `<button class="tk rar${o.rar}${rec?' rec':''}${o.seal?'':' opt'}${lines.join('').length>48?' long':''}" data-i="${o.i}" style="--d:${(o.i*.05).toFixed(2)}s;--c:${gr?GTONE105[gr]:TONE105[o.rar]||TONE105[1]}"><i class="hole"></i>${rec?'<em class="rc105">推荐</em>':''}<div class="art"${gg?` data-gr="${gg}"`:""}>${src?`<img src="${src[1]}" alt="">`:icon?svg105(icon):`<b class="gl">${esc(glyph||String(o.i+1))}</b>`}</div><div class="tb"><div class="hd"><div class="name">${esc(o.name)}</div>${step?`<div class="step">${step}</div>`:''}</div>${kind?`<div class="kind">${esc(kind)}</div>`:''}${pips}<div class="desc">${lines.map(esc).join('<br>')}</div>${cmp.length?`<div class="cmp">${cmp.map(c=>`<div>${c[0]}<b>${c[1]?`<s>${c[1]}</s><i></i>`:''}${c[2]}</b></div>`).join('')}</div>`:''}${notes.length?`<div class="nt">${notes.join('　')}</div>`:''}${why?`<div class="why">${esc(why)}</div>`:o.combo&&!lv?`<div class="why">${esc(o.combo)}</div>`:''}</div></button>`};
// ---------- 场景 ----------
const Scene105={name:'title',by(el){
  const t=el.querySelector('.panel h2,.ev88 h2')?.textContent||'';
  if(state==='title'||el.querySelector('.title'))return 'title';if(el.querySelector('.panel.shop')||MUZ.scr==='shop'&&el.querySelector('.panel'))return 'shop';if(MUZ.scr==='rest')return 'rest';
  if(el.dataset.th)return el.dataset.th;if(/宝箱|遗迹/.test(t))return 'ruin';if(run)return 'act'+Math.min(5,run.act||1);return 'title'}};
const THEME105={spring:'rest',ice:'act3',caravan:'shop',gamble:'act2',altar:'act5',arena:'title',ruins:'ruin',fleet:'rest'};
{ // 菜单背景：画好的场景 + 飘屑
 const {sin,cos,max,min,PI}=Math;let cur='',prev='',t0=0;
 const cover=(im,a,t)=>{const k=max(W/im.naturalWidth,H/im.naturalHeight)*1.05,w=im.naturalWidth*k,h=im.naturalHeight*k;SC.globalAlpha=a;SC.drawImage(im,(W-w)*(.5+.32*sin(t*.055)),(H-h)*.5,w,h)};
 drawBackdrop=function(t){
  const n=Scene105.name;if(n!==cur){prev=cur;cur=n;t0=t}
  SC.setTransform(DPR,0,0,DPR,0,0);SC.globalCompositeOperation='source-over';SC.globalAlpha=1;SC.imageSmoothingEnabled=true;
  const im=img105('bg-'+cur),pi=prev&&img105('bg-'+prev),k=min(1,(t-t0)/.45);
  if(!ok105(im)||k<1){SC.fillStyle='#0c0b10';SC.fillRect(0,0,W,H);if(ok105(pi))cover(pi,1,t)}if(ok105(im))cover(im,ok105(pi)?k:1,t);SC.globalAlpha=1;
  // 篝火是活的
  if(cur==='rest'&&ok105(im)&&typeof Fx105!=='undefined'&&Fx105.ready()){const q=max(W/im.naturalWidth,H/im.naturalHeight)*1.05,w=im.naturalWidth*q,h=im.naturalHeight*q,x=(W-w)*(.5+.32*sin(t*.055))+w*250/844,y=(H-h)*.5+h*336/390,z=h*.2;SC.globalAlpha=k*.55;SC.globalCompositeOperation='lighter';SC.drawImage(lightTex('#ff8a30'),x-z*1.5,y-z*1.5,z*3,z*2.4);SC.globalCompositeOperation='source-over';SC.globalAlpha=k;for(const [dx,s,o] of [[-.2,.72,3],[.2,.66,5],[0,1,0]])Fx105.put(SC,'flame','sun',x+z*dx*1.1,y,z*.62*s,z*s*1.1,0,((t*13+o)|0)%8,.5,.95);SC.globalAlpha=1}
  const c=state==='title'||!run?'#ffb060':act105()[0];SC.fillStyle=c;SC.globalCompositeOperation='lighter';
  for(let i=0;i<30;i++){const s=.3+hash(i,7)*.7,p=(t*.05*s+hash(i,8))%1,x=((hash(i,9)*W*1.2+t*9*s)%(W*1.2))-W*.1,y=H*(1.05-p*1.1),r=1+hash(i,4)*1.8;SC.globalAlpha=sin(p*PI)*.55;SC.beginPath();SC.arc(x+7*sin(t*.8+i),y,r,0,7);SC.fill()}
  SC.globalAlpha=1;SC.globalCompositeOperation='source-over';
  if(state==='title'&&UI.querySelector('.title')){const h=img105('hero-title');if(ok105(h)){const tall=H>W,hh=tall?min(H*.44,W*.98):min(H*.97,W*.52),ww=hh*h.naturalWidth/h.naturalHeight,b=1+.006*sin(t*1.7),x=tall?W*.5-ww*.5:W-ww*.97-max(0,(W-H*2.3)*.12),y=tall?H*.16:H-hh*.965;
    SC.save();SC.fillStyle='rgba(6,4,8,.55)';SC.beginPath();SC.ellipse(x+ww*.46,y+hh*.965,ww*.46,hh*.045,0,0,7);SC.fill();SC.translate(x,y+hh);SC.scale(1,b);SC.drawImage(h,0,-hh,ww,hh);SC.restore()}}
 }}
// ---------- 每页套组件 ----------
function dress105(el,html){
 if(!el||!el.querySelector||!el.matches)return;const root=el.classList.contains('layer')?el:el.closest('.layer')||el,p=root.querySelector(':scope>.panel'),cards=p&&p.querySelector(':scope>.cards'),tks=cards?[...cards.querySelectorAll('.tk')]:[];
 Smart105.done();
 if(tks.length){
  root.classList.add('pg105');root.classList.remove('scrolly','dim');
  const hd=document.createElement('header');hd.className='hd105';while(p.firstChild&&p.firstChild!==cards)hd.appendChild(p.firstChild);p.insertBefore(hd,cards);
  const row=p.querySelector(':scope>.row');if(row)row.classList.add('ft105');
  const n=tks.length;cards.dataset.n=n;cards.style.setProperty('--n',n);
  const story=p.classList.contains('book')&&!p.classList.contains('scrollp')||hd.querySelector('canvas.illus,.portrait')||MUZ.scr==='rest';
  root.classList.add(n>5?'many':story&&n<=4?'split':'deck');
  hd.querySelector('canvas.illus')?.classList.add('il105');
  if(p.querySelector('.sysv'))root.classList.add('lvup');if(MUZ.scr==='rest')root.classList.add('rest105');
 }else if(p&&p.classList.contains('shop')){root.classList.add('pg105','shop105');root.classList.remove('scrolly','dim')}
 else if(root.querySelector(':scope>.ev88')){root.classList.add('pg105','ev105');root.classList.remove('scrolly','dim');const s=root.querySelector('.ev88');s.querySelector('canvas.illus')?.classList.add('il105')}
 else if(root.querySelector('.map'))map105(root);
 Scene105.name=Scene105.by(root)}
{const f=setUI;setUI=function(html,cls){const el=f.apply(this,arguments);try{dress105(el,html)}catch(e){wlErr(e,'dress105')}return el}}
{const f=fitPanel;fitPanel=function(el){requestAnimationFrame(()=>{if(!el||!el.isConnected||el.classList?.contains('pg105'))return;f(el)})}}
// 奇遇插图：背景交给场景图，这里只画人
paintIllus=function(cv,id){if(!cv)return;id=String(id||'x');const th=evTheme(id),root=cv.closest('.layer'),n=THEME105[th]||(run?'act'+Math.min(5,run.act||1):'act1');if(root){root.dataset.th=n;Scene105.name=n}
 cv.classList?.add('who105');cv.width=1000;cv.height=440;const g=cv.getContext('2d');g.imageSmoothingEnabled=true;const Y=424;
 const shadow=(x,w)=>{g.fillStyle='rgba(6,4,8,.5)';g.beginPath();g.ellipse(x,Y,w,w*.16,0,0,7);g.fill()};
 const hero=x=>{shadow(x,110);Hero76.paint(g,x,Y,330,false,.6,0,0,0,-1,0)};
 const put=(k,x,s=1)=>{const a=Art74.idOf({sk:k});if(a==null)return;const z=(a<50?230:a<108?320:360)*s;shadow(x,z*.3);try{Art74.paint(g,a,x,Y,z,true,.8,0,0,0,0,0,0,0)}catch(e){/* 图还没到：先只留影子 */}};
 const map={yanjia:['ch5'],wanxiang:['m_eye'],mushroom:['m_fung'],treasure:null,ambush:['m_mouse','m_racoon'],gamble:['m_racoon'],seer:['m_wisp'],duel:['r_ting'],miner:['m_mole'],refugee:['m_rlz']};
 hero(250);let foe=map[id];if(foe===undefined){let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;foe=th==='caravan'?['m_racoon']:[EV_NPC[h%EV_NPC.length]]}
 if(foe)foe.forEach((k,i)=>put(k,700+i*170-(foe.length-1)*60,foe.length>1?.85:1));
 else if(ok105(img105('bg-ruin'))){const ic=icCanvas('open-treasure-chest','gold');if(ic){shadow(700,110);g.drawImage(ic.cv,590,Y-196,210,210)}}};
// ---------- 标题 ----------
{const f=showTitle;showTitle=function(){const r=f.apply(this,arguments);try{title105()}catch(e){wlErr(e,'title105')}return r}}
function title105(){const el=UI.querySelector('.title');if(!el||!el.matches||el.dataset.d105)return;el.dataset.d105=1;const row=el.querySelector('.row');if(!row)return;Scene105.name='title';
 UI.firstElementChild.classList.add('tl105');const go=el.querySelector('#go'),main=document.createElement('div'),sub=document.createElement('div'),tools=document.createElement('div');main.className='main105';sub.className='sub105';tools.className='tool105';
 const IC={meta:'swap-bag',life:'scroll-unfurled',cdx:'open-book',gallery74:'evil-minion',book77:'compass',records97:'notebook',set:'spanner',fs:'extra-time'},SH={meta:'遗物',life:'生平',cdx:'名册',gallery74:'图鉴',book77:'航行簿',records97:'武学',set:'设置',fs:'全屏'};
 for(const b of [...row.children]){if(b===go){main.appendChild(b);continue}if(/^(re\d|duoOpen90)$/.test(b.id)||!IC[b.id]){b.id==='duoOpen90'?sub.appendChild(b):sub.prepend(b);continue}
  const full=b.textContent.trim(),num=(/· (.+)$/.exec(full)||[])[1];b.classList.add('ti105');b.title=full;b.setAttribute('aria-label',full);b.innerHTML=svg105(IC[b.id])+'<span>'+SH[b.id]+'</span>'+(num&&num!=='0'?'<small>'+esc(num)+'</small>':'');tools.appendChild(b)}
 row.replaceWith(main);main.after(sub);el.appendChild(tools);el.querySelector('.stampbox')?.remove();
 const h=el.querySelector('.help');if(h&&bestGet().floor)h.remove()}
