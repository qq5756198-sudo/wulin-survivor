// 头顶招名：在原来登记招名的地方接一根线；原来没有名字的几招也报上名
'use strict';
module.exports=({rep})=>{
 rep("e.cast89={name,hint,ult,who,start:b.time,end:b.time+dur};","e.cast89={name,hint,ult,who,start:b.time,end:b.time+dur};Cast105.on(b,e,name,ult,hint,dur);");
 rep("return {cue,prep,fourth,identity,tick","return {known,cue,prep,fourth,identity,tick");
 // 第一幕首领的平常招和三个机制招
 rep("e.patT=e.p3?1.5:p2?2.1:2.9;","e.patT=e.p3?1.5:p2?2.1:2.9;Cast105.say(e,['旋涡弹幕','放出虫群','主炮扫射'][e.pat]);");
 rep("function bossMove(e,m){const b=battle,p=player;","function bossMove(e,m){const b=battle,p=player;Cast105.say(e,{charge:'舰魂冲锋',tide:'虫巢潮汐',meteor:'虫巢陨星'}[m]);");
 // 戈萨
 rep("e.patT=(e.p3?1.6:e.kneel?2.8:2.3);","e.patT=(e.p3?1.6:e.kneel?2.8:2.3);Cast105.say(e,{warp:'曲速突进',sun:'烈日连珠',claw:'三连爪',summon:'冠军亲卫'}[m]);");
 // 第五幕
 rep("z.shadow?49:32),w=z.white,f=z.phase;","z.shadow?49:32),w=z.white,f=z.phase;Cast105.fifth(b,z,n);");
 // 异种头顶原来那行小字，由新牌子代替
 rep("if(!e.dead&&e.cvShow>b.time&&e._q){","if(false){");
};
