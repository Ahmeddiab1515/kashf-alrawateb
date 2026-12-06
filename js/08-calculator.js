
(function(){
var fab=document.createElement("button");fab.type="button";fab.className="fab";fab.setAttribute("aria-label","calculator");
fab.innerHTML='<svg class="calculator-drop-icon" viewBox="0 0 32 32" aria-hidden="true" style="width:31px;height:31px;stroke:none;overflow:visible"><defs><linearGradient id="calculatorDropGlass" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".96"/><stop offset=".28" stop-color="#bff8f1" stop-opacity=".78"/><stop offset=".62" stop-color="#67d8d0" stop-opacity=".62"/><stop offset="1" stop-color="#6366f1" stop-opacity=".82"/></linearGradient><linearGradient id="calculatorDropShine" x1="8" y1="7" x2="18" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs><path d="M16 2.8C13.8 6.2 5.3 15.1 5.3 20.2a10.7 10.7 0 0 0 21.4 0C26.7 15.1 18.2 6.2 16 2.8Z" fill="url(#calculatorDropGlass)" stroke="#ffffff" stroke-opacity=".88" stroke-width="1.25"/><path d="M11.2 12.2c1.7-2.2 3.2-4.2 4.8-6.3 1.1 1.5 2.1 2.8 3 4.1-2.2.9-4.5 2.4-6.2 5.1-.8 1.3-1.3 2.6-1.6 4.1-1.5-1.7-1.5-4.7 0-7Z" fill="url(#calculatorDropShine)"/><path d="M9.2 20.2c.3 3.2 2.7 5.5 5.8 6" fill="none" stroke="#ffffff" stroke-opacity=".78" stroke-width="1.35" stroke-linecap="round"/></svg>';
document.body.appendChild(fab);
var _st=showTab;showTab=function(n){_st(n);fab.style.display=(String(n)==="1")?"flex":"none"};
function parse(str){
  var t=str.match(/\d*\.?\d+|[+\u2212\u00d7\u00f7%]/g)||[],p=0;
  function peek(){return t[p]}
  function factor(){
    var v;
    if(peek()==="\u2212"){p++;return -factor()}
    v=parseFloat(t[p++]);if(isNaN(v))throw 1;
    while(peek()==="%"){p++;v=v/100}
    return v;
  }
  function term(){var v=factor();while(peek()==="\u00d7"||peek()==="\u00f7"){var o=t[p++],r=factor();if(o==="\u00f7"){if(r===0)throw 2;v=v/r}else v=v*r}return v}
  function expr(){var v=term();while(peek()==="+"||peek()==="\u2212"){var o=t[p++],r=term();v=o==="+"?v+r:v-r}return v}
  var out=expr();if(p<t.length)throw 1;return out;
}
function fmt(n){return String(Math.round(n*1e8)/1e8)}
function open(){
  var d=document.createElement("div");d.className="cl";d.id="clsheet";
  var c=document.createElement("div");c.className="clc";
  var h=document.createElement("div");h.className="clh";var tt=document.createElement("b");tt.textContent="الآلة الحاسبة";
  var x=document.createElement("button");x.type="button";x.textContent="\u00d7";
  h.appendChild(tt);h.appendChild(x);h.style.paddingRight="30px";
  c.style.width="min(92vw, 420px)";c.style.boxSizing="border-box";
  var resize=document.createElement("button");resize.type="button";resize.className="cl-resize-handle";
  resize.setAttribute("aria-label","اسحب الركن الأيمن العلوي لتكبير أو تصغير الآلة الحاسبة");
  resize.title="اسحب الركن لتغيير الحجم";
  resize.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M11 17l6-6M15 17l2-2"/></svg>';
  c.appendChild(resize);
  var resizeStart=null;
  c.style.maxHeight="none";c.style.overflow="visible";c.style.height="auto";c.style.zoom="1";
  resize.addEventListener("pointerdown",function(e){
    e.preventDefault();e.stopPropagation();
    var baseW=c.offsetWidth,baseH=c.scrollHeight;
    var startScale=parseFloat(c.style.zoom)||1;
    resizeStart={x:e.clientX,y:e.clientY,w:baseW,h:baseH,scale:startScale};
    if(resize.setPointerCapture)resize.setPointerCapture(e.pointerId);
  });
  resize.addEventListener("pointermove",function(e){
    if(!resizeStart)return;
    e.preventDefault();
    var delta=((e.clientX-resizeStart.x)-(e.clientY-resizeStart.y))/2;
    var maxScale=Math.min(1.25,(window.innerWidth-16)/resizeStart.w,(window.innerHeight-24)/resizeStart.h);
    maxScale=Math.max(.45,maxScale);
    var scale=Math.max(.45,Math.min(maxScale,resizeStart.scale+delta/resizeStart.w));
    c.style.zoom=String(scale);
    c.style.width=resizeStart.w+"px";
    c.style.height="auto";
  });
  function stopResize(){resizeStart=null}
  resize.addEventListener("pointerup",stopResize);
  resize.addEventListener("pointercancel",stopResize);
  var disp=document.createElement("div");disp.className="cld";var sm=document.createElement("small"),big=document.createElement("div");big.textContent="0";disp.appendChild(sm);disp.appendChild(big);
  var k=document.createElement("div");k.className="clk";
  function show(){big.textContent=ex===""?"0":ex}
  function press(v){
    if(v==="C"){ex="";sm.textContent=""}
    else if(v==="\u232b"){ex=ex.slice(0,-1)}
    else if(v==="="){
      if(!ex)return;
      try{var r=fmt(parse(ex));sm.textContent=ex+" =";ex=r}catch(e){sm.textContent="";ex="";big.textContent="خطأ";return}
    }else{
      var last=ex.slice(-1),isop=/[+\u2212\u00d7\u00f7]/.test(v);
      if(isop&&ex===""&&v!=="\u2212")return;
      if(isop&&/[+\u2212\u00d7\u00f7]/.test(last)){ex=ex.slice(0,-1)}
      if(v==="."&&/\.\d*$/.test(ex))return;
      if(v==="%"&&(ex===""||/[+\u2212\u00d7\u00f7%]/.test(last)))return;
      ex+=v;
    }
    show();
  }
  [["C","\u232b","%","\u00f7"],["7","8","9","\u00d7"],["4","5","6","\u2212"],["1","2","3","+"],["00","0",".","="]].forEach(function(row){row.forEach(function(v){
    var b=document.createElement("button");b.type="button";b.textContent=v;
    if("\u00f7\u00d7\u2212+%".indexOf(v)>-1)b.className="op";if(v==="=")b.className="eq";if(v==="C")b.className="cc";
    b.onclick=function(){press(v)};k.appendChild(b);
  })});
  c.appendChild(h);c.appendChild(disp);c.appendChild(k);d.appendChild(c);
  function close(){if(d.parentNode)d.parentNode.removeChild(d)}
  x.onclick=close;d.onclick=function(e){if(e.target===d)close()};
  document.body.appendChild(d);
}
fab.onclick=function(){if(!document.getElementById("clsheet"))open()};
})();
