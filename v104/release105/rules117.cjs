'use strict';
module.exports=ctx=>{
 const {read,here,rep}=ctx;
 const replaceSection=(start,end,content)=>{
  const a=ctx.js.indexOf(start),b=ctx.js.indexOf(end,a+start.length);
  if(a<0||b<0)throw Error('场景段落未找到 '+start);
  ctx.js=ctx.js.slice(0,a)+content+ctx.js.slice(b)
 };
 replaceSection(" Perf85.ground=(sc,x,y,w,h)=>{const ready=ok105(A)"," const rs=Perf85.reset;",`
 function view117(b,x,y,w,h){
  const p=Land117.here(b),im=Stage120.sheet(p),c=b.a84?.c;
  const key=Stage120.mode+':'+p.id+':'+(c?.hi||'')+(c?.lo||'')+'-'+Number(ok105(im))+'-'+Number(ok105(tile(p.tile)))+'-'+Number(ok105(A));
  const items=cached(key,x,y,w,h,(g,a,d,u,v)=>Stage120.paint(g,p,a,d,u,v,c));
  Stage120.live(LC,b,p);return items
 }
 Perf85.ground=(sc,x,y,w,h)=>view117(battle,x,y,w,h);
`);
 replaceSection("function stage(LCg,b){const s=b.a84,c=s.c,k=(run&&run.act===5)?'temple':'tower';"," // 刻纹圆台：","function stage(LCg,b){view117(b,CX,CY,LW,LH);return true}\n");
 replaceSection('function shrSpawn(){','const STELE_BUFF=',"function shrSpawn(){if(battle)Land117.install(battle)}\n");
 rep("const demo116=!labRoute98&&new URLSearchParams(location.search).get('dock')==='1';","const landDemo117=!labRoute98&&new URLSearchParams(location.search).has('land');\nconst demo116=!landDemo117&&!labRoute98&&new URLSearchParams(location.search).get('dock')==='1';");
 rep("const preview115=demo116||!labRoute98","const preview115=landDemo117||demo116||!labRoute98");
 rep("if(demo116)Voyage116.preview();else if(preview115)startRunBase();else showTitle();","if(landDemo117)Land117.gallery();else if(demo116)Voyage116.preview();else if(preview115)startRunBase();else showTitle();");
 rep("function showTitle(){","function showTitle(){if(landDemo117)return Land117.gallery();");
 rep("function gameOver(){","function gameOver(){if(landDemo117)return Land117.back();");
 rep("function endBattle(){Road113","function endBattle(){if(landDemo117)return Land117.back();Road113");
 rep("function map(){\n  clearTransient();battle=null;state='map';NF=9;","function map(){\n  if(landDemo117&&(run.a98.i===0&&run.a98.j>1||run.a98.i===8&&run.a98.j>10))return Land117.back();\n  clearTransient();battle=null;state='map';NF=9;");
 rep("return {map,resume,entry,record,lab,fail,reward,codex,talk,tasks,current}","return {map,resume,entry,record,lab,fail,reward,codex,talk,tasks,current,fieldKit117:testBuild,fieldRun117:make}");

 rep("drawDust(t);drawFog();if(b.team83)","if(b.team83)");
 // V120 uses the original tile atlas and actual actors in all three previews.
 rep("return {prop,fill,stage,dais,sigil,gem,tile,softTex,has:k=>!!M[k]","return {prop,fill,mood,stage,dais,sigil,gem,tile,softTex,has:k=>!!M[k]");
 rep("fill(g,sc.tile,CX-LW/2,CY-LH/2,LW,LH);mood(sc,g,CX,CY,LW,LH);","fill(g,sc.tile,CX-LW/2,CY-LH/2,LW,LH);mood(sc,g,CX,CY,LW,LH);if(sc.polish120)Stage120.traces(g,sc,LW/2-CX,LH/2-CY);");
 rep("[[52,sc.small,.105,0],[130,sc.big,.42,77]]","[[52,sc.small,sc.polish120?.077:.105,0],[130,sc.big,sc.polish120?.32:.42,77]]");
 rep("out.sort((a,b)=>a.y-b.y);for(const d of out)prop(g,d.type,d.x,d.y,d.s,d.flip,!/^(goo|ggoo|wpool|vent|fire)$/.test(d.type));","out.sort((a,b)=>a.y-b.y);\n  for(const d of out){\n   if(sc.polish120)g.globalAlpha=d.w*d.h>1400?.83:.94;\n   prop(g,d.type,d.x,d.y,d.s,d.flip,!/^(goo|ggoo|wpool|vent|fire)$/.test(d.type))\n  }\n  g.globalAlpha=1;");
 rep("for(const d of deco){sceneGlow(d,t);","for(const d of deco){if(!Stage120.visible(d))continue;sceneGlow(d,REDUCED?0:t);");
 rep("for(const d of deco){sceneLight(d,t);","for(const d of deco){if(!Stage120.visible(d))continue;sceneLight(d,REDUCED?0:t);");
 rep("if(b.team83)Team83.beam(b);drawEliteAura();","Stage120.air(b,t);if(b.team83)Team83.beam(b);drawEliteAura();");
 rep("const ph=(t*1.2+k*.27+d.seed*.13)%1;","const ph=((t*1.2+k*.27+d.seed*.13)%1+1)%1;");
 rep("const b=battle,th=floorTheme(b);AMBIENT=th.amb;LC.fillStyle=th.tint;","const b=battle,th=Stage120.tint(Land117.here(b),b.kind==='elite');AMBIENT=th.amb;LC.fillStyle=th.tint;");
 rep("Quest88.enter(battle);Road113.enter(battle);Voyage116.enter(battle);","Quest88.enter(battle);Road113.enter(battle);Voyage116.enter(battle);Land117.warm(battle);");
 rep("if(!b||b.won)return;if(!b.a84&&!b.team83&&!b.shr&&b.kind!=='boss'&&b.time>2.5)shrSpawn();","if(!b||b.won||b.dead||b.paused||state!=='battle')return;if(!b.a84&&!b.team83&&!b.trial88&&!b.shr&&b.kind!=='boss'&&b.time>1.2)shrSpawn();");
 rep("try{updShr(dt);}catch(e)","try{updShr(dt);if(battle)Land117.after(battle)}catch(e)");
 rep("else if(o.k==='cluster'){if(d<50){","else if(o.k==='cluster'){if(Land117.active(b,o,50)){");
 rep("else if(o.k==='scroll'){if(d<44){","else if(o.k==='scroll'){if(Land117.active(b,o,44)){");
 rep("else if(o.k==='beacon'){if(d<50){","else if(o.k==='beacon'){if(Land117.active(b,o,50)){");
 rep("o.uses--;if(window.qInc)qInc('trap');for(let i=0;i<3;i++)setTimeout(()=>{if(battle===b&&!b.won)shrRing(o,120+i*70,i);},i*380);","o.uses--;qInc('trap');Land117.planBurst(o);");
 rep("e.x-o.x,e.y-o.y,260);shake(5);sfx('boom');}","e.x-o.x,e.y-o.y,260);sfx('boom');}");
 rep("这段留着，明天我们全队跟着练。','【禾星】大哥嫌怪少！'],3);shake(8);","这段留着，明天我们全队跟着练。','【禾星】大哥嫌怪少！'],3);");
 rep("生命`,'#ff6a6a');shake(6);}}}","生命`,'#ff6a6a');}}}");
 rep("f.k==='bell'&&near(f)&&p.dashT>0","f.k==='bell'&&Land117.active(b,f,60)");
 rep("const s1=n,s2=tip||hint,z1=m?15:16,z2=13;","const [s1,s2]=Land117.label(o,n,tip||hint,tip),z1=m?14:15,z2=12;");
 rep("if(i==null)return;const s=OBJ105.s","if(i==null||Land117.tool(g,k,x,y,size,a))return;const s=OBJ105.s");
 rep("if(!done&&n>0)range(LC,q","Land117.rim(LC,o,q.x,q.y);if(!done&&n>0)range(LC,q");
 rep("if(b.shr)qInc('shr',b.shr.filter(o=>o.done).length+(b.shr89?.done?1:0));","if(b.shr&&b.lit117!=null)qInc('shr',1);");
 rep("碰一下：立刻引来一大群敌人，这场打赢多拿 60 晶石","冲刺点燃，引来一群敌人，打赢多拿 60 晶石");
 rep("捡了才知道：多半能让一门武功 +1 重，也可能走火入魔","冲刺翻卷，可能升招或损失 15% 生命");
 rep("碰一下拿一把晶石，但会惊动周围的虫子","冲刺采晶，拿到晶石也会惊动虫群");
 rep("btn.onclick=()=>{nd.dataset.ok=1;nd.click()}","Land117.mapLook(pk,nd,k,late);btn.onclick=()=>{nd.dataset.ok=1;nd.click()}");
 rep("b.onclick=()=>(gate||join).click()","Land117.mapLook(pk,null,'elite',false,c.act);b.onclick=()=>(gate||join).click()");
 rep("Actors100.face(v.querySelector('canvas'),id);return v","Land117.sceneNode(v.querySelector('.prep100'),Land117.places[35+id]);Actors100.face(v.querySelector('canvas'),id);return v");
 rep("SceneArt98.draw(g,w,h,scene,t/1000);","if(!Land117.cinematic(g,w,h,scene,key))SceneArt98.draw(g,w,h,scene,t/1000);");
 rep("if(Prologue115.ready())Prologue115.warm(0);","if(Prologue115.ready())Prologue115.warm(0);if(!landDemo117&&!labRoute98&&!demo116)Stage120.warm(Land117.places[0]);");
 const boot='bootWulin().catch(window.WLStart.fail);';
 rep(boot,read(here('floor118.js'))+'\n'+read(here('stage120.js'))+'\n'+read(here('land117.js')).replace('/*LAND117*/[]',()=>read(here('places117.json')).trim())+'\n'+boot)
};
