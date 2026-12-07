
(function(){
"use strict";
var settings=document.getElementById("t3");
if(!settings||document.getElementById("appInfoCard"))return;
var card=document.createElement("div");
card.className="card";
card.id="appInfoCard";
card.innerHTML='<h2>معلومات التطبيق</h2><button type="button" id="openAppInfo" style="width:100%;min-height:46px">معلومات التطبيق</button>';
settings.appendChild(card);
function closeInfo(){var modal=document.getElementById("appInfoModal");if(modal)modal.remove()}
document.getElementById("openAppInfo").onclick=function(){
 if(document.getElementById("appInfoModal"))return;
 var modal=document.createElement("div");
 modal.id="appInfoModal";
 modal.setAttribute("role","dialog");
 modal.setAttribute("aria-modal","true");
 modal.setAttribute("aria-labelledby","appInfoTitle");
 modal.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.62);display:flex;align-items:stretch;justify-content:center;padding:0;direction:rtl";
 modal.innerHTML='<div style="width:100%;max-width:none;height:100%;max-height:none;overflow:auto;background:rgba(17,17,17,.90);color:#fff;border:1px solid rgba(100,220,155,.30);border-radius:18px;padding:22px;box-shadow:0 18px 54px rgba(0,0,0,.58),inset 0 1px 0 rgba(255,255,255,.09);-webkit-backdrop-filter:blur(22px) saturate(135%);backdrop-filter:blur(22px) saturate(135%);text-align:right;box-sizing:border-box;font-family:Tahoma,Arial,sans-serif;font-size:17px;line-height:1.9"><div style="text-align:center;font-size:30px;margin-bottom:8px">ℹ️</div><h2 id="appInfoTitle" style="margin:0 0 14px;text-align:center;font-size:24px;line-height:1.5">معلومات التطبيق</h2><div style="text-align:center;font-size:21px;font-weight:800;line-height:1.6;margin-bottom:14px">حرحش — إدارة الرواتب</div><div style="background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:14px;margin-bottom:12px;font-size:17px;line-height:2;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)"><div><b>اسم التطبيق:</b> حرحش — إدارة الرواتب</div><div><b>اسم المطوّر:</b> أحمد حرحش</div><div><b>رقم النسخة:</b> 1.0.2</div><div><b>تاريخ التحديث:</b> 27 نوفمبر 2026</div><div><b>نوع التطبيق:</b> تطبيق ويب قابل للتثبيت على الهاتف</div><div><b>المنصات:</b> iPhone وAndroid عبر المتصفحات الحديثة</div><div><b>اللغة:</b> العربية، مع دعم الإنجليزية</div><div><b>العملة:</b> الدرهم الإماراتي</div></div><h3 style="margin:16px 0 8px;font-size:20px;line-height:1.5">وظائف التطبيق</h3><ul style="margin:0;padding:0 22px;font-size:17px;line-height:2"><li>إدارة بيانات الموظفين وإضافة صورهم.</li><li>تسجيل الراتب الأساسي والسلف وتاريخ السلفة.</li><li>تسجيل أيام الغياب وخصمها حسب قيمة خصم اليوم.</li><li>حساب المجموع بعد خصم السلف والغياب.</li><li>تسجيل استلام الراتب ومتابعة المبالغ المتبقية.</li><li>حفظ سجلات الرواتب في الأرشيف والرجوع إليها.</li><li>عرض ملخصات وإجماليات الرواتب والسلف.</li><li>تصدير الأرشيف إلى Excel وPDF ومشاركة الملفات.</li><li>إنشاء باركود QR مشفّر ومحمي بكلمة مرور لبيانات العامل وقت إنشائه.</li><li>بعد تعديل بيانات العامل، أنشئ باركودًا جديدًا ليعكس البيانات المحدّثة.</li><li>صورة العامل تظل محفوظة داخل التطبيق، ولا يتم تضمينها في بيانات الباركود.</li><li>حفظ بيانات التطبيق على الجهاز واستخدام خيارات النسخ الاحتياطي والاستعادة المتاحة.</li></ul><h3 style="margin:16px 0 8px;font-size:20px;line-height:1.5">التوافق والعمل دون إنترنت</h3><ul style="margin:0;padding:0 22px;font-size:17px;line-height:2"><li>يمكن فتح التطبيق على iPhone وAndroid باستخدام متصفح حديث يدعم تقنيات الويب المطلوبة.</li><li>يمكن استخدام التطبيق دون إنترنت بعد تحميله ونجاح حفظ ملفاته مؤقتًا على الجهاز؛ وقد تحتاج بعض الوظائف إلى اتصال بالإنترنت.</li></ul><p style="font-size:15px;line-height:1.9;opacity:.9;margin:16px 0">ملاحظة: احتفظ بنسخة احتياطية من بياناتك بشكل دوري، خاصة قبل تغيير الجهاز أو مسح بيانات المتصفح. توافق Android مذكور كدعم تقني، ولم يُسجّل اختبار فعلي على جهاز Android حتى الآن.</p><button type="button" id="closeAppInfo" style="width:100%;min-height:48px;font-size:17px;font-weight:700;background:#0f766e;color:#fff;border:1px solid rgba(255,255,255,.25)">إغلاق</button></div>';
 modal.addEventListener("click",function(e){if(e.target===modal)closeInfo()});
 document.body.appendChild(modal);
 document.getElementById("closeAppInfo").onclick=closeInfo;
};
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeInfo()});
})();
