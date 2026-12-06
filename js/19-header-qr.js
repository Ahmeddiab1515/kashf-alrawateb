
(function(){
"use strict";
var appUrl="https://ahmeddiab1515.github.io/kashf-alrawateb/",qrLoader=null;
function loadQr(){
 if(window.QRCode&&window.QRCode.CorrectLevel)return Promise.resolve();
 if(qrLoader)return qrLoader;
 qrLoader=new Promise(function(resolve,reject){
  var sources=["./qrcode.min.js","https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js","https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js"],index=0;
  function next(){if(window.QRCode&&window.QRCode.CorrectLevel){resolve();return}if(index>=sources.length){reject(new Error("تعذر تحميل الباركود. تأكد من اتصال الإنترنت."));return}
   var script=document.createElement("script");script.src=sources[index++];script.onload=function(){if(window.QRCode&&window.QRCode.CorrectLevel)resolve();else next()};script.onerror=next;document.head.appendChild(script)
  }next()
 }).catch(function(error){qrLoader=null;throw error});
 return qrLoader
}
function close(){var old=document.getElementById("appHeaderQrOverlay");if(old)old.remove()}
function open(){
 close();
 var overlay=document.createElement("div");overlay.id="appHeaderQrOverlay";overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label","باركود التطبيق");
 overlay.innerHTML='<div class="app-header-qr-panel"><h2>امسح الباركود لفتح التطبيق</h2><div class="app-header-qr-code" id="appHeaderQrCode"></div><div class="app-header-qr-error" id="appHeaderQrError" aria-live="polite"></div><button type="button" class="app-header-qr-close" id="appHeaderQrClose" aria-label="إغلاق">×</button></div>';
 document.body.appendChild(overlay);
 overlay.addEventListener("click",function(event){if(event.target===overlay)close()});
 overlay.querySelector("#appHeaderQrClose").addEventListener("click",close);
 loadQr().then(function(){
  var target=overlay.querySelector("#appHeaderQrCode");if(!target||!document.body.contains(target))return;
  new QRCode(target,{text:appUrl,width:600,height:600,colorDark:"#ffffff",colorLight:"#202124",correctLevel:QRCode.CorrectLevel.H});
 }).catch(function(error){var message=overlay.querySelector("#appHeaderQrError");if(message)message.textContent=error.message||"تعذر إنشاء الباركود."});
}
var button=document.getElementById("appHeaderQrButton");
if(button)button.addEventListener("click",open);
})();
