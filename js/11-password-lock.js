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
    gate.style.cssText="position:fixed;inset:0;z-index:2147483647;display:none;align-items:center;justify-content:center;padding:24px 16px;direction:ltr;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#f2f5fb;background:radial-gradient(520px 360px at 78% 8%,rgba(242,176,30,.22),transparent 70%),radial-gradient(700px 500px at 10% 90%,rgba(130,136,148,.32),transparent 70%),#0c0d0f";
    gate.innerHTML='<main class="card" id="otpCard"><svg class="lock" id="lock" viewBox="0 0 48 58" role="img" aria-label="Lock"><g class="shackle"><path d="M14 27V18a10 10 0 0 1 20 0v9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></g><rect x="6" y="26" width="36" height="28" rx="8" fill="rgba(255,255,255,.1)" stroke="currentColor" stroke-width="2.5"/><rect x="8" y="28" width="32" height="10" rx="5" fill="rgba(255,255,255,.14)"/><circle class="key" cx="24" cy="39" r="3.6" fill="currentColor"/><rect class="key" x="22.6" y="41" width="2.8" height="7" rx="1.4" fill="currentColor"/></svg><div class="row" id="row" role="group" aria-label="6-digit code"></div><p class="msg" id="msg" role="alert"></p><button id="verify" disabled>Verify</button><div class="stamp" id="stamp">✓ VERIFIED</div><p class="resend" id="resend">Resend code in 0:20</p><button type="button" id="legacyToggle" class="legacy-toggle">Use previous password</button><div id="legacyWrap" hidden><input id="legacyPass" type="password" autocomplete="current-password" placeholder="Previous password"><button type="button" id="legacyVerify">Continue</button></div></main>';
    document.body.appendChild(gate);
    var card=document.getElementById("otpCard"),row=document.getElementById("row"),msg=document.getElementById("msg"),btn=document.getElementById("verify"),stamp=document.getElementById("stamp"),resend=document.getElementById("resend"),lock=document.getElementById("lock");
    var boxes=[],busy=false,reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    for(var i=0;i<6;i++){
      var b=document.createElement("input");b.className="box";b.maxLength=1;b.inputMode="numeric";b.autocomplete=i?"off":"one-time-code";b.setAttribute("aria-label","Digit "+(i+1));row.appendChild(b);boxes.push(b);
      (function(b,i){
        b.addEventListener("input",function(){b.value=b.value.replace(/\D/g,"").slice(-1);if(b.value){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");if(i<5)boxes[i+1].focus();}update();});
        b.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!b.value&&i>0){boxes[i-1].value="";boxes[i-1].focus();update();}if(e.key==="ArrowLeft"&&i>0)boxes[i-1].focus();if(e.key==="ArrowRight"&&i<5)boxes[i+1].focus();if(e.key==="Enter")submit();});
        b.addEventListener("paste",function(e){var t=(e.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);if(!t)return;e.preventDefault();for(var k=0;k<6;k++)boxes[k].value=t[k]||"";boxes[Math.min(t.length,5)].focus();update();});
      })(b,i);
    }
    function code(){return boxes.map(function(b){return b.value;}).join("");}
    function update(){lock.style.setProperty("--p",code().length/6);lock.classList.toggle("typing",code().length>0);if(busy)return;msg.textContent="";card.classList.remove("bad");btn.disabled=code().length!==6;}
    function unlock(){card.classList.add("good");lock.classList.add("open","good");boxes.forEach(function(b,i){setTimeout(function(){b.classList.add("ok");b.readOnly=true;},reduce?0:i*70);});setTimeout(function(){stamp.classList.add("show");btn.textContent="Verified";},reduce?0:500);setTimeout(function(){gate.remove();privacyCurtain.remove();releaseProtectedBody();},reduce?700:1350);}
    function verifyValue(value){check(value).then(function(ok){if(ok){if(/^\d{6}$/.test(value)&&!cfg.passOtpV1){cfg.passOtpV1=true;save();}unlock();}else if(/^\d{6}$/.test(value)){busy=false;fail();}else{busy=false;var legacyMsg=document.getElementById("msg");legacyMsg.textContent="Wrong password. Try again.";var legacy=document.getElementById("legacyPass");if(legacy){legacy.value="";legacy.focus();}}}).catch(function(){busy=false;msg.textContent="Unable to verify the password on this browser.";btn.disabled=false;});}
    btn.addEventListener("click",submit);
    function submit(){if(busy||code().length!==6)return;busy=true;btn.disabled=true;boxes.forEach(function(b){b.blur();});verifyValue(code());}
    function fail(){
      card.classList.add("bad","shake");lock.classList.add("bad");var step=reduce?0:110;
      boxes.forEach(function(b,i){setTimeout(function(){var r=b.getBoundingClientRect(),d=b.value;if(!reduce){var f=document.createElement("div");f.className="digit";f.textContent=d;f.style.left=r.left+r.width/2-6+"px";f.style.top=r.top+"px";document.body.appendChild(f);var dx=(Math.random()-.5)*90,rot=(Math.random()-.5)*540;f.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate("+dx+"px,170px) rotate("+rot+"deg)",opacity:0}],{duration:900,easing:"cubic-bezier(.4,0,1,1)"}).onfinish=function(){f.remove();};b.animate([{transform:"rotate(0)"},{transform:"rotate(-24deg) translateY(4px)"}],{duration:260,easing:"ease-in",fill:"forwards"});}b.classList.add("fallen");},i*step);});
      setTimeout(function(){card.classList.remove("shake");},520);
      setTimeout(function(){msg.textContent="Wrong code. Try again.";boxes.forEach(function(b){b.getAnimations().forEach(function(a){a.cancel();});b.value="";b.classList.remove("fallen");});busy=false;lock.classList.remove("bad","typing");lock.style.setProperty("--p",0);boxes[0].focus();btn.disabled=true;},reduce?300:6*step+1300);
    }
    lock.addEventListener("click",function(){lock.classList.remove("wig");void lock.getBoundingClientRect();lock.classList.add("wig");});
    var seconds=19;var resendTimer=setInterval(function(){if(!document.body.contains(gate)){clearInterval(resendTimer);return;}if(seconds>0)seconds--;resend.textContent=seconds>0?"Resend code in 0:"+String(seconds).padStart(2,"0"):"Resend code";},1000);
    var legacyToggle=document.getElementById("legacyToggle"),legacyWrap=document.getElementById("legacyWrap"),legacyPass=document.getElementById("legacyPass");
    if(cfg.passOtpV1)legacyToggle.style.display="none";
    legacyToggle.onclick=function(){legacyWrap.hidden=!legacyWrap.hidden;if(!legacyWrap.hidden)legacyPass.focus();};
    document.getElementById("legacyVerify").onclick=function(){if(!legacyPass.value){msg.textContent="Enter your previous password.";return;}busy=true;verifyValue(legacyPass.value);};
    legacyPass.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();document.getElementById("legacyVerify").click();}});
    window.addEventListener("salarySplashFinished",function(){gate.style.display="flex";boxes[0].focus();},{once:true});
  }
})();