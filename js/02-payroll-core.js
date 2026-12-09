
var KEY="salary_preview_v1",S={emps:[],rows:[],co:"GCC"},recv="لا",recvAmount=0,openG={},lastSavedState=null;
// [04] أدوات عامة والتخزين المحلي والتهيئة
function $(i){return document.getElementById(i)}
function load(){try{var d=JSON.parse(localStorage.getItem(KEY));if(d&&d.rows)S=d}catch(e){}lastSavedState=JSON.stringify(S)}
function save(){try{var data=JSON.stringify(S);localStorage.setItem(KEY,data);lastSavedState=data;return true}catch(e){if(lastSavedState){try{var previous=JSON.parse(lastSavedState);Object.keys(S).forEach(function(k){delete S[k]});Object.keys(previous).forEach(function(k){S[k]=previous[k]})}catch(restoreError){}}alert("تعذر حفظ البيانات على هذا الجهاز. تم الاحتفاظ بآخر بيانات محفوظة، ولم يتم اعتماد التغيير الأخير. تأكد من وجود مساحة تخزين متاحة ثم حاول مرة أخرى.");return false}}
function r2(n){return Math.round(n*100)/100}
function dedOf(r){return r.rate>0?r2(r.rate*r.abs):r2(r.sal/30*r.abs)}
function netOf(r){return r2(r.sal-r.adv-dedOf(r))}
function nk(s){return String(s).replace(/[\u064B-\u0652\u0640]/g,"").replace(/[\u0623\u0625\u0622]/g,"\u0627").replace(/\s+/g," ").trim().toLowerCase()}
function canon(n){for(var i=0;i<S.emps.length;i++)if(nk(S.emps[i])===nk(n))return S.emps[i];return n}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function opts(sel,from,to,step,blank){var h="<option value=''>"+blank+"</option>";for(var v=from;v<=to+1e-9;v+=step){v=r2(v);h+="<option>"+v+"</option>"}sel.innerHTML=h}
function say(id,t,c){var m=$(id);m.textContent=t;m.className=c||""}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function td(tr,v){var c=document.createElement("td");c.textContent=v;tr.appendChild(c);return c}
// [04] تجميع سجلات الموظفين وحساب الإجماليات وحالات الاستلام
function grp(){
  var m={},o=[];
  S.rows.forEach(function(r,i){
    var k=nk(r.name),g=m[k],salary=Number(r.sal)||0,advance=Number(r.adv)||0,absence=Number(r.abs)||0,deduction=dedOf(r),net=netForRow(r);
    if(!g){g=m[k]={key:k,name:canon(r.name),n:0,sal:0,adv:0,abs:0,ded:0,net:0,rec:0,pend:0,allReceived:false,recs:[]};o.push(g)}
    g.n++;g.sal=salary;g.adv+=advance;g.abs+=absence;g.ded+=deduction;g.net+=net;
    var paid=r.recv==="نعم"?net:r.recv==="جزئي"?Math.max(0,Math.min(net,Number(r.receivedAmount)||0)):0;g.rec+=paid;g.pend+=net-paid;
    g.recs.push({r:r,i:i});
  });
  o.forEach(function(g){
    ["sal","adv","abs","ded","net","rec","pend"].forEach(function(k){g[k]=r2(g[k])});
    g.allReceived=g.recs.length>0&&g.recs.every(function(x){return x.r.recv==="نعم"});
  });
  return o;
}
function sums(gs){var o={n:0,sal:0,adv:0,abs:0,ded:0,net:0,rec:0,pend:0};gs.forEach(function(g){for(var k in o)o[k]+=g[k]});for(var k in o)o[k]=r2(o[k]);return o}
function records(name){return S.rows.filter(function(r){return nk(r.name)===nk(name)})}
function salaryForRow(r){return Number(r.sal)||0}
function netForRow(r){return r2(salaryForRow(r)-(Number(r.adv)||0)-dedOf(r))}
function moneyUnit(){return window.salaryCurrencySymbol?window.salaryCurrencySymbol():"درهم"}
function stRec(r){var n=netForRow(r),paid=r.recv==="نعم"?n:r.recv==="جزئي"?Math.max(0,Number(r.receivedAmount)||0):0,u=moneyUnit();if(paid>0&&paid<n)return "تم استلام: "+paid+" "+u+" — المتبقي: "+r2(n-paid)+" "+u;if(r.recv==="نعم")return "تم استلام الراتب بعد خصم السلف والغياب — المبلغ: "+n+" "+u;if(n<0)return "لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: "+Math.abs(n)+" "+u;return "لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: "+n+" "+u}
function stGrp(g){var u=moneyUnit();
  if(g.pend===0)return "تم استلام الراتب — السلف: "+g.adv+" — المبلغ: "+g.net+" "+u;
  if(g.rec===0){if(g.pend<0)return "لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: "+Math.abs(g.pend)+" "+u+" — السلف: "+g.adv;return "لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: "+g.pend+" "+u+" — السلف: "+g.adv}
  return "تم استلام: "+g.rec+" "+u+" — لم يُستلم (المتبقي): "+g.pend+" "+u+" — السلف: "+g.adv;
}
// [04] التنقل بين صفحات التطبيق
function showTab(n){
  document.querySelectorAll(".tab").forEach(function(t,i){t.className="tab"+(i==n?" on":"")});
  document.querySelectorAll("nav button").forEach(function(b){b.className=b.dataset.t==n?"on":""});
  window.scrollTo(0,0);
}
document.querySelectorAll("nav button").forEach(function(b){b.onclick=function(){showTab(b.dataset.t)}});
function empOpts(){
  var input=$("emp"),list=$("empDropdown");
  if(!input||!list)return;
  var q=nk(input.value),matches=S.emps.filter(function(n){return !q||nk(n).indexOf(q)>-1});
  list.innerHTML="";
  if(!matches.length){var empty=document.createElement("div");empty.className="employee-picker-empty";empty.textContent=S.emps.length?"لا توجد أسماء مطابقة":"لا يوجد موظفون مسجلون بعد";list.appendChild(empty);return}
  matches.forEach(function(n){var b=document.createElement("button");b.type="button";b.className="employee-picker-option";b.setAttribute("role","option");b.textContent=n;b.onclick=function(){input.value=n;closeEmployeePicker();input.focus()};list.appendChild(b)});
}
function openEmployeePicker(){
  var list=$("empDropdown"),input=$("emp"),toggle=$("empDropdownToggle");
  empOpts();list.hidden=false;input.setAttribute("aria-expanded","true");toggle.setAttribute("aria-expanded","true");
}
function closeEmployeePicker(){
  var list=$("empDropdown"),input=$("emp"),toggle=$("empDropdownToggle");
  if(!list)return;list.hidden=true;input.setAttribute("aria-expanded","false");toggle.setAttribute("aria-expanded","false");
}
$("emp").addEventListener("focus",openEmployeePicker);
$("emp").addEventListener("input",openEmployeePicker);
$("empDropdownToggle").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if($("empDropdown").hidden){openEmployeePicker()}else closeEmployeePicker()});
$("emp").addEventListener("keydown",function(e){if(e.key==="Escape"){closeEmployeePicker()}else if(e.key==="ArrowDown"){e.preventDefault();var first=$("empDropdown").querySelector("button");if(first)first.focus()}});
$("empDropdown").addEventListener("keydown",function(e){if(e.key==="Escape"){closeEmployeePicker();$("emp").focus()}});
document.addEventListener("pointerdown",function(e){if(!$("employeePicker").contains(e.target))closeEmployeePicker()});

