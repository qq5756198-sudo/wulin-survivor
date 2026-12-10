// ================= 招式构造函数（core/atk.js）=================
// 原来是三次批量包裹：v14 按重数乘伤害(W)、v22 记下是哪门武功出的招(T)、v59 巨化变招(BIG)。
// 现在写成三道预处理，调用顺序和原来一致：巨化 → 记招式 → 乘伤害 → 底稿 A_xxBase。
function atkLvm(o){if(o&&typeof o.dmg==='number'&&LVM!==1)o.dmg*=LVM;}
function atkTag(o){if(o&&o.sk===undefined){o.sk=CUR_SK;o.slv=CUR_LV;}}
function atkBig(o){try{if(o&&CUR_SK&&V5H(CUR_SK,'big')&&!o._v59big){o._v59big=1;for(const k of ['r','R','len'])if(typeof o[k]==='number')o[k]*=1.45;if(o.knock)o.knock*=1.4;}}catch(_){}}
function A_slash(o){atkBig(o);atkTag(o);atkLvm(o);return A_slashBase(o);}
function A_palm(o){atkBig(o);atkTag(o);atkLvm(o);return A_palmBase(o);}
function A_bolt(o){atkBig(o);atkTag(o);atkLvm(o);return A_boltBase(o);}
function A_ring(o){atkBig(o);atkTag(o);atkLvm(o);return A_ringBase(o);}
function A_image(o){atkBig(o);atkTag(o);atkLvm(o);return A_imageBase(o);}
function A_beam(o){atkBig(o);atkTag(o);atkLvm(o);return A_beamBase(o);}
function A_qi(o){atkBig(o);atkTag(o);atkLvm(o);return A_qiBase(o);}
function A_bigpalm(o){atkBig(o);atkTag(o);atkLvm(o);return A_bigpalmBase(o);}
function A_taiji(o){atkTag(o);return A_taijiBase(o);}
function A_line(o){atkTag(o);return A_lineBase(o);}
// 旋涡：中间还夹着乾坤大挪移的两层（v57 规则、v59 五重变招）
function A_vortex(o){atkBig(o);return A_vortex_v59(o);}
// v59_wugong.js
function A_vortex_v59(o){const r=A_vortex_v57(o);try{if(o.sk==='qiankun'&&L5('qiankun')){const u=o.u;o.u=dt=>{const alive=u(dt);if(!alive){const b=battle;if(!b)return alive;
      let n=0;for(const e of b.enemies)if(!e.dead&&!isBig(e)&&Math.hypot(e.x-o.x,e.y-o.y)<o.R+20)n++;
      let t=null,bd=640;for(const e of b.enemies){if(e.dead||!isBig(e))continue;const d=Math.hypot(e.x-o.x,e.y-o.y);if(d<bd){bd=d;t=e;}}if(!t)t=nearest(o.x,o.y,520);
      if(t&&n){const a=Math.atan2(t.y-o.y,t.x-o.x);v57Do('qiankun',5,()=>b.atks.push(A_palm({x:o.x,y:o.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:(30+n*3)*S.area,dmg:30+n*16,knock:500,life:1})));addNum(o.x,o.y-30,`乾坤一掷 ×${n}`,true);}}
    return alive;};}}catch(err){console.error(err);}return r;
}
// v57_skills.js
function A_vortex_v57(o){const r=A_vortexPre(o);try{if(o.sk==='qiankun'){const u=o.u,lv=o.slv||1;o.abs=0;
  o.u=dt=>{const b=battle;for(const bl of b.ebul){if(bl.own||bl.life<=0)continue;if(Math.hypot(bl.x-o.x,bl.y-o.y)<o.R||Math.hypot(bl.x-player.x,bl.y-player.y)<70)o.abs++;}
    const k=u(dt);if(!k&&!o.v57done){o.v57done=1;const n=Math.min(o.abs,24);if(n>0){v57Do('qiankun',lv,()=>{for(let i=0;i<n;i++){const t=pick(V57FOES());const a=t?Math.atan2(t.y-o.y,t.x-o.x)+rand(-.25,.25):i/n*6.28;
        b.atks.push(A_bolt({x:o.x,y:o.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,r:6,dmg:14+lv*5,life:1,pierce:1,col:'#c9a0ff'}));}});
      addNum(o.x,o.y-30,`挪移 · 奉还 ×${n}`,true);sfx('palm');}}return k;};}}catch(err){console.error(err);}return r;
}
function A_vortexPre(o){atkTag(o);atkLvm(o);return A_vortexBase(o);}
