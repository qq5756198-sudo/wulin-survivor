// ================= v17：主角新立绘（HUD 头像同步） =================
let HERO_FC=null;
(function(){const src=SPRITE_DATA._faces2&&SPRITE_DATA._faces2['历飞雨'];if(!src)return;const im=new Image();im.onload=()=>{const c=mk(im.width,im.height);c.getContext('2d').drawImage(im,0,0);HERO_FC=c;PORT=c;
  try{document.documentElement.style.setProperty('--hero-face',`url(${src})`);}catch(e){}};im.src=src;})();
function heroPortrait(){return HERO_FC||PORT||(SPR.hero_idle?(()=>{const s=SPR.hero_idle,c=mk(24,24),g=c.getContext('2d');g.drawImage(s.fr[0],s.ax-12,1,24,24,0,0,24,24);return c;})():null);}
