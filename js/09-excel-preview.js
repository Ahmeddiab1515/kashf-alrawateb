
(function(){
function mk(head,rows,tots){
  var t=document.createElement("table");t.className="xt";
  var tr=document.createElement("tr"),c=document.createElement("th");c.textContent="#";tr.appendChild(c);
  head.forEach(function(h){var th=document.createElement("th");th.textContent=h;tr.appendChild(th)});t.appendChild(tr);
  function row(vals,cls,n,stCol){
    var r=document.createElement("tr");if(cls)r.className=cls;
    var a=document.createElement("td");a.className="rn";a.textContent=n;r.appendChild(a);
    vals.forEach(function(v,i){var d=document.createElement("td");d.textContent=v;if(i===stCol)d.className="st";r.appendChild(d)});t.appendChild(r);
  }
  rows.forEach(function(v,i){row(v,"",i+2,head.length-1)});
  tots.forEach(function(v,i){row(v,"tt",rows.length+2+i,-1)});
  return t;
}
function closePv(){var d=document.getElementById("pvx");if(d)d.parentNode.removeChild(d)}
window.previewXlsx=function(){
  if(noData())return;
  closePv();
  var gs=fgrp(),t=sums(gs),E="",baseTotal=gs.reduce(function(a,g){return a+archiveBaseSalary(g)},0),currencyCode=S.cfg&&S.cfg.currency||"AED",currencySymbol=window.salaryCurrencySymbol?window.salaryCurrencySymbol():"د.إ",en=S.cfg&&S.cfg.lang==="en";
  function lab(a,v,n){var r=[a];for(var i=1;i<n-1;i++)r.push("");r.push(v);return r}
  function moneyHeading(ar,enText){return (en?enText:ar)+" ("+(en?currencyCode:currencySymbol)+")"}
  var h1=[en?"Worker":"العامل",en?"Entries":"عدد القيود",moneyHeading("الراتب الأساسي","Base salary"),moneyHeading("السلف","Advance"),en?"Absence (days)":"الغياب (أيام)",moneyHeading("خصم الغياب","Absence deduction"),moneyHeading("إجمالي المستحقات بعد الخصم","Total due after deductions"),moneyHeading("المبلغ المستلم","Amount received"),moneyHeading("المتبقي غير المستلم","Remaining unpaid"),en?"Status":"الحالة"];
  var r1=gs.map(function(g){return [g.name,g.n,archiveBaseSalary(g),g.adv,g.abs,g.ded,g.net,g.rec,g.pend,stGrp(g)]});
  var t1=[["الإجمالي",t.n,baseTotal,t.adv,t.abs,t.ded,t.net,t.rec,t.pend,E],lab("مجموع السلف",t.adv,10),lab("إجمالي المستحقات بعد الخصم",t.net,10),lab("مجموع الراتب المستلم",t.rec,10),lab("مجموع الراتب المتبقي (لم يُستلم)",t.pend,10)];
  var h2=["التاريخ","العامل","الراتب الأساسي","السلف","تاريخ السلفة","الغياب","خصم الغياب","المجموع بعد الخصم","الحالة"];
  var r2=frows(gs).map(function(r){return [r.date,canon(r.name),r.sal,r.adv,r.advDt||"",r.abs,dedOf(r),netOf(r),stRec(r)]});
  var d=document.createElement("div");d.className="pv";d.id="pvx";
  var c=document.createElement("div");c.className="pvc";
  var hd=document.createElement("div");hd.className="pvh";var tt=document.createElement("b");tt.textContent="معاينة ملف الإكسل";var x=document.createElement("button");x.type="button";x.textContent="\u00d7";hd.appendChild(tt);hd.appendChild(x);
  var tabs=document.createElement("div");tabs.className="pvt";
  var b1=document.createElement("button"),b2=document.createElement("button");b1.type=b2.type="button";b1.textContent="أرشيف الرواتب";b2.textContent="تفاصيل القيود";tabs.appendChild(b1);tabs.appendChild(b2);
  var sc=document.createElement("div");sc.className="pvs";
  function show(n){b1.className=n?"":"on";b2.className=n?"on":"";sc.innerHTML="";sc.appendChild(n?mk(h2,r2,[]):mk(h1,r1,t1))}
  b1.onclick=function(){show(0)};b2.onclick=function(){show(1)};
  var ft=document.createElement("div");ft.className="pvf";
  var sv=document.createElement("button");sv.type="button";sv.textContent="💾 حفظ";sv.onclick=function(){closePv();exportXlsx()};
  var cl=document.createElement("button");cl.type="button";cl.className="cx";cl.textContent="إغلاق";cl.onclick=closePv;
  ft.appendChild(sv);ft.appendChild(cl);
  x.onclick=closePv;d.onclick=function(e){if(e.target===d)closePv()};
  var qv=$("q").value.trim(),nt=null;if(qv){nt=document.createElement("div");nt.className="note";nt.style.cssText="padding:2px 16px 0;margin:0";nt.textContent="مصفّى حسب البحث: "+qv}
  c.appendChild(hd);c.appendChild(tabs);if(nt)c.appendChild(nt);c.appendChild(sc);c.appendChild(ft);d.appendChild(c);document.body.appendChild(d);show(0);
};
})();
