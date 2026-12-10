const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
const outputDir = path.join(root, "test-results");
const viewports = [
  { name: "phone-320", width: 320, height: 640 },
  { name: "phone-360", width: 360, height: 740 },
  { name: "phone-375", width: 375, height: 812 },
  { name: "phone-390", width: 390, height: 844 },
  { name: "phone-430", width: 430, height: 932 },
  { name: "tablet-600", width: 600, height: 900 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1024", width: 1024, height: 768 },
  { name: "desktop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 }
];
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const target = path.resolve(root, "." + pathname);
  if (!target.startsWith(root + path.sep) && target !== root) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  fs.stat(target, (statError, stat) => {
    const file = statError || stat.isDirectory() ? path.join(target, "index.html") : target;
    fs.readFile(file, (readError, data) => {
      if (readError) {
        res.writeHead(404).end("Not found");
        return;
      }
      res.writeHead(200, {
        "content-type": mime[path.extname(file)] || "application/octet-stream",
        "cache-control": "no-store"
      });
      res.end(data);
    });
  });
});

(async () => {
  fs.mkdirSync(outputDir, { recursive: true });
  await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  const results = [];
  const failures = [];

  try {
    for (const viewport of viewports) {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        isMobile: viewport.width <= 430,
        hasTouch: viewport.width <= 430
      });
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));

      try {
        const response = await page.goto("http://127.0.0.1:4173/index.html", {
          waitUntil: "domcontentloaded",
          timeout: 30000
        });
        if (!response || !response.ok()) {
          throw new Error("Main page failed to load.");
        }

        // Wait for the real splash sequence to finish before interacting with the app.
        // The first-backup prompt is intentionally shown after DOMContentLoaded and can
        // overlap the splash, so checking it only once shortly after navigation is racy.
        await page.waitForLoadState("load", { timeout: 30000 });
        await page.locator("#splash").waitFor({ state: "detached", timeout: 15000 }).catch(async () => {
          const splash = page.locator("#splash");
          if (await splash.count() && await splash.isVisible().catch(() => false)) {
            throw new Error("Splash screen did not finish before responsive checks.");
          }
        });

        const backupPrompt = page.locator("#firstBackupPrompt");
        await backupPrompt.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
        if (await backupPrompt.isVisible().catch(() => false)) {
          const skip = page.locator("#skipOldBackup");
          if (!(await skip.isVisible().catch(() => false))) {
            throw new Error("First-backup prompt is visible but its 'Not now' button is unavailable.");
          }
          await skip.click();
          await backupPrompt.waitFor({ state: "detached", timeout: 5000 });
        }

        const tabButtons = page.locator('nav[aria-label="التنقل الرئيسي"] > button[data-t]');
        const tabCount = await tabButtons.count();
        if (tabCount !== 4) {
          throw new Error("Expected four main navigation tabs; found " + tabCount);
        }

        const screenMeasurements = [];
        for (const tab of ["0", "1", "2", "3"]) {
          const button = page.locator('nav[aria-label="التنقل الرئيسي"] > button[data-t="' + tab + '"]');
          await button.click();
          await page.waitForTimeout(120);
          const screenId = "#t" + tab;
          const screen = page.locator(screenId);
          const visible = await screen.isVisible().catch(() => false);
          if (!visible) {
            throw new Error("Screen " + screenId + " did not become visible.");
          }

          const measurement = await page.evaluate((id) => {
            const root = document.documentElement;
            const body = document.body;
            const screen = document.querySelector(id);
            const nav = document.querySelector('nav[aria-label="التنقل الرئيسي"]');
            const rect = element => {
              if (!element) return null;
              const r = element.getBoundingClientRect();
              return {
                left: Math.round(r.left * 100) / 100,
                right: Math.round(r.right * 100) / 100,
                width: Math.round(r.width * 100) / 100
              };
            };
            const overflowCandidates = [...document.querySelectorAll("body *")]
              .filter(el => {
                const style = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                return style.display !== "none" &&
                  style.visibility !== "hidden" &&
                  r.width > 0 &&
                  r.right > window.innerWidth + 1 &&
                  r.left < window.innerWidth;
              })
              .slice(0, 12)
              .map(el => ({
                tag: el.tagName.toLowerCase(),
                id: el.id || null,
                className: typeof el.className === "string" ? el.className.slice(0, 100) : null,
                ...rect(el)
              }));
            return {
              viewport: { width: window.innerWidth, height: window.innerHeight },
              document: {
                clientWidth: root.clientWidth,
                scrollWidth: Math.max(root.scrollWidth, body.scrollWidth),
                horizontalOverflow: Math.max(root.scrollWidth, body.scrollWidth) > root.clientWidth + 1
              },
              screen: rect(screen),
              navigation: rect(nav),
              overflowCandidates
            };
          }, screenId);

          screenMeasurements.push({ tab, ...measurement });
          if (measurement.document.horizontalOverflow) {
            failures.push({
              viewport: viewport.name,
              tab,
              issue: "Horizontal page overflow",
              details: measurement
            });
          }
          if (measurement.screen && (measurement.screen.left < -1 || measurement.screen.right > viewport.width + 1)) {
            failures.push({
              viewport: viewport.name,
              tab,
              issue: "Main screen extends beyond viewport",
              details: measurement
            });
          }
          if (measurement.navigation && (measurement.navigation.left < -1 || measurement.navigation.right > viewport.width + 1)) {
            failures.push({
              viewport: viewport.name,
              tab,
              issue: "Navigation extends beyond viewport",
              details: measurement
            });
          }
        }

        if (pageErrors.length) {
          failures.push({ viewport: viewport.name, issue: "Browser JavaScript errors", details: pageErrors });
        }

        const screenshotPath = path.join(outputDir, viewport.name + ".png");
        await page.screenshot({ path: screenshotPath, fullPage: true });
        results.push({
          viewport,
          status: failures.some(item => item.viewport === viewport.name) ? "FAIL" : "PASS",
          screens: screenMeasurements,
          screenshot: "test-results/" + viewport.name + ".png",
          pageErrors
        });
      } catch (error) {
        failures.push({
          viewport: viewport.name,
          issue: "Test execution error",
          details: error.message
        });
        results.push({ viewport, status: "ERROR", error: error.message });
      } finally {
        await page.close();
      }
    }

    const report = {
      generatedAt: new Date().toISOString(),
      testedBranch: process.env.GITHUB_REF_NAME || "local",
      testedCommit: process.env.GITHUB_SHA || "local",
      viewportCount: viewports.length,
      passed: results.filter(item => item.status === "PASS").length,
      failed: results.filter(item => item.status !== "PASS").length,
      results,
      failures
    };
    fs.writeFileSync(path.join(outputDir, "responsive-report.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({
      result: failures.length ? "FAIL" : "PASS",
      viewportCount: report.viewportCount,
      passed: report.passed,
      failed: report.failed,
      failures
    }, null, 2));

    if (failures.length) process.exitCode = 1;
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
