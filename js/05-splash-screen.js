(function(){
var d=document.getElementById("splash"),dismissed=false;
if(!d){d=document.createElement("div");d.id="splash";document.body.appendChild(d)}
Array.prototype.slice.call(d.querySelectorAll("img:not(.harhash-emblem):not(.harhash-wordmark)")).forEach(function(oldLogo){oldLogo.remove();});
var extraBrand=d.querySelector(".sp-brand");if(extraBrand)extraBrand.remove();
if(!d.querySelector(".harhash-animation")){
 var link=document.createElement("link");link.rel="stylesheet";link.href="./css/76-splash-harhash-animation.css";document.head.appendChild(link);
 var stage=document.createElement("div");stage.className="harhash-animation";stage.setAttribute("role","img");stage.setAttribute("aria-label","شعار حرحش HARHASH");
 var emblem=document.createElement("img");emblem.className="harhash-emblem";emblem.src="./assets/harhash-emblem.svg";emblem.alt="";emblem.decoding="async";
 var word=document.createElement("img");word.className="harhash-wordmark";word.src="./assets/harhash-wordmark.svg";word.alt="";word.decoding="async";
 stage.appendChild(emblem);stage.appendChild(word);d.appendChild(stage);
}
function go(){if(dismissed)return;dismissed=true;d.classList.add("hide");setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);window.dispatchEvent(new Event("salarySplashFinished"))},650)}
function appReady(){var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(go,reduced?1500:7600)}
if(document.readyState==="complete")appReady();else window.addEventListener("load",appReady,{once:true});
})();
