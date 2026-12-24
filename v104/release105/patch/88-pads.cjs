'use strict';
// 右下角三个按钮一直都在；点怪物的天赋条或怪物本身，打开它的天赋清单
module.exports=({rep})=>{
 rep(" holdBtn(q,null,tUse);"," holdBtn(q,null,()=>tUse());");
 rep("if(!T||!battle){q.classList.add('no');return;}q.classList.remove('no');","if(!T||!battle){q.classList.add('no');q.classList.remove('rdy','on105','go105');q.style.setProperty('--k','0%');q.style.setProperty('--qc','#8d8496');return;}q.classList.remove('no');q.classList.toggle('on105',T.k==='p'&&!!battle.tOn);q.classList.toggle('go105',T.k==='p'?!battle.tOn:(run.tch||0)>=TNEED[T.t]);");
 rep("if(t)put(mob73tal,t.k==='p'?(b.tOn?'已开启':'开启'):(run.tch||0)>=TNEED[t.t]?'就绪':(run.tch||0)+'/'+TNEED[t.t]);","put(mob73tal,!t?'没有':t.k==='p'?(b.tOn?'已开启':'开启'):(run.tch||0)>=TNEED[t.t]?'就绪':Math.floor(run.tch||0)+'/'+TNEED[t.t]);");
 rep("q.style.setProperty('--qc',TCOL[T.t][0]);","q.style.setProperty('--qc',T.t==='C'?'#e9d9b4':TCOL[T.t][0]);");
 rep("k>=1?'换日！':n>=need&&wait>0?wait+'秒':n?n+'/'+need:'偷天换日'","k>=1?'就绪':n>=need&&wait>0?wait+'秒':n+'/'+need");
 // 天赋条：手指点得着的范围放大到整条血条；打开的是清单，不是整个暂停菜单
 rep("&&r.step&&y>=r.y0-1&&y<r.y0+r.step+3&&!r.e.dead","&&r.step&&(r.h0==null?y>=r.y0-1&&y<r.y0+r.step+3:y>=r.h0&&y<r.h1)&&!r.e.dead");
 rep("focus=e;try{showPause()}finally{focus=null}","Foe105.open(e)");
};
