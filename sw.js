/* Offline shell with cached voice-search runtime and local Whisper model support. */
const CACHE = "kashf-alrawateb-shell-v124";
const LOGO_SHELL = [
  "./","./index.html","./assets/harhash-emblem.svg","./assets/harhash-wordmark.svg",
  "./css/76-splash-harhash-animation.css"
];
const SHELL = [
  "./manifest.webmanifest","./qrcode.min.js",
  "./node_modules/xlsx/dist/xlsx.full.min.js","./node_modules/html2canvas/dist/html2canvas.min.js",
  "./node_modules/jspdf/dist/jspdf.umd.min.js",
  "./css/01-base-layout.css","./css/02-base-theme.css","./css/03-company-header-center-style.css",
  "./css/04-entry-page-layout.css","./css/05-liquid-glass-payroll-nav.css","./css/06-app-unified-accessible-green-theme.css",
  "./css/07-home-inputs-glass-no-container.css","./css/08-other-tabs-glass-no-container.css","./css/09-employees-search-glass-fix.css",
  "./css/10-employees-search-single-field-final.css","./css/11-app-consistent-spacing.css","./css/12-entry-title-icon-contrast.css",
  "./css/25-style-13.css","./css/30-employee-photo-layout-fix.css","./css/32-employees-page-redesign.css",
  "./css/34-responsive-sticky-header.css","./css/35-disable-double-tap-zoom.css","./css/37-header-app-qr-style.css",
  "./css/39-desktop-full-width-layout.css","./css/40-all-app-fields-glass.css","./css/41-cross-browser-color-consistency.css",
  "./css/42-adaptive-text-contrast.css","./css/43-responsive-screen-width-only.css","./css/44-employees-search-background-match.css",
  "./css/45-employee-account-text-black.css","./css/46-black-screen-surfaces.css","./css/47-archive-liquid-glass.css",
  "./css/48-archive-independent-glass-cells.css","./css/49-employees-independent-glass-cells.css","./css/50-employees-remove-outer-frame.css",
  "./css/51-employees-search-no-yellow-focus.css","./css/52-employees-add-name-no-yellow.css","./css/53-employees-remove-company-and-add-panels-frame.css",
  "./css/54-employees-company-input-green-border.css","./css/55-all-app-fields-green-borders.css","./css/56-employees-add-button-glass.css",
  "./css/57-employees-company-input-glass.css","./css/58-employees-qr-pdf-buttons-glossy-glass.css","./css/59-employees-search-glossy-glass.css",
  "./css/60-entry-screen-glossy-glass-cells.css","./css/61-matching-glass-archive-employees-settings.css","./css/62-inner-cell-frame-spacing-fix.css",
  "./css/63-header-subtle-green-liquid-glass.css","./css/67-header-always-on-top.css","./css/68-archive-record-cells-wider.css",
  "./css/69-employee-account-text-black-final.css","./css/70-archive-mobile-cells-layout-fix.css","./css/71-worker-account-charcoal-glass.css",
  "./css/72-app-information-charcoal-glass.css","./css/73-employee-details-charcoal-glass.css","./css/74-all-app-text-white.css",
  "./css/75-password-gate-input-glass.css","./css/77-password-settings-digit-render-fix.css",
  "./css/65-entry-archive-button-glass.css","./css/66-entry-employee-dropdown-overlay.css","./css/64-splash-liquid-glass.css",
  "./js/01-library-loader.js","./js/02-payroll-core.js","./js/03-app-brand-assets.js","./js/04-language-and-translation.js",
  "./js/05-splash-screen.js","./js/06-file-download-bridge.js","./js/07-theme-icons.js","./js/09-excel-preview.js",
  "./js/10-archive-search.js","./js/11-password-lock.js","./js/12-pwa-registration.js","./js/13-employee-barcode-pdf.js",
  "./js/14-manual-backup-restore.js","./js/15-first-backup-prompt.js","./js/16-app-information.js","./js/17-currency-settings.js",
  "./js/18-employees-live-summary.js","./js/19-header-qr.js","./js/20-password-settings-shared-four-boxes.js",
  "./js/21-app-info-last-in-settings.js","./js/22-offline-voice-search.js"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(LOGO_SHELL);
    await Promise.all(SHELL.map(url => cache.add(url).catch(() => undefined)));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith("kashf-alrawateb-shell-") && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const externalRuntime = url.origin !== self.location.origin &&
    (request.destination === "script" || /\.wasm$/i.test(url.pathname));
  if (externalRuntime) {
    event.respondWith(caches.open(CACHE).then(async cache => {
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    }).catch(() => caches.match(request)));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response && response.ok) caches.open(CACHE).then(cache => cache.put("./index.html", response.clone()));
      return response;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  if (["script","style","image","font"].includes(request.destination)) {
    event.respondWith(caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
        return response;
      });
    }).catch(() => caches.match(request)));
  }
});
