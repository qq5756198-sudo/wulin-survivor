// 对白头像：换成同一画风的半身像
'use strict';
const F={历飞雨:'../hero-bust',禾二丫:'erya',地球代表团长:'tuan',护航舰长:'jian',陆行舟:'lu',小石:'xiaoshi',赵子龙:'zhaoyun',项羽:'xiangyu',李白:'libai',公孙大娘:'gongsun',霍去病:'huoqubing',裴旻:'peimin',廉颇:'lianpo',花木兰:'mulan',包青天:'baogong',张飞:'zhangfei',达摩:'damo',王羲之:'wangxizhi',张三丰:'zsf',鲁智深:'luzhishen',曹操:'caocao',荆轲:'jingke',岩甲族:'yan',菌语族:'jun',赤鳞族:'chi',噬星族:'shi',荷官:'he',曜衡:'yao',星神族:'xing'};
module.exports=x=>{
 const {rep}=x;const map='{'+Object.entries(F).map(([k,v])=>`'${k}':'./art105/${v.startsWith('../')?v.slice(3):'face/'+v}.webp'`).join(',')+'}';
 rep("Five79.forEach((name,i)=>{",`{const F105=${map};for(const k in F105)for(const group of [SPRITE_DATA._faces2,SPRITE_DATA._faces])if(group)group[k]=F105[k]}\nFive79.forEach((name,i)=>{`);
 rep("function faceCut(src){if(src.includes('seat79-'))return src;","function faceCut(src){if(src.includes('seat79-')||src.includes('art105/'))return src;");
 rep("if(!el||!who||!profiles[who]||!src||typeof requestAnimationFrame!=='function')return;","if(!el||!who||!profiles[who]||!src||typeof requestAnimationFrame!=='function')return;if(src.includes('art105/')){el.classList.add('f105');const on=()=>{if(!el.isConnected)return clearInterval(id);el.classList.toggle('talk',!!(speaker&&check()))},id=setInterval(on,90);on();return ()=>clearInterval(id)}");
 // 原来会用像素头像反写“历飞雨”，现在固定用新立绘
 rep("SPRITE_DATA._faces2['历飞雨']=src;HERO_FC=PORT=battleArt82.remember(v);faceCut(src);","HERO_FC=PORT=battleArt82.remember(v);");
 rep("const F=SPRITE_DATA._faces2||{},entries=Object.keys(F),dispose=[];","const F=SPRITE_DATA._faces2||{},entries=Object.keys(F),dispose=[];");
};
