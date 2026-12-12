(function(){
  "use strict";
  var cfg = S.cfg = S.cfg || {};
  var settings = document.getElementById("t3");
  var card = document.createElement("div");
  card.className = "card";
  card.id = "passwordSettingsCard";
  card.innerHTML =
    '<h2>كلمة مرور التطبيق</h2>' +
    '<p class="note" data-help-text>كلمة مرور من ٦ أرقام لفتح التطبيق. يمكنك تغييرها من هنا في أي وقت.</p>' +
    '<div id="pwCurrentWrap"><label for="pwCurrent">كلمة المرور الحالية</label><input id="pwCurrent" type="password" inputmode="numeric" autocomplete="current-password" maxlength="64" placeholder="أدخل كلمة المرور الحالية"></div>' +
    '<div class="pw-setting-group"><label>كلمة المرور الجديدة (٦ أرقام)</label><div class="pw-digits" id="pwNewDigits" dir="ltr" aria-label="كلمة المرور الجديدة"></div></div>' +
    '<div class="pw-setting-group"><label>تأكيد كلمة المرور الجديدة</label><div class="pw-digits" id="pwConfirmDigits" dir="ltr" aria-label="تأكيد كلمة المرور الجديدة"></div></div>' +
    '<div class="pw-setting-actions"><button type="button" id="pwSave">حفظ كلمة المرور</button><button type="button" class="x" id="pwRemove">إلغاء الحماية</button></div>' +
    '<p id="pwMsg" class="note" role="status" aria-live="polite"></p>';
  if(settings) settings.appendChild(card);

  function bytesToHex(a){return Array.from(new Uint8Array(a)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");}
  function hexToBytes(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a;}
  function derive(p,s){return crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:s,iterations:180000,hash:"SHA-256"},k,256)});}
  function check(p){if(!cfg.passHash)return Promise.resolve(true);return derive(p,hexToBytes(cfg.passSalt)).then(function(h){return bytesToHex(h)===cfg.passHash;});}
  function message(t){var el=document.getElementById("pwMsg");if(el)el.textContent=t;}
  function makeDigits(id){
    var wrap=document.getElementById(id),fields=[];
    for(var i=0;i<6;i++){
      var input=document.createElement("input");
      input.type="text";input.inputMode="numeric";input.autocomplete="one-time-code";
      input.maxLength=1;input.pattern="[0-9]*";input.setAttribute("aria-label","الرقم "+(i+1));
      input.addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(-1);if(this.value&&this.nextElementSibling)this.nextElementSibling.focus();});
      input.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!this.value&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowLeft"&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowRight"&&this.nextElementSibling)this.nextElementSibling.focus();});
      input.addEventListener("paste",function(e){var text=(e.clipboardData||window.clipboardData).getData("text").replace(/\D/g,"").slice(0,6);if(!text)return;e.preventDefault();fields.forEach(function(f,n){f.value=text[n]||"";});fields[Math.min(text.length,5)].focus();});
      wrap.appendChild(input);fields.push(input);
    }
    return fields;
  }
  var newDigits=makeDigits("pwNewDigits"),confirmDigits=makeDigits("pwConfirmDigits");
  function readDigits(a){return a.map(function(x){return x.value;}).join("");}
  function clearDigits(a){a.forEach(function(x){x.value="";});}
  function focusFirst(a){if(a[0])a[0].focus();}
  var current=document.getElementById("pwCurrent"),currentWrap=document.getElementById("pwCurrentWrap");
  var saveButton=document.getElementById("pwSave"),removeButton=document.getElementById("pwRemove");
  function refreshSettings(){
    if(currentWrap)currentWrap.style.display=cfg.passHash?"":"none";
    if(removeButton)removeButton.style.display=cfg.passHash?"":"none";
    if(current)current.value="";
    clearDigits(newDigits);clearDigits(confirmDigits);
    message(cfg.passHash?"أدخل كلمة المرور الحالية، ثم اختر كلمة مرور جديدة من ٦ أرقام.":"أنشئ كلمة مرور جديدة من ٦ أرقام لحماية التطبيق.");
  }
  saveButton.onclick=function(){
    var old=current?current.value:"",next=readDigits(newDigits),confirm=readDigits(confirmDigits);
    if(!/^\d{6}$/.test(next)){message("كلمة المرور الجديدة يجب أن تكون ٦ أرقام بالضبط.");focusFirst(newDigits);return;}
    if(next!==confirm){message("تأكيد كلمة المرور غير مطابق.");clearDigits(confirmDigits);focusFirst(confirmDigits);return;}
    var verify=cfg.passHash?check(old):Promise.resolve(true);
    verify.then(function(ok){
      if(!ok){message("كلمة المرور الحالية غير صحيحة.");if(current){current.value="";current.focus();}return;}
      var salt=crypto.getRandomValues(new Uint8Array(16));
      return derive(next,salt).then(function(hash){
        var previousHash=cfg.passHash,previousSalt=cfg.passSalt,previousOtp=cfg.passOtpV1;
        cfg.passSalt=bytesToHex(salt);cfg.passHash=bytesToHex(hash);cfg.passOtpV1=true;
        try{
          save();
          var persisted=JSON.parse(localStorage.getItem(KEY)||"null");
          if(!persisted||!persisted.cfg||persisted.cfg.passHash!==cfg.passHash||persisted.cfg.passSalt!==cfg.passSalt)throw new Error("password not persisted");
          refreshSettings();message("تم حفظ كلمة المرور الجديدة بنجاح.");
        }catch(e){if(previousHash)cfg.passHash=previousHash;else delete cfg.passHash;if(previousSalt)cfg.passSalt=previousSalt;else delete cfg.passSalt;if(previousOtp===undefined)delete cfg.passOtpV1;else cfg.passOtpV1=previousOtp;message("تعذر حفظ كلمة المرور. لم يتم تغييرها؛ حاول مرة أخرى.");}
      });
    }).catch(function(){message("تعذر التحقق أو حفظ كلمة المرور على هذا المتصفح.");});
  };
  removeButton.onclick=function(){
    if(!cfg.passHash){message("الحماية غير مفعّلة حاليًا.");return;}
    var old=current.value;
    if(!old){message("أدخل كلمة المرور الحالية أولًا.");current.focus();return;}
    check(old).then(function(ok){
      if(!ok){message("كلمة المرور الحالية غير صحيحة.");current.value="";current.focus();return;}
      var oldHash=cfg.passHash,oldSalt=cfg.passSalt,oldOtp=cfg.passOtpV1;
      delete cfg.passHash;delete cfg.passSalt;delete cfg.passOtpV1;
      try{
        localStorage.setItem(KEY,JSON.stringify(S));
        var persisted=JSON.parse(localStorage.getItem(KEY)||"null");
        if(!persisted||!persisted.cfg||persisted.cfg.passHash||persisted.cfg.passSalt)throw new Error("password removal was not persisted");
        refreshSettings();message("تم إلغاء حماية التطبيق بنجاح.");
      }catch(e){cfg.passHash=oldHash;cfg.passSalt=oldSalt;if(oldOtp!==undefined)cfg.passOtpV1=oldOtp;message("تعذر إلغاء الحماية. لم يتم تغييرها.");}
    }).catch(function(){message("تعذر التحقق من كلمة المرور الحالية.");});
  };
  refreshSettings();

  if(cfg.passHash && !new URLSearchParams(location.search).has("card")){
    var privacyCurtain=document.createElement("div");
    privacyCurtain.id="appPrivacyCurtain";
    privacyCurtain.style.cssText="position:fixed;inset:0;z-index:2147483646;background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.10),transparent 46%),linear-gradient(145deg,#090a0c 0%,#242529 52%,#090a0c 100%);-webkit-backdrop-filter:blur(26px) saturate(140%);backdrop-filter:blur(26px) saturate(140%);";
    document.body.appendChild(privacyCurtain);
    var protectedBodyNodes=[];
    function protectBodyNode(node){
      if(!node||node===privacyCurtain||node.id==="passwordGate"||protectedBodyNodes.some(function(x){return x.node===node;}))return;
      protectedBodyNodes.push({node:node,inert:!!node.inert,ariaHidden:node.getAttribute("aria-hidden")});
      node.inert=true;node.setAttribute("aria-hidden","true");
    }
    Array.prototype.slice.call(document.body.children).forEach(protectBodyNode);
    if(document.activeElement&&document.activeElement!==document.body&&typeof document.activeElement.blur==="function")document.activeElement.blur();
    var privacyBodyObserver=new MutationObserver(function(records){records.forEach(function(record){record.addedNodes.forEach(function(node){if(node.nodeType===1)protectBodyNode(node);});});});
    privacyBodyObserver.observe(document.body,{childList:true});
    function releaseProtectedBody(){
      privacyBodyObserver.disconnect();
      protectedBodyNodes.forEach(function(item){item.node.inert=item.inert;if(item.ariaHidden===null)item.node.removeAttribute("aria-hidden");else item.node.setAttribute("aria-hidden",item.ariaHidden);});
      protectedBodyNodes=[];
    }
    var gate=document.createElement("div");gate.id="passwordGate";
    gate.style.cssText="position:fixed;inset:0;z-index:2147483647;background:radial-gradient(ellipse at 50% 38%,rgba(45,212,191,.12),transparent 48%),linear-gradient(145deg,#090d0e 0%,#172324 52%,#090a0c 100%);-webkit-backdrop-filter:blur(26px) saturate(140%);backdrop-filter:blur(26px) saturate(140%);display:none;align-items:center;justify-content:center;padding:22px;direction:rtl;font-family:Tahoma,Arial,sans-serif";
    gate.innerHTML='<form id="gateForm" autocomplete="off"><div class="otp-lock" id="lockMark" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M19 29V21a13 13 0 0 1 26 0v8" stroke="#d1fae5" stroke-width="5" stroke-linecap="round" class="shackle"/><rect x="12" y="27" width="40" height="30" rx="8" fill="#164e45" stroke="#99f6e4" stroke-width="2.5"/><path d="M32 36a4.5 4.5 0 0 0-2.5 8.2V49h5v-4.8A4.5 4.5 0 0 0 32 36Z" fill="#ecfdf5"/></svg></div><h2>كشف الرواتب</h2><p class="otp-subtitle">أدخل كلمة المرور المكوّنة من ٦ أرقام</p><div class="otp-digits" id="gateDigits" dir="ltr"></div><button type="submit" class="otp-verify">تحقق</button><p id="gateMsg" role="alert" aria-live="assertive"></p><button type="button" id="legacyToggle" class="otp-legacy-toggle">استخدام كلمة المرور السابقة</button><div id="legacyWrap" hidden><input id="legacyPass" type="password" autocomplete="current-password" placeholder="كلمة المرور السابقة"><button type="button" id="legacyVerify" class="otp-verify">دخول</button></div><div class="otp-verified" id="otpVerified" hidden>✓ VERIFIED</div></form>';
    document.body.appendChild(gate);
    var gateFields=[],gateDigits=document.getElementById("gateDigits");
    for(var gi=0;gi<6;gi++){
      var field=document.createElement("input");field.type="text";field.inputMode="numeric";field.autocomplete=gi===0?"one-time-code":"off";field.maxLength=1;field.pattern="[0-9]*";field.setAttribute("aria-label","الرقم "+(gi+1));
      field.addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(-1);if(this.value&&this.nextElementSibling)this.nextElementSibling.focus();});
      field.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!this.value&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowLeft"&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowRight"&&this.nextElementSibling)this.nextElementSibling.focus();});
      field.addEventListener("paste",function(e){var t=(e.clipboardData||window.clipboardData).getData("text").replace(/\D/g,"").slice(0,6);if(!t)return;e.preventDefault();gateFields.forEach(function(f,n){f.value=t[n]||"";});gateFields[Math.min(t.length,5)].focus();});
      gateDigits.appendChild(field);gateFields.push(field);
    }
    var gateForm=document.getElementById("gateForm"),gateMsg=document.getElementById("gateMsg"),gateLegacy=document.getElementById("legacyPass");
    function gateValue(){return gateFields.map(function(f){return f.value;}).join("");}
    function wrong(){
      gateForm.classList.remove("otp-wrong");void gateForm.offsetWidth;gateForm.classList.add("otp-wrong");
      gateFields.forEach(function(f){f.value="";});gateFields[0].focus();gateMsg.textContent="كلمة المرور غير صحيحة.";
    }
    function unlock(){
      gateForm.classList.add("otp-success");
      document.getElementById("otpVerified").hidden=false;
      setTimeout(function(){gate.remove();privacyCurtain.remove();releaseProtectedBody();},850);
    }
    function verifyPassword(p){
      check(p).then(function(ok){if(ok){if(/^\\d{6}$/.test(p)&&!cfg.passOtpV1){cfg.passOtpV1=true;save();legacyToggle.style.display="none";}unlock();}else wrong();}).catch(function(){gateMsg.textContent="تعذر التحقق من كلمة المرور على هذا المتصفح.";});
    }
    gateForm.onsubmit=function(e){e.preventDefault();var p=gateValue();if(!/^\d{6}$/.test(p)){gateMsg.textContent="أدخل الأرقام الستة كاملة.";return;}verifyPassword(p);};
    var legacyToggle=document.getElementById("legacyToggle");if(cfg.passOtpV1)legacyToggle.style.display="none";
    legacyToggle.onclick=function(){var w=document.getElementById("legacyWrap");w.hidden=!w.hidden;if(!w.hidden)gateLegacy.focus();};
    document.getElementById("legacyVerify").onclick=function(){if(!gateLegacy.value){gateMsg.textContent="أدخل كلمة المرور السابقة.";return;}verifyPassword(gateLegacy.value);};
    gateLegacy.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();document.getElementById("legacyVerify").click();}});
    window.addEventListener("salarySplashFinished",function(){gate.style.display="flex";setTimeout(function(){if(gateFields[0])gateFields[0].focus();},80);},{once:true});
  }
})();