// ================= V105：画面保险 =================
// 手机切到后台或显存紧张时，会悄悄把画布内容清空。隔一会儿抽查一个点，丢了就重画。
const Safe105=(()=>{
 let eye=null,seed=null,next=0,bad=0,flatTill=0,wipes=0,lostPlanes=0;
 const S={stale:false};
 const g1=()=>{if(!eye){const c=layerCanvas(2,2);eye=c.getContext('2d',{willReadFrequently:true})}return eye};
 // 某块画布的 (x,y) 上还有没有颜色
 const seen=(c,x,y)=>{const g=g1();if(!g)return true;g.clearRect(0,0,2,2);g.drawImage(c,x,y,1,1,0,0,1,1);return g.getImageData(0,0,1,1).data[3]>60};
 // 太小的画布不进显存，测不出来，所以用 300 见方
 const plant=()=>{seed=layerCanvas(300,300);const g=seed.getContext('2d');if(g){g.fillStyle='#fff';g.fillRect(0,0,300,300)}};
 // 缓存全丢了：图标、特效、地面都清掉，下一帧从原图重画
 function flush(){wipes++;try{Hud105.flush();Fx105.clear();Ground105.flush();Rig103.flush();Perf85.reset();S.stale=true}catch(e){wlErr(e,'safe105')}}
 // 每 1.2 秒一次；切回游戏时马上查
 S.probe=(plane,hd)=>{const now=performance.now();if(now<next)return;next=now+1200;
  try{
   if(!seed)plant();else if(!seen(seed,1,1)){plant();flush()}
   // 在人物层角上点一个点，读回来看在不在
   hd.save();hd.setTransform(1,0,0,1,0,0);hd.globalCompositeOperation='source-over';hd.globalAlpha=1;hd.clearRect(0,0,3,3);hd.fillStyle='#fff';hd.fillRect(0,0,3,3);
   const ok=plane.width>0&&seen(plane,1,1);hd.clearRect(0,0,3,3);hd.restore();
   if(ok){bad=0;return}
   lostPlanes++;S.stale=true;next=now+250;if(++bad>=2){flatTill=now+20000;bad=0}
  }catch(e){wlErr(e,'safe105');S.stale=true;if(++bad>=2){flatTill=performance.now()+20000;bad=0}}};
 // 人物层连着两次不能用：先直接画在底层，20 秒后再试
 S.flat=plane=>flatTill>0&&(performance.now()<flatTill||(flatTill=0,S.stale=true,false));
 const calm=()=>{const g=LC;if(!g)return;try{for(let i=0;i<6;i++)g.restore();const c=g.canvas,w=c.width/LW,h=c.height/LH;g.sharp105?g.setTransform(1,0,0,1,0,0):g.setTransform(w,0,0,h,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none'}catch(_){}};
 S.broke=(e,who)=>{calm();wlErr(e,'draw105-'+who)};
 S.one=(who,fn)=>{try{fn()}catch(e){S.broke(e,who)}};
 S.state=()=>({wipes,lostPlanes,flat:flatTill>0});
 const soon=()=>{next=0};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)soon()});addEventListener('pageshow',soon);addEventListener('focus',soon);
 return S
})();
