const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8" };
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
  await new Promise(resolve => server.listen(4174, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless:true });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const check = (condition, message, details) => { if (!condition) throw new Error(message + (details ? ": " + JSON.stringify(details) : "")); };
  const near = (actual, expected) => Math.abs(actual - expected) < 0.001;
  try {
    const response = await page.goto("http://127.0.0.1:4174/index.html", { waitUntil:"domcontentloaded", timeout:30000 });
    check(response && response.ok(), "App did not load");
    await page.locator("#sal option").nth(1).waitFor({ state:"attached", timeout:10000 });
    if (await page.locator("#firstBackupPrompt").count()) {
      await page.locator("#skipOldBackup").click();
      await page.locator("#firstBackupPrompt").waitFor({ state:"hidden", timeout:5000 });
    }
    const add = async ({ name, salary, advance=0, absence=0, rate="", received="لا", partial="" }) => {
      await page.locator("#emp").fill(name);
      await page.locator("#sal").selectOption(String(salary));
      await page.locator("#adv").selectOption(advance ? String(advance) : "");
      await page.locator("#abs").selectOption(absence ? String(absence) : "");
      await page.locator("#rate").selectOption(rate ? String(rate) : "");
      if (received === "نعم") await page.locator("#yes").click();
      else if (received === "جزئي") {
        await page.locator("#partRecv").click();
        await page.locator("#recvAmountInput").fill(String(partial));
      } else await page.locator("#no").click();
      await page.locator("#transfer").click();
    };
    await add({ name:"أحمد", salary:6000, advance:500, absence:1 });
    let rows = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")).rows);
    check(rows.length === 1 && near(rows[0].sal,6000) && near(rows[0].adv,500) && near(rows[0].abs,1) && near(netForRow(rows[0]),5300), "Default absence deduction case failed", rows);

    await add({ name:"احمد", salary:6000, advance:200, absence:2, rate:100, received:"جزئي", partial:1000 });
    rows = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")).rows);
    check(rows.length === 2 && near(netForRow(rows[1]),5600) && rows[1].recv === "جزئي" && near(rows[1].receivedAmount,1000), "Custom daily rate or partial receipt case failed", rows);

    await add({ name:"منى", salary:2000, absence:0.5 });
    await add({ name:"سالم", salary:3000, received:"نعم" });
    const result = await page.evaluate(() => {
      const groups = grp();
      return { groups: groups.map(g => ({ name:g.name, count:g.n, salary:g.sal, advance:g.adv, absence:g.abs, net:g.net, received:g.rec, pending:g.pend })), totals:sums(groups) };
    });
    const ahmed = result.groups.find(g => g.name === "أحمد");
    const mona = result.groups.find(g => g.name === "منى");
    const salem = result.groups.find(g => g.name === "سالم");
    check(ahmed && ahmed.count === 2 && near(ahmed.salary,6000) && near(ahmed.advance,700) && near(ahmed.absence,3) && near(ahmed.net,10900) && near(ahmed.received,1000) && near(ahmed.pending,9900), "Duplicate employee aggregation or partial balance failed", result);
    check(mona && near(mona.net,1966.67), "Half-day default deduction rounding failed", result);
    check(salem && near(salem.net,3000) && near(salem.received,3000) && near(salem.pending,0), "Full receipt case failed", result);
    check(near(result.totals.net,15866.67) && near(result.totals.received,4000) && near(result.totals.pending,11866.67), "Archive totals failed", result);

    const beforeInvalid = rows.length;
    await add({ name:"اختبار مبلغ غير صحيح", salary:1500, received:"جزئي", partial:1501 });
    const afterInvalid = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")).rows.length);
    check(afterInvalid === beforeInvalid, "Invalid partial amount was incorrectly saved", { beforeInvalid, afterInvalid });
    check(errors.length === 0, "Browser JavaScript errors occurred", errors);
    console.log(JSON.stringify({ result:"PASS", cases:[
      "default absence deduction",
      "custom daily deduction",
      "partial receipt and remaining balance",
      "duplicate employee aggregation without doubling fixed salary",
      "half-day rounding",
      "full receipt",
      "archive totals",
      "reject partial receipt above amount due"
    ], totals:result.totals }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
