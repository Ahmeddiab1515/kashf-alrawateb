
(function(){
var d=document.getElementById("splash"),dismissed=false;
if(!d){d=document.createElement("div");d.id="splash";document.body.appendChild(d)}
var logo=d.querySelector("img");if(logo){logo.alt="شعار حرحش HARHASH";logo.style.display="block";}
if(!d.querySelector(".sp-brand")){
 var brand=document.createElement("div");brand.className="sp-brand";
 brand.innerHTML="<strong>حرحش</strong><small>إدارة الرواتب</small>";d.appendChild(brand);
}
function go(){if(dismissed)return;dismissed=true;d.classList.add("hide");setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);window.dispatchEvent(new Event("salarySplashFinished"))},650)}
function appReady(){setTimeout(go,3000)}
if(document.readyState==="complete")appReady();
else window.addEventListener("load",appReady,{once:true});
})();
