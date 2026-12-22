// 一场只放一个支线目标。胜利时才记录，原有通关流程与主线证物独立。
const Story97 = (() => {
  const KEY = 'wlxcz_story97', TAU = 2 * Math.PI, REWARD = 35;
  const {min,max,sin,cos,atan2,hypot} = Math;
  const routes = [
    {
      ink:'#ffd278', title:'别剪这一段', unit:'段原片',
      guide:'走进金色镜头，累计停留两秒，帮二丫把原片送回地球。',
      reply:['【禾二丫】收到！我备份了三份，他们删不掉了。','【地球】看清了，胸甲上的掌印是陆行舟打的！','【禾二丫】这回，让地球自己选播哪一段。'],
      notes:['镜头里，飞雨把扳手塞回腰间，先去扶人。','有人把白掌印那一帧冲洗出来，贴在了训练馆里。','地球寄来一张照片。满街的人站在雨里，看完了整场比赛。'],
      ending:'二丫对准镜头挥了挥手。这回，全场都跟着她向地球挥手。',
      full:'第一排的屏幕亮了。二丫把陆行舟朝家里挥手的画面，留到了最后。'
    },
    {
      ink:'#87f5d3', title:'让他们回家', unit:'人获救',
      guide:'冲刺穿过青色锁链，把人救出囚车。往后的遭遇战，他们会回来帮你。',
      reply:['【韩婶】我会包扎！以后受了伤就来找我。','【阿庆】我能干扰那些追着你打的炮弹。','【老周】护盾修好了。我替你挡一下！'],
      notes:['韩婶把药箱背上了。下场起，血量不足一半时她会来包扎一次。','阿庆接通干扰器。韩婶包扎时，他会清掉身边的敌弹。','老周修好了护盾。包扎时，还能替你挡住一秒的攻击。'],
      ending:'小石牵着救出来的人，跑到第一排跟你打招呼。',
      full:'韩婶、阿庆和老周坐在第一排。小石把半只橘子放在旁边那张空椅子上。'
    },
    {
      ink:'#b7bcff', title:'让它打自己人', unit:'座假航标',
      guide:'把银色追踪弹引到紫色航标上。绕到航标背后，就能让它自己撞上去。',
      reply:['【领航员】信号断了！我们终于能掉头了。','【领航员】后面两条船也跟上了。都在。','【禾二丫】三盏假灯全灭了。飞雨，你看窗外！'],
      notes:['第一座航标熄灭后，一条偏航的货船调了头。','货船领着两艘救生艇，从同一条岔路上开了回来。','三条船亮起舷灯，在星图上替后来的人标出了回家的路。'],
      ending:'返航名单上又多了一行。船长发来四个字，“平安到家”。',
      full:'三条船停在会场外。每一盏舷灯都朝着地球的方向。'
    }
  ];
  const index = () => run ? routeK() : null;
  const valid = k => Number.isInteger(k) && k>=0 && k<routes.length;
  const count = k => run?.side97?.route===k && Array.isArray(run.side97.floors) ? min(3,run.side97.floors.length) : 0;
  function records(){
    let obj;
    try{ obj=JSON.parse(localStorage.getItem(KEY)||'{}') }catch(_){}
    return routes.map((_,i)=>max(count(i),min(3,max(0,Number(obj?.[i])|0))));
  }
  const regular = b => b && run && b.kind==='battle' && b.floor>1 && b.floor<=35 && run.act<4 &&
    !b.team83 && !b.a84 && !b.open78 && !b.scene78 && !b.trial88 && !b.clash87 && !b.ambush;
  const d = (a,b)=>hypot(a.x-b.x,a.y-b.y);
  const point = (o,a,r)=>({x:o.x+cos(a)*r,y:o.y+sin(a)*r});
  const pos = o=>({x:o.x,y:o.y});
  function say(s,t){
    if(!s.line || (s.bubble||0)>t || t<(battle.chat87||0))return;
    dm([s.line],1);
    if(battle.chat87>t)s.line='';
    else s.bubble=t+.65;
  }
  // A target never spawns underfoot, including on narrow landscape screens.
  function place(b,s,p){
    const radius=min(167,max(78,min(VW,VH)*.245));
    const heading=hypot(p.vx,p.vy)>55 ? atan2(p.vy,p.vx) : ((b.floor+s.k)%2 ? 0 : Math.PI);
    const angle=heading+((b.floor+s.moved++)%2?1:-1)*.43;
    let best=-Infinity;
    for(let i=0;i<7;i++){
      const a=angle+i*TAU/7, o=point(p,a,radius);
      const safe=min(120,...[b.shr89,b.shr89?.other,b.chest,...(Array.isArray(b.shr)?b.shr:[])].filter(u=>Number.isFinite(u?.x)&&Number.isFinite(u.y)).map(u=>d(o,u)));
      const score=safe-i*6-(sin(a)<-.45?28:0);
      if(score>best){s.o=o;s.heading=a;best=score}
    }
    s.away=0;s.next=b.time+.45;s.ball=null;
  }
  function help(b,s,p){
    if(s.k!==1 || !s.n || s.helped || run.hp<=0 || run.hp>=S.maxHp*.50 || b.time<.5)return;
    s.helped=b.time;
    healPct(.075);
    if(s.n>=2) b.ebul=b.ebul.filter(x=>x.own||d(p,x)>230);
    if(s.n>=3) p.inv=max(p.inv,1);
    s.line=['','【韩婶】先止血。你救过我，别跟我客气。','【阿庆】干扰器开了！韩婶，快！','【老周】护盾撑开了！这回轮到我们救你了。'][s.n];
    puff(p.x,p.y-12,9,routes[1].ink,85,3,.45);sfx('gem');
  }
  function complete(b,s){
    s.at=b.time;s.line=routes[s.k].reply[s.n];
    puff(s.o.x,s.o.y,12,routes[s.k].ink,111,3,.45);
    sfx(s.k===2?'palm':'gem');
  }
  function update(b,dt){
    if(!regular(b)||battle!==b||!player||state!=='battle'||b.won||b.dead||b.paused||b.twin?.down===1)return;
    const k=index(), p=player,t=b.time;
    if(!valid(k))return;
    if(!b.side97){
      const n=count(k);
      if((n>=3 && k!==1)||run.side97?.floors?.includes(b.floor))return;
      b.side97={k,n,prev:pos(p),held:0,moved:0,away:0,last:t};
    }
    const s=b.side97;
    if(s.k!==k)return;
    const step=max(0,min(.10,t-s.last,dt>0?dt:.10));s.last=t;
    help(b,s,p);say(s,t);
    if(s.at||s.n>=3||t<1.7)return;
    if(!s.o){place(b,s,p);s.prev=pos(p)}
    const far=Math.abs(s.o.x-p.x)>VW*.43||Math.abs(s.o.y-p.y)>VH*.39;
    s.away=far?s.away+step:0;
    if(s.away>1.65){place(b,s,p);s.prev=pos(p)}
    const o=s.o;
    if(k===0){
      if(d(o,p)<=57)s.held=min(2,s.held+step);
      if(s.held>=2)complete(b,s);
    }else if(k===1){
      // Swept test keeps fast dashes and slower phones in agreement.
      const dash=p.dashT>0;
      if((dash||s.wasDash)&&v57Seg(o.x,o.y,s.prev.x,s.prev.y,p.x,p.y)<=41) complete(b,s);
      s.wasDash=dash;s.prev.x=p.x;s.prev.y=p.y;
    }else{
      if(!s.ball && t>=s.next){
        const a=atan2(o.y-p.y,o.x-p.x)+Math.PI;
        // Launch from behind the runner, never from the target side.
        s.ball={...point(p,a,Math.max(98,min(177,min(VW,VH)*.32))),born:t,a:a+Math.PI};
      }
      const ball=s.ball;
      if(ball){
        const age=t-ball.born;
        ball.a=atan2(p.y-ball.y,p.x-ball.x);
        if(age>.36){
          const n=min(d(p,ball),step*min(258,111+age*39));
          const x=ball.x,y=ball.y;
          ball.x+=cos(ball.a)*n;ball.y+=sin(ball.a)*n;
          if(v57Seg(o.x,o.y,x,y,ball.x,ball.y)<=36)complete(b,s);
          else if(d(ball,p)<17||age>5){
            // Training tracer. A miss only resets the shot, never hurts the runner.
            s.ball=null;s.next=t+1.05;
          }
        }
      }
    }
  }
  function finish(b){
    const s=b?.side97;
    if(!regular(b)||!s?.at||s.done||!b.won||b.dead||s.k!==index())return;
    s.done=true;
    if(run.side97?.route!==s.k || !Array.isArray(run.side97.floors)) run.side97={route:s.k,floors:[]};
    const floors=run.side97.floors;
    if(floors.length>=3||floors.includes(b.floor))return;
    floors.push(b.floor);
    s.paid=true;
    b.crystals=(b.crystals||0)+REWARD;
    const best=records();
    try{localStorage.setItem(KEY,JSON.stringify({0:best[0],1:best[1],2:best[2]}))}catch(_){}
  }

  // World units. No labels or full-screen effects on top of attacks.
  function draw(b,g=ctx){
    const s=b?.side97;
    if(!s||b.won||b.dead||!player)return;
    const t=b.time,k=s.k,o=s.o,c=routes[k].ink;
    const age=t-s.at, healing=t-s.helped;
    if((!o||age>.72)&&!(healing<.84))return;
    const dark='#0c1828', white='#fffae9';
    const circle=(x,y,r,col,w=0,a=-TAU/4,z=TAU*.75)=>{
      g.beginPath();g.arc(x,y,r,a,z);
      if(w){g.lineWidth=w;g.strokeStyle=col;g.stroke()}else{g.fillStyle=col;g.fill()}
    };
    const line=(pts,col,w=2)=>{
      g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(pts[0],pts[1]);
      for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
      g.stroke()
    };
    g.save();
    try{
      g.lineJoin='round';g.lineCap='round';g.setLineDash([]);
      if(healing<.84){
        const f=healing/.84,x=player.x,y=player.y;
        g.globalAlpha=.85*(1-f);
        circle(x,y,27+f*(s.n>=2?205:47),c,3);
        if(s.n===3)circle(x,y-24,44,white,2);
        for(let j=-1;j<=1;j++){
          const a=x+j*23,h=y-23-50*f+Math.abs(j)*12;
          line([a-4,h,a+4,h],c,2.7);line([a,h-4,a,h+4],c,2.7)
        }
      }
      if(!o||age>.72)return;
      g.translate(o.x,o.y);
      if(s.at){
        const f=age/.72;
        g.globalAlpha=.84*(1-f);circle(0,0,24+f*63,c,3);
        if(k===1){
          const x=f*36,y=-f*80;
          line([x-24,y-8,x-12,y-7,x,y,x+14,y-17,x+24,y-21],white,3);
          line([x-14,y-3,x,y+9,x+6,y+7],c,2)
        }else{
          for(let i=0;i<6;i++){g.rotate(TAU/6);line([0,8+f*42,0,18+f*64],c,2)}
        }
        return;
      }
      const pulse=.5+.5*sin(t*3.7);
      g.globalAlpha=.79+.1*pulse;
      if(k===0){
        circle(0,0,57,'#ffca5214');
        circle(0,0,57,'#1e1423bb',4.5);
        circle(0,0,57,'#ffd278a8',1.5);
        if(s.held>0)circle(0,0,57,white,4,-TAU/4,-TAU/4+TAU*s.held*.5);
        for(let i=0;i<4;i++){line([-43,-24,-43,-39,-27,-39],c,3);g.rotate(TAU/4)}
        g.translate(0,-50+3*sin(t*2.8));
        circle(0,0,14,dark);circle(0,0,13,c,2);
        circle(0,0,6,c,1.6);circle(-2,-2,2.8,white);
        for(let i=0;i<6;i++){line([0,-6,5,-10],c,1.4);g.rotate(TAU/6)}
      }else if(k===1){
        g.rotate(s.heading);
        circle(0,0,41,'#7dffdc10');
        for(const sign of [-1,1]){
          const y=sign*40;
          line([0,0,0,y],dark,5);line([0,0,0,y],c,2);
          circle(0,y,5,dark);circle(0,y,5,c,1.6);
          for(let j=0;j<3;j++){
            const yy=sign*(16+j*8);
            line([0,yy-4,-3,yy,0,yy+4,3,yy,0,yy-4],c,1.7)
          }
        }
        for(let j=0;j<2;j++){
          const x=-40+12*pulse-j*10;
          line([x-6,-9,x+3,0,x-6,9],c,2.4)
        }
        g.rotate(-s.heading);
        circle(0,0,14,dark);circle(0,0,14,c,2);
        line([-5,-1,-5,-7,0,-10,5,-7,5,-1],c,2);
        g.fillStyle=c;g.fillRect(-8,-2,16,10);circle(0,2,2,dark);
      }else{
        const u=s.ball,x=u?u.x-o.x:0,y=u?u.y-o.y:0,dx=player.x-o.x,dy=player.y-o.y;
        const lined=u&&v57Seg(0,0,x,y,dx,dy)<36;
        if(u){
          g.setLineDash([4,9]);g.lineDashOffset=-(t*24%13);
          line([x,y,dx,dy],lined?'#fff7ccbb':'#cfd9ff8a',1.7);
          g.setLineDash([]);
          g.save();g.translate(x,y);g.rotate(u.a);
          line([-26,0,-4,0],'#95a8ff91',5);
          line([-17,0,4,0],white,2);
          line([-7,-6,6,0,-7,6],white,2.6);
          g.restore()
        }
        circle(0,0,36,'#b7bcff17');
        circle(0,0,36,lined?white:c,lined?3.7:1.5);
        circle(0,0,27+5*pulse,'#b7bcff68',1);
        circle(0,0,16,dark);
        line([0,-14,11,0,0,14,-11,0,0,-14],c,2.2);circle(0,0,3,white);
        for(let i=0;i<4;i++){line([0,-29,0,-40],c,2);g.rotate(TAU/4)}
      }
    }finally{g.restore()}
  }
  function hint(){
    const k=index();
    if(!valid(k))return '';
    return '<div style="font-size:14px;line-height:1.5;color:'+routes[k].ink+'">可选 · '+routes[k].guide+'</div>';
  }
  function result(b){
    const s=b?.side97;
    if(!s?.paid)return '';
    const r=routes[s.k];
    return '<div style="font-size:14px;line-height:1.5;padding:.5em 0;color:'+r.ink+'"><b>'+r.title+' · '+(s.n+1)+'/3 · '+REWARD+' 晶石已计入结算</b><br>'+r.notes[s.n]+'</div>';
  }
  function progress(){
    const k=index(), best=records();
    const now=valid(k)&&run.act<4 ? count(k) : -1;
    const guide=now>=0 && now<3 ? routes[k].guide+' 每次成功并通关，额外结算 '+REWARD+' 晶石。' : '';
    const row=(r,i)=>'<div style="margin-top:.36em"><b style="color:'+r.ink+'">'+r.title+'　'+(now>=0&&i===k?'本局 '+now+' · ':'')+'最佳 '+best[i]+'/3</b>'+(best[i]?'<div>'+r.notes[best[i]-1]+'</div>':'')+'</div>';
    return '<div style="font-size:14px;line-height:1.56;text-align:left;color:#e8e3d6;letter-spacing:normal">'+
      (guide?'<div style="color:'+routes[k].ink+'">'+guide+'</div>':'')+
      '<details><summary style="cursor:pointer;padding:.35em 0;color:#f2d08a">旅途来信　'+best.reduce((sum,x)=>sum+x,0)+'/9</summary>'+
      routes.map(row).join('')+'</details></div>';
  }
  function finale(){
    return records().map((n,i)=>n?'<div style="line-height:1.55;font-size:14px;color:'+routes[i].ink+'">'+
      (n===3?routes[i].full:routes[i].ending)+'</div>':'').join('');
  }
  return {update,draw,finish,hint,result,progress,finale};
})();
