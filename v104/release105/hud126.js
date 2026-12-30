//@@bar
 // ===== V126：画布上的漆框 =====
 // 九宫格只拼一次，按尺寸存着；每帧只贴一张
 const F126=new Map(),FK126='WLKai,WLHead,"Kaiti SC",serif',dark126=new Map();
 const keep126=(m,k,v,n)=>{m.set(k,v);if(m.size>n)m.delete(m.keys().next().value);return v};
 function nine126(n,w,h,s,d){w=round(w);h=round(h);const key=n+w+'x'+h+'/'+DPR;let c=F126.get(key);if(c)return c;const im=img105('ui126/'+n);if(!ok105(im))return null;
  const q=max(1,DPR),iw=im.naturalWidth,ih=im.naturalHeight;c=layerCanvas(ceil(w*q),ceil(h*q));const t=c.getContext('2d');t.imageSmoothingQuality='high';t.scale(q,q);
  const sx=[0,s,iw-s],sw=[s,iw-2*s,s],sy=[0,s,ih-s],sh=[s,ih-2*s,s],dx=[0,d,w-d],dw=[d,w-2*d,d],dy=[0,d,h-d],dh=[d,h-2*d,d];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(dw[i]>0&&dh[j]>0)t.drawImage(im,sx[i],sy[j],sw[i],sh[j],dx[i],dy[j],dw[i],dh[j]);
  return keep126(F126,key,c,48)}
 const shade126=c=>dark126.get(c)||keep126(dark126,c,/^#[0-9a-f]{6}$/i.test(c)?'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*.56).toString(16).padStart(2,'0')).join(''):c,80);
 const gold126=(y,s)=>{const l=g.createLinearGradient(0,y-s*.82,0,y+s*.12);l.addColorStop(0,'#fff7dd');l.addColorStop(.55,'#f1d596');l.addColorStop(1,'#c8974c');return l};
 // 名号：毛笔金字
 function K(t,x,y,size,al='center',m=9999,col){g.font='400 '+size+'px '+FK126;g.textAlign=al;g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=max(2.6,size*.13);g.strokeStyle='#150a06e6';P.strokeText.call(g,t,x,y,m);g.fillStyle=col||gold126(y,size);P.fillText.call(g,t,x,y,m)}
 const wk126=(t,s)=>{g.font='400 '+s+'px '+FK126;return g.measureText(t).width};
 // 血条：漆槽、三层色、细金边；细条只留槽和色
 function bar(x,y,w,h,k,c1,c2,ghost,marks,flat){k=cl(k);
  if(flat||h<7){const r=h/2;rr(x-1,y-1,w+2,h+2,r+1);g.fillStyle='#0a0608e6';g.fill();g.lineWidth=.8;g.strokeStyle='#a87d4a73';g.stroke();
   if(k>.004){const l=g.createLinearGradient(x,0,x+w,0);l.addColorStop(0,shade126(c2));l.addColorStop(1,c1);g.fillStyle=l;rr(x,y,max(h,w*k),h,r);g.fill()}return}
  const cut=min(5,h*.3),oct=(a,e,i)=>{const t=y+i,u=y+h-i,c=max(.8,cut-i*.6);g.beginPath();g.moveTo(a+c,t);g.lineTo(e-c,t);g.lineTo(e,t+c);g.lineTo(e,u-c);g.lineTo(e-c,u);g.lineTo(a+c,u);g.lineTo(a,u-c);g.lineTo(a,t+c);g.closePath()};
  oct(x,x+w,0);g.fillStyle='#0a0608eb';g.fill();const n=h>12?2.6:2,iw=w-2*n;
  if(ghost>k){oct(x+n,x+n+max(4,iw*cl(ghost)),n);g.fillStyle='#ffe2c0';g.fill()}
  if(k>0){oct(x+n,x+n+max(4,iw*k),n);const l=g.createLinearGradient(0,y+n,0,y+h-n);l.addColorStop(0,c1);l.addColorStop(.4,c1);l.addColorStop(.47,c2);l.addColorStop(.74,c2);l.addColorStop(1,shade126(c2));g.fillStyle=l;g.fill();if(iw*k>8){g.fillStyle='#ffffff4d';g.fillRect(x+n+2,y+n+.5,iw*k-4,1)}}
  const f=nine126('barf',w+4,h+4,24,min(8,(h+4)/2));if(f)g.drawImage(f,x-2,y-2,round(w+4),round(h+4));else{oct(x,x+w,0);g.lineWidth=1;g.strokeStyle='#c99a52';g.stroke()}
  if(marks)for(const m of marks){const a=max(2.4,h*.25);g.save();g.translate(x+w*m,y+h/2);g.rotate(PI/4);g.fillStyle='#1a0d07';g.fillRect(-a-1.4,-a-1.4,a*2+2.8,a*2+2.8);g.fillStyle='#ecca86';g.fillRect(-a,-a,a*2,a*2);g.restore()}}
//@@pointer
 function pointer(o,col,name){if(!o||o.dead)return;const p=scr(o.x,o.y),m=26;if(p.x>m&&p.x<W-m&&p.y>m&&p.y<H-m)return;
  const dx=p.x-W/2,dy=p.y-H/2,a=Math.atan2(dy,dx),k=min((W/2-m-4)/max(1,abs(dx)),(H/2-m-22)/max(1,abs(dy)));g.save();g.translate(W/2+k*dx,H/2+k*dy);
  g.save();g.rotate(a);g.beginPath();g.moveTo(26,0);g.lineTo(14,-7);g.lineTo(17,0);g.lineTo(14,7);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=1;g.strokeStyle='#150a06';g.stroke();g.restore();
  g.beginPath();g.arc(0,0,14.5,0,7);g.fillStyle='#160d10f0';g.fill();g.lineWidth=2.6;g.strokeStyle='#0a0608';g.stroke();g.lineWidth=1.3;g.strokeStyle='#d9ac63';g.stroke();g.beginPath();g.arc(0,0,12,0,7);g.lineWidth=1.2;g.strokeStyle=col;g.stroke();
  if(!(name&&Skin126.icon(g,name,-9.5,-9.5,19))){const i=name&&icon(name,col,16);if(i)g.drawImage(i,-8,-8,16,16)}g.restore()}
//@@slots
 // 一格招式：八角漆框、招式图、五颗重数，拼好存成一张
 const S126=new Map();
 function slot126(k,s,lv,c){const key=k+s+'|'+lv+'/'+DPR;let v=S126.get(key);if(v)return v;const im=img105('ui126/sk-m');if(!ok105(im))return null;
  const q=max(1,DPR);v=layerCanvas(ceil(s*q),ceil((s+9)*q));const d=v.getContext('2d');d.imageSmoothingQuality='high';d.scale(q,q);
  d.drawImage(im,0,0,s,s);d.globalCompositeOperation='source-atop';d.fillStyle='#0c070a73';d.fillRect(0,0,s,s);d.globalCompositeOperation='source-over';
  let done=Moves110.draw(d,k,s/2,s/2,s*.84,s*.84);if(!done){const n=ICK[k]||ICG[SK[k].ic]||'fist';done=Skin126.icon(d,n,s*.14,s*.14,s*.72)}
  for(let i=0;i<5;i++){d.save();d.translate(s/2+(i-2)*s*.165,s+4.4);d.rotate(PI/4);const a=max(1.7,s*.054);d.fillStyle=i<lv?'#5b3a17':'#6b5a48cc';d.fillRect(-a-.8,-a-.8,a*2+1.6,a*2+1.6);d.fillStyle=i<lv?'#f4d28a':'#0a0608';d.fillRect(-a,-a,a*2,a*2);d.restore()}
  return done?keep126(S126,key,v,90):v}
 // 亮边：只留框，中间挖空。合招进度沿着它走
 function rim126(s){const key='rim'+s+'/'+DPR;let v=S126.get(key);if(v)return v;const im=img105('ui126/sk-m');if(!ok105(im))return null;const q=max(1,DPR);v=layerCanvas(ceil(s*q),ceil(s*q));const d=v.getContext('2d');d.imageSmoothingQuality='high';d.scale(q,q);d.drawImage(im,0,0,s,s);
  d.globalCompositeOperation='lighter';d.globalAlpha=.32;d.drawImage(im,0,0,s,s);d.globalAlpha=1;d.globalCompositeOperation='destination-out';oct126(d,s,s*.115);d.fill();return keep126(S126,key,v,90)}
 const oct126=(d,s,i)=>{const a=i,b=s-i,c=(s-2*i)*.27;d.beginPath();d.moveTo(a+c,a);d.lineTo(b-c,a);d.lineTo(b,a+c);d.lineTo(b,b-c);d.lineTo(b-c,b);d.lineTo(a+c,b);d.lineTo(a,b-c);d.lineTo(a,a+c);d.closePath()};
 function glow126(s){const key='glow'+s+'/'+DPR;let v=S126.get(key);if(v)return v;const r=s*.86,q=max(1,DPR);v=layerCanvas(ceil(r*2*q),ceil(r*2*q));const d=v.getContext('2d');d.scale(q,q);const l=d.createRadialGradient(r,r,s*.36,r,r,r);l.addColorStop(0,'#ffe3a800');l.addColorStop(.3,'#ffdf9ae0');l.addColorStop(.55,'#ff9a4066');l.addColorStop(1,'#ff7a2000');d.fillStyle=l;d.fillRect(0,0,r*2,r*2);return keep126(S126,key,v,90)}
 function slots(b,s,x,y,ks){const t=b.time;
  for(const k of ks){const a=SK[k];if(!a)continue;const c=SKC105[k]||'#ffcf6b',lv=min(5,run.skills[k]),cd=b.skillCd?.[k],rem=b.skillT?.[k]||0,wait=cd>.6&&rem>0?cl(rem/cd):0;
   const just=b.fired105?.[k],hot=just!=null?cl(1-(t-just)/.28):0,rim=rim126(s);
   g.save();g.translate(x+s/2,y+s/2);if(hot){const q=glow126(s);if(q){g.globalAlpha=hot;g.drawImage(q,-s*.86,-s*.86,s*1.72,s*1.72);g.globalAlpha=1}g.scale(1+hot*.1,1+hot*.1)}g.translate(-s/2,-s/2);
   const v=slot126(k,s,lv,c);if(v)g.drawImage(v,0,0,s,s+9);
   if(wait){g.save();oct126(g,s,s*.1);g.clip();g.beginPath();g.moveTo(s/2,s/2);g.arc(s/2,s/2,s,-PI/2,-PI/2+wait*PI*2);g.closePath();g.fillStyle='#08050ac2';g.fill();g.restore()}
   if(hot&&rim){g.globalAlpha=hot;g.drawImage(rim,0,0,s,s);g.globalAlpha=1}
   // 合招进度：金边走满就能合
   const m=mates(k),lp=m?run.skills[m[0]]||0:0;
   if(m&&lp>0&&!run.skills[m[1]]&&rim){const f=(lv+min(5,lp))/10;g.save();if(f<1){g.beginPath();g.moveTo(s/2,s/2);g.arc(s/2,s/2,s,-PI/2,-PI/2+f*PI*2);g.closePath();g.clip()}else g.globalAlpha=.62+.38*sin(t*7);g.drawImage(rim,0,0,s,s);g.restore()}
   g.restore();x+=s+(s>30?(s>40&&H>=W?4:7):5)}}
//@@dial
 function dial(x,y,r,ch,key,sub,k,c,hot,off){const f=off?'rd-off':key==='Q'?(hot?'rd-take':'rd-off'):'rd-steal',im=img105('ui126/'+f),z=r*2+(f==='rd-take'?r*.27:0);
  if(hot){const l=g.createRadialGradient(x,y,r*.7,x,y,r*1.5);l.addColorStop(0,c+'b0');l.addColorStop(1,c+'00');g.fillStyle=l;g.beginPath();g.arc(x,y,r*1.5,0,7);g.fill()}
  if(ok105(im))g.drawImage(im,x-z/2,y-z/2,z,z);else{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#1b1114e6';g.fill()}
  if(k>0&&!hot){g.lineWidth=3;g.lineCap='round';g.strokeStyle='#0a0608b0';g.beginPath();g.arc(x,y,r-2.6,0,PI*2);g.stroke();g.lineWidth=2.4;g.strokeStyle=c;g.beginPath();g.arc(x,y,r-2.6,-PI/2,-PI/2+PI*2*k);g.stroke();g.lineCap='butt'}
  const jade=f==='rd-take';if(jade){g.font='400 26px '+FK126;g.textAlign='center';g.fillStyle='#06302a';P.fillText.call(g,ch,x,y+6)}else K(ch,x,y+6,26,'center',r*1.7,off?'#9a8f82':null);
  T(sub,x,y+21,12,jade?'#06302a':off?'#9a8f82':'#ead9b6','center',{h:1,st:jade?0:2.2,m:r*1.7});
  rr(x-11,y-r-14,22,18,3);g.fillStyle='#160d10f0';g.fill();g.lineWidth=1;g.strokeStyle='#d9ac63';g.stroke();T(key,x,y-r-.5,13,'#f3dfb4','center',{h:1,st:0})}
//@@head
   // 左上：头像、名字、血条
   const av=tall?62:small?50:78,ax=L-4,bx=ax+av+6,bW=bw-av-2;{const f=img105('ui126/rd-face'),a=img105('ui126/ava');if(ok105(f))g.drawImage(f,ax,Tp,av,av);if(ok105(a))g.drawImage(a,ax+av*.085,Tp+av*.085,av*.83,av*.83)}
   const ns=round(15*big),hy=Tp+ns+7;T('历飞雨',bx,Tp+ns-1,ns,'#f7e6c2','left',{h:1,st:3});T(run.level+' 重',bx+wid('历飞雨',ns,1)+7,Tp+ns-1,round(12*big),'#d8c39a','left',{h:1,st:2.4});
   b.hpGhost=max(run.hp,(b.hpGhost??run.hp)-S.maxHp/100);bar(bx,hy,bW,bh,run.hp/S.maxHp,'#f8705a','#c9301f',b.hpGhost/S.maxHp);T(ceil(run.hp)+' / '+S.maxHp,bx+bW/2,hy+bh/2+(small?4.2:5),small?11.5:13.5,'#fff4e0','center',{st:2.6,m:bW-10});
   bar(bx+1,hy+bh+5,bW-2,3,run.xp/xpNeed(run.level),'#f6db9c','#b98a4a',0,null,1);
   let ly=hy+bh+12;if(!TOUCH.dev){const dk=1-player.dashCd/S.dashCd;bar(bx+1,ly,bW*.5-4,3,dk,'#a9dcff','#4f8fc0',0,null,1);bar(bx+bW*.5+3,ly,bW*.5-4,3,b.a84?.ready?1:ultK(),'#ffcf7a','#c07a2a',0,null,1);ly+=7}
   const tags=[];if(run.hp<S.maxHp*.3)tags.push(['背水一战 +25%','#ff9a86']);if(b.rageT>b.time)tags.push(['杀意 +20%','#ffb780']);if(b.pcT>b.time)tags.push(['必定暴击','#ffdf9a']);if(b.drill)tags.push(['演武 +25%','#a5f0da']);if(b.mod&&MODS[b.mod])tags.push([MODS[b.mod].n,'#e9c67e']);
   let tx=bx;for(const [t,c] of tags){const w=wid(t,12,1);if(tx>bx&&tx+w>bx+bW){tx=bx;ly+=16}T(t,tx,ly+11,12,c,'left',{h:1,st:2.4,m:bW});tx+=w+9}if(tags.length)ly+=16;
   // 第五幕的目标：放在血条下面，不挡场子中间
   if(b.a98&&!b.won&&!b.a98.sky){const s=Chapter98.status(b);if(!/^击败/.test(s)){const py=max(ly+4,Tp+av+4),w=min(tall?R-L:bw+6,wid(s,14,1)+26);rr(L-4,py,w,24,2);g.fillStyle='#170f12e6';g.fill();g.lineWidth=1;g.strokeStyle='#8a6538';g.stroke();T(s,L+9,py+17,14,'#ffe0a0','left',{h:1,st:0,m:w-26});ly=py+25}}
//@@boss
    if(compact){
     T(role,x0+1,y+10,11,c[0],'left',{h:1,st:2.4,m:cw*.5});
     T(pct,x0+cw-1,y+10,11,'#ecd6a4','right',{h:1,st:2.4,m:cw*.45});
     y+=14;K(name,cx,y+s-1,s+1,'center',cw-2);
    }else{
     const label=min(46,wid(role,12,1)),val=min(42,wid(pct,12,1)),ks=s+(small?6:9);
     T(role,x0+3,y+s-2,12,c[0],'left',{h:1,st:2.4,m:label});
     T(pct,x0+cw-3,y+s-2,12.5,'#ecd6a4','right',{h:1,st:2.4,m:val});
     const nw=min(wk126(name,ks),cw-label-val-26),ln=min(64,(cw-nw)/2-max(label,val)-16);K(name,cx,y+s+1,ks,'center',cw-label-val-26);
     if(ln>12)for(const e of [-1,1]){const a=cx+e*(nw/2+8),z=a+e*ln,yy=y+s-ks*.3;const l=g.createLinearGradient(a,0,z,0);l.addColorStop(0,'#d9a95c');l.addColorStop(1,'#d9a95c00');g.fillStyle=l;g.fillRect(min(a,z),yy,ln,1.2)}
     y+=small?3:5
    }
//@@score
   // 右上：时间、晶石、斩杀
   const rx=R-pause;let ry=Tp+16;const two=foes.length&&clock;if(two){T(clock,rx,ry,small?17:20,rem<=8&&!b.won?'#ff9a86':'#fff0cf','right',{h:1,st:3,m:rw});ry+=18}
   {const z=small?13:15,iz=z+4;let x=rx;const put=(v,n)=>{Skin126.icon(g,n,x-iz,ry-z*.92,iz);x-=iz+3;const t=String(v);T(t,x,ry,z,'#f0e2c6','right',{h:1,st:2.4});x-=wid(t,z,1)+10};put(run.crystals+b.crystals,'u-crystal');if(two||!tall)put(b.kills,'u-skull');else{ry+=18;x=rx;put(b.kills,'u-skull')}}
//@@quest
 function quest(title,k){g=SC;const m=/^(.*?)[\s　]+([\d.]+ 秒)$/.exec(title)||[0,title,''],s=TOUCH.dev||H<520?15:18,w1=wid(m[1],s,1),w2=m[2]?wid(m[2],s+2,1)+14:0,bar119=battle?.bars89,w=min(bar119?.width||W*.6,w1+w2+36),y=(bar119?.bottom105||b105(battle)||(TOUCH.dev?safe73.t:0)+(H>W?64:10))+4,x=bar119?bar119.x0+(bar119.width-w)/2:W/2-w/2;g.save();g.setTransform(DPR,0,0,DPR,0,0);
  const f=nine126('btn2',w,34,36,12);if(f)g.drawImage(f,x,y,round(w),34);else{rr(x,y,w,34,3);g.fillStyle='#170f12e6';g.fill()}T(m[1],x+17,y+21,s,'#ffe0a0','left',{h:1,st:0,m:max(24,w-w2-34)});if(m[2])T(m[2],x+w-17,y+21.5,s+2,k<.3?'#ff9a86':'#fff0cf','right',{h:1,st:0});bar(x+15,y+26.5,w-30,2.4,k,k<.3?'#ff9a78':'#f6db9c',k<.3?'#c9301f':'#b98a4a',0,null,1);g.restore()}
