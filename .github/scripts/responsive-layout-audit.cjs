const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
const out = path.join(root, "responsive-audit-artifacts");
fs.mkdirSync(out, { recursive: true });
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const target = path.resolve(root, "." + pathname);
  if (!target.startsWith(root + path.sep) && target !== root) { res.writeHead(403).end(); return; }
  fs.stat(target, (err, stat) => {
    const file = err || stat.isDirectory() ? path.join(target, "index.html") : target;
    fs.readFile(file, (readErr, data) => {
      if (readErr) { res.writeHead(404).end("Not found"); return; }
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "cache-control":"no-store" });
      res.end(data);
    });
  });
});

(async () => {
  await new Promise(resolve => server.listen(4175, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless:true });
  const results = [];
  try {
    for (const device of [
      { name:"mobile", width:390, height:844, scale:1, mobile:true },
      { name:"tablet", width:820, height:1180, scale:1, mobile:true },
      { name:"desktop", width:1440, height:900, scale:1, mobile:false }
    ]) {
      const context = await browser.newContext({
        viewport:{width:device.width,height:device.height},
        screen:{width:device.width,height:device.height},
        deviceScaleFactor:device.scale,
        isMobile:device.mobile,
        hasTouch:device.mobile
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      const failed = [];
      page.on("requestfailed", r => failed.push({url:r.url(),error:r.failure()?.errorText}));
      const response = await page.goto("http://127.0.0.1:4175/index.html", {waitUntil:"domcontentloaded",timeout:30000});
      if (!response || !response.ok()) throw new Error(device.name + ": app failed to load");
      await page.waitForTimeout(1800);
      await page.evaluate(() => {
        for (const id of ["splash","firstBackupPrompt","backupPrompt"]) {
          const el = document.getElementById(id);
          if (el) { el.style.setProperty("display","none","important"); el.style.setProperty("pointer-events","none","important"); }
        }
      });
      const metrics = await page.evaluate(() => {
        const rect = el => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {x:Math.round(r.x),width:Math.round(r.width),right:Math.round(r.right),height:Math.round(r.height)};
        };
        const bodyStyle = getComputedStyle(document.body);
        const htmlStyle = getComputedStyle(document.documentElement);
        const main = document.querySelector("main");
        const header = document.querySelector(".bar");
        const nav = document.querySelector("nav");
        const active = document.querySelector(".tab.on");
        const tabs = [...document.querySelectorAll(".tab")];
        const tabMetrics = tabs.map(tab => {
          const old = {display:tab.style.display,visibility:tab.style.visibility,position:tab.style.position};
          tab.style.setProperty("display","block","important");
          tab.style.setProperty("visibility","hidden","important");
          tab.style.setProperty("position","absolute","important");
          tab.style.setProperty("width","100%","important");
          const r = tab.getBoundingClientRect();
          const item = {id:tab.id,width:Math.round(r.width),scrollWidth:tab.scrollWidth,clientWidth:tab.clientWidth};
          tab.style.display=old.display; tab.style.visibility=old.visibility; tab.style.position=old.position;
          return item;
        });
        return {
          viewport:{width:innerWidth,height:innerHeight,documentWidth:document.documentElement.scrollWidth,bodyScrollWidth:document.body.scrollWidth},
          body:{...rect(document.body),maxWidth:bodyStyle.maxWidth},
          main:rect(main),header:rect(header),nav:rect(nav),
          activeTab:active?.id || null,
          tabs:tabMetrics,
          horizontalOverflow:document.documentElement.scrollWidth > innerWidth + 2 || document.body.scrollWidth > innerWidth + 2,
          desktopClass:document.documentElement.classList.contains("desktop-app"),
          loadedStylesheets:[...document.styleSheets].length
        };
      });
      await page.screenshot({path:path.join(out,device.name+".png"),fullPage:true});
      results.push({device:device.name,metrics,jsErrors:errors,failedRequests:failed.slice(0,12)});
      await context.close();
    }
    fs.writeFileSync(path.join(out,"report.json"),JSON.stringify(results,null,2));
    console.log(JSON.stringify({result:"AUDIT_COMPLETE",results},null,2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
