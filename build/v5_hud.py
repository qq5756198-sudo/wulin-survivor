p='/home/user/wulin/part_render3.js';s=open(p).read()
a=s.index("  // 左上：头像、血条、内力条");b=s.index("  const skillsRight=x;")
new=r'''  // 左上：头像、血条、内力条（所有文字统一 F 号字）
  const x0=16*Z,y0=22*Z,ps=Math.round(64*Z);slotBox(x0,y0,ps,'#d9b25a');
  const pt=heroPortrait();if(pt){SC.drawImage(pt,x0+4,y0+4,ps-8,ps-8);}
  {const bw0=Math.round(ps*.8),bh0=Math.round(F*1.05),bx0=x0+ps/2-bw0/2,by0=y0+ps-bh0*.35;SC.fillStyle='#05040a';SC.fillRect(bx0-2,by0-2,bw0+4,bh0+4);SC.fillStyle='#3a2a08';SC.fillRect(bx0,by0,bw0,bh0);SC.strokeStyle='#ffd23c';SC.lineWidth=2;SC.strokeRect(bx0+1,by0+1,bw0-2,bh0-2);
    txt(`${run.level}重`,x0+ps/2,by0+bh0/2+F*.36,F,'#ffd23c','center');}
  const bx=x0+ps+16*Z,bw=Math.min(300*Z,W*.26);
  if(b.hpGhost==null)b.hpGhost=run.hp;b.hpGhost=b.hpGhost>run.hp?b.hpGhost-(S.maxHp*.5)*(1/60):run.hp;
  const hh=Math.round(30*Z);hudBar(bx,y0,bw,hh,run.hp/S.maxHp,'#ff5a4e','#a8122c',b.hpGhost/S.maxHp,Math.max(1,Math.round(S.maxHp/25)));
  txt(`${Math.ceil(run.hp)} / ${S.maxHp}`,bx+bw/2,y0+hh/2+F*.36,F,'#ffffff','center');
  const dk=clamp(1-player.dashCd/S.dashCd,0,1),dy=y0+hh+14*Z,dh=Math.round(12*Z),dw=Math.round(bw*.62);hudBar(bx,dy,dw,dh,dk,dk>=1?'#7ff8ff':'#3aa0b8','#1a5a74');
  txt(dk>=1?'冲刺就绪':'内力回复中',bx+dw+12*Z,dy+dh/2+F*.36,F,dk>=1?'#7ff8ff':'#6a6680');
  // 顶部正中：层数、倒计时条
  const kindN={battle:'擂台战',elite:'精英擂台',boss:'首领战'}[b.kind]||'';
  txt(`第 ${b.floor} 层 · ${kindN}`,W/2,y0+F*.8,F,'#ffffff','center');
  if(b.kind==='battle'){const k=clamp(b.time/b.dur,0,1),w=Math.min(320*Z,W*.24),yy=y0+F*1.35;hudBar(W/2-w/2,yy,w,8*Z,k,'#fff1c8','#c8a868');
    txt(b.won?'虫潮退了，去捡晶石':`撑住 ${Math.max(0,Math.ceil(b.dur-b.time))} 秒`,W/2,yy+8*Z+F*1.1,F,b.won?'#7ff8a0':'#d8d4e8','center');}
  // 右上：斩杀、晶石；下面一排遗物栏（空格子也画出来），悬停看说明
  const rx0=W-16*Z;let cx2=rx0;
  txt(`${run.crystals+b.crystals}`,cx2,y0+F*.8,F,'#c9a2ff','right');SC.font=`${F}px ${FP}`;cx2-=SC.measureText(`${run.crystals+b.crystals}`).width+8*Z+F*.8;
  SC.drawImage(GEMS.cry,Math.round(cx2),Math.round(y0+F*.1),Math.round(F*.8),Math.round(F*.8));cx2-=20*Z;
  txt(`斩杀 ${b.kills}`,cx2,y0+F*.8,F,'#d8d4e8','right');
  const rs=Math.round(44*Z),gap=Math.round(8*Z),nSlot=Math.max(4,run.relics.length),perRow=6;let tip=null;
  const ry0=y0+F*1.5;txt('遗 物',rx0-Math.min(nSlot,perRow)*(rs+gap)-6*Z,ry0+rs/2+F*.36,F,'#ffd23c','right');
  for(let i=0;i<nSlot;i++){const col=i%perRow,row=Math.floor(i/perRow),x=rx0-rs-col*(rs+gap)-3,y=ry0+row*(rs+gap);
    const r=run.relics[run.relics.length-1-i];
    if(!r){SC.fillStyle='rgba(5,4,10,.6)';SC.fillRect(x,y,rs,rs);SC.strokeStyle='#2e2944';SC.lineWidth=2;SC.setLineDash([4,4]);SC.strokeRect(x+1,y+1,rs-2,rs-2);SC.setLineDash([]);continue;}
    const fresh=b.time<4&&i===0&&b._newRelic===r;slotBox(x,y,rs,'#ffd23c',fresh?.5+.5*Math.sin(b.time*10):0);
    const ig=SC.createRadialGradient(x+rs/2,y+rs/2,0,x+rs/2,y+rs/2,rs*.6);ig.addColorStop(0,'rgba(255,170,40,.45)');ig.addColorStop(1,'rgba(255,170,40,0)');SC.fillStyle=ig;SC.fillRect(x+2,y+2,rs-4,rs-4);
    txt(RELICS[r].ic,x+rs/2,y+rs/2+F*.36,F,'#fff1c0','center');
    if(MOUSE.x>=x&&MOUSE.x<=x+rs&&MOUSE.y>=y&&MOUSE.y<=y+rs)tip={t:RELICS[r].n,c:'#ffd23c',l:[RELICS[r].d,RELICS[r].lore],x:x+rs,y:y+rs+10,al:'right'};}
  if(b.time<10&&!b.paused){SC.globalAlpha=clamp(10-b.time,0,1);txt('Tab 查看行囊',rx0,ry0+Math.ceil(nSlot/perRow)*(rs+gap)+F*.9,F,'#6b6688','right');SC.globalAlpha=1;}
  // 左下：武功栏，冷却转圈，悬停看说明
  const ks=Object.keys(run.skills),ss=Math.round(56*Z);let x=16*Z;const y=H-ss-30*Z;
  for(const k of ks){const s=SK[k],lv=run.skills[k],col=SEALCOL[s.seal]||'#b47cff';
    const cd=b.skillCd&&b.skillCd[k],rem=b.skillT[k],ready=!(cd&&rem>0&&cd>.6);
    slotBox(x,y,ss,col,ready?.8:0);
    const ig=SC.createRadialGradient(x+ss/2,y+ss/2,0,x+ss/2,y+ss/2,ss*.6);ig.addColorStop(0,col+'55');ig.addColorStop(1,col+'00');SC.fillStyle=ig;SC.fillRect(x+2,y+2,ss-4,ss-4);
    txt(s.ic,x+ss/2,y+ss/2+F*.62,Math.round(F*1.5/12)*12,'#ffffff','center');
    if(!ready){const f=clamp(rem/cd,0,1),cx=x+ss/2,cy=y+ss/2;SC.save();SC.beginPath();SC.rect(x+2,y+2,ss-4,ss-4);SC.clip();
      SC.fillStyle='rgba(5,4,10,.72)';SC.beginPath();SC.moveTo(cx,cy);SC.arc(cx,cy,ss,-Math.PI/2,-Math.PI/2+f*Math.PI*2);SC.closePath();SC.fill();SC.restore();}
    for(let i=0;i<s.max;i++){SC.fillStyle=i<lv?col:'#2a2638';SC.fillRect(Math.round(x+i*(ss/s.max)+1),Math.round(y+ss+8*Z),Math.round(ss/s.max-3),Math.round(6*Z));}
    if(MOUSE.x>=x&&MOUSE.x<=x+ss&&MOUSE.y>=y&&MOUSE.y<=y+ss)tip={t:`${s.n} · ${lv}重`,c:col,l:[s.d[lv-1]],x:x,y:y-12,al:'left',up:true};
    x+=ss+12*Z;}
  if(tip)tipBox(tip,F);
'''
s=s[:a]+new+s[b:]
old="""  // 消息
  let my=H*.26;for(const m of b.msgs){"""
assert s.count(old)==1
s=s.replace(old,"""  // 消息（首领报幕时不叠字）
  const introOn=b.bossIntro!=null&&tt-b.bossIntro<2.8;let my=H*.24;if(!introOn)for(const m of b.msgs){""")
s+=open('/home/user/wulin/build/v5_funcs.js').read()
open(p,'w').write(s)
print('ok')
