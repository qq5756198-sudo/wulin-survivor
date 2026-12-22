// 字体、字号、脚本里写死的样式
'use strict';
module.exports=x=>{
 const {rep,theme}=x;
 // 模板串里的 ${…} 先收起来再过样式表
 const guard=(s,f)=>{const keep=[];let o='';for(let i=0;i<s.length;i++){if(s[i]==='$'&&s[i+1]==='{'){let d=0,j=i+1;for(;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'&&--d===0)break}keep.push(s.slice(i,j+1));o+='\u0003'+(keep.length-1)+'\u0004';i=j}else o+=s[i]}
  return f(o).replace(/\u0003(\d+)\u0004/g,(m,i)=>keep[i])};
 rep(`const FB='"WLPix","WLSky",monospace', FP=FB;`,`const FB='"WLPix","WLSky","PingFang SC","Microsoft YaHei",system-ui,sans-serif', FP=FB, FH105='"WLHead","WLPix","PingFang SC",system-ui,sans-serif';`);
 // 脚本插入的样式块
 let js=x.js,n=0;
 js=js.replace(/(textContent=)`([^`]*)`(;?document|\);|;)/g,(m,a,s,e)=>{if(!/\{[^}]*:[^}]*\}/.test(s))return m;n++;return a+'`'+guard(s,theme.css)+'`'+e});
 const at=js.indexOf("`;const st=document.createElement('style');st.id='v49css'");if(at<0)throw Error('v49css');const from=js.lastIndexOf('`',at-1);js=js.slice(0,from+1)+guard(js.slice(from+1,at),theme.css)+js.slice(at);n++;
 js=js.replace(/(style=\\?")([^"\\]*)(\\?")/g,(m,a,s,e)=>{n++;return a+guard(s,theme.css)+e});
 js=js.replace(/(cssText=)(['`])([^'`]*)\2/g,(m,a,q,s)=>{n++;return a+q+guard(s,theme.css)+q});
 x.js=js;if(n<130)throw Error('样式块太少 '+n);
 // 字号只留六档
 rep("function snapPx(v){return v<=18?12:Math.round(v/12)*12;}","function snapPx(v){return v>48?v:[13,15,18,22,30,42].reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);}");
 rep("if(!el.style.letterSpacing)el.style.letterSpacing='.2em';","");
 // 图标：不再是 32 格的像素，改成平滑的贴纸图标
 const a=x.js.indexOf('  const N=32,src=mk(N,N);const g=src.getContext(\'2d\');'),b=x.js.indexOf("ICC[key]=r;return r;}",a);if(a<0||b<0)throw Error('icon');
 x.js=x.js.slice(0,a)+`  const N=96,out=mk(N,N),o=out.getContext('2d'),P=ICPAL[pal]||ICPAL.relic;let p;try{p=new Path2D(d);}catch(_){return null;}
  o.setTransform(78/512,0,0,78/512,9,8);o.lineJoin='round';o.strokeStyle='#0b0a0f';o.lineWidth=46;o.stroke(p);
  o.translate(0,20);o.fillStyle='#0b0a0f';o.fill(p);o.translate(0,-20);
  const lg=o.createLinearGradient(0,0,150,512);lg.addColorStop(0,P[0]);lg.addColorStop(.34,P[1]);lg.addColorStop(.72,P[1]);lg.addColorStop(1,P[2]);o.fillStyle=lg;o.fill(p);
  o.save();o.clip(p);o.globalAlpha=.5;o.strokeStyle=P[0];o.lineWidth=13;o.translate(5,7);o.stroke(p);o.restore();
  const r={cv:battleArt82.remember(out),url:out.toDataURL()};`+x.js.slice(b);
 rep("gold:['#fff4c0','#ffc040','#b06a10'],ink:['#ffd8c8','#ff6a4a','#8a1a20'],jade:['#d8fff0','#4fe0b0','#0e6a50'],alien:['#e8ffd8','#8ee870','#1e6a30'],","gold:['#fff0c4','#efb548','#a8641c'],ink:['#ffd9c9','#f0624a','#93262a'],jade:['#d6fff0','#54cfa9','#1b7360'],alien:['#efffd6','#9ed35f','#3f7a35'],");
 rep("relic:['#f4e4ff','#c08aff','#5a2a90'],cyan:['#d8f8ff','#5ad0ff','#104a78'],white:['#ffffff','#d8d4e8','#6a6488']};","relic:['#ece2ff','#a991ee','#57429f'],cyan:['#dcf4ff','#6bbdf0','#28669c'],white:['#ffffff','#e2d9ca','#85796f']};");
 rep("const ICBG={gold:'#4a3010',ink:'#4a1418',jade:'#0e3a30',alien:'#163a18',relic:'#2e1a48',cyan:'#0e2a40',white:'#22202e'};","const ICBG={gold:'#3d2c17',ink:'#3d1b1c',jade:'#17332e',alien:'#233420',relic:'#2a2444',cyan:'#1a3044',white:'#2a2732'};");
 rep("${c} 0,#0c0a16 78%)","${c} 0,#131118 82%)");
};
