// The immutable V99.1 bundle is indexed once by build.cjs. Keep damage,
// invulnerability, timers, animation dispatch and progression in the engine.
'use strict';
module.exports=({g,replace,before,after})=>{
 replace(774,'const a=amount(e,d,dt);','const a=amount(e,d,dt)+Tactics104.steer(battle,e,d,x,y);');
 replace(796,'Math.atan2(dy,dx)','Tactics104.bearing(e,target90,28)');
 replace(816,"Math.random()<.6?'aim':'fan'","Tactics104.choose(e,['aim','fan'],battle.time)");
 replace(817,'e.dashDx=lerp(e.dashDx,ux,.05);e.dashDy=lerp(e.dashDy,uy,.05);','if(e.actT>.32){e.dashDx=lerp(e.dashDx,ux,.05);e.dashDy=lerp(e.dashDy,uy,.05)}');
 replace(833,'e.pat=(e.pat+1)%3','e.pat=Tactics104.pattern(e,(e.round104=(e.round104??-1)+1),[1,0,2],0,2,1)');
 replace(1835,'Math.atan2(player.y-e.y,player.x-e.x)','Tactics104.bearing(e,player,37)');
 replace(1813,'c.ab[e.abi++%c.ab.length]','Tactics104.choose(e,c.ab,e.abi++)');
 replace(1814,"if(e.ab==='charge'||e.ab==='triple')","if(e.actT>.32&&(e.ab==='charge'||e.ab==='triple'))");
 for(const n of [3704,3713])replace(n,"};sfx('dash');","};const path104=e.warp;path104.track=Ink104.path({x:path104.x0,y:path104.y0},{x:path104.x1,y:path104.y1},(path104.n%2?1:-1)*Math.min(68,L0*.15));sfx('dash');");
 replace(3700,'nx=lerp(w.x0,w.x1,k),ny=lerp(w.y0,w.y1,k)','q104=Ink104.at(w.track,k),nx=q104.x,ny=q104.y');
 replace(3712,'moves[e.pat++%moves.length]','Tactics104.choose(e,moves,e.pat++)');
 for(const [n,d] of [[5588,3],[6149,4]])replace(n,'S0.ph?(S0.ai%'+d+'===0?K.atk[0]:K.atk[1]):K.atk[0]','Tactics104.option(e,K.atk,S0.ai,S0.ph,'+d+')');

 replace(609,'bl.x+=','Tactics104.fly(b,bl,dt);bl.x+=');
 for(const n of [796,819,834,1832,1835,1838,2448,2449,2466,2596,3714,4532,4759,4803,4910,5070,5075,5080,5085,5105,5168,5414,5423,6069,6643,6667,7851,7853,8969,9053,9071,22306]){
  replace(n,'.ebul.push({','.ebul.push({id104:Tactics104.id(e),'+(n===7853||n===834?"flight104:'spiral',":""));
 }
 for(const n of [5366,8904])replace(n,'.ebul.push(Object.assign({','.ebul.push(Object.assign({id104:Tactics104.id(e),');
 for(const n of [2597,5570,6039,6633,7845])replace(n,'.ebul.push({',".ebul.push({flight104:'fixed',");
 replace(5147,'add.push({','add.push({id104:bl.id104,');
 replace(3728,'.ebul.push({','.ebul.push({id104:bl.id104,');
 replace(20246,'.ebul.push({',".ebul.push({id104:Tactics104.id(o,b),flight104:'spiral',");
 replace(27201,'.ebul.push({',".ebul.push({id104:Tactics104.id(b.a84.e,b),flight104:b.a98.shadow?'hook':b.a98.white?'weave':'fork',");
 for(const [n,m] of [[836,79],[2585,71],[4906,39],[5435,55],[9076,84],[22305,49]])replace(n,'.lasers.push({','.lasers.push({id104:Tactics104.id(e),arc104:'+m+',');
 g[615]='  b.lasers=b.lasers.filter(l=>{l.t+=dt;Tactics104.onRay(b,l);if(l.t>l.warn&&l.t<l.warn+l.fire){';
 g[616]='   if(b.twin&&!l.hit90&&Tactics104.rayHit(l,b.twin)){l.hit90=true;Weave90.hit(b,l.dmg)}';
 g[617]="   if(!l.hit&&Tactics104.rayHit(l,p)){l.hit=true;hurt(l.dmg,'ray')}}";

 replace(20124,'e.vx=e.rush84.vx;', 'if(Tactics104.rush(e,e.rush84,t,dt))return;e.vx=e.rush84.vx;');
 replace(20136,'sin(t*1.6)*e.spd*.72','Tactics104.flank(e,d,e.spd*.72,1,false)');
 replace(20205,'s.turn++','Tactics104.fourth(b,s.turn++,z)');
 before(20236,'   Tactics104.plan4(b,z);');
 after(20238,'   if(h.track)return Ink104.inside(h.track,o,h.w);');
 replace(20255,'e.rush84={','e.rush84={track:z.track,');
 after(27121,"  if(z.signals.some(o=>o.kind==='dash'&&!o.fired)){e.vx=e.vy=0;return}");
 replace(27123,'sin(t*1.82)*82','Tactics104.flank(e,d,82,z.phase,true)');
 replace(27217,'n=z.seq++,a=toward(e,p)','n=Tactics104.fifth(b,z.seq++),a=Tactics104.bearing(e,p,z.shadow?49:32)');
 after(27206,'  Tactics104.plan5(b,b.a98.signals.at(-1));');
 g[27285]='  const c=o.to;';
 g[27286]='';
 g[27287]="  const hit=o.kind==='circle'?dist(c,p)<o.r:Ink104.inside(o.track,p,o.r+6);";

 // Draw the distant arena, danger plane, characters, high-resolution attack
 // detail and HUD in that order. No text, camera impulse or changes to timers.
 after(1151,'  Force104.far(LC,b);');
 before(1180,'  Force104.under(LC,b);');
 after(1198,'  Force104.front(SC,b);');
 replace(10073,'b.source97={','const hp104=run?.hp;b.source97={');
 replace(10073,'b.source97=old','b.source97=old;if(run?.hp<hp104)Force104.hit(b,player,hp104-run.hp,true)');
 replace(9905,'e.hp-=d;','e.hp-=d;Force104.hit(battle,e,d,false);');
 replace(11961,'tAfterHit(e,h0-e.hp);','if(h0>e.hp&&battle)Force104.hit(battle,e,h0-e.hp,false);tAfterHit(e,h0-e.hp);');
 after(22463,'   Force104.cue(b,e,ult);');
 for(const i of [1169,1173,1188,1219,1220,21757,21758])g[i]='';
 g.fill('',1214,1218);g.fill('',1227,1232);
 replace(1226,'drawBossBullets();','');
 g.fill('',1891,1904);g[1904]='}';
 g.fill('',10359,10362);g.fill('',10387,10391);g.fill('',10452,10468);
 g.fill('',20612,20626);g.fill('',27357,27371);
};
