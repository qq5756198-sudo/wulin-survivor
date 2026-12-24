'use strict';
// 烛阴保留蓄势、吐息、甩尾、腾空、日蚀和坠击的时点。直接驱动原画的五个部件。
module.exports=x=>{
 const p=x.js.indexOf('function dragon76(');
 const i=x.js.indexOf(" const dark='#11091c';",p),j=x.js.indexOf('\n}\n',i);
 if(p<0||i<p||j<i||j-i>20000)throw Error('烛阴动作代码位置不符');
 x.js=x.js.slice(0,i)+`
 const soft=(REDUCED?.33:1)*(1-rig.death*.67);
 const part=(n,dx,dy,angle,scale=1)=>{
   const [,x,y]=a.bones[n],cx=x*a.w/100,cy=y*a.h/100;
   g.save();g.translate(cx+soft*dx*a.w/100,cy+soft*dy*a.h/100);
   g.rotate(angle*soft);g.scale(1+soft*(scale-1),1+soft*(scale-1));g.translate(-cx,-cy);
   rig.bone(g,n);g.restore()
 };
 const strike=breathe+.62*ascent+.86*fall+.45*glare;
 const pull=inhale+windup+.62*twilight+charge;
 part(0,0,0,.012*sin(k-1.9)+.018*lift,.998+.01*cos(k-.77));
 part(1,.12*(rx-80),.13*(ry-76.5),.057*sin(k-3.35)+.09*windup-.19*whip+.038*arc80);
 part(2,.44*cos(k-1)+.96*strike,-.52*sin(k-1.3)+1.1*strike-.86*pull,.024*sin(k-.45)+.06*strike-.05*pull);
 part(3,-.55*cos(k-.8)-.94*strike,.48*sin(k-.72)+1.28*strike-.78*pull,-.028*sin(k-.87)-.054*strike+.057*pull);
 part(4,.107*(hx-56),.18*(hy-32.3),.22*turn,1+.4*(bulge-1));`+x.js.slice(j);
};

