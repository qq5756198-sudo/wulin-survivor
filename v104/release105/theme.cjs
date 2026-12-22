// V105 样式归一：把旧样式表里的颜色、字号、字体、圆角统一映射到一张表。
'use strict';
const P={ // 名字: 十六进制
 k0:'#0b0a0f',k1:'#131118',k2:'#1b1922',k3:'#26232e',k4:'#35313e',k5:'#4d4857',k6:'#736c7d',k7:'#a59d9c',
 b1:'#cfc5b6',b2:'#f4ecdc',b3:'#ffffff',
 ac:'#e8b04b',acd:'#a8722a',ack:'#4a3216',acl:'#ffdf9a',
 rd:'#e2483d',rdd:'#8c2620',rdk:'#3b1518',rdl:'#ff9a86',
 jd:'#49c7a4',jdd:'#1f7a66',jdk:'#12302d',jdl:'#a5f0da',
 vi:'#9b82ea',vid:'#5a45a8',vik:'#251e42',vil:'#d2c4ff',
 bl:'#5fb4ea',bld:'#2c6da0',blk:'#142b42',bll:'#bfe4ff'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};
function lab([r,g,b]){r=lin(r);g=lin(g);b=lin(b);const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]}
const T=Object.entries(P).map(([k,h])=>[k,lab(rgb(h))]);
const memo=new Map();
function near(c){const key=c.join();if(memo.has(key))return memo.get(key);const a=lab(c),ch=Math.hypot(a[1],a[2]);let best,bd=9;
 for(const [k,b] of T){const bc=Math.hypot(b[1],b[2]);
  // 紫灰底色一律收进暖灰；有明显颜色的保留色相
  const w=ch<.055?(/^[kb]\d$/.test(k)?1:9):(/^[kb]\d$/.test(k)?2.4:1);
  const d=w*(((a[0]-b[0])*1.25)**2+((a[1]-b[1])*1.5)**2+((a[2]-b[2])*1.5)**2+(ch<.055?0:((ch-bc)*.3)**2));if(d<bd){bd=d;best=k}}
 memo.set(key,best);return best}
const out=(c,al)=>{const k=near(c);return al>=.995?'var(--'+k+')':al<=.004?'transparent':'color-mix(in srgb,var(--'+k+') '+Math.round(al*100)+'%,transparent)'};
function color(s){
 s=s.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g,(m,h)=>{if(h.length<6)h=[...h].map(x=>x+x).join('');return out([0,2,4].map(i=>parseInt(h.slice(i,i+2),16)),h.length>6?parseInt(h.slice(6),16)/255:1)});
 return s.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)/g,(m,r,g,b,a)=>out([+r,+g,+b],a==null?1:+a))}
const SZ=[13,15,18,22,30,42];
const snap=n=>SZ.reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)||Math.abs(b-n)===Math.abs(a-n)&&b>a?b:a);
const size=v=>v.replace(/(\d*\.?\d+)px/g,(m,n)=>+n>46?m:snap(+n)+'px');
const fam=v=>/kaiti|songti|serif(?<!sans-serif)|font-brush/i.test(v)?'var(--font-brush)':/monospace/.test(v)&&!/WL/.test(v)?'var(--font-body)':'var(--font-body)';
function css(s){
 const keep=[];s=s.replace(/@font-face\s*\{[^}]*\}/g,'').replace(/url\([^)]*\)/g,m=>{keep.push(m);return '\u0001'+(keep.length-1)+'\u0002'});
 s=s.replace(/(^|[;{\s])(font-family)\s*:\s*([^;}!]+)/g,(m,a,b,v)=>a+b+':'+(v.includes('var(')?v:fam(v)));
 s=s.replace(/(^|[;{\s])font-size\s*:\s*([^;}]+)/g,(m,a,v)=>a+'font-size:'+size(v));
 s=s.replace(/(^|[;{\s])font\s*:\s*([^;}]+)/g,(m,a,v)=>{if(/^\s*inherit/.test(v))return m;const i=v.match(/^(.*?(?:px|em|rem|vh|vw|%|\))(?:\s*\/\s*[\d.]+(?:px|em)?)?)\s+(.+)$/);if(!i)return m;const imp=/!important/.test(i[2])?'!important':'';return a+'font:'+size(i[1])+' '+(i[2].includes('var(')?i[2].replace('!important',''):fam(i[2]))+imp});
 s=s.replace(/letter-spacing\s*:\s*([.\d]+)em/g,(m,n)=>'letter-spacing:'+(+n>.06?'.03':n)+'em').replace(/letter-spacing\s*:\s*([.\d]+)px/g,'letter-spacing:.02em');
 s=s.replace(/border-radius\s*:\s*([^;}!]+)/g,(m,v)=>/%|var|inherit/.test(v)||/^\s*0\s*$/.test(v)?m:'border-radius:var(--r)');
 s=s.replace(/image-rendering\s*:\s*pixelated/g,'image-rendering:auto').replace(/-webkit-font-smoothing\s*:\s*none/g,'-webkit-font-smoothing:antialiased').replace(/font-smooth\s*:\s*never;?/g,'').replace(/steps\(\d+\)/g,'cubic-bezier(.2,.8,.2,1)');
 s=color(s);
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>keep[i])}
const root=':root{'+Object.entries(P).map(([k,h])=>'--'+k+':'+h).join(';')+'}';
module.exports={P,css,color,size,near,root,SZ};
