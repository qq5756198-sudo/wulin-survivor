// 同一份人物资料用于江湖名册、升级选择和独立预览。只读武功配置，不碰解锁和存档。
const Hall107=(()=>{
 const list=[
 ['xiangyu','项羽','anran','霸王掌','西楚霸王','楚','e88657','掌落敌群，伤得越重，掌力越强。','让他们围。省得我一个个找。'],
 ['mulan','花木兰','lingbo','扑朔迷离步','北魏骑将','兰','73d9cb','加快移动和冲刺，闪身后留下会爆炸的残影。','你追着红巾跑，当然追不上我。'],
 ['zhaoyun','赵子龙','xianglong','游龙十八爪','常山白袍','龙','9ecaf4','龙形爪劲穿透人群，撞开一条生路。','进去的时候我一个人，出来得带上他。'],
 ['huoqubing','霍去病','jiuyang','血气方刚','冠军侯','汉','ffb06b','增强气血，持续回血，灼伤近身的敌人。','粮草够跑几天？我问的是来回。'],
 ['libai','李白','dugu','醉仙九剑','青莲剑客','酒','89d0ef','剑弧追斩最近的敌人，练到高处能连出数剑。','你数我喝了几杯，我数你露了几处破绽。'],
 ['gongsun','公孙大娘','yunv','剑器舞','大唐剑舞','舞','f59db4','双剑随身回旋，扫过靠近的敌人。','听鼓。下一声响，你就得退了。'],
 ['wangxizhi','王羲之','liumai','永字剑气','东晋书圣','永','9ed9c9','落笔挥出数道剑气，穿过前排的敌人。','这最后一捺，给你留条退路。'],
 ['baogong','包青天','tanzhi','惊堂飞签','开封府尹','判','e7bd73','掷出令签，接连击中离自己最近的敌人。','堂下那个跪着的，站起来把话说完。'],
 ['zhangfei','张飞','hama','当阳大吼','燕人翼德','吼','ff8861','一声怒吼，气浪向四周炸开。','桥这头就我一个。来！'],
 ['lianpo','廉颇','bangfa','负荆棍法','赵国老将','赵','daba83','棍影横扫一圈，击退贴身的对手。','先把这顿饭吃完。打你用不了多久。'],
 ['caocao','曹操','xixing','借命大法','魏王孟德','魏','c4a3ea','从身边多个敌人身上抽取气血，补回自己的生命。','孤只借一口气。还不还，得看你。'],
 ['jingke','荆轲','jiuyin','黑虎掏心','易水刺客','燕','c7d0cb','越过杂兵，直取生命最多的敌人。','图还长。让他再靠近些。'],
 ['peimin','裴旻','qiankun','飞剑归鞘','大唐剑圣','鞘','9db7f3','剑鞘卷起漩涡，聚拢敌人，反甩附近的弹丸。','剑出鞘，你躲。剑回鞘，你往哪儿躲？'],
 ['damo','达摩','yiyang','一指禅','少林祖师','禅','ffca60','指劲沿直线贯穿，一指打穿整列敌人。','站我身后。这一指，收不回。'],
 ['luzhishen','鲁智深','zhemei','招安符','花和尚','义','e3a076','符纸贴住小兵，短时间内让他们转身助战。','跟洒家走，往后别欺负人。'],
 ['zsf','张三丰','taiji','太极拳','武当祖师','道','a6ccde','提升护甲，太极圈推开敌人、化去弹丸。','你既赶时间，老道送你一程。']
 ].map(([id,name,key,skill,title,seal,color,effect,line])=>({id,name,key,skill,title,seal,c:'#'+color,effect,line}));
 const byKey=Object.fromEntries(list.map(h=>[h.key,h]));
 const file=h=>'./art105/face/'+h.id+'.webp';
 function stamp(h){return '<span class="seal107" aria-hidden="true">'+h.seal+'</span>'}
 function mount(root,load,first,skillIcon){
  if(!root||root.dataset.bound107)return;root.dataset.bound107='1';
  root.classList.add('hall107');
  const d=document.createElement('dialog');d.className='folio107';d.setAttribute('aria-labelledby','masterName107');
  d.innerHTML='<div class="frame107"><div class="picture107"><img alt=""></div><div class="story107"><div class="rank107"></div><h2 id="masterName107"></h2><p class="voice107"></p><div class="rule107"></div><div class="tech107"></div><p class="eff107"></p><div class="turn107"><button type="button" aria-label="上一位">‹</button><span></span><button type="button" aria-label="下一位">›</button></div></div><button type="button" class="exit107" aria-label="关闭">×</button></div>';
  const el=s=>d.querySelector(s),btn=[],art=[];let at=0;
  const paint=i=>{
    at=(i+list.length)%list.length;const h=list[at];d.style.setProperty('--tone107',h.c);
    el('.rank107').innerHTML=stamp(h)+h.title;el('h2').textContent=h.name;const skill=el('.tech107');skill.textContent=h.skill;if(skillIcon)skill.insertAdjacentHTML('afterbegin',skillIcon(h.key));
    el('.voice107').textContent='“'+h.line+'”';el('.eff107').textContent=h.effect;
    el('.turn107 span').textContent=String(at+1).padStart(2,'0')+'　/　'+list.length;
    const large=art[at].cloneNode(false);large.alt=h.name;if(!large.src)load(large,file(h));el('.picture107').replaceChildren(large);
    if(!d.open)d.showModal()
  };
  for(const [i,h] of list.entries()){
   const b=document.createElement('button');b.type='button';b.className='master107';b.setAttribute('aria-label',h.name+' '+h.skill);b.setAttribute('aria-haspopup','dialog');b.style.setProperty('--tone107',h.c);
   b.innerHTML='<span class="mark107" aria-hidden="true">'+h.seal+'</span><img alt=""><span class="caption107">'+stamp(h)+'<strong>'+h.name+'</strong><small>'+h.skill+'</small></span>';
   const im=b.querySelector('img');load(im,file(h));art.push(im);btn.push(b);
   b.onclick=()=>paint(i);root.appendChild(b);
  }
  root.appendChild(d);
  const go=step=>paint(at+step);
  el('.exit107').onclick=()=>d.close();el('.turn107 button:first-child').onclick=()=>go(-1);el('.turn107 button:last-child').onclick=()=>go(1);
  d.onclick=e=>{if(e.target===d)d.close()};
  d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}};
  const pos=list.findIndex(h=>h.id===first);if(pos>=0)paint(pos)
 }
 return {list,byKey,mount,file,stamp}
})();
