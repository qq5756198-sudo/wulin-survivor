'use strict';
// Layered atlas, Acts I-III. Keep the existing move sets, AI and collision timing.
module.exports=({g,replace,before,after})=>{
 // Alias skins (summons and event variants) keep an animated model as well.
 g[16273]=`   const own=e.rival||e.rvId||battle?.rival===e?(rivals.get(k)??roles.get(k)):(roles.get(k)??rivals.get(k));
   return own??bySprite.get(EVIS[k]?.w)??roles.get(e.type)??rivals.get(e.type)??(e.type==='boss'?126:e.big?81:0)`;
 // The camera can scroll during a pause. Sample world coordinates only. In
 // particular some chase patterns directly write x/y and keep zero velocity.
 replace(16751,',spd=hypot',';let spd=hypot');
 after(16759,`  if(dt>0&&s.prevX103!=null){
    const d=hypot(e.x-s.prevX103,e.y-s.prevY103);
    if(d<max(14,dt*460))spd=min(230,d/dt)
  }
  s.prevX103=e.x;s.prevY103=e.y;`);
 g[16765]='    s.phase+=dt*a.style80.pace*(a.lift?1.65+speed*2:min(10.4,spd/(size*WU)*(major?8.6:7.35)));';
 // Keep a quiet guard. The shoulder follows the chest, the wrist settles
 // a fraction later. The torso yields to the other leg as weight transfers.
 before(16570,`    if(id>=50){
      const calm=(1-live*.83)*softJ80,breathing=t*(1.77+.055*(id%8))+id;
      const chest=sin(breathing),trail=sin(breathing-.68-side*.13),weight=sin(phase-.31)*moving;
      if(role==='armL'||role==='armR'){
        dy-=H*calm*.0105*chest;dx+=W*calm*.0055*side*trail;
        angle+=calm*side*(.042*trail+.047*weight);
        if(joint)jointAngle-=calm*side*(.064*sin(breathing-1.16)+.036*weight)
      }else if(role==='head'){
        dy-=H*calm*.009*chest;angle+=calm*(.031*trail-.02*weight)
      }else if(role==='cloth'||role==='tail'){
        angle+=calm*.04*sin(breathing-1.1-bone.cycle)
      }
    }`);
 replace(16333,'sin(t*3.6)','sin(t*2.01)');
 replace(16333,'sin(t*4+n*.72)','sin(t*2.29+n*.72)');
 replace(16341,'sin(t*12+phase','sin(t*7+phase');
 replace(16534,'hover?t*12+phase','hover?t*7+phase');
 replace(16665,'sin(t*3.25)','sin(t*1.95)');
 // Additional weight on the planted side applies to bespoke skeletal rigs as
 // well as the layered ones. Temper heavy characters' respiration.
 replace(14093,'osc=t*2.5','osc=t*(1.65+(id%6)*.082)');
 g[14123]=`  part(j,x,y,walk*sign*8.6*k+q*3,walk*sign*3.1*k,-q*4.9*k)`;
 before(16691,`   if(id>=50){
     const guard=t*(1.77+.055*(id%8))+id,free=(REDUCED?.28:1)*(1-.86*feel);
     const breath=sin(guard),weight=sin(phase-.31)*move;
     if(kind!=='root'&&kind!=='slither'){
       sway+=free*(.47*sin(guard-.54)+.78*weight);
       lean+=free*(.012*sin(guard-.39)+.009*weight);
       lift+=free*(air?.89:.52)*breath
     }
   }`);
 // A static, thirteenth frame used to freeze all idle crowds on small screens.
 // Give each small creature 12 walking frames and a separate 12-frame rest
 // loop. A cache miss must not borrow a walking frame for a stationary actor.
 replace(16816,'s.speed,.25+.75*fx,hit','s.speed,.25+.75*fx,hit,s.clock??t');
 replace(20724,'fx,hit)','fx,hit,clock=0)');
 g[20725]=`     const idle=speed<.14,base=id*24+(idle?12:0);
     const step=((Math.floor((idle?clock*4:phase*6/Math.PI))%12)+12)%12;`;
 g[20726]='     const key=base+step;';
 replace(20730,'poses.get(id*16+(step+i)%12)','poses.get(base+(step+i)%12)');
 replace(20730,'poses.get(id*16+(step+12-i)%12)','poses.get(base+(step+12-i)%12)');
 replace(20734,'poses.size>=144','poses.size>=216');
 g[20735]='         c=mk(96,96);const a=c.getContext("2d"),v=step*Math.PI/6;';
 g[20736]='         paint(a,id,48,73.2,48,false,idle?v/2:v/8,idle?0:v,idle?0:1,0,0,0,0,1,0,0,fx,null);';
 // Chain prison can be fought in Act III before entering the fourth tower.
 replace(19671,'if(src.warden)e.warden87=true;','if(src.warden){e.warden87=true;Actors100.preload(1)}');
};
