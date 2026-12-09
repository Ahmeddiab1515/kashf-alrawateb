
(function(){
"use strict";
var DB="salary_worker_pdf_v1",STORE="pdfs",qrReady=null;
function escQ(v){return String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function openDb(){return new Promise(function(resolve,reject){var q=indexedDB.open(DB,1);q.onupgradeneeded=function(){if(!q.result.objectStoreNames.contains(STORE))q.result.createObjectStore(STORE,{keyPath:"id",autoIncrement:true})};q.onsuccess=function(){resolve(q.result)};q.onerror=function(){reject(q.error)}})}
function dbAdd(item){return openDb().then(function(db){return new Promise(function(resolve,reject){var tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).add(item);tx.oncomplete=function(){db.close();resolve()};tx.onerror=function(){db.close();reject(tx.error)}})})}
function dbAll(key){return openDb().then(function(db){return new Promise(function(resolve,reject){var q=db.transaction(STORE).objectStore(STORE).getAll();q.onsuccess=function(){db.close();resolve(q.result.filter(function(x){return x.key===key}).sort(function(a,b){return b.created-a.created}))};q.onerror=function(){db.close();reject(q.error)}})})}
function dbGet(id){return openDb().then(function(db){return new Promise(function(resolve,reject){var q=db.transaction(STORE).objectStore(STORE).get(id);q.onsuccess=function(){db.close();resolve(q.result)};q.onerror=function(){db.close();reject(q.error)}})})}
function loadQrScript(src){return new Promise(function(resolve,reject){var x=document.createElement("script");x.src=src;x.async=true;x.onload=function(){if(window.QRCode&&window.QRCode.CorrectLevel)resolve();else reject(new Error("مكتبة QR غير مكتملة"))};x.onerror=function(){reject(new Error("تعذر تحميل مكتبة QR"))};document.head.appendChild(x)})}
function ensureQr(){if(window.QRCode&&window.QRCode.CorrectLevel)return Promise.resolve();if(qrReady)return qrReady;qrReady=loadQrScript("./qrcode.min.js").catch(function(){return loadQrScript("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js")}).catch(function(){return loadQrScript("https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js")}).catch(function(){qrReady=null;throw new Error("تعذر تحميل أداة إنشاء الباركود. افتح التطبيق بالإنترنت مرة واحدة لتحديث ملفاته، ثم حاول مرة أخرى.")});return qrReady}
function overlay(title,body){var old=document.getElementById("qrOverlay");if(old)old.remove();var o=document.createElement("div");o.className="qr-overlay";o.id="qrOverlay";o.innerHTML='<div class="qr-panel"><button class="qr-close" type="button">إغلاق</button><h2>'+escQ(title)+'</h2><div id="qrPanelBody">'+body+'</div></div>';o.querySelector(".qr-close").onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};document.documentElement.appendChild(o);return o}
function empKey(name){return nk(name)}
function getWorker(id){var ids=S.qrIds||{},key=Object.keys(ids).filter(function(k){return ids[k]===id})[0];if(!key)return null;return S.emps.filter(function(n){return empKey(n)===key})[0]||null}
function records(name){return S.rows.filter(function(r){return empKey(r.name)===empKey(name)})}
function totals(name){var g=grp().filter(function(x){return x.key===empKey(name)})[0];if(!g)return {sal:0,adv:0,abs:0,ded:0,net:0,rec:0,pend:0,count:0};return {sal:g.sal,adv:g.adv,abs:g.abs,ded:g.ded,net:g.net,rec:g.rec,pend:g.pend,count:g.n,allReceived:g.allReceived}}
function bytesHex(a){return Array.from(new Uint8Array(a)).map(function(b){return b.toString(16).padStart(2,"0")}).join("")}
function hexBytes(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a}
function derive(p,salt){return crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:salt,iterations:180000,hash:"SHA-256"},k,256)})}
function verify(p){var c=S.cfg||{};if(!c.passHash)return Promise.resolve(false);return derive(p,hexBytes(c.passSalt)).then(function(h){return bytesHex(h)===c.passHash})}
function askPassword(name,done){
 var c=S.cfg=S.cfg||{},isSet=!!c.passHash,html='<p class="qr-note" data-help-text>'+(isSet?'أدخل كلمة مرور التطبيق لعرض بيانات العامل.':'لا توجد كلمة مرور محفوظة بعد. أنشئ كلمة مرور من 4 خانات (حروف إنجليزية أو أرقام) لحماية عرض كشوف العامل.')+'</p><label>كلمة المرور</label><input id="qrPass" type="password" autocomplete="current-password" placeholder="كلمة المرور"><p id="qrErr" class="qr-note" role="alert"></p><button id="qrEnter" type="button">'+(isSet?'عرض البيانات':'حفظ كلمة المرور وفتح الحساب')+'</button>';
 if(!isSet)html+='<label>تأكيد كلمة المرور</label><input id="qrPass2" type="password" autocomplete="new-password" placeholder="أعد كتابة كلمة المرور">';
 var o=overlay("حماية حساب "+name,html),go=o.querySelector("#qrEnter");
 go.onclick=function(){var p=o.querySelector("#qrPass").value;if(p.length<6){o.querySelector("#qrErr").textContent="كلمة المرور لازم تكون ٦ أحرف على الأقل.";return}
 if(isSet){verify(p).then(function(ok){if(!ok){o.querySelector("#qrErr").textContent="كلمة المرور غير صحيحة.";return}o.remove();done()}).catch(function(){o.querySelector("#qrErr").textContent="تعذر التحقق من كلمة المرور."})}
 else{if(p!==o.querySelector("#qrPass2").value){o.querySelector("#qrErr").textContent="تأكيد كلمة المرور غير مطابق.";return}var salt=crypto.getRandomValues(new Uint8Array(16));derive(p,salt).then(function(h){c.passSalt=bytesHex(salt);c.passHash=bytesHex(h);save();o.remove();done()}).catch(function(){o.querySelector("#qrErr").textContent="تعذر إعداد كلمة المرور."})}
 };
}
function showWorker(name){
 var g=totals(name),rs=records(name).slice().reverse();
 var stats=[
  ["الراتب الأساسي",g.sal+" درهم"],
  ["إجمالي السلف",g.adv+" درهم"],
  ["أيام الغياب",g.abs+" يوم"],
  ["خصم الغياب",g.ded+" درهم"],
  ["المجموع بعد الخصم",g.net+" درهم"],
  ["المستلم",g.rec+" درهم"],
  ["المتبقي",g.pend+" درهم"],
  ["عدد القيود",g.count]
 ]
;
 var html='<div class="qr-note">كشف حساب الموظف · '+today()+'</div>'+
 '<div style="background:#eff7f5;border:1px solid #d8f0e6;border-radius:14px;padding:12px;margin:10px 0 14px;text-align:center"><div style="font-size:12px;color:#0f766e">اسم الموظف</div><div style="font-size:20px;font-weight:700;color:#0f766e;margin-top:4px"><span data-no-translate="true">'+escQ(name)+'</span></div><div style="font-size:12px;color:#0f766e;margin-top:4px">الشركة: <span data-no-translate="true">'+escQ(S.co||"—")+'</span></div></div>'+
 '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0">'+
 stats.map(function(x,i){return '<div style="background:'+(i===4?'#e4f2ee':'#e6f4ef')+';border:1px solid #d8f0e6;border-radius:11px;padding:11px;min-width:0"><div style="font-size:11px;color:#0f766e">'+x[0]+'</div><div style="font-size:16px;font-weight:700;color:'+(i===4?'#0f766e':'#24343a')+';margin-top:5px;overflow-wrap:anywhere">'+escQ(x[1])+'</div></div>'}).join("")+
 '</div><button id="qrMakePdf">إنشاء كشف PDF جديد</button><button class="secondary" id="qrHistory">الكشوف السابقة</button><div id="qrHistoryList"></div><h3 style="font-size:15px;margin-top:18px">تفاصيل القيود</h3>';
 rs.forEach(function(r){html+='<div class="qr-row"><b>'+escQ(r.date)+'</b><br>الراتب المحتسب: '+salaryForRow(r)+' درهم | السلفة: '+r.adv+' درهم<br>تاريخ السلفة: '+escQ(r.advDt||"—")+' | الغياب: '+r.abs+' يوم<br>خصم الغياب: '+dedOf(r)+' درهم | الصافي المحتسب: '+netForRow(r)+' درهم<br>الحالة: '+escQ(stRec(r))+'</div>'});
 var o=overlay("كشف حساب العامل: "+name,html);
 o.querySelector("#qrMakePdf").onclick=function(){makePdf(name)};
 o.querySelector("#qrHistory").onclick=function(){history(name,o)};
}
function makePdf(name){
 if(!window.html2canvas||!window.jspdf){alert("مكتبة PDF لم تُحمّل. اتصل بالإنترنت ثم حاول مرة أخرى.");return}
 var tx=window.appTranslate||function(v){return v},en=S.cfg&&S.cfg.lang==="en";
 var g=totals(name),rs=records(name),stamp=new Date(),date=today(),host=document.createElement("div");
 host.dir=en?"ltr":"rtl";
 host.style.cssText="position:fixed;left:-10000px;top:0;width:794px;background:#fff;color:#111;padding:34px;box-sizing:border-box;font-family:Tahoma,Arial,sans-serif";
 var html='<h2 style="color:#0f766e">'+tx("كشف حساب العامل")+'</h2><h3><span data-no-translate="true">'+escQ(name)+'</span></h3><p>'+tx("الشركة")+': <span data-no-translate="true">'+escQ(S.co||"")+'</span> | '+tx("تاريخ إصدار الكشف")+': '+date+'</p><hr><p>'+tx("عدد القيود")+': '+g.count+' | '+tx("الراتب الأساسي")+': '+g.sal+' '+tx("درهم")+' | '+tx("السلف")+': '+g.adv+' '+tx("درهم")+' | '+tx("الغياب")+': '+g.abs+' '+tx("يوم")+' | '+tx("خصم الغياب")+': '+g.ded+' '+tx("درهم")+'</p><h3>'+tx("المجموع بعد الخصم")+': '+g.net+' '+tx("درهم")+'</h3><p>'+tx("المستلم")+': '+g.rec+' '+tx("درهم")+' | '+tx("المتبقي")+': '+g.pend+' '+tx("درهم")+'</p><table style="width:100%;border-collapse:collapse;font-size:12px"><tr style="background:#e6f4ef"><th style="border:1px solid #86bca7;padding:7px">'+tx("التاريخ")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("الراتب")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("السلفة")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("تاريخ السلفة")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("الغياب")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("خصم الغياب")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("الصافي")+'</th><th style="border:1px solid #86bca7;padding:7px">'+tx("الحالة")+'</th></tr>';
 rs.forEach(function(r){html+='<tr>'+[r.date,salaryForRow(r),r.adv,r.advDt||"—",r.abs,dedOf(r),netForRow(r),tx(stRec(r))].map(function(v){return '<td style="border:1px solid #86bca7;padding:6px;text-align:center">'+escQ(v)+'</td>'}).join("")+'</tr>'});
 host.innerHTML=html+'</table><p style="margin-top:24px;color:#166534;font-size:11px">'+tx("تم إنشاء هذا الكشف من تطبيق كشف الرواتب.")+'</p>';
 document.body.appendChild(host);
 window.html2canvas(host,{scale:2,backgroundColor:"#fff"}).then(function(cv){
  var pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),img=cv.toDataURL("image/jpeg",.94),iw=pw,ih=cv.height*pw/cv.width,y=0;
  while(y<ih){if(y)pdf.addPage();pdf.addImage(img,"JPEG",0,-y,iw,ih);y+=ph}
  var blob=pdf.output("blob"),filename=(en?"Statement-":"كشف-")+name+"-"+date+"-"+stamp.getTime()+".pdf";
  return dbAdd({key:empKey(name),name:name,created:Date.now(),date:date,filename:filename,blob:blob}).then(function(){
   if(window.outFile)window.outFile(filename,blob);
   say("xmsg","تم إنشاء كشف PDF جديد وحفظه في أرشيف العامل على هذا الجهاز ✓","ok");
  });
 }).catch(function(){alert("تعذر إنشاء ملف PDF.")}).finally(function(){host.remove()});
}
function history(name,parent){
 var target=parent.querySelector("#qrHistoryList");target.innerHTML='<p class="qr-note">جاري تحميل الكشوف المحفوظة…</p>';
 dbAll(empKey(name)).then(function(items){target.innerHTML="";if(!items.length){target.textContent="لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.";return}
 items.forEach(function(it){var d=document.createElement("div");d.className="qr-row";var fileLabel=String(it.filename||"");if(S.cfg&&S.cfg.lang==="en")fileLabel=fileLabel.replace(/^كشف-/,"Statement-");else fileLabel=fileLabel.replace(/^Statement-/,"كشف-");var dateLabel=document.createElement("span");dateLabel.textContent=it.date+" — ";var fileLabelNode=document.createElement("span");fileLabelNode.setAttribute("data-no-translate","true");fileLabelNode.textContent=fileLabel;d.appendChild(dateLabel);d.appendChild(fileLabelNode);d.appendChild(document.createTextNode(" "));var b=document.createElement("button");b.textContent="عرض PDF";b.onclick=function(){var preview=window.open("about:blank","_blank");dbGet(it.id).then(function(x){if(!x){if(preview)preview.close();return}var u=URL.createObjectURL(x.blob);if(preview){preview.location.href=u;setTimeout(function(){URL.revokeObjectURL(u)},300000)}else{var a=document.createElement("a");a.href=u;a.download=x.filename;a.click();setTimeout(function(){URL.revokeObjectURL(u)},60000)}}).catch(function(){if(preview)preview.close();alert("تعذر فتح ملف PDF.")})};d.appendChild(b);target.appendChild(d)})}).catch(function(){target.textContent="تعذر قراءة أرشيف PDF."});
}
function bytesToB64Url(bytes){var bin="";for(var i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function b64UrlToBytes(str){var b=str.replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";var bin=atob(b),out=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out}
function qrKey(password,salt){
 return crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveKey"]).then(function(k){
  return crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:250000,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
 });
}
function packEncryptedCard(data,password){
 var raw=new TextEncoder().encode(JSON.stringify(data));
 var compressed=typeof CompressionStream!=="undefined";
 var prepared=compressed?new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer():Promise.resolve(raw.buffer);
 return prepared.then(function(buf){
  var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  return qrKey(password,salt).then(function(key){
   var plain=new Uint8Array(buf.byteLength+1);plain[0]=compressed?1:0;plain.set(new Uint8Array(buf),1);
   return crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,plain).then(function(cipher){
    var all=new Uint8Array(salt.length+iv.length+cipher.byteLength);all.set(salt,0);all.set(iv,16);all.set(new Uint8Array(cipher),28);
    return "e2"+bytesToB64Url(all);
   });
  });
 });
}
 function showQr(name){
 var rs=records(name),g=totals(name);
 var data={v:1,lang:S.cfg.lang==="en"?"en":"ar",currency:S.cfg.currency||"AED",n:name,c:S.co||"",d:today(),t:Object.assign({},g,{sal:rs.length?(Number(rs[rs.length-1].sal)||0):0}),r:rs.map(function(r){return [r.date,Number(salaryForRow(r))||0,Number(r.adv)||0,r.advDt||"",Number(r.abs)||0,Number(dedOf(r))||0,Number(netForRow(r))||0,r.recv==="جزئي"?"جزئي:"+String(Number(r.receivedAmount)||0):r.recv==="نعم"?"نعم":"لا"]})};
 var html='<p class="qr-note" data-help-text>أنشئ كلمة مرور لهذا الباركود. أعطِ كلمة المرور للعامل بطريقة منفصلة عن صورة الباركود.</p><label id="qrPassLabel" for="qrNewPass">كلمة مرور الباركود</label><input id="qrNewPass" type="password" maxlength="4" pattern="[A-Za-z0-9]{4}" autocapitalize="off" spellcheck="false" autocomplete="new-password" placeholder="4 خانات: حروف أو أرقام"><p id="qrCreateErr" class="qr-note" role="alert"></p><button id="qrCreate" type="button">التالي: تأكيد كلمة المرور</button><div id="qrProtectedResult" hidden><div class="qr-code" id="qrCanvas"></div><p class="qr-note" data-help-text>البيانات داخل الباركود مشفّرة. بعد أي تعديل على بيانات العامل، أنشئ باركودًا جديدًا.</p><p class="qr-note" data-help-text>احتفظ بكلمة المرور وأرسلها للعامل بشكل منفصل عن صورة الباركود.</p><button class="secondary" id="qrPng" type="button">حفظ صورة QR</button></div>';
 var o=overlay("QR Code محمي — "+name,html),qrPassword="",qrConfirmStep=false;
 o.querySelector("#qrCreate").onclick=function(){
  var field=o.querySelector("#qrNewPass"),p=field.value,err=o.querySelector("#qrCreateErr"),btn=o.querySelector("#qrCreate");
  if(!qrConfirmStep){
   if(!/^[A-Za-z0-9]{4}$/.test(p)){err.textContent="اكتب 4 خانات من الحروف الإنجليزية أو الأرقام فقط.";return}
   qrPassword=p;qrConfirmStep=true;field.value="";field.placeholder="أعد كتابة كلمة المرور";o.querySelector("#qrPassLabel").textContent="تأكيد كلمة المرور";btn.textContent="تأكيد كلمة المرور وإنشاء الباركود";err.textContent="اكتب كلمة المرور مرة ثانية للتأكيد.";field.focus();return;
  }
  if(p!==qrPassword){err.textContent="كلمة المرور غير متطابقة. حاول التأكيد مرة ثانية.";field.value="";field.focus();return}
  if(!window.crypto||!crypto.subtle){err.textContent="هذا المتصفح لا يدعم التشفير الآمن. افتح التطبيق من رابط HTTPS حديث.";return}
  btn.disabled=true;btn.textContent="جاري تشفير البيانات…";err.textContent="";
  function buildQrUrl(){
   return packEncryptedCard(data,qrPassword).then(function(payload){
    var url=location.origin+location.pathname+"?cl="+(data.lang==="en"?"en":"ar")+"&card="+encodeURIComponent(payload);
    if(new TextEncoder().encode(url).length>2700)throw new Error("حجم بيانات العامل أكبر من سعة باركود واحد. قلّل عدد القيود أو استخدم كشفًا مختصرًا.");
    return url;
   });
  }
  buildQrUrl().then(function(url){
   return ensureQr().then(function(){
    var el=o.querySelector("#qrCanvas");if(!el)throw new Error("أُغلقت نافذة الباركود.");
    el.innerHTML="";new QRCode(el,{text:url,width:600,height:600,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.L});var qrCanvas=el.querySelector("canvas"),qrImage=el.querySelector("img");if(qrCanvas){qrCanvas.style.width="240px";qrCanvas.style.height="240px";qrCanvas.style.maxWidth="100%"}if(qrImage){qrImage.style.width="240px";qrImage.style.height="240px";qrImage.style.maxWidth="100%"}
    o.querySelector("#qrProtectedResult").hidden=false;
    o.querySelector("#qrNewPass").value="";
    o.querySelector("#qrNewPass").disabled=true;
    btn.hidden=true;
    var saveBtn=o.querySelector("#qrPng");saveBtn.onclick=function(){
     var cv=el.querySelector("canvas"),im=el.querySelector("img"),a=document.createElement("a");
     if(cv)a.href=cv.toDataURL("image/png");else if(im)a.href=im.src;else return;
     a.download="QR-"+name+(data.lang==="en"?"-protected":"-محمي")+".png";a.click();
    };
   });
  }).catch(function(e){err.textContent=e&&e.message?e.message:"تعذر إنشاء الباركود المحمي.";btn.disabled=false;btn.textContent="إنشاء باركود محمي"});
 };
}
window.salaryShowQr=showQr;window.salaryPdfHistory=function(name){showWorker(name)};
function renderSharedCard(){
 var params=new URLSearchParams(location.search),packed=params.get("card");if(!packed)return;
 document.body.style.overflow="hidden";
 var shareLang=params.get("cl")==="en"?"en":"ar",shareEn=shareLang==="en";var root=document.createElement("div");root.id="sharedSalaryCard";root.setAttribute("data-no-translate","true");root.style.cssText="position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#111111;color:#ffffff;padding:18px;box-sizing:border-box;direction:"+(shareEn?"ltr":"rtl")+";font-family:Tahoma,Arial,sans-serif";
 root.innerHTML='<style>@page{margin:12mm}@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}body>*:not(#sharedSalaryCard){display:none!important}#sharedSalaryCard{position:static!important;inset:auto!important;width:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important;padding:0!important;margin:0!important;box-shadow:none!important}#sharedSalaryCard .no-print,#sharedActions{display:none!important}.share-card{max-width:none!important;width:auto!important;margin:0!important;box-shadow:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.share-entry{break-inside:avoid;page-break-inside:avoid}}.share-card{max-width:680px;margin:0 auto;background:rgba(28,38,36,.78);color:#fff!important;border:1px solid rgba(76,175,143,.42);border-radius:18px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,.32);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}.share-card h1,.share-card h2,.share-card .share-meta,.share-card .share-stat small,.share-card .share-stat b,.share-card .share-entry{color:#fff!important}.share-card .share-employee,.share-card .share-company{color:#35c98a!important;font-weight:700}.share-card .share-stat{background:rgba(255,255,255,.055);border:1px solid rgba(76,175,143,.22);border-radius:12px;padding:11px}.share-card .share-entry{border-top:1px solid rgba(76,175,143,.25)}.share-card h1{font-size:23px;margin:0 0 8px}.share-card h2{font-size:16px;margin:20px 0 8px}.share-meta{font-size:12px;line-height:1.8}.share-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0}.share-stat{background:rgba(255,255,255,.055);border:1px solid rgba(76,175,143,.22);border-radius:12px;padding:11px}.share-stat small{display:block;color:#fff;font-size:11px}.share-stat b{display:block;font-size:17px;margin-top:4px}.share-entry{border-top:1px solid #e6f4ef;padding:10px 0;font-size:13px;line-height:1.9;overflow-wrap:anywhere}.share-actions{display:flex;gap:8px;flex-wrap:wrap;margin:14px auto;max-width:680px}.share-actions button{border:1px solid rgba(76,175,143,.48);border-radius:11px;padding:12px 16px;background:rgba(28,38,36,.82);color:#fff;font-size:14px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}.share-actions button.secondary{background:rgba(28,38,36,.82);color:#fff;border:1px solid rgba(76,175,143,.48)}.share-pass{width:100%;box-sizing:border-box;padding:13px;border:1px solid #a7d9c7;border-radius:10px;font-size:16px;margin:8px 0 12px}.share-unlock{width:100%;padding:13px;border:0;border-radius:10px;background:#0f766e;color:#fff;font-size:16px;font-weight:bold}.share-error{color:#b42318;font-size:13px;min-height:22px}@media(max-width:380px){.share-card{padding:14px}.share-stats{gap:6px}.share-stat{padding:9px}.share-stat b{font-size:15px}}</style><div class="share-card"><div id="sharedCardContent"><h1>'+(shareEn?"Protected Worker Statement":"كشف حساب العامل محمي")+'</h1><p class="share-meta">'+(shareEn?"Enter the password provided by the employer to view your details.":"أدخل كلمة المرور التي استلمتها من صاحب العمل لعرض بياناتك.")+'</p><form id="sharedUnlockForm"><label for="sharedPass">'+(shareEn?"Password":"كلمة المرور")+'</label><input class="share-pass" id="sharedPass" type="password" autocomplete="current-password" required><button class="share-unlock" id="sharedUnlock" type="submit">'+(shareEn?"Open statement":"فتح كشف الحساب")+'</button><p class="share-error" id="sharedPassError" role="alert"></p></form></div></div><div class="share-actions no-print" id="sharedActions" style="display:none"><button id="sharedPrint">'+(shareEn?"Save / Print PDF":"حفظ / طباعة PDF")+'</button><button class="secondary" id="sharedClose">'+(shareEn?"Close page":"إغلاق الصفحة")+'</button></div>';
 document.body.appendChild(root);
 if(packed.slice(0,2)==="e2"){var sharedPassField=root.querySelector("#sharedPass");sharedPassField.maxLength=4;sharedPassField.pattern="[A-Za-z0-9]{4}";sharedPassField.autocapitalize="off";sharedPassField.spellcheck=false;}
 function shareMsg(ar,en){return shareEn?en:ar}
 function decryptCard(password){
  if(packed.slice(0,2)!=="e1"&&packed.slice(0,2)!=="e2")return Promise.reject(new Error(shareMsg("هذا باركود قديم غير محمي. اطلب من صاحب العمل إنشاء باركود محمي جديد.","This is an old, unprotected QR code. Ask the employer to create a new protected QR code.")));
  var all=b64UrlToBytes(packed.slice(2));if(all.length<46)return Promise.reject(new Error(shareMsg("بيانات الباركود غير مكتملة.","The QR code data is incomplete.")));
  var salt=all.slice(0,16),iv=all.slice(16,28),cipher=all.slice(28);
  return qrKey(password,salt).then(function(key){return crypto.subtle.decrypt({name:"AES-GCM",iv:iv},key,cipher)}).then(function(buf){
   var plain=new Uint8Array(buf),compressed=plain[0]===1,body=plain.slice(1);
   if(compressed){if(typeof DecompressionStream==="undefined")throw new Error(shareMsg("المتصفح لا يدعم فك ضغط البيانات. افتح الرابط في إصدار حديث من Safari أو Chrome.","This browser cannot decompress the data. Open the link in a recent version of Safari or Chrome."));return new Response(new Blob([body]).stream().pipeThrough(new DecompressionStream("gzip"))).text()}
   return new TextDecoder().decode(body);
  }).then(function(json){var d=JSON.parse(json);if(!d||d.v!==1||!d.n||!Array.isArray(d.r))throw new Error(shareMsg("بيانات الباركود غير مكتملة.","The QR code data is incomplete."));return d});
 }
 function display(d){
  var en=d.lang==="en",currencyMap={AED:en?"AED":"د.إ",USD:"$",EGP:en?"EGP":"ج.م",CNY:"¥"},L=en?{title:"Worker Statement",company:"Company",issued:"QR issue date",entries:"Entries",salary:"Basic salary",adv:"Total advances",abs:"Absence days",ded:"Absence deduction",net:"Total after deductions",rec:"Received",pend:"Remaining",details:"Entry details",rowSalary:"Salary",rowAdv:"Advance",advDate:"Advance date",rowAbs:"Absence",rowDed:"Absence deduction",rowNet:"Net",status:"Status",currency:currencyMap[d.currency||"AED"]||"AED"}:{title:"كشف حساب العامل",company:"الشركة",issued:"تاريخ إصدار الباركود",entries:"عدد القيود",salary:"الراتب الأساسي",adv:"إجمالي السلف",abs:"أيام الغياب",ded:"خصم الغياب",net:"المجموع بعد الخصم",rec:"المستلم",pend:"المتبقي",details:"تفاصيل القيود",rowSalary:"الراتب",rowAdv:"السلفة",advDate:"تاريخ السلفة",rowAbs:"الغياب",rowDed:"خصم الغياب",rowNet:"الصافي",status:"الحالة",currency:currencyMap[d.currency||"AED"]||"د.إ"};
  var t=d.t||{},html='<h1>'+L.title+'</h1>'+(d.p?'<div style="text-align:center;margin:10px 0"><img src="'+escQ(d.p)+'" alt="'+(en?'Worker photo':'صورة العامل')+'" style="width:88px;height:88px;object-fit:cover;border-radius:50%;border:2px solid #cce9dd"></div>':'')+'<div class="share-employee" style="font-size:18px;font-weight:bold">'+escQ(d.n)+'</div><div class="share-meta"><span class="share-company">'+L.company+': '+escQ(d.c||"—")+'</span><br>'+L.issued+': '+escQ(d.d||"—")+'<br>'+L.entries+': '+d.r.length+'</div><div class="share-stats">'+[
   [L.salary,t.sal],[L.adv,t.adv],[L.abs,t.abs],[L.ded,t.ded],[L.net,t.net],[L.rec,t.rec],[L.pend,t.pend]
  ].map(function(x){return '<div class="share-stat"><small>'+x[0]+'</small><b>'+escQ(x[1]==null?0:x[1])+(x[0]===L.abs?"":" "+L.currency)+'</b></div>'}).join("")+'</div><h2>'+L.details+'</h2>';
  d.r.forEach(function(r){var status=r[7]||"—";if(String(status).indexOf("جزئي:")===0){var paid=String(status).split(":")[1]||"0";status=en?"Partially received: "+paid+" "+L.currency:"تم استلام جزء: "+paid+" "+L.currency}else if(en){if(status==="نعم")status="Yes";else if(status==="لا")status="No"}html+='<div class="share-entry"><b>'+escQ(r[0]||"—")+'</b><br>'+L.rowSalary+': '+escQ(r[1])+' '+L.currency+' · '+L.rowAdv+': '+escQ(r[2])+' '+L.currency+' · '+L.advDate+': '+escQ(r[3]||"—")+'<br>'+L.rowAbs+': '+escQ(r[4])+' · '+L.rowDed+': '+escQ(r[5])+' '+L.currency+' · '+L.rowNet+': '+escQ(r[6])+' '+L.currency+' · '+L.status+': '+escQ(status)+'</div>'});
  root.style.direction=en?"ltr":"rtl";root.querySelector("#sharedCardContent").innerHTML=html;root.querySelector("#sharedActions").style.display="flex";
 }
 root.querySelector("#sharedUnlockForm").onsubmit=function(e){
  e.preventDefault();var btn=root.querySelector("#sharedUnlock"),pass=root.querySelector("#sharedPass").value,err=root.querySelector("#sharedPassError");
  if(!pass){err.textContent=shareMsg("اكتب كلمة المرور أولًا.","Enter the password first.");return}
  if(packed.slice(0,2)==="e2"&&!/^[A-Za-z0-9]{4}$/.test(pass)){err.textContent=shareMsg("كلمة المرور لازم تكون 4 خانات من الحروف الإنجليزية أو الأرقام فقط.","Password must be exactly 4 English letters or digits.");return}
  btn.disabled=true;btn.textContent=shareMsg("جاري التحقق…","Verifying…");err.textContent="";
  decryptCard(pass).then(display).catch(function(e){err.textContent=e&&e.name==="OperationError"?shareMsg("كلمة المرور غير صحيحة. حاول مرة أخرى.","Incorrect password. Try again."):(e&&e.message?e.message:shareMsg("تعذر فك تشفير الباركود.","Could not decrypt the QR code."));btn.disabled=false;btn.textContent=shareMsg("فتح كشف الحساب","Open statement");root.querySelector("#sharedPass").value=""});
 };
 root.querySelector("#sharedPrint").onclick=function(){window.print()};
 root.querySelector("#sharedClose").onclick=function(){if(history.length>1)history.back();else root.querySelector("#sharedCardContent").textContent=shareMsg("يمكنك إغلاق علامة تبويب المتصفح للعودة.","You can close this browser tab to return.")};
}
renderSharedCard();
var params=new URLSearchParams(location.search),wid=params.get("worker");
if(wid){var worker=getWorker(wid);if(worker){var tryOpen=function(){var gate=document.getElementById("passwordGate");if(gate){setTimeout(tryOpen,250);return}askPassword(worker,function(){showWorker(worker)})};setTimeout(tryOpen,100)}else{setTimeout(function(){alert("لم يتم العثور على العامل في بيانات هذا المتصفح. افتح التطبيق من نفس الموبايل الذي يحتوي على بيانات الرواتب.")},700)}}
})();
