
(function(){
"use strict";
function offerRestore(){
  try{
    if(localStorage.getItem("salary_preview_v1"))return;
    if(sessionStorage.getItem("salary_backup_prompt_seen"))return;
  }catch(e){}
  var picker=document.getElementById("backupFile");
  if(!picker)return;
  var wrap=document.createElement("div");
  wrap.id="firstBackupPrompt";
  wrap.setAttribute("role","dialog");
  wrap.setAttribute("aria-modal","true");
  wrap.setAttribute("aria-labelledby","firstBackupTitle");
  wrap.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;font-family:inherit";
  wrap.innerHTML='<div style="width:100%;max-width:390px;background:linear-gradient(145deg,rgba(48,49,52,.88),rgba(25,26,28,.82));color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:22px;box-shadow:0 18px 55px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.16);-webkit-backdrop-filter:blur(24px) saturate(140%);backdrop-filter:blur(24px) saturate(140%);text-align:right"><h2 id="firstBackupTitle" style="margin:0 0 10px;font-size:20px">هل لديك نسخة احتياطية؟</h2><p style="margin:0 0 18px;line-height:1.8">يبدو أن التطبيق لا يحتوي على بيانات محفوظة على هذا الجهاز. لو عندك نسخة سابقة في Google Drive أو «الملفات»، اختارها علشان نستعيد بيانات العمال والرواتب والأرشيف.</p><button type="button" id="chooseOldBackup" style="width:100%;padding:13px;border:0;border-radius:10px;background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.30);font-size:16px;font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.16)">اختيار النسخة واستعادتها</button><button type="button" id="skipOldBackup" style="width:100%;padding:12px;margin-top:8px;border:1px solid rgba(255,255,255,.28);border-radius:10px;background:rgba(255,255,255,.06);color:#fff;font-size:15px">ليس الآن</button><p style="font-size:12px;color:rgba(255,255,255,.82);margin:12px 0 0">لن يتم استبدال أي بيانات إلا بعد موافقتك.</p></div>';
  var contrast=document.createElement("style");
  contrast.textContent="#firstBackupPrompt, #firstBackupPrompt * { color:#fff !important; }";
  document.head.appendChild(contrast);
  document.body.appendChild(wrap);
  document.getElementById("chooseOldBackup").onclick=function(){wrap.remove();picker.click()};
  document.getElementById("skipOldBackup").onclick=function(){try{sessionStorage.setItem("salary_backup_prompt_seen","1")}catch(e){}wrap.remove()};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(offerRestore,800)},{once:true});
else setTimeout(offerRestore,800);
})();
