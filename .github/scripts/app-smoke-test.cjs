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
    const url = response.url();
    // The app intentionally tries optional local copies first, then falls back to CDN sources.
    // A missing local node_modules copy is expected in this static GitHub Pages project.
    if (url.startsWith("http://127.0.0.1:4173/") &&
        response.status() >= 400 &&
        !new URL(url).pathname.startsWith("/node_modules/")) {
      failedLocalResponses.push({ status: response.status(), url });
    }
  });
  try {
    const response = await page.goto("http://127.0.0.1:4173/index.html", { waitUntil: "domcontentloaded", timeout: 30000 });
    if (!response || !response.ok()) throw new Error("The app's main page did not load successfully.");
    const libraries = await page.evaluate(async () => {
      try {
        await window.salaryLibrariesReady;
        return { loaded: window.salaryLibrariesLoaded === true };
      } catch (error) {
        return { loaded: false, error: error.message };
      }
    });
    if (!libraries.loaded) throw new Error("Export libraries did not load: " + JSON.stringify(libraries));
    await page.waitForTimeout(1000);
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

    // Verify the fixed black default and the only two supported background choices.
    const initialTheme = await page.evaluate(() => ({
      background: getComputedStyle(document.body).backgroundColor,
      theme: document.documentElement.getAttribute("data-theme")
    }));
    if (initialTheme.background !== "rgb(17, 17, 17)" || initialTheme.theme !== "dark") {
      throw new Error("The app did not start with a black background: " + JSON.stringify(initialTheme));
    }
    const entryScreenBackground = await page.locator("#t0").evaluate(el => getComputedStyle(el).backgroundColor);
    if (entryScreenBackground !== "rgb(17, 17, 17)") throw new Error("Entry screen background is not charcoal: " + entryScreenBackground);

    // All editable fields across the app use the Add Employee field's green border.
    const entryFieldBorders = await page.locator("#t0 #emp, #t0 #dt, #t0 #sal").evaluateAll(els =>
      els.map(el => ({ id: el.id, border: getComputedStyle(el).borderTopColor }))
    );
    if (entryFieldBorders.length !== 3 || entryFieldBorders.some(item => item.border !== "rgba(34, 197, 94, 0.72)")) {
      throw new Error("Entry fields do not all use the app-wide green border: " + JSON.stringify(entryFieldBorders));
    }
    await page.locator("#emp").focus();
    if (await page.locator("#emp").evaluate(el => getComputedStyle(el).borderTopColor) !== "rgba(34, 197, 94, 0.72)") {
      throw new Error("Entry field border changed on focus.");
    }
    if (await page.locator("#firstBackupPrompt").count()) {
      const promptTextColors = await page.locator("#firstBackupPrompt *").evaluateAll(els => els.map(el => getComputedStyle(el).color));
      if (promptTextColors.some(color => color !== "rgb(255, 255, 255)")) throw new Error("First backup prompt text is not fully white: " + JSON.stringify(promptTextColors));
      await page.locator("#skipOldBackup").click();
      await page.locator("#firstBackupPrompt").waitFor({ state: "hidden", timeout: 5000 });
    }
    await page.locator('nav button[data-t="3"]').click();
    await page.locator("#appThemesToggle").click();
    if (await page.locator("#darkModeToggle").count()) throw new Error("The dark mode control is still present.");
    if (await page.getByText("الوضع الليلي", { exact: false }).count()) throw new Error("The dark mode label is still visible.");
    const choices = await page.locator("#bgChoices button[data-bg]").evaluateAll(els => els.map(el => el.getAttribute("data-bg")));
    if (JSON.stringify(choices) !== JSON.stringify(["#111111", "#064e3b"])) {
      throw new Error("Background choices are not limited to black and green: " + JSON.stringify(choices));
    }
    await page.locator('#bgChoices button[data-bg="#064e3b"]').click();
    const greenTheme = await page.evaluate(() => ({ background: getComputedStyle(document.body).backgroundColor, theme: document.documentElement.getAttribute("data-theme") }));
    if (greenTheme.background !== "rgb(17, 17, 17)" || greenTheme.theme !== "light") {
      throw new Error("Light theme did not retain the unified charcoal background: " + JSON.stringify(greenTheme));
    }
    await page.locator('#bgChoices button[data-bg="#111111"]').click();
    const blackTheme = await page.evaluate(() => ({ background: getComputedStyle(document.body).backgroundColor, theme: document.documentElement.getAttribute("data-theme") }));
    if (blackTheme.background !== "rgb(17, 17, 17)" || blackTheme.theme !== "dark") {
      throw new Error("Black background selection failed: " + JSON.stringify(blackTheme));
    }

    // Verify archive statistics sit directly on the charcoal archive screen, with no gray card fill.
    await page.locator('nav button[data-t="1"]').click();
    const archiveSearchBorder = await page.locator("#t1 .sbox").evaluate(el => getComputedStyle(el).borderTopColor);
    if (archiveSearchBorder !== "rgba(34, 197, 94, 0.72)") throw new Error("Archive search field container does not have the green border: " + archiveSearchBorder);
    const archiveScreenBackground = await page.locator("#t1").evaluate(el => getComputedStyle(el).backgroundColor);
    const archiveActionGlass = await page.locator('#t1 .archive-actions > .archive-action').evaluateAll(els =>
      els.map(el => {
        const style = getComputedStyle(el);
        return {
          background: style.backgroundColor,
          backgroundImage: style.backgroundImage,
          blur: style.backdropFilter || style.webkitBackdropFilter,
          border: style.borderTopColor
        };
      })
    );
    if (archiveActionGlass.length !== 3 || archiveActionGlass.some(item =>
      !item.blur.startsWith("blur(9px)") ||
      item.border !== "rgba(34, 197, 94, 0.72)" ||
      (!item.backgroundImage.includes("linear-gradient") && item.background !== "rgba(255, 255, 255, 0.055)")
    )) {
      throw new Error("Archive action cells must retain their independent green-edged glass styling: " + JSON.stringify(archiveActionGlass));
    }
    if (archiveScreenBackground !== "rgb(17, 17, 17)") throw new Error("Archive screen background is not charcoal: " + archiveScreenBackground);
    const archiveStats = await page.locator('#t1 .stats > .stat').evaluateAll(cards =>
      cards.map(card => getComputedStyle(card).backgroundColor)
    );
    if (archiveStats.length !== 6 || archiveStats.some(color => color !== "rgba(0, 0, 0, 0)")) {
      throw new Error("Archive statistic cards still have a separate background instead of showing the charcoal screen: " + JSON.stringify(archiveStats));
    }

    // Exercise real navigation and the employee add/search workflow in an isolated browser context.
    await page.locator('nav button[data-t="2"]').click();
    const employeesScreenBackground = await page.locator("#t2").evaluate(el => getComputedStyle(el).backgroundColor);
    if (employeesScreenBackground !== "rgb(17, 17, 17)") throw new Error("Employees screen background is not charcoal: " + employeesScreenBackground);
    if (!(await page.locator('nav button[data-t="2"]').evaluate(el => el.classList.contains("on")))) {
      throw new Error("The employees tab did not become active.");
    }
    const companyInputStyle = await page.locator("#co").evaluate(el => {
      const style = getComputedStyle(el);
      return { borderColor: style.borderTopColor, borderWidth: style.borderTopWidth, borderRadius: style.borderTopLeftRadius };
    });
    if (companyInputStyle.borderColor !== "rgba(34, 197, 94, 0.72)") {
      throw new Error("Company-name input border color does not match the green employees search border: " + JSON.stringify(companyInputStyle));
    }
    await page.locator("#co").focus();
    const companyInputFocusColor = await page.locator("#co").evaluate(el => getComputedStyle(el).borderTopColor);
    if (companyInputFocusColor !== "rgba(34, 197, 94, 0.72)") {
      throw new Error("Company-name input border color changed on focus: " + companyInputFocusColor);
    }
    const testEmployee = "Browser Smoke Employee";
    await page.locator("#newName").fill(testEmployee);
    const addEmployeeButtonStyle = await page.locator("#addEmp").evaluate(el => {
      const style = getComputedStyle(el);
      return {
        background: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderColor: style.borderTopColor,
        borderRadius: style.borderTopLeftRadius,
        blur: style.backdropFilter || style.webkitBackdropFilter,
        color: style.color
      };
    });
    if (addEmployeeButtonStyle.background !== "rgba(255, 255, 255, 0.055)" ||
        !addEmployeeButtonStyle.backgroundImage.includes("linear-gradient") ||
        addEmployeeButtonStyle.borderColor !== "rgba(34, 197, 94, 0.72)" ||
        addEmployeeButtonStyle.borderRadius !== "13px" ||
        !addEmployeeButtonStyle.blur.startsWith("blur(9px)") ||
        addEmployeeButtonStyle.color !== "rgb(255, 255, 255)") {
      throw new Error("Add Employee button is not using the requested glass style: " + JSON.stringify(addEmployeeButtonStyle));
    }
    const addEmployeeFieldStyle = await page.locator("#newName").evaluate(el => {
      const style = getComputedStyle(el);
      return {
        background: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderColor: style.borderTopColor,
        borderRadius: style.borderTopLeftRadius,
        blur: style.backdropFilter || style.webkitBackdropFilter
      };
    });
    if (addEmployeeFieldStyle.background !== "rgba(255, 255, 255, 0.055)" ||
        !addEmployeeFieldStyle.backgroundImage.includes("linear-gradient") ||
        addEmployeeFieldStyle.borderColor !== "rgba(34, 197, 94, 0.72)" ||
        addEmployeeFieldStyle.borderRadius !== "13px" ||
        !addEmployeeFieldStyle.blur.startsWith("blur(9px)")) {
      throw new Error("Add employee field lost its charcoal glass styling after typing: " + JSON.stringify(addEmployeeFieldStyle));
    }
    await page.locator("#addEmp").click();
    await page.locator("#elist").getByText(testEmployee, { exact: false }).waitFor({ state: "visible", timeout: 5000 });
    const addEmployeeFieldAfterAdd = await page.locator("#newName").evaluate(el => {
      const style = getComputedStyle(el);
      return {
        value: el.value,
        background: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderColor: style.borderTopColor,
        borderRadius: style.borderTopLeftRadius,
        blur: style.backdropFilter || style.webkitBackdropFilter,
        textFill: style.webkitTextFillColor
      };
    });
    if (addEmployeeFieldAfterAdd.value !== "" ||
        addEmployeeFieldAfterAdd.background !== "rgba(255, 255, 255, 0.055)" ||
        !addEmployeeFieldAfterAdd.backgroundImage.includes("linear-gradient") ||
        addEmployeeFieldAfterAdd.borderColor !== "rgba(34, 197, 94, 0.72)" ||
        addEmployeeFieldAfterAdd.borderRadius !== "13px" ||
        !addEmployeeFieldAfterAdd.blur.startsWith("blur(9px)") ||
        addEmployeeFieldAfterAdd.textFill !== "rgb(255, 255, 255)") {
      throw new Error("Add employee field changed from charcoal glass after adding the employee: " + JSON.stringify(addEmployeeFieldAfterAdd));
    }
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
