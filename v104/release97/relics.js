// Companion to Vault86. The loan never enters the permanent collection.
const Relics97=(()=>{
  const key='wlxcz_relics97', kite=6, screens=new WeakMap(), battles=new WeakMap();
  let requested=false;
  const stories=[
    ['卖鞋的老伯','你出远门那晚，我把最后一个炭火盆拆了。瞧，火种就藏在这两只鞋底下。'],
    ['禾二丫','我问船上谁吃过你的饭，想凑钱给你补个钵。飞雨，你猜怎么着？整条船的人都举了手。'],
    ['住在檐下的姑娘','老屋拆了，我把燕窝搬到新家。这根羽毛，第二年春天它自己给我送回来了。'],
    ['老船医','上回药喝到一半，你就躺下了。我换了小点的葫芦，答应我，这回要喝完。'],
    ['擂台边的记分员','他们叫我把地球那一分擦掉。我跟他们吵哑了嗓子，就拿这块木头一直敲。'],
    ['小石','线是我自己剪的。你走得这么远，它总得飞得比我放手那天高吧？'],
    ['守潭人','我娘把两半玉佩都扔进了潭里。三十年后，水底一声脆响，它们居然撞到一起了。'],
    ['禾二丫','怎么又缝反了？左手那只给我，右手那只你戴。咱俩这么握着，正好。'],
    ['矿工老胡','这枚铜钱以前挂在井口。下井拿一枚，回来还一枚。今天我替你守在这儿。'],
    ['铸剑师','我爹教了我五招，最后一招总不肯教。直到昨天我把剑收回去，他才说，成了。'],
    ['小鼓手','师父倒下的时候，我急得敲错了拍子。他倒好，一骨碌爬起来，先纠正我的手。'],
    ['卸货班长','我女儿说，出门要报平安。我不识字，她就做了这副扣子，每晚捂热一头就行。'],
    ['禾星邮差','那封信上只写着赶紧回家。我追着雷一路跑，进门时，爹还认得我。'],
    ['山脚下的石匠','你看，这上头少了一角。那是我家灶台，山飞起来那天，我正好在煮面。'],
    ['养蛊婆婆','敲一下，是饿了。敲两下，是外头有坏人。你怎么抖了？我说的是鼎里的小家伙。'],
    ['补伞的阿婆','这几个洞别补。我跟老头子说好了，隔着伞能看见哪颗星，咱们就在哪儿碰头。'],
    ['折纸的小姑娘','师傅，你往后站一点。我给它画了两只大脚，推你一把，它自己也站得稳。'],
    ['守棋摊的老人','欠我一盘棋的人回来了，头发全白了。可他还记得那颗黑子该放在哪儿。'],
    ['历飞雨','照镜子的时候，左边那人还在笑，右边那个却在抹眼睛。我一回头，屋里又只剩我一个。'],
    ['刻钱师傅','每次出发，他都要来刻个名字。第九枚他没来拿，换了个人，让我刻上平安。'],
    ['小书记员','他们让我写地球弃权。我说写错字得重抄，硬是拖到了你上台那一刻。'],
    ['老船医','你总爱说没事。我把镜子往前拨了五秒，给你瞧瞧刚才的脸色。'],
    ['温室管理员','火灭了，我以为那池莲花全完了。第二天有人敲门，说船上有热水洗澡了。'],
    ['修轮子的匠人','五个徒弟，一人做好一块。谁都不肯让谁。我把轮子一转，他们倒都笑了。'],
    ['禾二丫','半枚印就把甲板压弯了。你别忙着找另外半枚，先帮我把船修好。'],
    ['报时员','我把最后一粒沙留在了上头。我儿子还没跑过终点，我答应过他，等他到了再收摊。'],
    ['抄书人','每个守过城门的人都在这儿签过名。拿不动剑的奶奶，也把绣花针按在了纸上。'],
    ['远航船长','舷窗外头已经找不到故乡了。可每次揭开壶盖，我还能听见码头上有人喊我回家。'],
    ['传令兵','我追了那道雷三条街。它非往你脚底下钻。我算看明白了，它等你带路呢。'],
    ['地球观众','那晚楼里一片黑，我家那盏灯也灭了。后来我在你身后看见它，灯罩上还贴着我画的小鱼。']
  ];
  // Every relic has one partner. Three slots allow one pair and a free choice.
  const pairs=[
    [1,6,'火鸢过巷','冲刺落地时，纸鸢线两头各爆开一团火。'],
    [2,4,'百家开席','每击败 10 人，铜钵再响一声，击退近敌并回复 2% 生命。'],
    [3,10,'燕归匣','每次飞羽出手，剑匣多藏一剑。匣满时立即放一剑追敌。'],
    [5,11,'满堂惊','战鼓一响，先对最强的敌人补一记重锤，震晕周围敌人。'],
    [7,13,'踏雪惊雷','追雷履放电时，额外在脚下爆开冰环，短暂冻住近敌。'],
    [8,16,'满伞星','照夜伞每挡下 3 枚敌弹，再射出 3 枚追敌星芒。'],
    [9,20,'留三钱','碎钱续命时立刻补满护身钱，并以五枚金钱反击。'],
    [12,19,'两地同心','冲刺起步时，影客追击同心扣连着的敌人。只连一人时打两次。'],
    [14,25,'劈山开道','悬山落地时，沿十字方向再劈两道裂痕。'],
    [15,23,'莲火渡蛊','火莲开放时，所有中蛊的敌人脚下同时燃起一团火。'],
    [17,22,'纸上回春','纸偶替你挡下一击时，古镜再替你回复 4% 生命。'],
    [18,26,'先手半步','落下黑子时，剩余冲刺冷却减半。'],
    [21,27,'笔下飞剑','判官笔点名后，三柄天剑依次追斩被点名的敌人。'],
    [24,29,'五雷齐至','五行每转满一轮，雷电便从五个方向合击最强的敌人。'],
    [28,30,'照亮归途','黑洞开启时，多点亮两盏灯，另有两道灯火从洞口飞出追敌。']
  ];
  const partner=id=>pairs.find(([a,b])=>a===id||b===id);
  const activePair=ids=>pairs.find(([a,b])=>ids.includes(a)&&ids.includes(b));
  const name=id=>Vault86.entries[id-1].name;
  const ids=a=>Array.isArray(a)?Array.from(new Set(a.filter(i=>Number.isInteger(i)&&i>0&&i<=30))).slice(0,3):[];
  const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
  function read(){
    let raw=null,available=true;
    try{raw=JSON.parse(localStorage.getItem(key)||'{}')}catch(_){available=false}
    const v=raw&&typeof raw==='object'?raw:{}, stats={};
    for(let i=1;i<=30;i++){
      const a=v.stats?.[i];if(!a)continue;
      stats[i]={outings:number(a.outings),highest:number(a.highest),clean:number(a.clean),combos:number(a.combos),last:number(a.last)};
    }
    return {available,used:v.used===true,sets:[0,1,2].map(i=>ids(v.sets?.[i])),stats};
  }
  function save({available,used,sets,stats}){
    if(!available)return false;
    try{localStorage.setItem(key,JSON.stringify({used,sets,stats}));return true}catch(_){return false}
  }
  function eligible(m,d){
    return d.available&&!d.used&&!m._storageUnavailable&&m.rep===0&&!m.vault86.owned.length&&!m.vault86.gear.length;
  }
  function attach(r){
    const requestedNow=requested;requested=false;
    if(!r||!requestedNow||r.gear86?.length)return;
    const d=read();
    if(!eligible(Vault86.read(),d))return;
    d.used=true;
    if(save(d)){r.gear86=[kite];r.kite97=true}
    else if(typeof toast==='function')toast('无法保存试用记录，已保留你的试用机会。');
  }
  function start(b){
    let memo=battles.get(b);
    if(memo)return memo;
    const worn=ids(run.gear86);
    memo={worn,pair:activePair(worn),count:0,done:false,ten:0,walk:0,turn:0};
    battles.set(b,memo);
    return memo;
  }
  // Record each battle once. Runs saved and continued from the same starting
  // timestamp remain one outing. Zero-damage uses the game's no-hit condition.
  function record(b,cleared){
    if(!run||!b||!run.gear86?.length||b.trial88)return;
    const m=start(b);if(m.done)return;m.done=true;
    const d=read(), stamp=number(run.start)||number(run.st61?.t0);
    for(const id of m.worn){
      const stat=d.stats[id]||{outings:0,highest:0,clean:0,combos:0,last:0};
      if(!stat.last||stat.last!==stamp){stat.outings++;stat.last=stamp}
      if(cleared){
        stat.highest=Math.max(stat.highest,number(b.floor));
        if(b.lastHurtT==null)stat.clean++;
      }
      if(m.pair&&(id===m.pair[0]||id===m.pair[1]))stat.combos+=m.count;
      d.stats[id]=stat;
    }
    save(d);
  }
  function finish(b){record(b,true)}
  function end(){if(battle)record(battle,!!battle.won)}

  // Executed after the ordinary effects, before Charms86 drains its queue.
  // Use the same VFX pool, enemy eligibility, damage scaling and hit guards.
  function update(b,dt,h){
    if(!h||!b||b!==battle||!run||!run.gear86||run.gear86.length<2||
       state!=='battle'||b.paused||b.dead||b.won||b.trial88||dt<=0)return;
    const m=start(b);if(m.done||!m.pair)return;
    const {s,p,t,just,land,fx,beam,burst,hit,cut,fireAt,queue,freeze,live,target,pullStar,polar,segment}=h;
    const gold='#ffd374',cinder='#ff9663',white='#d6f3ff',ice='#86daff',jade='#8df1ca',iris='#c4acff';
    let count=0;
    switch(m.pair[0]){
      case 1:
        if(land&&s.from){
          burst(s.from,94,.9,cinder,40);burst(p,94,.9,gold,40);count=1;
        }
        break;
      case 2:{
        const n=Math.floor(b.kills/10);
        if(n>m.ten){
          m.ten=n;healPct(.02);burst(p,172,1.15,jade,260);count=1;
        }
        break;
      }
      case 3:
        if(s.feather&&m.feather!==s.feather){
          m.feather=s.feather;
          if(s.blade>=5)fireAt(p,1,1.7,white);else s.blade++;
          fx('star',polar(p,-1.57,72),jade,13,.32);count=1;
        }
        break;
      case 5:
        if(s.drum&&s.drum!==m.drum){
          m.drum=s.drum;const e=target();
          if(e){pullStar(e,cinder,2);count=1}
        }
        break;
      case 7:
        if(m.walk>s.walk){burst(p,144,1.2,ice,0,e=>freeze(e,.7));count=1}
        m.walk=s.walk;
        break;
      case 8:{
        if(m.umbrella!==s.umbrella){m.umbrella=s.umbrella;m.triples=0}
        if(s.umbrella>t){
          const n=Math.floor(s.blocked/3);
          count=Math.max(0,n-(m.triples||0));m.triples=n;
          if(count)fireAt(p,count*3,.8,ice,.065);
        }
        break;
      }
      case 9:
        if(s.life&&!m.revived){
          m.revived=true;s.coin=3;fireAt(p,5,1.45,gold);
          fx('ring',p,gold,116,.42);count=1;
        }
        break;
      case 12:
        if(just&&s.pair&&s.pair.ends>t){
          const {a,b:other}=s.pair;
          if(live(a)||live(other)){
            count=1;
            for(const [e,side] of [[a,-1],[other,1]]){
              if(!live(e))continue;
              const o={x:p.x+side*57,y:p.y-35};
              beam(o,e,iris,3);hit(e,1.36,o,34);
            }
          }
        }
        break;
      case 14:{
        const z=s.zones.find(o=>o.type==='mount'&&o.t===t);
        if(z){
          const cross=a=>segment(polar(z,a,-258),polar(z,a,258),21,1.54,gold);
          queue(Math.max(0,z.end-t),()=>{cross(0);cross(Math.PI/2)});
          count=1;
        }
        break;
      }
      case 15:
        if(s.zones.some(z=>z.type==='lotus'&&z.t===t)){
          const foes=new Set((s.venom||[]).map(v=>v.e).filter(live));
          if(foes.size){for(const e of foes)burst(e,96,1.35,cinder,35);count=1}
        }
        break;
      case 17:
        if(s.zones.some(z=>z.type==='doll'&&z.t===t)){
          healPct(.04);fx('ring',p,jade,100,.46);count=1;
        }
        break;
      case 18:
        if(land&&s.stone){
          p.dashCd=Math.max(0,p.dashCd*.5);
          fx('ring',s.stone,white,56,.32);count=1;
        }
        break;
      case 21:
        if(s.mark&&s.mark.until!==m.until&&live(s.mark.e)){
          const e=s.mark.e;m.until=s.mark.until;
          for(const delay of [.22,.57,.92])queue(delay,()=>{if(live(e))cut(e,gold,1.12)});
          count=1;
        }
        break;
      case 24:{
        const n=Math.floor(s.turn/5);
        if(n>m.turn){
          const e=target();m.turn=n;
          if(e){
            for(let i=0;i<5;i++)beam(polar(e,i*Math.PI*.4+t,115),e,ice,3);
            hit(e,3.4);fx('star',e,white,30,.36);count=1;
          }
        }
        break;
      }
      case 28:{
        const z=s.zones.find(o=>o.type==='void'&&o.t===t);
        if(z){
          s.lights=Math.min(5,s.lights+2);fireAt(z,2,1.55,gold);
          fx('ring',z,gold,74,.47);count=1;
        }
        break;
      }
    }
    m.count+=count;
  }

  function ensureStyles(){
    if(document.getElementById('relicStyle97'))return;
    const css=document.createElement('style');css.id='relicStyle97';
    css.textContent=`
#ui .v86head .r97open,#ui .r97sheet button,#ui .v86actions .r97try{border:1px solid #917853;color:#ffdf9b;background:#292334;min-height:42px;padding:8px 15px;font-size:16px}
#ui .v86head .r97open{padding-inline:19px}
#ui .v86head .r97active{border-color:#75d7b2;color:#9defd1}
#ui .v86load .r97try{border:1px dashed #79cba9;background:#142826;color:#a3f8d8;line-height:1.35;padding:3px;flex-direction:column;gap:0}
#ui .v86load .r97try[aria-pressed=true]{border-style:solid}
#ui .v86load .r97try small{font-size:12px;color:#c6dacc}
#ui .v86dialog .r97line{margin:9px 0 15px;text-align:left;line-height:1.55;font-size:15px;color:#dcd4e9}
#ui .r97line .r97by{color:var(--ink);font-weight:600}
#ui .r97meters{margin:12px 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:8px 0;border-block:1px solid #ffffff24;text-align:center;font-variant-numeric:tabular-nums}
#ui .r97meters span{line-height:1.4;font-size:13px;color:#cdc2d7}
#ui .r97meters b{display:block;color:#ffe3b0;font-size:18px}
#ui .r97extra{background:#252039;border-radius:6px;padding:9px 12px;font-size:14px}
#ui .r97extra b{color:#bcebd6;font-size:15px;display:block;margin-bottom:3px}
#ui .r97sheet{--ink:#e7c284}
#ui .v86dialog.r97panel{padding:0 18px 16px;width:min(680px,100%);max-height:100%;text-align:left;overscroll-behavior:contain;scrollbar-width:thin;touch-action:pan-y;scrollbar-color:#927848 #151426}
#ui .r97panel header{display:flex;align-items:center;justify-content:space-between;gap:10px;position:sticky;top:0;z-index:2;background:#1a172b;padding:10px 0;border-bottom:1px solid #ffe7bc33}
#ui .r97panel h3{font-size:24px;margin:0}
#ui .r97panel .r97sub{margin:12px 0;color:#d8d0e1;font-size:15px;line-height:1.48}
#ui .r97panel .r97sub b{display:block;color:#ffda8a;margin-bottom:4px}
#ui .r97slot{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;margin:8px 0;padding:10px 12px;background:#211e34;border-radius:6px}
#ui .r97slot>div{font-size:15px;line-height:1.5;color:#e9e4ec}
#ui .r97slot b{display:block;font-size:14px;color:#ffcf8c}
#ui .r97slot button{padding:7px 12px;min-width:60px}
#ui .r97slot button:last-of-type:enabled{background:#ecc279;color:#241823}
#ui .r97slot button:disabled{border-color:#696177;color:#b8abca}
#ui .r97say{min-height:22px;font-size:14px;line-height:1.5;color:#a3f8d8}
#ui .r97panel h4{font:700 21px/1.35 KaiTi,serif;color:#ffe4b0;letter-spacing:.06em;margin:14px 0 8px}
#ui .r97sets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#ui .r97sets section{padding:12px;background:#211e34;border-radius:7px;border:1px solid #4e4460;font-size:14px;line-height:1.52;color:#c7bfd5}
#ui .r97sets section.r97active{background:#192a2a;border-color:#6ddab1}
#ui .r97sets section b{display:flex;justify-content:space-between;color:#ffdda6;font-size:17px}
#ui .r97sets section b small{font-weight:400;font-size:13px;color:#b5a7ca}
#ui .r97sets section strong{display:block;font-weight:500;color:#f3ebff;margin:4px 0}
#ui .r97sets section .r97has,#ui .r97sets section.r97active small{color:#90edbf}
@media(max-width:590px){
#ui .v86head{gap:7px}#ui .v86head h2{font-size:23px;letter-spacing:.06em}#ui .v86head .v86back,#ui .v86head .r97open{min-height:42px;font-size:14px;padding:7px 11px;white-space:nowrap;flex:none}
#ui .v86dialog.r97panel{padding:0 10px 12px}#ui .r97sets{grid-template-columns:1fr}
#ui .r97slot{padding:8px;gap:5px}#ui .r97slot button{font-size:14px;min-width:48px;padding:6px}
#ui .r97slot>div{font-size:14px}#ui .r97panel h3{font-size:21px}
#ui .v86head .v86wallet{flex:none}
#ui .r97meters span{font-size:12px}
}
@media(max-width:370px){#ui .v86head .v86kicker{letter-spacing:0}#ui .v86head .v86wallet span{display:none}#ui .v86head .v86wallet strong{font-size:18px}#ui .v86head h2{font-size:21px}#ui .v86head .v86back,#ui .v86head .r97open{padding-inline:7px}}
@media(max-height:535px) and (orientation:landscape){#ui .v86head .r97open{min-height:34px;padding:5px 12px}#ui .r97panel header{padding:5px 0}#ui .r97panel h3{font-size:22px}#ui .r97panel header button{padding:4px 12px;min-height:35px}#ui .v86dialog .r97line{font-size:14px;margin-block:5px}#ui .r97meters{padding:4px 0;margin:6px 0}}
`;
    document.head.appendChild(css);
  }

  function kitLabel(gear){
    const pair=activePair(gear);
    return gear.length?gear.map(name).join('、')+(pair?' · '+pair[2]:''):'未携带遗物';
  }
  function openBook(root,paint){
    if(root.querySelector('.v86shade'))return;
    const previous=uiKey,trigger=root.querySelector('.r97open'),modal=document.createElement('div');
    modal.className='v86shade r97sheet';
    for(const child of root.children)child.inert=true;
    root.append(modal);
    const {gear,owned}=Vault86.read().vault86;
    const has=id=>owned.includes(id);
    let overwrite=-1;
    function close(refresh=false){
      uiKey=previous;modal.remove();
      for(const child of root.children)child.inert=false;
      if(refresh)paint();
      (refresh?root.querySelector('.r97open'):trigger)?.focus({preventScroll:true});
    }
    function render(message='',refocus=null){
      const d=read();
      const cards=pairs.slice().sort((x,y)=>rank(y)-rank(x));
      function rank([a,b]){
        return (gear.includes(a)&&gear.includes(b)?20:0)+(has(a)?5:0)+(has(b)?5:0)+(gear.includes(a)?1:0)+(gear.includes(b)?1:0);
      }
      const unlocked=cards.filter(([a,b])=>has(a)&&has(b)).length;
      modal.innerHTML=`<div class="v86dialog r97panel" role="dialog" aria-modal="true" aria-label="遗物搭配簿" tabindex="-1">
        <header><h3>遗物搭配簿</h3><button type="button" data-r97="close">返回</button></header>
        <div class="r97sub"><b>当前搭配 · ${kitLabel(gear)}</b>最多保存三套。装配只替换携带栏，不消耗声望。试用遗物无法保存。</div>
        ${d.sets.map((list,i)=>{
          const valid=list.length&&list.every(has),same=gear.join(',')===list.join(',');
          return `<div class="r97slot"><div><b>预设 ${'一二三'[i]}</b>${list.length?kitLabel(list):'尚未保存'}</div>
            <button type="button" data-r97="save" data-place="${i}" ${gear.length&&!same&&d.available?'':'disabled'}>${overwrite===i?'确认替换':list.length?'替换':'保存'}</button>
            <button type="button" data-r97="use" data-place="${i}" ${valid&&!same?'':'disabled'}>${valid&&same?'已装配':'装配'}</button></div>`
        }).join('')}
        <div role="status" aria-live="polite" class="r97say">${message||(d.available?'选择两件对应遗物即可触发联招，第三格自由搭配。':'暂时无法读取搭配簿。请检查存档空间。')}</div>
        <h4>遗物联招 · 已集齐 ${unlocked}/15</h4>
        <div class="r97sets">${cards.map(([a,b,n,desc])=>{
          const ready=gear.includes(a)&&gear.includes(b),both=has(a)&&has(b);
          return `<section class="${ready?'r97active':''}"><b>${n}<small>${ready?'已激活':both?'已集齐':has(a)||has(b)?'还差一件':'未集齐'}</small></b>
            <strong><span class="${has(a)?'r97has':''}">${name(a)}</span> ＋ <span class="${has(b)?'r97has':''}">${name(b)}</span></strong>${desc}</section>`;
        }).join('')}</div></div>`;
      const focus=(refocus===null?null:modal.querySelector('[data-r97=save][data-place="'+refocus+'"]:enabled'))||modal.querySelector('[data-r97=close]');
      focus.focus({preventScroll:true});
    }
    modal.onclick=e=>{
      e.stopPropagation();
      const button=e.target.closest('button');
      if(e.target===modal||button?.dataset.r97==='close')return close();
      if(!button||button.disabled)return;
      const slot=Number(button.dataset.place);
      if(!Number.isInteger(slot)||slot<0||slot>2)return;
      const d=read(),m=Vault86.read(),v=m.vault86;
      const notify=txt=>{modal.querySelector('.r97say').textContent=txt};
      if(!d.available||m._storageUnavailable)return notify('存档不可用，未更换遗物。');
      if(button.dataset.r97==='save'){
        if(!gear.length||!gear.every(id=>v.owned.includes(id)))return notify('请先携带已收藏的遗物。');
        if(d.sets[slot].length&&overwrite!==slot){
          overwrite=slot;return render('再次点击确认替换，原预设将被当前搭配覆盖。',slot);
        }
        overwrite=-1;d.sets[slot]=gear.slice();
        return render(save(d)?'已保存到预设'+('一二三'[slot])+'。':'保存失败，原有预设已保留。');
      }
      if(button.dataset.r97==='use'){
        const next=d.sets[slot];
        if(!next.length||!next.every(id=>v.owned.includes(id)))return notify('还没有集齐这套搭配，原装备已保留。');
        v.gear=next.slice();
        try{localStorage.setItem('wlxcz_meta',JSON.stringify(m))}catch(_){return notify('更换失败，原装备已保留。')}
        close(true);
        const label=root.querySelector('.v86info [role=status]');
        if(label)label.textContent='已装配预设'+('一二三'[slot])+' · '+kitLabel(next);
      }
    };
    uiKey=e=>{
      if(e.code==='Escape'){e.preventDefault();close();return}
      if(e.code==='Tab'){
        const nodes=Array.from(modal.querySelectorAll('button:enabled'));
        if(e.shiftKey&&e.target===nodes[0]){e.preventDefault();nodes.at(-1)?.focus()}
        else if(!e.shiftKey&&e.target===nodes.at(-1)){e.preventDefault();nodes[0]?.focus()}
        return;
      }
      if(e.code==='Space'||e.code==='Enter')press77(e,null);
    };
    render();
  }


  function mount(root,choose,paint){
    ensureStyles();
    const m=Vault86.read(),d=read(),gear=m.vault86.gear;
    const config=screens.get(root)||{loan:false};
    config.offered=choose&&eligible(m,d);
    if(!config.offered)config.loan=false;
    screens.set(root,config);
    requested=false;
    const header=root.querySelector('.v86head'),back=header?.querySelector('.v86back'),pair=activePair(gear);
    if(!header||!back||header.querySelector('.r97open'))return;
    const book=document.createElement('button');
    book.type='button';book.className='r97open'+(pair?' r97active':'');book.textContent='搭配簿';
    book.setAttribute('aria-label','搭配簿，三套预设和十五种联招');
    book.onclick=e=>{e.stopPropagation();openBook(root,paint)};
    back.before(book);
    const notice=root.querySelector('.v86info [role=status]');
    if(pair&&notice)notice.textContent='已激活联招 · '+pair[2]+'　打开搭配簿查看效果。';
    if(!config.offered)return;
    const first=root.querySelector('.v86load>div'),depart=root.querySelector('.v86load [data-act=go]');
    if(!first||!depart)return;
    const loan=document.createElement('button');
    loan.type='button';loan.className='r97try';
    loan.setAttribute('aria-pressed',String(config.loan));
    loan.setAttribute('aria-label',config.loan?'取消试用断线纸鸢':'免费试用断线纸鸢一局');
    loan.innerHTML=config.loan?'断线纸鸢<small>试用 · 点此取下</small>':'免费试用<small>断线纸鸢 · 一局</small>';
    loan.onclick=e=>{
      e.stopPropagation();config.loan=!config.loan;paint();
      root.querySelector('.v86load .r97try')?.focus({preventScroll:true});
    };
    first.replaceWith(loan);
    const badge=root.querySelector('.v86item[data-id="6"] .v86name small');
    if(badge)badge.textContent=config.loan?'本局试用':'首局可试';
    if(config.loan){
      root.querySelector('.v86info b').textContent='携带 1/3';
      depart.setAttribute('aria-label','确认启程，试用断线纸鸢');
    }
    if(notice)notice.textContent=config.loan?'冲刺拉线，割伤并减速穿过的敌人。':'禾二丫借你一只纸鸢。选中后仅本局生效。';
    depart.addEventListener('click',()=>{requested=config.loan&&config.offered},{once:true});
  }
  function detail(modal,r){
    const root=modal.closest('.v86shell'),config=screens.get(root),quote=modal.querySelector('blockquote');
    if(!quote||modal.querySelector('.v86swaps')||!stories[r.id-1])return;
    ensureStyles();
    const [speaker,speech]=stories[r.id-1];
    const d=read(),a=d.stats[r.id]||{},[x,y,title,desc]=partner(r.id),other=x===r.id?y:x;
    const {owned,gear}=Vault86.read().vault86;
    const link=gear.includes(x)&&gear.includes(y)?'已激活':owned.includes(other)?'搭档已藏':'搭档未藏';
    const line=document.createElement('div');line.className='r97line';
    line.innerHTML=`<span class="r97by">${speaker}</span>　“${speech}”
      <div class="r97meters" aria-label="使用记录">
        <span>上阵局数<b>${a.outings||0}</b></span>
        <span>最高过关<b>${a.highest?a.highest+' 层':'—'}</b></span>
        <span>无伤过关<b>${a.clean||0}</b></span>
        <span>联招次数<b>${a.combos||0}</b></span>
      </div>
      <div class="r97extra"><b>${title} · ${name(other)}（${link}）</b>${desc}</div>`;
    quote.replaceWith(line);
    if(config?.offered&&r.id===kite){
      const actions=modal.querySelector('.v86actions'),button=document.createElement('button');
      button.type='button';button.className='r97try';button.textContent=config.loan?'取消试用':'免费试用一局';
      button.onclick=e=>{
        e.stopPropagation();config.loan=!config.loan;
        modal.querySelector('[data-act=close]')?.click();
      };
      actions?.prepend(button);
    }
  }
  return {mount,detail,attach,update,finish,end};
})();

