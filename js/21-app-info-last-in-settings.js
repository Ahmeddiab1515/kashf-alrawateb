/* Keep the App Information card as the final item in Settings. */
(function(){
  "use strict";
  function moveAppInfoToEnd(){
    var settings=document.getElementById("t3");
    var card=document.getElementById("appInfoCard");
    if(settings && card && card.parentElement===settings && settings.lastElementChild!==card){
      settings.appendChild(card);
    }
  }
  function start(){
    moveAppInfoToEnd();
    var settings=document.getElementById("t3");
    if(settings && window.MutationObserver){
      var observer=new MutationObserver(function(){ moveAppInfoToEnd(); });
      observer.observe(settings,{childList:true,subtree:false});
      document.addEventListener("visibilitychange",moveAppInfoToEnd);
    }
    var voiceScript=document.createElement("script");
    voiceScript.src="./js/22-offline-voice-search.js?v=1";
    voiceScript.defer=true;
    document.body.appendChild(voiceScript);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
