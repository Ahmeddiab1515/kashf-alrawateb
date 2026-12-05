const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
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
  await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const pageErrors = [];
  const failedLocalResponses = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("response", response => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      failedLocalResponses.push({ status: response.status(), url: response.url() });
    }
  });
  try {
    const response = await page.goto("http://127.0.0.1:4173/index.html", { waitUntil: "domcontentloaded", timeout: 30000 });
    if (!response || !response.ok()) throw new Error("The app's main page did not load successfully.");
    await page.waitForTimeout(5000);
    const snapshot = await page.evaluate(() => ({
      title: document.title,
      bodyTextLength: (document.body?.innerText || "").trim().length,
      scriptCount: document.scripts.length,
      stylesheetCount: document.querySelectorAll('link[rel="stylesheet"]').length,
      failedAssetHints: [...document.querySelectorAll('script[src],link[rel="stylesheet"][href]')]
        .filter(el => !el.sheet && el.tagName === "LINK")
        .map(el => el.href)
    }));
    if (!snapshot.title.trim()) throw new Error("The page title is empty.");
    if (snapshot.bodyTextLength < 20) throw new Error("The page body appears empty.");
    if (pageErrors.length) throw new Error("Browser JavaScript errors: " + pageErrors.join(" | "));
    if (failedLocalResponses.length) throw new Error("Local asset HTTP errors: " + JSON.stringify(failedLocalResponses));

    // Exercise real navigation and the employee add/search workflow in an isolated browser context.
    await page.locator('nav button[data-t="2"]').click();
    if (!(await page.locator('nav button[data-t="2"]').evaluate(el => el.classList.contains("on")))) {
      throw new Error("The employees tab did not become active.");
    }
    const testEmployee = "Browser Smoke Employee";
    await page.locator("#newName").fill(testEmployee);
    await page.locator("#addEmp").click();
    await page.locator("#elist").getByText(testEmployee, { exact: false }).waitFor({ state: "visible", timeout: 5000 });
    await page.locator("#employeesSearch").fill(testEmployee);
    await page.locator("#elist").getByText(testEmployee, { exact: false }).waitFor({ state: "visible", timeout: 5000 });
    await page.locator('nav button[data-t="0"]').click();
    if (!(await page.locator('nav button[data-t="0"]').evaluate(el => el.classList.contains("on")))) {
      throw new Error("The entry tab did not become active.");
    }
    if (pageErrors.length) throw new Error("Browser JavaScript errors after interaction: " + pageErrors.join(" | "));
    console.log(JSON.stringify({ result: "PASS", snapshot, exercised: ["navigation", "add employee", "employee search"] }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
