'use strict';
// V115 开场共用一套文案。旧版的初次入场记录不妨碍更新后第一次看到新序章。
const assert=require('node:assert/strict');
module.exports=ctx=>{
 const {read,here,rep}=ctx,lines=JSON.parse(read(here('prologue115.json')));
 assert.equal(lines.length,15);
 for(const l of lines)assert(l.who&&l.t.length<=32&&ctx.packs['intro'+l.art].includes('art105/intro115/'+l.art+'.webp'),l.art);
 const prolog=ctx.js.match(/const PROLOGUE=\[[\s\S]+?\];/)[0];
 assert(prolog.includes('清尾货')&&prolog.includes('替补，看着点小石'));
 rep(prolog,'const PROLOGUE='+JSON.stringify(lines,null,1)+';');
 rep('const vault98=labMode98?(()=>{',
   "const preview115=!labRoute98&&new URLSearchParams(location.search).get('intro')==='1';\nconst vault98=labMode98||preview115?(()=>{");
 rep("const m=new Map([['wlxcz_best',JSON.stringify({routes:[0,1,2],act3:1})]]);",
   "const m=new Map(preview115?[]:[['wlxcz_best',JSON.stringify({routes:[0,1,2],act3:1})]]);");
 rep("const available=()=>!labMode98&&inside()","const available=()=>!preview115&&!labMode98&&inside()");
 rep('showTitle();\n  requestAnimationFrame(frame);',
     'if(Prologue115.ready())Prologue115.warm(0);\n  if(preview115)startRunBase();else showTitle();\n  requestAnimationFrame(frame);');
 rep('const introDone=read77().intro78,c=cicGet();','const introDone=read77().intro115,c=cicGet();');
 rep('dialog(PROLOGUE,()=>{patch77({intro78:true});showMap()});','Prologue115.begin();');
 rep('if(floor===1)return go();','if(floor===1)return Prologue115.finish(go);');
 // 画卷接替旧的定时动画。沿用原战斗初始化、无敌时间和三阵生成，移除旧对白及其全局跳过监听。
 const intro=ctx.js.match(/const opening78=\(\(\)=>\{[\s\S]*?return \{start,step,scene,shout,release\};\s*\}\)\(\);/)[0];
 const block=(from,to)=>{
   const a=intro.indexOf(from),b=intro.indexOf(to,a+1);
   assert(a>=0&&b>a,from);return intro.slice(a,b)
 };
 const setup=block('function start(){','b.scene78={t:0')+block('b.hp0=b.hpMin=run.hp;','function release(b)').trimEnd().slice(0,-1);
 const enter=block("b.scene78=null;state='battle';","function step(b,now)");
 rep(intro,'const opening78=(()=>{\n const {min}=Math;\n '+setup+enter+'return {start};\n})();');
 rep('if(battle.scene78)opening78.step(battle,now);\n      else if(state===\'battle\'&&!battle.paused){',"if(state==='battle'&&!battle.paused){");
 rep('if(b.scene78){\n    EC.setTransform(1,0,0,1,0,0);EC.clearRect(0,0,LW,LH);pemClear();composite(false);\n    opening78.scene(b);return;\n  }','');
 rep("if(i===0)say(b,'裂锋','开虫笼！让这杂工先喂饱它们。',2.65,'#ff976a');","// 第一阵立即交给玩家。");
 rep('bootWulin().catch(window.WLStart.fail);',read(here('prologue115.js'))+'\nbootWulin().catch(window.WLStart.fail);');
};

