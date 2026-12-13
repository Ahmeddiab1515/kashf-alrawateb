/* Offline Arabic/English voice search powered by a locally cached Whisper model. */
(function () {
  "use strict";
  var MODEL_ID = "onnx-community/whisper-tiny";
  var TRANSFORMERS_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/+esm";
  var input, button, status, transcriber, recorder, stream, chunks = [], stopTimer = null, busy = false;

  var style = document.createElement("style");
  style.id = "offline-voice-search-styles";
  style.textContent = [
    "#t2 .employees-search{display:flex;align-items:center;gap:8px}",
    "#t2 .employees-search #employeesSearch{min-width:0;flex:1 1 auto}",
    "#t2 .voice-search-button{flex:0 0 42px;width:42px;height:42px;border:1px solid rgba(134,239,172,.58);border-radius:13px;background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.035));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#9be7b2;display:inline-flex;align-items:center;justify-content:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);cursor:pointer",
    "#t2 .voice-search-button:disabled{opacity:.55;cursor:wait}",
    "#t2 .voice-search-button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
    "#t2 .voice-search-button.is-recording{background:rgba(220,38,38,.18);border-color:rgba(248,113,113,.75);color:#fca5a5;animation:voicePulse 1.2s ease-in-out infinite}",
    "#t2 #voiceSearchStatus{display:flex;align-items:center;gap:8px;min-height:28px;width:max-content;max-width:100%;box-sizing:border-box;margin:7px 2px 0;padding:5px 11px;border:1px solid rgba(255,255,255,.13);border-radius:999px;background:rgba(255,255,255,.055);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:rgba(255,255,255,.82);font-size:11px;line-height:1.4;transition:background .2s,border-color .2s}",
    "#t2 #voiceSearchStatus.is-listening{border-color:rgba(248,113,113,.55);background:rgba(127,29,29,.22);color:#fecaca;font-weight:700}",
    "#t2 #voiceSearchStatus.is-listening:before{content:'';width:8px;height:8px;flex:0 0 8px;border-radius:50%;background:#fb5555;box-shadow:0 0 0 0 rgba(248,113,113,.55);animation:voiceDotPulse 1s ease-out infinite}",
    "#t2 #voiceSearchStatus.is-listening:after{content:'▂▅▇▅▂';letter-spacing:1px;color:#fca5a5;font-size:10px;animation:voiceWave .7s ease-in-out infinite alternate}",
    "@keyframes voicePulse{50%{box-shadow:0 0 0 5px rgba(220,38,38,.12)}}",
    "@keyframes voiceDotPulse{70%{box-shadow:0 0 0 6px rgba(248,113,113,0)}}",
    "@keyframes voiceWave{to{opacity:.45;transform:scaleY(.75)}}",
    "@media(prefers-reduced-motion:reduce){#t2 .voice-search-button.is-recording,#t2 #voiceSearchStatus.is-listening:before,#t2 #voiceSearchStatus.is-listening:after{animation:none}}"
  ].join("\n");
  document.head.appendChild(style);

  function setStatus(message, isError) {
    if (!status) return;
    status.textContent = message || "";
    status.classList.toggle("is-listening", !!message && message.indexOf("بيسمعك دلوقتي") !== -1);
    status.style.color = isError ? "#fca5a5" : "";
  }
  function setButton(recording, disabled) {
    if (!button) return;
    button.classList.toggle("is-recording", !!recording);
    button.disabled = !!disabled;
    button.setAttribute("aria-label", recording ? "إيقاف التسجيل الصوتي" : "البحث بالصوت دون إنترنت");
    button.title = recording ? "إيقاف التسجيل" : "البحث بالصوت";
    button.innerHTML = recording
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M9 21.5h6"/></svg>';
  }
  async function loadModel() {
    if (transcriber) return transcriber;
    if (!navigator.onLine) throw new Error("يلزم الاتصال بالإنترنت مرة واحدة لتنزيل نموذج الصوت أول مرة.");
    setStatus("جاري تجهيز محرك الصوت العربي والإنجليزي لأول مرة…");
    var library = await import(TRANSFORMERS_URL);
    if (library.env) {
      library.env.useBrowserCache = true;
      library.env.allowLocalModels = false;
      library.env.allowRemoteModels = true;
    }
    if (navigator.storage && navigator.storage.persist) {
      try { await navigator.storage.persist(); } catch (_) {}
    }
    transcriber = await library.pipeline("automatic-speech-recognition", MODEL_ID, {
      dtype: "q8",
      progress_callback: function (progress) {
        if (progress && progress.status === "progress" && Number.isFinite(progress.progress)) {
          setStatus("جاري تنزيل نموذج الصوت وحفظه على الجهاز… " + Math.round(progress.progress) + "%");
        } else if (progress && progress.status === "done") {
          setStatus("تم تجهيز ملفات البحث الصوتي.");
        }
      }
    });
    setStatus("محرك الصوت جاهز. يمكنك البحث دون إنترنت بعد اكتمال التنزيل.");
    return transcriber;
  }
  function resampleTo16k(buffer) {
    var source = buffer.getChannelData(0);
    var ratio = buffer.sampleRate / 16000;
    var length = Math.max(1, Math.floor(source.length / ratio));
    var output = new Float32Array(length);
    for (var i = 0; i < length; i++) {
      var position = i * ratio;
      var left = Math.floor(position);
      var right = Math.min(left + 1, source.length - 1);
      var weight = position - left;
      output[i] = source[left] * (1 - weight) + source[right] * weight;
    }
    return output;
  }
  async function transcribe(blob) {
    setStatus("جاري تحويل الصوت إلى نص والبحث…");
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("متصفحك لا يدعم معالجة الصوت المطلوبة.");
    var context = new AudioCtx();
    try {
      var decoded = await context.decodeAudioData(await blob.arrayBuffer());
      var audio = resampleTo16k(decoded);
      var result = await transcriber(audio, { chunk_length_s: 20, stride_length_s: 3 });
      var phrase = String(result && result.text || "").trim();
      if (!phrase) throw new Error("لم أتمكن من فهم الكلام. جرّب مرة أخرى بصوت أوضح.");
      input.value = phrase;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      setStatus("تم البحث عن: " + phrase);
    } finally {
      await context.close().catch(function () {});
    }
  }
  function releaseMicrophone() {
    if (stopTimer) clearTimeout(stopTimer);
    stopTimer = null;
    if (stream) stream.getTracks().forEach(function (track) { track.stop(); });
    stream = null;
  }
  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      throw new Error("التسجيل الصوتي غير مدعوم في هذا المتصفح. افتح التطبيق من Safari المحدث.");
    }
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
    chunks = [];
    var mime = "";
    if (MediaRecorder.isTypeSupported("audio/mp4")) mime = "audio/mp4";
    else if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) mime = "audio/webm;codecs=opus";
    recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    recorder.ondataavailable = function (event) { if (event.data && event.data.size) chunks.push(event.data); };
    recorder.onerror = function () { releaseMicrophone(); setButton(false, false); setStatus("حدث خطأ أثناء التسجيل.", true); };
    recorder.onstop = async function () {
      var blob = new Blob(chunks, { type: recorder.mimeType || "audio/mp4" });
      releaseMicrophone();
      setButton(false, true);
      try { await transcribe(blob); }
      catch (error) { setStatus(error.message || "تعذر التعرف على الصوت.", true); }
      finally { busy = false; setButton(false, false); }
    };
    recorder.start();
    setButton(true, false);
    setStatus("بيسمعك دلوقتي… اتكلم واضغط الميكروفون للإيقاف (حتى 8 ثوانٍ).");
    stopTimer = setTimeout(function () { if (recorder && recorder.state === "recording") recorder.stop(); }, 8000);
  }
  async function handleClick() {
    if (busy) return;
    if (recorder && recorder.state === "recording") { recorder.stop(); return; }
    busy = true;
    setButton(false, true);
    try {
      await loadModel();
      await startRecording();
      busy = false;
    } catch (error) {
      releaseMicrophone();
      busy = false;
      setButton(false, false);
      setStatus(error.message || "تعذر تشغيل البحث الصوتي.", true);
    }
  }
  function init() {
    input = document.getElementById("employeesSearch");
    var container = input && input.closest(".employees-search");
    if (!container || document.getElementById("employeesVoiceSearch")) return;
    button = document.createElement("button");
    button.type = "button";
    button.id = "employeesVoiceSearch";
    button.className = "voice-search-button";
    button.setAttribute("aria-label", "البحث بالصوت دون إنترنت");
    button.title = "البحث بالصوت";
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M9 21.5h6"/></svg>';
    status = document.createElement("small");
    status.id = "voiceSearchStatus";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    container.insertAdjacentElement("afterend", status);
    container.appendChild(button);
    button.addEventListener("click", handleClick);
    window.__offlineVoiceSearchReady = true;
    window.__offlineVoiceSearchModel = MODEL_ID;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && recorder && recorder.state === "recording") recorder.stop();
  });
})();
