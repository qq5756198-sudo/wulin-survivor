// ================= V105：字不被切、提示不挡选项 =================
// 三选一：说明放不下时，整排一起缩图、缩字；还不够就按整行收，不露半行
function fitDeck105(root){
 if(!root||!root.isConnected||!root.classList.contains('deck'))return;const D=[...root.querySelectorAll('.tk .desc')];if(!D.length||!D[0].getBoundingClientRect)return;
 root.classList.remove('fit1','fit2');for(const d of D)d.style.webkitLineClamp='';
 const over=()=>D.some(d=>d.scrollHeight>d.clientHeight+3);
 for(const k of ['fit1','fit2']){if(!over())return;root.classList.remove('fit1');root.classList.add(k)}
 for(const d of D)if(d.scrollHeight>d.clientHeight+3)d.style.webkitLineClamp=String(Math.max(2,Math.floor((d.clientHeight+2)/parseFloat(getComputedStyle(d).lineHeight))))}
{const f=dress105;dress105=function(el){const r=f.apply(this,arguments);if(el&&el.querySelector&&el.matches){const root=el.classList.contains('layer')?el:el.closest('.layer')||el;if(root.classList.contains('deck'))requestAnimationFrame(()=>fitDeck105(root));
  // 只有两三句话的小结，留着场景，不铺一整页
  const b=root.classList.contains('sheet')&&root.querySelector(':scope>.panel>.sb105');if(b&&b.textContent.trim().length<150&&!root.matches('.set105,.res105,.full105')&&!b.querySelector('img,canvas,svg,input,button,table,.irow,.statsgrid,.stat3,.danmaku,.cardlet,.cdx'))root.classList.add('mini105')}return r}}
addEventListener('resize',()=>setTimeout(()=>fitDeck105(UI.firstElementChild),80));
// 获得遗物：先排队，回到路线图或战斗里再一条条出
{const show=relicToast,line=[];let timer=0;
 const free=()=>{const r=UI.firstElementChild;return !document.querySelector('.vnlayer')&&(!r||!!r.classList?.contains('mp105'))},
 pump=()=>{clearTimeout(timer);if(!run){line.length=0;return}if(!line.length)return;const n=document.getElementById('rtoasts')?.childElementCount||0;
  if(free()&&n<(UI.firstElementChild?1:2)){show(line.shift());timer=setTimeout(pump,450)}else timer=setTimeout(pump,350)};
 relicToast=function(id){if(!RELICS[id])return;run._newRelic=id;line.push(id);if(line.length>4)line.shift();pump()}}
