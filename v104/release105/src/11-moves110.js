// 武功、固定合招和临时合招共用同一张图集。临时合招保留主招和副招两种标志。
const Moves110=(()=>{
 const keys=/*MOVE_KEYS110*/[],index=new Map(keys.map((k,i)=>[k,i])),im=img105('moves110');
 const file='./art105/moves110.webp',size=192;
 function combo(k){const f=FUSE[k];return f&&index.has(f.a)&&index.has(f.b)?f:null}
 function tile(g,i,x,y,w,h){
  g.drawImage(im,(i%5)*size,Math.floor(i/5)*size,size,size,x-w/2,y-h/2,w,h)
 }
 function draw(g,k,x,y,w,h,a=0){
  if(!ok105(im)||w<=0||h<=0)return false;
  const i=index.get(k),pair=i==null&&combo(k);if(i==null&&!pair)return false;
  if(a){g.save();g.translate(x,y);g.rotate(a);x=y=0}
  if(pair){
   tile(g,index.get(pair.a),x-.09*w,y-.09*h,w*.86,h*.86);
   tile(g,index.get(pair.b),x+.24*w,y+.24*h,w*.55,h*.55)
  }else tile(g,i,x,y,w,h);
  if(a)g.restore();return true
 }
 function stamp(i){return '<span aria-hidden="true" class="move110" style="background-image:url('+Art105.now(file)+');background-position:'+(i%5)*25+'% '+Math.floor(i/5)*20+'%"></span>'}
 function html(k){
  const i=index.get(k);if(i!=null)return stamp(i);
  const pair=combo(k);
  return pair?'<span class="pair110">'+stamp(index.get(pair.a))+stamp(index.get(pair.b))+'</span>':''
 }
 function match(name,v){
  const n=String(name||'').replace(/^合招\s*·\s*/,'').replace(/\s*·\s*化境$/,'').trim();
  if(v&&v.t!=='stat'&&((SK[v.k]?.n||FUSE[v.k]?.n)===n))return v.k;
  return Object.keys(SK).find(k=>SK[k].n===n)
 }
 return {html,draw,match};
})();
