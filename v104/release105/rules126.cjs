'use strict';
// V126 黑漆描金。只改样子：图标、边框、字体、摆法。数值、存档、剧情和随机数一概不碰。
module.exports=(js,dress,hud)=>{
 const one=(a,b)=>{const n=js.split(a).length-1;if(n!==1)throw Error('V126 锚点出现 '+n+' 次：'+a.slice(0,96));js=js.replace(a,()=>b)};
 const all=(a,b,n)=>{const c=js.split(a).length-1;if(c!==n)throw Error('V126 锚点出现 '+c+' 次，应当 '+n+' 次：'+a.slice(0,96));js=js.split(a).join(b)};
 one('window.__wl={version:125,patch:0','window.__wl={version:126,patch:0');
 one('JSON.stringify({version:125,at:p.t})','JSON.stringify({version:126,at:p.t})');
 one('<span>V125</span>','<span>V126</span>');
 one('字体：得意黑 Smiley Sans、思源黑体 Noto Sans SC（SIL OFL 1.1）。图标：Game-icons.net 创作者社区，经 Iconify 收录，由本作转换、着色（CC BY 3.0）。','字体：思源宋体、思源黑体、寒蝉书法体（SIL OFL 1.1）。图标：主体来自 Game-icons.net 的 Lorc、Delapouite、Skoll 等十五位作者（CC BY 3.0），由本作铸成鎏金浮雕；花边：pgfornament-han，图样张晨南（LPPL 1.3c）。其余来源见随包的 CREDITS.txt。');one('武林幸存者　／　V125','武林幸存者　／　V126');one('武林幸存者　·　V125</small>','武林幸存者　·　V126</small>');
 // 图标：遗物按编号、武功用彩图、药和残页用彩图，其余照旧按字找
 one("function relicSeal(k){return icoSeal(k,'gold',RELICS[k]&&RELICS[k].ic).replace('<div ','<div data-gr=\"'+grade105(k)+'\" ');}","function relicSeal(k){return Skin126.relic(k)}");
 {const a='function icoSeal(k,cls,fb){',i=js.indexOf(a),j=js.indexOf('\n',i);if(i<0||js.indexOf(a,i+1)>0)throw Error(a);js=js.slice(0,i)+'function icoSeal(k,cls,fb){return Skin126.goods(k,cls,fb)}'+js.slice(j)}
 one("function icApply(el,name,pal){const r=icCanvas(name,pal);if(!r)return false;el.classList.add('ico');el.style.backgroundImage=`url(${r.url}),${icBg(pal)}`;el.dataset.icn=name;return true;}",
     "function icApply(el,name){if(!Skin126.has(name))return false;el.classList.add('ico');const u='url('+Skin126.url(name)+')';el.style.backgroundImage=u;if(el.style.setProperty)el.style.setProperty('--ic',u);el.dataset.icn=name;return true}");
 one('return `<div class="irow"><div class="seal ${s.seal}">${esc(s.ic)}</div>','return `<div class="irow">${Skin126.skill(k)}');
 one('<svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="${ICP[r.icon]}"/></svg></span>`;',"${Skin126.svg('v-'+r.name)||Skin126.svg(r.icon)}</span>`;");
 // 战斗里的 HUD：换画法，位置和含义不动
 {const H=Object.fromEntries(hud.split(/^\/\/@@/m).slice(1).map(x=>[x.slice(0,x.indexOf('\n')).trim(),x.slice(x.indexOf('\n')+1).replace(/\n$/,'')]));
  const seg=(from,to,body)=>{const i=js.indexOf(from);if(i<0||js.indexOf(from,i+1)>0)throw Error('V126 HUD 起点：'+from);const j=js.indexOf(to,i);if(j<0)throw Error('V126 HUD 终点：'+to);js=js.slice(0,i)+body+js.slice(j)};
  seg(' // 斜角血条\n function bar(',"\n const rr=(x,y,w,h,r)=>",'\u0000BAR');
  js=js.replace('\u0000BAR\n const rr=(x,y,w,h,r)=>',()=>' const rr=(x,y,w,h,r)=>');
  one(' // 屏幕外目标：箭头加小图标\n',H.bar+'\n // 屏幕外目标：箭头加小图标\n');
  seg(' function pointer(o,col,name){if(!o||o.dead)return;','\n const mates=k=>',H.pointer);
  seg(' function slots(b,s,x,y,ks){const t=b.time;','\n let dmY=-1',H.slots);
  seg(' function dial(x,y,r,ch,key,sub,k,c,hot,off){','\n function dials(b)',H.dial);
  seg('   // 左上\n   const ns=round(17*big)','\n   // 正中：没有强敌时是倒计时',H.head);
  one('const cy0=second?max(ly+6,Tp+(b.bounty?59:46)):Tp;','const cy0=second?max(ly+7,Tp+(tall?av+4:b.bounty?59:46)):Tp;');
  seg('    if(compact){\n     T(role,x0+1,y+10,11','\n    y+=s+3;r.y=y;',H.boss);
  seg("   // 右上\n   const rx=R-pause;","\n   const bt=b.bounty;",H.score);
  seg(' function quest(title,k){g=SC;','\n const b105=b=>',H.quest);
  // 天赋：只留名字，不垫底板
  one("  rr(x-7,y,width+20,19,9);g.fillStyle='#17141deb';g.fill();g.lineWidth=1;g.strokeStyle='#e8b04b80';g.stroke();\n",'');
  one("T(p.entry.n,x,y+14,fs,off?'#aca4b2':p.color,'left',{st:0,m:span});","T(p.entry.n,x,y+14,fs,off?'#a39888':p.color,'left',{h:1,st:2.8,m:span});");
  one("const name=p.entry.n,size=wid(name,fs)","const name=p.entry.n,size=wid(name,fs,1)");
  one("if(more)T(more,x,y+14,fs,'#ffdf9a','left',{st:0,m:end});","if(more)T(more,x,y+14,fs,'#ffdf9a','left',{h:1,st:2.8,m:end});");
  one("if(foes.length)y=yMax;b.bars89.bottom105=y;","if(foes.length)y=yMax;b.bars89.bottom105=y;");
  one('flush(){icons.clear()}}','flush(){icons.clear();F126.clear();S126.clear()}}');
  // 位置：左上多了头像；竖屏的招式格大一圈
  one(" const bw=tall?Math.min(200,Math.round((rx-L)*.48)):Math.min(small?190:252,Math.round(full*.245));"," const bw=tall?Math.min(232,Math.round((rx-L)*.68)):Math.min(small?204:330,Math.round(full*(small?.262:.265)));");
  one(` const cw=tall?Math.min(530,full):Math.min(small?464:640,z-a);
 const cx=tall?(R+L)/2:Math.max(a+cw/2,Math.min(z-cw/2,(R+L)/2));`,` const mid=(R+L)/2,half=Math.min(mid-a,z-mid),even=!tall&&half*2>=(small?230:420);
 const cw=tall?Math.min(530,full):even?Math.min(small?464:640,half*2):Math.min(small?464:640,z-a);
 const cx=tall||even?mid:Math.max(a+cw/2,Math.min(z-cw/2,mid));`);
  one('const room=hi-lo,maxSize=top?30:m.small?36:45;','const room=hi-lo,maxSize=top?42:m.small?40:48;');
  one('const size=Math.min(maxSize,Math.floor((room-(per-1)*(maxSize>30?7:5))/per));','const size=Math.min(maxSize,Math.floor((room-(per-1)*(top?4:7))/per));');
  one('const gap=size>30?7:5,rows=Math.ceil(count/per);','const gap=top?Math.max(4,Math.min(7,Math.floor((room-per*size)/Math.max(1,per-1)))):size>30?7:5,rows=Math.ceil(count/per);');
 }
 // 中毒、眩晕这些词的颜色：还是一词一色，从荧光色收成矿物颜料的调子
 one("const KW_COL={'流血':'#ff5a5a','中毒':'#8aff4a','毒':'#8aff4a','灼烧':'#ffa040','火':'#ffa040','寒气':'#9ae8ff','冰冻':'#9ae8ff','冻住':'#9ae8ff','眩晕':'#ffe060','定身':'#ffe060','点穴':'#ffe060','破甲':'#ff80c0','迷乱':'#c8a0ff','恐惧':'#a0a0ff','操控':'#7fe8c4','傀儡':'#7fe8c4','暴击':'#ff9a2a','连锁':'#ff60d0'};",
     "const KW_COL={'流血':'#f58a76','中毒':'#a9d672','毒':'#a9d672','灼烧':'#f4a75c','火':'#f4a75c','寒气':'#a4dcf0','冰冻':'#a4dcf0','冻住':'#a4dcf0','眩晕':'#f3d377','定身':'#f3d377','点穴':'#f3d377','破甲':'#f0a0c4','迷乱':'#cdb4f5','恐惧':'#b3b3f5','操控':'#93d9bf','傀儡':'#93d9bf','暴击':'#f7a94b','连锁':'#f09ad6'};");
 // 场上物件的名牌、屏幕边的指引：黑漆小牌压金线
 one("g.save();g.fillStyle='rgba(11,10,15,.8)';g.beginPath();g.roundRect?g.roundRect(xx-w/2,yy-h/2,w,h,7):g.rect(xx-w/2,yy-h/2,w,h);g.fill();g.fillStyle=c;g.fillRect(xx-w/2+6,yy-6-(prog>0?2:0),3,12);",
     "g.save();g.fillStyle='#170f12ea';g.beginPath();g.rect(xx-w/2,yy-h/2,w,h);g.fill();g.lineWidth=1;g.strokeStyle='#8a6538';g.stroke();g.fillStyle=c;g.fillRect(xx-w/2+6,yy-6-(prog>0?2:0),2.4,12);");
 one("g.fillStyle='rgba(11,10,15,.78)';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.lineWidth=2;g.strokeStyle=c;g.stroke();","g.fillStyle='#160d10ea';g.beginPath();g.arc(0,0,15,0,TAU);g.fill();g.lineWidth=1.3;g.strokeStyle='#d9ac63';g.stroke();g.beginPath();g.arc(0,0,12.6,0,TAU);g.strokeStyle=c;g.stroke();");
 // 皮肤的最后一步要排在所有页面组件后面
 one('bootWulin().catch(window.WLStart.fail);',dress+'\nbootWulin().catch(window.WLStart.fail);');
 return js
};
