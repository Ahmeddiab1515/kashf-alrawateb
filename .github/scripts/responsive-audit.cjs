const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
const out = path.join(root, "responsive-audit-results");
fs.mkdirSync(out, { recursive: true });
const widths = [320, 390, 768, 1366, 1920];
const tabs = ["0", "1", "2", "3"];
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8", ".webmanifest":"application/manifest+json; charset=utf-8", ".svg":"image/svg+xml" };

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const target = path.resolve(root, "." + pathname);
  if (!target.startsWith(root + path.sep) && target !== root) { res.writeHead(403).end(); return; }
  fs.stat(target, (err, stat) => {
    const file = err || stat.isDirectory() ? path.join(target, "index.html") : target;
    fs.readFile(file, (readErr, data) => {
      if (readErr) { res.writeHead(404).end("Not found"); return; }
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
      res.end(data);
    });
  });
});

(async () => {
  await new Promise(resolve => server.listen(4174, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  const report = { widths, testedAt: new Date().toISOString(), results: [], note: "Checks visible layout overflow; decorative pseudo-elements clipped by overflow:hidden/clip are not counted." };
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1, isMobile: width <= 390, hasTouch: width <= 390 });
      const pageErrors = [];
      page.on("pageerror", e => pageErrors.push(e.message));
      const response = await page.goto("http://127.0.0.1:4174/index.html", { waitUntil: "domcontentloaded", timeout: 30000 });
      if (!response || !response.ok()) throw new Error("App failed to load at width " + width);
      await page.waitForTimeout(1800);
      const skip = page.locator("#skipOldBackup");
      if (await skip.count() && await skip.isVisible().catch(() => false)) {
        await skip.click().catch(() => {});
        await page.waitForTimeout(250);
      }
      const widthResult = { viewportWidth: width, tabs: [], pageErrors };
      for (const tab of tabs) {
        const button = page.locator('nav[aria-label="التنقل الرئيسي"] > button[data-t="' + tab + '"]');
        if (await button.count()) {
          await button.click();
          await page.waitForTimeout(180);
        }
        const metrics = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const visible = el => {
            const s = getComputedStyle(el), r = el.getBoundingClientRect();
            return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) !== 0 && r.width > 0 && r.height > 0;
          };
          const active = document.querySelector(".tab.on");
          const candidates = [...document.querySelectorAll("body, main, .tab.on, .tab.on .card, .tab.on input, .tab.on select, .tab.on button, .tab.on table, .tab.on .stats, .tab.on .stat, nav[aria-label='التنقل الرئيسي']")].filter(visible);
          const overflow = candidates.filter(el => {
            const style = getComputedStyle(el);
            // Ignore scrollWidth caused only by decorative content intentionally clipped by the component.
            return el.scrollWidth > el.clientWidth + 3 && !["hidden", "clip"].includes(style.overflowX);
          }).map(el => ({
            selector: el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.classList.length ? "." + [...el.classList].slice(0,2).join(".") : ""),
            clientWidth: el.clientWidth, scrollWidth: el.scrollWidth
          })).slice(0, 30);
          const outside = candidates.map(el => {
            const r = el.getBoundingClientRect();
            return { el, right: r.right, left: r.left };
          }).filter(x => x.right > vw + 3 || x.left < -3).map(x => ({
            selector: x.el.tagName.toLowerCase() + (x.el.id ? "#" + x.el.id : "") + (x.el.classList.length ? "." + [...x.el.classList].slice(0,2).join(".") : ""),
            left: Math.round(x.left), right: Math.round(x.right), viewport: vw
          })).slice(0, 30);
          return {
            documentWidth: document.documentElement.scrollWidth,
            bodyWidth: document.body.scrollWidth,
            viewportWidth: vw,
            horizontalPageOverflow: document.documentElement.scrollWidth > vw + 3 || document.body.scrollWidth > vw + 3,
            activeTab: active ? active.id : null,
            overflowingElements: overflow,
            elementsOutsideViewport: outside
          };
        });
        widthResult.tabs.push({ tab, ...metrics });
      }
      await page.screenshot({ path: path.join(out, "viewport-" + width + ".png"), fullPage: true });
      report.results.push(widthResult);
      await page.close();
    }
    fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
    const totalPages = report.results.reduce((n, r) => n + r.tabs.length, 0);
    const pageOverflows = report.results.flatMap(r => r.tabs.filter(t => t.horizontalPageOverflow).map(t => ({ width: r.viewportWidth, tab: t.tab })));
    const internal = report.results.flatMap(r => r.tabs.filter(t => t.overflowingElements.length || t.elementsOutsideViewport.length).map(t => ({ width: r.viewportWidth, tab: t.tab, internalOverflowCount: t.overflowingElements.length, outsideCount: t.elementsOutsideViewport.length })));
    console.log(JSON.stringify({ result: "AUDIT_COMPLETED", viewports: widths, tabsPerViewport: tabs.length, pagesChecked: totalPages, pageOverflows, internalLayoutFindings: internal, javascriptErrors: report.results.flatMap(r => r.pageErrors.map(error => ({ width: r.viewportWidth, error }))) }, null, 2));
    fs.writeFileSync(path.join(out, "summary.txt"), [
      "Responsive layout audit",
      "Viewports: " + widths.join(", "),
      "Screens checked: " + totalPages,
      "Page-level horizontal overflow: " + pageOverflows.length,
      "Screens with internal overflow / out-of-bounds elements: " + internal.length,
      "JavaScript errors: " + report.results.reduce((n, r) => n + r.pageErrors.length, 0),
      "",
      "Detailed results are in report.json. Screenshots are provided for every viewport.",
      "This workflow is diagnostic only and does not modify or publish the application."
    ].join("\n"));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
