
(function(){
  function updateEmployeeOverview(){
    if(typeof S==="undefined"||typeof grp!=="function")return;
    var gs=grp(),tot=typeof sums==="function"?sums(gs):{net:0};
    var count=document.getElementById("employeesCount"),total=document.getElementById("employeesTotal"),dues=document.getElementById("employeesDues");
    if(count)count.textContent=S.emps.length+" موظف";
    if(total)total.textContent=S.emps.length.toLocaleString("en-US");
    if(dues)dues.textContent=(Number(tot.net)||0).toLocaleString("en-US")+" "+(window.salaryCurrencySymbol?window.salaryCurrencySymbol():"د.إ");
  }
  function filterEmployees(){
    var field=document.getElementById("employeesSearch"),q=field?String(field.value||"").trim().toLowerCase():"";
    document.querySelectorAll("#elist .emp").forEach(function(card){var name=String(card.getAttribute("data-employee-name")||"").toLowerCase();card.style.display=!q||name.indexOf(q)!==-1?"":"none"});
  }
  var search=document.getElementById("employeesSearch");if(search)search.addEventListener("input",filterEmployees);
  if(typeof renderAll==="function"){var previous=renderAll;renderAll=function(){previous();updateEmployeeOverview();filterEmployees()}}
  if(typeof renderEmps==="function"){var previousEmps=renderEmps;renderEmps=function(){previousEmps();filterEmployees()}}
  updateEmployeeOverview();filterEmployees();
})();
