// 开幕短片里的陆行舟：换成和对白头像同一个人的全身像，不再用代码画的小人；图没到之前先用原来的
'use strict';
module.exports=({rep})=>{
 rep("function lu(x,y,z,punch,side){","const LU105=Art105.load(new Image(),'./art105/lu-full.webp');let LUS105=null;\n  function luArt105(side,k){\n    if(!LU105.complete||!LU105.naturalWidth)return false;let im=LU105;\n    if(side){if(!LUS105){LUS105=document.createElement('canvas');LUS105.width=LUS105.height=520;const c=LUS105.getContext('2d');c.drawImage(LU105,0,0,520,520);c.globalCompositeOperation='source-in';c.fillStyle='#100f21';c.fillRect(0,0,520,520)}im=LUS105}\n    g.transform(1,0,-k*.16,1,k*6,0);g.imageSmoothingQuality='high';g.drawImage(im,-66,-119,131,131);return true}\n  function lu(x,y,z,punch,side){");
 rep("path(g,[-9,-120,6,-75,1,-55,10,-37,4,8,side*82,8,side*82,-120],'#0000');g.clip()\n    }","path(g,[-9,-120,6,-75,1,-55,10,-37,4,8,side*82,8,side*82,-120],'#0000');g.clip()\n    }\n    if(luArt105(side,punch)){g.restore();return}");
};
