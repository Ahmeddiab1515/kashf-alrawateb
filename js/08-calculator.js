
(function(){
var fab=document.createElement("button");fab.type="button";fab.className="fab";fab.setAttribute("aria-label","calculator");
fab.innerHTML='<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7"/><path d="M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/></svg>';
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
