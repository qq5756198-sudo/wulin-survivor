'use strict';
// V127：谁的武功都写清楚、图标像它自己、怪物会配合着压你。血量、伤害、价格、存档和剧情沿用 V126。
module.exports=(js,mind)=>{
 const one=(a,b)=>{const n=js.split(a).length-1;if(n!==1)throw Error('V127 锚点出现 '+n+' 次：'+a.slice(0,96));js=js.replace(a,()=>b)};
 one('window.__wl={version:126,patch:0','window.__wl={version:127,patch:0');
 one('JSON.stringify({version:126,at:p.t})','JSON.stringify({version:127,at:p.t})');
 one('<span>V126</span>','<span>V127</span>');
 one('图标：主体来自 Game-icons.net 的 Lorc、Delapouite、Skoll 等十五位作者（CC BY 3.0），由本作铸成鎏金浮雕；','图标：withicons、微软 Fluent Emoji（MIT）和 Game-icons.net 的 Lorc、Delapouite、Skoll 等八位作者（CC BY 3.0），由本作重新上色、拼合；');
 one('武林幸存者　／　V126','武林幸存者　／　V127');one('武林幸存者　·　V126</small>','武林幸存者　·　V127</small>');
 // —— 人名 ——
 // 行囊、暂停：武功名后面跟着人名
 one('<div class="in"><span>${esc(s.n)}</span><span class="pips">','<div class="in"><span>${esc(s.n)}${Who127.tag(k)}</span><span class="pips">');
 // 名册：遇见过的武功写人名，合招写两个人
 one("<small>${ok?esc(s.from||''):(s.fuse?'合璧绝学':'未遇见')}</small>","${ok&&Who127.of(k).length?Who127.tag(k):'<small>'+(ok?esc(s.from||''):s.fuse?'合璧绝学':'未遇见')+'</small>'}");
 // 奇遇的选项只有一句话，人名写进括号里；宝箱有画像，商队写在货牌上
 one('`觉醒 ${SK[id].n}（${SK[id].k}）`','`觉醒 ${SK[id].n}（${SK[id].k} · ${Who127.line(id)}）`');
 one("'学会 '+SK[k].n,true]","'学会 '+SK[k].n+'（'+Who127.line(k)+'）',true]");
 // 行囊里的图例和地图上的铜牌用同一套图
 one('<i style="background-image:var(--ic-${t})"></i>','<i style="background-image:url(${Skin126.url(\'u-\'+t)})"></i>');
 // —— 怪物合用一个脑子（mind127.js）——
 // 进场：从你要去的那边、最空的那面来
 one('function spawnPos(dist){const a=rand(0,Math.PI*2),d=dist||Math.hypot(VW,VH)/2+60;return {x:player.x+Math.cos(a)*d,y:player.y+Math.sin(a)*d};}','function spawnPos(dist){return Mind127.place(dist)}');
 // 走位、扑击；没分到活的照旧
 one('    else{if(e.pack120||e.boost120>b.time)Hunt120.steer(','    else if(!Mind127.drive(b,e,target90,dt,d)){if(e.pack120||e.boost120>b.time)Hunt120.steer(');
 // 枪手：看不见的地方不开枪，错开来，往你要去的地方打
 one('e.shootT-=dt;if(e.shootT<=0&&d<480){','e.shootT-=dt;if(e.shootT<=0&&d<480&&Mind127.ready(b,e)){');
 one('const a=Hunt120.shot(b,e,target90);','const a=Mind127.shot(b,e,target90);');
 // 本来就会冲、会钻地的：冲你的下一步，从你前头钻出来
 one("    if(e.wind>0){e.wind-=dt;e.vx*=.8;e.vy*=.8;if(e.wind<=0){e.wind=0;const v=e.tr==='charge'?820:560;e.kbx=ux*v;e.kby=uy*v;","    if(e.wind>0&&!e.m127?.lg){e.wind-=dt;e.vx*=.8;e.vy*=.8;if(e.wind<=0){e.wind=0;const v=e.tr==='charge'?820:560,q=Mind127.lead(b,e,.18,ux,uy);e.kbx=q[0]*v;e.kby=q[1]*v;");
 one("puff(e.x,e.y+6,12,'#6a5a40',140,3,.4);const a=rand(0,6.28),r=rand(90,130);","puff(e.x,e.y+6,12,'#6a5a40',140,3,.4);const a=Mind127.flank(),r=rand(90,130);");
 one('arena(g,b,t,p,low);Hunt120.art(g,b,t,low)','arena(g,b,t,p,low);Hunt120.art(g,b,t,low);Mind127.art(g,b,t,low)');
 // 刷怪不再歇两拍；你太清闲就多放几只
 one('*(b.rateK||1)*Hunt120.rate(b);','*(b.rateK||1)*Mind127.rate(b);');
 // 异种和首领：抄近路、冲你的下一步、别老歇着
 one("if(e.act==='walk'){let tx=ux,ty=uy;if(c.keep){","if(e.act==='walk'){let [tx,ty]=Mind127.toward(b,e,d,ux,uy);if(c.keep){");
 one("    if(e.actT<=0){e.ab=Tactics104.choose(e,c.ab,e.abi++);e.act='wind';e.actT=CH_WIND[e.ab];e.ax=ux;e.ay=uy;","    if((e.actT<=0||e.actT<1.2&&Mind127.fled(b,e))&&!Mind127.lost(b,e,d)){e.ab=Tactics104.choose(e,c.ab,e.abi++);e.act='wind';e.actT=CH_WIND[e.ab];e.ax=ux;e.ay=uy;");
 one("(e.ab==='charge'||e.ab==='triple')){e.ax=lerp(e.ax,ux,.08);e.ay=lerp(e.ay,uy,.08);}","(e.ab==='charge'||e.ab==='triple')){const q=Mind127.lead(b,e,e.actT*.8+d/900,ux,uy);e.ax=lerp(e.ax,q[0],.08);e.ay=lerp(e.ay,q[1],.08);}");
 one("if(e.ab==='triple'&&--e.cnt>0){e.act='wind';e.actT=.3;e.ax=ux;e.ay=uy;return;}e.act='walk';e.actT=rand(1.5,2.3)*(rage?.7:1);","if(e.ab==='triple'&&--e.cnt>0){e.act='wind';e.actT=.3;[e.ax,e.ay]=e.cnt===1?Mind127.lead(b,e,.3+d/1000,ux,uy):[ux,uy];return;}e.act='walk';e.actT=rand(1.5,2.3)*(rage?.7:1)*Mind127.tempo(b);");
 one("for(let i=0;i<(e.rage?5:3);i++){const a=rand(0,6.28),r=i?rand(70,150):0;","for(let i=0;i<(e.rage?5:3);i++){const a=Mind127.front(1.5),r=i?rand(70,150):0;");
 one("for(let i=0;i<4+(e.rage?2:0);i++){const a=rand(0,6.28),r=i?rand(50,130):0;","for(let i=0;i<4+(e.rage?2:0);i++){const a=Mind127.front(1.6),r=i?rand(50,130):0;");
 one("case 'blink':{const a=rand(0,6.28);e.x=p.x+Math.cos(a)*170;","case 'blink':{const a=Mind127.flank();e.x=p.x+Math.cos(a)*170;");
 one("e.patT=e.p3?1.5:p2?2.1:2.9;","e.patT=(e.p3?1.5:p2?2.1:2.9)*Mind127.tempo(b);");
 one("else{const a0=Math.atan2(uy,ux),n=p2?3:1;for(let i=0;i<n;i++)b.lasers.push({id104:Tactics104.id(e),arc104:79,","else{const q=Mind127.lead(b,e,p2?.5:.6,ux,uy),a0=Math.atan2(q[1],q[0]),n=p2?3:1;for(let i=0;i<n;i++)b.lasers.push({id104:Tactics104.id(e),arc104:79,");
 one("v:e.p3?980:860,ang:Math.atan2(p.y-e.y,p.x-e.x),left:n-1};","v:e.p3?980:860,ang:Mind127.angle(b,e,.75),left:n-1};");
 one("v:c.v,ang:Math.atan2(player.y-e.y,player.x-e.x),left:c.left-1};","v:c.v,ang:Mind127.angle(battle,e,.45),left:c.left-1};");
 one("['charge'];let m=pick(pool);if(m===e.lastX&&pool.length>1)","['charge'];let m=Mind127.fled(b,e)?'charge':pick(pool);if(m===e.lastX&&pool.length>1)");
 one("e.patT=(e.p3?1.6:e.kneel?2.8:2.3);","e.patT=e.kneel?2.8:(e.p3?1.6:2.3)*Mind127.tempo(b);");
 one("if(m==='warp'){const a=Math.atan2(p.y-e.y,p.x-e.x),L0=","if(m==='warp'){const a=Mind127.angle(b,e,.42),L0=");
 one("S0.atk-=dt;if(S0.atk<=0){S0.atk=A2()?2.6:3.2;","S0.atk-=dt/Mind127.tempo(b);if(S0.atk<=0){S0.atk=A2()?2.6:3.2;");
 one("S0.atk-=dt;if(S0.atk<=0){S0.atk=S0.ph?2.2:2.6;","S0.atk-=dt/Mind127.tempo(b);if(S0.atk<=0){S0.atk=S0.ph?2.2:2.6;");
 one("const want=e.b3==='moheng'?190:280;let tx=ux,ty=uy;","const want=(e.b3==='moheng'?190:280)*(Mind127.tempo(b)<1?.68:1);let [tx,ty]=Mind127.toward(b,e,d,ux,uy);");
 one("tx=-uy*s;ty=ux*s;if(Math.random()<dt*.3)e.strafe=-s;}","tx=-uy*s;ty=ux*s;if(Math.random()<dt*.3)e.strafe=-s;const q=Mind127.side(b,e);if(q){e.strafe=q;tx=-uy*q;ty=ux*q}}");
 one('    const walk114=e.slow114>b.time?.8:1;','    if(e.big||e.champ)Mind127.chase(b,e,dt,d,ux,uy);\n    const walk114=e.slow114>b.time?.8:1;');
 // 精英和宿敌：往你前头绕；你一味逃跑，追身的那一下就提前来
 one('if(e.hunt120)Hunt120.drive(e,b,target90,dt,d,ux,uy);','if(e.hunt120){const q=Mind127.toward(b,e,d,ux,uy);Hunt120.drive(e,b,target90,dt,d,q[0],q[1])}');
 one('e.x=p.x-ux*324;e.y=p.y-uy*280;h.catchup=t+2;','if(Mind127.live(b)&&!b.twin){const f=Mind127.flank();e.x=p.x+cos(f)*324;e.y=p.y+sin(f)*280}else{e.x=p.x-ux*324;e.y=p.y-uy*280}h.catchup=t+2;');
 one('}else if(!pending&&t>=h.small&&e.v55T>1.19&&','}else if(!pending&&t>=h.small-(Mind127.fled(b,e)?1.5:0)&&e.v55T>1.19&&');
 const start='bootWulin().catch(window.WLStart.fail);';
 one(start,mind.trimEnd()+'\n\n'+start);
 return js
};
