// 纯逻辑。每一盘的初始状态都能走通。无倒计时，出错可原地再试。
const Hands116=(()=>{
 const moves=['拳','肘','掌','腿'],dirs=['北','东','南','西'];
 const rules={
  鼓:'记下鼓点，再照原样敲。可以随时重听。',影:'看清起手，按相反顺序还招。',铜:'点按拓纸，擦出连成一片的五个金印。数字代表上下左右还藏着几枚。',
  锁:'点开两张，找出三对相同的印记。',步:'从「起」走到「终」，踩完所有亮格。点脚下可以退一步。',
  锤:'下锤时让白线落在金色缺口里。手机点「落锤」，也可切换逐格瞄准。',
  秤:'从下面挑砝码，让左右一样重。再点一次可以取下。',线:'点按弯管旋转，把左边的入口连到右边的出口。',
  印:'亲手击碎这五枚印，最后一枚由你决定。',钱:'把铜钱一枚一枚放到桌上。两碗面，正好八枚。'
 };
 function create(type,rand=Math.random){
  const roll=n=>Math.floor(rand()*n),mix=x=>{for(let i=x.length-1;i>0;i--){let j=roll(i+1);[x[i],x[j]]=[x[j],x[i]]}return x};
  const near=i=>[i-3,i%3<2?i+1:-1,i+3,i%3?i-1:-1].filter(x=>x>=0&&x<9);
  const seq=n=>Array.from({length:n},(_,i)=>i);
  let a=[],path=[],seen=[],bad=[],walk=[],target=0,pair=0,peek=false,tip='',won=false,safe=0;
  let script=[],solution=[],start=0,finish=8;
  if(type==='鼓'||type==='影'){
   a=type==='鼓'?['轻','重','双']:moves;
   script=Array.from({length:4},()=>roll(a.length));if(new Set(script).size===1)script[1]=(script[0]+1)%a.length;
   solution=type==='鼓'?script.slice():script.slice().reverse();peek=true
  }else if(type==='铜'){
   path.push(roll(9));while(path.length<5){let free=[...new Set(path.flatMap(near))].filter(i=>!path.includes(i));path.push(free[roll(free.length)])}
   solution=path.slice();seen=[path[0]];a=seq(9)
  }else if(type==='锁'){
   const marks=mix(['月','山','鱼','鹤','火','雪','令','天']).slice(0,3);
   a=mix(marks.concat(marks));solution=marks.flatMap(m=>[a.indexOf(m),a.lastIndexOf(m)])
  }else if(type==='步'){
   const routes=[[0,1,2,5,8,7,4,3,6],[0,3,4,1,2,5,8,7,6],[1,2,5,4,3,6,7,8],[3,0,1,4,7,8,5,2],[0,3,6,7,4,1,2,5]];
   path=routes[roll(routes.length)].slice();if(roll(2))path.reverse();
   if(roll(2))path=path.map(i=>8-i);start=path[0];finish=path.at(-1);walk=[start];a=seq(9);solution=path.slice(1)
  }else if(type==='锤'){
   target=3+roll(5);a=seq(11);solution=[target]
  }else if(type==='秤'){
   a=mix([1+roll(2),3,4,5+roll(2),7,8+roll(3)]);solution=mix(seq(6)).slice(0,3);target=solution.reduce((n,i)=>n+a[i],0)
  }else if(type==='线'){
   // 两条镜像路线。管件按 N/E/S/W 方向位掩码旋转。
   const turn=n=>(n<<1&15)|(n>>3);
   path=roll(2)?[3,4,1,2,5]:[3,6,7,4,5];
   const dir=d=>({'-3':1,1:2,3:4,'-1':8})[d];
   a=seq(9).map(i=>{const j=path.indexOf(i);if(j<0)return [0,0,10,5][roll(4)];
    let mask=(j?dir(path[j-1]-i):8)|(j===path.length-1?2:dir(path[j+1]-i)),n=1+roll(3);
    for(let k=0;k<n;k++)mask=turn(mask);for(let k=n;k<4;k++)solution.push(i);return mask});
  }else{a=type==='印'?['昼','铁','雨','生','界']:seq(8);solution=seq(a.length)}
  const linked=()=>{const v=[];if(a[3]&8)v.push(3);
   for(let i of v)for(let d=0;d<4;d++){const n=i+[-3,1,3,-1][d];if(near(i).includes(n)&&(a[i]&(1<<d))&&(a[n]&(1<<((d+2)%4)))&&!v.includes(n))v.push(n)}
   return v
  };
  const mass=()=>seen.reduce((n,i)=>n+a[i],0);
  function tap(i){
   if(won||!Number.isInteger(i)||i<0||i>=a.length)return;
   tip='';
   if(script.length){
    if(peek)return;
    if(solution[walk.length]!==i){walk=[];peek=true;tip='偏了一拍。再看一次。';return}
    walk.push(i);won=walk.length===solution.length
   }else if(type==='铜'){
    if(path.includes(i)){if(!seen.includes(i))seen.push(i);won=seen.length===5}
    else if(!bad.includes(i)){bad.push(i);tip='纸下是空的。看金印旁的数字。'}
   }else if(type==='锁'){
    if(seen.includes(i))return;
    if(walk.length===2)walk=[];if(walk.includes(i))return;
    walk.push(i);if(walk.length===2){
     if(a[walk[0]]===a[i]){seen.push(...walk);walk=[];pair++;won=pair===3}
     else tip='两枚不同。记住它们，再翻一张。'
    }
   }else if(type==='步'){
    if(i===walk.at(-1)&&walk.length>1){walk.pop();return}
    if(!path.includes(i)||!near(walk.at(-1)).includes(i)||walk.includes(i)){tip='只走相邻的亮格。再点脚下可退回。';return}
    if(i===finish&&walk.length!==path.length-1){tip='终点要留到最后。';return}
    walk.push(i);won=i===finish
   }else if(type==='锤'){won=Math.abs(i-target)<=1;if(!won){safe++;tip='差一点。再试，或逐格瞄准。'}}
   else if(type==='秤'){if(seen.includes(i))seen.splice(seen.indexOf(i),1);else seen.push(i);won=mass()===target}
   else if(type==='线'){a[i]=(a[i]<<1&15)|(a[i]>>3);won=linked().includes(5)&&!!(a[5]&2)}
   else if(!seen.includes(i)){seen.push(i);won=seen.length===a.length}
  }
  function paint(){
   const on=type==='线'?linked():[];
   return a.map((x,i)=>{
    let label=x,lit=seen.includes(i),dim=false,cur=false,desc='';
    if(type==='铜'){label=lit?'印'+near(i).filter(j=>path.includes(j)&&!seen.includes(j)).length:bad.includes(i)?'空':'拓';dim=bad.includes(i)}
    if(type==='线'){label=({0:'·',3:'└',5:'│',6:'┌',9:'┘',10:'─',12:'┐'})[x];lit=on.includes(i);dim=!x;desc=dirs.filter((_,j)=>x&(1<<j)).join('通')}
    if(type==='步'){cur=walk.at(-1)===i;lit=walk.includes(i);dim=!path.includes(i);label=cur?'我':i===start?'起':i===finish?'终':lit?'◆':dim?'': '·'}
    if(type==='锁')label=lit||walk.includes(i)?x:'？';
    if(type==='印')label=lit?'碎':x;
    if(type==='钱')label=lit?'◉':String(i+1);
    if(type==='锤'){label='';lit=Math.abs(i-target)<=1}
    return {label,lit,dim,cur,desc}
   })
  }
  function status(){
   if(script.length)return peek?script.map(i=>a[i]).join('　·　'):walk.map(i=>a[i]).join('　')+'　◇ '.repeat(script.length-walk.length);
   if(type==='步')return '已走 '+walk.length+' / '+path.length;
   if(type==='锤')return '落在金色的三格内';
   if(type==='秤')return '左盘 '+target+' 　⚖　 右盘 '+mass();
   if(type==='锁')return '已合 '+pair+' / 3 对';
   if(type==='线')return '左中进　→　右中出';
   return (type==='印'?'已碎 ':type==='钱'?'已付 ':'已拓 ')+seen.length+' / '+solution.length
  }
  return {type,solution,tap,paint,status,rule:rules[type],get hint(){return tip},get peek(){return peek},get won(){return won},get misses(){return safe},remember(){peek=!peek;walk=[];tip=''}}
 }
 return {create,rules}
})();

