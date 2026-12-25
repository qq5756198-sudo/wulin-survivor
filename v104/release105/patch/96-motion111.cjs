'use strict';
// 只在渲染时计算。保留原实体、判定、武器碰撞与计时器。
module.exports=({read,here,rep})=>{
 rep('const Motion75=(()=>{',read(here('motion111.js'))+'\nconst Motion75=(()=>{');
 rep('const pj=profileJ80[id],softJ80=',`const force111=id>=50&&!REDUCED&&!death?Motion111.early(a,t,phase,moving,wind,cast,hit,seg):null;
   const pj=profileJ80[id],softJ80=`);
 rep('g.save();g.translate(pivotX+dx,pivotY+dy);g.rotate(angle);',`if(force111){
      const f=force111,lead=side===pj.lead,sign=px>=50?1:-1;
      const prep=f.hold,fire=f.snap,settle=f.follow;
      if(role==='armL'||role==='armR'){
       const power=lead?1:-.55,grip=rigidHands76.has(id);
       dx+=W*((fire*.019-prep*.013+settle*.006)*power+.004*f.turn*side);
       dy+=H*(-.007*f.breath-.008*f.turn*side-.009*prep+.006*settle);
       angle+=sign*power*(.05*f.settle+.064*prep-.091*fire-.033*settle)*(grip?.64:1);
       if(joint&&!grip)jointAngle=max(-.83,min(.83,jointAngle+sign*power*(.072*prep-.12*fire+.078*settle+.052*f.settle)));
      }else if(role==='head'){
       angle-=f.r*.73;dx+=W*(.005*f.settle-.006*hit);dy-=H*.005*f.breath
      }else if(role==='cloth'||role==='tail'||role==='flame'){
       angle+=side*(.043*f.settle+.051*prep-.071*settle-.038*f.turn)
      }else if(role==='wingL'||role==='wingR'||role==='drone'||role==='orbit'){
       angle+=side*(.043*f.settle+.063*prep-.052*settle)
      }
    }
    g.save();g.translate(pivotX+dx,pivotY+dy);g.rotate(angle);`);
 rep('follow80(a,t,phase,move,action,feel,pathTemp80);',`if(id>=50&&!REDUCED&&!death){
     const p=Motion111.early(a,t,phase,move,wind,cast,hit,action);
     if(p){sway+=p.x;lift+=p.y;lean+=p.r}
   }
   follow80(a,t,phase,move,action,feel,pathTemp80);`);
 rep('return pick(q.action,.46*load,load,0,p>=.65?q.pre||0:0,{lock:true,angle:q.angle})',`const frame=boss?Motion111.exposure(id,q,.5*p,windTime,REDUCED):0;
    return pick(q.action,.43*p,load,0,frame,{lock:true,angle:q.angle})`);
 rep('const cel=u<(q.follow ? .46 : .62)?q.peak:u<.78?q.follow||0:0;',`const cel=Motion111.exposure(id,q,.5+.5*u,windTime,REDUCED);`);
 // 近身时让出闪避空间，远处逐步放开轮廓的尺寸。只改变画面。
 rep('const size=sizeFor(id,e),h=size*im.naturalHeight/max(im.naturalHeight,im.naturalWidth);',`const base111=sizeFor(id,e);
  const size=id===16&&z?.white&&!e.k88?min(base111*(1+(.16+.045*((z.phase||1)-1))*smooth((hypot(e.x-player.x,e.y-player.y)-45)/90)),max(base111,min(LH*.53,LW*.48,p.y+16))):base111;
  const h=size*im.naturalHeight/max(im.naturalHeight,im.naturalWidth);`);
 // 预览、图鉴和战斗的绘制代码共用同一套修改。
 for(const [needle,replacement] of Object.values(module.exports.shared).flat())rep(needle,replacement);
};
module.exports.shared={
 paint:[
 ["if(live)g.globalAlpha*=quiet ? .4:.68;","if(live&&id!==16)g.globalAlpha*=quiet ? .4:.68;"],
 ["if(id===16){crown(g,ambient*(phase===3?-.27:.18),c,53,7,phase);if(phase>1)crown(g,-ambient*.33,c,46,14,phase)}","if(id===16){Motion111.eclipse(g,t,phase,wind,k,opt.reduced,opt.gallery,!!alt)}"],
 ["if([2,6,13,16,17].includes(id))satellite(g,id,ambient,c,phase,k,false);","if([2,6,13,17].includes(id))satellite(g,id,ambient,c,phase,k,false);"],
 ["if([2,6,13,16,17].includes(id))satellite(g,id,t*drift,c,phase,k,true);","if([2,6,13,17].includes(id))satellite(g,id,t*drift,c,phase,k,true);"],
 ["if(major||id===35){","if((major&&id!==16)||id===35){"],
 ["for(let j=0;j<(id===16?13:7);j++){","for(let j=0;j<7;j++){"],
 ["const drift=live ? .32 : 1,breath=sin(t*(metal?1.54:1.92)),swing=sin(stride);","const drift=live ? .32 : 1,breath=id===16?(1-wind)*sin(t*1.24):sin(t*(metal?1.54:1.92)),swing=sin(stride);"],
 ["const moving=opt.still||id===34||id===13?0:walk;","const moving=opt.still||id===34||id===13?0:id===16?walk*(1-wind)*.64:walk;"],
 ["[71,44],[58,40],[76,38]","[71,44],[59,42],[76,38]"],
 ['const quiet=live&&!opt.wind&&!opt.cast;',`const quiet=live&&!opt.wind&&!opt.cast;
  const kinetics=Motion111.late(id,t,stride,moving,wind,k,hit,u,!!(opt.wind||opt.cast||opt.lock)&&a>=6,!opt.still&&!opt.down&&!opt.low&&!opt.reduced);`],
 ['g.translate(dx+rig.dx*scale,dy-rig.dy*scale);',`g.translate(dx+rig.dx*scale+(kinetics?.x||0),dy-rig.dy*scale+(kinetics?.y||0));`],
 ['g.rotate(lean+rig.angle*scale);','g.rotate(lean+rig.angle*scale+(kinetics?.r||0));'],
 ['hit,bob,opt.reduced)){','hit,bob,opt.reduced,kinetics)){']
 ],
 rig103:[
 ['function draw(g,id,im,w,h,t,gait,move,wind,cast,hit,bob,reduced){','function draw(g,id,im,w,h,t,gait,move,wind,cast,hit,bob,reduced,force111){'],
 ['g.translate(px+x*X*b,py+y*Y*b);g.rotate(angle*b*sp);',`if(force111){
    const {style,press:load,snap,after,lag,inhale,plant}=force111;
    const recoil=snap*.76+after*.48;
    switch(kind){
     case 'arm':case 'fist':case 'claw':
      x+=side*(.54*lag+.59*plant)+.92*(recoil-load);
      y-=.87*inhale+.53*plant*side+.82*load;
      angle+=side*(.052*lag+.069*load-.082*recoil);break;
     case 'pole':case 'hammer':case 'blade':
      angle+=side*(.031*lag+.037*plant+(kind==='pole'?.067:.1)*load-.062*recoil);
      x+=(style==='spear'?1.57:.87)*(recoil-load);y-=.58*inhale+.51*plant+.77*load;break;
     case 'weight':case 'shield':case 'book':case 'gun':
      y-=.64*inhale+.59*plant+.82*load;angle+=side*(.025*lag-.041*load+.02*after);break;
     case 'head':angle-=force111.r*.84;y-=.69*inhale;x+=.44*lag;break;
     case 'chain':case 'lock':case 'balance':
      angle+=side*(.073*lag+.088*sin(gait-1.45)*walk-.108*after);break;
     case 'mane':case 'cloth':case 'drift':case 'tail':case 'fin':
      angle+=side*(.041*lag-.043*plant+.083*after-.046*load);x-=.76*after;y-=.65*lag;break;
     case 'orb':case 'wing':case 'ray':case 'eye':case 'needle':
      angle+=side*(.041*lag-.044*load+.036*after);y-=.73*lag+.77*load;break;
    }
   }
   g.translate(px+x*X*b,py+y*Y*b);g.rotate(angle*b*sp);`]
 ]
};
