'use strict';
module.exports=ctx=>{
 const {read,here,rep}=ctx;
 const scope=(left,right,fn)=>{
  const start=ctx.js.indexOf(left),end=ctx.js.indexOf(right,start+left.length);
  if(start<0||end<0)throw Error('未找到 '+left);
  const s=ctx.js.slice(start,end),t=fn(s);
  if(s===t)throw Error('未修改 '+left);ctx.js=ctx.js.slice(0,start)+t+ctx.js.slice(end)
 };
 // ?dock=1 与开场演练共用隔离存档，不能读写玩家本地或云端进度。
 rep('const preview115=!labRoute98&&new URLSearchParams(location.search)',"const demo116=!labRoute98&&new URLSearchParams(location.search).get('dock')==='1';\nconst preview115=demo116||!labRoute98&&new URLSearchParams(location.search)");
 rep('if(preview115)startRunBase();else showTitle();','if(demo116)Voyage116.preview();else if(preview115)startRunBase();else showTitle();');
 rep('function showRoute82(){',"function showRoute82(){\n if(!Duo90.main()&&!Duo90.guest()&&!Voyage116.data().home)return Voyage116.home(showRoute82);");
 rep("const file='./seat79-'+i+'.webp';","const file=i?'./seat79-'+i+'.webp':'./art105/face/baizhou.webp';");
 for(const p of ["'./seat79-'+i+'.webp'","'./seat79-'+(i-139)+'.webp'",'`./seat79-${i}.webp`']){
  const test=p.includes('139')?'i===139':'!i';rep('Art105.now('+p+')','Art105.now('+test+"?'./art105/face/baizhou.webp':"+p+')')
 }
 rep('class="vst ${s} ${on===s?', 'class="vst ${/(?:erya|lu|baizhou)\\.webp$/.test(Art105.orig(stg[s].face))?"cast116 ":""}${s} ${on===s?');
 rep('const bonus=pool.filter(e=>e.make&&e.id!==\'master88\');',"const intro116=Voyage116.first(pool);if(intro116)return intro116;\n   const bonus=pool.filter(e=>e.make&&e.id!=='master88');");
 rep('function mapPre(a){','function mapPre(a){\n  if(Voyage116.due())return Voyage116.mail();');
 rep("const text=clue?'半张投放单对上了白袍的印记。往擂台放兽的，正是光幕教团。':ev.text;","const text=clue?'半张投放单对上了白袍的印记。往擂台放兽的，正是光幕教团。':Voyage116.lead(id,ev.text);");
 scope('function show(go=nodeDone,ev=select()){','// Short encounters',s=>s
  .replace('paintIllus(el.querySelector(\'.illus\'),id);',"paintIllus(el.querySelector('.illus'),EVP105[id]?id:ev.art||id);")
  .replace('if(o.trial)return start(o,go);','if(o.trial)return start({...o,scene116:id,index116:i},go);')
  .replace('const s=snap();o.r();','const s=snap(),reply=o.r();')
  .replace('go();if(state===\'battle\'&&battle)signal(battle,tip);else toast(tip)',"Voyage116.receipt(ev,o,i,reply,tip,go)")
  .replace(/\}\)\s*\}\s*$/,"});\n   Voyage116.offer(el,id)\n }\n\n "));
 rep("if(z.title99)Tower99.verdict(z,ok);","if(ok&&z.o.scene116)Voyage116.conclude(z.o.scene116,z.o,z.o.index116,'');\n     if(z.title99)Tower99.verdict(z,ok);");
 rep("const opts=Road113.route(a,routeK(),ev.pool).filter(o=>!o.need||o.need());","const opts=Voyage116.route(a,routeK(),ev);");
 scope('function showQEv(){','// ---------- 前后呼应',s=>s.replace('esc(ev.text)','esc(Voyage116.routeText(a,routeK(),ev))').replace('opts[i].r()));}',"opts[i].r()));Voyage116.offer(el,'q'+a+routeK());}"));
 for(const t of ['msg','m'])rep('resultPanel(dr.who,'+t+');});','resultPanel(dr.who,'+t+');});Voyage116.offer(el,dr.id);');
 rep('【系统】又飞过一个朝代。选一样，我替你记住。','梦醒之前，试试偷学一手。',2);
 rep('bindCards(el,i=>resultPanel(title,opts[i].r()));','bindCards(el,i=>resultPanel(title,opts[i].r()));Voyage116.offer(el,illus);');
 rep("if(e.code==='Escape')showRest();else k0(e);};\n  });","if(e.code==='Escape')showRest();else k0(e);};\n  });Voyage116.offer(el,'rest');");
 scope('function showBlack(){','function startAmbush(){',s=>s.replace("el.querySelector('#leave').addEventListener('click',nodeDone);","el.querySelector('#leave').addEventListener('click',nodeDone);Voyage116.offer(el,'black','black');"));
 scope('function ambushReward(b,got){','function illusX(',s=>s.replace("const ok=el.querySelector('#ok');","Voyage116.offer(el,'ambush','ambush');const ok=el.querySelector('#ok');"));
 rep("if(it.after)log.garden=f;","if(it.after)log.garden=f;\n        Voyage116.data().seats[it.id]=idx;");
 rep("for(const button of view.querySelectorAll('button[data-go]')){","if(!chosen)Voyage116.offer(view,it.id,'seat');\n      for(const button of view.querySelectorAll('button[data-go]')){");
 rep('const [scene,name,array]=Plot98[key];','const [scene,name,raw116]=Plot98[key],array=Voyage116.echo(key,raw116);');
 rep("if(!slam(v,key))next()\n  })","if(!slam(v,key))next()\n  });Voyage116.offer(v,key,'act',()=>v.querySelector('.next98').click())");
 rep('Quest88.enter(battle);Road113.enter(battle);','Quest88.enter(battle);Road113.enter(battle);Voyage116.enter(battle);');
 rep('Road113.dash(b,p);Elite114.dash(b,p);','Road113.dash(b,p);Elite114.dash(b,p);Voyage116.dash(b,p);');
 rep('Road113.settle(battle);Elite114.learn(battle);','Road113.settle(battle);Voyage116.settle(battle);Elite114.learn(battle);');
 rep('return Road113.flags()+Quest88.flags()+','return Voyage116.flags()+Road113.flags()+Quest88.flags()+');
 rep("class=\"list99\">'+Road113.flags()+","class=\"list99\">'+Voyage116.flags()+Road113.flags()+");
 // 小幅场景保持原来的战斗剪影。在剧情图上给半身立绘收边。
 rep("const im=Art105.load(webImg(),'./seat79-'+i+'.webp');","const im=Art105.load(webImg(),i?'./seat79-'+i+'.webp':'./art105/face/baizhou.webp');");
 rep("function visage79(g,im,i,t=0){", "function visage79(g,im,i,t=0){\n if(i===0&&im.naturalWidth===im.naturalHeight&&im.naturalWidth>0){Voyage116.sun(g,im,t);return}");
 rep("const h=340*z,w=h*im.naturalWidth/im.naturalHeight,q=min105(1,430*z/w);","if(k==='n'&&n==='erya'){Voyage116.warrant(g,im,x,Y,z);return}const h=340*z,w=h*im.naturalWidth/im.naturalHeight,q=min105(1,430*z/w);");
 rep("if(it.after)log.garden=f;\n        Voyage116.data().seats[it.id]=idx;", "if(it.after)log.garden=f;\n        if(!returning)Voyage116.data().seats[it.id]=idx;");
 rep("const EVP105={","const EVP105={\n sprout:'p:crate@870*3 a:7@625*.93 a:27@760*.75',kitchen:'p:brazier@855*2.5 a:7@565 a:27@700*.82',fugitive:'p:crate@840*3 a:55@680*.8',bench:'o:page@840*1.05 a:55@650*.78',lantern:'p:hull@760*2.2 p:lantern@540*3',dawn:'p:lantern@625*2 p:hull@800*2.15',");
 const boot='bootWulin().catch(window.WLStart.fail);';
 rep(boot,read(here('hands116.js'))+'\n'+read(here('voyage116.js')).replace('/*SCENES116*/{}',()=>read(here('scenes116.json')).trim())+'\n'+boot)
};

