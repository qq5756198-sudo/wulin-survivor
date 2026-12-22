'use strict';
module.exports=x=>{
 const {rep}=x;
 // 吊牌卡用新类名 .tk，不再吃旧 .card 的几百条样式
 rep("el.querySelectorAll('.card').forEach(c=>c.addEventListener('click',go));","el.querySelectorAll('.card,.tk').forEach(c=>c.addEventListener('click',go));");
 rep("el.querySelectorAll('.card .desc,.shopitem .ds,.irow .id')","el.querySelectorAll('.card .desc,.tk .desc,.shopitem .ds,.irow .id')");
 rep("e.target.closest('.card,.btn,.node.avail,.shopitem button')","e.target.closest('.card,.tk,.btn,.node.avail,.shopitem button')");
 rep("!UI.querySelector('.panel,.dlg,.card')","!UI.querySelector('.panel,.dlg,.card,.tk')");
 // 升级页标题直接说“升到几重”
 rep("<div class=\"sub\" style=\"letter-spacing:.03em\">打 通 经 脉 · 第 ${run.level-b.pendingLv+1} 重</div><h2>${sysHead()}</h2><p class=\"sysv\">${esc(sysVoice())}</p>","<div class=\"sub lv105\">${sysHead()}</div><h2>升到 ${run.level-b.pendingLv+1} 重</h2><p class=\"sysv\">${esc(sysVoice())}</p>");
 rep("重新推演（R · 剩 ${run.rerolls||0} 次）","换一批　${run.rerolls||0} 次");
 rep("放下不练，换 15 晶石（S）","不练　换 15 晶石");
 // 手机上按钮就叫“换一批”，电脑仍可按 R / S
 rep("<button class=\"btn ghost\" id=\"rr\" ","<button class=\"btn ghost\" title=\"R\" id=\"rr\" ");
 rep("<button class=\"btn ghost\" id=\"skip\">","<button class=\"btn ghost\" title=\"S\" id=\"skip\">");
};
