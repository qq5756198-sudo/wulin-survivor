// ================= V105：第五幕的对白和前四幕同一个样子 =================
// 场景铺满，说话的人站两边，名字、身份、字框和前四幕一样；多了「上一句」和「存档退出」
const Talk105=(()=>{
 const f=n=>'./art105/face/'+n+'.webp',S=i=>'./seat79-'+i+'.webp';
 // 名字：[头像, 身份, 颜色]
 const WHO={
  历飞雨:[null,'天下第一 · 后勤杂工','#ff6a5a','R'],
  老许:[null,'长明星 · 修船工','#8ab8ff'],许照:[f('xuzhao'),'长明星 · 老许的女儿','#ffa05a'],
  赫隆:[f('helong'),'四阶 · 贵族','#ff7a5a'],同伴:[f('maizhu'),'四阶 · 贵族','#c79bff'],贵族:[f('guizu'),'四阶 · 贵族','#e0be78'],
  裁决官:[f('caijue'),'万星裁决庭','#6fd8b0'],白昼:[f('baizhou'),'五席议长 · 七阶','#fff2b0'],
  盘古:[null,'三万年前的逆天者','#d8cdb8'],心魔:[f('xinmo'),'另一个历飞雨','#c79bff'],
  帝无咎:[f('wujiu'),'天骄塔守擂者','#ffbf5a'],岳无疆:[f('wujiang'),'天骄塔守擂者','#e6d3a8'],
  阿七:[f('qihao'),'从前叫第七号','#ff7090'],
  赤曜:[S(1),'五席议长','#ff6a4a'],沧溟:[S(2),'五席议长','#6ac8ff'],万相:[S(3),'五席议长','#9aff7a'],玄穹:[S(4),'首席议长','#d8d0ff']
 };
 // 这几场人就画在场景里，不再放头像
 const HIDE={fallen:'白昼',palm:'白昼',old:'盘古',seal:'盘古',job:'老许',wage:'老许',answer:'老许'};
 function who(name,key){
  const k=castOf(name),c=k&&CAST[k],w=WHO[name]||(c?[null,c[0],c[1],c[2]]:null);if(!w)return {title:'',col:'#ffd23c'};
  let face=w[0]||(SPRITE_DATA._faces2||{})[k||name];if(face?.includes('/seat79-'))face=Art105.now(face);
  return {face:HIDE[key]===name?null:face,here:HIDE[key]===name,title:w[1],col:w[2]||'#ffd23c',side:w[3]==='R'?'R':'L'}
 }
 const html=(title,name,back)=>'<section class="sheet98 panel movie98"><div class="art98"><canvas aria-hidden="true"></canvas></div><div class="vstage"></div>'+
  '<header><button id="exit98">'+back+'</button><button id="prev98" aria-label="上一句">‹ 上一句</button></header><div class="cap105"><span>'+title+'</span><h2>'+name+'</h2></div><button id="skip98"></button>'+
  '<div class="say98" role="button" tabindex="0" aria-live="polite"><div class="vn-box"><div class="vn-name"><b></b><i></i></div><p></p></div><button class="next98" aria-label="继续">▼</button></div></section>';
 function mount(v,key,array){
  const stg={L:null,R:null},line=v.querySelector('.say98'),q=s=>line.querySelector(s),stage=v.querySelector('.vstage');let tm=null,full='';
  const stop=()=>{clearInterval(tm);tm=null};
  return {
   get busy(){return !!tm},
   finish(){stop();q('p').textContent=full},
   paint(j){
    stop();const [name,what]=array[j].split('|'),nar=name==='旁白',w=nar?{col:'#ffd23c'}:who(name,key);full=what;
    line.dataset.hero=name==='历飞雨'?'yes':'no';line.dataset.nar=nar?'yes':'no';line.style.setProperty?.('--vc',w.col);
    q('b').textContent=nar?'':name;q('i').textContent=w.title||'';
    if(w.face)stg[w.side]={face:w.face,col:w.col};
    v.dataset.first=j?'no':'yes';v.dataset.cast=!w.here&&(stg.L||stg.R)?'yes':'no';
    if(stage){stage.innerHTML=vnStage(stg,w.face?w.side:'');if(v.animate)faces76(stage,()=>!!tm)}
    q('p').textContent=what;
    if(v.animate&&!REDUCED){let n=0;q('p').textContent='';tm=setInterval(()=>{if(!line.isConnected)return stop();n+=2;q('p').textContent=what.slice(0,n);if(n>=what.length)stop()},22)}
   }}
 }
 return {html,mount,who,WHO}
})();
// ---------- 第四幕开场 ----------
const OPEN4_105=[
 {t:'旧门后面是一道往上的石阶。敲门声从最顶上传下来。两下，两下。'},
 {who:'禾二丫',t:'我爹说，这扇门焊了一百年。门那头是天骄塔，每届冠军领完奖，都要上塔顶走一趟。'},
 {who:'禾二丫',t:'上去的有，下来的，一个都没有。'},
 {who:'地球代表团长',t:'地球已经自由了。飞雨，这一趟，你可以不去。'},
 {who:'历飞雨',t:'上面有人问，换班的来了没有。'},
 {who:'小石',t:'大哥哥，他是不是……还没吃饭？'},
 {who:'历飞雨',t:'二丫，面多下一碗。我去叫他下来吃。'},
 {who:'曜衡（主持）',t:'天骄战，开打。一层一位守擂者，打到塔顶，才算天下第一。'}];
