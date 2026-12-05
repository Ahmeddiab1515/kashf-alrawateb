
(function(){
  var specs=[
    {key:"xlsx",test:function(){return !!window.XLSX},urls:[
      "./node_modules/xlsx/dist/xlsx.full.min.js",
      "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js",
      "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
      "https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js"
    ]},
    {key:"html2canvas",test:function(){return typeof window.html2canvas==="function"},urls:[
      "./node_modules/html2canvas/dist/html2canvas.min.js",
      "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
      "https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js"
    ]},
    {key:"jspdf",test:function(){return !!(window.jspdf&&window.jspdf.jsPDF)},urls:[
      "./node_modules/jspdf/dist/jspdf.umd.min.js",
      "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
      "https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js"
    ]}
  ];
  function loadOne(spec){
    if(spec.test())return Promise.resolve(true);
    var index=0;
    function attempt(){
      if(spec.test())return Promise.resolve(true);
      if(index>=spec.urls.length)return Promise.reject(new Error("تعذر تحميل "+spec.key));
      var src=spec.urls[index++],script=document.createElement("script"),settled=false;
      return new Promise(function(resolve,reject){
        var timer=setTimeout(function(){finish(false)},10000);
        function finish(ok){
          if(settled)return;settled=true;clearTimeout(timer);
          script.onload=script.onerror=null;
          if(ok&&spec.test())resolve(true);
          else{script.remove();attempt().then(resolve,reject)}
        }
        script.src=src;
        script.async=true;
        script.onload=function(){finish(spec.test())};
        script.onerror=function(){finish(false)};
        document.head.appendChild(script);
      });
    }
    return attempt();
  }
  window.salaryLibrariesLoaded=false;
  window.salaryLibrariesReady=specs.reduce(function(chain,spec){
    return chain.then(function(){return loadOne(spec)});
  },Promise.resolve()).then(function(){
    window.salaryLibrariesLoaded=true;
    return true;
  }).catch(function(error){
    window.salaryLibrariesLoaded=false;
    console.error("تعذر تحميل مكتبات التصدير:",error);
    throw error;
  });
})();