function calc(){
  var s=parseFloat($("sal").value),a=parseFloat($("adv").value)||0,d=parseFloat($("abs").value)||0;
  if(!(s>0)){$("net").textContent="—";$("calc").textContent="اختار الراتب الأساسي";return null}
  var rt=parseFloat($("rate").value)||0,ded=rt>0?r2(rt*d):r2(s/30*d),net=r2(s-a-ded);
  $("net").textContent=net.toLocaleString("en-US")+" درهم";
  $("calc").textContent=s+" − "+a+" − "+ded+" (خصم الغياب)";
  return net;
}
function confirmEmployeeClear(name,amount,onYes){
  var old=document.getElementById("employeeDeliveryModal");if(old)old.remove();
  var modal=document.createElement("div");modal.id="employeeDeliveryModal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");
  modal.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.68);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;box-sizing:border-box";
  var panel=document.createElement("div");panel.style.cssText="width:100%;max-width:360px;background:var(--card);color:var(--tx);border:1px solid var(--bd);border-radius:18px;padding:22px 18px;box-shadow:var(--sh);text-align:center;box-sizing:border-box";
  var photo=av(name);photo.style.cssText="width:88px;height:88px;border-radius:50%;object-fit:cover;border:3px solid var(--pri);margin:0 auto 12px;display:flex";
  var amountText=Number(amount||0).toLocaleString("en-US");
  var title=document.createElement("div");title.textContent="تم تسليم المبلغ "+amountText+" درهم";title.style.cssText="font-size:18px;font-weight:800;line-height:1.6;margin-bottom:8px";
  var employee=document.createElement("div");employee.textContent=name;employee.style.cssText="font-weight:700;margin-bottom:12px";
  var question=document.createElement("div");question.textContent="هل تريد حذف بيانات الرواتب الخاصة به؟";question.style.cssText="font-size:14px;color:var(--mut);margin:14px 0 12px";
  var actions=document.createElement("div");actions.style.cssText="display:flex;gap:9px;margin-top:10px";
  var saveImage=document.createElement("button");saveImage.type="button";saveImage.textContent="حفظ الصورة في الملفات";saveImage.style.cssText="width:100%;padding:12px 8px;border:1px solid var(--pri);border-radius:10px;background:var(--pri);color:#fff;font-weight:700;margin:4px 0 8px";
  saveImage.onclick=async function(){
    saveImage.disabled=true;saveImage.textContent="جاري تجهيز الصورة...";
    try{
      var canvas=document.createElement("canvas");canvas.width=900;canvas.height=620;
      var ctx=canvas.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,900,620);
      var receiptEn=!!(S.cfg&&S.cfg.lang==="en");ctx.fillStyle="#12382f";ctx.textAlign="center";ctx.direction=receiptEn?"ltr":"rtl";
      var src=S.photos[nk(name)];
      if(src){
        var img=new Image();img.src=src;
        await new Promise(function(resolve,reject){img.onload=resolve;img.onerror=reject});
        ctx.save();ctx.beginPath();ctx.arc(450,155,86,0,Math.PI*2);ctx.clip();ctx.drawImage(img,364,69,172,172);ctx.restore();
      }else{
        ctx.fillStyle="#e6f4ef";ctx.beginPath();ctx.arc(450,155,86,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#12382f";ctx.font="bold 78px Arial";ctx.fillText((name.trim()[0]||"?"),450,182);
      }
      ctx.fillStyle="#12382f";ctx.font="bold 42px Arial";ctx.fillText(receiptEn?"Payment delivery receipt":"إثبات تسليم مبلغ",450,330);
      ctx.font="bold 48px Arial";ctx.fillText(amountText+" "+(window.salaryCurrencySymbol?window.salaryCurrencySymbol():(receiptEn?"AED":"درهم")),450,415);
      ctx.font="bold 34px Arial";ctx.fillText(name,450,490);
      ctx.font="26px Arial";ctx.fillStyle="#285e4e";ctx.fillText(new Date().toLocaleDateString(receiptEn?"en-GB":"ar-EG"),450,550);
      var blob=await new Promise(function(resolve){canvas.toBlob(resolve,"image/png")});
      if(!blob)throw new Error("تعذر إنشاء الصورة");
      var file=new File([blob],(receiptEn?"Payment-receipt-":"إثبات-تسليم-")+name+".png",{type:"image/png"});
      if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({files:[file],title:"إثبات تسليم المبلغ"});
      }else{
        var url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=(receiptEn?"Payment-receipt-":"إثبات-تسليم-")+name+".png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1500);
        alert("تم تجهيز صورة الإثبات. إذا لم تُحفظ تلقائيًا، افتح الصورة واختر مشاركة ثم حفظ في الملفات.");
      }
    }catch(e){if(e.name!=="AbortError")alert("تعذر حفظ الصورة. جرّب مرة أخرى أو استخدم مشاركة ثم حفظ في الملفات.");}
    finally{saveImage.disabled=false;saveImage.textContent="حفظ الصورة في الملفات";}
  };
  var yes=document.createElement("button");yes.type="button";yes.textContent="حذف بيانات الراتب";yes.style.cssText="flex:1;padding:12px 8px;border:0;border-radius:10px;background:var(--bad);color:#fff;font-weight:700";
  var no=document.createElement("button");no.type="button";no.textContent="الاحتفاظ بالبيانات";no.style.cssText="flex:1;padding:12px 8px;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font-weight:700";
  yes.onclick=function(){modal.remove();onYes()};no.onclick=function(){modal.remove()};modal.onclick=function(e){if(e.target===modal)modal.remove()};
  panel.appendChild(photo);panel.appendChild(title);panel.appendChild(employee);panel.appendChild(saveImage);panel.appendChild(question);actions.appendChild(yes);actions.appendChild(no);panel.appendChild(actions);modal.appendChild(panel);document.body.appendChild(modal);
}
function matchG(g,q){
  if(!q)return true;
  var hay=nk([g.name,g.sal,g.adv,g.abs,g.net,g.pend?"لم يستلم المتبقي":"",g.rec?"مستلم تم استلام":"",g.recs.map(function(x){return [x.r.date,x.r.advDt||""] .join(" ")}).join(" ")].join(" "));
  return q.split(" ").every(function(t){return !t||hay.indexOf(t)>-1});
}
// [05] بناء وعرض الأرشيف
function renderArch(){
  var q=nk($("q").value),all=grp(),gs=all.filter(function(g){return matchG(g,q)}),T=sums(gs),tb=$("arch");
  $("qn").textContent=q?"النتائج: "+gs.length+" من "+all.length:"";$("qc").style.display=$("q").value?"block":"none";
  var sp=$("sprof");
  if(q&&gs.length===1){
    var g1=gs[0],ph=S.photos[nk(g1.name)],av=document.createElement(ph?"img":"div"),bx=document.createElement("div"),bb=document.createElement("b"),s1=document.createElement("small"),s2=document.createElement("small");
    sp.innerHTML="";av.className="av";if(ph){av.src=ph;av.alt=""}else av.textContent=g1.name.charAt(0);
    bb.textContent=g1.name;bb.setAttribute("data-no-translate","true");s1.textContent=g1.n+" قيد";s2.textContent=stGrp(g1);bx.appendChild(bb);bx.appendChild(s1);bx.appendChild(s2);sp.appendChild(av);sp.appendChild(bx);sp.style.display="flex";
  }else sp.style.display="none";
  tb.innerHTML="";
  gs.forEach(function(g){
    var tr=document.createElement("tr"),c=td(tr,""),b=document.createElement("button");
    b.className="nm";b.textContent=(openG[g.key]?"▾ ":"▸ ")+g.name;b.onclick=function(){openG[g.key]=!openG[g.key];renderArch()};c.appendChild(b);
    var s1=document.createElement("small");s1.textContent=g.n+" قيد";c.appendChild(s1);
    var s2=document.createElement("small");s2.textContent=stGrp(g);c.appendChild(s2);
    [g.sal,g.adv,g.abs,g.net].forEach(function(v){td(tr,v)});tb.appendChild(tr);
    if(openG[g.key])g.recs.forEach(function(x){
      var r=x.r,sr=document.createElement("tr");sr.className="sub";
      var c1=td(sr,r.date),advDate=document.createElement("small"),bx=document.createElement("div"),p=document.createElement("button"),d=document.createElement("button");
      advDate.textContent="تاريخ السلفة: "+(r.advDt||"—");advDate.style.cssText="display:block;margin-top:4px;color:var(--mut);font-size:11px";c1.appendChild(advDate);
      bx.style.cssText="display:flex;gap:6px;margin-top:5px;flex-wrap:wrap;justify-content:center";
      p.className="pill"+(r.recv==="نعم"?" y":"");p.textContent=r.recv==="نعم"?"تم التسليم":r.recv==="جزئي"?"تم استلام جزء":"لم يتم التسليم";
      p.onclick=function(){var wasPartial=r.recv==="جزئي",partialAmount=Number(r.receivedAmount)||0;if(wasPartial&&!confirm("هذا السجل مسجل كاستلام جزئي بمبلغ "+partialAmount+" "+(window.salaryCurrencySymbol?window.salaryCurrencySymbol():"درهم")+" . هل تؤكد تحويل الحالة إلى تم التسليم بالكامل؟ سيتم إنهاء تسجيل المبلغ الجزئي لهذا السجل."))return;r.recv=r.recv==="نعم"?"لا":"نعم";if(r.recv!=="جزئي")delete r.receivedAmount;if(!save()){renderAll();return}renderAll();if(r.recv==="نعم"){var employeeRows=S.rows.filter(function(row){return nk(row.name)===nk(r.name)}),allReceived=employeeRows.length>0&&employeeRows.every(function(row){return row.recv==="نعم"}),totalDue=r2(employeeRows.reduce(function(sum,row){return sum+netForRow(row)},0));if(allReceived&&totalDue>0){confirmEmployeeClear(r.name,totalDue,function(){S.rows=S.rows.filter(function(row){return nk(row.name)!==nk(r.name)});if(!save()){renderAll();return}renderAll()})}}};
      var part=document.createElement("button");part.className="pill";part.textContent="استلام جزء";part.onclick=function(){var due=netForRow(r),current=Number(r.receivedAmount)||0,symbol=window.salaryCurrencySymbol?window.salaryCurrencySymbol():"د.إ",answer=prompt("اكتب المبلغ الذي تم استلامه ("+symbol+")",current?String(current):"");if(answer===null)return;var amount=Number(String(answer).replace(/,/g,"").trim());if(!isFinite(amount)||amount<=0||amount>due){alert("اكتب مبلغًا أكبر من صفر ولا يتجاوز المستحق: "+due);return}r.receivedAmount=r2(amount);r.recv=amount>=due?"نعم":"جزئي";if(r.recv==="نعم")delete r.receivedAmount;if(!save()){renderAll();return}renderAll()};
      d.className="x";d.textContent="حذف";d.onclick=function(){var deletedName=r.name;S.rows.splice(x.i,1);if(!S.rows.some(function(row){return nk(row.name)===nk(deletedName)})){S.emps=S.emps.filter(function(employee){return nk(employee)!==nk(deletedName)});delete openG["emp:"+nk(deletedName)]}if(!save()){renderAll();return}renderAll()};
      bx.appendChild(p);bx.appendChild(part);bx.appendChild(d);c1.appendChild(bx);
      [salaryForRow(r),r.adv,r.abs,netForRow(r)].forEach(function(v){td(sr,v)});tb.appendChild(sr);
    });
  });
  if(!gs.length)tb.innerHTML="<tr><td colspan='5' class='empty'>"+(q?"لا توجد نتائج":"لا توجد قيود")+"</td></tr>";
  var V=sums(gs);
  $("tot").innerHTML=gs.length?"<tr><td colspan=\"5\" class=\"tot-wrap\"><div class=\"tot-title\">الإجمالي</div><div class=\"tot-grid\"><div class=\"tot-cell\"><small>الراتب الأساسي</small><b>"+V.sal+"</b></div><div class=\"tot-cell\"><small>السلف</small><b>"+V.adv+"</b></div><div class=\"tot-cell\"><small>الغياب</small><b>"+V.abs+"</b></div><div class=\"tot-cell\"><small>المجموع بعد الخصم</small><b>"+V.net+"</b></div></div></td></tr>":"";
  $("sSal").textContent=T.sal;$("sAdv").textContent=T.adv;$("sCnt").textContent=T.n;$("sNet").textContent=T.net;$("sRec").textContent=T.rec;$("sPend").textContent=T.pend;
}
// [05] قائمة الموظفين وتفاصيل كل موظف
function renderEmps(){
  var l=$("elist"),all=grp();l.innerHTML="";
  if(!S.emps.length){l.innerHTML="<div class='empty'>لا يوجد موظفين، أضف أول موظف</div>";return}
  S.emps.forEach(function(n,i){
    var g=all.filter(function(x){return x.key===nk(n)})[0]||{n:0,sal:0,adv:0,abs:0,ded:0,net:0,rec:0,pend:0,recs:[]};
    var d=document.createElement("div");d.className="emp"+(openG["emp:"+nk(n)]?" is-open":"");d.setAttribute("data-employee-name",n);
    var head=document.createElement("div");head.className="emp-top";
    var info=document.createElement("div");info.style.flex="1";info.style.minWidth="0";
    var b=document.createElement("button");b.type="button";b.className="emp-name";b.setAttribute("aria-expanded",String(!!openG["emp:"+nk(n)]));b.textContent=(openG["emp:"+nk(n)]?"▾ ":"▸ ")+n;
    info.appendChild(b);head.appendChild(info);
    d.appendChild(head);
    var face=document.createElement("div");face.className="employee-face-summary";
    var company=document.createElement("span");company.className="employee-company";var companyLabel=document.createElement("span"),companyValue=document.createElement("span");companyLabel.textContent="الشركة: ";companyValue.setAttribute("data-no-translate","true");companyValue.textContent=S.co||"—";company.appendChild(companyLabel);company.appendChild(companyValue);face.appendChild(company);
    var moneyFace=document.createElement("div");moneyFace.className="employee-face-money";
    function faceCell(label,value,kind){var c=document.createElement("div"),isPayment=kind==="received"||kind==="partial"||kind==="unreceived";c.className="employee-face-cell"+(isPayment?" payment-status":"")+(kind?" "+kind:"");var a=document.createElement("span"),v=document.createElement("b");a.textContent=label;v.textContent=isPayment?value:value+" درهم";c.appendChild(a);c.appendChild(v);moneyFace.appendChild(c)}
    faceCell("الراتب الأساسي",g.sal||0,"base");faceCell("السلف والغياب",(Number(g.adv)||0)+(Number(g.ded)||0),"deductions");faceCell("المجموع",g.net||0,"total");var paymentLabel=g.allReceived?"استلم الراتب":g.rec>0?"استلم جزءًا من الراتب":"لم يستلم الراتب";var paymentKind=g.allReceived?"received":g.rec>0?"partial":"unreceived";faceCell("حالة الاستلام",paymentLabel,paymentKind);face.appendChild(moneyFace);d.appendChild(face);
    var details=document.createElement("div");details.className="emp-details";details.hidden=!openG["emp:"+nk(n)];
    function section(title){var h=document.createElement("h3");h.className="emp-section-title";h.textContent=title;details.appendChild(h)}
    function stat(label,value,extra){var card=document.createElement("div");card.className="emp-stat"+(extra?" "+extra:"");var k=document.createElement("span"),v=document.createElement("b");k.textContent=label;v.textContent=value;k.className="emp-stat-label";v.className="emp-stat-value";card.appendChild(k);card.appendChild(v);return card}
    if(!g.n){var empty=document.createElement("div");empty.className="empty";empty.textContent="لا توجد كشوف مسجلة لهذا الموظف حتى الآن.";details.appendChild(empty)}
    else{
      section("ملخص الموظف");
      var summary=document.createElement("div");summary.className="emp-stats";
      summary.appendChild(stat("عدد الكشوف",g.n));
      summary.appendChild(stat("أيام الغياب",g.abs+" يوم"));
      details.appendChild(summary);
      section("ملخص الراتب");
      var money=document.createElement("div");money.className="emp-stats";
      money.appendChild(stat("الراتب الأساسي",g.sal+" درهم"));
      money.appendChild(stat("إجمالي السلف",g.adv+" درهم"));
      money.appendChild(stat("خصم الغياب",g.ded+" درهم"));
      money.appendChild(stat("المجموع بعد الخصم",g.net+" درهم","emp-stat-total"));
      money.appendChild(stat("المستلم",g.rec+" درهم","emp-stat-received"));
      money.appendChild(stat("المتبقي غير المستلم",g.pend+" درهم","emp-stat-balance"));
      details.appendChild(money);
      section("سجل الكشوف");
      var records=document.createElement("div");records.className="emp-records";
      g.recs.forEach(function(item){
        var r=item.r,rec=document.createElement("div");rec.className="emp-record";
        var top=document.createElement("div");top.className="emp-record-head";
        var title=document.createElement("b");title.textContent="كشف بتاريخ "+(r.date||"—");
        var status=document.createElement("span");status.className="emp-record-status"+(r.recv==="نعم"?" is-received":"");status.textContent=r.recv==="نعم"?"تم الاستلام":r.recv==="جزئي"?"تم استلام جزء":"لم يتم الاستلام";
        top.appendChild(title);top.appendChild(status);rec.appendChild(top);
        var cells=document.createElement("div");cells.className="emp-record-grid";
        function cell(label,value){var c=document.createElement("div");c.className="emp-record-cell";var k=document.createElement("span"),v=document.createElement("b");k.textContent=label;v.textContent=value;k.className="emp-record-label";v.className="emp-record-value";c.appendChild(k);c.appendChild(v);cells.appendChild(c)}
        cell("الراتب الأساسي",r.sal+" درهم");
        cell("السلفة",r.adv+" درهم");
        cell("تاريخ السلفة",r.advDt||"—");
        cell("الغياب",r.abs+" يوم");
        cell("خصم الغياب",dedOf(r)+" درهم");
        cell("المجموع",netOf(r)+" درهم");if(r.recv==="جزئي")cell("المستلم",r2(Number(r.receivedAmount)||0)+" درهم");
        rec.appendChild(cells);records.appendChild(rec);
      });
      details.appendChild(records);
    }
    var qa=document.createElement("div");qa.className="qr-actions";var qb=document.createElement("button"),pb=document.createElement("button");qb.type=pb.type="button";qb.textContent="▦ QR العامل";pb.textContent="📄 كشوف PDF";qb.onclick=function(){var tries=0;function openQrWhenReady(){if(typeof window.salaryShowQr==="function"){window.salaryShowQr(n);return}if(tries++<30){setTimeout(openQrWhenReady,100);return}alert("تعذر تشغيل ميزة QR في هذه الصفحة. أغلق التطبيق وافتح الرابط من جديد، وإذا استمرت المشكلة أرسل لي هذه الرسالة.");}openQrWhenReady()};pb.onclick=function(){if(window.salaryPdfHistory)window.salaryPdfHistory(n);else alert("أرشيف PDF لم يجهز بعد. حدّث الصفحة وحاول مرة أخرى.")};qa.appendChild(qb);qa.appendChild(pb);face.appendChild(qa);
    function toggleEmployee(){openG["emp:"+nk(n)]=!openG["emp:"+nk(n)];renderEmps()}b.onclick=toggleEmployee;head.onclick=function(e){if(e.target.closest("button"))return;toggleEmployee()};
    d.appendChild(details);l.appendChild(d);
  });
}
function renderAll(){empOpts();renderArch();renderEmps();var ct=$("coTag"),cn=String(S.co||"").trim();ct.setAttribute("data-no-translate","true");ct.textContent=cn;ct.style.display=cn?"block":"none"}
// [06] تنزيل الملفات ومشاركة المخرجات
function saveFile(name,data){
  var isPdf=String(name).toLowerCase().slice(-4)===".pdf";
  var mime=isPdf?"application/pdf":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  function makeBlob(){return data instanceof Blob?data:new Blob([data],{type:mime})}
  function browserDownload(){
    try{
      var blob=makeBlob();
      var file=new File([blob],name,{type:mime});
      if(navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
        navigator.share({files:[file],title:name}).then(function(){
          say("xmsg","تم فتح المشاركة. اختار «حفظ في الملفات» لحفظ نسخة Excel أو PDF.","ok");
        }).catch(function(e){
          if(e&&e.name==="AbortError"){say("xmsg","تم إلغاء الحفظ");return}
          downloadBlob(blob);
        });
      }else downloadBlob(blob);
    }catch(e){say("xmsg","تعذر تجهيز الملف. جرّب «مشاركة الأرشيف» ثم «حفظ في الملفات».","bad")}
  }
  function downloadBlob(blob){
    try{
      var url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download=name;a.style.display="none";
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},60000);
      say("xmsg","تم تجهيز ملف متوافق للتنزيل. افتح «الملفات» ثم «التنزيلات».","ok");
    }catch(e){say("xmsg","تعذر تنزيل الملف من المتصفح. استخدم «مشاركة الأرشيف».","bad")}
  }
  if(window.claude&&typeof window.claude.use==="function"){
    try{
      window.claude.use("downloads").then(function(d){
        if(!d||typeof d.save!=="function"){browserDownload();return}
        return d.save({filename:name,data:data}).then(function(){say("xmsg","تم حفظ الملف ✓","ok")}).catch(browserDownload);
      }).catch(browserDownload);
    }catch(e){browserDownload()}
    return;
  }
  browserDownload();
}
function fgrp(){var q=nk($("q").value);return grp().filter(function(g){return matchG(g,q)})}
function frows(gs){var k={};gs.forEach(function(g){k[g.key]=1});return S.rows.filter(function(r){return k[nk(r.name)]})}
function noData(){if(!fgrp().length){say("xmsg",$("q").value.trim()?"لا توجد نتائج للبحث":"الأرشيف فاضي","bad");return true}return false}
function fname(gs,ext){var n=S.cfg&&S.cfg.lang==="en"?"Payroll":"الرواتب - الراتب";if($("q").value.trim()&&gs.length===1)n+=" - "+gs[0].name.replace(/[\/\\:*?"<>|]/g,"");return n+ext}
function showExcelPreview(wb,name){
  var old=$("excelPreview");if(old)old.remove();
  var names=wb.SheetNames,active=0,overlay=document.createElement("div");
  overlay.id="excelPreview";
  overlay.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box";
  overlay.innerHTML="<div style='background:#fff;color:#18352d;width:100%;max-width:900px;max-height:92vh;border-radius:14px;display:flex;flex-direction:column;overflow:hidden;direction:rtl;font-family:Arial,Tahoma,sans-serif'><div style='padding:14px;background:#064e3b;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px'><b>معاينة ملف Excel قبل الحفظ</b><button id='excelPreviewClose' type='button' style='border:0;border-radius:8px;padding:8px 12px;background:#fff;color:#064e3b;font-size:18px'>×</button></div><div style='padding:10px;display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid #a7d9c7'><button id='excelSheet0' type='button' style='padding:9px 12px;border:0;border-radius:8px;background:#dcefe6;color:#064e3b'>"+names[0]+"</button><button id='excelSheet1' type='button' style='padding:9px 12px;border:0;border-radius:8px;background:#d1fae5;color:#14532d'>"+names[1]+"</button></div><div id='excelPreviewTable' style='overflow:auto;padding:10px;flex:1;min-height:180px;color:#222'></div><div style='padding:12px;display:flex;gap:8px;border-top:1px solid #a7d9c7'><button id='excelPreviewSave' type='button' style='flex:1;padding:12px;border:0;border-radius:9px;background:#0f766e;color:white;font-weight:bold'>حفظ ملف Excel</button><button id='excelPreviewCancel' type='button' style='padding:12px 16px;border:1px solid #86bca7;border-radius:9px;background:white;color:#14532d'>إلغاء</button></div></div>";
  document.body.appendChild(overlay);
  function showSheet(i){
    active=i;
    $("excelPreviewTable").innerHTML=XLSX.utils.sheet_to_html(wb.Sheets[names[i]]);
    var buttons=[$("excelSheet0"),$("excelSheet1")];
    buttons.forEach(function(b,k){b.style.background=k===i?"#dcefe6":"#d1fae5";b.style.color=k===i?"#064e3b":"#14532d"});
    var table=$("excelPreviewTable").querySelector("table");
    if(table)table.style.cssText="border-collapse:separate;border-spacing:0;min-width:100%;width:max-content;font-size:16px;line-height:1.65;white-space:normal;font-family:Tahoma,Arial,sans-serif;color:#172b24";
    $("excelPreviewTable").querySelectorAll("td,th").forEach(function(c){c.style.cssText="border:1px solid #9abfae;padding:12px 10px;text-align:right;vertical-align:middle;min-width:88px;max-width:260px;white-space:normal;overflow-wrap:anywhere;line-height:1.65;font-size:16px;color:#172b24!important;background-color:#ffffff!important;font-weight:600"});
    var head=table&&table.querySelector("tr");
    if(head)head.querySelectorAll("td,th").forEach(function(c){c.style.background="#d1fae5";c.style.color="#064e3b";c.style.fontWeight="700";c.style.fontSize="16px";c.style.position="sticky";c.style.top="0"});
    if(table)table.querySelectorAll("tr").forEach(function(r,i){if(i>0&&i%2===0)r.querySelectorAll("td,th").forEach(function(c){c.style.background="#f3f8f5"})});
    overlay.querySelectorAll("*").forEach(function(el){el.style.setProperty("color","#000000","important");el.style.setProperty("-webkit-text-fill-color","#000000","important")});
  }
  $("excelSheet0").onclick=function(){showSheet(0)};
  $("excelSheet1").onclick=function(){showSheet(1)};
  function close(){overlay.remove()}
  $("excelPreviewClose").onclick=close;$("excelPreviewCancel").onclick=close;
  $("excelPreviewSave").onclick=function(){
    try{
      var data=XLSX.write(wb,{bookType:"xlsx",type:"array",compression:true});
      if(data instanceof ArrayBuffer)data=new Uint8Array(data);
      close();outFile(name,data);
    }catch(e){say("xmsg","تعذر تجهيز ملف Excel للحفظ","bad")}
  };
  showSheet(0);
}
function archiveBaseSalary(g){return g.recs&&g.recs.length?salaryForRow(g.recs[g.recs.length-1].r):0}
// [06] إنشاء ملف Excel
function exportXlsx(){
  if(noData())return;
  if(window.salaryLibrariesReady&&!window.salaryLibrariesLoaded){
    say("xmsg","جاري تحميل مكتبات التصدير، انتظر لحظة…");
    window.salaryLibrariesReady.then(function(){exportXlsx()}).catch(function(){say("xmsg","تعذر تحميل مكتبة Excel. تحقق من اتصال الإنترنت ثم أعد المحاولة.","bad")});
    return;
  }
  if(typeof XLSX==="undefined"){say("xmsg","مكتبة الإكسل لم تُحمّل. تحقق من اتصال الإنترنت ثم أعد المحاولة.","bad");return}
  var tx=window.appTranslate||function(v){return v},en=S.cfg&&S.cfg.lang==="en";
  var gs=fgrp(),t=sums(gs),n=gs.length,L=n+1,baseTotal=gs.reduce(function(a,g){return a+archiveBaseSalary(g)},0);
  var currencyCode=S.cfg&&S.cfg.currency||"AED",currencySymbol=window.salaryCurrencySymbol?window.salaryCurrencySymbol():"د.إ";
  function moneyHeading(ar,enText){return (en?enText:ar)+" ("+(en?currencyCode:currencySymbol)+")"}
  var a1=[[tx("العامل"),tx("عدد القيود"),moneyHeading("الراتب الأساسي","Base salary"),moneyHeading("السلف","Advance"),tx("الغياب (أيام)"),moneyHeading("خصم الغياب","Absence deduction"),moneyHeading("إجمالي المستحقات بعد الخصم","Total due after deductions"),moneyHeading("المبلغ المستلم","Amount received"),moneyHeading("المتبقي غير المستلم","Remaining unpaid"),tx("الحالة")]];
  gs.forEach(function(g){a1.push([g.name,g.n,archiveBaseSalary(g),g.adv,g.abs,g.ded,g.net,g.rec,g.pend,tx(stGrp(g))])});
  function S_(c,v){return {t:"n",f:"SUM("+c+"2:"+c+L+")",v:v}}
  a1.push([tx("الإجمالي"),S_("B",t.n),S_("C",baseTotal),S_("D",t.adv),S_("E",t.abs),S_("F",t.ded),S_("G",t.net),S_("H",t.rec),S_("I",t.pend),""]);
  a1.push([tx("مجموع السلف"),"","","","","","","",{t:"n",f:"SUM(D2:D"+L+")",v:t.adv},""]);
  a1.push([tx("إجمالي المستحقات بعد الخصم"),"","","","","","","",{t:"n",f:"SUM(G2:G"+L+")",v:t.net},""]);
  a1.push([tx("مجموع الراتب المستلم"),"","","","","","","",{t:"n",f:"SUM(H2:H"+L+")",v:t.rec},""]);
  a1.push([tx("مجموع الراتب المتبقي (لم يُستلم)"),"","","","","","","",{t:"n",f:"SUM(I2:I"+L+")",v:t.pend},""]);
  var a2=[[tx("التاريخ"),tx("العامل"),tx("الراتب الأساسي"),tx("السلف"),tx("تاريخ السلفة"),tx("الغياب"),tx("خصم الغياب"),tx("المجموع بعد الخصم"),tx("الحالة")]];
  frows(gs).forEach(function(r,i){var k=i+2;a2.push([r.date,canon(r.name),salaryForRow(r),r.adv,r.advDt||"",r.abs,(r.rate>0?dedOf(r):{t:"n",f:"ROUND(C"+k+"/30*F"+k+",2)",v:dedOf(r)}),{t:"n",f:"C"+k+"-D"+k+"-G"+k,v:netOf(r)},tx(stRec(r))])});
  var w1=XLSX.utils.aoa_to_sheet(a1),w2=XLSX.utils.aoa_to_sheet(a2),wb=XLSX.utils.book_new();
  w1["!cols"]=[{wch:28},{wch:13},{wch:19},{wch:17},{wch:15},{wch:19},{wch:27},{wch:22},{wch:27},{wch:64}];
  w2["!cols"]=[{wch:16},{wch:26},{wch:19},{wch:17},{wch:16},{wch:14},{wch:19},{wch:22},{wch:64}];
  w1["!rows"]=[{hpt:34}].concat(Array.from({length:a1.length-1},function(){return {hpt:32}}));
  w2["!rows"]=[{hpt:34}].concat(Array.from({length:a2.length-1},function(){return {hpt:32}}));
  XLSX.utils.book_append_sheet(wb,w1,tx("أرشيف الرواتب"));XLSX.utils.book_append_sheet(wb,w2,tx("تفاصيل القيود"));
  wb.Workbook={Views:[{RTL:!en},{RTL:!en}]};
  showExcelPreview(wb,fname(gs,".xlsx"));
}
function pdfPage(rows,no,pages,t){
  var tx=window.appTranslate||function(v){return v},en=S.cfg&&S.cfg.lang==="en";
  function pdfTextColor(bg){return "#000000"}
  var pageBg="#ffffff",headBg="#d1fae5",rowBg1="#ffffff",rowBg2="#f3f8f5",summaryBg="#ffffff";
  var pageText=pdfTextColor(pageBg),headText=pdfTextColor(headBg),rowText1=pdfTextColor(rowBg1),rowText2=pdfTextColor(rowBg2),summaryText=pdfTextColor(summaryBg);
  var w=[100,44,76,60,50,100,304],h="<div id='pdfArchivePage' style='width:794px;height:1123px;box-sizing:border-box;padding:30px;background:#fff;color:#000000!important;direction:"+(en?"ltr":"rtl")+";font-family:Tahoma,Arial,sans-serif;overflow:hidden'><style>#pdfArchivePage,#pdfArchivePage *{color:#000000!important;-webkit-text-fill-color:#000000!important}</style>";
  h+="<div style='font-size:27px;font-weight:700;margin-bottom:8px;line-height:1.5;color:"+pageText+"!important'>"+tx("أرشيف الرواتب")+" — "+'<span data-no-translate="true">'+esc(S.co||"")+'</span>'+"</div><div style='font-size:15px;color:"+pageText+"!important;margin-bottom:20px;line-height:1.7'>"+tx("تاريخ التقرير")+": "+today()+($("q").value.trim()?" | "+tx("بحث")+": "+'<span data-no-translate="true">'+esc($("q").value.trim())+'</span>':"")+" | "+tx("صفحة")+" "+no+" "+tx("من")+" "+pages+"</div>";
  h+="<table style='width:100%;border-collapse:collapse;table-layout:fixed;font-size:16px;line-height:1.65;color:"+pageText+"!important'><tr style='background:"+headBg+"'>"+["العامل","القيود","الراتب الأساسي","السلف","الغياب","المجموع بعد الخصم","الحالة"].map(function(x,i){return "<th style='background:"+headBg+";border:1.5px solid #0f766e;padding:10px 5px;width:"+w[i]+"px;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;vertical-align:middle;color:"+headText+"!important;background-color:"+headBg+"!important;font-size:15px;font-weight:700;line-height:1.5'>"+tx(x)+"</th>"}).join("")+"</tr>";
  rows.forEach(function(g,ri){h+="<tr style='height:auto;background:"+(ri%2===0?rowBg1:rowBg2)+"'>"+[g.name,g.n,g.sal,g.adv,g.abs,g.net,tx(stGrp(g))].map(function(v,i){return "<td style='border:1px solid #0f766e;padding:"+(i==6?"10px 8px":"9px 5px")+";text-align:"+(i==6?(en?"left":"right"):"center")+(i==5?";font-weight:700;font-size:17px":"")+(i==6?";width:"+w[6]+"px;max-width:"+w[6]+"px;white-space:normal;overflow-wrap:anywhere;word-break:break-word;line-height:1.65;vertical-align:middle;box-sizing:border-box;font-size:15px":";font-size:16px")+";color:"+(ri%2===0?rowText1:rowText2)+"!important;background-color:"+(ri%2===0?rowBg1:rowBg2)+"'>"+(i==6?"<div style='display:block;width:100%;max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:break-word;line-height:1.65;box-sizing:border-box;color:"+(ri%2===0?rowText1:rowText2)+"!important'>"+esc(v)+"</div>":i==0?"<span data-no-translate='true'>"+esc(v)+"</span>":esc(v))+"</td>"}).join("")+"</tr>"});
  h+="</table>";
  if(no===pages)h+="<div style='margin-top:20px;font-size:15px;line-height:2;border:1.5px solid #0f766e;padding:14px;color:"+summaryText+"!important;background-color:"+summaryBg+"!important'>"+tx("عدد العمال")+": "+t.cnt+" | "+tx("عدد القيود")+": "+t.n+" | "+tx("إجمالي الراتب الأساسي")+": "+t.sal+"<br>"+tx("مجموع السلف")+": <b>"+t.adv+"</b> "+tx("درهم")+"<br>"+tx("مجموع الراتب بعد خصم السلف والغياب")+": <b>"+t.net+"</b> "+tx("درهم")+"<br>"+tx("مجموع الراتب المستلم")+": <b>"+t.rec+"</b> "+tx("درهم")+"<br>"+tx("مجموع الراتب المتبقي (لم يُستلم)")+": <b>"+t.pend+"</b> "+tx("درهم")+"</div>";
  return h+"</div>";
}
// [06] إنشاء ملفات PDF
function exportPdf(){
  if(noData())return;
  if(window.salaryLibrariesReady&&!window.salaryLibrariesLoaded){
    say("xmsg","جاري تحميل مكتبات التصدير، انتظر لحظة…");
    window.salaryLibrariesReady.then(function(){exportPdf()}).catch(function(){say("xmsg","تعذر تحميل مكتبات PDF. تحقق من اتصال الإنترنت ثم أعد المحاولة.","bad")});
    return;
  }
  if(!window.html2canvas||!window.jspdf){say("xmsg","مكتبات PDF لم تُحمّل. تحقق من اتصال الإنترنت ثم أعد المحاولة.","bad");return}
  var preview=window.open("about:blank","_blank");
  say("xmsg","جاري تجهيز معاينة الـPDF…");
  var gs=fgrp(),per=10,pages=Math.ceil(gs.length/per),t=sums(gs),i=0,host=document.createElement("div");
  t.cnt=gs.length;host.style.cssText="position:fixed;left:-10000px;top:0";document.body.appendChild(host);
  var pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight();
  function next(){
    if(i>=pages){document.body.removeChild(host);var blob=pdf.output("blob"),url=URL.createObjectURL(blob);if(preview){preview.location.href=url;say("xmsg","تم تجهيز معاينة PDF. راجع الملف في النافذة الجديدة، ثم استخدم زر المشاركة أو الحفظ في المتصفح لحفظه.","ok");setTimeout(function(){URL.revokeObjectURL(url)},300000)}else{URL.revokeObjectURL(url);outFile(fname(gs,".pdf"),pdf.output("arraybuffer"))}return}
    host.innerHTML=pdfPage(gs.slice(i*per,(i+1)*per),i+1,pages,t);
    Promise.resolve(document.fonts&&document.fonts.ready).then(function(){return window.html2canvas(host.firstChild,{scale:3,backgroundColor:"#ffffff",useCORS:true,logging:false})}).then(function(cv){
      if(i)pdf.addPage();pdf.addImage(cv.toDataURL("image/png"),"PNG",0,0,pw,ph);i++;next();
    }).catch(function(){document.body.removeChild(host);say("xmsg","تعذر تجهيز الـPDF","bad")});
  }
  next();
}
$("xl").onclick=exportXlsx;$("pd").onclick=exportPdf;
$("deleteArchive").onclick=function(){if(!S.rows.length){say("xmsg","الأرشيف فاضي");return}if(!confirm("هل أنت متأكد من حذف الأرشيف كله؟ لا يمكن التراجع عن هذا الحذف."))return;S.rows=[];if(!save()){renderAll();say("xmsg","تعذر حذف الأرشيف لأن التغيير لم يُحفظ. البيانات السابقة ما زالت موجودة.","bad");return}renderArch();if(typeof renderEmps==="function")renderEmps();say("xmsg","تم حذف جميع سجلات الأرشيف. بيانات الموظفين والإعدادات محفوظة.","ok")};
function setRecv(v){recv=v;if(v!=="جزئي")recvAmount=0;$("yes").className="yes"+(v==="نعم"?" on":"");$("no").className="no"+(v==="لا"?" on":"");$("partRecv").className="no"+(v==="جزئي"?" on":"");$("recvAmountWrap").hidden=v!=="جزئي";if(v==="جزئي")$("recvAmountInput").focus()}
$("yes").onclick=function(){setRecv("نعم")};$("no").onclick=function(){setRecv("لا")};$("partRecv").onclick=function(){setRecv("جزئي")};
["sal","adv","abs","rate"].forEach(function(i){$(i).onchange=calc});
$("q").oninput=renderArch;
$("co").oninput=function(){S.co=$("co").value;if(!save())$("co").value=S.co||"GCC";var ct=$("coTag"),cn=String(S.co||"").trim();ct.textContent=cn;ct.style.display=cn?"block":"none"};
$("addEmp").onclick=function(){
  var n=$("newName").value.trim();
  if(!n){say("emsg","اكتب اسم الموظف","bad");return}
  if(canon(n)!==n||S.emps.indexOf(n)>-1){say("emsg","الموظف موجود بالفعل","bad");return}
  S.emps.push(n);if(!save()){renderAll();return}$("newName").value="";renderAll();say("emsg","تمت إضافة الموظف ✓","ok");
};
// [07] التحقق من بيانات الراتب وإضافتها إلى الأرشيف
$("transfer").onclick=function(){
  var raw=$("emp").value.trim(),net=calc();
  if(!raw){say("msg","اكتب اسم العامل","bad");return}
  if(net===null){say("msg","اختار الراتب الأساسي","bad");return}
  if(S.rows.length>=500){say("msg","الأرشيف امتلأ","bad");return}
  var partialAmount=0;if(recv==="جزئي"){partialAmount=Number($("recvAmountInput").value);if(!isFinite(partialAmount)||partialAmount<=0||partialAmount>net){say("msg","اكتب المبلغ المستلم بشكل صحيح، ولا يتجاوز المجموع المستحق.","bad");return}}
  var name=canon(raw),had=S.rows.some(function(r){return nk(r.name)===nk(name)});
  if(S.emps.indexOf(name)<0)S.emps.push(name);
  var savedRecv=recv==="جزئي"&&r2(partialAmount)>=r2(net)?"نعم":recv;
  S.rows.push({date:$("dt").value||today(),co:S.co,name:name,sal:parseFloat($("sal").value),adv:parseFloat($("adv").value)||0,advDt:$("advDt").value,abs:parseFloat($("abs").value)||0,rate:parseFloat($("rate").value)||0,recv:savedRecv,receivedAmount:savedRecv==="جزئي"?r2(partialAmount):0});
  if(!save()){renderAll();return}renderAll();
  $("emp").value="";$("sal").value="";$("adv").value="";$("advDt").value="";$("abs").value="";$("rate").value="";$("recvAmountInput").value="";setRecv("لا");calc();
  say("msg",had?"تمت الإضافة على نفس الاسم: "+name+" ✓":"تم الحفظ في الأرشيف ✓","ok");
};
load();$("co").value=S.co||"GCC";$("dt").value=today();
opts($("sal"),1500,10000,100,"— اختار —");opts($("adv"),10,2000,10,"— بدون سلف —");var ah="<option value=''>— بدون غياب —</option>";for(var av=0.5;av<=30;av+=0.5){var al=av===0.5?"نص يوم":av===1?"يوم":String(av)+" يوم";ah+="<option value='"+av+"'>"+al+"</option>"}$("abs").innerHTML=ah;opts($("rate"),10,100,10,"— افتراضي (الراتب ÷ 30) —");
renderAll();calc();
