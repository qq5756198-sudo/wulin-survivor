// 禾二丫的表情与这句话、这个场合绑定，翻页和读档不会随机变脸。
const Mood118=(()=>{
 const file=m=>'./art105/npc/ey_'+m+'.png';
 const loaded=new Map();
 function image(key){
  if(!loaded.has(key)){const i=webImg();loaded.set(key,i);i.decoding='async';Art105.load(i,'./art105/'+key+'.png')}
  return loaded.get(key)
 }
 const scenes={trap:'worry',hold:'worry',trial:'worry',night:'worry',hand:'worry',saved:'smile',free:'smile',rise:'smile',shop:'smile',last:'smile',coin:'smile',no:'smile',wage:'smile'};
 const events={bento:'smile',crystalrain:'smile',a2bet:'trade',q10:'worry',q20:'calm',q30:'worry',q12:'worry',q22:'trade'};
 // 先读剧情上下文。提到晶石也可能是被人栽赃，笑话里的“花完了”也不该吓一跳。
 const cues=[
  ['worry',/自己塞进货舱|拿我们做消遣|灯怎么全灭|把小石带走|车门全锁|十二家！|虫群把我们吃|卖去开矿|带走了|你们还没看呢|没有！那箱|贵宾席……|按滴卖你|还空着一行|三份契据|收归大会|窗外那一大片/],
  ['calm',/商队完了|他爹看清了|买过我家|七号，一位|送终|还有一批|你当真一点|听懂了|撑地上|全开？|说到就得做到/],
  ['smile',/花完了。还送|到家啦|我把转播接到|零头还算|又把工具箱|送最后一趟|这次是真的|他还记得给咱们|你尽管敲|偷学的那几手|我在呢|这回肯说了/],
  ['trade',/砍的价|贵宾价|再交三年押金|熟客再减|两千九|合规|一共三千/]
 ];
 function choose(text='',scene=''){
  if(scene==='market')return 'trade';
  for(const [mode,re] of cues)if(re.test(text))return mode;
  if(/别去|别管我|快回来|受伤|抓稳|摔成|还活着吗|脸色|不见了|关起来|欺负人|救命|救我们|完了|护航舰队|押走|被扣|敌袭|被抓|死了|少了一个|去送死|船还在|怎么能这样|堵死|笼子|有东西|昨天还有我们|没跑掉|一个都没有|样本|他才九岁|你真要进去|放进来|名牌怎么|出售|赔命/.test(text))return 'worry';
  if(/出价|卖不卖|折|摊位费|出庭费|买一|打包|便宜|永久版|现结|晶石|现钱|算盘|账单/.test(text))return 'trade';
  if(/回来啦|你回来了|赢了|得救|过关|都出来|活着回来|打赢|好样的|赚了|笑|哈哈|到家|哇我|讲价|留记号|都在。|开饭|请吃|加班|听错|送一回|有人在回应|证物一|开放啦|能进四阶|货架|好消息|有办法了|挂在最显眼/.test(text))return 'smile';
  return scenes[scene]||'calm'
 }
 const face=(text,scene)=>Art105.now(file(choose(text,scene)));
 const sprite=id=>'ey_'+(events[id]||'calm');
 return {file,face,sprite,choose,image}
})();
