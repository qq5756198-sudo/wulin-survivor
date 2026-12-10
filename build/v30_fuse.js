// ================= v30：武功合璧 =================
const FUSE={
 f_longxiao:{a:'xianglong',b:'jiuyang',n:'龙啸九天',ic:'龙',col:'#ff9a3c',d:'三条烈焰金龙同时出掌，穿透一切，打中的敌人灼烧',
   cast(){const p=player,e=densest(520);const a0=e?Math.atan2(e.y-p.y,e.x-p.x):p.fx>0?0:Math.PI;setPose('palm',a0,.3);
     for(const da of [-.5,0,.5]){const a=a0+da;battle.atks.push(A_palm({x:p.x+Math.cos(a)*16,y:p.y-8+Math.sin(a)*16,vx:Math.cos(a)*520,vy:Math.sin(a)*520,r:62*S.area,dmg:78,knock:460,life:1.1}));}
     sfx('palm');shake(4);return 2.8;},st(e){burn(e,10,4);}},
 f_jianying:{a:'dugu',b:'lingbo',n:'剑影凌波',ic:'影',col:'#8ad0ff',d:'残影瞬间闪到六个敌人身边各刺一剑，叠满流血',
   cast(){const b=battle,p=player,used=new Set();let n=0;for(let i=0;i<6;i++){const e=nearest(p.x,p.y,520,used);if(!e)break;used.add(e);n++;
       setTimeout(()=>{if(battle!==b||b.won)return;b.atks.push(A_image({x:e.x,y:e.y,fx:e.x>p.x?1:-1,R:80*S.area,dmg:92}));sfx('slash');},i*70);}
     return n?2.1:.4;},st(e){bleed(e,3,6,6);}},
 f_shengsi:{a:'zhemei',b:'qiankun',n:'生死挪移',ic:'挪',col:'#bfefff',d:'在敌群里卷起巨大漩涡，漩涡散去时，卷进去的小兵全部中生死符倒戈 5 秒',
   cast(){const b=battle,e=densest(520);if(!e)return .5;const x=e.x,y=e.y;b.atks.push(A_vortex({x,y,R:150*S.area,life:1.4,dmg:30}));
     setTimeout(()=>{if(battle!==b||b.won)return;let c=0;for(const o of b.enemies){if(o.dead||isBig(o)||o.charmT>0)continue;if(Math.hypot(o.x-x,o.y-y)<170*S.area&&c<8&&ssCount()<10){if(charm(o,5,1.4)){o.ssC=1;o.shBoom=1;c++;}}}
       b.parts.push({ring:true,x,y,r:10,R:180,life:.4,max:.4,col:'rgba(190,240,255,'});if(c)addNum(x,y-40,`倒戈 ×${c}`,true);},1400);return 5.2;},st(e){chill(e,0);}},
 f_liumai:{a:'yiyang',b:'liumai',n:'六脉一阳',ic:'脉',col:'#ffe890',d:'十二道纯阳剑气向四面八方贯穿全场，打中定身',
   cast(){const p=player,b=battle,a0=rand(0,6.28);for(let i=0;i<12;i++){const a=a0+i/12*6.28;b.atks.push(A_beam({x0:p.x,y0:p.y-14,ang:a,len:620*S.area,w:10,dmg:80,col:'#ffe890',core:'#fffbe0',life:.32}));}
     setPose('flick',a0,.2);sfx('slash');shake(3);return 2.6;},st(e){stun(e,.6);}},
 f_yunvtaiji:{a:'yunv',b:'taiji',n:'太极剑阵',ic:'阵',col:'#e8f4ff',d:'十六柄素剑旋成太极往外飞，连中两剑的敌人冻住',
   cast(){const p=player,b=battle,a0=rand(0,6.28);for(let i=0;i<16;i++){const a=a0+i/16*6.28,sp=i%2?520:380;b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:8,dmg:40,life:.9,pierce:4,col:'#e8f4ff'}));}
     sfx('slash');return 2.2;},st(e){chill(e,2,1.2,true);}},
 f_duwu:{a:'hama',b:'xixing',n:'毒雾吸髓',ic:'髓',col:'#a0ff60',d:'震出一圈毒雾，打中的敌人中会传染的毒，每打中一个回 1 生命',
   cast(){const p=player,b=battle;if(!nearest(p.x,p.y,260))return .4;b.atks.push(A_ring({x:p.x,y:p.y,R:260*S.area,dmg:85,knock:180,delay:.05}));puff(p.x,p.y,24,'#a0ff60',260,3,.6);sfx('palm');return 3.2;},
   st(e){poison(e,20,4,true);run.hp=Math.min(S.maxHp,run.hp+1);}},
 f_bangzhang:{a:'bangfa',b:'anran',n:'棒打销魂',ic:'魂',col:'#ffb070',d:'在三处敌群最密的地方各拍下一记巨掌，打中晕住',
   cast(){const b=battle;let n=0;const used=[];for(let i=0;i<3;i++){const e=densest(560);if(!e)break;if(used.some(u=>Math.hypot(u.x-e.x,u.y-e.y)<120)&&i)continue;used.push(e);n++;
       setTimeout(()=>{if(battle!==b||b.won)return;b.atks.push(A_bigpalm({x:e.x,y:e.y,R:120*S.area,dmg:96,delay:.25}));},i*160);}
     if(n){setPose('palm',0,.3);sfx('palm');}return n?2.9:.5;},st(e){stun(e,1);}},
 f_jiuyin:{a:'jiuyin',b:'tanzhi',n:'九阴神弹',ic:'弹',col:'#c080ff',d:'弹出五枚阴劲石子，专找血最厚的敌人，打中破甲 30% 并流血',
   cast(){const b=battle,p=player,c=b.enemies.filter(e=>!e.dead&&!(e.charmT>0)&&Math.hypot(e.x-p.x,e.y-p.y)<560).sort((x,y)=>y.hp-x.hp).slice(0,5);if(!c.length)return .4;
     c.forEach((e,i)=>{const a=Math.atan2(e.y-p.y,e.x-p.x);b.atks.push(A_bolt({x:p.x,y:p.y-12,vx:Math.cos(a)*760,vy:Math.sin(a)*760,r:9,dmg:72,life:.9,pierce:1,col:'#c080ff'}));});
     setPose('flick',Math.atan2(c[0].y-p.y,c[0].x-p.x),.16);sfx('slash');return 1.8;},st(e){vuln(e,.3,3,.3);bleed(e,2,5,6);}},
 f_yinyang:{a:'jiuyang',b:'taiji',n:'阴阳大轮',ic:'轮',col:'#ffd8a0',d:'转出一圈阴阳大轮，炸开身边敌人、化掉周围所有敌方弹丸，并回 3 生命',
   cast(){const p=player,b=battle;b.atks.push(A_ring({x:p.x,y:p.y,R:240*S.area,dmg:60,knock:420,delay:.05}));
     b.ebul=b.ebul.filter(bl=>bl.own||Math.hypot(bl.x-p.x,bl.y-p.y)>300);run.hp=Math.min(S.maxHp,run.hp+3);sfx('palm');return 3;},st(e){burn(e,8,3);}},
 f_jianzhang:{a:'xianglong',b:'dugu',n:'剑掌双绝',ic:'绝',col:'#ffc860',d:'八道剑气裹着掌劲向八方推出，打中的敌人流血',
   cast(){const p=player,b=battle,a0=rand(0,6.28);for(let i=0;i<8;i++){const a=a0+i/8*6.28;b.atks.push(A_palm({x:p.x,y:p.y-8,vx:Math.cos(a)*480,vy:Math.sin(a)*480,r:44*S.area,dmg:92,knock:300,life:.9}));}
     setPose('palm',a0,.3);sfx('palm');return 2.6;},st(e){bleed(e,2,5,6);}},
 f_dufu:{a:'zhemei',b:'hama',n:'毒符',ic:'毒',col:'#9aff9a',d:'六枚毒符四散，中符的敌人中传染毒；小兵当场倒戈 4 秒',
   cast(){const b=battle,p=player,used=new Set();let n=0;for(let i=0;i<6;i++){const e=nearest(p.x,p.y,480,used);if(!e)break;used.add(e);n++;const a=Math.atan2(e.y-p.y,e.x-p.x);
       b.atks.push(A_qi({x:p.x,y:p.y-12,vx:Math.cos(a)*640,vy:Math.sin(a)*640,dmg:55,pierce:1,life:.8}));}return n?2.4:.4;},
   st(e){poison(e,12,4,true);if(!isBig(e)&&e.charmT<=0&&ssCount()<10&&charm(e,4,1.2)){e.ssC=1;}}},
 f_xuantie:{a:'dugu',b:'anran',n:'玄铁重剑',ic:'铁',col:'#ffb070',d:'抡起玄铁重剑横扫一整圈，范围极大，打中破甲',
   cast(){const p=player,b=battle;if(!nearest(p.x,p.y,240))return .4;setPose('wrench',0,.3);b.atks.push(A_slash({ang:rand(0,6.28),R:230*S.area,arc:6.28,dmg:150,knock:520,life:.3,col:'rgba(255,170,90,.55)',edge:'rgba(255,240,210,1)'}));sfx('palm');shake(5);return 2.7;},
   st(e){vuln(e,.25,3,.25);}}};
const FUSE_IDS=Object.keys(FUSE);
for(const id of FUSE_IDS){const f=FUSE[id];SK[id]={n:f.n,ic:f.ic,k:'合璧',max:5,seal:'gold',from:`${SK[f.a].n} + ${SK[f.b].n}`,d:[f.d,f.d,f.d,f.d,f.d],fuse:1};ST_D[id]=[null,'','','','',''];}
function fuseOf(a,b){return FUSE_IDS.find(id=>{const f=FUSE[id];return (f.a===a&&f.b===b)||(f.a===b&&f.b===a);});}






