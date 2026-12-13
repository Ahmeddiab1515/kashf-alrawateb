const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "../..");
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json; charset=utf-8", ".svg":"image/svg+xml" };
const server = http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);
  const target=path.resolve(root,"."+pathname);
  if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403).end();return;}
  fs.readFile(target,(err,data)=>{if(err){res.writeHead(404).end("Not found");return;}res.writeHead(200,{"content-type":types[path.extname(target)]||"application/octet-stream"});res.end(data);});
});
(async()=>{
  await new Promise(resolve=>server.listen(4174,"127.0.0.1",resolve));
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
    await page.goto("http://127.0.0.1:4174/index.html",{waitUntil:"domcontentloaded"});
    await page.locator("#employeesVoiceSearch").waitFor({state:"attached",timeout:10000});
    const ui=await page.evaluate(()=>({
      button:!!document.querySelector("#employeesVoiceSearch"),
      label:document.querySelector("#employeesVoiceSearch")?.getAttribute("aria-label"),
      status:!!document.querySelector("#voiceSearchStatus"),
      searchId:document.querySelector("#employeesSearch")?.id,
      model:window.__offlineVoiceSearchModel,
      ready:window.__offlineVoiceSearchReady
    }));
    if(!ui.button||!ui.status||ui.searchId!=="employeesSearch"||ui.model!=="onnx-community/whisper-tiny"||!ui.ready)
      throw new Error("Offline voice-search UI failed: "+JSON.stringify(ui));
    if(errors.length) throw new Error("Browser errors: "+errors.join(" | "));
    console.log(JSON.stringify({result:"PASS",ui},null,2));
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
