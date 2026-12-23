const CTX105=typeof CanvasRenderingContext2D==='undefined'?SC:CanvasRenderingContext2D.prototype; // 原生画布方法（测试环境没有时用 SC 顶上）
// ================= V105：全局小工具 =================
const K105={ink:'#0b0a0f',panel:'#1b1922',bone:'#f4ecdc',dim:'#a59d9c',gold:'#e8b04b',goldL:'#ffdf9a',red:'#e2483d',redL:'#ff9a86',jade:'#49c7a4',vi:'#a991ee',blue:'#6bbdf0'};
// 每幕一套点缀色：主色、深色、亮色
const ACT105=[null,['#ff9d5c','#d9632a','#ffd2ac'],['#c79bff','#7d4fd0','#e6d2ff'],['#7fd4ff','#3489c7','#cdf0ff'],['#ff8a78','#c33a34','#ffcdc2'],['#ffe2a0','#d9a441','#fff3d2']];
const act105=()=>ACT105[(run&&run.act)||1]||ACT105[1];
const img105=(()=>{const m=new Map();return n=>{let i=m.get(n);if(!i){i=webImg();i.decoding='async';m.set(n,i);Art105.load(i,'./art105/'+n+'.webp')}return i}})();
const ok105=i=>i&&i.complete&&i.naturalWidth>0;
const svg105=(n,c)=>ICP[n]?'<svg class="i105'+(c?' '+c:'')+'" viewBox="0 0 512 512" aria-hidden="true"><path d="'+ICP[n]+'"/></svg>':'';
// 脚本里后插入的旧样式会压在后面，把新样式挪到最后
{const s=document.getElementById('ui105');if(s)document.head.appendChild(s)}
