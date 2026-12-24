// 对白头像：换成同一画风的半身像
'use strict';
const F={历飞雨:'../hero-bust',禾二丫:'erya',地球代表团长:'tuan',陆行舟:'lu',小石:'xiaoshi',赵子龙:'zhaoyun',项羽:'xiangyu',李白:'libai',公孙大娘:'gongsun',霍去病:'huoqubing',裴旻:'peimin',廉颇:'lianpo',花木兰:'mulan',包青天:'baogong',张飞:'zhangfei',达摩:'damo',王羲之:'wangxizhi',张三丰:'zsf',鲁智深:'luzhishen',曹操:'caocao',荆轲:'jingke',武则天:'wuzetian',岩甲族:'yan',菌语族:'jun',赤鳞族:'chi',噬星族:'shi',荷官:'he',曜衡:'yao',星神族:'xing'};
// 首领、宿敌和配角：说话时的半身像就是他在场上的样子（同一张原画放大）。[谁, 图, 身份, 名字颜色]。写在前面的先认
const C=[
 ['戈萨','gesa','四阶 · 赤鳞族冠军','#ff6a4a'],['阿刻','ake','噬星族 · 女皇','#d58aff'],['塞洛斯','jian','四阶 · 护航舰长','#9aa8e0'],['护航舰长','jian','四阶 · 护航舰队','#9aa8e0'],
 ['炎煌','yanhuang','五阶 · 星焰族','#ffa03a'],['零式','lingshi','五阶 · 机械族','#9ae8ff'],['绫空','lingkong','六阶 · 虚灵族','#c0b4ff'],['第七号','qihao','育形族造的替身','#ff7090'],['墨衡','moheng','六阶 · 渊衡族法官','#e0be78'],
 ['烛阴','zhuyin','六阶 · 时序看守','#ff7a5a'],['千藏','qiancang','六阶 · 收藏家','#6fd8b0'],['蔓陀','mantuo','六阶 · 育形族研究员','#b79aff'],
 ['裂锋','liefeng','四阶 · 赤鳞族','#ff6a4a'],['霆冲','tingchong','四阶 · 雷鸣族','#7fb0ff'],['澜音','lanyin','四阶 · 潮汐族','#6fe0d0'],['鹰隼','yingsun','四阶 · 铁羽族','#e0b078'],['妲茵','dayin','四阶 · 血蛭族','#ff6a88'],['夜枭','yexiao','四阶 · 影族','#b49aff'],
 ['赤霄','chixiao','五阶 · 星焰族','#ff9a5a'],['穆迦','mujia','五阶 · 岩甲族','#d8b080'],['伊瑟拉','yisela','五阶 · 光翼族','#e0a8ff'],['卡隆','kalong','五阶 · 机械族','#9ac8ff'],['锻罗','duanluo','五阶 · 熔核族','#ff9a5a'],['茵','yin','五阶 · 灵能族','#d08aff'],
 ['澜珀','lanpo','六阶 · 虚灵族','#9ab0ff'],['镜生','jingsheng','六阶 · 虚灵族','#a8e8f0'],['蜕','tui','六阶 · 育形族','#c0e060'],['阿芙','afu','六阶 · 育形族','#7fe8d8'],['钧','jun2','六阶 · 渊衡族','#e0be78'],['绛缨','jiangying','六阶 · 星焰族','#ff7a9a'],
 ['年老的虚灵','xuling','六阶 · 虚灵族长老','#d8d0b8'],['虚灵族裁判','zhezhi','六阶 · 虚灵族','#c0b4ff'],['虚灵族清洁工','qingjie','六阶 · 虚灵族','#c0b4ff'],['虚灵族侍者','qingjie','六阶 · 虚灵族','#c0b4ff'],
 ['机械族裁判','jixie','五阶 · 机械族','#9ac8ff'],['星焰族裁判','huowei','五阶 · 星焰族','#ff9a5a'],['星焰族','shengyan','五阶 · 星焰族','#ff9a5a'],['光翼族','guangyi','五阶 · 光翼族','#fff0a8'],['渊衡族书记员','shuji','六阶 · 渊衡族','#e0be78'],['育形族医师','yishi','六阶 · 育形族','#c0e060'],
 ['四阶拍卖师','paimai','四阶 · 星市','#ff9a6a'],['四阶接收官','paimai','四阶 · 星市','#ff9a6a'],['四阶战地记者','jizhe','四阶 · 战地记者','#e0b078'],['长庚号','luzhan','四阶 · 护航舰队','#8ab0ff'],['四阶护航军官','luzhan','四阶 · 护航舰队','#8ab0ff'],['护航陆战队','luzhan','四阶 · 护航舰队','#8ab0ff'],
 ['海选管理员','guanli','五阶 · 海选','#e0be78'],['五阶战术分析师','fenxi','五阶 · 光翼族','#fff0a8'],['六阶天骄','tianjiao','六阶 · 虚灵族','#c79bff'],['买主','maizhu','四阶 · 星市','#c79bff']];
