(function(){
  "use strict";
  var oldCard=document.getElementById("passwordSettingsCard");
  if(!oldCard||typeof S==="undefined"||typeof save!=="function")return;
  oldCard.remove();
  var cfg=S.cfg=S.cfg||{};
  var card=document.createElement("div");
  card.className="card";
  card.id="passwordSettingsCard";
  card.innerHTML=
    '<h2>كلمة مرور التطبيق</h2>'+
    '<p class="note">استخدم الأربع خانات نفسها لإدخال كلمة المرور الحالية، وتغييرها، وتأكيدها، أو إلغاء الحماية.</p>'+
    '<div class="pw-setting-group"><label id="pwSharedStageLabel">كلمة المرور الحالية</label><div class="pw-digits" id="pwSharedDigits" dir="ltr" aria-label="كلمة المرور الحالية"></div></div>'+
    '<div class="pw-setting-actions"><button type="button" id="pwSharedPrimary">متابعة تغيير كلمة المرور</button><button type="button" class="x" id="pwSharedCancel">إلغاء الحماية</button></div>'+
    '<p id="pwSharedMsg" class="note" role="status" aria-live="polite"></p>';
  var settings=document.getElementById("t3");
  if(!settings)return;
  settings.appendChild(card);
  var digitStyle=document.getElementById("pwSharedDigitClarityStyle");
  if(!digitStyle){
    digitStyle=document.createElement("style");
    digitStyle.id="pwSharedDigitClarityStyle";
    digitStyle.textContent=
      '#passwordSettingsCard #pwSharedDigits input{font-family:Arial,Helvetica,sans-serif!important;font-size:26px!important;font-weight:700!important;font-style:normal!important;font-variant:normal!important;font-feature-settings:normal!important;line-height:48px!important;letter-spacing:0!important;text-align:center!important;text-shadow:none!important;-webkit-text-fill-color:#fff!important;color:#fff!important;transform:none!important;animation:none!important;-webkit-appearance:none!important;appearance:none!important;box-sizing:border-box!important;-webkit-font-smoothing:antialiased!important;text-rendering:geometricPrecision!important;}'+
      '#pwSharedDigits input::first-letter{text-shadow:none!important;}'+
      '#pwSharedDigits{font-variant-numeric:lining-nums tabular-nums!important;}';
    document.head.appendChild(digitStyle);
  }
  var fields=[],wrap=document.getElementById("pwSharedDigits"),label=document.getElementById("pwSharedStageLabel");
  var primary=document.getElementById("pwSharedPrimary"),cancel=document.getElementById("pwSharedCancel"),msg=document.getElementById("pwSharedMsg");
  var stage=cfg.passHash?"current":"new",pending="";
  function say(t){msg.textContent=t;}
  function read(){return fields.map(function(f){return f.value;}).join("");}
  function clear(){fields.forEach(function(f){f.value="";});}
  function focusFirst(){if(fields[0])fields[0].focus();}
  function setStage(next,note){
    stage=next;clear();
    label.textContent=next==="current"?"كلمة المرور الحالية":next==="new"?"كلمة المرور الجديدة (٤ أرقام)":"تأكيد كلمة المرور الجديدة";
    label.setAttribute("for","pwSharedDigits");
    wrap.setAttribute("aria-label",label.textContent);
    primary.textContent=next==="current"?"متابعة تغيير كلمة المرور":next==="new"?"تأكيد كلمة المرور الجديدة":"حفظ كلمة المرور";
    cancel.style.display=next==="current"&&!!cfg.passHash?"":"none";
    say(note|| (next==="current"?"أدخل كلمة المرور الحالية لتغييرها أو إلغاء الحماية.":next==="new"?"أدخل كلمة مرور جديدة من ٤ أرقام.":"أعد إدخال كلمة المرور الجديدة للتأكيد."));
    focusFirst();
  }
  for(var i=0;i<4;i++){
    var f=document.createElement("input");
    f.type="text";f.inputMode="numeric";f.autocomplete="off";f.maxLength=1;f.pattern="[0-9]*";
    f.setAttribute("aria-label","الرقم "+(i+1));
    f.addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(-1);if(this.value&&this.nextElementSibling)this.nextElementSibling.focus();});
    f.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!this.value&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowLeft"&&this.previousElementSibling)this.previousElementSibling.focus();if(e.key==="ArrowRight"&&this.nextElementSibling)this.nextElementSibling.focus();if(e.key==="Enter")primary.click();});
    f.addEventListener("paste",function(e){var t=(e.clipboardData||window.clipboardData).getData("text").replace(/\D/g,"").slice(0,4);if(!t)return;e.preventDefault();fields.forEach(function(x,n){x.value=t[n]||"";});fields[Math.min(t.length,3)].focus();});
    wrap.appendChild(f);fields.push(f);
  }
  function bytesToHex(a){return Array.from(new Uint8Array(a)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");}
  function hexToBytes(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a;}
  function derive(p,s){return crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:s,iterations:180000,hash:"SHA-256"},k,256)});}
  function currentCfg(){cfg=S.cfg=S.cfg||{};return cfg;}
  function check(p){var live=currentCfg();if(!live.passHash||!live.passSalt)return Promise.resolve(false);return derive(p,hexToBytes(live.passSalt)).then(function(h){return bytesToHex(h)===live.passHash;});}
  function verifyCurrent(value,callback){check(value).then(function(ok){if(ok)callback();else{say("كلمة المرور الحالية غير صحيحة.");clear();focusFirst();}}).catch(function(){say("تعذر التحقق من كلمة المرور على هذا المتصفح.");});}
  primary.onclick=function(){
    var value=read();
    if(!/^\d{4}$/.test(value)){say("أدخل ٤ أرقام في الخانات.");focusFirst();return;}
    if(stage==="current"){
      verifyCurrent(value,function(){pending="";setStage("new","تم التحقق. أدخل كلمة المرور الجديدة من ٤ أرقام.");});
      return;
    }
    if(stage==="new"){
      pending=value;setStage("confirm","أعد إدخال كلمة المرور الجديدة في نفس الأربع خانات للتأكيد.");return;
    }
    if(stage==="confirm"){
      if(value!==pending){pending="";setStage("new","كلمتا المرور غير متطابقتين. ابدأ إدخال كلمة المرور الجديدة مرة أخرى.");return;}
      var salt=crypto.getRandomValues(new Uint8Array(16));
      derive(pending,salt).then(function(hash){
        var previous={passHash:cfg.passHash,passSalt:cfg.passSalt,passOtpV1:cfg.passOtpV1,passLength:cfg.passLength};
        cfg.passSalt=bytesToHex(salt);cfg.passHash=bytesToHex(hash);cfg.passOtpV1=true;cfg.passLength=4;
        if(!save()){restore(previous);say("تعذر حفظ كلمة المرور. لم يتم اعتماد التغيير.");return;}
        var stored=JSON.parse(localStorage.getItem(KEY)||"null");
        if(!stored||!stored.cfg||stored.cfg.passHash!==cfg.passHash||stored.cfg.passSalt!==cfg.passSalt){restore(previous);say("تعذر التأكد من حفظ كلمة المرور. حاول مرة أخرى.");return;}
        pending="";setStage("current","تم تغيير كلمة المرور بنجاح. أدخلها مرة أخرى إذا أردت تغييرها أو إلغاء الحماية.");
      }).catch(function(){say("تعذر إنشاء كلمة المرور على هذا المتصفح.");});
    }
  };
  function restore(old){cfg=S.cfg=S.cfg||{};["passHash","passSalt","passOtpV1","passLength"].forEach(function(k){if(old[k]===undefined)delete cfg[k];else cfg[k]=old[k];});}
  cancel.addEventListener("click",function(e){
    e.preventDefault();
    e.stopPropagation();
    var live=currentCfg();
    if(stage!=="current"||!live.passHash){say("أدخل كلمة المرور الحالية أولًا.");return;}
    var value=read();
    if(!/^\d{4}$/.test(value)){say("أدخل كلمة المرور الحالية المكوّنة من ٤ أرقام.");focusFirst();return;}
    say("جارٍ التحقق من كلمة المرور وإلغاء الحماية...");
    check(value).then(function(ok){
      if(!ok){say("كلمة المرور الحالية غير صحيحة.");clear();focusFirst();return;}
      var previous={passHash:live.passHash,passSalt:live.passSalt,passOtpV1:live.passOtpV1,passLength:live.passLength};
      delete live.passHash;delete live.passSalt;delete live.passOtpV1;delete live.passLength;
      var saved=save();
      var stored=JSON.parse(localStorage.getItem(KEY)||"null");
      if(saved===false||!stored||!stored.cfg||stored.cfg.passHash||stored.cfg.passSalt){
        restore(previous);
        save();
        say("تعذر إلغاء الحماية وحفظ التغيير. لم يتم إلغاء كلمة المرور.");
        return;
      }
      pending="";
      setStage("new","تم إلغاء حماية التطبيق بنجاح. لم تعد كلمة المرور مطلوبة عند فتح التطبيق.");
    }).catch(function(){
      say("تعذر التحقق أو حفظ الإلغاء على هذا المتصفح. لم يتم تغيير كلمة المرور.");
    });
  });
  setStage(stage);
})();