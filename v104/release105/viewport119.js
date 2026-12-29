// V119. All geometry is in CSS pixels. Never feed safe-area offsets or the backing
// resolution into world coordinates, knockback, targeting or enemy generation.
function measure119(){
 const v=window.visualViewport;
 const native=Math.abs((v?.scale||1)-1)<.01;
 // During a pinch or desktop zoom the two viewport coordinate systems may differ.
 const side=(inner,visible)=>Math.max(1,native&&visible>0?Math.min(inner,Math.round(visible)):inner);
 return [side(innerWidth,v?.width),side(innerHeight,v?.height)]
}
function backing119(w,h,d,q){
 return q==='low'?1:Math.min(2,d||1,Math.max(1,Math.sqrt(4000000/(w*h))))
}
function touchScale119(w,h,d){
 const dd=Math.min(2,d||1);
 return Math.max(.75,Math.min(Math.max(1,Math.floor(h*dd/300*.75*2)/2)/dd,Math.max(1,Math.floor(w/360*4)/4)))
}
function size119(force=false){
 const [w,h]=measure119(),d=window.devicePixelRatio||1,dd=backing119(w,h,d,QUAL);
 const mobile=!!TOUCH?.dev;
 const px=mobile?touchScale119(w,h,d):deskPX(clamp(Math.round(h/380),2,6));
 if(!force&&W===w&&H===h&&PX===px&&DPR===dd)return false;
 const moved=w!==W||h!==H;
 W=w;H=h;DPR=dd;PX=px;
 if(moved){
  document.documentElement.style.setProperty('--h119',h+'px');
  document.documentElement.style.setProperty('--w119',w+'px')
 }
 const size=(c,x,y)=>{if(c.width!==x)c.width=x;if(c.height!==y)c.height=y};
 size(cv,Math.round(W*DPR),Math.round(H*DPR));
 const lw=Math.ceil(W/PX),lh=Math.ceil(H/PX);
 if(force||lw!==LW||lh!==LH){
  LW=lw;LH=lh;VW=lw*WU;VH=lh*WU;
  for(const c of [lo,lit,em])size(c,lw,lh);
  size(blm,Math.ceil(lw/4),Math.ceil(lh/4))
 }
 for(const g of [LC,LT,EC,SC])g.imageSmoothingEnabled=false;
 return true
}
let requested119=false,settle119=0;
function request119(){
 if(requested119)return;
 requested119=true;
 requestAnimationFrame(()=>{
  requested119=false;
  const before=W>=H;
  resize();applyMob();insets73();
  if(TOUCH.dev&&before!==(W>=H))TOUCH.reset();
  // The selected node may no longer be in the visible half after rotation.
  const root=UI.firstElementChild;
  if(root?.classList?.contains('mp105')){
   const pane=root.querySelector('.mapscroll'),nd=pane?.querySelector('.sel,.node.cur,.join83:not([disabled])');
   if(pane&&nd){
    const box=pane.getBoundingClientRect(),r=nd.getBoundingClientRect(),top=box.top+(pane.querySelector('.maptitle')?.offsetHeight||0);
    if(r.top<top+4||r.bottom>box.bottom-14)pane.scrollTop+=r.top+r.height/2-(top+box.bottom)/2
   }
  }
  clearTimeout(settle119);
  settle119=setTimeout(()=>fitDeck105(UI.firstElementChild),90)
 })
}
function orientation119(){
 request119();
 // iOS can report the old viewport for the first frame of a rotation.
 setTimeout(request119,260)
}
function full119(){
 const d=document.documentElement;
 const enter=d.requestFullscreen||d.webkitRequestFullscreen;
 if(!enter||document.fullscreenElement||document.webkitFullscreenElement)return;
 try{Promise.resolve(enter.call(d,{navigationUI:'hide'})).then(request119,request119)}
 catch(_){request119()}
}
// Reserve a fixed corner for the pause control, then give the middle the
// remaining space between player and score. A narrow window uses a second row.
function hud119(w,h,touch,insets){
 const {l=0,t=0,r=0,b=0}=touch?insets:{},u=w-l-r;
 const tall=h>=w||u<476,small=touch||h<560||u<890;
 const L=l+(small?12:18),R=w-r-(small?10:16),Tp=t+(h<380?7:11);
 const pause=52,rx=R-pause,full=R-L;
 const bw=tall?Math.min(200,Math.round((rx-L)*.48)):Math.min(small?190:252,Math.round(full*.245));
 const rw=tall?rx-L-bw-10:Math.min(small?137:185,Math.max(76,Math.round(full*.235)-34));
 const a=L+bw+12,z=rx-rw-10;
 const cw=tall?Math.min(530,full):Math.min(small?464:640,z-a);
 const cx=tall?(R+L)/2:Math.max(a+cw/2,Math.min(z-cw/2,(R+L)/2));
 return {L,R,Tp,pause,bw,rw,cw,cx,tall,small,bh:small?16:18,big:small?1:1.28,sl:l,sr:r,st:t,sb:b}
}
// CSS and Canvas use the very same bounds for fixed, left-handed and
// follow-finger controls. The bottom row of skill icons stays between thumbs.
function pads119(w,h,insets,settings){
 const {l=0,r=0,t=0,b=0}=insets,u=w-l-r,v=h-t-b;
 const base=({s:62,l:84})[settings.size97]||73;
 const size=Math.max(52,Math.min(base,Math.floor((u-32)/3.95),Math.floor((v-94)/2.3)));
 const rise=Math.max(8,Math.min(({low:14,high:55})[settings.pad97]||30,v-size*2-78));
 const stick=Math.min(118,size+29),mid=Math.round(stick/2)+Math.max(14,Math.round(size*.28));
 const stickBottom=rise+Math.round(stick/2)+4;
 const edge=14,flash=size,steal=size-7,talent=size-8,second=edge+size+11;
 const occupied=second+steal+12,reach=mid+Math.ceil(stick/2)+12;
 const left=settings.left97?occupied:reach,right=settings.left97?reach:occupied;
 return {size,rise,stick,mid,stickBottom,edge,flash,steal,talent,second,left:l+left,right:w-r-right,
  zone:Math.max(reach,Math.min(u-occupied,Math.round(.56*u)))}
}
function controls119(){
 const p=pads119(W,H,safe73,SET);
 const styles=TC.style;
 for(const k of ['size','rise','stick','mid','stickBottom','edge','steal','talent','second','zone']){
  styles.setProperty('--'+k+'119',p[k]+'px')
 }
}
function slots119(w,h,touch,safe,settings,count,y,duo){
 if(!count)return null;
 const m=hud119(w,h,touch,safe),p=touch?pads119(w,h,safe,settings):null;
 let top=m.tall,lo=touch?p.left:18,hi=touch?p.right:w-(duo?18:177);
 if(hi-lo<Math.min(count*24,150))top=true;
 if(top){lo=m.L;hi=m.R}
 const room=hi-lo,maxSize=top?30:m.small?36:45;
 const per=Math.min(count,Math.max(1,Math.floor((room+5)/24)));
 const size=Math.min(maxSize,Math.floor((room-(per-1)*(maxSize>30?7:5))/per));
 const gap=size>30?7:5,rows=Math.ceil(count/per);
 const bottom=h-m.sb-(duo?68:14);
 return {size,gap,per,rows,lo,hi,y:top?y+10:bottom-size-(rows-1)*(size+11)}
}
