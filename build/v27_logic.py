# v27：手机端优化（触屏摇杆、按钮、小屏排版、竖屏提示）
r6("const ml=Math.hypot(mx,my);if(ml){mx/=ml;my/=ml;p.dx=mx;p.dy=my;}","if(TOUCH.on){mx+=TOUCH.mx;my+=TOUCH.my;}const ml=Math.hypot(mx,my);if(ml){mx/=ml;my/=ml;p.dx=mx;p.dy=my;}",1)
r6("moving=keys.KeyW||keys.KeyA||","moving=TOUCH.on||keys.KeyW||keys.KeyA||")
r6('<div class="nx">点击 / 空格 继续</div>','<div class="nx">${TOUCH.dev?\'点击继续\':\'点击 / 空格 继续\'}</div>',1)
head=head.replace('</style>','''html,body{overscroll-behavior:none;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-text-size-adjust:100%;}
html.touch *{touch-action:manipulation;-webkit-user-select:none;user-select:none;}
html.touch #c{touch-action:none;}
#tc{position:fixed;inset:0;z-index:30;pointer-events:none;display:none;}
#tc.on{display:block;}
#tcz{position:absolute;left:0;top:18%;bottom:0;width:58%;pointer-events:auto;touch-action:none;}
#tcs{position:absolute;left:calc(100px + env(safe-area-inset-left));top:calc(100% - 130px - env(safe-area-inset-bottom));width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.05) 40%,rgba(255,210,60,.10) 70%);border:2px solid rgba(255,210,60,.35);box-shadow:0 0 0 2px rgba(0,0,0,.5);opacity:.75;pointer-events:none;}
#tcs.act{opacity:1;}
#tcs i{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffe9a0,#ffb43c 60%,#a85a10);box-shadow:0 0 0 2px #000,0 0 14px rgba(255,180,60,.6);}
#tc button{position:absolute;pointer-events:auto;touch-action:none;border:0;padding:0;font-family:var(--font-body);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;}
#tc button b{font-family:var(--font-brush);font-weight:400;font-size:30px;text-shadow:0 2px 0 #000;}
#tc button small{font-size:12px;margin-top:4px;opacity:.85;}
#tcd{right:calc(22px + env(safe-area-inset-right));bottom:calc(22px + env(safe-area-inset-bottom));width:86px;height:86px;border-radius:50%;
  background:radial-gradient(circle at 40% 35%,rgba(140,240,255,.45),rgba(20,90,120,.55));box-shadow:0 0 0 2px #000,inset 0 0 0 2px rgba(127,248,255,.7),0 0 16px rgba(127,248,255,.35);}
#tcd.cd{filter:grayscale(.7) brightness(.7);}
#tcd.dn,#tcu.dn{transform:scale(.92);}
#tcu{right:calc(124px + env(safe-area-inset-right));bottom:calc(30px + env(safe-area-inset-bottom));width:70px;height:70px;border-radius:50%;
  background:conic-gradient(rgba(255,90,60,.75) var(--k,0%),rgba(40,30,50,.65) 0);box-shadow:0 0 0 2px #000,inset 0 0 0 2px rgba(255,140,90,.5);}
#tcu.rdy{background:radial-gradient(circle at 40% 35%,#ffd36a,#ff4a2a 70%);box-shadow:0 0 0 2px #000,0 0 22px rgba(255,90,40,.9);}
#tcu.sg{background:radial-gradient(circle at 40% 35%,#fff0b0,#ffb03c 70%);}
@keyframes tcpulse{to{box-shadow:0 0 0 2px #000,0 0 34px rgba(255,200,60,1);}}
#tcp{right:calc(10px + env(safe-area-inset-right));top:calc(36px + env(safe-area-inset-top));width:44px;height:44px;border-radius:8px;font-size:20px;background:rgba(20,16,32,.7);box-shadow:0 0 0 2px #000,inset 0 0 0 2px var(--line2,#4a4060);}
#rot{position:fixed;inset:0;z-index:99;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(6,5,14,.96);text-align:center;padding:24px;}
@media (orientation:portrait) and (max-width:700px){html.touch:not(.rotok) #rot{display:flex;}}
#rot .rot-ph{width:56px;height:96px;border:4px solid #ffd23c;border-radius:10px;animation:rotph 1.8s ease-in-out infinite;}
@keyframes rotph{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
#rot .rot-t{font-family:var(--font-brush);font-size:32px;color:#ffd23c;}
#rot .rot-s{font-size:16px;color:#cfc6e4;}
.layer.scrolly{overflow-y:auto;overflow-x:hidden;align-items:flex-start;-webkit-overflow-scrolling:touch;}
.layer.scrolly>.panel{margin:auto 0;}
html.touch .bagkeys{display:none;}
@media (max-height:600px){
  #ni{top:56px;bottom:auto;right:auto;left:50%;transform:translateX(-50%);padding:6px 14px 6px 8px;gap:10px;}
  #ni .ni-ic{width:48px;height:48px;}#ni .ni-h{font-size:12px;letter-spacing:2px;}#ni .ni-n{font-size:16px;}#ni .ni-d{font-size:12px;max-width:340px;}
  .dlg .nx{font-size:12px!important;}
}
@media (max-height:600px) and (orientation:landscape){
  .map{grid-template-columns:minmax(0,1fr) min(300px,38vw);grid-template-rows:none;}
  .maptitle{font-size:24px!important;padding:8px 0 8px!important;white-space:nowrap;}.maptitle span{font-size:12px!important;margin-left:8px;}
  .side{max-height:none;padding:12px 14px;box-shadow:inset 2px 0 0 var(--line),inset 4px 0 0 #000;}
  .shopgrid{grid-template-columns:200px 1fr;gap:16px;}
  .bagcols{grid-template-columns:1fr 1fr;gap:16px;}
  .illus{aspect-ratio:5/1;margin-bottom:8px;}
  .title h1{font-size:min(12vw,22vh);}
  .title .btn{font-size:24px;padding:8px 28px;}
  .title .help{line-height:1.7;margin-top:4px;padding:4px 12px;}
  #cn{right:max(230px,27vw);left:max(170px,22vw);bottom:10px;max-width:none;padding:6px 12px;}
  #cn .cn-h{font-size:12px;}#cn .cn-t{font-size:16px;margin-top:2px;}
  .cards{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:6px;padding-top:6px;}
  .card{min-height:0!important;padding:12px 10px!important;gap:6px!important;}
  .card .bigic .seal{width:52px;height:52px;font-size:28px;--cut:6px;}
  .card .name,.card.opt .name{font-size:20px!important;}.card .desc{font-size:16px!important;line-height:1.35!important;}
  .panel{padding:14px 18px!important;}.panel h2{font-size:28px!important;margin-bottom:4px;}.panel .sub,.panel p{font-size:16px!important;margin-bottom:6px;}
  .illus{aspect-ratio:7/1!important;}
  .rank2 .r2h,.rank2 .r2s{font-size:16px;}.rank2{padding:6px 10px;}
  .rtoast{min-width:0;max-width:300px;padding:8px 12px;gap:10px;}.rtoast .seal{width:40px;height:40px;font-size:24px;}.rtoast .rt-n{font-size:20px;}
}
</style>''',1)
render=render+'\n'+open(W+'build/v27_mobile.js').read()
