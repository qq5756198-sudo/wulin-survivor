// ================= v56：武功平衡（按实测：36 只小怪围身 20 秒的输出、单体木桩输出，各重数对比） =================
// 偏强的压一点，偏弱的单体/功能型抬一点；生死符、九阳、凌波、太极另有控场/回血/闪避价值，伤害不必拉平
const SKMUL={dugu:.4,bangfa:.5,xianglong:.8,tanzhi:1.4,yunv:1.3,jiuyin:1.8,yiyang:1.8,liumai:1.2,taiji:1.7,xixing:2.2,jiuyang:1.15,lingbo:1.2};
{const _de=dmgEnemy;dmgEnemy=function(e,base,...rest){const k=typeof CUR_SK==='string'?CUR_SK:null;if(k&&SKMUL[k])base*=SKMUL[k];return _de.call(this,e,base,...rest);};}
