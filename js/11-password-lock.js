
(function(){
  var cfg = S.cfg = S.cfg || {};
  var card = document.createElement("div");
  card.className = "card";
  card.innerHTML = '<h2>حماية التطبيق بكلمة مرور</h2><p class="note" data-help-text>اطلب كلمة المرور عند كل فتح للتطبيق على هذا الجهاز.</p><label id="pwLabel" for="pwEntry">كلمة المرور</label><input id="pwEntry" type="password" autocomplete="new-password" placeholder="اكتب كلمة مرور من ٦ أحرف على الأقل"><div class="row" style="gap:8px;margin-top:12px"><button type="button" id="pwSave">حفظ</button><button type="button" class="x" id="pwRemove">إلغاء كلمة المرور</button></div><p id="pwMsg" class="note" role="status"></p>';
  var settings = document.getElementById("t3");
  if(settings) settings.appendChild(card);
  var pwStage="new";
  var pwFirst="";
  var pwEntry=document.getElementById("pwEntry"),pwSave=document.getElementById("pwSave"),pwRemove=document.getElementById("pwRemove"),pwLabel=document.getElementById("pwLabel");
  function msg(t){document.getElementById("pwMsg").textContent=t;}
  function bytesToHex(a){return Array.from(new Uint8Array(a)).map(function(b){return b.toString(16).padStart(2,"0")}).join("");}
  function hexToBytes(h){var a=new Uint8Array(h.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a;}
  function derive(p,s){return crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:s,iterations:180000,hash:"SHA-256"},k,256)});}
  function check(p){if(!cfg.passHash)return Promise.resolve(true);return derive(p,hexToBytes(cfg.passSalt)).then(function(h){return bytesToHex(h)===cfg.passHash;});}
  function resetPw(){pwStage="new";pwFirst="";pwLabel.textContent="كلمة المرور";pwEntry.type="password";pwEntry.autocomplete="new-password";pwEntry.placeholder="اكتب كلمة مرور من ٦ أحرف على الأقل";pwEntry.value="";pwSave.textContent="حفظ";pwSave.style.display="";pwRemove.textContent="إلغاء كلمة المرور";pwRemove.style.display="";}
  pwSave.onclick=function(){
    var v=pwEntry.value;
    if(pwStage==="new"){
      if(v.length<6){msg("كلمة المرور لازم تكون ٦ أحرف على الأقل.");return;}
      pwFirst=v;pwStage="confirm";pwLabel.textContent="تأكيد كلمة المرور";pwEntry.value="";pwEntry.placeholder="اكتب كلمة المرور مرة ثانية للتأكيد";pwEntry.focus();pwSave.textContent="حفظ";msg("اكتب كلمة المرور مرة ثانية في نفس المربع، ثم اضغط حفظ التأكيد.");return;
    }
    if(pwStage==="confirm"){
      if(v!==pwFirst){pwEntry.value="";pwEntry.focus();msg("كلمة المرور غير متطابقة. حاول التأكيد مرة ثانية.");return;}
      var salt=crypto.getRandomValues(new Uint8Array(16));
      derive(v,salt).then(function(h){cfg.passSalt=bytesToHex(salt);cfg.passHash=bytesToHex(h);save();resetPw();msg("تم تأكيد كلمة المرور وحفظها بنجاح.");}).catch(function(){msg("تعذر إعداد الحماية على هذا المتصفح.");});
      return;
    }
    if(pwStage==="remove"){
      check(v).then(function(ok){
        if(!ok){pwEntry.value="";pwEntry.focus();msg("كلمة المرور القديمة غير صحيحة.");return;}
        var oldHash=cfg.passHash,oldSalt=cfg.passSalt;delete cfg.passHash;delete cfg.passSalt;try{localStorage.setItem(KEY,JSON.stringify(S));var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(!saved||!saved.cfg||saved.cfg.passHash||saved.cfg.passSalt)throw new Error("password removal was not persisted");resetPw();msg("تم إلغاء كلمة المرور بنجاح.");}catch(e){cfg.passHash=oldHash;cfg.passSalt=oldSalt;msg("تعذر حفظ إلغاء كلمة المرور. لم يتم إلغاء الحماية؛ حاول مرة أخرى.");}
      }).catch(function(){msg("تعذر إلغاء الحماية.");});
    }
  };
  pwRemove.onclick=function(){
    if(!cfg.passHash){msg("الحماية غير مفعّلة حاليًا.");return;}
    pwStage="remove";pwLabel.textContent="كلمة المرور القديمة";pwEntry.value="";pwEntry.autocomplete="current-password";pwEntry.placeholder="أدخل كلمة المرور القديمة";pwEntry.focus();pwSave.textContent="تأكيد إلغاء كلمة المرور";pwRemove.style.display="none";msg("أدخل كلمة المرور القديمة في نفس المربع، ثم اضغط تأكيد إلغاء كلمة المرور.");
  };
  if(cfg.passHash && !new URLSearchParams(location.search).has("card")){
    var privacyCurtain=document.createElement("div");
    privacyCurtain.id="appPrivacyCurtain";
    privacyCurtain.style.cssText="position:fixed;inset:0;z-index:2147483646;background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.10),transparent 46%),linear-gradient(145deg,#090a0c 0%,#242529 52%,#090a0c 100%);-webkit-backdrop-filter:blur(26px) saturate(140%);backdrop-filter:blur(26px) saturate(140%);";
    document.body.appendChild(privacyCurtain);
    var protectedBodyNodes=[];
    function protectBodyNode(node){
      if(!node || node===privacyCurtain || node.id==="passwordGate" || protectedBodyNodes.some(function(x){return x.node===node;}))return;
      protectedBodyNodes.push({node:node,inert:!!node.inert,ariaHidden:node.getAttribute("aria-hidden")});
      node.inert=true;
      node.setAttribute("aria-hidden","true");
    }
    Array.prototype.slice.call(document.body.children).forEach(protectBodyNode);
    if(document.activeElement && document.activeElement!==document.body && typeof document.activeElement.blur==="function")document.activeElement.blur();
    var privacyBodyObserver=new MutationObserver(function(records){
      records.forEach(function(record){Array.prototype.forEach.call(record.addedNodes,function(node){if(node.nodeType===1)protectBodyNode(node);});});
    });
    privacyBodyObserver.observe(document.body,{childList:true});
    function releaseProtectedBody(){
      privacyBodyObserver.disconnect();
      protectedBodyNodes.forEach(function(item){
        item.node.inert=item.inert;
        if(item.ariaHidden===null)item.node.removeAttribute("aria-hidden");
        else item.node.setAttribute("aria-hidden",item.ariaHidden);
      });
      protectedBodyNodes=[];
    }
    var gate=document.createElement("div");
    gate.id="passwordGate";
    gate.style.cssText="position:fixed;inset:0;z-index:2147483647;background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.10),transparent 46%),linear-gradient(145deg,#090a0c 0%,#242529 52%,#090a0c 100%);-webkit-backdrop-filter:blur(26px) saturate(140%);backdrop-filter:blur(26px) saturate(140%);display:none;align-items:center;justify-content:center;padding:22px;direction:rtl;font-family:Tahoma,Arial,sans-serif";
    gate.innerHTML='<form id="gateForm" style="width:min(100%,380px);box-sizing:border-box;background:linear-gradient(145deg,rgba(48,50,55,.78),rgba(18,19,22,.88));border:1px solid rgba(255,255,255,.18);border-radius:24px;padding:24px;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 55px rgba(0,0,0,.48);-webkit-backdrop-filter:blur(24px) saturate(145%);backdrop-filter:blur(24px) saturate(145%);text-align:center"><style>@keyframes lockAura{0%,100%{filter:drop-shadow(0 0 5px rgba(255,255,255,.18));transform:translateY(0) scale(1)}50%{filter:drop-shadow(0 0 16px rgba(255,255,255,.42));transform:translateY(-4px) scale(1.07)}}@keyframes lockOrbit{to{transform:rotate(360deg)}}@keyframes lockPulse{0%,100%{opacity:.35;transform:scale(.88)}50%{opacity:1;transform:scale(1.12)}}@keyframes lockOpen{0%,100%{transform:rotate(0)}45%,75%{transform:rotate(-24deg)}}.lock-mark{width:82px;height:82px;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;position:relative;border:1px solid rgba(255,255,255,.25);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.12),rgba(255,255,255,.025) 68%,transparent 72%);animation:lockAura 2.5s ease-in-out infinite;cursor:pointer;outline:none}.lock-mark:before,.lock-mark:after{content:"";position:absolute;inset:4px;border:1px dashed rgba(255,255,255,.42);border-radius:50%;animation:lockOrbit 8s linear infinite}.lock-mark:after{inset:-5px;border-color:rgba(255,255,255,.24);animation-direction:reverse;animation-duration:12s}.lock-mark svg{width:61px;height:61px;overflow:visible;position:relative;z-index:1}.lock-mark .shackle{transform-origin:32px 28px;animation:lockOpen 3s ease-in-out infinite}.lock-mark .spark{animation:lockPulse 1.6s ease-in-out infinite;transform-origin:center}.lock-mark.is-active .shackle{animation:lockOpen .75s ease-in-out 2}.lock-mark:focus-visible{box-shadow:0 0 0 3px #fff8}</style><button type="button" class="lock-mark" id="lockMark" aria-label="حرّك رمز القفل"><svg viewBox="0 0 64 64" fill="none"><circle class="spark" cx="9" cy="15" r="2.5" fill="#f8fafc"/><circle class="spark" cx="55" cy="48" r="2" fill="#cbd5e1"/><path d="M19 29V21a13 13 0 0 1 26 0v8" stroke="#e5e7eb" stroke-width="5" stroke-linecap="round" class="shackle"/><rect x="12" y="27" width="40" height="30" rx="8" fill="#55585f" stroke="#f1f5f9" stroke-width="2.5"/><path d="M32 36a4.5 4.5 0 0 0-2.5 8.2V49h5v-4.8A4.5 4.5 0 0 0 32 36Z" fill="#ffffff"/><path d="M18 32h28" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.5" stroke-linecap="round"/></svg></button><h2 style="margin:0 0 8px;color:#ffffff">كشف الرواتب</h2><p style="margin:0 0 16px;color:rgba(255,255,255,.82)">أدخل كلمة المرور لفتح التطبيق</p><input id="gatePass" type="password" autocomplete="current-password" placeholder="كلمة المرور" required style="box-sizing:border-box;width:100%;padding:14px;border:1px solid rgba(255,255,255,.24);border-radius:14px;font-size:18px;background:rgba(255,255,255,.075);color:#ffffff;outline:none;box-shadow:inset 0 1px 5px rgba(0,0,0,.22);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)"><button type="submit" style="width:100%;margin-top:12px;padding:13px;border:1px solid rgba(255,255,255,.24);border-radius:14px;background:linear-gradient(135deg,rgba(255,255,255,.20),rgba(255,255,255,.08));color:#ffffff;font-size:16px;font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 8px 20px rgba(0,0,0,.22);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)">دخول</button><p id="gateMsg" role="alert" style="color:#ffffff"></p></form>';
    document.body.appendChild(gate);
    window.addEventListener("salarySplashFinished",function(){gate.style.display="flex";},{once:true});
    var lockMark=document.getElementById("lockMark");if(lockMark)lockMark.onclick=function(){lockMark.classList.remove("is-active");void lockMark.offsetWidth;lockMark.classList.add("is-active");setTimeout(function(){lockMark.classList.remove("is-active")},1600)};
    document.getElementById("gateForm").onsubmit=function(e){e.preventDefault();var p=document.getElementById("gatePass").value;check(p).then(function(ok){if(ok){gate.remove();privacyCurtain.remove();releaseProtectedBody();}else{document.getElementById("gateMsg").textContent="كلمة المرور غير صحيحة.";document.getElementById("gatePass").value="";document.getElementById("gatePass").focus();}}).catch(function(){document.getElementById("gateMsg").textContent="تعذر التحقق من كلمة المرور على هذا المتصفح.";});};
    setTimeout(function(){var p=document.getElementById("gatePass");if(p)p.focus();},100);
  }
})();
