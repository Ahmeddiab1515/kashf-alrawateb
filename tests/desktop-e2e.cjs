const { _electron: electron } = require("playwright-core");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");

(async () => {
  const root = path.resolve(__dirname, "..");
  const app = await electron.launch({
    args: [root],
    headless: true,
    timeout: 60000,
    env: { ...process.env, ELECTRON_DISABLE_GPU: "1" }
  });
  const page = await app.firstWindow();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  try {
    await page.waitForLoadState("domcontentloaded");
    await page.locator("#splash").waitFor({ state: "hidden", timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1000);
    const skip = page.locator("#skipOldBackup");
    if (await skip.isVisible().catch(() => false)) await skip.click();

    // Company and employee creation, duplicate protection, and employee search.
    await page.locator('nav button[data-t="2"]').click();
    await page.locator("#co").fill("شركة اختبار Windows");
    await page.locator("#newName").fill("موظف اختبار");
    await page.locator("#addEmp").click();
    await page.locator("#emsg").waitFor();
    assert.match(await page.locator("#emsg").innerText(), /تمت إضافة الموظف/);
    await page.locator("#newName").fill("موظف اختبار");
    await page.locator("#addEmp").click();
    assert.match(await page.locator("#emsg").innerText(), /موجود بالفعل/);
    await page.locator("#employeesSearch").fill("موظف اختبار");
    assert.equal(await page.locator("#elist .emp:visible").count(), 1);
    await page.locator("#employeesSearch").fill("اسم غير موجود");
    assert.equal(await page.locator("#elist .emp:visible").count(), 0);

    // Payroll calculation, advance date, saving, and local persistence.
    await page.locator('nav button[data-t="0"]').click();
    await page.locator("#emp").fill("موظف اختبار");
    await page.locator("#dt").fill("2026-12-03");
    await page.locator("#sal").selectOption("2000");
    await page.locator("#adv").selectOption("100");
    await page.locator("#advDt").fill("2026-12-02");
    await page.locator("#abs").selectOption("1");
    await page.locator("#rate").selectOption("");
    const calculated = await page.locator("#net").innerText();
    assert.match(calculated.replace(/,/g, ""), /1833\.33/);
    await page.locator("#transfer").click();
    assert.match(await page.locator("#msg").innerText(), /تم الحفظ في الأرشيف/);
    // A second record exercises partial receipt and same-employee accumulation.
    await page.locator("#emp").fill("موظف اختبار");
    await page.locator("#dt").fill("2026-12-03");
    await page.locator("#sal").selectOption("2000");
    await page.locator("#adv").selectOption("");
    await page.locator("#abs").selectOption("");
    await page.locator("#partRecv").click();
    await page.locator("#recvAmountInput").fill("500");
    await page.locator("#transfer").click();
    assert.match(await page.locator("#msg").innerText(), /تمت الإضافة على نفس الاسم/);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")));
    assert.equal(saved.co, "شركة اختبار Windows");
    assert.equal(saved.rows.length, 2);
    assert.equal(saved.rows[0].name, "موظف اختبار");
    assert.equal(saved.rows[0].advDt, "2026-12-02");
    assert.equal(saved.rows[0].recv, "لا");
    assert.equal(saved.rows[1].recv, "جزئي");
    assert.equal(saved.rows[1].receivedAmount, 500);

    // Archive rendering, search, and employee list summary.
    await page.locator('nav button[data-t="1"]').click();
    assert.match(await page.locator("#arch").innerText(), /موظف اختبار/);
    await page.locator("#q").fill("موظف اختبار");
    assert.match(await page.locator("#qn").innerText(), /النتائج/);
    assert.match(await page.locator("#arch").innerText(), /موظف اختبار/);
    await page.locator("#q").fill("لا يوجد تطابق");
    assert.match(await page.locator("#arch").innerText(), /لا توجد نتائج/);
    await page.locator("#q").fill("");

    // Excel preview contains both summary and transaction sheets and can be downloaded.
    await page.locator("#xl").click();
    await page.locator("#excelPreview").waitFor({ state: "visible", timeout: 15000 });
    assert.ok((await page.locator("#excelPreviewTable").innerText()).includes("موظف اختبار"));
    await page.locator("#excelSheet1").click();
    assert.ok((await page.locator("#excelPreviewTable").innerText()).includes("2026-12-03"));
    const excelDownloadPromise = page.waitForEvent("download", { timeout: 20000 });
    await page.locator("#excelPreviewSave").click();
    const excelDownload = await excelDownloadPromise;
    assert.match(excelDownload.suggestedFilename(), /\.xlsx$/i);

    // Protected employee QR: password confirmation, encryption, and QR image rendering.
    await page.locator('nav button[data-t="2"]').click();
    const workerQr = page.locator("#elist .emp button").filter({ hasText: "QR العامل" }).first();
    await workerQr.click();
    await page.locator("#qrOverlay").waitFor({ state: "visible", timeout: 10000 });
    await page.locator("#qrNewPass").fill("WorkerQR123");
    await page.locator("#qrCreate").click();
    assert.match(await page.locator("#qrPassLabel").innerText(), /تأكيد كلمة المرور/);
    await page.locator("#qrNewPass").fill("WorkerQR123");
    await page.locator("#qrCreate").click();
    await page.locator("#qrProtectedResult").waitFor({ state: "visible", timeout: 30000 });
    await page.locator("#qrCanvas canvas, #qrCanvas img").first().waitFor({ state: "visible", timeout: 15000 });
    assert.ok(await page.locator("#qrCanvas canvas, #qrCanvas img").count() > 0);
    assert.equal(await page.locator("#qrNewPass").isDisabled(), true);
    await page.locator("#qrOverlay .qr-close").click();

    // Header app QR renders independently.
    await page.locator("#appHeaderQrButton").click();
    await page.locator("#appHeaderQrOverlay").waitFor({ state: "visible", timeout: 10000 });
    await page.locator("#appHeaderQrCode canvas, #appHeaderQrCode img").first().waitFor({ state: "visible", timeout: 30000 });
    assert.ok(await page.locator("#appHeaderQrCode canvas, #appHeaderQrCode img").count() > 0);
    await page.locator("#appHeaderQrClose").click();

    // PDF generation and file export.
    const pdfDownloadPromise = page.waitForEvent("download", { timeout: 30000 });
    await page.locator("#pd").click();
    const pdfDownload = await pdfDownloadPromise;
    assert.match(pdfDownload.suggestedFilename(), /\.pdf$/i);

    // Manual backup creation and restore confirmation.
    await page.locator('nav button[data-t="3"]').click();
    const backupDownloadPromise = page.waitForEvent("download", { timeout: 20000 });
    await page.locator("#makeBackup").click();
    const backupDownload = await backupDownloadPromise;
    assert.match(backupDownload.suggestedFilename(), /\.json$/i);
    const snapshot = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")));
    const restorePath = path.join(os.tmpdir(), "salary-test-restore.json");
    fs.writeFileSync(restorePath, JSON.stringify({
      app: "salary-app",
      backupVersion: 1,
      createdAt: new Date().toISOString(),
      state: snapshot,
      pdfs: []
    }));
    await page.locator("#newName").fill("موظف مؤقت");
    await page.locator("#addEmp").click();
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#backupFile").setInputFiles(restorePath);
    await page.waitForFunction(() => (document.querySelector("#backupMsg")?.textContent || "").includes("تمت استعادة النسخة الاحتياطية بنجاح"), null, { timeout: 20000 });
    const restored = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")));
    assert.ok(!restored.emps.includes("موظف مؤقت"));
    fs.rmSync(restorePath, { force: true });

    // Currency setting and password enable/remove cycle.
    const currency = page.locator("#currencySelect");
    await currency.selectOption("USD");
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")).cfg.currency), "USD");
    await page.locator("#langFontToggle").click();
    await page.locator("#lEn").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.locator("#langFontToggle").click();
    await page.locator("#lAr").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "ar");

    await page.locator("#pwEntry").fill("Test123");
    await page.locator("#pwSave").click();
    await page.locator("#pwEntry").fill("Test123");
    await page.locator("#pwSave").click();
    await page.waitForFunction(() => (document.querySelector("#pwMsg")?.textContent || "").includes("تم تأكيد كلمة المرور"));
    await page.locator("#pwRemove").click();
    await page.locator("#pwEntry").fill("Test123");
    await page.locator("#pwSave").click();
    await page.waitForFunction(() => (document.querySelector("#pwMsg")?.textContent || "").includes("تم إلغاء كلمة المرور"));
    const finalState = await page.evaluate(() => JSON.parse(localStorage.getItem("salary_preview_v1")));
    assert.ok(!finalState.cfg.passHash);

    if (pageErrors.length) throw new Error("Uncaught renderer errors: " + pageErrors.join(" | "));
    console.log("PASS: company/employee CRUD, duplicate handling, employee search, payroll calculation, advance date, archive save/search, Excel preview/export, PDF export, backup/restore, currency/language settings, password enable/remove.");
  } finally {
    await app.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