module.exports=x=>{
 const {rep}=x;const all={...Object.fromEntries(C.map(c=>[c[0],c[1]])),...F};const map='{'+Object.entries(all).map(([k,v])=>`'${k}':'./art105/${v.startsWith('../')?v.slice(3):'face/'+v}.webp'`).join(',')+'}';
 rep("Five79.forEach((name,i)=>{",`{const F105=${map};for(const k in F105)for(const group of [SPRITE_DATA._faces2,SPRITE_DATA._faces])if(group)group[k]=F105[k]}\nFive79.forEach((name,i)=>{`);
 rep("function faceCut(src){if(src.includes('seat79-'))return src;","function faceCut(src){if(src.includes('seat79-')||src.includes('art105/'))return src;");
 rep("if(!el||!who||!profiles[who]||!src||typeof requestAnimationFrame!=='function')return;","if(!el||!src||typeof requestAnimationFrame!=='function')return;if(Art105.orig(src).includes('art105/')){el.classList.add('f105');const on=()=>{if(!el.isConnected)return clearInterval(id);el.classList.toggle('talk',!!(speaker&&check()))},id=setInterval(on,90);on();return ()=>clearInterval(id)}if(!who||!profiles[who])return;");
 // 原来会用像素头像反写“历飞雨”，现在固定用新立绘
 rep("SPRITE_DATA._faces2['历飞雨']=src;HERO_FC=PORT=battleArt82.remember(v);faceCut(src);","HERO_FC=PORT=battleArt82.remember(v);");
 rep("const F=SPRITE_DATA._faces2||{},entries=Object.keys(F),dispose=[];","const F=SPRITE_DATA._faces2||{},entries=Object.keys(F),dispose=[];");
 // 认人：先认名字，再认种族；一个字的名字要完全对上
 rep("const CAST={织星:","const CAST={"+C.map(c=>`'${c[0]}':['${c[2]}','${c[3]}']`).join(',')+",织星:");
 rep("function castOf(who){if(!who)return null;for(const k in CAST)if(who.includes(k))return k;return null;}","function castOf(who){if(!who)return null;const n=who.replace(/（.*?）/g,'').trim();for(const k in CAST)if(k.length>1?who.includes(k):n===k)return k;return null;}");
 rep("function faceFor(who){if(!who||!SPRITE_DATA._faces)return null;","function faceFor(who){if(!who||!SPRITE_DATA._faces)return null;{const k=castOf(who),f=k&&SPRITE_DATA._faces2?.[k];if(f)return f}");
 // 宿敌阿芙和禾二丫用的是同一位原画：阿芙在场上也换成青色头发，免得两个人分不清
 rep("then(([result])=>{setupIcons();return result});","then(([result])=>{try{tint105(123)}catch(e){wlErr(e,'tint105')}setupIcons();return result});\n"+`function tint105(id){const a=actors[id],R=spriteRegion[id],L=[...a.bones.map(b=>[b,8,b[6],b[7]]),...(R?[[R,0,R[3],R[4]]]:[])];let H=0,W0=0;for(const l of L){l.y=H;H+=l[3]+2;W0=Math.max(W0,l[2])}
  const c=document.createElement('canvas');c.width=W0;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});for(const l of L){const [o,i,w,h]=l;g.drawImage(textures[o[i]],o[i+1],o[i+2],w,h,0,l.y,w,h)}
  const d=g.getImageData(0,0,W0,H),p=d.data;for(let i=0;i<p.length;i+=4){const r=p[i],q=p[i+1],b=p[i+2];if(p[i+3]&&r>q+18&&b>q+8&&r>=b*.8){const v=Math.max(r,b);p[i]=q;p[i+1]=Math.round(v*.92);p[i+2]=Math.round(v*.88)}}
  g.putImageData(d,0,0);const n=textures.push(c)-1;for(const l of L){const o=l[0],i=l[1];o[i]=n;o[i+1]=0;o[i+2]=l.y}}`);
};
