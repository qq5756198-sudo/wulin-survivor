// ================= V105：升级推荐（会说理由，只在选项里比，不改概率） =================
const Smart105=(()=>{
 let ctx=null;
 const have=k=>(run&&run.skills[k])||0;
 // 每门武功擅长什么：aoe 清小怪、boss 打强敌、safe 保命
 const good={xianglong:['aoe','一掌穿一排，小怪多时最好用'],dugu:['boss','贴身连斩，打强敌快'],tanzhi:['boss','远远就能打到，站位更安全'],hama:['aoe','被围住时一口气震开'],yunv:['safe','飞剑绕身，近身的先挨打'],qiankun:['safe','能把附近的敌弹挪回去'],jiuyang:['safe','一直回血，越拖越稳'],lingbo:['safe','跑得更快，更难被打中'],yiyang:['boss','能点住强敌'],liumai:['aoe','一次多道剑气，扫小怪快'],taiji:['safe','能清掉身边的敌弹'],zhemei:['aoe','让敌人替你打'],bangfa:['safe','转棒能挡敌弹'],jiuyin:['boss','连抓同一个强敌'],xixing:['safe','吸血续航'],anran:['boss','血越少打得越重'],wrench:['aoe','范围更大']};
 const lineOf=k=>{const m=typeof v62Mate==='function'&&v62Mate(k);return m||null};
 function rank(list){
  const low=run&&run.hp<S.maxHp*.45,known=Object.keys(run.skills),safeN=known.filter(k=>good[k]?.[0]==='safe').length;
  let top=null;
  list.forEach(o=>{let s=0,why='';
   if(o.t==='fuse'){s=100;why='两门都到五重了，合招只在这时候出现'}
   else if(o.t==='stat'){s=8;const w={dmg:'所有武功都加伤害',cd:'所有武功都出得更快',maxhp:low?'现在血少，正好补一口':'血更厚',area:'所有武功范围更大',crit:'更容易打出暴击',armor:'每次挨打都少掉血',speed:'更好躲',wind86:'冲刺也能打人'}[o.k];why=w||'';if(o.k==='maxhp'&&low)s=34}
   else{const lv=have(o.k),m=lineOf(o.k),g=good[o.k],max=SK[o.k].max||5;
    if(m){const pl=have(m[0]),nm=FUSE[m[1]]?.n,pn=SK[m[0]].n;
     if(lv+1>=5&&pl>=5){s=90;why='这一重练满，就能和'+pn+'合成「'+nm+'」'}
     else if(pl>=1&&lv>=1){s=46+lv*5+pl*4;why='和'+pn+'一起练到五重，合成「'+nm+'」'}
     else if(pl>=1){s=40+pl*5;why='你会'+pn+'，两门都到五重能合成「'+nm+'」'}}
    if(lv+1===max&&s<80){s=Math.max(s,64);why='练到五重，还能再挑一个变招'}
    if(!why&&lv>=1){s=22+lv*6;why=g?g[1]:'继续练深，威力涨得快'}
    if(!why){s=o.t==='new'?18-Math.max(0,known.length-5)*4:16;why=g?g[1]:'';if(g?.[0]==='safe'&&!safeN){s+=16;why='你还没有保命的武功。'+g[1]}}
    if(low&&(o.k==='jiuyang'||o.k==='xixing')){s+=18;why='现在血少，它能回血'}}
   o.s105=s;o.why=why;if(!top||s>top.s105)top=o});
  if(top&&top.s105>=20)top.rec=1;ctx=list;return list}
 return {rank,get ctx(){return ctx},done(){ctx=null}};
})();
{const f=levelChoices;levelChoices=function(){return Smart105.rank(f.apply(this,arguments))}}
