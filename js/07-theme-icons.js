
(function(){
var IC=['<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
'<rect x="3" y="4" width="18" height="5" rx="1.6"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2a5 5 0 0 1 5 5.8"/>',
'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'];
var C=[["#14b8a6","#2dd4bf","rgba(20,184,166,.45)"],["#f59e0b","#fbbf24","rgba(245,158,11,.45)"],["#6366f1","#818cf8","rgba(99,102,241,.45)"],["#ec4899","#f472b6","rgba(236,72,153,.45)"]];
document.querySelectorAll("nav button").forEach(function(b,i){
  var e=b.querySelector("b");if(!e||!IC[i])return;
  e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[i]+'</svg>';
  b.style.setProperty("--c",C[i][0]);b.style.setProperty("--c2",C[i][1]);b.style.setProperty("--cs",C[i][2]);
});
})();
