// ================= 主角属性 =================
// 原来是 v24–v59 叠起来的 14 层补丁，这里按原来的先后顺序一次算完，结果和以前完全一样。
function computeStats(){
  try{v59Fix();}catch(e){wlErr(e,'stats.v59Fix');}   // 读档后补登记合招武功
  const st=run.stat;
  S.maxHp=Math.round(run.maxHpBase+st.maxhp+L('jiuyang')*8+(R('ruanwei')?10:0));
  S.dmg=(1+st.dmg+run.dmgBonus)*(R('dagou')?1.15:1);
  S.cd=Math.max(.45,(1-st.cd)*(R('yuxiao')?.88:1));
  S.area=(1+st.area)*(R('xuantie')?1.15:1);
  S.speed=165*(1+st.speed+L('lingbo')*.07);
  S.magnet=80*(1+st.magnet)*(R('xingtu')?1.5:1);
  S.crit=.04+st.crit+(R('yitian')?.10:0);S.critMul=R('yitian')?2.3:1.8;
  S.armor=st.armor+(R('ruanwei')?2:0);
  S.thorns=R('ruanwei')?16:0;
  S.proj=R('jinshe')?1:0;
  S.slow=R('bingpo');
  S.dashCd=2.0*(1-L('lingbo')*.09)*(R('shenghuo')?.7:1);
  S.dashInv=R('shenghuo')?.45:.28;
  S.crystalMul=R('heimu')?1.3:1;
  S.bossMul=R('tulong')?1.3:1;
  S.knock=R('xuantie')?1.4:1;
  S.dodge=L('lingbo')*.04;
  S.regen=L('jiuyang')?.35+.35*L('jiuyang'):0;
  applyV11();applyV12();applyCombos();
  if(run.hp>S.maxHp)run.hp=S.maxHp;
  const b=battle;
  // 奇遇（v24）
  if(run.flags.needleCrit)S.critMul+=.3;if(run.flags.bigHunt)S.bossMul*=1.1;
  // 偷天换日爆发（v28）、神坛加速（v29）
  if(b&&b.surge)S.area*=1.35;
  if(b&&b.shSpd)S.speed*=1.2;
  // 名册悬赏遗物（v31）
  if(R('r_chunqiu')&&S.dashCd)S.dashCd*=.75;if(R('r_jinzhui'))S.crit+=.08;if(R('r_tiancan'))S.armor+=2;if(R('r_xiangnang')&&S.magnet)S.magnet*=1.4;
  // 夺天：装备着的天赋（v38、v39）
  if(b&&b.tOn){const q=run.teq;
    if(q==='c5')S.maxHp=Math.round(S.maxHp*1.3);if(q==='c10'){S.maxHp=Math.round(S.maxHp*1.2);S.area*=1.1;}
    if(q==='c6')S.dmg*=1.2;if(q==='b18')S.dmg*=1.12;if(q==='s15')S.dmg*=1.15;
    if(q==='c7')S.speed*=1.15;if(q==='b14')S.speed*=1.2;
    if(q==='c12')S.crit+=.06;if(q==='c14')S.crit+=.10;if(q==='c13'||q==='a17')S.area*=1.15;
    if(q==='b10'){S.magnet*=1.5;S.crystalMul*=1.2;}if(q==='c20')S.crystalMul*=1.5;
    if(q==='b12')S.dodge+=.12;if(q==='b13')S.armor+=2;if(q==='c11')S.regen+=S.maxHp*.005;}
  if(b){if(b.tOn){const N=TN[run.teq];if(N&&N.ps)N.ps();}
    if(b.pSpdT>b.time)S.speed*=1.2;}
  // 第三幕遗物（v42）
  if(R('z3_yijiao'))S.speed*=1.15;if(R('beiming'))S.maxHp+=20;
  // 路线信物（v43）
  {const add=(dm,cr,bm,hp,ar)=>{S.dmg*=1+dm;S.crit+=cr;S.bossMul*=1+bm;S.maxHp+=hp;S.armor+=ar;};
   if(R('q_ball1'))add(.06,0,0,0,0);if(R('q_ball2'))add(.10,.04,0,0,0);if(R('q_ball3'))add(.15,.06,0,0,0);
   if(R('q_egg1'))add(0,0,0,20,0);if(R('q_egg2'))add(0,0,0,35,1);if(R('q_egg3'))add(0,0,0,50,2);
   if(R('q_box1'))add(0,.04,0,0,0);if(R('q_box2'))add(0,.07,.10,0,0);if(R('q_box3'))add(0,.10,.20,0,0);
   if(run.hp>S.maxHp)run.hp=S.maxHp;}
  // 春秋蝉遗物和第一批新遗物（v44）
  if(R('cq_lie'))S.maxHp=Math.round(S.maxHp*.85);if(R('cq_tou'))S.maxHp+=10;if(R('v4_bei'))S.maxHp-=30;
  if(R('v4_zhen'))S.crit+=.08;if(R('v4_tie')){S.armor+=2;S.speed*=.95;}if(R('v4_bei'))S.dmg*=1.18;if(R('v4_pen'))S.crystalMul*=1.25;
  if(R('v4_xi'))S.magnet*=1.6;if(R('v4_hu'))S.cd=Math.max(.4,S.cd*.92);if(R('v4_yue'))S.area*=1.12;
  S.maxHp=Math.max(20,S.maxHp);if(run.hp>S.maxHp)run.hp=S.maxHp;
  // 宿敌遗物（v48）
  {const w=run.rvWins||0;
   if(R('rv_jiapian'))S.armor+=2;if(R('rv_liehen'))S.armor+=1;if(R('rv_xinghuo'))S.critMul+=.25;if(R('rv_guangyu')){S.speed*=1.08;S.magnet*=1.3;}
   if(R('rv_xuling'))S.dashInv=(S.dashInv||0)+.3;if(R('rv_jixie'))S.cd=Math.max(.4,S.cd*(1-Math.min(.16,.02*w)));
   if(R('rv_baizhang'))S.maxHp+=Math.min(60,4*w);if(R('rv_jinpai'))S.crystalMul*=1.1;
  // 第二批春秋蝉、宿敌遗物（v54）
   const a=run.act||1;
   if(R('cq_yong')&&a>=2)S.maxHp+=40;if(R('cq_hua'))S.maxHp=Math.round(S.maxHp*.75);if(R('cq_zhong'))S.maxHp-=20;
   if(R('rv_yangming'))S.crit+=Math.min(.15,.01*w);
   S.maxHp=Math.max(20,S.maxHp);if(run.hp>S.maxHp)run.hp=S.maxHp;}
  // 吸星大法吸来的永久成长（v57）
  {const x=run.xx;if(x){S.dmg*=1+x.d;S.maxHp+=x.h;S.speed*=1+x.s;}}
  // 古痕遗物（v58）
  if(R('gu_fu'))S.dmg*=1.12;if(R('gu_gu')){S.armor+=3;S.speed*=.95;}if(R('gu_qi'))S.dashCd*=.75;if(R('gu_ying'))S.dodge=(S.dodge||0)+.08;
  if(R('gu_yao')){S.dmg*=1.06;S.crit+=.05;S.maxHp+=15;}if(R('gu_xue'))S.maxHp+=Math.min(60,run.guXue||0);
  if(R('gu_zui'))S.dmg*=1+.04*(run.guRv||0);if(R('gu_xi'))S.bossMul*=1.1;
  {const n=guN();if(n>=5)S.dmg*=1.1;if(n>=10)S.dmg*=1.15;}
  if(run.hp>S.maxHp)run.hp=S.maxHp;
}
