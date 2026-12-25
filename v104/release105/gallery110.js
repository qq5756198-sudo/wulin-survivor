// 独立图谱只读取发布时的武功目录，不访问存档。
const renderSkill111=(()=>{
 const moves=/*MOVE_DATA110*/[],host=document.querySelector('.inkpage110');
 const src=self.WLP105?.moves?.['art105/moves110.webp'];
 const img=src?'data:image/webp;base64,'+src:'./art105/moves110.webp';
 // 同一份图片只设置一次，方便手机浏览器复用。
 document.documentElement.style.setProperty('--atlas110','url("'+img+'")');
 for(const [i,[key,name]] of moves.entries()){
  const a=document.createElement('article'),icon=document.createElement('span'),n=document.createElement('strong'),m=document.createElement('small');
  const combo=key.startsWith('f_');
  icon.className='move110';icon.style.backgroundImage='var(--atlas110)';icon.style.backgroundPosition=(i%5)*25+'% '+Math.floor(i/5)*20+'%';
  n.textContent=name;m.textContent=Hall107.byKey[key]?.name||(combo?'合招':'历飞雨');
  if(combo)a.className='combo110';
  a.append(icon,n,m);host.append(a)
 }
 return k=>{
  const i=moves.findIndex(m=>m[0]===k);
  return i<0?'':'<span aria-hidden="true" class="move110" style="background-image:var(--atlas110);background-position:'+i%5*25+'% '+Math.floor(i/5)*20+'%"></span>'
 }
})();
