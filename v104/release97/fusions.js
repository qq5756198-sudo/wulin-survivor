// Hidden martial arts. Only the EQUIPPED talent resonates. Its Q activation stays independent.
const Fusion97=(()=>{
  const {sin,cos,atan2,hypot,min,max,PI}=Math, tau=2*PI, key='wlxcz_fusion97';
  const forms=[], byTalent=new Map(), fights=new WeakMap();
  function form(id,n,skills,talents,cd,c,d){
    const f={id,n,skills:skills.split(' '),talents:talents.split(' '),cd,c,d};
    forms.push(f);
    for(const k of f.talents){
      if(!byTalent.has(k))byTalent.set(k,[]);
      byTalent.get(k).push(f);
    }
  }
  form('gate','回龙穿隙','xianglong','n48 s10 n39 ying b12 c13 trail85 fan85',5.8,'#94e5ff','在敌人背后打开裂隙。第一掌向前，第二掌从背后打回来。');
  form('giant','龙游天际','xianglong','c10 c6 n6 a12 s13 force85 waves85 quake85 edge85',7,'#ffcf74','巨龙沿直线冲过半个战场，推开沿途小怪。');
  form('well','百川归海','xixing qiankun','xi2 s1 n26 n17 c20 a13 n7 s11 b10 range85',7.5,'#baadff','在强敌脚下拉起漩涡，把附近小怪卷进中心。合掌时引爆。');
  form('ghost','三步留形','lingbo','fsh n19 s3 b14 c7 b7 foot85 free85 b12 ying n46',4.5,'#80e8cb','冲刺路线上留下三道身影，依次追斩离它们最近的敌人。');
  form('mirror','借力还锋','taiji','jin jia b19 a7 n20 n1 n9 b13 a9 n41 c8 iron85 guard85 shell85 crown85',6.5,'#ffe3a0','化去身边最多六枚敌弹，再将劲力打回去。拦下越多，反击越强。');
  form('clock','停云九剑','dugu','n10 n38 n31 a13 n15 s6 c17 c9 fork85 a15 cross85',7.2,'#b0d8ff','定住小怪，让九道剑气同时落下。强敌不受定身，仍会中剑。');
  form('sun','一身烈日','jiuyang','s5 n47 n2 n25 dan nu a6 s4 c5 n4 wrath85 tide85',6.2,'#ffb177','身边爆发两轮热浪。自己气血越低，热浪越大、越强。');
  form('skip','一石过江','tanzhi yiyang','c12 c13 c14 a11 n18 n34 n35 a16 n43 range85 b18 trail85 n12',5.3,'#98f5e0','指劲在敌阵中弹射六次，最后一道折返，追击最初的目标。');
  form('storm','引雷开路','wrench','lei n32 s7 n30 c12 c14 c9 b18 b15 n4 fork85 cross85',6.8,'#b7c7ff','扳手接住雷光，三道落雷依次劈向敌阵，最后一道追踪强敌。');
  form('orbit','双星逐月','yunv liumai','xing s12 b8 n28 n12 n11 s15 s3 star85 n43',7.3,'#ffc5ec','两道剑光绕身两圈，一圈近，一圈远。走位可让剑光扫过更多敌人。');
  form('fault','踏碎山河','hama bangfa','b9 n13 n6 s4 s5 n40 quake85 n25 fall85 waves85',6.9,'#f1cf8a','地面裂开三条缝，石峰沿裂缝依次升起，把围攻的小怪向外推。');
  form('anvil','百炼回春','wrench','c8 c17 c11 c15 c16 c19 b11 ren jia mian n33 s8 pulse85 iron85 a14 a9 n8',9,'#bde991','扳手敲响护心甲，铜环震退小怪。命中至少三个敌人或一名强敌，回复 2% 气血。');

  const skillNames=f=>f.skills.map(k=>SK[k].n).join('或');
  const level=f=>max(...f.skills.map(k=>run?.skills?.[k]||0));
  const activeForms=()=>run?.teq?(byTalent.get(run.teq)||[]).filter(level):[];
  const discovered=new Set();
  function read(){
    try{
      const ids=JSON.parse(localStorage.getItem(key)||'[]');
      if(Array.isArray(ids))for(const f of forms)if(ids.includes(f.id))discovered.add(f.id);
    }catch(_){}
  }
  function finish(b){
    const s=fights.get(b);
    if(!s||!s.found.size)return;
    read();
    for(const id of s.found)discovered.add(id);
    try{localStorage.setItem(key,JSON.stringify([...discovered]))}catch(_){}
    s.found.clear();
  }
  function hint(k){
    const list=byTalent.get(k)||[];
    if(!list.length)return '';
    return '　'+list.map(f=>level(f)?'已配成「'+f.n+'」':'配'+skillNames(f)+'可出「'+f.n+'」').join(' · ');
  }
  function book(){
    read();
    const on=activeForms();
    return '<section style="text-align:left;line-height:1.6;letter-spacing:normal"><div style="font-size:18px;color:#ffdf9b">异星合招　'+discovered.size+' / '+forms.length+'</div>'+
      '<p style="font-size:15px;margin:6px 0 12px;color:#d7d4cd">学会相应武功，再在天赋囊装备所列天赋中的任意一项。合招自行发动，不消耗夺天值。战斗结束后记入图鉴。</p>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px">'+forms.map((f,i)=>{
        const seen=discovered.has(f.id),active=on.includes(f),color=active?f.c:seen?'#f1d49a':'#bcbfc7';
        return '<article style="padding:12px 14px;border:1px solid '+color+'55;border-radius:8px;background:rgba(6,14,25,.62);font-size:15px;overflow-wrap:anywhere"><div style="display:flex;justify-content:space-between;gap:5px;flex-wrap:wrap;color:'+color+'"><b style="font-size:17px">'+String(i+1).padStart(2,'0')+'　'+f.n+'</b><span>'+(active?'已配成':seen?'已领悟':'未领悟')+'</span></div>'+
          '<div style="color:#e5e5dc;margin:6px 0">'+f.d+'　'+f.cd+' 秒</div><b style="color:'+f.c+'">'+esc(skillNames(f))+'</b><div style="font-size:14px;color:#c1cbd4">'+f.talents.map(k=>esc(TAL[k].n)).join('、')+'</div></article>';
      }).join('')+'</div></section>';
  }
  function summary(){
    if(!run)return '';
    const on=activeForms(),used=run.fusion97||{},list=forms.filter(f=>on.includes(f)||used[f.id]);
    if(!list.length)return '';
    return '<div style="font-size:15px;line-height:1.7;text-align:left;padding:8px 0">异星合招　'+list.map(f=>'<span style="display:inline-block;color:'+f.c+'">'+f.n+(on.includes(f)?' · 已配成':'')+' × '+(Number(used[f.id])||0)+'</span>').join('　')+'</div>';
  }

  const point=o=>({x:o.x,y:o.y}), dist=(a,b)=>hypot(b.x-a.x,b.y-a.y);
  const angle=(a,b)=>atan2(b.y-a.y,b.x-a.x),polar=(o,a,r)=>({x:o.x+r*cos(a),y:o.y+r*sin(a)});
  const mix=(p,q,k)=>({x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k});
  const big=e=>isBig(e)||e.duel84||e.rival;
  const alive=e=>e&&!e.dead&&e.hp>0&&!(e.charmT>0)&&!e.puppet&&!e.actor88;
  const enabled=b=>b&&b===battle&&run&&player&&state==='battle'&&!b.paused&&!b.won&&!b.dead&&!b.scene78&&!b.a84?.down&&!b.a84?.ready&&!b.a84?.unseal;
  function target(b,o,range,priority=true,skip=null){
    let best=null,d=Infinity;
    for(const e of b.enemies){
      if(!alive(e)||skip?.has(e))continue;
      const r=dist(o,e);
      if(r>range)continue;
      const w=r-(priority&&big(e)?1000:0);
      if(w<d){best=e;d=w}
    }
    return best;
  }
  function update(b,dt){
    if(!enabled(b)||!(dt>0))return;
    let s=fights.get(b);
    if(!s&&!run.teq)return;
    if(!s){
      s={found:new Set(),next:{},fx:[],events:[],t:0,dash:false,origin:point(player),prev:point(player)};
      fights.set(b,s);
    }
    s.t+=dt;
    const t=s.t,p=player,dash=p.dashT>0,land=s.dash&&!dash;
    if(dash&&!s.dash)s.origin=s.prev;
    s.prev=point(p);s.dash=dash;
    while(s.fx.length&&s.fx[0].end<=t)s.fx.shift();
    if(s.fx.length>12)s.fx=s.fx.filter(f=>f.end>t);
    const fx=(type,q,c,life,opt={})=>{
      if(s.fx.length>=40)s.fx.shift();
      s.fx.push({type,...point(q),c,start:s.t,end:s.t+life,...opt});
    };
    // Effects are scheduled in simulation time. A pause cannot trigger a delayed hit.
    const later=(delay,fn)=>s.events.push({at:t+delay,fn});
    const unit=14+min(45,max(1,b.floor||1))*3.1;
    const hit=(e,power,o=p,push=0)=>{
      if(!enabled(b)||!alive(e))return;
      const prev=CUR_SK,lv=CUR_LV,old=LVM;
      CUR_SK=null;CUR_LV=0;LVM=1;
      try{dmgEnemy(e,power*unit,e.x-o.x,e.y-o.y,push)}
      finally{CUR_SK=prev;CUR_LV=lv;LVM=old}
    };
    const each=(q,r,fn)=>{
      for(const e of b.enemies.slice())if(enabled(b)&&alive(e)&&dist(e,q)<r+(e.r||0))fn(e);
    };
    const path=(a,z,r,power,knock=0,seen=null)=>{
      for(const e of b.enemies.slice()){
        if(!alive(e)||seen?.has(e)||v57Seg(e.x,e.y,a.x,a.y,z.x,z.y)>r+(e.r||0))continue;
        seen?.add(e);hit(e,power,a,knock);
      }
    };
    const ready=s.events.filter(ev=>ev.at<=t);
    if(ready.length)s.events=s.events.filter(ev=>ev.at>t);
    for(const ev of ready)if(enabled(b))ev.fn();
    if(!enabled(b)||!run.teq)return;
    const options=byTalent.get(run.teq);
    if(!options)return;
    for(const f of options){
      const lv=level(f);
      if(!enabled(b)||!lv||t<(s.next[f.id]??(f.id==='ghost'?0:1.1+forms.indexOf(f)*.09)))continue;
      if(f.id==='ghost'&&!land)continue;
      const nearby={well:420,clock:410,sun:200+60*(1-run.hp/S.maxHp),orbit:225,anvil:175};
      const e=target(b,p,nearby[f.id]||530);
      if(!e)continue;
      const a=point(p),v=point(e),ang=angle(a,v),c=f.c,k=.9+.05*min(lv,5);
      s.next[f.id]=t+f.cd;s.found.add(f.id);
      const stats=run.fusion97||(run.fusion97={});stats[f.id]=(stats[f.id]||0)+1;
      switch(f.id){
        case 'gate':{
          const back=polar(v,ang,96),end=polar(a,ang,-38);
          fx('portal',back,c,.72,{ang});
          fx('streak',a,c,.35,{z:back});
          path(a,back,27,.89*k,45);
          later(.33,()=>{fx('streak',back,c,.38,{z:end});path(back,end,35,1.25*k,140)});
          break;
        }
        case 'giant':{
          const z=polar(a,ang,630),seen=new Set();
          fx('dragon',a,c,.76,{z});
          for(let i=0;i<8;i++)later(.072*i,()=>path(mix(a,z,i/8),mix(a,z,(i+1)/8),52,1.95*k,280,seen));
          break;
        }
        case 'well':{
          fx('vortex',v,c,1.16,{r:190});
          for(let i=0;i<6;i++)later(.14*i,()=>each(v,190,q=>{
            if(!big(q)){
              const d=dist(v,q)||1,r=max(0,min(d-20,30))/d;
              q.x+=(v.x-q.x)*r;q.y+=(v.y-q.y)*r;
            }
          }));
          later(.86,()=>{fx('ring',v,c,.34,{r:114});each(v,114,q=>hit(q,2.08*k,v,120))});
          break;
        }
        case 'ghost':{
          const origin=s.origin;
          for(let i=0;i<3;i++){
            const loc=mix(origin,a,i*.5);
            fx('ghost',loc,c,.5+i*.14,{ang:angle(loc,v)});
            later(.1+.14*i,()=>{
              const q=target(b,loc,460,false);if(!q)return;
              const z=polar(q,angle(loc,q),26);fx('slash',loc,c,.23,{z});path(loc,z,20,.68*k,50);
            });
          }
          break;
        }
        case 'mirror':{
          let n=0;
          for(let i=(b.ebul?.length||0)-1;i>=0&&n<6;i--){
            const bl=b.ebul[i];if(bl.own||bl.life<=0||dist(a,bl)>160)continue;
            b.ebul.splice(i,1);n++;fx('streak',bl,c,.22,{z:a});
          }
          fx('mirror',a,c,.57,{r:160});
          later(.19,()=>{
            const q=target(b,a,550)||e;
            if(!alive(q))return;
            const z=polar(q,angle(a,q),42);
            fx('streak',a,c,.38,{z});path(a,z,28+2*n,k*(1.25+.28*n),170);
          });
          break;
        }
        case 'clock':{
          each(v,145,q=>{if(!big(q))stun(q,.66)});
          fx('swords',v,c,.85,{r:145});
          later(.59,()=>{fx('ring',v,c,.3,{r:140});each(v,145,q=>hit(q,2.15*k,v,50))});
          break;
        }
        case 'sun':{
          const loss=max(0,min(1,1-run.hp/S.maxHp)),r=151+96*loss;
          for(let i=0;i<2;i++)later(i*.43,()=>{
            const rad=r*(i?1:.8);
            fx('sun',p,c,.45,{r:rad});each(p,rad,q=>hit(q,(.84+.53*loss)*k,p,55));
          });
          break;
        }
        case 'skip':{
          const used=new Set();let at=a;
          for(let i=0;i<6;i++)later(i*.1,()=>{
            const q=(!i||i===5)&&alive(e)&&dist(e,at)<620?e:target(b,at,330,false,used);
            if(!q)return;
            fx('dart',at,c,.24,{z:point(q)});used.add(q);hit(q,(i===5?.8:.75)*k,at);at=point(q);
          });
          break;
        }
        case 'storm':{
          const used=new Set();
          fx('bolt',a,c,.29,{r:74});
          for(let i=0;i<3;i++)later(.11+.24*i,()=>{
            const q=(i<2&&target(b,p,530,false,used))||target(b,p,530);if(!q)return;
            used.add(q);fx('bolt',q,c,.32,{r:132});each(q,52,x=>hit(x,(i===2?.86:.54)*k));
          });
          break;
        }
        case 'orbit':{
          for(let i=0;i<2;i++){
            const r=i?155:80,seen=new Set(),dir=i?-1:1;
            let q=polar(a,ang,r);
            fx('moon',a,c,1.5,{r,ang,dir,p});
            for(let j=1;j<=32;j++)later(j*1.5/32,()=>{
              if(j===17)seen.clear();
              const z=polar(p,ang+j*dir*tau/16,r);
              path(q,z,29,.72*k,50,seen);q=z;
            });
          }
          break;
        }
        case 'fault':{
          const seen=new Set();
          for(let j=-1;j<=1;j++){
            const v0=ang+j*.66;
            for(let i=0;i<6;i++)later(i*.086,()=>{
              const q=polar(a,v0,i*89),z=polar(a,v0,(i+1)*89);
              fx('rock',q,c,.39,{z});path(q,z,41,1.85*k,245,seen);
            });
          }
          break;
        }
        case 'anvil':{
          let count=0;fx('anvil',a,c,.5,{r:176});
          each(a,176,q=>{count+=big(q)?3:1;hit(q,1.52*k,a,240)});
          if(count>=3&&enabled(b))healAmt(S.maxHp*.02);
          break;
        }
      }
    }
  }

  // World-space brush strokes. The player FX quality setting scales brightness.
  function draw(b,g=ctx){
    const s=fights.get(b);if(!s?.fx.length||!g)return;
    const bright=(typeof fxK==='function'?fxK():.75)*.96;
    const line=(points,w=3)=>{
      g.lineWidth=w;g.beginPath();for(let i=0;i<points.length;i+=2)if(i)g.lineTo(points[i],points[i+1]);else g.moveTo(points[i],points[i+1]);g.stroke();
    };
    const circle=(r,a=0,z=tau,w=2)=>{
      g.lineWidth=w;g.beginPath();g.arc(0,0,max(.1,r),a,z);g.stroke();
    };
    function sword(length,width){
      g.beginPath();g.moveTo(-length*.68,0);g.lineTo(-length*.35,-width);g.lineTo(length*.5,0);g.lineTo(-length*.35,width);g.closePath();g.fill();
      line([-length*.4,-width*2,-length*.4,width*2],2);
    }
    for(const f of s.fx){
      const u=(s.t-f.start)/(f.end-f.start);if(u<0||u>=1)continue;
      const fade=min(1,(1-u)*3),r=f.r||0;
      g.save();
      try{
        g.lineCap='round';g.lineJoin='round';
        g.globalAlpha=bright*fade;g.strokeStyle=g.fillStyle=f.c;
        g.translate(f.p?.x??f.x,f.p?.y??f.y);
        if(f.z){
          const d=dist(f,f.z);
          g.rotate(angle(f,f.z));
          switch(f.type){
            case 'dragon':{
              const x=d*min(1,u*1.32),w=sin(u*tau)*14;
              for(let strand=-1;strand<=1;strand++){
                const pts=[];
                for(let j=0;j<=14;j++){
                  const h=j/14;
                  pts.push(x-h*min(284,x),w+sin(h*8+u*9)*h*32+strand*(1-h)*22);
                }
                line(pts,strand===0?6:2.5);
              }
              g.translate(x,w);
              for(const k of [-1,1]){
                line([-32,k*36,-14,k*15,4,k*21,25,k*7,37,k*7],4);
                line([28,k*10,2,k*32,-26,k*29],2);
              }
              line([-9,-8,12,-4],4);break;
            }
            case 'rock':{
              const h=sin(u*PI)*32;
              line([0,0,d*.26,-7,d*.63,4,d,0],4);
              for(let i=1;i<4;i++){const x=d*i/4;line([x-9,3,x-3,-h*(i%2?.66:1),x+10,1],3)}
              break;
            }
            case 'dart':{
              const x=d*min(1,u*2.5);
              line([d*max(0,u*2-1),0,x,0],2);g.translate(x,0);sword(24,4);break;
            }
            case 'slash':{
              g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.5,32,d,0);g.lineWidth=5;g.stroke();break;
            }
            default:{
              g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.5,sin(u*PI)*12,d,0);g.stroke();
              g.translate(d*min(1,u*2),0);sword(37,5);
            }
          }
          continue;
        }
        switch(f.type){
          case 'portal':
            g.rotate(f.ang);g.scale(.35,1);circle(43+u*11,0,tau,4);circle(60,u*6,u*6+PI,5);break;
          case 'vortex':
            for(let i=0;i<4;i++){
              g.rotate(PI/2);const pts=[];
              for(let j=0;j<13;j++){const a=u*6+j*.19,h=(r-j*14)*(1-.78*u);pts.push(h*cos(a),h*sin(a))}
              line(pts,3);
            }
            circle(23*(1-u),0,tau,5);break;
          case 'ghost':
            if(cos(f.ang)<0)g.scale(-1,1);
            g.translate(u*14,-7);
            line([-19,0,-8,-22,7,-29,13,-22,4,-17,1,-8,11,0],4);
            line([-9,-20,-25,-29,-46,-25],3);line([0,-15,11,-18,30,-15],3);
            g.translate(5,-33);circle(6,0,tau,3);break;
          case 'mirror':
            g.rotate(u*tau);
            for(let i=0;i<6;i++){g.rotate(PI/3);circle(r*(1-u*.9),0,.88,5)}
            break;
          case 'swords':{
            const radius=r*(1-min(1,max(0,(u-.49)*4.5)));
            circle(radius,0,tau,2);g.rotate(min(u,.49)*.73);
            for(let i=0;i<9;i++){
              g.rotate(tau/9);g.save();g.translate(-radius,0);sword(54,4);g.restore();
            }
            break;
          }
          case 'sun':
            g.rotate(u*.63);
            for(let i=0;i<12;i++){
              g.rotate(PI/6);const h=r*(.27+.73*u);
              circle(h,0,.41,4);line([h,0,h+12,-8,h*.96,-17],3);
            }break;
          case 'bolt':{
            const d=sin(17*u)*8;
            line([-17,-r,6,-r*.73,-19,-r*.6,9+d,-r*.29,-9,-r*.23,0,0],4);
            line([4,-r*.29,25+d,-r*.5,36,-r*.54],2);
            g.scale(1,.53);circle(9+42*u,0,tau,3);break;
          }
          case 'moon':
            g.rotate(f.ang+f.dir*2*tau*u);
            circle(r,f.dir>0?-1.45:0,f.dir>0?0:1.45,4);g.translate(r,0);g.rotate(f.dir*PI/2);sword(39,5);break;
          case 'anvil':
            g.rotate(-u*1.1);
            for(let i=0;i<8;i++){
              g.rotate(PI/4);const h=r*(1-(1-u)**3);circle(h,0,.69,4);
              line([h+3,0,h+13,0],3);
            }circle(r*u*.63,0,tau,2);break;
          default:circle(r*(1-(1-u)**3),0,tau,4);
        }
      }finally{g.restore()}
    }
  }
  return {update,draw,finish,book,summary,hint};
})();
