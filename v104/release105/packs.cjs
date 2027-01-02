'use strict';
// 把图片、字体打成脚本包。有的网站（raw.githack.com）不肯直接送图片，会转去 GitHub 取，
// 取多了就被限次数，图就空了。脚本它自己送，所以图放进脚本里最稳。
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
module.exports=client=>{
 const out=path.join(client,'art105/pack'),size=f=>fs.statSync(path.join(client,f)).size;
 const ls=(d,r)=>fs.readdirSync(path.join(client,d)).filter(f=>r.test(f)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(f=>d+'/'+f);
 const groups={
  // 以六处地点为一包，按关卡请求。小型机关独立，战斗页不预载全册。
  ...Object.fromEntries(Array.from({length:11},(_,i)=>['view'+i,Array.from({length:6},(_,j)=>'art105/vista117/'+String(i*6+j).padStart(2,'0')+'.webp')])),
  devices:['art105/vista117/tools.webp'],
  floor:ls('art105/floor118',/\.png$/),
  mood:ls('art105/npc',/^ey_.*\.png$/),
  // 分开取十幅开场图，跳过时不用等后面的图。
  ...Object.fromEntries(ls('art105/intro115',/\.webp$/).map(f=>['intro'+path.basename(f,'.webp'),[f]])),
  moves:['art105/moves110.webp'],
  // V126 界面：边框、按钮、铜牌一包，图标一包，导航图标由 front 先取。两张独立图鉴页只取前一包
  skin:ls('art105/ui126',/\.webp$/),icon:ls('art105/ic126',/\.webp$/),
  core:['hero-rig','fx','fx2','objs','props','hero-title','hero-bust','lu-full','bg-title','bg-act1'].map(n=>'art105/'+n+'.webp').concat(ls('art105/tile',/\.webp$/)),
  ink0:['ink80-0.webp'],ink1:['ink80-1.webp'],ink2:['ink80-2.webp'],ink3:['ink80-3.webp'],
  // 十六位大侠的立绘单独一包，进了标题再下载
  por:ls('art105/face',/^(zhaoyun|xiangyu|libai|gongsun|huoqubing|peimin|lianpo|mulan|baogong|zhangfei|damo|wangxizhi|zsf|luzhishen|caocao|jingke)\.webp$/),
  face:ls('art105/face',/^(erya|tuan|lu|xiaoshi|jian|yan|jun|he|yao|paimai|maizhu|liefeng)\.webp$/).concat(ls('art105/npc',/^(?!ey_).*\.webp$/)),
  // 首领、宿敌和配角的半身像，还有五位议长：也是进了标题再下载
  cast:ls('art105/face',/\.webp$/).filter(f=>!/\/(erya|tuan|lu|xiaoshi|jian|yan|jun|he|yao|paimai|maizhu|liefeng|zhaoyun|xiangyu|libai|gongsun|huoqubing|peimin|lianpo|mulan|baogong|zhangfei|damo|wangxizhi|zsf|luzhishen|caocao|jingke)\.webp$/.test(f)).concat([0,1,2,3,4].map(i=>'seat79-'+i+'.webp')),
  bg:ls('art105',/^bg-(?!title|act1\.).*\.webp$/),
  // 楷体只写大标题，单独一包，排在常用的三款后面取
  font:ls('fonts',/^(?!kai).*\.woff2$/),kai:ls('fonts',/^kai\.woff2$/)
 };
 // 四五幕的人物图多，按编号分成几包，用到哪包取哪包
 {let n=0,sum=0;for(const f of ls('art105/foes',/\.webp$/)){const s=size(f),id=/(\d+)/.exec(path.basename(f))[1],same=groups['foe'+n]?.at(-1)?.match(/foes\/(\d+)/)[1]===id;if(sum+s>9e5&&!same){n++;sum=0}(groups['foe'+n]||(groups['foe'+n]=[])).push(f);sum+=s}}
 // V130 首屏只带标题画、导航和常用按钮图标。原图名、像素及单图路径不变。
 const nav=new Set(['open-treasure-chest','tied-scroll','scroll-quill','dragon-head','compass','yin-yang','crossed-swords','uncertainty','crowned-skull','campfire','moon','sword-altar','claw-slashes','dice-target','shaking-hands','fog','crystal-cluster','death-skull','swap-bag','padlock','trophy','medal']);
 groups.front=[];
 for(const k of ['core','icon'])groups[k]=groups[k].filter(f=>{
  const n=f.split('/').pop().slice(0,-5);
  if(k==='core'?n==='hero-title'||n==='bg-title':n.startsWith('u-')||nav.has(n)){groups.front.push(f);return false}
  return true
 });
 fs.mkdirSync(out,{recursive:true});const keep=new Set(),map={};let total=0;
 for(const [k,list] of Object.entries(groups)){
  const body='(self.WLP105||(self.WLP105={}))['+JSON.stringify(k)+']='+JSON.stringify(Object.fromEntries(list.map(f=>[f,fs.readFileSync(path.join(client,f)).toString('base64')])))+';\n';
  const file=k+'-'+crypto.createHash('sha256').update(body).digest('hex').slice(0,10)+'.js';keep.add(file);total+=body.length;
  if(!fs.existsSync(path.join(out,file)))fs.writeFileSync(path.join(out,file),body);map[k]=[file,...list]
 }
 for(const f of fs.readdirSync(out))if(!keep.has(f)&&!['icon-3a1b12d8ee.js','core-945c3cb743.js'].includes(f))fs.unlinkSync(path.join(out,f));
 console.log('图片包',keep.size,'个',(total/1e6).toFixed(1)+'MB');
 return map
};
