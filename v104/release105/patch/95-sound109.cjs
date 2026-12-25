'use strict';
module.exports=({js,here,read,rep,mod})=>{
 const client=require('node:path').resolve(__dirname,'../../dist/client');
 const lengths=require('../tracks109.cjs')(client,js);
 const music=read(here('early/music109.js')).replace('/*TRACK_LENGTHS*/{}',JSON.stringify(lengths));
 rep('const webTrackRequests=new Map();',music+'\nconst webTrackRequests=new Map();');
 mod('  const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),18000);','  }).then(bytes=>{','  const task=Music109.read(id,url).then(bytes=>{');
 rep('clearTimeout(timer);webTrackRequests.delete(id)','webTrackRequests.delete(id)');
 rep('const Sound89=(()=>{',read(here('early/audio109.js'))+'\nconst Sound89=(()=>{');
 rep("if(e.code==='KeyM'){muted=!muted;toast(muted?'已静音':'已开声音');return;}",
     "if(e.code==='KeyM'){if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){Audio109.change(muted||(!SET.vol&&!SET.mus)?'open':'mute');toast(muted?'已静音':'已开声音')}return;}");
 // 同一手势只由一个入口解锁。触屏可以到 touchend / click 才进入可播放状态。
 rep("addEventListener('pointerdown',audioInit);","");
 rep("for(const ev of ['pointerdown','keydown','touchend'])addEventListener(ev,()=>wake(true),{capture:true,passive:true});",
  "for(const ev of ['pointerdown','pointerup','keydown','touchend','click'])addEventListener(ev,e=>{if(!e.target?.closest?.('[data-audio109]'))wake(true)},{capture:true,passive:true});");
 rep('if(ctx.state===\'running\')musicVol();',"if(ctx.state==='running'){musicVol();Audio109.render()}");
 rep('ctx.resume().catch(()=>{})','ctx.resume()?.catch(()=>{})');
 rep("if(s.vol==null)s.vol=.8;if(s.mus==null)s.mus=.5;",
   "for(const [k,v] of [['vol',.8],['mus',.5]])s[k]=s[k]!=null&&s[k]!==''&&Number.isFinite(+s[k])?clamp(+s[k],0,1):v;");
 // 预取只放在有音乐的前台地图，章末不用下载与当前首领无关的曲子。
 rep("if(!AC||!MUZ.ok||state!=='map')return;","if(!AC||!MUZ.ok||muted||!SET.mus||document.hidden||state!=='map'||run?.act>=4)return;");
};
