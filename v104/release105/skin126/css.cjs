'use strict';
// 皮肤样式的小工具。写法和普通 CSS 一样，多两条规矩：
//   & 代表 #ui，写成五层，压得住前面二十几份旧样式；
//   每条声明自动加 !important（变量、关键帧、写了 !soft 的除外）。
module.exports=(css,frames)=>{
 css=css.replace(/\/\*[\s\S]*?\*\//g,'');
 const decl=b=>{const o=[];let d=0,s='';for(const c of b){if(c==='(')d++;if(c===')')d--;if(c===';'&&!d){o.push(s);s=''}else s+=c}o.push(s);
  return o.map(x=>x.trim()).filter(Boolean).map(x=>/^--/.test(x)||/!important$/.test(x)?x:/!soft$/.test(x)?x.replace(/\s*!soft$/,''):x+'!important').join(';')};
 let i=0;const walk=raw=>{let out='';while(i<css.length){const m=/[{}]/.exec(css.slice(i));if(!m){i=css.length;break}
   const sel=css.slice(i,i+m.index).trim();i+=m.index+1;if(m[0]==='}')return out;
   if(/^@(media|supports|container)/.test(sel)){out+=sel+'{'+walk(false)+'}';continue}
   if(/^@keyframes/.test(sel)){out+=sel+'{'+walk(true)+'}';continue}
   const j=css.indexOf('}',i);let body=css.slice(i,j);i=j+1;if(/::(before|after)/.test(sel)&&/content:\s*""/.test(body)&&!/(^|;)\s*display:/.test(body))body+=';display:block';if(body.includes('{'))throw Error('皮肤样式少了一个右括号：'+sel.slice(0,80));
   out+=sel.replace(/\s+/g,' ').replace(/&/g,'#ui#ui#ui#ui#ui')+'{'+(raw?body.trim():decl(body))+'}\n'}return out};
 const vars=':root{'+frames.filter(f=>f.endsWith('.webp')).map(f=>'--f-'+f.slice(0,-5)+':url(./art105/ui126/'+f+')').join(';')+'}\n';
 return vars+walk(false)};
