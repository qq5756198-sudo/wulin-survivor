'use strict';
module.exports=x=>{
 const {rep}=x;
 rep("numeric(b);Field89.stage();","Hud105.nums(b);Field89.stage();");
 // 旧的血量字、时间轴圆点、天赋长条都并进新界面
 rep("ink(g,hp(run.hp,S.maxHp),L+length/2,T+h/2,fs,'#fff9e6','center',length-8);","");
 rep("FoeTalents102.paint(g,b,bar,i,tag,n,val,hpW,fs,tint,ink);","");
 rep("if(b.kind==='battle'&&!b.trial88&&!b.open78&&b.dur>0&&b.dur<1e8){","if(false){");
 rep("if(!m){g.fillStyle='#222437';g.fillRect(L,T+h+46,100,3);","if(false){g.fillStyle='#222437';g.fillRect(L,T+h+46,100,3);");
 // 首领血条正中的第五幕状态，改到血条下方居中
 rep("const size=W>690?15:13,y=T+h+16+(s.rows?.[0]?.step||0);","const size=13,y=(s.rows?.[0]?.y??T)+h+(s.rows?.[0]?.step||0)+(H>W?64:34);");
 rep("g.font='bold '+size+'px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='right';","g.font='bold '+size+'px '+FP;g.textBaseline='middle';g.textAlign='center';");
 rep("g.strokeText(status(b),x0+width,y,width);g.fillText(status(b),x0+width,y,width);","g.strokeText(status(b),x0+width/2,y,width);g.fillText(status(b),x0+width/2,y,width);");
 rep("for(const k of [.34,.68]){g.fillStyle='#fff6b8';g.fillRect(x0+width*k,T-1,2,h+2)}","for(const k of [])0;");
 rep("return bar.rows.find(r=>r.step&&","return bar.rows.find(r=>(r.x0==null||x>=r.x0-6&&x<=r.x1+6)&&r.step&&");
 rep("if(!bar?.rows||x<bar.x0||x>bar.x0+bar.width)return;","if(!bar?.rows||x<bar.x0-40||x>bar.x0+bar.width+40)return;");
 rep("g.strokeStyle=heat(u);g.globalAlpha=.5*Math.sin(Math.PI*u);g.lineWidth=m?4:6;g.strokeRect(1,1,W-2,H-2);g.globalAlpha=1","");
 // 奇遇挑战：标题和倒计时合成一条，不和层数、计时叠在一起；目标画成实物
 rep("const w=Math.min(W*.53,g.measureText(title).width+26),y=b.bars89","if(z){Hud105.quest(title,1-b.time/b.dur);return}\n const w=Math.min(W*.53,g.measureText(title).width+26),y=b.bars89");
 rep("const q=scr(o.x,o.y),x=clamp(q.x,18,W-18),y=clamp(q.y,46,H-28),r=16+Math.sin(t*6)*2;","const q=scr(o.x,o.y),x=clamp(q.x,18,W-18),y=clamp(q.y,46,H-28),r=16+Math.sin(t*6)*2;if(Hud105.goal(z,o,q,k,t)){if(k==='race'&&!z.freeOrder99)break;continue}");
 rep('<div class="jackpot">大 奖 ！五 连 开</div>','<div class="jackpot">大奖！五连开</div>');
 // 第五幕的目标：平时放在左上血条下面（src/50-hud.js 画），要去夺太阳时才用正中的横条
 x.mod("const {x0,width,T,h}=s;\n  g.save();g.globalAlpha=1;","width*clamp(1-(z.rewind-b.time)/8.5,0,1),3)}\n  g.restore()","if(z.sky)Hud105.quest(status(b),clamp(1-(z.rewind-b.time)/8.5,0,1))");
};
