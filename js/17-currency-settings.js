
(function(){
"use strict";
if(typeof S==="undefined")return;
S.cfg=S.cfg||{};
var choices={AED:{symbol:"د.إ",ar:"الدرهم الإماراتي",en:"UAE dirham"},USD:{symbol:"$",ar:"الدولار الأمريكي",en:"US dollar"},EGP:{symbol:"ج.م",ar:"الجنيه المصري",en:"Egyptian pound"},CNY:{symbol:"¥",ar:"اليوان الصيني",en:"Chinese yuan"}};
function selected(){return choices[S.cfg.currency]||choices.AED}
function unit(){var code=S.cfg.currency||"AED";if(S.cfg.lang==="en"&&(code==="AED"||code==="EGP"))return code;return selected().symbol}
window.salaryCurrencySymbol=unit;
function convertText(value){
 return String(value).replace(/الدرهم الإماراتي|UAE dirham|درهم|AED|د\.إ|ج\.م|\$|¥|الدولار الأمريكي|US dollar|الجنيه المصري|Egyptian pound|اليوان الصيني|Chinese yuan/g,function(){return unit()});
}
function applyCurrencyText(root){
 var walker=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){if(n.parentElement&&n.parentElement.closest("#currencyCard"))return;var v=n.nodeValue,next=convertText(v);if(next!==v)n.nodeValue=next});
}
var settings=document.getElementById("t3");
if(settings&&!document.getElementById("currencyCard")){
 var card=document.createElement("div");card.className="card";card.id="currencyCard";
 card.innerHTML='<h2>العملة</h2><label for="currencySelect">اختار العملة</label><select id="currencySelect" style="width:100%;min-height:46px"><option value="AED">الدرهم الإماراتي (د.إ)</option><option value="USD">الدولار الأمريكي ($)</option><option value="EGP">الجنيه المصري (ج.م)</option><option value="CNY">اليوان الصيني (¥)</option></select><p class="note" data-help-text>تغيير رمز واسم العملة فقط، بدون تحويل أو تغيير أي مبلغ.</p>';
 settings.insertBefore(card,settings.firstChild);
 var sel=document.getElementById("currencySelect");sel.value=choices[S.cfg.currency]?S.cfg.currency:"AED";
 sel.onchange=function(){S.cfg.currency=sel.value;save();applyCurrencyText(document.body)};
}
var busy=false,obs=new MutationObserver(function(records){
 if(busy)return;busy=true;
 records.forEach(function(rec){
  if(rec.type==="characterData"){var n=rec.target;if(n.parentElement&&n.parentElement.closest("#currencyCard"))return;var next=convertText(n.nodeValue);if(next!==n.nodeValue)n.nodeValue=next}
  else if(rec.addedNodes)rec.addedNodes.forEach(function(n){if(n.nodeType===Node.TEXT_NODE){var next=convertText(n.nodeValue);if(next!==n.nodeValue)n.nodeValue=next}else if(n.nodeType===Node.ELEMENT_NODE&&n.id!=="currencyCard")applyCurrencyText(n)});
 });
 busy=false;
});
obs.observe(document.body,{childList:true,subtree:true,characterData:true});
applyCurrencyText(document.body);
})();
