# v16：偷天换日五位高手（自己打）、强敌加强、剧情与对话界面
def both16(a,b,n):
    global L,render
    c=L.count(a)+render.count(a);assert c==n,(a,c);L=L.replace(a,b);render=render.replace(a,b)
import re as _re
def repblock(start,end_marker,new):
    global L
    i=L.find(start);assert i>=0,start;j=L.find(end_marker,i);assert j>=0,end_marker;L=L[:i]+new+L[j+len(end_marker):]
repblock("dialog([\n    {t:'万星大会召开","],()=>showMap());","dialog(PROLOGUE,()=>showMap());")
repblock("dialog([\n      {who:'护航舰长（四阶）',ic:'舰',t:'虫巢母舰放出","],()=>{battle.paused=false;","dialog(BOSS_PRE,()=>{battle.paused=false;")
both16("dialog([\n    {who:'护航舰长（四阶）',ic:'舰',t:'母舰……读数归零？被一个三阶的杂工拆了？这不可能，重新扫描！'},\n    {t:'地球直播间的弹幕停了整整三秒，然后像决堤一样涌出来。'},","dialog([...VICTORY_PRE,",1)
both16("updV15(dt);}","updV15(dt);updV16(dt);}",1)
both16("dmSync();startV12();slapStart();","dmSync();startV12();slapStart();sceneStory();",1)
both16("r:6,dmg:12","r:6,dmg:13",1)
both16(",fire:.35,len:1100,w:28,dmg:24",",fire:.35,len:1100,w:28,dmg:26",1)
render=render+'\n'+open(W+'build/v16_content.js').read()
head=head.replace('</style>',"""
.vnlayer{align-items:flex-end!important;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(4,3,10,.72));}
.dlg.vn{--cut:14px;left:50%;bottom:34px;transform:translateX(-50%);width:min(1180px,calc(100% - 32px));display:flex;align-items:flex-end;gap:0;padding:0;background:none;box-shadow:none;animation:none;clip-path:none;overflow:visible;}
.dlg.vn.R{flex-direction:row-reverse;}
.dlg.vn .vn-port{flex:none;width:216px;height:216px;margin:0 -6px 0 0;position:relative;z-index:2;clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);
  background:radial-gradient(circle at 50% 60%,color-mix(in srgb,var(--vc) 55%,#000) 0%,#120e22 72%);box-shadow:inset 0 0 0 3px var(--vc),inset 0 0 0 6px #000,inset 0 -40px 60px rgba(0,0,0,.45);animation:vnPort .28s cubic-bezier(.2,.9,.3,1.2) both;}
.dlg.vn.R .vn-port{margin:0 0 0 -6px;}
.dlg.vn .vn-img{position:absolute;inset:14px;background-size:contain;background-position:center bottom;background-repeat:no-repeat;image-rendering:pixelated;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--vc) 60%,transparent)) drop-shadow(0 4px 0 #000);animation:vnBob 2.4s steps(2) infinite;}
.dlg.vn.R .vn-img{transform:scaleX(-1);}
.dlg.vn .vn-port.mem{filter:sepia(.75) saturate(1.3) brightness(1.05);}
.dlg.vn .vn-port.sys{background:radial-gradient(circle,#0c3a52 0%,#04101c 70%);box-shadow:inset 0 0 0 3px #5ad8ff,inset 0 0 0 6px #000;display:flex;align-items:center;justify-content:center;}
.dlg.vn .vn-glyph{font-family:var(--font-brush);font-size:104px;color:#bff4ff;text-shadow:0 0 18px #5ad8ff,0 0 40px #2b8fb0,0 4px 0 #000;animation:pulse 1.2s steps(2) infinite;}
.dlg.vn .vn-box{flex:1;min-width:0;position:relative;min-height:176px;padding:22px 34px 30px;box-sizing:border-box;background:linear-gradient(180deg,rgba(24,20,44,.97),rgba(10,9,20,.97));
  clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--vc) 70%,#2a2440),inset 0 0 0 4px #000,inset 0 3px 0 4px rgba(255,255,255,.04);animation:vnBox .2s steps(3) both;}
.dlg.vn.R .vn-box{text-align:left;}
.dlg.vn .vn-name{display:flex;align-items:baseline;gap:14px;margin-bottom:10px;}
.dlg.vn .vn-name b{font-family:var(--font-brush);font-size:32px;color:var(--vc);text-shadow:0 3px 0 #000,0 0 14px color-mix(in srgb,var(--vc) 40%,transparent);font-weight:normal;}
.dlg.vn .vn-name i{font-style:normal;font-size:24px;color:#8a85a6;}
.dlg.vn .txt{font-size:26px;line-height:1.6;min-height:3.2em;color:#f2eefc;}
.dlg.vn .nx{position:absolute;right:22px;bottom:10px;font-size:24px;color:var(--vc);animation:pulse .8s steps(2) infinite;}
.dlg.vn.nar .vn-box{background:linear-gradient(180deg,rgba(14,12,26,.94),rgba(6,5,14,.94));text-align:center;}
.dlg.vn.nar .txt{font-style:italic;color:#d8d2ea;}
.dlg.vn.sys .vn-box{background:linear-gradient(180deg,rgba(6,24,38,.97),rgba(3,10,18,.97));}
.dlg.vn.sys .txt{color:#bff4ff;font-family:var(--font-body);}
.dlg.vn.mem .vn-box{background:linear-gradient(180deg,rgba(40,28,14,.96),rgba(18,12,6,.96));}
.dlg.vn.mem .txt{color:#ffe8c0;}
@keyframes vnPort{from{opacity:0;transform:translateY(24px) scale(.92)}to{opacity:1;transform:none}}
@keyframes vnBox{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes vnBob{50%{translate:0 -3px}}
@media (max-width:860px){.dlg.vn .vn-port{width:120px;height:120px}.dlg.vn .vn-box{min-height:120px;padding:14px 18px 24px}.dlg.vn .vn-name b{font-size:24px}.dlg.vn .txt{font-size:24px}}
</style>""",1)
